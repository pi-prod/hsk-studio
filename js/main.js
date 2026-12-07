/* HSK Studio · arranque */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;

  const NAV = [
    ['inicio', t('Inicio'), 'home'],
    ['vocabulario', t('Vocabulario'), 'book'],
    ['tarjetas', t('Tarjetas'), 'cards'],
    ['hanzi', t('Escritura'), 'brush'],
    ['gramatica', t('Gramática'), 'grammar'],
    ['practica', t('Práctica y examen'), 'target'],
    ['tonos', t('Tonos y pinyin'), 'wave'],
    ['analisis', t('Análisis'), 'chart'],
    ['ajustes', t('Ajustes'), 'gear']
  ];

  function buildNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = NAV.map(([r, label, ic]) => `
      <a href="#/${r}" data-route="${r}" class="${r === 'ajustes' ? 'nav-settings' : ''}">
        ${H.icon(ic)}<span>${label}</span>${r === 'tarjetas' ? '<em id="due-badge" class="nav-badge" hidden></em>' : ''}
      </a>`).join('');
  }

  /** Textos fijos de index.html. */
  function translatePage() {
    const set = (sel, fn) => { const el = document.querySelector(sel); if (el) fn(el); };
    document.documentElement.lang = H.lang;
    set('meta[name="description"]', (el) => el.setAttribute('content', t('Aprende chino mandarín con el vocabulario oficial del HSK 3.0 (niveles 1 a 6): tarjetas con repetición espaciada, escritura de hanzi, gramática, tonos, práctica tipo examen y análisis de tu progreso.')));
    set('.sidebar', (el) => el.setAttribute('aria-label', t('Navegación principal')));
    set('.brand', (el) => el.setAttribute('aria-label', t('HSK Studio, inicio')));
    set('#streak-chip', (el) => el.setAttribute('title', t('Racha de días seguidos estudiando')));
    set('#theme-toggle', (el) => el.setAttribute('aria-label', t('Cambiar tema claro/oscuro')));
    set('#lang-toggle', (el) => { el.setAttribute('aria-label', t('Idioma') + ' · Language'); el.setAttribute('title', t('Idioma') + ' · Language'); el.innerHTML = `${H.icon('globe')}<span>${H.lang.toUpperCase()}</span>`; });
    set('#search-trigger', (el) => el.setAttribute('aria-label', t('Buscar palabra')));
    set('#search-trigger span', (el) => { el.textContent = t('Buscar palabra…'); });
    set('.app-footer', (el) => {
      el.innerHTML = t('Vocabulario oficial del <b>HSK 3.0</b> (Programa del examen HSK, 2025) · Traducciones, gramática y ejercicios de elaboración propia') +
        ` · <a href="#/ajustes">${t('Ajustes y datos')}</a>`;
    });
  }

  /* ------------------------------------------------------- idioma */
  /** Ventana para elegir el idioma. first = primera visita. */
  function openLangPicker(first) {
    const cur = H.state.settings.lang;
    const btn = (code) => {
      const L = H.LANGS[code];
      const on = first ? code === H.lang : code === H.lang && !!cur;
      return `<button type="button" class="lang-opt ${on ? 'on' : ''}" data-lang="${code}" lang="${code}">
        <span class="lo-zh" lang="zh-CN">${L.zh}</span><b>${L.name}</b>${code === H.detectedLang ? `<small>${t('Idioma del sistema')}</small>` : ''}</button>`;
    };
    const m = H.modal(`
      <div class="lang-picker">
        <div class="lp-head"><span class="lp-ic">${H.icon('globe')}</span><div>
          <h3>${first ? t('Elige el idioma') : t('Idioma de la interfaz')}</h3>
          <p class="muted">${t('Las explicaciones, las traducciones del vocabulario y la gramática se muestran en este idioma. Puedes cambiarlo cuando quieras en Ajustes.')}</p>
        </div></div>
        <div class="lang-grid">${Object.keys(H.LANGS).map(btn).join('')}</div>
        ${first ? '' : `<button type="button" class="link-btn mt-s" data-lang="">${t('Usar el idioma del sistema ({lang})', { lang: H.LANGS[H.detectedLang].name })}${!cur ? ' ✓' : ''}</button>`}
      </div>`, { title: t('Idioma'), onClose: () => { if (first) H.save(); } });
    m.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (!b) return;
      const code = b.dataset.lang;
      m.close();
      H.setLang(code);
    });
  }
  H.openLangPicker = openLangPicker;

  /* ------------------------------------------------------- buscador */
  function openSearch() {
    const empty = `<p class="muted center pad">${t('Escribe para buscar entre las {n} palabras oficiales.', { n: H.fmt(H.words.length) })}</p>`;
    const m = H.modal(`
      <div class="qsearch">
        <div class="qs-input">${H.icon('search')}<input type="search" id="qs" placeholder="${H.esc(t('Hanzi, pinyin (nihao · ni3hao3 · nǐhǎo) o español…'))}" autocomplete="off" aria-label="${t('Buscar palabra')}"></div>
        <div class="qs-results" id="qs-res">${empty}</div>
      </div>`, { title: t('Buscar palabra') });
    const inp = m.el.querySelector('#qs');
    const res = m.el.querySelector('#qs-res');
    let items = [], sel = 0;
    const draw = () => {
      const q = inp.value.trim();
      if (!q) { res.innerHTML = empty; items = []; return; }
      items = H.search(q).slice(0, 40);
      sel = 0;
      res.innerHTML = items.length ? items.map((w, i) => `
        <button type="button" class="qs-item ${i === 0 ? 'sel' : ''}" data-id="${w.id}">
          <b class="${H.hzFontClass()}" lang="zh-CN">${H.esc(w.hz)}</b><span class="qs-py">${H.pinyinHTML(w)}</span><span class="qs-es">${H.esc(w.m)}</span>${H.levelBadge(w.lv)}
        </button>`).join('') : `<p class="muted center pad">${t('Sin resultados.')}</p>`;
    };
    inp.addEventListener('input', H.debounce(draw, 120));
    inp.addEventListener('keydown', (e) => {
      const btns = H.$$('.qs-item', res);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!btns.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + btns.length) % btns.length;
        btns.forEach((b, i) => b.classList.toggle('sel', i === sel));
        btns[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && items[sel]) { m.close(); setTimeout(() => H.showWord(items[sel].id), 170); }
    });
    res.addEventListener('click', (e) => { const b = e.target.closest('.qs-item'); if (b) { m.close(); setTimeout(() => H.showWord(+b.dataset.id), 170); } });
    setTimeout(() => inp.focus(), 50);
  }
  H.openSearch = openSearch;

  function init() {
    translatePage();
    buildNav();
    H.applyTheme();
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      H.state.settings.theme = dark ? 'light' : 'dark';
      H.save(); H.applyTheme();
      if (H.currentRoute() === 'hanzi') H.refresh();
    });
    const lt = document.getElementById('lang-toggle');
    if (lt) lt.addEventListener('click', () => openLangPicker(false));
    document.getElementById('search-trigger').addEventListener('click', openSearch);
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (e.key === '/' && !['input', 'textarea', 'select'].includes(tag) && !H.modalOpen()) { e.preventDefault(); openSearch(); }
    });
    if (!location.hash) history.replaceState(null, '', '#/inicio');
    H.route();
    setInterval(H.updateChrome, 60000);
    // Primera visita: se propone el idioma detectado y se puede cambiar.
    if (H.firstRun && !H.state.settings.lang) setTimeout(() => openLangPicker(true), 400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
