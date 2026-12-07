/* HSK Studio · Tonos y pinyin */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  let root = null;
  let cur = null;          // pregunta actual
  const tr = { lv: 1, len: 'mix', session: { n: 0, ok: 0 } };

  const TONE_INFO = [
    { t: 1, name: t('Primer tono'), chao: '5-5', desc: t('Alto y sostenido, como una nota cantada.'), hz: '妈', py: 'mā', m: t('madre'), path: 'M10 8 L90 8' },
    { t: 2, name: t('Segundo tono'), chao: '3-5', desc: t('Sube, como al preguntar «¿eh?».'), hz: '麻', py: 'má', m: t('cáñamo; entumecido'), path: 'M10 32 L90 8' },
    { t: 3, name: t('Tercer tono'), chao: '2-1-4', desc: t('Baja y vuelve a subir. En el habla suele quedarse bajo.'), hz: '马', py: 'mǎ', m: t('caballo'), path: 'M10 44 L42 56 L90 20' },
    { t: 4, name: t('Cuarto tono'), chao: '5-1', desc: t('Cae con fuerza, como una orden: «¡ya!».'), hz: '骂', py: 'mà', m: t('regañar'), path: 'M10 8 L90 56' },
    { t: 5, name: t('Tono neutro'), chao: '—', desc: t('Corto y suave; su altura depende del tono anterior.'), hz: '吗', py: 'ma', m: t('partícula interrogativa'), path: '' }
  ];
  const BTN_PATH = { 1: 'M3 5 H27', 2: 'M3 17 L27 5', 3: 'M3 9 L12 18 L27 5', 4: 'M3 5 L27 17' };
  const toneName = (n) => (n === 5 ? t('Tono neutro') : t('Tono {n}', { n }));

  // Guía de pronunciación: cada idioma compara con sus propios sonidos (js/lang/xx.js → HSK_I18N.pron).
  const PRON_ES = [
    ['b · d · g', 'Sin aspirar y más «secas» que en español: casi como <b>p, t, k</b> suaves. 爸 bà, 大 dà, 哥 gē.'],
    ['p · t · k', 'Con un golpe de aire (aspiradas). Pon la mano delante de la boca: debes notar el aire. 怕 pà, 他 tā, 看 kàn.'],
    ['h', 'Como la <b>j</b> española, pero más suave. 好 hǎo, 喝 hē.'],
    ['j · q · x', 'Con la lengua plana tocando los dientes de abajo. <b>j</b> ≈ «ch» suave sin aire, <b>q</b> ≈ «ch» con aire, <b>x</b> ≈ una «s» muy suave, casi «sh». 鸡 jī, 七 qī, 西 xī.'],
    ['zh · ch · sh · r', 'Con la punta de la lengua doblada hacia atrás (retroflejas). <b>zh</b> ≈ «ch» sin aire, <b>ch</b> con aire, <b>sh</b> ≈ «sh» inglesa, <b>r</b> ≈ entre la «ll» rioplatense y la «r» inglesa. 中 zhōng, 吃 chī, 是 shì, 热 rè.'],
    ['z · c · s', '<b>z</b> ≈ «ds», <b>c</b> ≈ «ts» con aire (como en «tsunami»), <b>s</b> como en español. 在 zài, 菜 cài, 四 sì.'],
    ['-i tras z/c/s, zh/ch/sh/r', 'No es una «i»: es una vocal muy cerrada que prolonga la consonante. 字 zì, 是 shì.'],
    ['ü (yu, ju, qu, xu)', 'Di «i» con los labios redondeados como para «u» (como la «u» francesa). Tras j, q, x, y se escribe sin puntos. 女 nǚ, 去 qù, 鱼 yú.'],
    ['e', 'Vocal neutra, entre la «e» y la «o», con la boca relajada. 饿 è, 喝 hē. En ie, ei y üe suena como una «e» normal.'],
    ['-n · -ng', '<b>-n</b> como en español; <b>-ng</b> nasal, como la «n» de «tengo». 饭 fàn / 放 fàng.'],
    ['ian · yan', 'Se pronuncia «ien». 天 tiān, 钱 qián.']
  ];
  const PRON = (window.HSK_I18N && window.HSK_I18N.pron) || PRON_ES;

  function toneSvg(info) {
    return `<svg viewBox="0 0 100 64" aria-hidden="true">
      ${[8, 20, 32, 44, 56].map((y) => `<line class="tc-grid" x1="4" x2="96" y1="${y}" y2="${y}"/>`).join('')}
      ${info.path ? `<path class="tc-line" d="${info.path}" style="stroke:var(--t${info.t})"/>` : `<circle cx="50" cy="44" r="6" style="fill:var(--t5)"/>`}
    </svg>`;
  }

  /* -------------------------------------------------------- entrenador */
  function trainerPool() {
    const maxLen = tr.len === '1' ? 1 : tr.len === '2' ? 2 : 3;
    const minLen = tr.len === '2' ? 2 : 1;
    return H.byLevel[tr.lv].filter((w) => {
      if (w.py.includes('/') || /[^\p{Script=Han}]/u.test(w.hz)) return false;
      const n = w.syl.length;
      if (n !== Array.from(w.hz).length || n < minLen || n > maxLen) return false;
      for (let i = 0; i + 1 < n; i++) if (w.tones[i] === 3 && w.tones[i + 1] === 3) return false; // evita el sandhi 3+3
      return true;
    });
  }

  function newQ() {
    const pool = trainerPool();
    if (!pool.length) { H.toast(t('No hay palabras adecuadas con estos filtros.'), 'warn'); return; }
    let w = H.pick(pool);
    if (cur && pool.length > 1 && w.id === cur.w.id) w = H.pick(pool);
    cur = { w, picks: new Array(w.syl.length).fill(0), active: 0, done: false };
    drawStage();
    setTimeout(() => H.speak(w.hz), 150);
  }

  function drawStage() {
    const st = H.$('#t-stage', root);
    if (!cur) { st.innerHTML = `<div class="empty"><div class="big">声</div><p>${t('Escucha una palabra y marca el tono de cada sílaba.')}</p><button type="button" class="btn btn-primary btn-lg" id="t-go">${H.icon('play')} ${t('Empezar')}</button></div>`; return; }
    const w = cur.w;
    st.innerHTML = `
      <div class="row gap">${H.audioBtn(w.hz, { cls: 'big' })}${H.audioBtn(w.hz, { slow: true })}</div>
      <div class="syl-slots">
        ${w.syl.map((s, i) => `<div class="slot ${i === cur.active && !cur.done ? 'active' : ''}" data-slot="${i}">
          <div class="slot-syl">${cur.done ? `<span class="${H.toneClass(w.tones[i])}">${H.esc(s)}</span>` : (cur.picks[i] ? H.esc(H.setTone(H.stripTones(s), cur.picks[i])) : '<span class="muted">?</span>')}</div>
          <div class="tone-btns">${[1, 2, 3, 4, 5].map((n) => {
            let cls = cur.picks[i] === n ? 'on' : '';
            if (cur.done) { if (w.tones[i] === n) cls = 'right'; else if (cur.picks[i] === n) cls = 'wrong'; else cls = ''; }
            return `<button type="button" class="tbtn ${n === 5 ? 'neutral' : ''} ${cls}" data-slot="${i}" data-t="${n}" title="${toneName(n)}" aria-label="${toneName(n)}" ${cur.done ? 'disabled' : ''}>${n === 5 ? '·' : `<svg viewBox="0 0 30 22"><path d="${BTN_PATH[n]}"/></svg>`}</button>`;
          }).join('')}</div>
        </div>`).join('')}
      </div>
      <div class="trainer-result">${cur.done ? `
        <div class="tr-hz ${H.hzFontClass()}" lang="zh-CN">${H.hanziHTML(w)}</div>
        <div><b>${H.pinyinHTML(w)}</b> · <span class="muted">${H.esc(w.m.length > 60 ? w.m.slice(0, 58) + '…' : w.m)}</span></div>
        <div class="${cur.ok ? 'pass' : 'fail'}" style="font-weight:700;margin-top:6px">${cur.ok ? t('¡Correcto!') : t('Casi: revisa los tonos marcados en rojo.')}</div>` : `<span class="muted">${t('Teclas <kbd>1</kbd>–<kbd>4</kbd> tonos · <kbd>5</kbd> neutro · <kbd>R</kbd> repetir')}</span>`}</div>
      ${cur.done ? `<button type="button" class="btn btn-primary" id="t-next">${t('Siguiente')} ${H.icon('arrow')} <kbd>${t('Intro')}</kbd></button>` : ''}`;
  }

  function pick(slot, n) {
    if (!cur || cur.done) return;
    cur.picks[slot] = n;
    const nextEmpty = cur.picks.findIndex((p) => !p);
    cur.active = nextEmpty < 0 ? slot : nextEmpty;
    if (nextEmpty < 0) check(); else drawStage();
  }

  function check() {
    const w = cur.w;
    cur.done = true;
    cur.ok = cur.picks.every((p, i) => p === w.tones[i]);
    const T = H.state.tones;
    T.n = (T.n || 0) + 1; T.ok = (T.ok || 0) + (cur.ok ? 1 : 0);
    T.t = T.t || {};
    w.tones.forEach((n, i) => { const r = (T.t[n] = T.t[n] || { n: 0, ok: 0 }); r.n++; if (cur.picks[i] === n) r.ok++; });
    tr.session.n++; if (cur.ok) tr.session.ok++;
    H.recordAnswer(null, cur.ok, 5);
    H.updateChrome();
    drawStage();
    drawStats();
  }

  function drawStats() {
    const T = H.state.tones;
    const box = H.$('#t-stats', root);
    const tt = T.t || {};
    box.innerHTML = `
      <h3>${t('Tu oído')}</h3>
      <div class="queue-summary mt-s" style="grid-template-columns:1fr 1fr">
        <div class="qs-box"><b>${tr.session.n ? H.pct(tr.session.ok, tr.session.n) + ' %' : '—'}</b><span>${t('Esta sesión ({ok}/{n})', { ok: tr.session.ok, n: tr.session.n })}</span></div>
        <div class="qs-box"><b>${T.n ? H.pct(T.ok || 0, T.n) + ' %' : '—'}</b><span>${t('Total ({ok}/{n})', { ok: T.ok || 0, n: T.n || 0 })}</span></div>
      </div>
      <h4>${t('Acierto por tono')}</h4>
      <div class="stack mt-s">${[1, 2, 3, 4, 5].map((n) => {
        const r = tt[n];
        const p = r && r.n ? H.pct(r.ok, r.n) : 0;
        return `<div><div class="row between"><small>${n === 5 ? t('Neutro') : t('Tono {n}', { n })}</small><small class="muted">${r && r.n ? `${p} % · ${r.ok}/${r.n}` : t('sin datos')}</small></div><div class="meter" data-tip="<b>${toneName(n)}</b><br>${r && r.n ? H.esc(t('{p} % de aciertos ({ok} de {n} sílabas)', { p, ok: r.ok, n: r.n })) : t('Sin datos todavía')}"><i style="width:${p}%"></i></div></div>`;
      }).join('')}</div>`;
  }

  function drawControls() {
    H.$('#t-ctrl', root).innerHTML = `
      ${H.levelSeg(tr.lv)}
      <div class="seg" data-group="len">${[['1', t('1 sílaba')], ['2', t('2 sílabas')], ['mix', t('Mezcla')]].map(([v, l]) => `<button type="button" class="seg-btn ${tr.len === v ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>`;
  }

  H.view('tonos', {
    title: t('Tonos y pinyin'),
    render(el) {
      root = el;
      cur = null;
      tr.lv = Math.min.apply(null, H.state.settings.levels.length ? H.state.settings.levels : [1]);
      el.innerHTML = `
        <div class="section-title" style="margin-top:0"><h3>${t('Los cuatro tonos (y el neutro)')}</h3><span class="muted"><small>${t('El mismo sonido «ma» con cinco significados')}</small></span></div>
        <div class="tone-cards">
          ${TONE_INFO.map((x) => `<div class="card tone-card">
            ${toneSvg(x)}
            <div class="tc-py"><span class="${H.toneClass(x.t)}">${x.py}</span>${H.audioBtn(x.hz)}</div>
            <div class="tc-name">${x.name} <span class="muted">(${x.chao})</span></div>
            <div class="tc-desc">${x.desc}</div>
            <div class="tc-desc"><span lang="zh-CN" class="zh">${x.hz}</span> · ${x.m}</div>
          </div>`).join('')}
        </div>
        <p class="muted mt-s"><small>${t('Los números (5-5, 3-5…) indican la altura de la voz del 1 (grave) al 5 (agudo). Colores de los tonos: rojo 1.º, verde 2.º, azul 3.º, morado 4.º y gris neutro.')}</small></p>

        <div class="section-title"><h3>${t('Entrenador de tonos')}</h3><div class="row gap wrap" id="t-ctrl"></div></div>
        <div class="trainer">
          <section class="card trainer-stage" id="t-stage"></section>
          <aside class="card" id="t-stats"></aside>
        </div>

        <div class="section-title"><h3>${t('Cambios de tono (sandhi)')}</h3></div>
        <div class="rules">
          <div class="rule"><b>${t('3.º + 3.º → 2.º + 3.º')}</b><p>${t('Cuando van dos terceros tonos seguidos, el primero se pronuncia como segundo tono. Se sigue escribiendo con 3.º tono.')}</p><div class="zh-ex">你好 nǐ hǎo → <i>ní hǎo</i> ${H.audioBtn('你好')}</div></div>
          <div class="rule"><b>${t('不 delante de 4.º tono → bú')}</b><p>${t('不 (bù) pasa a segundo tono delante de un cuarto tono. El programa oficial ya lo escribe así.')}</p><div class="zh-ex">不是 bú shì · 不去 bú qù ${H.audioBtn('不是')}</div></div>
          <div class="rule"><b>${t('一: yī, yí o yì')}</b><p>${t('一 se lee yī sola o al contar; yí delante de 4.º tono; yì delante de los tonos 1.º, 2.º y 3.º.')}</p><div class="zh-ex">一个 yí ge · 一天 yì tiān ${H.audioBtn('一天')}</div></div>
        </div>

        <div class="section-title"><h3>${t('Guía de pronunciación para hispanohablantes')}</h3></div>
        <section class="card">
          <table class="pron-table"><tbody>
            ${PRON.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
          </tbody></table>
        </section>`;
      drawControls();
      drawStage();
      drawStats();

      el.addEventListener('click', (e) => {
        const lv = e.target.closest('#t-ctrl [data-lv]');
        if (lv) { tr.lv = +lv.dataset.lv; drawControls(); if (cur) newQ(); return; }
        const ln = e.target.closest('[data-group="len"] [data-v]');
        if (ln) { tr.len = ln.dataset.v; drawControls(); if (cur) newQ(); return; }
        if (e.target.closest('#t-go') || e.target.closest('#t-next')) { newQ(); return; }
        const tb = e.target.closest('.tbtn');
        if (tb) { pick(+tb.dataset.slot, +tb.dataset.t); return; }
        const sl = e.target.closest('.slot');
        if (sl && cur && !cur.done) { cur.active = +sl.dataset.slot; drawStage(); }
      });
      H.onKey((e) => {
        if (!cur) { if (e.key === 'Enter') { newQ(); return true; } return false; }
        if (!cur.done && /^[1-5]$/.test(e.key)) { pick(cur.active, +e.key); return true; }
        if (e.key === 'r' || e.key === 'R') { H.speak(cur.w.hz); return true; }
        if ((e.key === 'Enter' || e.key === ' ') && cur.done) { newQ(); return true; }
        return false;
      });
    },
    destroy() { cur = null; }
  });
})();
