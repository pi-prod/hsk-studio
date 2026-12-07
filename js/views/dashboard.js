/* HSK Studio · Inicio */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;

  function greeting() {
    const h = new Date().getHours();
    if (h < 6) return ['夜深了', t('Buenas noches')];
    if (h < 12) return ['早上好', t('Buenos días')];
    if (h < 20) return ['下午好', t('Buenas tardes')];
    return ['晚上好', t('Buenas noches')];
  }

  H.view('inicio', {
    title: t('Inicio'),
    render(el) {
      const S = H.state.settings;
      const L = H.todayLog();
      const done = L.r + L.q;
      const goal = Math.max(1, S.dailyGoal | 0);
      const ratio = Math.min(1, done / goal);
      const due = H.dueList().length;
      const newLeft = H.newLeftToday();
      const tot = H.levelStats(0);
      const streak = H.streak();
      const best = H.bestStreak();
      const [zh, hello] = greeting();
      const today = H.date(new Date(), { weekday: 'long', day: 'numeric', month: 'long' });
      const w = H.wordOfDay();
      const R = 74, C = 2 * Math.PI * R;
      const lvLabel = S.levels.length ? S.levels.map((l) => 'HSK ' + l).join(', ') : 'HSK 1';
      const examDate = new Date('2026-12-13T09:00:00');
      const examDay = H.date(examDate, { day: 'numeric', month: 'long', year: 'numeric' });
      const dExam = Math.ceil((examDate - new Date()) / 86400000);
      const nw = (n) => H.tn(n, '{n} palabra nueva', '{n} palabras nuevas');

      let status;
      if (done >= goal) status = t('¡Objetivo de hoy cumplido! Todo lo que hagas a partir de ahora es un extra.') + ' 加油！';
      else if (due) status = t('Tienes {due} y {nw} disponibles de {lv}.', { due: '<b>' + H.tn(due, '{n} repaso pendiente', '{n} repasos pendientes') + '</b>', nw: nw(newLeft), lv: lvLabel });
      else if (newLeft) status = t('No tienes repasos pendientes. Puedes aprender {nw} de {lv} hoy.', { nw: '<b>' + nw(newLeft) + '</b>', lv: lvLabel });
      else status = t('Has terminado los repasos y las palabras nuevas de hoy. Prueba un ejercicio de práctica o de escritura.');

      el.innerHTML = `
        <section class="card hero">
          <div>
            <div class="eyebrow">${H.esc(today)}</div>
            <h2><span class="zh">${zh}</span> · ${hello}</h2>
            <p>${status}</p>
            <div class="hero-actions">
              <a class="btn btn-primary btn-lg" href="#/tarjetas">${H.icon('cards')} ${due ? t('Repasar ahora') : t('Empezar sesión')}</a>
              <a class="btn btn-ghost btn-lg" href="#/practica">${H.icon('target')} ${t('Practicar')}</a>
            </div>
          </div>
          <div class="ring" role="img" aria-label="${t('Objetivo diario: {done} de {goal} tarjetas', { done, goal })}">
            <svg viewBox="0 0 172 172"><circle class="ring-track" cx="86" cy="86" r="${R}" fill="none" stroke-width="14"/>
              <circle class="ring-fill" cx="86" cy="86" r="${R}" fill="none" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
            <div class="ring-label"><b>${H.fmt(done)}</b><span>${t('de {goal} tarjetas<br>objetivo diario', { goal })}</span></div>
          </div>
        </section>

        <div class="stat-tiles">
          <div class="card stat"><div class="label">${H.icon('clock')} ${t('Repasos pendientes')}</div><a class="value" href="#/tarjetas">${H.fmt(due)}</a><div class="hint">${due ? t('para hoy') : t('Estás al día')}</div></div>
          <div class="card stat"><div class="label">${H.icon('star')} ${t('Nuevas hoy')}</div><div class="value">${L.n}<small> / ${S.newPerDay}</small></div><div class="hint">${t('límite diario (Ajustes)')}</div></div>
          <div class="card stat"><div class="label">${H.icon('flame')} ${t('Racha')}</div><div class="value">${streak}<small> ${H.tn(streak, 'día', 'días')}</small></div><div class="hint">${t('Mejor racha: {n}', { n: H.tn(best, '{n} día', '{n} días') })}</div></div>
          <div class="card stat"><div class="label">${H.icon('check')} ${t('Palabras aprendidas')}</div><div class="value">${H.fmt(tot.learned)}<small> / ${H.fmt(tot.total)}</small></div><div class="hint">${t('{n} dominadas', { n: H.fmt(tot.mastered) })}</div></div>
        </div>

        <div class="grid two mt">
          <section class="card wod">
            <div class="card-head"><div><h3>${t('Palabra del día')}</h3><div class="sub">${t('Elegida de {lv}', { lv: H.esc(lvLabel) })}</div></div>${H.levelBadge(w.lv)}</div>
            <div class="wod-body">
              <div class="wod-hz ${H.hzFontClass()}" lang="zh-CN" data-word="${w.id}" role="button" tabindex="0" title="${t('Ver ficha')}">${H.hanziHTML(w)}</div>
              <div>
                <div class="wod-py">${H.pinyinHTML(w)} ${H.audioBtn(w.hz)}</div>
                <div class="wod-es">${H.esc(w.m)}</div>
                <div class="row gap wrap"><span class="tag">${H.esc(H.posText(w))}</span>${H.statusBadge(w.id)}</div>
                <button class="link-btn mt-s" data-word="${w.id}">${t('Ver ficha completa →')}</button>
              </div>
            </div>
          </section>

          <section class="card">
            <div class="card-head"><div><h3>${t('Progreso por nivel')}</h3><div class="sub">${t('Palabras aprendidas sobre el total oficial')}</div></div><a class="btn btn-ghost btn-sm" href="#/analisis">${H.icon('chart')} ${t('Análisis')}</a></div>
            <div class="lvl-rows">
              ${H.LEVELS.map((l) => {
                const st = H.levelStats(l);
                return `<a class="lvl-row" href="#/vocabulario/${l}">${H.levelBadge(l)}${H.segBar(st, st.total)}<span class="num"><b>${H.fmt(st.learned)}</b> / ${H.fmt(st.total)}</span></a>`;
              }).join('')}
            </div>
            <div class="legend mt"><span><i class="k-mastered"></i>${t('Dominadas')}</span><span><i class="k-young"></i>${t('En repaso')}</span><span><i class="k-learning"></i>${t('Aprendiendo')}</span><span><i class="k-new"></i>${t('Sin empezar')}</span></div>
          </section>
        </div>

        <div class="section-title"><h3>${t('¿Qué quieres hacer?')}</h3></div>
        <div class="quick-links">
          <a class="card qlink" href="#/vocabulario"><span class="qi">${H.icon('book')}</span><div><b>${t('Explorar vocabulario')}</b><span>${t('{n} palabras oficiales', { n: H.fmt(H.words.length) })}</span></div></a>
          <a class="card qlink" href="#/hanzi"><span class="qi">${H.icon('brush')}</span><div><b>${t('Escribir hanzi')}</b><span>${t('Orden de trazos animado')}</span></div></a>
          <a class="card qlink" href="#/gramatica"><span class="qi">${H.icon('grammar')}</span><div><b>${t('Gramática')}</b><span>${t('{n} puntos con ejercicios', { n: (window.HSK_GRAMMAR || []).length })}</span></div></a>
          <a class="card qlink" href="#/tonos"><span class="qi">${H.icon('wave')}</span><div><b>${t('Entrenar tonos')}</b><span>${t('Escucha y reconoce')}</span></div></a>
          <a class="card qlink" href="#/practica"><span class="qi">${H.icon('target')}</span><div><b>${t('Simulacro de examen')}</b><span>${t('Comprensión y lectura')}</span></div></a>
          <a class="card qlink" href="#/analisis"><span class="qi">${H.icon('chart')}</span><div><b>${t('Ver tu progreso')}</b><span>${t('Gráficos y estadísticas')}</span></div></a>
        </div>

        <div class="section-title"><h3>${t('Sobre el HSK 3.0')}</h3></div>
        <div class="grid two">
          <section class="card">
            <table class="hsk-table">
              <thead><tr><th>${t('Nivel')}</th><th class="num">${t('Palabras nuevas')}</th><th class="num">${t('Acumuladas')}</th><th class="num">${t('Hanzi nuevos*')}</th></tr></thead>
              <tbody>${H.LEVELS.map((l) => `<tr><td>${H.levelBadge(l)}</td><td class="num">${H.fmt(H.LEVEL_META[l].count)}</td><td class="num">${H.fmt(H.LEVEL_META[l].cum)}</td><td class="num">${H.fmt(H.charsByLevel[l].length)}</td></tr>`).join('')}</tbody>
            </table>
            <p class="muted mt-s"><small>${t('* Caracteres distintos que aparecen por primera vez en el vocabulario de cada nivel (cálculo de la app).')}</small></p>
          </section>
          <section class="card stack">
            <p>${t('El vocabulario de esta web es la <b>lista oficial del Programa del examen HSK (HSK 3.0, 2025)</b>, publicada por el Centro de Educación y Cooperación Lingüística (CLEC) del Ministerio de Educación de China, que sustituye al antiguo HSK 2.0 en los niveles 1 a 6.')}</p>
            <div class="note accent">${H.icon('info')}<div>${dExam > 0
              ? t('Los primeros exámenes HSK 1–6 con el nuevo programa se celebran el <b>{date}</b> ({left}).', { date: examDay, left: H.tn(dExam, 'falta {n} día', 'faltan {n} días') })
              : t('Desde el <b>{date}</b> los exámenes HSK 1–6 se basan en este nuevo programa.', { date: examDay })}</div></div>
            <p class="muted"><small>${t('Las traducciones al español, las explicaciones de gramática y los ejercicios son de elaboración propia y no forman parte del material oficial.')}</small></p>
          </section>
        </div>`;

      requestAnimationFrame(() => requestAnimationFrame(() => {
        const f = el.querySelector('.ring-fill');
        if (f) f.style.strokeDashoffset = String(C * (1 - ratio));
      }));
      el.addEventListener('click', (e) => {
        const tg = e.target.closest('[data-word]');
        if (tg) H.showWord(+tg.dataset.word);
      });
      el.addEventListener('keydown', (e) => {
        const tg = e.target.closest('.wod-hz');
        if (tg && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); H.showWord(+tg.dataset.word); }
      });
    }
  });
})();
