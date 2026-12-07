/* HSK Studio · Análisis del progreso (gráficos SVG con tooltip y vista de tabla) */
(function () {
  'use strict';
  const H = window.H;
  const DAY = 86400000;
  let root = null;
  let regs = [];
  let onResize = null;

  /* ------------------------------------------------------- utilidades */
  function niceStep(raw) {
    if (raw <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const n = raw / p;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
  }
  function scaleY(dataMax) {
    if (!(dataMax > 0)) dataMax = 4;
    const step = Math.max(1, niceStep(dataMax / 4));
    return { max: Math.ceil(dataMax / step) * step, step };
  }
  const colPath = (x, y, w, h) => { const r = Math.min(4, h, w / 2); return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`; };
  const barPath = (x, y, w, h) => { const r = Math.min(4, w, h / 2); return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`; };
  const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const dLong = (d) => d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const dShort = (d) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');
  const table = (head, rows, numCols = []) => `<table class="viz-table"><thead><tr>${head.map((h, i) => `<th class="${numCols.includes(i) ? 'num' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${numCols.includes(i) ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  /** Columnas verticales, una serie. data: [{label, v, tip, mark}] */
  function columnChart(w, data, o = {}) {
    const total = data.reduce((a, d) => a + d.v, 0);
    if (!total) return `<div class="chart-empty">${o.empty || 'Sin datos todavía.'}</div>`;
    const h = o.h || 210, ml = 40, mr = 8, mt = 18, mb = 26;
    const pw = Math.max(50, w - ml - mr), ph = h - mt - mb;
    const { max, step } = scaleY(Math.max.apply(null, data.map((d) => d.v)));
    const n = data.length, band = pw / n, bw = Math.min(24, Math.max(3, band * 0.66));
    const every = n <= 14 ? (band < 34 ? 2 : 1) : Math.ceil(n / Math.max(4, Math.floor(pw / 60)));
    let s = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${H.esc(o.label || '')}">`;
    for (let t = 0; t <= max + 1e-9; t += step) {
      const y = Math.round(mt + ph - (t / max) * ph) + 0.5;
      s += `<line class="${t === 0 ? 'baseline' : 'gridline'}" x1="${ml}" x2="${w - mr}" y1="${y}" y2="${y}"/><text x="${ml - 8}" y="${y + 4}" text-anchor="end">${H.fmt(t)}</text>`;
    }
    data.forEach((d, i) => {
      const x = ml + i * band + (band - bw) / 2;
      const bh = (d.v / max) * ph, y = mt + ph - bh;
      s += `<g class="mark"><rect class="hit" x="${ml + i * band}" y="${mt}" width="${band}" height="${ph}" data-tip="${H.esc(d.tip)}"/>`;
      if (d.v > 0) s += `<path class="bar" d="${colPath(x, y, bw, bh)}" pointer-events="none"/>`;
      if (d.mark && d.v > 0) s += `<text class="val" x="${x + bw / 2}" y="${y - 6}" text-anchor="middle">${H.fmt(d.v)}</text>`;
      if ((o.labelFrom === 'start' ? i : n - 1 - i) % every === 0) s += `<text x="${x + bw / 2}" y="${h - 7}" text-anchor="middle">${H.esc(d.label)}</text>`;
      s += '</g>';
    });
    return s + '</svg>';
  }

  /** Barras horizontales, una serie. data: [{label, v, tip, text}] */
  function hBarChart(w, data, o = {}) {
    if (!data.length || !data.some((d) => d.v > 0)) return `<div class="chart-empty">${o.empty || 'Sin datos todavía.'}</div>`;
    const lw = o.labelW || 110, mr = 58, row = 32, bh = 16;
    const h = data.length * row + 8;
    const pw = Math.max(40, w - lw - mr);
    const max = o.max || Math.max.apply(null, data.map((d) => d.v));
    let s = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${H.esc(o.label || '')}">`;
    s += `<line class="baseline" x1="${lw + 0.5}" x2="${lw + 0.5}" y1="2" y2="${h - 4}"/>`;
    data.forEach((d, i) => {
      const y = 4 + i * row + (row - bh) / 2;
      const bw = max ? (d.v / max) * pw : 0;
      s += `<g class="mark"><rect class="hit" x="0" y="${4 + i * row}" width="${w}" height="${row}" data-tip="${H.esc(d.tip)}"/>`;
      s += `<text x="${lw - 10}" y="${y + bh / 2 + 4}" text-anchor="end">${H.esc(d.label)}</text>`;
      if (bw > 0) s += `<path class="bar" d="${barPath(lw + 1, y, Math.max(2, bw), bh)}" pointer-events="none"/>`;
      s += `<text class="val" x="${lw + 1 + Math.max(2, bw) + 8}" y="${y + bh / 2 + 4}">${H.esc(d.text != null ? d.text : H.fmt(d.v))}</text></g>`;
    });
    return s + '</svg>';
  }

  /* ------------------------------------------------------------ datos */
  function activity(key) { const l = H.state.log[key]; return l ? { a: l.r + l.q + l.w + l.g, l } : { a: 0, l: null }; }

  function heatmap(w) {
    const goal = Math.max(1, H.state.settings.dailyGoal | 0);
    const step = 16, cell = 13, left = 28, top = 18;
    const weeks = H.clamp(Math.floor((w - left - 4) / step), 8, 53);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dow = (today.getDay() + 6) % 7;
    const start = new Date(today.getTime() - (dow + (weeks - 1) * 7) * DAY);
    const h = top + 7 * step + 4;
    const width = left + weeks * step;
    let s = `<svg width="${width}" height="${h}" viewBox="0 0 ${width} ${h}" role="img" aria-label="Actividad diaria de las últimas ${weeks} semanas">`;
    ['L', '', 'X', '', 'V', '', 'D'].forEach((d, i) => { if (d) s += `<text x="${left - 8}" y="${top + i * step + 10}" text-anchor="end">${d}</text>`; });
    let lastMonth = -1;
    for (let wk = 0; wk < weeks; wk++) {
      const first = new Date(start.getTime() + wk * 7 * DAY + 2 * 3600000);
      if (first.getMonth() !== lastMonth && first.getDate() <= 7) {
        s += `<text x="${left + wk * step}" y="${top - 6}">${first.toLocaleDateString('es-ES', { month: 'short' }).replace('.', '')}</text>`;
        lastMonth = first.getMonth();
      }
      for (let d = 0; d < 7; d++) {
        const date = new Date(start.getTime() + (wk * 7 + d) * DAY + 2 * 3600000);
        if (date > new Date(today.getTime() + DAY - 1)) continue;
        const key = H.dayKey(date);
        const { a, l } = activity(key);
        let idx = 0;
        if (a > 0) { const r = a / goal; idx = 1 + [0.25, 0.5, 0.75, 1, 1.5, 2].filter((t) => r >= t).length; }
        const tip = `<b>${dLong(date)}</b><br>` + (a ? `${l.r} tarjetas · ${l.q} preguntas de práctica${l.w ? ` · ${l.w} hanzi escritos` : ''}${l.g ? ` · ${l.g} puntos de gramática` : ''}<br>${H.fmtDuration(l.s)} de estudio` : 'Sin actividad');
        s += `<rect class="cell ${key === H.dayKey() ? 'today' : ''}" x="${left + wk * step}" y="${top + d * step}" width="${cell}" height="${cell}" rx="3" style="fill:var(--h${idx})" data-tip="${H.esc(tip)}"/>`;
      }
    }
    s += '</svg>';
    return `<div class="heat-wrap">${s}</div>
      <div class="heat-legend"><span>Menos</span>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<i style="background:var(--h${i})${i === 0 ? ';box-shadow:inset 0 0 0 1px var(--border)' : ''}"></i>`).join('')}<span>Más</span><span class="muted" style="margin-left:8px">(respecto a tu objetivo de ${goal}/día)</span></div>`;
  }

  /* ------------------------------------------------------------- vista */
  function reg(id, draw, tableFn) {
    const card = H.$('#' + id, root);
    if (!card) return;
    const r = { card, draw, table: tableFn, mode: 'chart' };
    regs.push(r);
    paint(r);
  }
  function paint(r) {
    const box = H.$('.chart', r.card);
    if (r.mode === 'table') { box.innerHTML = `<div class="viz-table-wrap">${r.table()}</div>`; return; }
    const w = Math.floor(box.clientWidth || 600);
    box.innerHTML = r.draw(w);
  }
  const chartCard = (id, title, sub, extra = '') => `
    <section class="card chart-card" id="${id}">
      <div class="card-head"><div><h3>${title}</h3>${sub ? `<div class="sub">${sub}</div>` : ''}</div>
        <div class="seg chart-tools" role="group" aria-label="Vista"><button type="button" class="seg-btn on" data-view="chart">Gráfico</button><button type="button" class="seg-btn" data-view="table">Tabla</button></div></div>
      ${extra}<div class="chart"></div>
    </section>`;

  H.view('analisis', {
    title: 'Análisis',
    render(el) {
      root = el;
      regs = [];
      const cards = H.state.cards;
      const total = H.levelStats(0);
      const known = H.knownChars();
      const allChars = H.charInfo.size;
      const logs = H.state.log;
      const keys = Object.keys(logs);
      const secs = keys.reduce((a, k) => a + (logs[k].s || 0), 0);
      // precisión de los últimos 30 días
      let ans = 0, good = 0;
      for (let i = 0; i < 30; i++) { const l = logs[H.dayKey(new Date(Date.now() - i * DAY))]; if (l) { ans += l.r + l.q; good += l.c + l.qc; } }
      const hasData = Object.keys(cards).length || keys.length;

      el.innerHTML = `
        ${hasData ? '' : `<div class="note accent mb">${H.icon('info')}<div>Todavía no hay datos de estudio. Empieza una sesión de <a href="#/tarjetas">tarjetas</a> o una <a href="#/practica">práctica</a> y aquí verás tu evolución.</div></div>`}
        <div class="kpis">
          <div class="card stat"><div class="label">Palabras aprendidas</div><div class="value">${H.fmt(total.learned)}</div><div class="hint">de ${H.fmt(total.total)} (${H.pct(total.learned, total.total)} %)</div></div>
          <div class="card stat"><div class="label">Dominadas</div><div class="value">${H.fmt(total.mastered)}</div><div class="hint">intervalo de 21 días o más</div></div>
          <div class="card stat"><div class="label">Caracteres conocidos</div><div class="value">${H.fmt(known.size)}</div><div class="hint">de ${H.fmt(allChars)} en HSK 1–6</div></div>
          <div class="card stat"><div class="label">Aciertos (30 días)</div><div class="value">${ans ? H.pct(good, ans) + ' %' : '—'}</div><div class="hint">${H.fmt(ans)} respuestas</div></div>
          <div class="card stat"><div class="label">Racha</div><div class="value">${H.streak()} <small>${H.streak() === 1 ? 'día' : 'días'}</small></div><div class="hint">mejor: ${H.bestStreak()}</div></div>
          <div class="card stat"><div class="label">Tiempo de estudio</div><div class="value">${H.fmtDuration(secs)}</div><div class="hint">${keys.filter((k) => H.activityOn(k)).length} días activos</div></div>
        </div>

        <div class="mt">${chartCard('c-levels', 'Progreso por nivel', 'Estado de las palabras oficiales de cada nivel', `<div class="legend mb"><span><i class="k-mastered"></i>Dominadas</span><span><i class="k-young"></i>En repaso</span><span><i class="k-learning"></i>Aprendiendo</span><span><i class="k-new"></i>Sin empezar</span></div>`)}</div>

        <section class="card mt">
          <div class="card-head"><div><h3>Preparación de vocabulario para cada examen</h3><div class="sub">Palabras aprendidas sobre el total acumulado que exige cada nivel</div></div></div>
          <div class="readiness">${H.LEVELS.map((l) => {
            let lr = 0; for (let k = 1; k <= l; k++) lr += H.levelStats(k).learned;
            const cum = H.LEVEL_META[l].cum, p = H.pct(lr, cum);
            return `<div class="ready" data-tip="<b>HSK ${l}</b><br>${H.fmt(lr)} de ${H.fmt(cum)} palabras acumuladas (${p} %)">${H.levelBadge(l)}<b>${p} %</b><small>${H.fmt(lr)} / ${H.fmt(cum)}</small><div class="meter"><i style="width:${p}%"></i></div></div>`;
          }).join('')}</div>
        </section>

        <div class="mt">${chartCard('c-heat', 'Actividad diaria', 'Tarjetas, preguntas, hanzi escritos y gramática de cada día')}</div>

        <div class="grid two mt">
          ${chartCard('c-daily', 'Respuestas por día', 'Últimos 30 días (tarjetas + práctica)')}
          ${chartCard('c-fore', 'Repasos programados', 'Próximos 14 días (hoy incluye los atrasados)')}
        </div>
        <div class="grid two mt">
          ${chartCard('c-ivl', 'Solidez de la memoria', 'Palabras por intervalo de repaso actual')}
          ${chartCard('c-chars', 'Caracteres conocidos por nivel', '% de los caracteres nuevos de cada nivel que ya conoces')}
        </div>
        <div class="grid two mt">
          ${chartCard('c-pos', 'Palabras aprendidas por categoría', 'Categoría gramatical principal')}
          <section class="card chart-card">
            <div class="card-head"><div><h3>Palabras más difíciles</h3><div class="sub">Menor porcentaje de aciertos (mínimo 2 intentos)</div></div></div>
            <div class="hard-list" id="hard"></div>
          </section>
        </div>
        <section class="card mt">
          <div class="card-head"><div><h3>Últimas palabras aprendidas</h3><div class="sub">Las que han superado la fase de aprendizaje más recientemente</div></div></div>
          <div class="wd-related" id="recent"></div>
        </section>`;

      /* --- progreso por nivel (barra segmentada alta) --- */
      reg('c-levels', (w) => {
        const barW = w > 600 ? w - 64 - 120 - 28 : w - 68;
        const parts = [['mastered', 'Dominadas'], ['young', 'En repaso'], ['learning', 'Aprendiendo']];
        return `<div class="level-bars">${H.LEVELS.map((l) => {
          const st = H.levelStats(l);
          const segs = parts.map(([k, name]) => {
            if (!st[k]) return '';
            const share = st[k] / st.total;
            const lab = `${H.pct(st[k], st.total)} %`;
            const fits = share * barW >= lab.length * 7 + 16;
            return `<span class="sb-${k}" style="width:${share * 100}%" tabindex="0" data-tip="<b>HSK ${l} · ${name}</b><br>${H.fmt(st[k])} de ${H.fmt(st.total)} palabras (${lab})">${fits ? lab : ''}</span>`;
          }).join('');
          return `<div class="level-bar-row">${H.levelBadge(l)}<div class="tall-seg" role="img" aria-label="HSK ${l}: ${parts.map(([k, n]) => `${n} ${st[k]}`).join(', ')}, sin empezar ${st.new}">${segs}</div><div class="lb-num"><b>${H.fmt(st.learned)}</b> / ${H.fmt(st.total)} aprendidas</div></div>`;
        }).join('')}</div>`;
      }, () => table(['Nivel', 'Dominadas', 'En repaso', 'Aprendiendo', 'Sin empezar', 'Total'],
        H.LEVELS.map((l) => { const s = H.levelStats(l); return ['HSK ' + l, H.fmt(s.mastered), H.fmt(s.young), H.fmt(s.learning), H.fmt(s.new), H.fmt(s.total)]; }), [1, 2, 3, 4, 5]));

      /* --- mapa de calor --- */
      reg('c-heat', heatmap, () => {
        const rows = Object.keys(logs).filter((k) => H.activityOn(k)).sort().reverse()
          .map((k) => { const l = logs[k]; return [new Date(k + 'T12:00:00').toLocaleDateString('es-ES'), H.fmt(l.r), H.fmt(l.q), H.fmt(l.w), H.fmt(l.g), H.fmtDuration(l.s)]; });
        return rows.length ? table(['Fecha', 'Tarjetas', 'Práctica', 'Hanzi', 'Gramática', 'Tiempo'], rows, [1, 2, 3, 4, 5]) : '<div class="chart-empty">Sin actividad todavía.</div>';
      });

      /* --- respuestas por día --- */
      const daily = [];
      for (let i = 29; i >= 0; i--) {
        const d = new Date(Date.now() - i * DAY);
        const l = logs[H.dayKey(d)] || { r: 0, q: 0, c: 0, qc: 0, n: 0, s: 0 };
        const v = l.r + l.q;
        daily.push({ d, l, v, label: i === 0 ? 'hoy' : String(d.getDate()), mark: i === 0,
          tip: `<b>${dLong(d)}</b><br>${H.fmt(v)} respuestas (${l.r} tarjetas, ${l.q} práctica)${v ? `<br>${H.pct(l.c + l.qc, v)} % de aciertos · ${l.n} nuevas` : ''}` });
      }
      reg('c-daily', (w) => columnChart(w, daily, { label: 'Respuestas por día, últimos 30 días', empty: 'Aún no has respondido ninguna tarjeta ni pregunta.' }),
        () => table(['Fecha', 'Tarjetas', 'Práctica', 'Aciertos', 'Nuevas'], daily.slice().reverse().map((x) => [x.d.toLocaleDateString('es-ES'), H.fmt(x.l.r), H.fmt(x.l.q), x.v ? H.pct(x.l.c + x.l.qc, x.v) + ' %' : '—', H.fmt(x.l.n)]), [1, 2, 3, 4]));

      /* --- previsión --- */
      const today0 = startOfDay(Date.now());
      const fore = new Array(14).fill(0);
      Object.keys(cards).forEach((id) => { const c = cards[id]; if (!c.n || c.k || !H.byId.has(+id)) return; const di = Math.max(0, Math.floor((startOfDay(c.d) - today0) / DAY)); if (di < 14) fore[di]++; });
      const foreData = fore.map((v, i) => { const d = new Date(today0 + i * DAY + 3600000); return { d, v, label: i === 0 ? 'hoy' : i === 1 ? 'mañ.' : String(d.getDate()), mark: i === 0, tip: `<b>${i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : dLong(d)}</b><br>${H.fmt(v)} ${v === 1 ? 'repaso' : 'repasos'}${i === 0 ? ' (incluye atrasados)' : ''}` }; });
      reg('c-fore', (w) => columnChart(w, foreData, { labelFrom: 'start', label: 'Repasos programados, próximos 14 días', empty: 'No hay repasos programados. Aprende palabras nuevas en Tarjetas.' }),
        () => table(['Día', 'Repasos'], foreData.map((x, i) => [i === 0 ? 'Hoy' : x.d.toLocaleDateString('es-ES'), H.fmt(x.v)]), [1]));

      /* --- intervalos --- */
      const bins = [['< 1 día', 0, 1], ['1–3 d', 1, 4], ['4–7 d', 4, 8], ['1–2 sem', 8, 15], ['2–3 sem', 15, 21], ['3 sem–1 m', 21, 31], ['1–3 m', 31, 91], ['> 3 m', 91, 1e9]];
      const ivl = bins.map(([label, a, b]) => {
        let v = 0;
        Object.keys(cards).forEach((id) => { const c = cards[id]; if (!c.n || !H.byId.has(+id)) return; const i = c.k ? Math.max(c.i, 60) : c.i; if (i >= a && i < b) v++; });
        return { label, v, tip: `<b>Intervalo ${label}</b><br>${H.fmt(v)} ${v === 1 ? 'palabra' : 'palabras'}` };
      });
      reg('c-ivl', (w) => columnChart(w, ivl, { labelFrom: 'start', label: 'Palabras por intervalo de repaso', empty: 'Aún no hay palabras en estudio.', h: 220 }),
        () => table(['Intervalo', 'Palabras'], ivl.map((x) => [x.label, H.fmt(x.v)]), [1]));

      /* --- caracteres por nivel --- */
      const chars = H.LEVELS.map((l) => {
        const list = H.charsByLevel[l];
        const k = list.filter((c) => known.has(c)).length;
        const p = list.length ? (k / list.length) * 100 : 0;
        return { label: 'HSK ' + l, v: p, text: Math.round(p) + ' %', k, t: list.length, tip: `<b>HSK ${l}</b><br>${H.fmt(k)} de ${H.fmt(list.length)} caracteres nuevos del nivel (${Math.round(p)} %)` };
      });
      reg('c-chars', (w) => hBarChart(w, chars, { max: 100, labelW: 70, label: 'Porcentaje de caracteres conocidos por nivel', empty: 'Aún no conoces ningún carácter: aprende palabras en Tarjetas.' }),
        () => table(['Nivel', 'Conocidos', 'Total', '%'], chars.map((x) => [x.label, H.fmt(x.k), H.fmt(x.t), x.text]), [1, 2, 3]));

      /* --- categorías --- */
      const posCount = {};
      H.words.forEach((w) => { if (H.isLearned(w.id)) { const p = w.pos[0] || 'otr'; posCount[p] = (posCount[p] || 0) + 1; } });
      const posData = Object.keys(posCount).sort((a, b) => posCount[b] - posCount[a]).slice(0, 8)
        .map((p) => { const name = (H.POS[p] || p); return { label: name[0].toUpperCase() + name.slice(1), v: posCount[p], tip: `<b>${name[0].toUpperCase() + name.slice(1)}</b><br>${H.fmt(posCount[p])} palabras aprendidas` }; });
      reg('c-pos', (w) => hBarChart(w, posData, { labelW: 110, label: 'Palabras aprendidas por categoría gramatical', empty: 'Aún no hay palabras aprendidas.' }),
        () => table(['Categoría', 'Palabras'], posData.map((x) => [x.label, H.fmt(x.v)]), [1]));

      /* --- difíciles --- */
      const hard = Object.keys(cards).map((id) => ({ id: +id, c: cards[id] }))
        .filter((x) => H.byId.has(x.id) && (x.c.ok || 0) + (x.c.ko || 0) >= 2 && x.c.ko > 0)
        .map((x) => ({ w: H.word(x.id), acc: x.c.ok / (x.c.ok + x.c.ko), ko: x.c.ko, tot: x.c.ok + x.c.ko }))
        .sort((a, b) => a.acc - b.acc || b.ko - a.ko).slice(0, 10);
      H.$('#hard', el).innerHTML = hard.length ? hard.map((x) => `<button type="button" class="hard-item" data-word="${x.w.id}">
          <b class="${H.hzFontClass()}" lang="zh-CN">${H.esc(x.w.hz)}</b>
          <span class="hi-es">${H.pinyinHTML(x.w)} · ${H.esc(x.w.es)}</span>
          <span class="hi-acc" data-tip="${H.esc(`<b>${x.w.hz}</b><br>${x.tot - x.ko} aciertos y ${x.ko} fallos`)}">${Math.round(x.acc * 100)} %</span>
        </button>`).join('') + `<button type="button" class="btn btn-soft btn-sm mt-s" id="hard-drill">${H.icon('cards')} Repasar estas palabras</button>`
        : '<div class="chart-empty">Todavía no hay palabras con fallos. ¡Bien hecho!</div>';

      /* --- recientes --- */
      const recent = Object.keys(cards).map((id) => ({ id: +id, c: cards[id] })).filter((x) => x.c.lrn && H.byId.has(x.id))
        .sort((a, b) => b.c.lrn - a.c.lrn).slice(0, 24).map((x) => H.word(x.id));
      H.$('#recent', el).innerHTML = recent.length ? recent.map((w) => `<button type="button" class="rel-chip" data-word="${w.id}"><b lang="zh-CN">${H.esc(w.hz)}</b><span>${H.esc(w.py)}</span><em>${H.esc(w.es.split(';')[0])}</em><small>HSK ${w.lv}</small></button>`).join('')
        : '<p class="muted">Aquí aparecerán las palabras a medida que las aprendas.</p>';

      el.addEventListener('click', (e) => {
        const vb = e.target.closest('[data-view]');
        if (vb) {
          const r = regs.find((x) => x.card.contains(vb));
          if (r) { r.mode = vb.dataset.view; H.$$('[data-view]', r.card).forEach((b) => b.classList.toggle('on', b === vb)); paint(r); }
          return;
        }
        if (e.target.closest('#hard-drill')) { H.startCustomSession(hard.map((x) => x.w.id), 'Palabras difíciles'); return; }
        const wd = e.target.closest('[data-word]');
        if (wd) H.showWord(+wd.dataset.word);
      });
      onResize = H.debounce(() => regs.forEach((r) => { if (r.mode === 'chart') paint(r); }), 150);
      window.addEventListener('resize', onResize);
    },
    destroy() { if (onResize) window.removeEventListener('resize', onResize); onResize = null; regs = []; }
  });
})();
