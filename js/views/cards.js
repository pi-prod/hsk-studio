/* HSK Studio · Tarjetas (repetición espaciada y práctica libre) */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  let root = null;
  let sess = null;
  let opt = { src: 'random', size: 20 };

  // El modo 'es' es «significado → hanzi» en el idioma de la interfaz (la clave se conserva por compatibilidad).
  const LANG = H.LANGS[H.lang] || { name: 'Español', zh: '西' };
  const MODES = {
    hz: ['汉', t('Hanzi → significado'), t('Ves el carácter y recuerdas su pinyin y significado.')],
    es: [LANG.zh, LANG.name + ' → hanzi', t('Ves el significado y recuerdas cómo se dice y escribe.')],
    audio: ['听', t('Audio → significado'), t('Escuchas la palabra y la reconoces.')],
    py: ['拼', t('Pinyin → hanzi'), t('Ves el pinyin y recuerdas el carácter.')]
  };
  const SOURCES = { random: t('Al azar'), hard: t('Las más falladas'), learning: t('En aprendizaje'), learned: t('Ya aprendidas') };
  const RATE = [t('Otra vez'), t('Difícil'), t('Bien'), t('Fácil')];

  /* ------------------------------------------------------------ setup */
  function drawSetup() {
    const S = H.state.settings;
    const due = H.dueList();
    const newAvail = H.newCandidates(S.levels);
    const newToday = Math.min(H.newLeftToday(), newAvail.length);
    const free = S.studyType === 'free';
    root.innerHTML = `
      <div class="setup-grid">
        <section class="card">
          <div class="card-head"><div><h3>${t('Nueva sesión')}</h3><div class="sub">${t('Elige cómo quieres estudiar')}</div></div></div>
          <div class="opt-group"><span class="label">${t('Tipo de estudio')}</span>
            <div class="mode-cards" data-group="type">
              <button type="button" class="mode-card ${!free ? 'on' : ''}" data-v="srs"><span class="mc-ic">记</span><b>${t('Repetición espaciada')}</b><span>${t('Repasos programados y palabras nuevas. Recomendado a diario.')}</span></button>
              <button type="button" class="mode-card ${free ? 'on' : ''}" data-v="free"><span class="mc-ic">练</span><b>${t('Práctica libre')}</b><span>${t('Repasa lo que quieras sin alterar la programación.')}</span></button>
            </div>
          </div>
          <div class="opt-group"><span class="label">${t('Niveles')}</span>
            <div id="c-lv">${H.levelSeg(S.levels, { multi: true })}</div>
            <div class="help">${free ? t('Las palabras se eligen de los niveles marcados.') : t('Las palabras nuevas se toman de los niveles marcados, en el orden del programa oficial. Los repasos pendientes incluyen todos los niveles.')}</div>
          </div>
          <div class="opt-group"><span class="label">${t('Anverso de la tarjeta')}</span>
            <div class="mode-cards" data-group="mode">
              ${Object.keys(MODES).map((k) => `<button type="button" class="mode-card ${S.cardMode === k ? 'on' : ''}" data-v="${k}"><span class="mc-ic">${MODES[k][0]}</span><b>${MODES[k][1]}</b><span>${MODES[k][2]}</span></button>`).join('')}
            </div>
          </div>
          ${free ? `<div class="opt-group"><span class="label">${t('Qué palabras')}</span>
            <div class="seg" data-group="src">${Object.keys(SOURCES).map((k) => `<button type="button" class="seg-btn ${opt.src === k ? 'on' : ''}" data-v="${k}">${SOURCES[k]}</button>`).join('')}</div>
            <div class="seg mt-s" data-group="size">${[10, 20, 50].map((n) => `<button type="button" class="seg-btn ${opt.size === n ? 'on' : ''}" data-v="${n}">${t('{n} tarjetas', { n })}</button>`).join('')}</div>
          </div>` : ''}
          <button type="button" class="btn btn-primary btn-lg btn-block" id="c-start">${H.icon('play')} ${free ? t('Empezar práctica') : (due.length + newToday ? H.tn(due.length + newToday, 'Empezar ({n} tarjeta)', 'Empezar ({n} tarjetas)') : t('No hay tarjetas para hoy'))}</button>
        </section>
        <aside class="card">
          <h3>${t('Para hoy')}</h3>
          <div class="queue-summary mt-s">
            <div class="qs-box"><b class="t3">${H.fmt(newToday)}</b><span>${t('Nuevas')}</span></div>
            <div class="qs-box"><b class="t1">${H.fmt(due.filter((id) => H.card(id).i < 1).length)}</b><span>${t('Aprendiendo')}</span></div>
            <div class="qs-box"><b class="t2">${H.fmt(due.filter((id) => H.card(id).i >= 1).length)}</b><span>${t('Repasos')}</span></div>
          </div>
          <div class="note">${H.icon('info')}<div>${t('Puedes aprender <b>{a}</b> palabras nuevas al día (has empezado {b} hoy). Quedan <b>{c}</b> palabras sin empezar en los niveles marcados. Cambia el límite en <a href="#/ajustes">Ajustes</a>.', { a: S.newPerDay, b: H.todayLog().n, c: H.fmt(newAvail.length) })}</div></div>
          <hr>
          <h4>${t('Atajos de teclado')}</h4>
          <div class="shortcuts mt-s">
            <kbd>${t('Espacio')}</kbd><span>${t('Girar la tarjeta')}</span>
            <kbd>1</kbd><span>${t('Otra vez (no la sabía)')}</span>
            <kbd>2</kbd><span>${t('Difícil')}</span>
            <kbd>3</kbd><span>${t('Bien')}</span>
            <kbd>4</kbd><span>${t('Fácil')}</span>
            <kbd>P</kbd><span>${t('Escuchar la palabra')}</span>
          </div>
          <hr>
          <h4>${t('¿Cómo funciona?')}</h4>
          <p class="muted mt-s"><small>${t('Cada palabra se programa según tu respuesta: si la recuerdas bien, el siguiente repaso se aleja (1 día, 3 días, 1 semana…); si fallas, vuelve enseguida. Así repasas justo antes de olvidarla. Una palabra cuenta como <b>aprendida</b> cuando su intervalo es de al menos 1 día, y como <b>dominada</b> a partir de 21 días.')}</small></p>
        </aside>
      </div>`;
  }

  function setupClick(e) {
    const S = H.state.settings;
    const lv = e.target.closest('[data-lv]');
    if (lv) {
      const l = +lv.dataset.lv;
      const set = new Set(S.levels);
      if (set.has(l)) { if (set.size > 1) set.delete(l); } else set.add(l);
      S.levels = Array.from(set).sort();
      H.save(); drawSetup(); return;
    }
    const b = e.target.closest('[data-group] [data-v]');
    if (b) {
      const g = b.closest('[data-group]').dataset.group;
      const v = b.dataset.v;
      if (g === 'type') S.studyType = v;
      if (g === 'mode') S.cardMode = v;
      if (g === 'src') opt.src = v;
      if (g === 'size') opt.size = +v;
      H.save(); drawSetup(); return;
    }
    if (e.target.closest('#c-start')) start();
  }

  /* ---------------------------------------------------------- sesiones */
  function newSession(type, items, label) {
    sess = { type, mode: H.state.settings.cardMode, label, queue: items, done: 0, ok: 0, ko: 0, newSeen: 0, failed: new Set(), t0: Date.now(), cardStart: 0, flipped: false, finished: false };
    drawCard();
  }

  function start() {
    const S = H.state.settings;
    if (S.studyType === 'free') {
      const pool = [];
      S.levels.forEach((l) => H.byLevel[l].forEach((w) => pool.push(w.id)));
      let ids;
      if (opt.src === 'random') ids = H.sample(pool, opt.size);
      else if (opt.src === 'hard') {
        ids = pool.filter((id) => { const c = H.card(id); return c && c.ko > 0; })
          .sort((a, b) => { const A = H.card(a), B = H.card(b); return (B.ko / (B.ok + B.ko)) - (A.ko / (A.ok + A.ko)) || B.ko - A.ko; })
          .slice(0, opt.size);
        ids = H.shuffle(ids);
      } else if (opt.src === 'learning') ids = H.sample(pool.filter((id) => ['learning', 'young'].includes(H.status(id))), opt.size);
      else ids = H.sample(pool.filter((id) => H.isLearned(id)), opt.size);
      if (!ids.length) {
        H.toast(opt.src === 'hard' ? t('Aún no has fallado ninguna palabra en estos niveles.') : t('No hay palabras de ese tipo en los niveles marcados.'), 'warn');
        return;
      }
      newSession('free', ids.map((id) => ({ id, kind: 'rev' })), t('Práctica libre') + ' · ' + SOURCES[opt.src]);
      return;
    }
    const due = H.dueList();
    const nw = H.newCandidates(S.levels).slice(0, H.newLeftToday());
    if (!due.length && !nw.length) {
      H.toast(t('¡Estás al día! Prueba la práctica libre o sube el límite de palabras nuevas.'), 'good', 4500);
      return;
    }
    const rev = due.map((id) => ({ id, kind: H.card(id).i >= 1 ? 'rev' : 'lrn' }));
    const news = nw.map((id) => ({ id, kind: 'new' }));
    const q = [];
    const step = news.length && rev.length ? Math.max(1, Math.floor(rev.length / news.length)) : 0;
    let ni = 0;
    rev.forEach((r, i) => { q.push(r); if (step && (i + 1) % step === 0 && ni < news.length) q.push(news[ni++]); });
    while (ni < news.length) q.push(news[ni++]);
    newSession('srs', q, t('Repetición espaciada') + ' · ' + S.levels.map((l) => 'HSK ' + l).join(', '));
  }

  /* ------------------------------------------------------------ tarjeta */
  function sizeCls(w) { const n = Array.from(w.hz).length; return n >= 4 ? 'xlong' : n === 3 ? 'long' : ''; }

  function frontHTML(w) {
    const S = H.state.settings;
    const hint = `<div class="face-hint">${t('Pulsa espacio o haz clic para girar')}</div>`;
    const lv = H.levelBadge(w.lv);
    switch (sess.mode) {
      case 'es': return `${lv}<div class="fc-es front">${H.esc(w.m)}</div><div class="fc-pos">${H.esc(H.posText(w))}</div>${hint}`;
      case 'audio': return `${lv}${H.audioBtn(w.hz, { cls: 'big' })}<div class="muted">${t('Escucha y recuerda el significado')}</div>${hint}`;
      case 'py': return `${lv}<div class="fc-py" style="font-size:40px">${H.pinyinHTML(w)}</div><div class="fc-pos">${H.esc(H.posText(w))}</div>${hint}`;
      default: return `${lv}<div class="fc-hz ${sizeCls(w)} ${H.hzFontClass()}" lang="zh-CN">${H.esc(w.hz)}</div>${S.showPinyinFront ? `<div class="fc-py">${H.pinyinHTML(w)}</div>` : ''}${hint}`;
    }
  }
  function backHTML(w) {
    const chars = Array.from(w.hz);
    const sy = H.charSyllables(w);
    const parts = chars.length > 1 ? chars.map((c, i) => {
      if (!H.isHan(c) || sy[i] === 'r') return '';
      const m = (H.charMeaning(c).split(';')[0] || '').trim();
      return `<span><b>${c}</b>${H.esc(sy[i] || '')}${m ? ' · ' + H.esc(m.length > 22 ? m.slice(0, 21) + '…' : m) : ''}</span>`;
    }).join('') : '';
    return `${H.levelBadge(w.lv)}
      <div class="corner">${H.audioBtn(w.hz)}${H.audioBtn(w.hz, { slow: true })}<button type="button" class="audio-btn" data-info="${w.id}" title="${t('Ver ficha completa')}" aria-label="${t('Ver ficha completa')}">${H.icon('info')}</button></div>
      <div class="fc-hz ${sizeCls(w)} ${H.hzFontClass()}" lang="zh-CN">${H.hanziHTML(w)}</div>
      <div class="fc-py">${H.pinyinHTML(w)}</div>
      <div class="fc-es">${H.esc(w.m)}</div>
      <div class="fc-pos">${H.esc(H.posText(w))}</div>
      ${parts ? `<div class="fc-chars">${parts}</div>` : ''}`;
  }

  function drawCard() {
    const item = sess.queue[0];
    if (!item) { finish(); return; }
    const w = H.word(item.id);
    if (!w) { sess.queue.shift(); drawCard(); return; }
    sess.flipped = false;
    sess.cardStart = Date.now();
    const total = sess.done + sess.queue.length;
    const cnt = { new: 0, lrn: 0, rev: 0 };
    sess.queue.forEach((x) => cnt[x.kind]++);
    root.innerHTML = `
      <div class="session">
        <div class="session-top">
          <button type="button" class="btn btn-ghost btn-sm" id="c-exit">${H.icon('back')} ${t('Terminar')}</button>
          <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${sess.done}"><i style="width:${H.pct(sess.done, total)}%"></i></div>
          ${sess.type === 'srs'
            ? `<div class="counters"><span class="c-new" title="${t('Nuevas')}">${cnt.new}</span><span class="c-lrn" title="${t('Aprendiendo')}">${cnt.lrn}</span><span class="c-rev" title="${t('Repasos')}">${cnt.rev}</span></div>`
            : `<div class="counters"><span>${sess.done + 1} / ${total}</span></div>`}
        </div>
        <div class="flash-wrap">
          <div class="flashcard" id="fc" tabindex="0" role="button" aria-label="${t('Tarjeta: pulsa para ver la respuesta')}">
            <div class="face front">${frontHTML(w)}</div>
            <div class="face back" aria-hidden="true">${backHTML(w)}</div>
          </div>
        </div>
        <div class="answer-bar single" id="c-answer"><button type="button" class="btn btn-primary btn-lg" id="c-flip">${t('Mostrar respuesta')} <kbd>${t('Espacio')}</kbd></button></div>
        <p class="muted center mt-s"><small>${H.esc(sess.label)}</small></p>
      </div>`;
    if (sess.mode === 'audio') H.speak(w.hz);
  }

  function flip() {
    if (!sess || sess.flipped) return;
    const item = sess.queue[0];
    const w = H.word(item.id);
    sess.flipped = true;
    const fc = H.$('#fc', root);
    fc.classList.add('flipped');
    H.$('.face.back', root).removeAttribute('aria-hidden');
    H.$('.face.front', root).setAttribute('aria-hidden', 'true');
    const bar = H.$('#c-answer', root);
    if (sess.type === 'srs') {
      const iv = H.previewIvls(item.id);
      bar.className = 'answer-bar';
      bar.innerHTML = RATE.map((l, i) => `<button type="button" class="rate r${i + 1}" data-q="${i + 1}">${l}<small>${H.ivlText(iv[i])}</small><kbd>${i + 1}</kbd></button>`).join('');
    } else {
      bar.className = 'answer-bar two';
      bar.innerHTML = `<button type="button" class="rate r1" data-free="0">${t('No lo sabía')}<small>${t('volverá a salir')}</small><kbd>1</kbd></button><button type="button" class="rate r3" data-free="1">${t('Lo sabía')}<small>${t('siguiente')}</small><kbd>2</kbd></button>`;
    }
    if (H.state.settings.autoplay && sess.mode !== 'audio') H.speak(w.hz);
  }

  function rate(q) {
    if (!sess.flipped) return;
    const item = sess.queue.shift();
    const secs = (Date.now() - sess.cardStart) / 1000;
    const wasNew = H.status(item.id) === 'new';
    const c = H.review(item.id, q, secs);
    sess.done++;
    if (q > 1) sess.ok++; else { sess.ko++; sess.failed.add(item.id); }
    if (wasNew) sess.newSeen++;
    if (c.d - Date.now() < 30 * 60000) {
      sess.queue.splice(Math.min(sess.queue.length, q === 1 ? 3 : 7), 0, { id: item.id, kind: 'lrn' });
    }
    H.updateChrome();
    drawCard();
  }

  function answerFree(ok) {
    if (!sess.flipped) return;
    const item = sess.queue.shift();
    H.recordAnswer(item.id, ok, (Date.now() - sess.cardStart) / 1000);
    sess.done++;
    if (ok) sess.ok++;
    else {
      sess.ko++; sess.failed.add(item.id);
      if ((item.rep || 0) < 2) sess.queue.splice(Math.min(sess.queue.length, 4), 0, { id: item.id, kind: 'lrn', rep: (item.rep || 0) + 1 });
    }
    H.updateChrome();
    drawCard();
  }

  function finish() {
    sess.finished = true;
    drawSummary();
  }

  function drawSummary() {
    const acc = H.pct(sess.ok, sess.done);
    const secs = (Date.now() - sess.t0) / 1000;
    const failed = Array.from(sess.failed).map(H.word).filter(Boolean);
    const big = !sess.done ? '加油' : acc >= 90 ? '太棒了' : acc >= 70 ? '很好' : '加油';
    root.innerHTML = `
      <div class="session">
        <section class="card summary-hero">
          <div class="big">${big}</div>
          <h2>${sess.done ? t('Sesión completada') : t('Sesión terminada')}</h2>
          <p class="muted">${H.esc(sess.label)}</p>
          <div class="summary-stats">
            <div class="qs-box"><b>${H.fmt(sess.done)}</b><span>${t('Respuestas')}</span></div>
            <div class="qs-box"><b>${acc} %</b><span>${t('Aciertos')}</span></div>
            <div class="qs-box"><b>${H.fmt(sess.newSeen)}</b><span>${t('Palabras nuevas')}</span></div>
            <div class="qs-box"><b>${H.fmtDuration(secs)}</b><span>${t('Tiempo')}</span></div>
          </div>
          ${failed.length ? `<h4 class="mb">${t('Palabras que fallaste')}</h4><div class="mini-list mb">${failed.map((w) => `<button type="button" class="rel-chip" data-word="${w.id}"><b lang="zh-CN">${H.esc(w.hz)}</b><span>${H.esc(w.py)}</span><em>${H.esc(w.m.split(';')[0])}</em></button>`).join('')}</div>` : ''}
          <div class="row gap wrap" style="justify-content:center">
            <button type="button" class="btn btn-primary" id="c-new">${H.icon('refresh')} ${t('Nueva sesión')}</button>
            ${failed.length ? `<button type="button" class="btn btn-soft" id="c-failed">${H.icon('cards')} ${t('Practicar los fallos ({n})', { n: failed.length })}</button>` : ''}
            <a class="btn btn-ghost" href="#/analisis">${H.icon('chart')} ${t('Ver análisis')}</a>
          </div>
        </section>
      </div>`;
  }

  /* ------------------------------------------------------- eventos */
  function onClick(e) {
    if (!sess || (sess.finished && !e.target.closest('.summary-hero'))) { setupClick(e); return; }
    if (sess.finished) {
      if (e.target.closest('#c-new')) { sess = null; drawSetup(); return; }
      if (e.target.closest('#c-failed')) { const ids = Array.from(sess.failed); newSession('free', H.shuffle(ids).map((id) => ({ id, kind: 'rev' })), t('Repaso de fallos')); return; }
      const wd = e.target.closest('[data-word]');
      if (wd) H.showWord(+wd.dataset.word);
      return;
    }
    if (e.target.closest('#c-exit')) { if (sess.done) finish(); else { sess = null; drawSetup(); } return; }
    const info = e.target.closest('[data-info]');
    if (info) { H.showWord(+info.dataset.info); return; }
    if (e.target.closest('[data-say]')) return;
    if (e.target.closest('#c-flip') || e.target.closest('#fc')) { flip(); return; }
    const r = e.target.closest('[data-q]');
    if (r) { rate(+r.dataset.q); return; }
    const f = e.target.closest('[data-free]');
    if (f) answerFree(f.dataset.free === '1');
  }

  function onKey(e) {
    if (!sess || sess.finished) return false;
    const onBtn = e.target.closest && e.target.closest('button:not(#fc), a');
    if ((e.key === ' ' || e.key === 'Enter') && !onBtn) {
      if (!sess.flipped) { flip(); return true; }
      if (sess.type === 'srs' && e.key === ' ') { rate(3); return true; }
      return true;
    }
    if (e.key === 'p' || e.key === 'P') { const it = sess.queue[0]; if (it) H.speak(H.word(it.id).hz); return true; }
    if (sess.flipped && /^[1-4]$/.test(e.key)) {
      const n = +e.key;
      if (sess.type === 'srs') rate(n);
      else if (n <= 2) answerFree(n === 2);
      return true;
    }
    return false;
  }

  H.view('tarjetas', {
    title: t('Tarjetas'),
    render(el) {
      root = el;
      el.addEventListener('click', onClick);
      H.onKey(onKey);
      if (H.pendingSession) {
        const p = H.pendingSession; H.pendingSession = null;
        const ids = p.ids.filter((id) => H.byId.has(+id));
        if (ids.length) { newSession('free', H.shuffle(ids).map((id) => ({ id: +id, kind: 'rev' })), p.label); return; }
      }
      if (sess && !sess.finished) { drawCard(); return; }
      if (sess && sess.finished) { drawSummary(); return; }
      drawSetup();
    },
    destroy() { if (!/^#\/tarjetas/.test(location.hash)) sess = null; }
  });
})();
