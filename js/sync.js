/* HSK Studio · Sincronización opcional del progreso con Supabase.
   Sin configurar (js/sync-config.js vacío) no hace nada: el progreso sigue solo en este navegador.
   Inicio de sesión: enlace mágico por correo (sin códigos ni contraseña). Al pulsar el enlace, la web se abre
   con la sesión iniciada y se queda así en ese dispositivo.
   Regla: gana la versión con la marca de tiempo más reciente (savedAt). Un aviso aparece solo la primera vez
   que un dispositivo con progreso propio inicia sesión y la nube ya tiene otro progreso distinto. */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  const CFG = window.HSK_SYNC || {};
  const ON = !!(CFG.url && CFG.anonKey);
  const BASE = String(CFG.url || '').replace(/\/+$/, '');
  const SESS_KEY = 'hskstudio.sync.v1';
  const TABLE = '/rest/v1/hsk_progress';
  const FLUSH_MS = 4000;
  const RETRY_MS = 30000;
  const ASK = t('Este dispositivo tiene progreso propio y la nube tiene otro distinto. Si aceptas, se usa el de la nube y se reemplaza el de este dispositivo. Si cancelas, se usa el de este dispositivo y reemplaza al de la nube. Antes puedes exportar una copia en Ajustes → Exportar progreso.');

  const ui = { email: '', sent: false, busy: false, bad: false, msg: '', last: 0 };
  let sess = readSess();
  let timer = null;
  let busy = false;
  let again = false;
  let refreshing = null;

  /* ----------------------------------------------------------- sesión local */
  function readSess() { try { return JSON.parse(localStorage.getItem(SESS_KEY)) || null; } catch (e) { return null; } }
  function writeSess(s) {
    sess = s;
    try { if (s) localStorage.setItem(SESS_KEY, JSON.stringify(s)); else localStorage.removeItem(SESS_KEY); }
    catch (e) { /* almacenamiento bloqueado: la sesión dura solo esta visita */ }
  }
  function fromAuth(d, fresh) {
    return { access: d.access_token, refresh: d.refresh_token, exp: Date.now() + (d.expires_in || 3600) * 1000,
      uid: d.user.id, email: d.user.email, fresh: !!fresh };
  }

  /* ------------------------------------------------------------------ red */
  function friendly(m, status) {
    const s = String(m || '');
    if (/expired|invalid/i.test(s)) return t('El enlace no es válido o ha caducado. Pide uno nuevo.');
    if (/seconds|rate limit|too many/i.test(s) || status === 429) return t('Espera un minuto antes de pedir otro enlace.');
    return s || t('Error del servidor ({n}).', { n: status });
  }
  function token() {
    if (!sess) return Promise.reject(new Error(t('No has iniciado sesión.')));
    if (sess.exp - Date.now() > 60000) return Promise.resolve(sess.access);
    if (!refreshing) {
      const fresh = sess.fresh;
      refreshing = http('/auth/v1/token?grant_type=refresh_token', { method: 'POST', auth: false, body: { refresh_token: sess.refresh } })
        .then((d) => { writeSess(fromAuth(d, fresh)); return sess.access; })
        .catch((e) => { if (e.status === 400 || e.status === 401 || e.status === 403) writeSess(null); throw e; })
        .finally(() => { refreshing = null; });
    }
    return refreshing;
  }
  async function http(path, opt) {
    opt = opt || {};
    const headers = { apikey: CFG.anonKey, 'Content-Type': 'application/json' };
    if (opt.auth !== false) headers.Authorization = 'Bearer ' + (await token());
    if (opt.prefer) headers.Prefer = opt.prefer;
    let res;
    try {
      res = await fetch(BASE + path, { method: opt.method || 'GET', headers: headers,
        body: opt.body === undefined ? undefined : JSON.stringify(opt.body) });
    } catch (e) {
      throw new Error(t('No hay conexión con el servidor de sincronización.'));
    }
    const txt = await res.text();
    let data = null;
    try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
    if (!res.ok) {
      const m = data && (data.msg || data.message || data.error_description || data.error);
      throw Object.assign(new Error(friendly(m, res.status)), { status: res.status });
    }
    return data;
  }

  /* ------------------------------------------------------- inicio de sesión */
  // Envía el enlace de acceso. Al pulsarlo, Supabase vuelve a esta misma página con los datos de sesión.
  async function sendLink(email) {
    if (location.protocol === 'file:') {
      throw new Error(t('Para entrar con el correo, abre la web publicada en internet (no el archivo local).'));
    }
    const back = location.origin + location.pathname;
    await http('/auth/v1/otp?redirect_to=' + encodeURIComponent(back), {
      method: 'POST', auth: false, body: { email: email, create_user: true } });
  }
  // Lee los datos de sesión que llegan en la dirección tras pulsar el enlace y los borra de la barra.
  // Debe ejecutarse antes de que el enrutador lea el #, por eso se llama al cargar este archivo.
  function readCallback() {
    const h = location.hash || '';
    if (!/(^|[#&])(access_token|error)=/.test(h)) return null;
    const p = new URLSearchParams(h.replace(/^#/, ''));
    history.replaceState(null, '', location.pathname + location.search + '#/ajustes');
    if (p.get('error')) return { error: p.get('error_description') || p.get('error') };
    if (!p.get('access_token') || !p.get('refresh_token')) return null;
    return { access: p.get('access_token'), refresh: p.get('refresh_token'), expires_in: Number(p.get('expires_in')) || 3600 };
  }
  async function finishLogin(cb) {
    if (cb.error) { ui.bad = true; ui.msg = t('No se ha podido iniciar sesión: {e}', { e: cb.error }); paint(); return; }
    const exp = Date.now() + cb.expires_in * 1000;
    writeSess({ access: cb.access, refresh: cb.refresh, exp: exp, uid: '', email: '', fresh: true });
    try {
      const u = await http('/auth/v1/user');
      writeSess({ access: cb.access, refresh: cb.refresh, exp: exp, uid: u.id, email: u.email, fresh: true });
      ui.sent = false; ui.bad = false;
      H.toast(t('Sesión iniciada en este dispositivo.'), 'good');
      syncNow();
    } catch (e) {
      writeSess(null); ui.bad = true; ui.msg = e.message || t('No se ha podido iniciar sesión.');
      paint();
    }
  }

  /* ------------------------------------------------------ lectura y escritura */
  async function pull() {
    const rows = await http(TABLE + '?select=data,saved_at');
    return rows && rows[0] ? rows[0] : null;
  }
  async function push() {
    await http(TABLE, { method: 'POST', prefer: 'resolution=merge-duplicates,return=minimal',
      body: { user_id: sess.uid, data: H.state, saved_at: H.state.savedAt } });
  }
  function hasData(s) {
    return !!s && ['cards', 'hanzi', 'grammar', 'log'].some((k) => s[k] && Object.keys(s[k]).length > 0);
  }
  function canon(v) {
    if (Array.isArray(v)) return v.map(canon);
    if (v && typeof v === 'object') return Object.keys(v).sort().reduce((o, k) => { o[k] = canon(v[k]); return o; }, {});
    return v;
  }
  // jsonb no conserva el orden de las claves: se compara con las claves ordenadas y sin savedAt.
  function same(a, b) {
    const f = (s) => { const c = Object.assign({}, s); delete c.savedAt; return JSON.stringify(canon(c)); };
    return f(a) === f(b);
  }

  /* ------------------------------------------------------------ sincronizar */
  async function syncNow() {
    if (!ON || !sess) return;
    if (busy) { again = true; return; }
    busy = true; ui.busy = true; ui.bad = false; paint();
    try {
      const remote = await pull();
      const rs = remote ? (remote.saved_at || 0) : 0;
      const local = H.state;
      const ls = local.savedAt || 0;
      let act = 'none';
      if (remote && sess.fresh && hasData(local) && !same(remote.data, local)) {
        const useCloud = await H.confirm(ASK, t('Usar el de la nube'), true);
        act = useCloud ? 'pull' : 'push-now';
      } else if (remote && sess.fresh && !hasData(local)) act = 'pull';
      else if (remote) act = rs > ls ? 'pull' : (ls > rs ? 'push' : 'none');
      else if (hasData(local)) act = 'push';

      if (act === 'pull') {
        H.adoptState(remote.data, rs);
        if (sess && sess.fresh) writeSess(Object.assign({}, sess, { fresh: false }));
        // el progreso de la nube puede traer otro idioma elegido en otro dispositivo
        if (H.reloadIfLangChanged()) return;
        H.applyTheme(); H.refresh();
        H.toast(t('Progreso actualizado desde la nube.'), 'good');
      } else if (act === 'push' || act === 'push-now') {
        H.state.savedAt = (act === 'push-now' || !ls) ? Date.now() : ls;
        H.saveNow();
        await push();
      }
      if (sess && sess.fresh) writeSess(Object.assign({}, sess, { fresh: false }));
      ui.last = Date.now();
    } catch (e) {
      ui.bad = true; ui.msg = e.message || t('No se ha podido sincronizar.');
      if (!timer) timer = setTimeout(() => { timer = null; syncNow(); }, RETRY_MS);
    } finally {
      busy = false; ui.busy = false;
      paint();
      if (again) { again = false; syncNow(); }
    }
  }
  // Se llama desde H.stamp() cada vez que cambia el progreso. Agrupa cambios seguidos en un solo envío.
  function changed() {
    if (!ON || !sess || timer) return;
    timer = setTimeout(() => { timer = null; syncNow(); }, FLUSH_MS);
  }
  H.syncChanged = changed;

  /* ------------------------------------------------------ tarjeta de Ajustes */
  function html() {
    if (!ON) {
      return '<p class="muted">' + t('La sincronización todavía no está activada. Para activarla, sigue los pasos de <code>SYNC.md</code> y rellena <code>js/sync-config.js</code>.') + '</p>';
    }
    const err = ui.bad && ui.msg ? '<p class="sync-msg" style="color:var(--bad-ink)" role="alert">' + H.esc(ui.msg) + '</p>' : '';
    if (!sess) {
      const info = ui.sent
        ? '<p class="sync-msg" role="status">' + t('Te hemos enviado un enlace a <b>{email}</b>. Ábrelo en este mismo dispositivo para entrar.', { email: H.esc(ui.email) }) + '</p>'
        : '<p class="muted">' + t('Escribe tu correo y te llegará un enlace. Al pulsarlo, la web se abre con la sesión iniciada en este dispositivo. No hay códigos ni contraseña.') + '</p>';
      return '<form class="sync-form" id="sync-mail-form">' + err + info +
        '<div class="row gap wrap"><input class="input" type="email" id="sync-mail" autocomplete="email" placeholder="' + H.esc(t('tu@correo.com')) + '" aria-label="' + t('Correo electrónico') + '" value="' + H.esc(ui.email) + '" required>' +
        '<button class="btn" type="submit">' + (ui.sent ? t('Reenviar enlace') : t('Enviar enlace de acceso')) + '</button></div></form>';
    }
    const time = ui.last ? H.time(ui.last, { hour: '2-digit', minute: '2-digit' }) : '';
    const st = ui.busy ? t('Sincronizando…') : (ui.bad ? '' : (time ? t('Última sincronización: {t}', { t: time }) : t('Todavía no se ha sincronizado.')));
    return '<p>' + t('Sesión iniciada como <b>{email}</b>.', { email: H.esc(sess.email) }) + '</p>' + err +
      (st ? '<p class="muted" role="status">' + H.esc(st) + '</p>' : '') +
      '<div class="row gap wrap"><button class="btn" type="button" data-act="now">' + t('Sincronizar ahora') + '</button>' +
      '<button class="btn btn-ghost" type="button" data-act="out">' + t('Cerrar sesión') + '</button></div>';
  }
  function paint() {
    const box = document.getElementById('sync-card');
    if (!box) return;
    const mail = box.querySelector('#sync-mail');
    if (mail) ui.email = mail.value.trim() || ui.email;
    box.innerHTML = html();
    box.onsubmit = onSubmit;   // propiedades, no addEventListener: no se acumulan al repintar
    box.onclick = onClick;
  }
  async function onSubmit(e) {
    e.preventDefault();
    const f = e.target;
    if (f.id !== 'sync-mail-form') return;
    ui.email = f.querySelector('#sync-mail').value.trim();
    try {
      await sendLink(ui.email);
      ui.sent = true; ui.bad = false;
      H.toast(t('Enlace enviado. Revisa tu correo (y la carpeta de spam).'), 'good');
    } catch (err) { ui.bad = true; ui.msg = err.message; }
    paint();
  }
  function onClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'now') syncNow();
    else if (act === 'out') {
      writeSess(null); ui.sent = false; ui.bad = false;
      if (timer) { clearTimeout(timer); timer = null; }
      H.toast(t('Sesión cerrada. El progreso sigue guardado en este dispositivo.'));
      paint();
    }
  }

  /* ------------------------------------------------------------- arranque */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (timer) { clearTimeout(timer); timer = null; syncNow(); }   // envía lo pendiente al salir
    } else syncNow();                                                  // al volver, trae lo de otros dispositivos
  });
  window.addEventListener('online', () => syncNow());

  const callback = ON ? readCallback() : null;
  if (callback) finishLogin(callback);
  else if (ON && sess) setTimeout(syncNow, 1500);

  H.sync = { enabled: ON, paint: paint, syncNow: syncNow };
})();
