/* HSK Studio · Escritura de hanzi (orden de trazos con Hanzi Writer) */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  const CDN = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js';
  let hwPromise = null;
  let root = null;
  let writer = null;
  let token = 0;
  let strokes = 0;
  let outlineOn = true;
  const cur = { lv: 1, ch: '' };

  const guideLabel = (on) => t('Guía: {v}', { v: on ? t('sí') : t('no') });
  const errorsText = (n) => H.tn(n, '{n} error', '{n} errores');

  function loadHW() {
    if (window.HanziWriter) return Promise.resolve(true);
    if (hwPromise) return hwPromise;
    hwPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = CDN; s.async = true;
      const tm = setTimeout(() => resolve(!!window.HanziWriter), 12000);
      s.onload = () => { clearTimeout(tm); resolve(!!window.HanziWriter); };
      s.onerror = () => { clearTimeout(tm); hwPromise = null; s.remove(); resolve(false); };
      document.head.appendChild(s);
    });
    return hwPromise;
  }

  function colors() {
    const cs = getComputedStyle(document.documentElement);
    const v = (n) => cs.getPropertyValue(n).trim();
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return { stroke: v('--text') || '#1d1a17', outline: dark ? '#3a3a3e' : '#ddd5ca', drawing: v('--accent') || '#c8322a', highlight: dark ? '#f2a39e' : '#e98a84' };
  }

  const rec = (c) => (H.state.hanzi[c] = H.state.hanzi[c] || { a: 0, n: 0, best: null, last: 0 });
  const cellState = (c) => { const r = H.state.hanzi[c]; return !r ? '' : r.n > 0 ? 'done' : r.a > 0 ? 'tried' : ''; };

  function feedback(msg, type) {
    const fb = H.$('#h-fb', root);
    if (!fb) return;
    fb.className = 'hz-feedback ' + (type || '');
    fb.innerHTML = msg;
  }
  function meta() {
    const m = H.$('#h-meta', root);
    if (!m) return;
    const r = H.state.hanzi[cur.ch];
    const n = r ? r.n : 0;
    const best = r && r.best != null ? (r.best === 0 ? t('sin errores') : errorsText(r.best)) : '—';
    m.innerHTML = `<span>${t('Trazos:')} <b>${strokes || '—'}</b></span><span>${t('Completado:')} <b>${H.tn(n, '{n} vez', '{n} veces')}</b></span><span>${t('Mejor resultado:')} <b>${best}</b></span>`;
  }
  function setButtons(enabled) {
    H.$$('[data-act="animate"],[data-act="quiz"],[data-act="dict"],[data-act="outline"],[data-act="reset"]', root).forEach((b) => (b.disabled = !enabled));
  }

  function fallback(ch, why) {
    writer = null;
    const box = H.$('#writer', root);
    if (!box) return;
    box.innerHTML = `<div class="writer-fallback ${H.hzFontClass()}" lang="zh-CN">${H.esc(ch)}</div>`;
    setButtons(false);
    feedback(why === 'lib'
      ? `${H.icon('info')} ${t('El animador de trazos (Hanzi Writer) necesita conexión a internet. Se muestra el carácter de referencia.')}`
      : `${H.icon('info')} ${t('No hay datos de trazos para este carácter. Se muestra el carácter de referencia.')}`, '');
  }

  function setupWriter(ch) {
    const my = ++token;
    writer = null; strokes = 0; outlineOn = true;
    const box = H.$('#writer', root);
    if (!box) return;
    box.innerHTML = '';
    setButtons(false);
    feedback(t('Cargando trazos…'), '');
    meta();
    loadHW().then((ok) => {
      if (my !== token || !H.$('#writer', root)) return;
      if (!ok) { fallback(ch, 'lib'); return; }
      const size = box.clientWidth || 320;
      const col = colors();
      try {
        writer = window.HanziWriter.create(box, ch, {
          width: size, height: size, padding: 22,
          showOutline: true, showCharacter: true,
          strokeColor: col.stroke, outlineColor: col.outline, drawingColor: col.drawing, highlightColor: col.highlight,
          drawingWidth: 18, strokeAnimationSpeed: 1, delayBetweenStrokes: 260,
          onLoadCharDataSuccess: (data) => {
            if (my !== token) return;
            strokes = data && data.strokes ? data.strokes.length : 0;
            setButtons(true); meta();
            const ob = H.$('[data-act="outline"]', root); if (ob) ob.textContent = guideLabel(true);
            feedback(t('Pulsa <b>Ver orden de trazos</b> para ver la animación o <b>Practicar</b> para escribirlo tú.'), '');
          },
          onLoadCharDataError: () => { if (my === token) fallback(ch, 'data'); }
        });
      } catch (e) { console.error(e); fallback(ch, 'data'); }
    });
  }

  function startQuiz(guided) {
    if (!writer) return;
    const ch = cur.ch;
    try { writer.cancelQuiz(); } catch (e) { /* nada */ }
    writer.hideCharacter();
    if (guided) writer.showOutline(); else writer.hideOutline();
    outlineOn = guided;
    const ob = H.$('[data-act="outline"]', root); if (ob) ob.textContent = guideLabel(guided);
    rec(ch).a++; H.save();
    const hint = guided ? 2 : 3;
    feedback(guided ? t('Dibuja los trazos en orden sobre la guía, con el ratón o el dedo.') : t('Escríbelo de memoria. Si fallas 3 veces un trazo, verás una pista.'), '');
    writer.quiz({
      showHintAfterMisses: hint,
      highlightOnComplete: true,
      onCorrectStroke: (d) => feedback(`${H.icon('check')} ${t('Trazo {i} de {n}', { i: d.strokeNum + 1, n: d.strokeNum + 1 + d.strokesRemaining })}`, 'good'),
      onMistake: (d) => feedback(`${H.icon('x')} ${d.mistakesOnStroke >= hint ? t('Ese no es el trazo {i}: fíjate en la pista.', { i: d.strokeNum + 1 }) : t('Ese no es el trazo {i}.', { i: d.strokeNum + 1 })} ${t('Errores: {n}', { n: d.totalMistakes })}`, 'bad'),
      onComplete: (s) => {
        if (cur.ch !== ch) return;
        const r = rec(ch);
        r.n++; r.last = Date.now();
        r.best = r.best == null ? s.totalMistakes : Math.min(r.best, s.totalMistakes);
        H.logAdd('w');
        H.updateChrome();
        feedback(`${H.icon('check')} ${s.totalMistakes ? t('¡Completado con {e}!', { e: errorsText(s.totalMistakes) }) : t('¡Completado sin errores!')} ${t('Pulsa <b>Siguiente</b> o repítelo.')}`, 'good');
        meta();
        const cell = H.$(`.hz-cell[data-c="${ch}"]`, root);
        if (cell) { cell.classList.remove('tried'); cell.classList.add('done'); }
      }
    });
  }

  function scrollCell(cell) {
    const g = cell.parentElement;
    if (!g || g.scrollHeight <= g.clientHeight) return;
    const top = cell.offsetTop - g.offsetTop;
    if (top < g.scrollTop || top + cell.offsetHeight > g.scrollTop + g.clientHeight) g.scrollTop = Math.max(0, top - g.clientHeight / 2);
  }

  function drawGrid() {
    const g = H.$('#h-grid', root);
    const list = H.charsByLevel[cur.lv] || [];
    H.$('#h-count', root).textContent = t('{n} caracteres nuevos en HSK {lv}', { n: list.length, lv: cur.lv });
    g.innerHTML = list.map((c) => `<button type="button" class="hz-cell ${cellState(c)} ${c === cur.ch ? 'on' : ''}" data-c="${c}" lang="zh-CN" title="${H.esc((H.charInfo.get(c).py || []).join(', '))}">${c}</button>`).join('');
    const on = H.$('.hz-cell.on', g);
    if (on) scrollCell(on);
  }

  function drawHead() {
    const ch = cur.ch;
    const info = H.charInfo.get(ch);
    const mean = H.charMeaning(ch);
    const words = info ? info.words.map(H.word).sort((a, b) => a.lv - b.lv || a.hz.length - b.hz.length || a.id - b.id) : [];
    const py = info && info.py.length ? info.py.map((p) => `<span class="${H.toneClass(H.toneOf(p))}">${H.esc(p)}</span>`).join(' · ') : '—';
    H.$('#h-head', root).innerHTML = `
      <div>
        <div class="py">${py} ${H.audioBtn(ch)}</div>
        <div class="mean">${mean ? H.esc(mean) : words.length ? t('Aparece en {list}', { list: words.slice(0, 3).map((w) => `${H.esc(w.hz)} (${H.esc(w.m.split(';')[0])})`).join(', ') }) : t('Carácter fuera del vocabulario HSK 1–6.')}</div>
      </div>
      <div>${info ? H.levelBadge(info.lv) : `<span class="tag muted">${t('Fuera de la lista')}</span>`}</div>`;
    H.$('#h-words', root).innerHTML = words.length
      ? words.slice(0, 16).map((w) => `<button type="button" class="rel-chip" data-word="${w.id}"><b lang="zh-CN">${H.esc(w.hz)}</b><span>${H.esc(w.py)}</span><em>${H.esc(w.m.split(';')[0])}</em><small>HSK ${w.lv}</small></button>`).join('') + (words.length > 16 ? `<span class="tag muted">${t('+{n} más', { n: words.length - 16 })}</span>` : '')
      : `<p class="muted">${t('Este carácter no aparece en el vocabulario oficial.')}</p>`;
  }

  function select(ch, opts = {}) {
    cur.ch = ch;
    const info = H.charInfo.get(ch);
    if (info && info.lv !== cur.lv) { cur.lv = info.lv; H.$('#h-lv', root).innerHTML = H.levelSeg(cur.lv); drawGrid(); }
    else H.$$('.hz-cell', root).forEach((b) => b.classList.toggle('on', b.dataset.c === ch));
    const on = H.$('.hz-cell.on', root);
    if (on && !opts.noScroll) scrollCell(on);
    history.replaceState(null, '', '#/hanzi/' + encodeURIComponent(ch));
    drawHead();
    setupWriter(ch);
  }

  function step(d) {
    const list = H.charsByLevel[cur.lv];
    let i = list.indexOf(cur.ch);
    if (i < 0) i = d > 0 ? -1 : 0;
    const n = list[(i + d + list.length) % list.length];
    if (n) select(n);
  }

  H.view('hanzi', {
    title: t('Escritura de hanzi'),
    render(el, args) {
      root = el;
      const want = args && args[0] ? Array.from(args[0]).find(H.isHan) : '';
      if (want) { cur.ch = want; const info = H.charInfo.get(want); if (info) cur.lv = info.lv; }
      if (!cur.ch) cur.ch = H.charsByLevel[cur.lv][0];
      el.innerHTML = `
        <div class="hanzi-layout">
          <aside class="card hz-list">
            <div class="search-box">${H.icon('search')}<input class="input" id="h-q" type="search" placeholder="${H.esc(t('Escribe o pega un carácter (p. ej. 爱)'))}" aria-label="${t('Buscar carácter')}"></div>
            <div id="h-lv">${H.levelSeg(cur.lv)}</div>
            <div class="row between"><small class="muted" id="h-count"></small><small class="muted">${t('Verde: completado')}</small></div>
            <div class="hz-grid" id="h-grid"></div>
          </aside>
          <section class="hz-stage">
            <div class="card">
              <div class="hz-head" id="h-head"></div>
              <div class="writer-area mt">
                <div class="writer-box">
                  <svg class="grid-bg" viewBox="0 0 320 320" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="320" y2="320"/><line x1="320" y1="0" x2="0" y2="320"/><line x1="160" y1="0" x2="160" y2="320"/><line x1="0" y1="160" x2="320" y2="160"/></svg>
                  <div id="writer" aria-label="${t('Zona de escritura')}"></div>
                </div>
                <div class="hz-controls">
                  <button type="button" class="btn btn-primary" data-act="animate">${H.icon('play')} ${t('Ver orden de trazos')}</button>
                  <button type="button" class="btn btn-soft" data-act="quiz">${H.icon('brush')} ${t('Practicar con guía')}</button>
                  <button type="button" class="btn btn-ghost" data-act="dict">${H.icon('eye')} ${t('De memoria (sin guía)')}</button>
                  <div class="row gap"><button type="button" class="btn btn-ghost btn-sm" data-act="outline">${guideLabel(true)}</button><button type="button" class="btn btn-ghost btn-sm" data-act="reset">${H.icon('refresh')} ${t('Reiniciar')}</button></div>
                  <div class="row gap"><button type="button" class="btn btn-ghost btn-sm" data-act="prev">${H.icon('back')} ${t('Anterior')}</button><button type="button" class="btn btn-ghost btn-sm" data-act="next">${t('Siguiente')} ${H.icon('arrow')}</button></div>
                  <div class="hz-feedback" id="h-fb" aria-live="polite"></div>
                  <div class="hz-meta" id="h-meta"></div>
                </div>
              </div>
            </div>
            <div class="card"><h4>${t('Palabras con este carácter')}</h4><div class="wd-related mt-s" id="h-words"></div></div>
            <p class="muted"><small>${t('Datos de trazos: proyecto abierto Make Me a Hanzi, a través de la librería Hanzi Writer (requiere conexión a internet).')} ${t('Atajos:')} <kbd>←</kbd> <kbd>→</kbd> ${t('cambiar carácter')} · <kbd>A</kbd> ${t('animar')} · <kbd>Q</kbd> ${t('practicar')}.</small></p>
          </section>
        </div>`;
      drawGrid();
      select(cur.ch, { noScroll: false });

      const q = H.$('#h-q', el);
      const go = () => { const c = Array.from(q.value).find(H.isHan); if (c) { select(c); q.select(); } };
      q.addEventListener('input', H.debounce(go, 250));
      q.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });

      el.addEventListener('click', (e) => {
        const lv = e.target.closest('#h-lv [data-lv]');
        if (lv) { cur.lv = +lv.dataset.lv; H.$('#h-lv', el).innerHTML = H.levelSeg(cur.lv); drawGrid(); select(H.charsByLevel[cur.lv][0]); return; }
        const cell = e.target.closest('.hz-cell');
        if (cell) { select(cell.dataset.c, { noScroll: true }); return; }
        const wd = e.target.closest('[data-word]');
        if (wd) { H.showWord(+wd.dataset.word); return; }
        const a = e.target.closest('[data-act]');
        if (!a) return;
        const act = a.dataset.act;
        if (act === 'prev') return step(-1);
        if (act === 'next') return step(1);
        if (!writer) return;
        if (act === 'animate') {
          try { writer.cancelQuiz(); } catch (er) { /* nada */ }
          feedback(t('Observa el orden de los trazos…'), '');
          writer.animateCharacter({ onComplete: () => feedback(t('Ahora prueba a escribirlo tú: <b>Practicar con guía</b>.'), '') });
        }
        if (act === 'quiz') startQuiz(true);
        if (act === 'dict') startQuiz(false);
        if (act === 'outline') { outlineOn = !outlineOn; if (outlineOn) writer.showOutline(); else writer.hideOutline(); a.textContent = guideLabel(outlineOn); }
        if (act === 'reset') { try { writer.cancelQuiz(); } catch (er) { /* nada */ } writer.showCharacter(); writer.showOutline(); outlineOn = true; H.$('[data-act="outline"]', el).textContent = guideLabel(true); feedback(t('Listo para empezar de nuevo.'), ''); }
      });

      H.onKey((e) => {
        if (e.key === 'ArrowRight') { step(1); return true; }
        if (e.key === 'ArrowLeft') { step(-1); return true; }
        if ((e.key === 'a' || e.key === 'A') && writer) { H.$('[data-act="animate"]', el).click(); return true; }
        if ((e.key === 'q' || e.key === 'Q') && writer) { startQuiz(true); return true; }
        return false;
      });
    },
    destroy() { token++; if (writer) { try { writer.cancelQuiz(); } catch (e) { /* nada */ } } writer = null; }
  });
})();
