/* HSK Studio · Vocabulario */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  const CHUNK = 150;
  // filtros persistentes durante la sesión
  const F = { q: '', lv: 0, st: '', pos: '', layout: 'grid' };

  H.view('vocabulario', {
    title: t('Vocabulario'),
    render(el, args) {
      if (args && args[0] && /^[1-6]$/.test(args[0])) F.lv = +args[0];
      let shown = CHUNK;
      let list = [];

      const posOpts = Object.keys(H.POS).filter((p) => H.words.some((w) => w.pos.includes(p)));
      el.innerHTML = `
        <section class="card toolbar">
          <div class="search-box">${H.icon('search')}<input class="input" id="v-q" type="search" placeholder="${H.esc(t('Busca por hanzi, pinyin (hao · hao3 · hǎo) o español…'))}" value="${H.esc(F.q)}" aria-label="${t('Buscar')}"></div>
          <div id="v-lv">${H.levelSeg(F.lv, { all: true })}</div>
          <select class="input" id="v-st" aria-label="${t('Estado')}">
            <option value="">${t('Todos los estados')}</option>
            <option value="new">${t('Nuevas')}</option><option value="learning">${t('Aprendiendo')}</option>
            <option value="young">${t('En repaso')}</option><option value="mastered">${t('Dominadas')}</option>
            <option value="learned">${t('Aprendidas (repaso + dominadas)')}</option>
          </select>
          <select class="input" id="v-pos" aria-label="${t('Categoría gramatical')}">
            <option value="">${t('Todas las categorías')}</option>
            ${posOpts.map((p) => `<option value="${p}">${H.esc(H.cap(H.POS[p]))}</option>`).join('')}
          </select>
          <div class="seg" role="group" aria-label="${t('Vista')}">
            <button type="button" class="seg-btn" data-layout="grid" title="${t('Cuadrícula')}">${H.icon('grid')}</button>
            <button type="button" class="seg-btn" data-layout="table" title="${t('Tabla')}">${H.icon('list')}</button>
          </div>
        </section>
        <div class="result-bar"><span id="v-count"></span>
          <div class="row gap wrap">
            <button class="btn btn-ghost btn-sm" id="v-known" title="${t('Marcar como conocidas todas las palabras de la lista')}">${H.icon('check')} ${t('Marcar todas como sabidas')}</button>
            <button class="btn btn-soft btn-sm" id="v-drill">${H.icon('cards')} ${t('Repasar esta selección')}</button>
          </div>
        </div>
        <div id="v-list"></div>
        <div class="load-more" id="v-more"></div>`;

      const $q = H.$('#v-q', el), $st = H.$('#v-st', el), $pos = H.$('#v-pos', el);
      $st.value = F.st; $pos.value = F.pos;
      const setLayoutBtns = () => H.$$('[data-layout]', el).forEach((b) => b.classList.toggle('on', b.dataset.layout === F.layout));
      setLayoutBtns();

      function compute() {
        let pool = F.lv ? H.byLevel[F.lv] : H.words;
        if (F.st) pool = pool.filter((w) => (F.st === 'learned' ? H.isLearned(w.id) : H.status(w.id) === F.st));
        if (F.pos) pool = pool.filter((w) => w.pos.includes(F.pos));
        list = F.q ? H.search(F.q, pool) : pool;
      }

      function tile(w) {
        const s = H.status(w.id);
        return `<button type="button" class="word-tile st-${s}" data-id="${w.id}" title="${H.esc(H.STATUS_LABEL[s])}">
          <span class="wt-meta"><span class="wt-dot" aria-label="${H.STATUS_LABEL[s]}"></span><span class="num">HSK ${w.lv} · ${w.id}</span></span>
          <span class="wt-hz ${H.hzFontClass()}" lang="zh-CN">${H.hanziHTML(w)}</span>
          <span class="wt-py">${H.pinyinHTML(w)}</span>
          <span class="wt-es">${H.esc(w.m)}</span>
        </button>`;
      }
      function row(w) {
        return `<tr data-id="${w.id}" tabindex="0">
          <td class="c-num">${w.id}</td>
          <td class="c-hz ${H.hzFontClass()}" lang="zh-CN">${H.hanziHTML(w)}</td>
          <td class="c-py">${H.pinyinHTML(w)}</td>
          <td class="c-es">${H.esc(w.m)}</td>
          <td><span class="tag">${H.esc(H.posText(w))}</span></td>
          <td>${H.levelBadge(w.lv)}</td>
          <td>${H.statusBadge(w.id)}</td>
          <td>${H.audioBtn(w.hz)}</td>
        </tr>`;
      }

      function draw() {
        const box = H.$('#v-list', el);
        const part = list.slice(0, shown);
        H.$('#v-count', el).innerHTML = H.tn(list.length, '<b>{n}</b> palabra', '<b>{n}</b> palabras') + (F.lv ? ` · HSK ${F.lv}` : '');
        if (!list.length) {
          box.innerHTML = `<div class="card empty"><div class="big">无</div><h3>${t('Sin resultados')}</h3><p>${t('Prueba con otra búsqueda o quita algún filtro.')}</p></div>`;
        } else if (F.layout === 'grid') {
          box.innerHTML = `<div class="word-grid">${part.map(tile).join('')}</div>`;
        } else {
          box.innerHTML = `<div style="overflow-x:auto"><table class="word-table"><thead><tr><th>${t('Nº')}</th><th>Hanzi</th><th>Pinyin</th><th>${t('Significado')}</th><th>${t('Categoría')}</th><th>${t('Nivel')}</th><th>${t('Estado')}</th><th></th></tr></thead><tbody>${part.map(row).join('')}</tbody></table></div>`;
        }
        const more = H.$('#v-more', el);
        more.innerHTML = list.length > shown ? `<button class="btn btn-ghost" id="v-more-btn">${t('Mostrar más ({a} de {b} restantes)', { a: H.fmt(Math.min(CHUNK, list.length - shown)), b: H.fmt(list.length - shown) })}</button>` : '';
        H.$('#v-drill', el).disabled = !list.length;
        H.$('#v-known', el).disabled = !list.length;
      }
      function update() { shown = CHUNK; compute(); draw(); }

      $q.addEventListener('input', H.debounce(() => { F.q = $q.value.trim(); update(); }, 160));
      $st.addEventListener('change', () => { F.st = $st.value; update(); });
      $pos.addEventListener('change', () => { F.pos = $pos.value; update(); });
      H.$('#v-lv', el).addEventListener('click', (e) => {
        const b = e.target.closest('[data-lv]'); if (!b) return;
        F.lv = +b.dataset.lv;
        H.$('#v-lv', el).innerHTML = H.levelSeg(F.lv, { all: true });
        history.replaceState(null, '', F.lv ? '#/vocabulario/' + F.lv : '#/vocabulario');
        update();
      });
      el.addEventListener('click', (e) => {
        const lb = e.target.closest('[data-layout]');
        if (lb) { F.layout = lb.dataset.layout; setLayoutBtns(); draw(); return; }
        if (e.target.closest('#v-more-btn')) { shown += CHUNK; draw(); return; }
        if (e.target.closest('#v-drill')) {
          if (!list.length) return;
          const ids = list.slice(0, 200).map((w) => w.id);
          H.startCustomSession(ids, t('Selección de vocabulario ({n})', { n: ids.length }));
          if (list.length > 200) H.toast(t('Se han tomado las primeras 200 palabras de la lista.'));
          return;
        }
        if (e.target.closest('#v-known')) {
          const n = list.length;
          H.confirm(t('¿Marcar {n} como «ya la sé»? Pasarán a «Dominadas» y no aparecerán en los repasos.', { n: '<b>' + H.tn(n, '{n} palabra', '{n} palabras') + '</b>' }), t('Marcar como sabidas')).then((ok) => {
            if (!ok) return;
            list.forEach((w) => H.setKnown(w.id, true));
            H.toast(H.tn(n, '{n} palabra marcada como sabida.', '{n} palabras marcadas como sabidas.'), 'good');
            compute(); draw(); H.updateChrome();
          });
          return;
        }
        const tg = e.target.closest('[data-id]');
        if (tg && !e.target.closest('[data-say]')) H.showWord(+tg.dataset.id);
      });
      el.addEventListener('keydown', (e) => {
        const tg = e.target.closest('tr[data-id]');
        if (tg && e.key === 'Enter') H.showWord(+tg.dataset.id);
      });

      update();
    }
  });
})();
