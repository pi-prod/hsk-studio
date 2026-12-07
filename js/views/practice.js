/* HSK Studio · Práctica y simulacro de examen */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  let root = null;
  let quiz = null;
  let timerId = null;
  const opt = { mode: 'mean', lv: 0, src: 'level', n: 20 };
  const SECS = 45;

  const MODES = {
    mean: ['义', t('Significado'), t('Ves el hanzi y eliges su significado.')],
    hz: ['字', t('Reconocer hanzi'), t('Ves el significado y eliges los caracteres.')],
    listen: ['听', t('Comprensión auditiva'), t('Escuchas una palabra y eliges su significado.')],
    tone: ['声', t('Pinyin y tonos'), t('Eliges el pinyin con los tonos correctos.')],
    exam: ['考', t('Simulacro de examen'), t('Audición, lectura y gramática con tiempo límite.')]
  };
  const SRC = { level: t('Solo este nivel'), cum: t('Acumulado'), learned: t('Mis palabras aprendidas') };
  const KIND_LABEL = { mean: t('Lectura'), hz: t('Lectura'), listen: t('Audición'), tone: t('Pinyin'), gram: t('Gramática') };

  const short = (s) => { s = String(s); return s.length > 70 ? s.slice(0, 68) + '…' : s; };

  function wordPool() {
    const lv = opt.lv;
    if (opt.src === 'level') return H.byLevel[lv].slice();
    if (opt.src === 'cum') return H.words.filter((w) => w.lv <= lv);
    return H.words.filter((w) => w.lv <= lv && H.isLearned(w.id));
  }

  function makeWordQ(kind, w) {
    if (kind === 'tone') {
      const right = w.syl.map((s) => s.toLowerCase()).join(' ');
      const opts = H.shuffle([right].concat(H.toneVariants(w, 3)));
      return { kind, w, say: w.hz, options: opts.map((o) => ({ html: H.esc(o), ok: o === right })) };
    }
    const key = kind === 'hz' ? 'hz' : 'm';
    const ds = H.distractors(w, 3, key);
    const all = H.shuffle([w].concat(ds));
    return {
      kind, w, say: w.hz,
      options: all.map((x) => ({ html: key === 'hz' ? `<span class="zh-big ${H.hzFontClass()}" lang="zh-CN">${H.esc(x.hz)}</span>` : H.esc(short(x.m)), ok: x.id === w.id }))
    };
  }
  function makeGramQ(g, q) {
    const opts = H.shuffle(q.o.map((o, k) => ({ o, k })));
    return { kind: 'gram', g, q, say: q.q.replace('___', q.o[q.a]).replace(/（[^）]*）/g, ''), options: opts.map(({ o, k }) => ({ html: `<span class="zh-big" lang="zh-CN" style="font-size:22px">${H.esc(o)}</span>`, ok: k === q.a })) };
  }

  function build() {
    const pool = wordPool();
    if (pool.length < 4) {
      H.toast(opt.src === 'learned' ? t('Necesitas al menos 4 palabras aprendidas en estos niveles. Prueba con «Solo este nivel».') : t('No hay suficientes palabras.'), 'warn', 5000);
      return null;
    }
    const n = opt.n;
    let qs = [];
    if (opt.mode === 'exam') {
      const nL = Math.round(n * 0.4), nG = Math.round(n * 0.2), nR = n - nL - nG;
      const ws = H.sample(pool, nL + nR);
      ws.slice(0, nL).forEach((w) => qs.push(makeWordQ('listen', w)));
      ws.slice(nL).forEach((w, i) => qs.push(makeWordQ(i % 2 ? 'hz' : 'mean', w)));
      const gq = [];
      (window.HSK_GRAMMAR || []).filter((g) => g.lv <= opt.lv).forEach((g) => g.qz.forEach((q) => { if (q.t === 'c') gq.push([g, q]); }));
      H.sample(gq, nG).forEach(([g, q]) => qs.push(makeGramQ(g, q)));
      if (qs.length < n) H.sample(pool.filter((w) => !ws.includes(w)), n - qs.length).forEach((w) => qs.push(makeWordQ('mean', w)));
    } else {
      let p = pool;
      if (opt.mode === 'tone') p = pool.filter((w) => !w.py.includes('/') && w.syl.length <= 4 && w.syl.length === Array.from(w.hz).length);
      qs = H.sample(p, n).map((w) => makeWordQ(opt.mode, w));
    }
    return qs;
  }

  /* -------------------------------------------------------------- setup */
  function drawSetup() {
    if (!opt.lv) opt.lv = Math.max.apply(null, H.state.settings.levels.length ? H.state.settings.levels : [1]);
    const hist = (H.state.quizHist || []).slice(-8).reverse();
    root.innerHTML = `
      <div class="practice-modes" data-group="mode">
        ${Object.keys(MODES).map((k) => `<button type="button" class="pm ${opt.mode === k ? 'on' : ''}" data-v="${k}"><span class="pm-ic">${MODES[k][0]}</span><b>${MODES[k][1]}</b><span>${MODES[k][2]}</span></button>`).join('')}
      </div>
      <div class="grid two mt">
        <section class="card">
          <div class="opt-group"><span class="label">${t('Nivel')}</span><div id="p-lv">${H.levelSeg(opt.lv)}</div></div>
          <div class="opt-group"><span class="label">${t('Palabras')}</span>
            <div class="seg" data-group="src">${Object.keys(SRC).map((k) => `<button type="button" class="seg-btn ${opt.src === k ? 'on' : ''}" data-v="${k}">${k === 'cum' ? t('Acumulado (HSK 1–{lv})', { lv: opt.lv }) : SRC[k]}</button>`).join('')}</div>
          </div>
          <div class="opt-group"><span class="label">${t('Número de preguntas')}</span>
            <div class="seg" data-group="n">${[10, 20, 30].map((n) => `<button type="button" class="seg-btn ${opt.n === n ? 'on' : ''}" data-v="${n}">${n}</button>`).join('')}</div>
          </div>
          ${opt.mode === 'exam' ? `<div class="note mb">${H.icon('info')}<div>${t('Simulacro orientativo: 40 % audición, 40 % lectura y 20 % gramática, con {s} s por pregunta. <b>No reproduce el formato oficial</b> del examen; sirve para medir tu dominio del vocabulario y la gramática del nivel. Referencia para aprobar: 60 %.', { s: SECS })}</div></div>` : ''}
          <button type="button" class="btn btn-primary btn-lg btn-block" id="p-start">${H.icon('play')} ${t('Empezar')}</button>
        </section>
        <section class="card">
          <div class="card-head"><h3>${t('Últimos resultados')}</h3></div>
          ${hist.length ? `<table class="hsk-table"><thead><tr><th>${t('Fecha')}</th><th>${t('Modo')}</th><th>${t('Nivel')}</th><th class="num">${t('Resultado')}</th></tr></thead><tbody>
            ${hist.map((h) => `<tr><td>${H.date(h.ts, { day: 'numeric', month: 'short' })}</td><td>${H.esc((MODES[h.mode] || ['', h.mode])[1])}</td><td>${H.levelBadge(h.lv)}</td><td class="num"><b>${H.pct(h.ok, h.n)} %</b> <span class="muted">(${h.ok}/${h.n})</span></td></tr>`).join('')}
          </tbody></table>` : `<div class="empty"><div class="big">考</div><p>${t('Aún no has hecho ninguna práctica. ¡Empieza por un modo de arriba!')}</p></div>`}
        </section>
      </div>`;
  }

  /* -------------------------------------------------------------- quiz */
  function start() {
    const qs = build();
    if (!qs || !qs.length) return;
    quiz = { qs, i: 0, ok: 0, answers: [], t0: Date.now(), qStart: 0, answered: false, mode: opt.mode, lv: opt.lv };
    drawQ();
  }

  function promptHTML(q) {
    const w = q.w;
    switch (q.kind) {
      case 'mean': return `<div class="prompt-label">${t('¿Qué significa?')}</div><div class="q-hz ${H.hzFontClass()}" lang="zh-CN">${H.esc(w.hz)}</div>${H.state.settings.showPinyinFront ? `<div class="fc-py">${H.pinyinHTML(w)}</div>` : ''}`;
      case 'hz': return `<div class="prompt-label">${t('¿Cómo se escribe?')}</div><div class="q-es">${H.esc(short(w.m))}</div><div class="fc-pos">${H.esc(H.posText(w))}</div>`;
      case 'listen': return `<div class="prompt-label">${t('Escucha y elige el significado')}</div><div class="row gap">${H.audioBtn(w.hz, { cls: 'big' })}${H.audioBtn(w.hz, { slow: true })}</div><div class="muted"><small>${t('Pulsa <kbd>R</kbd> para repetir')}</small></div>`;
      case 'tone': return `<div class="prompt-label">${t('Elige el pinyin correcto')}</div><div class="q-hz ${H.hzFontClass()}" lang="zh-CN">${H.esc(w.hz)}</div><div class="muted">${H.esc(short(w.m))}</div>`;
      case 'gram': return `<div class="prompt-label">${t('Completa la frase')}</div><div class="q-sent" lang="zh-CN">${H.esc(q.q.q).replace('___', '<span class="ex-q"><span class="blank">　</span></span>')}</div>`;
    }
    return '';
  }

  function drawQ() {
    clearInterval(timerId);
    const q = quiz.qs[quiz.i];
    if (!q) { finish(); return; }
    quiz.answered = false;
    quiz.qStart = Date.now();
    const n = quiz.qs.length;
    const exam = quiz.mode === 'exam';
    root.innerHTML = `
      <div class="quiz">
        <div class="session-top">
          <button type="button" class="btn btn-ghost btn-sm" id="p-exit">${H.icon('back')} ${t('Salir')}</button>
          <div class="progress"><i style="width:${H.pct(quiz.i, n)}%"></i></div>
          <div class="counters"><span>${quiz.i + 1} / ${n}</span>${exam ? `<span class="timer" id="p-timer">${H.icon('clock')} <span>${SECS}</span> s</span>` : ''}</div>
        </div>
        <section class="card quiz-card">
          ${exam ? `<span class="tag">${KIND_LABEL[q.kind]}</span>` : ''}
          ${promptHTML(q)}
        </section>
        <div class="quiz-opts">${q.options.map((o, k) => `<button type="button" class="qopt" data-k="${k}"><kbd>${k + 1}</kbd><span>${o.html}</span></button>`).join('')}</div>
        <div class="quiz-foot"><div class="quiz-reveal" id="p-reveal"></div><button type="button" class="btn btn-primary" id="p-next" hidden>${quiz.i + 1 < n ? t('Siguiente') : t('Ver resultado')} ${H.icon('arrow')} <kbd>${t('Intro')}</kbd></button></div>
      </div>`;
    if (q.kind === 'listen') H.speak(q.w.hz);
    if (exam) {
      let left = SECS;
      timerId = setInterval(() => {
        left--;
        const tm = H.$('#p-timer', root);
        if (tm) { tm.querySelector('span').textContent = left; tm.classList.toggle('low', left <= 10); }
        if (left <= 0) { clearInterval(timerId); answer(-1); }
      }, 1000);
    }
  }

  function answer(k) {
    if (!quiz || quiz.answered) return;
    clearInterval(timerId);
    quiz.answered = true;
    const q = quiz.qs[quiz.i];
    const ok = k >= 0 && q.options[k].ok;
    const secs = (Date.now() - quiz.qStart) / 1000;
    if (ok) quiz.ok++;
    quiz.answers.push({ q, ok });
    H.recordAnswer(q.w ? q.w.id : null, ok, secs);
    H.$$('.qopt', root).forEach((b, i) => { b.disabled = true; if (q.options[i].ok) b.classList.add('right'); else if (i === k) b.classList.add('wrong'); });
    const rev = H.$('#p-reveal', root);
    const timeout = k < 0 ? `<span class="tag">${t('Tiempo agotado')}</span>` : '';
    if (q.w) {
      rev.innerHTML = `${timeout}<b class="${H.hzFontClass()}" lang="zh-CN">${H.hanziHTML(q.w)}</b><span>${H.pinyinHTML(q.w)}</span><span class="muted">${H.esc(short(q.w.m))}</span>${H.audioBtn(q.w.hz)}`;
      if (q.kind !== 'listen' && H.state.settings.autoplay) H.speak(q.w.hz);
    } else {
      const s = q.q.q.replace('___', q.q.o[q.q.a]);
      rev.innerHTML = `${timeout}<b lang="zh-CN" style="font-size:17px">${H.esc(s)}</b><span class="muted">${H.esc(q.q.es)}</span>${H.audioBtn(q.say)}`;
      const blank = H.$('.blank', root); if (blank) blank.textContent = q.q.o[q.q.a];
    }
    const nx = H.$('#p-next', root); nx.hidden = false; nx.focus();
    H.updateChrome();
  }

  function next() { if (!quiz || !quiz.answered) return; quiz.i++; drawQ(); }

  function finish() {
    clearInterval(timerId);
    const n = quiz.qs.length;
    const pct = H.pct(quiz.ok, n);
    H.state.quizHist = (H.state.quizHist || []).concat([{ ts: Date.now(), mode: quiz.mode, lv: quiz.lv, n, ok: quiz.ok }]).slice(-200);
    H.save();
    const wrong = quiz.answers.filter((a) => !a.ok);
    const exam = quiz.mode === 'exam';
    const pass = pct >= 60;
    let breakdown = '';
    if (exam) {
      const by = {};
      quiz.answers.forEach((a) => { const k = KIND_LABEL[a.q.kind]; by[k] = by[k] || [0, 0]; by[k][1]++; if (a.ok) by[k][0]++; });
      breakdown = `<div class="summary-stats">${Object.keys(by).map((k) => `<div class="qs-box"><b>${H.pct(by[k][0], by[k][1])} %</b><span>${k} (${by[k][0]}/${by[k][1]})</span></div>`).join('')}<div class="qs-box"><b>${H.fmtDuration((Date.now() - quiz.t0) / 1000)}</b><span>${t('Tiempo total')}</span></div></div>`;
    }
    const wrongWords = wrong.filter((a) => a.q.w).map((a) => a.q.w);
    root.innerHTML = `
      <div class="quiz">
        <section class="card summary-hero">
          <div class="prompt-label muted">${H.esc(MODES[quiz.mode][1])} · HSK ${quiz.lv}</div>
          <div class="result-score ${exam ? (pass ? 'pass' : 'fail') : ''}">${pct} %</div>
          <p class="muted mt-s">${t('{ok} de {n} respuestas correctas', { ok: quiz.ok, n })}${exam ? ' · ' + (pass ? t('¡Aprobado! (referencia: 60 %)') : t('Aún no llegas al 60 % de referencia. ¡Sigue practicando!')) : ''}</p>
          ${breakdown}
          <div class="row gap wrap" style="justify-content:center">
            <button type="button" class="btn btn-primary" id="p-again">${H.icon('refresh')} ${t('Repetir')}</button>
            ${wrongWords.length ? `<button type="button" class="btn btn-soft" id="p-drill">${H.icon('cards')} ${t('Repasar fallos en tarjetas ({n})', { n: wrongWords.length })}</button>` : ''}
            <button type="button" class="btn btn-ghost" id="p-setup">${t('Cambiar modo')}</button>
          </div>
        </section>
        ${wrong.length ? `<div class="section-title"><h3>${t('Fallos')}</h3><span class="muted">${wrong.length}</span></div>
          <div class="mistakes">${wrong.map((a) => a.q.w
            ? `<button type="button" class="mistake" data-word="${a.q.w.id}"><b class="${H.hzFontClass()}" lang="zh-CN">${H.esc(a.q.w.hz)}</b><span>${H.pinyinHTML(a.q.w)}</span><span>${H.esc(short(a.q.w.m))}</span>${H.levelBadge(a.q.w.lv)}</button>`
            : `<a class="mistake" href="#/gramatica/${a.q.g.id}"><b lang="zh-CN" style="font-size:17px">${H.esc(a.q.q.q.replace('___', a.q.q.o[a.q.q.a]))}</b><span></span><span>${H.esc(a.q.g.title)}</span><span class="tag">${t('Gramática')}</span></a>`).join('')}</div>` : ''}
      </div>`;
    quiz.done = true;
    quiz.wrongIds = wrongWords.map((w) => w.id);
  }

  function onClick(e) {
    if (!quiz) {
      const lv = e.target.closest('#p-lv [data-lv]');
      if (lv) { opt.lv = +lv.dataset.lv; drawSetup(); return; }
      const b = e.target.closest('[data-group] [data-v]');
      if (b) {
        const g = b.closest('[data-group]').dataset.group;
        if (g === 'mode') opt.mode = b.dataset.v;
        if (g === 'src') opt.src = b.dataset.v;
        if (g === 'n') opt.n = +b.dataset.v;
        drawSetup(); return;
      }
      if (e.target.closest('#p-start')) start();
      return;
    }
    if (quiz.done) {
      if (e.target.closest('#p-again')) { quiz = null; start(); return; }
      if (e.target.closest('#p-setup')) { quiz = null; drawSetup(); return; }
      if (e.target.closest('#p-drill')) { H.startCustomSession(quiz.wrongIds, t('Fallos de la práctica')); return; }
      const m = e.target.closest('[data-word]');
      if (m) H.showWord(+m.dataset.word);
      return;
    }
    if (e.target.closest('#p-exit')) {
      clearInterval(timerId);
      if (quiz.answers.length) finish(); else { quiz = null; drawSetup(); }
      return;
    }
    if (e.target.closest('#p-next')) { next(); return; }
    const o = e.target.closest('.qopt');
    if (o) answer(+o.dataset.k);
  }

  H.view('practica', {
    title: t('Práctica y examen'),
    render(el) {
      root = el;
      quiz = null;
      clearInterval(timerId);
      el.addEventListener('click', onClick);
      H.onKey((e) => {
        if (!quiz || quiz.done) return false;
        if (/^[1-4]$/.test(e.key) && !quiz.answered) { answer(+e.key - 1); return true; }
        if ((e.key === 'Enter' || e.key === ' ') && quiz.answered) { next(); return true; }
        if ((e.key === 'r' || e.key === 'R') && quiz.qs[quiz.i] && quiz.qs[quiz.i].w) { H.speak(quiz.qs[quiz.i].w.hz); return true; }
        return false;
      });
      drawSetup();
    },
    destroy() { clearInterval(timerId); quiz = null; }
  });
})();
