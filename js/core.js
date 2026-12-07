/* =========================================================================
   HSK Studio · núcleo
   Datos, pinyin, repetición espaciada (SRS), voz, enrutador y componentes.
   ========================================================================= */
(function () {
  'use strict';
  const H = (window.H = {});

  /* ---------------------------------------------------------------- utils */
  H.$ = (s, r = document) => r.querySelector(s);
  H.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  H.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  H.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  H.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  H.sample = (arr, n) => H.shuffle(arr).slice(0, n);
  H.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  H.debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------------------------------------------------------------- idioma */
  const I18N = window.HSK_I18N || { langs: { es: { name: 'Español', locale: 'es-ES', zh: '西' } }, lang: 'es', detected: 'es', locale: 'es-ES', dict: {} };
  H.lang = I18N.lang;
  H.locale = I18N.locale;
  H.LANGS = I18N.langs;
  H.detectedLang = I18N.detected;
  /** Traduce un texto. La clave es el texto en español; {nombre} se sustituye por params.nombre. */
  H.t = (key, params) => {
    let s = I18N.dict[key];
    if (s == null || s === '') s = key;
    if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (params[k] != null ? params[k] : m));
    return s;
  };
  /** Singular o plural según n ({n} ya formateado). */
  H.tn = (n, one, other, params) => {
    const single = H.lang === 'fr' ? Math.abs(n) < 2 : n === 1;
    return H.t(single ? one : other, Object.assign({ n: H.fmt(n) }, params));
  };
  const nf = new Intl.NumberFormat(H.locale);
  H.fmt = (n) => nf.format(Math.round(n || 0));
  /** Número con decimales en el formato del idioma (1,5 / 1.5). */
  H.dec = (n, digits = 1, minDigits = 0) => new Intl.NumberFormat(H.locale, { maximumFractionDigits: digits, minimumFractionDigits: minDigits }).format(n || 0);
  H.date = (d, opts) => new Date(d).toLocaleDateString(H.locale, opts);
  H.time = (d, opts) => new Date(d).toLocaleTimeString(H.locale, opts);
  H.cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  H.pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  H.norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  H.isHan = (ch) => /[㐀-鿿豈-﫿]/.test(ch);
  H.fmtDuration = (sec) => {
    sec = Math.round(sec || 0);
    if (sec < 60) return sec + ' s';
    const m = Math.round(sec / 60);
    if (m < 60) return m + ' min';
    const h = Math.floor(m / 60), r = m % 60;
    return h + ' h' + (r ? ' ' + r + ' min' : '');
  };
  H.dayKey = (d = new Date()) => {
    const x = d instanceof Date ? d : new Date(d);
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  };
  H.endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
  H.relDays = (ts) => {
    if (!ts) return '—';
    const a = new Date(); a.setHours(0, 0, 0, 0);
    const b = new Date(ts); b.setHours(0, 0, 0, 0);
    const d = Math.round((b - a) / 86400000);
    if (d < 0) return H.t('pendiente');
    if (d === 0) return ts <= Date.now() ? H.t('ahora') : H.t('hoy');
    if (d === 1) return H.t('mañana');
    if (d < 31) return H.t('en {n} días', { n: d });
    if (d < 365) return H.t('en {n} meses', { n: Math.round(d / 30) });
    return H.t('en {n} años', { n: H.dec(d / 365, 1) });
  };
  H.ivlText = (days) => {
    if (days < 1) { const m = Math.round(days * 1440); return m < 60 ? (m <= 1 ? '<1 min' : m + ' min') : Math.round(m / 60) + ' h'; }
    if (days < 31) return Math.round(days) + ' ' + H.t('d');
    if (days < 365) return H.dec(days / 30, 1) + ' ' + H.t('m');
    return H.dec(days / 365, 1) + ' ' + H.t('a');
  };

  /* --------------------------------------------------------------- pinyin */
  const MARKS = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['ü', 1], 'ǘ': ['ü', 2], 'ǚ': ['ü', 3], 'ǜ': ['ü', 4],
    'ń': ['n', 2], 'ň': ['n', 3], 'ǹ': ['n', 4], 'ḿ': ['m', 2]
  };
  const MARK_OF = {};
  Object.keys(MARKS).forEach((k) => { const [b, t] = MARKS[k]; (MARK_OF[b] = MARK_OF[b] || {})[t] = k; });

  H.stripTones = (s) => Array.from(String(s)).map((ch) => { const l = ch.toLowerCase(); const m = MARKS[l]; return m ? (ch === l ? m[0] : m[0].toUpperCase()) : ch; }).join('');
  H.toneOf = (syl) => { for (const ch of String(syl).toLowerCase()) { if (MARKS[ch]) return MARKS[ch][1]; } return 5; };
  H.setTone = (syl, tone) => {
    const base = H.stripTones(syl).toLowerCase();
    if (tone === 5 || !tone) return base;
    let er = '';
    let core = base;
    if (core.length > 2 && core.endsWith('r') && SYL.has(core.slice(0, -1).replace(/ü/g, 'v'))) { er = 'r'; core = core.slice(0, -1); }
    let idx = -1;
    if (core.indexOf('a') >= 0) idx = core.indexOf('a');
    else if (core.indexOf('e') >= 0) idx = core.indexOf('e');
    else if (core.indexOf('ou') >= 0) idx = core.indexOf('ou');
    else { for (let i = core.length - 1; i >= 0; i--) { if ('iouü'.includes(core[i])) { idx = i; break; } } }
    if (idx < 0) { if (core === 'n' || core === 'ng' || core === 'm') idx = 0; else return base; }
    const v = core[idx];
    const marked = (MARK_OF[v] && MARK_OF[v][tone]) || v;
    return core.slice(0, idx) + marked + core.slice(idx + 1) + er;
  };

  const SYL = new Set(('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo ' +
    'da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ' +
    'ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo ' +
    'la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lv lve ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu ' +
    'na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nv nve o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu ' +
    'qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo ' +
    'sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ' +
    'ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ' +
    'ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo ' +
    'm n ng hm hng').split(' '));
  H.SYL = SYL;

  /** Divide un pinyin con tonos en sílabas (respeta erhua y apóstrofos). */
  H.splitPinyin = (py) => {
    const main = String(py).split('/')[0].trim();
    const chars = Array.from(main);
    const base = chars.map((ch) => { const l = ch.toLowerCase(); const m = MARKS[l]; return (m ? m[0] : l).replace('ü', 'v'); });
    const n = base.length;
    const SEP = " '’-·,";
    const memo = new Map();
    function dfs(i, afterSep) {
      if (i >= n) return [];
      const key = i * 2 + (afterSep ? 1 : 0);
      if (memo.has(key)) return memo.get(key);
      let res = null;
      if (SEP.includes(chars[i])) { res = dfs(i + 1, true); memo.set(key, res); return res; }
      for (let len = Math.min(7, n - i); len >= 1 && !res; len--) {
        const cand = base.slice(i, i + len).join('');
        let ok = SYL.has(cand);
        if (!ok && len >= 2 && cand.endsWith('r') && cand !== 'er' && SYL.has(cand.slice(0, -1))) ok = true;
        if (!ok) continue;
        if (!afterSep && i > 0 && /^[aoe]/.test(cand)) continue;
        const rest = dfs(i + len, false);
        if (rest) res = [[i, i + len]].concat(rest);
      }
      memo.set(key, res);
      return res;
    }
    const segs = dfs(0, true);
    if (!segs) return main.split(/[\s'’\-]+/).filter(Boolean);
    return segs.map(([a, b]) => chars.slice(a, b).join(''));
  };

  /* ---------------------------------------------------------------- datos */
  H.POS = {
    n: H.t('sustantivo'), v: H.t('verbo'), adj: H.t('adjetivo'), adv: H.t('adverbio'), pron: H.t('pronombre'), num: H.t('numeral'), mw: H.t('clasificador'),
    prep: H.t('preposición'), conj: H.t('conjunción'), part: H.t('partícula'), int: H.t('interjección'), phr: H.t('locución'), expr: H.t('expresión'),
    suf: H.t('sufijo'), pre: H.t('prefijo'), ono: H.t('onomatopeya'), otr: H.t('otro')
  };
  H.LEVELS = [1, 2, 3, 4, 5, 6];

  // Significados en el idioma de la interfaz (js/lang/xx.vocab.js). Si falta alguno, se usa el español.
  const MEANINGS = new Map(I18N.meanings || []);
  H.words = (window.HSK_VOCAB || []).map(([id, lv, hz, py, pos, es]) => {
    const syl = H.splitPinyin(py);
    const plain = H.stripTones(py.split('/')[0]).toLowerCase().replace(/ü/g, 'v');
    const m = MEANINGS.get(id) || es;
    return {
      id, lv, hz, py, es, m,
      pos: pos ? pos.split(',') : [],
      syl,
      tones: syl.map(H.toneOf),
      plain: plain.replace(/[\s'’\-·]/g, ''),
      num: syl.map((s) => H.stripTones(s).toLowerCase().replace(/ü/g, 'v') + H.toneOf(s)).join(''),
      mN: H.norm(m)
    };
  });
  H.byId = new Map(H.words.map((w) => [w.id, w]));
  H.word = (id) => H.byId.get(+id);
  H.byLevel = {};
  H.LEVELS.forEach((l) => (H.byLevel[l] = H.words.filter((w) => w.lv === l)));
  H.LEVEL_META = {};
  (function () { let cum = 0; H.LEVELS.forEach((l) => { cum += H.byLevel[l].length; H.LEVEL_META[l] = { count: H.byLevel[l].length, cum }; }); })();

  /** Sílaba de cada carácter de una palabra (erhua → 'r'). */
  H.charSyllables = (w) => {
    const chars = Array.from(w.hz);
    const syl = w.syl;
    if (syl.length === chars.length) return syl.slice();
    const out = []; let j = 0;
    for (let k = 0; k < chars.length; k++) {
      const prev = j > 0 ? H.stripTones(syl[j - 1]).toLowerCase() : '';
      if (chars[k] === '儿' && j > 0 && /r$/.test(prev) && prev !== 'er' && (syl.length - j) < (chars.length - k)) { out.push('r'); continue; }
      out.push(syl[j++] || '');
    }
    return out;
  };

  // índice de caracteres
  H.charInfo = new Map();
  H.words.forEach((w) => {
    const cs = Array.from(w.hz);
    const sy = H.charSyllables(w);
    cs.forEach((c, i) => {
      if (!H.isHan(c)) return;
      let info = H.charInfo.get(c);
      if (!info) { info = { c, lv: w.lv, first: w.id, words: [], py: [] }; H.charInfo.set(c, info); }
      info.lv = Math.min(info.lv, w.lv);
      info.first = Math.min(info.first, w.id);
      info.words.push(w.id);
      const p = (sy[i] || '').toLowerCase();
      if (p && p !== 'r' && !info.py.includes(p)) info.py.push(p);
    });
  });
  H.charsByLevel = {};
  H.LEVELS.forEach((l) => {
    H.charsByLevel[l] = Array.from(H.charInfo.values()).filter((i) => i.lv === l).sort((a, b) => a.first - b.first).map((i) => i.c);
  });
  H.charMeaning = (c) => {
    const single = H.words.filter((w) => w.hz === c);
    if (single.length) return single.map((w) => w.m).join(' · ');
    return '';
  };

  // Gramática: sustituye títulos, explicaciones y traducciones por las del idioma (js/lang/xx.grammar.js).
  (function () {
    const tr = I18N.grammar;
    if (!tr) return;
    (window.HSK_GRAMMAR || []).forEach((g) => {
      const x = tr[g.id];
      if (!x) return;
      ['zh', 'title', 'sum', 'exp', 'tip'].forEach((k) => { if (x[k] != null) g[k] = x[k]; });
      if (Array.isArray(x.st) && x.st.length === g.st.length) g.st = x.st;
      if (Array.isArray(x.ex)) g.ex.forEach((e, i) => { if (x.ex[i]) e[2] = x.ex[i]; });
      // Cada ejercicio traducido es un texto (el significado) o {q, es} si el enunciado lleva una pista en español.
      if (Array.isArray(x.qz)) g.qz.forEach((q, i) => {
        const y = x.qz[i];
        if (!y) return;
        if (typeof y === 'string') { q.es = y; return; }
        if (y.q) q.q = y.q;
        if (y.es) q.es = y.es;
      });
    });
  })();

  /* --------------------------------------------------------------- estado */
  const KEY = 'hskstudio.v1';
  H.DEFAULT_SETTINGS = {
    theme: 'auto', dailyGoal: 40, newPerDay: 10, levels: [1], cardMode: 'hz', studyType: 'srs',
    showPinyinFront: false, toneColors: true, hanziFont: 'kai', ttsRate: 0.8, voice: '', autoplay: true,
    lang: '' // '' = idioma del sistema
  };
  H.firstRun = (() => { try { return !localStorage.getItem(KEY); } catch (e) { return false; } })();
  function freshState() {
    return { v: 1, created: Date.now(), settings: Object.assign({}, H.DEFAULT_SETTINGS), cards: {}, log: {}, grammar: {}, hanzi: {}, tones: {}, quizHist: [] };
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && s.v === 1) {
          const f = freshState();
          Object.keys(f).forEach((k) => { if (s[k] == null) s[k] = f[k]; });
          s.settings = Object.assign({}, H.DEFAULT_SETTINGS, s.settings);
          return s;
        }
      }
    } catch (e) { console.warn('No se pudo leer el progreso guardado', e); }
    return freshState();
  }
  H.state = loadState();
  H.saveNow = () => {
    try { localStorage.setItem(KEY, JSON.stringify(H.state)); }
    catch (e) { H.toast(H.t('No se pudo guardar el progreso (almacenamiento lleno o bloqueado).'), 'bad'); }
  };
  const writeLater = H.debounce(H.saveNow, 250);
  // Cada cambio lleva marca de tiempo (savedAt): la sincronización usa la más reciente.
  H.stamp = () => { H.state.savedAt = Date.now(); if (H.syncChanged) H.syncChanged(); };
  H.save = () => { H.stamp(); writeLater(); };
  window.addEventListener('beforeunload', H.saveNow);
  document.addEventListener('visibilitychange', () => { if (document.hidden) H.saveNow(); });
  H.normalize = (s) => { const f = freshState(); Object.keys(f).forEach((k) => { if (s[k] == null) s[k] = f[k]; }); s.settings = Object.assign({}, H.DEFAULT_SETTINGS, s.settings); return s; };
  H.resetState = () => { H.state = freshState(); H.stamp(); H.saveNow(); };
  H.replaceState = (s) => { H.state = H.normalize(s); H.stamp(); H.saveNow(); };
  // Sustituye el progreso con el de la nube sin marcarlo como cambio local.
  H.adoptState = (s, savedAt) => { H.state = H.normalize(s); H.state.savedAt = savedAt; H.saveNow(); };
  /** Idioma que corresponde a los ajustes actuales ('' = el del sistema). */
  H.wantedLang = () => { const l = H.state.settings.lang; return H.LANGS[l] ? l : H.detectedLang; };
  /** Si el progreso cargado (nube, importación, borrado) pide otro idioma, recarga la página. */
  H.reloadIfLangChanged = () => { if (H.wantedLang() !== H.lang) { H.saveNow(); location.reload(); return true; } return false; };
  H.setLang = (code) => {
    H.state.settings.lang = H.LANGS[code] ? code : '';
    H.save(); H.saveNow();
    if (!H.reloadIfLangChanged()) H.refresh();
  };

  /* ------------------------------------------------------- registro diario */
  H.todayLog = (key = H.dayKey()) => {
    const L = H.state.log;
    if (!L[key]) L[key] = { r: 0, c: 0, n: 0, s: 0, q: 0, qc: 0, w: 0, g: 0 };
    return L[key];
  };
  H.logAdd = (field, n = 1) => { H.todayLog()[field] += n; H.save(); };
  H.activityOn = (key) => { const l = H.state.log[key]; return l ? l.r + l.q + l.w + l.g : 0; };
  H.streak = () => {
    const d = new Date();
    let count = 0;
    if (!H.activityOn(H.dayKey(d))) d.setDate(d.getDate() - 1);
    while (H.activityOn(H.dayKey(d)) > 0) { count++; d.setDate(d.getDate() - 1); }
    return count;
  };
  H.bestStreak = () => {
    const keys = Object.keys(H.state.log).filter((k) => H.activityOn(k) > 0).sort();
    let best = 0, cur = 0, prev = null;
    keys.forEach((k) => {
      const t = new Date(k + 'T12:00:00').getTime();
      cur = prev != null && Math.round((t - prev) / 86400000) === 1 ? cur + 1 : 1;
      best = Math.max(best, cur); prev = t;
    });
    return best;
  };

  /* ---------------------------------------------------------- SRS (SM-2) */
  const MIN = 60000, DAY = 86400000;
  H.card = (id) => H.state.cards[id];
  H.ensureCard = (id) => (H.state.cards[id] = H.state.cards[id] || { e: 2.5, i: 0, d: 0, r: 0, l: 0, ok: 0, ko: 0 });
  /** new | learning | young | mastered */
  H.status = (id) => {
    const c = H.state.cards[id];
    if (!c) return 'new';
    if (c.k) return 'mastered';
    if (!c.n) return 'new';
    if (c.i < 1) return 'learning';
    if (c.i < 21) return 'young';
    return 'mastered';
  };
  H.STATUS_LABEL = { new: H.t('Nueva'), learning: H.t('Aprendiendo'), young: H.t('En repaso'), mastered: H.t('Dominada') };
  H.isLearned = (id) => { const s = H.status(id); return s === 'young' || s === 'mastered'; };
  H.isDue = (c, until = H.endOfToday()) => !!(c && c.n && !c.k && c.d <= until);

  function nextState(c, q, now) {
    let i = c.i || 0, e = c.e || 2.5, d, pi = c.pi || 0, lapse = false;
    const learning = !c.n || i < 1;
    if (learning) {
      if (q === 1) { i = 0; d = now + MIN; }
      else if (q === 2) { i = 0; d = now + 6 * MIN; }
      else if (q === 3) { i = pi ? Math.max(1, Math.round(pi * 0.5)) : 1; d = now + i * DAY; pi = 0; }
      else { i = pi ? Math.max(2, Math.round(pi * 0.8)) : 4; e = e + 0.15; d = now + i * DAY; pi = 0; }
    } else {
      if (q === 1) { pi = i; i = 0; e = Math.max(1.3, e - 0.2); d = now + MIN; lapse = true; }
      else {
        // intervalos siempre ordenados: difícil < bien < fácil
        const hard = Math.max(i + 1, i * 1.2);
        const good = Math.max(hard + 1, i * e);
        const easy = Math.max(good + 1, i * e * 1.3);
        if (q === 2) { i = hard; e = Math.max(1.3, e - 0.15); }
        else if (q === 3) i = good;
        else { i = easy; e = e + 0.15; }
      }
      if (q > 1) {
        if (i > 4) i = i * (0.95 + Math.random() * 0.1);
        i = Math.min(3650, Math.round(i));
        d = now + i * DAY;
      }
    }
    return { i, e: Math.min(3.0, e), d, pi, lapse };
  }
  H.previewIvls = (id) => {
    const c = H.state.cards[id] || { e: 2.5, i: 0 };
    const now = Date.now();
    return [1, 2, 3, 4].map((q) => { const s = nextState(c, q, now); return s.i >= 1 ? s.i : (s.d - now) / DAY; });
  };
  /** Califica una tarjeta (1 otra vez, 2 difícil, 3 bien, 4 fácil). */
  H.review = (id, q, secs = 0) => {
    const now = Date.now();
    const c = H.ensureCard(id);
    const wasNew = !c.n;
    const s = nextState(c, q, now);
    c.i = s.i; c.e = s.e; c.d = s.d; c.pi = s.pi;
    if (s.lapse) c.l = (c.l || 0) + 1;
    c.r = (c.r || 0) + 1;
    if (q > 1) c.ok = (c.ok || 0) + 1; else c.ko = (c.ko || 0) + 1;
    if (!c.n) c.n = now;
    if (c.i >= 1 && !c.lrn) c.lrn = now; // primera vez aprendida
    c.t = now;
    const L = H.todayLog();
    L.r++; if (q > 1) L.c++; if (wasNew) L.n++;
    L.s += Math.min(60, Math.max(1, secs));
    H.save();
    return c;
  };
  /** Registra una respuesta fuera del SRS (práctica / examen). */
  H.recordAnswer = (id, ok, secs = 0) => {
    if (id != null) {
      const c = H.ensureCard(id);
      c.qok = (c.qok || 0) + (ok ? 1 : 0);
      c.qko = (c.qko || 0) + (ok ? 0 : 1);
      if (ok) c.ok = (c.ok || 0) + 1; else c.ko = (c.ko || 0) + 1;
      c.t = Date.now();
    }
    const L = H.todayLog();
    L.q++; if (ok) L.qc++;
    L.s += Math.min(60, Math.max(1, secs));
    H.save();
  };
  H.setKnown = (id, known) => {
    const c = H.ensureCard(id);
    if (known) { c.k = 1; c.n = c.n || Date.now(); c.lrn = c.lrn || Date.now(); if (c.i < 21) c.i = 21; c.d = Date.now() + 60 * DAY; }
    else { delete c.k; }
    H.save();
  };
  H.resetCard = (id) => { delete H.state.cards[id]; H.save(); };

  H.dueList = (until = H.endOfToday()) => {
    const out = [];
    for (const id in H.state.cards) { const c = H.state.cards[id]; if (H.isDue(c, until) && H.byId.has(+id)) out.push(+id); }
    return out.sort((a, b) => H.state.cards[a].d - H.state.cards[b].d);
  };
  H.newLeftToday = () => Math.max(0, (H.state.settings.newPerDay | 0) - H.todayLog().n);
  H.newCandidates = (levels) => {
    const lv = (levels && levels.length ? levels : [1]).slice().sort();
    const out = [];
    lv.forEach((l) => H.byLevel[l].forEach((w) => { if (H.status(w.id) === 'new') out.push(w.id); }));
    return out;
  };
  H.levelStats = (l) => {
    const r = { new: 0, learning: 0, young: 0, mastered: 0, total: 0 };
    (l ? H.byLevel[l] : H.words).forEach((w) => { r[H.status(w.id)]++; r.total++; });
    r.learned = r.young + r.mastered;
    return r;
  };
  H.knownChars = () => {
    const set = new Set();
    H.words.forEach((w) => { if (H.isLearned(w.id)) Array.from(w.hz).forEach((c) => { if (H.isHan(c)) set.add(c); }); });
    return set;
  };

  /* ---------------------------------------------------- búsqueda/distract */
  H.search = (q, pool = H.words) => {
    q = String(q || '').trim();
    if (!q) return pool;
    const hasHan = Array.from(q).some(H.isHan);
    if (hasHan) {
      const res = pool.filter((w) => w.hz.includes(q));
      return res.sort((a, b) => (a.hz === q ? -1 : 0) - (b.hz === q ? -1 : 0) || a.hz.length - b.hz.length || a.id - b.id);
    }
    const qn = H.norm(q);
    const latin = H.stripTones(q).toLowerCase().replace(/ü/g, 'v').replace(/[\s'’\-]/g, '');
    const numbered = /[1-5]/.test(q);
    const toned = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(q);
    const qToned = q.toLowerCase().replace(/[\s'’\-]/g, '');
    // coincidencia al principio de una palabra del significado (en cualquier idioma)
    const wordStart = new RegExp('(^|[^a-z0-9ñßæœ])' + qn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const scored = [];
    pool.forEach((w) => {
      let s = 0;
      if (numbered) { if (w.num === latin.replace(/\s/g, '')) s = 100; else if (w.num.startsWith(latin)) s = 70; else if (w.num.includes(latin)) s = 40; }
      else if (latin && /^[a-zv]+$/.test(latin)) {
        const wp = toned ? w.py.toLowerCase().replace(/[\s'’\-]/g, '') : w.plain;
        const qq = toned ? qToned : latin;
        if (wp === qq) s = 100; else if (wp.startsWith(qq)) s = 70 - Math.min(20, wp.length - qq.length); else if (qq.length > 2 && wp.includes(qq)) s = 35;
      }
      if (qn.length >= 2) {
        if (w.mN === qn) s = Math.max(s, 95);
        else if (wordStart.test(w.mN)) s = Math.max(s, w.mN.startsWith(qn) ? 80 : 60);
        else if (w.mN.includes(qn)) s = Math.max(s, 30);
      }
      if (s > 0) scored.push([s, w]);
    });
    return scored.sort((a, b) => b[0] - a[0] || a[1].lv - b[1].lv || a[1].id - b[1].id).map((x) => x[1]);
  };
  const firstGloss = (w) => H.norm(w.m.split(';')[0].replace(/\(.*?\)/g, '').trim());
  /** Distractores plausibles para preguntas de opción múltiple. key: 'm' (significado), 'hz' o 'py'. */
  H.distractors = (w, n = 3, key = 'm') => {
    const pos = w.pos[0];
    const fg = firstGloss(w);
    const near = H.words.filter((x) => x.id !== w.id && Math.abs(x.lv - w.lv) <= 1);
    const ok = (x) => x.hz !== w.hz && x[key] !== w[key] && firstGloss(x) !== fg && !(key === 'py' && x.plain === w.plain);
    let pool = near.filter((x) => ok(x) && x.pos[0] === pos && (key !== 'hz' || Math.abs(x.hz.length - w.hz.length) <= 1));
    if (pool.length < n * 3) pool = pool.concat(near.filter(ok));
    const out = []; const seen = new Set([w[key]]);
    for (const x of H.shuffle(pool)) { if (!seen.has(x[key])) { out.push(x); seen.add(x[key]); } if (out.length >= n) break; }
    return out;
  };
  /** Variantes tonales falsas de un pinyin. */
  H.toneVariants = (w, n = 3) => {
    const syl = w.syl.map((s) => s.toLowerCase());
    const correct = syl.join(' ');
    const out = new Set();
    let guard = 0;
    while (out.size < n && guard++ < 200) {
      const v = syl.map((s, i) => {
        if (Math.random() < (syl.length === 1 ? 1 : 0.6)) {
          const cur = H.toneOf(s);
          const opts = [1, 2, 3, 4].filter((t) => t !== cur);
          return H.setTone(s, H.pick(opts));
        }
        return s;
      }).join(' ');
      if (v !== correct) out.add(v);
    }
    return Array.from(out);
  };
  H.wordOfDay = (levels) => {
    const lv = levels && levels.length ? levels : H.state.settings.levels;
    const pool = [];
    lv.forEach((l) => pool.push(...H.byLevel[l]));
    if (!pool.length) return H.words[0];
    const k = H.dayKey();
    let h = 0; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return pool[h % pool.length];
  };

  /* ---------------------------------------------------- presentación HTML */
  H.toneClass = (t) => 't' + (t || 5);
  H.pinyinHTML = (w, opts = {}) => {
    const colored = opts.color !== false && H.state.settings.toneColors;
    if (!colored) return H.esc(w.py);
    return w.syl.map((s) => `<span class="${H.toneClass(H.toneOf(s))}">${H.esc(s)}</span>`).join(w.py.includes(' ') ? ' ' : '');
  };
  H.hanziHTML = (w, opts = {}) => {
    const colored = opts.color !== false && H.state.settings.toneColors;
    if (!colored) return H.esc(w.hz);
    const sy = H.charSyllables(w);
    return Array.from(w.hz).map((c, i) => `<span class="${H.toneClass(sy[i] === 'r' ? 5 : H.toneOf(sy[i] || ''))}">${H.esc(c)}</span>`).join('');
  };
  H.levelBadge = (l) => `<span class="lv-badge lv${l}">HSK ${l}</span>`;
  H.statusBadge = (id) => { const s = H.status(id); return `<span class="st-badge st-${s}"><i></i>${H.STATUS_LABEL[s]}</span>`; };
  H.posText = (w) => (w.pos.length ? w.pos.map((p) => H.POS[p] || p).join(' · ') : '—');
  H.hzFontClass = () => (H.state.settings.hanziFont === 'sans' ? 'hz-sans' : 'hz-kai');

  H.icons = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    brush: '<path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8 8.2 13z"/><path d="M8 14c-2.5 0-4 1.6-4 4 0 1.2-.6 2-1 2.5 3 .5 7-.5 7-4.5"/>',
    grammar: '<path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h7"/><path d="m16 15 2 2 4-4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    wave: '<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/><path d="M22 12h0"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7" y="11" width="3" height="6" rx="1"/><rect x="12" y="7" width="3" height="10" rx="1"/><rect x="17" y="13" width="3" height="4" rx="1"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    snail: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    flame: '<path d="M12 22c4.4 0 7-2.9 7-6.6 0-3.1-1.8-5.4-3.6-7.4-.4 1.7-1.3 2.8-2.4 3.4.2-3.6-1.4-6.6-4.5-8.4.3 3-1 5.1-2.6 7C4.6 11.6 5 13 5 15.4 5 19.1 7.6 22 12 22z"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    back: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
    trash: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>'
  };
  H.icon = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${H.icons[name] || ''}</svg>`;

  /* ------------------------------------------------------------------ voz */
  H.tts = { voices: [], supported: 'speechSynthesis' in window, warned: false };
  function loadVoices() {
    if (!H.tts.supported) return;
    const all = window.speechSynthesis.getVoices() || [];
    H.tts.voices = all.filter((v) => /^(zh|cmn)/i.test(v.lang) || /chinese|mandarin|中文|普通话|國語|国语/i.test(v.name));
    document.dispatchEvent(new CustomEvent('voices-changed'));
  }
  if (H.tts.supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  H.pickVoice = () => {
    const vs = H.tts.voices;
    if (!vs.length) return null;
    const pref = H.state.settings.voice;
    if (pref) { const v = vs.find((x) => x.voiceURI === pref || x.name === pref); if (v) return v; }
    const cn = vs.filter((v) => /zh[-_]CN|cmn/i.test(v.lang));
    const list = cn.length ? cn : vs;
    return list.find((v) => /xiaoxiao|natural|online|google/i.test(v.name)) || list[0];
  };
  H.speak = (text, opts = {}) => {
    if (!H.tts.supported) { if (!H.tts.warned) { H.toast(H.t('Tu navegador no admite síntesis de voz.'), 'bad'); H.tts.warned = true; } return; }
    const synth = window.speechSynthesis;
    if (!H.tts.voices.length) loadVoices();
    const v = H.pickVoice();
    if (!v && !H.tts.warned) {
      H.tts.warned = true;
      H.toast(H.t('No se encontró una voz china en el sistema. Usa Edge o Chrome, o instala la voz «Chino (simplificado)» en Windows.'), 'warn', 7000);
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = (v && v.lang) || 'zh-CN';
    if (v) u.voice = v;
    u.rate = opts.rate || H.state.settings.ttsRate || 0.8;
    u.pitch = 1;
    if (opts.onend) u.onend = opts.onend;
    setTimeout(() => synth.speak(u), 30);
  };
  H.audioBtn = (text, opts = {}) => {
    const label = opts.slow ? H.t('Escuchar despacio') : H.t('Escuchar');
    return `<button type="button" class="audio-btn ${opts.cls || ''}" data-say="${H.esc(text)}" ${opts.slow ? 'data-slow="1"' : ''} aria-label="${label}" title="${label}">${H.icon(opts.slow ? 'snail' : 'sound')}</button>`;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    H.speak(b.dataset.say, { rate: b.dataset.slow ? 0.5 : undefined });
    b.classList.add('playing'); setTimeout(() => b.classList.remove('playing'), 700);
  });

  /* ------------------------------------------------------- toast / modal */
  H.toast = (msg, type = 'info', ms = 3200) => {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const t = document.createElement('div');
    t.className = 'toast toast-' + type;
    t.innerHTML = `${H.icon(type === 'good' ? 'check' : type === 'bad' ? 'x' : 'info')}<span>${H.esc(msg)}</span>`;
    root.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, ms);
  };
  H.modalOpen = () => !!document.querySelector('.modal-backdrop:not(.closing)');
  H.modal = (content, opts = {}) => {
    const root = document.getElementById('modal-root');
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `<div class="modal ${opts.wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true" ${opts.title ? `aria-label="${H.esc(opts.title)}"` : ''}>
      <button type="button" class="modal-close" aria-label="${H.t('Cerrar')}">${H.icon('x')}</button><div class="modal-body"></div></div>`;
    const body = wrap.querySelector('.modal-body');
    if (typeof content === 'string') body.innerHTML = content; else body.appendChild(content);
    const prevFocus = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    function close() {
      if (wrap.classList.contains('closing')) return;
      wrap.classList.add('closing');
      document.removeEventListener('keydown', onKey, true);
      setTimeout(() => wrap.remove(), 160);
      if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) { /* nada */ }
      if (opts.onClose) opts.onClose();
    }
    wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) close(); });
    wrap.querySelector('.modal-close').addEventListener('click', close);
    document.addEventListener('keydown', onKey, true);
    root.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('open'));
    setTimeout(() => { const f = wrap.querySelector('.modal-close'); if (f) f.focus(); }, 30);
    return { el: body, close };
  };
  H.confirm = (msg, okText, danger = false) => new Promise((resolve) => {
    let done = false;
    const m = H.modal(`<div class="confirm"><p>${msg}</p><div class="row end gap"><button class="btn btn-ghost" data-a="no">${H.t('Cancelar')}</button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-a="yes">${H.esc(okText || H.t('Aceptar'))}</button></div></div>`,
      { onClose: () => { if (!done) resolve(false); } });
    m.el.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; done = true; resolve(b.dataset.a === 'yes'); m.close(); });
  });

  /* ------------------------------------------------ ficha de palabra */
  H.showWord = (id) => {
    const w = H.word(id);
    if (!w) return;
    const c = H.card(w.id);
    const chars = Array.from(w.hz).filter(H.isHan);
    const sy = H.charSyllables(w);
    const related = [];
    const seen = new Set([w.id]);
    chars.forEach((ch) => (H.charInfo.get(ch) || { words: [] }).words.forEach((wid) => { if (!seen.has(wid)) { seen.add(wid); related.push(H.word(wid)); } }));
    related.sort((a, b) => a.lv - b.lv || a.id - b.id);
    const tot = c ? (c.ok || 0) + (c.ko || 0) : 0;
    const st = H.status(w.id);
    const html = `
      <div class="wd">
        <div class="wd-head">
          <div class="wd-hz ${H.hzFontClass()}" lang="zh-CN">${H.hanziHTML(w)}</div>
          <div class="wd-main">
            <div class="wd-py">${H.pinyinHTML(w)} ${H.audioBtn(w.hz)} ${H.audioBtn(w.hz, { slow: true })}</div>
            <div class="wd-es">${H.esc(w.m)}</div>
            <div class="wd-tags">${H.levelBadge(w.lv)}<span class="tag">${H.esc(H.posText(w))}</span><span class="tag muted">${H.t('Nº {n} del programa oficial', { n: w.id })}</span></div>
          </div>
        </div>
        ${chars.length ? `<div class="wd-sec"><h4>${H.t('Caracteres')}</h4><div class="wd-chars">${Array.from(w.hz).map((ch, i) => H.isHan(ch) ? `
          <a class="char-chip" href="#/hanzi/${encodeURIComponent(ch)}" title="${H.t('Practicar la escritura de {c}', { c: ch })}">
            <span class="cc-hz ${H.hzFontClass()} ${H.state.settings.toneColors ? H.toneClass(H.toneOf(sy[i] || '')) : ''}" lang="zh-CN">${ch}</span>
            <span class="cc-py">${H.esc(sy[i] === 'r' ? 'r' : sy[i] || '')}</span>
            <span class="cc-mean">${H.esc((H.charMeaning(ch).split(';')[0] || '').slice(0, 28))}</span>
            <span class="cc-lv">HSK ${(H.charInfo.get(ch) || {}).lv || '–'} · ${H.icon('brush')}</span></a>` : '').join('')}</div></div>` : ''}
        ${related.length ? `<div class="wd-sec"><h4>${H.t('Palabras relacionadas')} <small>(${related.length})</small></h4><div class="wd-related">${related.slice(0, 14).map((r) => `
          <button type="button" class="rel-chip" data-word="${r.id}"><b lang="zh-CN">${H.esc(r.hz)}</b><span>${H.esc(r.py)}</span><em>${H.esc(r.m.split(';')[0])}</em><small>HSK ${r.lv}</small></button>`).join('')}</div></div>` : ''}
        <div class="wd-sec"><h4>${H.t('Tu progreso')}</h4>
          <div class="wd-progress">
            <div>${H.statusBadge(w.id)}</div>
            <div><small>${H.t('Respuestas')}</small><b>${tot ? H.t('{p} % aciertos', { p: H.pct(c.ok, tot) }) : '—'}</b><small>${tot ? H.t('{ok} bien · {ko} mal', { ok: c.ok || 0, ko: c.ko || 0 }) : H.t('Aún sin practicar')}</small></div>
            <div><small>${H.t('Próximo repaso')}</small><b>${c && c.n && !c.k ? H.relDays(c.d) : '—'}</b><small>${c && c.i >= 1 ? H.t('Intervalo {i}', { i: H.ivlText(c.i) }) : ''}</small></div>
            <div><small>${H.t('Fallos tras aprender')}</small><b>${c ? c.l || 0 : 0}</b><small>${c && c.r ? H.tn(c.r, '{n} repaso', '{n} repasos') : ''}</small></div>
          </div>
          <div class="row gap wrap wd-actions">
            ${st === 'mastered' && c && c.k ? `<button class="btn btn-ghost btn-sm" data-act="unknown">${H.t('Quitar «ya la sé»')}</button>` : `<button class="btn btn-ghost btn-sm" data-act="known">${H.icon('check')} ${H.t('Ya la sé')}</button>`}
            ${c ? `<button class="btn btn-ghost btn-sm" data-act="reset">${H.icon('refresh')} ${H.t('Reiniciar progreso')}</button>` : ''}
            <button class="btn btn-ghost btn-sm" data-act="drill">${H.icon('cards')} ${H.t('Practicar en tarjetas')}</button>
          </div>
        </div>
      </div>`;
    const m = H.modal(html, { wide: true, title: w.hz });
    m.el.addEventListener('click', (e) => {
      const rel = e.target.closest('[data-word]');
      if (rel) { m.close(); setTimeout(() => H.showWord(+rel.dataset.word), 170); return; }
      if (e.target.closest('.char-chip')) { m.close(); return; }
      const a = e.target.closest('[data-act]');
      if (!a) return;
      const act = a.dataset.act;
      if (act === 'known') { H.setKnown(w.id, true); H.toast(H.t('Marcada como conocida.'), 'good'); }
      if (act === 'unknown') { H.setKnown(w.id, false); }
      if (act === 'reset') { H.resetCard(w.id); H.toast(H.t('Progreso reiniciado.')); }
      if (act === 'drill') { m.close(); H.startCustomSession([w.id].concat(related.slice(0, 9).map((r) => r.id)), H.t('Palabra y relacionadas')); return; }
      m.close();
      setTimeout(() => { H.showWord(w.id); H.refresh(); }, 170);
    });
  };
  /** Abre una sesión de tarjetas en modo libre con una lista de ids. */
  H.startCustomSession = (ids, label) => {
    H.pendingSession = { ids: ids.slice(), label: label || H.t('Selección') };
    if (location.hash === '#/tarjetas') H.refresh(); else location.hash = '#/tarjetas';
  };

  /* -------------------------------------------------------- tooltip viz */
  (function () {
    let tipEl = null;
    const show = (target, x, y) => {
      tipEl = tipEl || document.getElementById('viz-tooltip');
      if (!tipEl) return;
      tipEl.innerHTML = target.getAttribute('data-tip');
      tipEl.hidden = false;
      const r = tipEl.getBoundingClientRect();
      let left = x + 14, top = y - r.height - 12;
      if (left + r.width > window.innerWidth - 8) left = x - r.width - 14;
      if (top < 8) top = y + 18;
      tipEl.style.left = left + 'px'; tipEl.style.top = top + 'px';
    };
    document.addEventListener('mousemove', (e) => {
      const t = e.target.closest && e.target.closest('[data-tip]');
      if (t) show(t, e.clientX, e.clientY); else if (tipEl && !tipEl.hidden) tipEl.hidden = true;
    });
    document.addEventListener('focusin', (e) => {
      const t = e.target.closest && e.target.closest('[data-tip]');
      if (t) { const r = t.getBoundingClientRect(); show(t, r.left + r.width / 2, r.top); }
    });
    document.addEventListener('focusout', () => { if (tipEl) tipEl.hidden = true; });
    window.addEventListener('scroll', () => { if (tipEl) tipEl.hidden = true; }, true);
  })();

  /* -------------------------------------------------------------- router */
  H.views = {};
  H.view = (name, def) => { H.views[name] = def; };
  H.keyHandlers = [];
  H.onKey = (fn) => H.keyHandlers.push(fn);
  let current = null, currentName = '';
  H.currentRoute = () => currentName;
  H.route = () => {
    const raw = location.hash.replace(/^#\/?/, '') || 'inicio';
    const parts = raw.split('/').map((p) => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    const name = H.views[parts[0]] ? parts[0] : 'inicio';
    if (current && current.destroy) { try { current.destroy(); } catch (e) { console.error(e); } }
    H.keyHandlers = [];
    if (H.tts.supported) window.speechSynthesis.cancel();
    // elemento nuevo en cada ruta: así no se acumulan los listeners de vistas anteriores
    const old = document.getElementById('view');
    const el = old.cloneNode(false);
    old.parentNode.replaceChild(el, old);
    el.className = 'view view-' + name;
    current = H.views[name]; currentName = name;
    document.getElementById('page-title').textContent = current.title;
    document.title = current.title + ' · HSK Studio';
    H.$$('#nav a').forEach((a) => { const on = a.dataset.route === name; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    try { current.render(el, parts.slice(1)); }
    catch (e) { console.error(e); el.innerHTML = `<div class="card empty"><h3>${H.t('Algo ha fallado')}</h3><p>${H.esc(e.message)}</p></div>`; }
    H.updateChrome();
  };
  H.refresh = () => H.route();
  window.addEventListener('hashchange', () => { H.route(); window.scrollTo(0, 0); });
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (H.modalOpen()) return;
    for (const fn of H.keyHandlers) { if (fn(e) === true) { e.preventDefault(); return; } }
  });

  /* --------------------------------------------------- piezas comunes UI */
  H.levelSeg = (selected, opts = {}) => {
    const multi = !!opts.multi;
    const all = opts.all ? `<button type="button" class="seg-btn ${selected === 0 || (Array.isArray(selected) && !selected.length) ? 'on' : ''}" data-lv="0">${H.t('Todos')}</button>` : '';
    const isOn = (l) => (Array.isArray(selected) ? selected.includes(l) : selected === l);
    return `<div class="seg level-seg ${multi ? 'multi' : ''}" role="group" aria-label="${H.t('Nivel HSK')}">${all}${H.LEVELS.map((l) => `<button type="button" class="seg-btn lvb${l} ${isOn(l) ? 'on' : ''}" data-lv="${l}" aria-pressed="${isOn(l)}">HSK ${l}</button>`).join('')}</div>`;
  };
  H.segBar = (st, total, cls = '') => {
    const parts = [['mastered', H.t('Dominadas')], ['young', H.t('En repaso')], ['learning', H.t('Aprendiendo')]];
    return `<div class="segbar ${cls}" role="img" aria-label="${parts.map(([k, l]) => `${l}: ${st[k]}`).join(', ')}, ${H.t('nuevas')}: ${st.new}">${parts.map(([k, l]) => st[k] ? `<span class="sb-${k}" style="width:${(st[k] / total) * 100}%" data-tip="<b>${l}</b><br>${H.tn(st[k], '{n} palabra', '{n} palabras')} · ${H.pct(st[k], total)} %"></span>` : '').join('')}</div>`;
  };
  H.updateChrome = () => {
    const due = H.dueList().length;
    const b = document.getElementById('due-badge');
    if (b) { b.textContent = due > 99 ? '99+' : due; b.hidden = !due; }
    const s = document.getElementById('streak-chip');
    if (s) { const n = H.streak(); s.innerHTML = `${H.icon('flame')}<b>${n}</b><span>${H.tn(n, 'día', 'días')}</span>`; s.classList.toggle('on', n > 0); }
  };

  /* ---------------------------------------------------------------- tema */
  H.applyTheme = () => {
    const t = H.state.settings.theme;
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.innerHTML = H.icon(dark ? 'sun' : 'moon');
  };
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const fn = () => { if (H.state.settings.theme === 'auto') H.applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn);
  }
})();
