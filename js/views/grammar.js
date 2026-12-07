/* HSK Studio · Gramática */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  const G = window.HSK_GRAMMAR || [];
  const byId = new Map(G.map((g) => [g.id, g]));
  let filterLv = 0;

  const sentenceOf = (ex) => ex.t === 'c' ? ex.q.replace('___', ex.o[ex.a]) : ex.w.join('') + (ex.p || '。');
  const speakable = (s) => s.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '');

  function listView(el) {
    const st = H.state.grammar;
    const doneAll = G.filter((g) => st[g.id] && st[g.id].done).length;
    const list = filterLv ? G.filter((g) => g.lv === filterLv) : G;
    el.innerHTML = `
      <section class="card toolbar">
        <div id="g-lv">${H.levelSeg(filterLv, { all: true })}</div>
        <div class="grow"></div>
        <div class="row gap"><span class="muted">${t('Completados')}</span><b>${doneAll} / ${G.length}</b></div>
      </section>
      <p class="muted mt-s"><small>${t('Selección de estructuras clave de cada nivel según el programa oficial del HSK 3.0. Cada punto incluye explicación, ejemplos con audio y ejercicios.')}</small></p>
      ${H.LEVELS.filter((l) => !filterLv || l === filterLv).map((l) => {
        const pts = list.filter((g) => g.lv === l);
        if (!pts.length) return '';
        const d = pts.filter((g) => st[g.id] && st[g.id].done).length;
        return `<div class="section-title"><h3>${H.levelBadge(l)} &nbsp;${t('Gramática HSK {lv}', { lv: l })}</h3><span class="muted">${t('{d} / {n} completados', { d, n: pts.length })}</span></div>
          <div class="gram-grid">${pts.map((g) => {
            const r = st[g.id];
            return `<a class="card gram-card" href="#/gramatica/${g.id}">
              ${r && r.done ? `<span class="gc-status done">${H.icon('check')} ${r.best} / ${r.n}</span>` : ''}
              <span class="gc-zh" lang="zh-CN">${H.esc(g.zh)}</span>
              <span class="gc-es">${H.esc(g.title)}</span>
              <span class="gc-sum">${H.esc(g.sum)}</span>
            </a>`;
          }).join('')}</div>`;
      }).join('')}`;
    el.addEventListener('click', (e) => {
      const b = e.target.closest('#g-lv [data-lv]');
      if (!b) return;
      filterLv = +b.dataset.lv;
      H.refresh();
    });
  }

  function detailView(el, g) {
    const idx = G.indexOf(g);
    const prev = G[idx - 1], next = G[idx + 1];
    const results = new Array(g.qz.length).fill(null);
    el.innerHTML = `
      <div class="gram-detail">
        <div class="row between wrap gap mb">
          <a class="btn btn-ghost btn-sm" href="#/gramatica">${H.icon('back')} ${t('Todos los puntos')}</a>
          <div class="row gap">
            ${prev ? `<a class="btn btn-ghost btn-sm" href="#/gramatica/${prev.id}" title="${H.esc(prev.title)}">${H.icon('back')} ${t('Anterior')}</a>` : ''}
            ${next ? `<a class="btn btn-ghost btn-sm" href="#/gramatica/${next.id}" title="${H.esc(next.title)}">${t('Siguiente')} ${H.icon('arrow')}</a>` : ''}
          </div>
        </div>
        <section class="card">
          <div class="gd-head">
            <div class="row gap">${H.levelBadge(g.lv)}<span class="muted"><small>${t('Punto {i} de {n}', { i: idx + 1, n: G.length })}</small></span></div>
            <div class="gd-zh" lang="zh-CN">${H.esc(g.zh)}</div>
            <h2>${H.esc(g.title)}</h2>
          </div>
          <div class="gd-explain">${g.exp}</div>
          <div class="structure">${g.st.map((s) => `<div lang="zh-CN">${H.esc(s)}</div>`).join('')}</div>
        </section>

        <div class="section-title"><h3>${t('Ejemplos')}</h3><span class="muted"><small>${t('Pulsa el altavoz para escucharlos')}</small></span></div>
        <div class="examples">
          ${g.ex.map(([zh, py, tr]) => `<div class="ex">
            <div class="row gap">${H.audioBtn(speakable(zh))}${H.audioBtn(speakable(zh), { slow: true })}</div>
            <div><div class="ex-zh" lang="zh-CN">${H.esc(zh)}</div><div class="ex-py">${H.esc(py)}</div><div class="ex-es">${H.esc(tr)}</div></div>
          </div>`).join('')}
        </div>
        ${g.tip ? `<div class="tip mt">${H.icon('star')}<div>${g.tip}</div></div>` : ''}

        <div class="section-title"><h3>${t('Ejercicios')}</h3><button class="btn btn-ghost btn-sm" id="g-reset">${H.icon('refresh')} ${t('Repetir')}</button></div>
        <div id="g-ex"></div>
        <div id="g-score"></div>
      </div>`;

    const box = H.$('#g-ex', el);

    function renderExercises() {
      results.fill(null);
      H.$('#g-score', el).innerHTML = '';
      box.innerHTML = g.qz.map((ex, i) => {
        if (ex.t === 'c') {
          const opts = H.shuffle(ex.o.map((o, k) => ({ o, k })));
          return `<div class="exercise" data-i="${i}">
            <div class="ex-q" lang="zh-CN">${i + 1}. ${H.esc(ex.q).replace('___', '<span class="blank">　</span>')}</div>
            <div class="ex-tr">${H.esc(ex.es)}</div>
            <div class="ex-opts">${opts.map(({ o, k }) => `<button type="button" class="ex-opt" data-k="${k}" lang="zh-CN">${H.esc(o)}</button>`).join('')}</div>
            <div class="ex-feedback"></div>
          </div>`;
        }
        let toks = ex.w.map((w, k) => ({ w, k }));
        for (let n = 0; n < 8; n++) { toks = H.shuffle(toks); if (toks.map((x) => x.w).join('') !== ex.w.join('')) break; }
        return `<div class="exercise" data-i="${i}">
          <div class="ex-q">${i + 1}. ${t('Ordena la frase')}</div>
          <div class="ex-tr">${H.esc(ex.es)}</div>
          <div class="order-line" lang="zh-CN" data-empty="${H.esc(t('Toca las palabras en el orden correcto'))}"></div>
          <div class="order-bank" lang="zh-CN">${toks.map(({ w, k }) => `<button type="button" class="tok" data-k="${k}">${H.esc(w)}</button>`).join('')}</div>
          <div class="ex-feedback"></div>
        </div>`;
      }).join('');
    }

    function feedback(exEl, ok, ex) {
      const fb = H.$('.ex-feedback', exEl);
      const s = sentenceOf(ex);
      fb.className = 'ex-feedback show ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${ok ? t('¡Correcto!') : t('No es correcto. La respuesta es:')}</b>
        <div class="sol"><span lang="zh-CN">${H.esc(s)}</span>${H.audioBtn(speakable(s))}</div>
        <div class="sol-es">${H.esc(ex.es)}</div>`;
    }

    function finishCheck() {
      if (results.some((r) => r === null)) return;
      const ok = results.filter(Boolean).length;
      const n = results.length;
      const prevRec = H.state.grammar[g.id];
      H.state.grammar[g.id] = { done: 1, best: Math.max(ok, prevRec ? prevRec.best || 0 : 0), n, last: ok, ts: Date.now() };
      H.logAdd('g');
      H.updateChrome();
      const perfect = ok === n;
      H.$('#g-score', el).innerHTML = `<div class="score-banner" style="${perfect ? '' : 'background:var(--warn-soft);color:var(--warn-ink)'}">
        <span>${perfect ? t('¡Perfecto!') + ' ' : ''}${t('Has acertado {ok} de {n}.', { ok, n })}</span>
        ${next ? `<a class="btn btn-primary btn-sm" href="#/gramatica/${next.id}">${t('Siguiente punto')} ${H.icon('arrow')}</a>` : `<a class="btn btn-primary btn-sm" href="#/gramatica">${t('Volver a la lista')}</a>`}
      </div>`;
    }

    el.addEventListener('click', (e) => {
      if (e.target.closest('#g-reset')) { renderExercises(); return; }
      const exEl = e.target.closest('.exercise');
      if (!exEl) return;
      const i = +exEl.dataset.i;
      const ex = g.qz[i];
      if (results[i] !== null) return;
      const opt = e.target.closest('.ex-opt');
      if (opt && ex.t === 'c') {
        const k = +opt.dataset.k;
        const ok = k === ex.a;
        H.$$('.ex-opt', exEl).forEach((b) => { b.disabled = true; if (+b.dataset.k === ex.a) b.classList.add('right'); });
        if (!ok) opt.classList.add('wrong');
        H.$('.blank', exEl).textContent = ex.o[ex.a];
        results[i] = ok;
        feedback(exEl, ok, ex);
        finishCheck();
        return;
      }
      const tok = e.target.closest('.tok');
      if (tok && ex.t === 'o') {
        const line = H.$('.order-line', exEl), bank = H.$('.order-bank', exEl);
        if (tok.parentElement === bank) line.appendChild(tok); else bank.appendChild(tok);
        if (!bank.children.length) {
          const got = H.$$('.tok', line).map((x) => x.textContent).join('');
          const okList = [ex.w].concat(ex.alt || []).map((a) => a.join(''));
          const ok = okList.includes(got);
          results[i] = ok;
          H.$$('.tok', line).forEach((x) => { x.disabled = true; });
          line.style.borderColor = ok ? 'var(--good)' : 'var(--bad)';
          line.style.borderStyle = 'solid';
          feedback(exEl, ok, ex);
          finishCheck();
        }
      }
    });

    renderExercises();
  }

  H.view('gramatica', {
    title: t('Gramática'),
    render(el, args) {
      const g = args && args[0] ? byId.get(args[0]) : null;
      if (g) detailView(el, g); else listView(el);
    }
  });
})();
