/* HSK Studio · arranque */
(function () {
  'use strict';
  const H = window.H;

  const NAV = [
    ['inicio', 'Inicio', 'home'],
    ['vocabulario', 'Vocabulario', 'book'],
    ['tarjetas', 'Tarjetas', 'cards'],
    ['hanzi', 'Escritura', 'brush'],
    ['gramatica', 'Gramática', 'grammar'],
    ['practica', 'Práctica y examen', 'target'],
    ['tonos', 'Tonos y pinyin', 'wave'],
    ['analisis', 'Análisis', 'chart'],
    ['ajustes', 'Ajustes', 'gear']
  ];

  function buildNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = NAV.map(([r, label, ic]) => `
      <a href="#/${r}" data-route="${r}" class="${r === 'ajustes' ? 'nav-settings' : ''}">
        ${H.icon(ic)}<span>${label}</span>${r === 'tarjetas' ? '<em id="due-badge" class="nav-badge" hidden></em>' : ''}
      </a>`).join('');
  }

  function openSearch() {
    const m = H.modal(`
      <div class="qsearch">
        <div class="qs-input">${H.icon('search')}<input type="search" id="qs" placeholder="Hanzi, pinyin (nihao · ni3hao3 · nǐhǎo) o español…" autocomplete="off" aria-label="Buscar palabra"></div>
        <div class="qs-results" id="qs-res"><p class="muted center pad">Escribe para buscar entre las 5.400 palabras oficiales.</p></div>
      </div>`, { title: 'Buscar palabra' });
    const inp = m.el.querySelector('#qs');
    const res = m.el.querySelector('#qs-res');
    let items = [], sel = 0;
    const draw = () => {
      const q = inp.value.trim();
      if (!q) { res.innerHTML = '<p class="muted center pad">Escribe para buscar entre las 5.400 palabras oficiales.</p>'; items = []; return; }
      items = H.search(q).slice(0, 40);
      sel = 0;
      res.innerHTML = items.length ? items.map((w, i) => `
        <button type="button" class="qs-item ${i === 0 ? 'sel' : ''}" data-id="${w.id}">
          <b class="${H.hzFontClass()}" lang="zh-CN">${H.esc(w.hz)}</b><span class="qs-py">${H.pinyinHTML(w)}</span><span class="qs-es">${H.esc(w.es)}</span>${H.levelBadge(w.lv)}
        </button>`).join('') : '<p class="muted center pad">Sin resultados.</p>';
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
    buildNav();
    H.applyTheme();
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      H.state.settings.theme = dark ? 'light' : 'dark';
      H.save(); H.applyTheme();
      if (H.currentRoute() === 'hanzi') H.refresh();
    });
    document.getElementById('search-trigger').addEventListener('click', openSearch);
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (e.key === '/' && !['input', 'textarea', 'select'].includes(tag) && !H.modalOpen()) { e.preventDefault(); openSearch(); }
    });
    if (!location.hash) history.replaceState(null, '', '#/inicio');
    H.route();
    setInterval(H.updateChrome, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
