/* HSK Studio · comprobación de traducciones
   Uso:  node tools/i18n-check.js            → informe de todos los idiomas
         node tools/i18n-check.js --keys     → lista de claves usadas en el código (JSON)
   Comprueba que cada js/lang/xx.js tiene todas las claves de la interfaz (y ninguna sobrante),
   que los marcadores {n} coinciden, que xx.vocab.js cubre las 5.400 palabras
   y que xx.grammar.js cubre todos los puntos con el mismo número de ejemplos y ejercicios. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const LANGS = ['en', 'fr', 'it', 'de'];
const SRC = ['js/core.js', 'js/main.js', 'js/sync.js'].concat(fs.readdirSync(path.join(ROOT, 'js/views')).map((f) => 'js/views/' + f));

const unq = (s) => s.replace(/\\(.)/g, '$1');
function collectKeys() {
  const keys = new Set();
  SRC.forEach((f) => {
    const code = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of code.matchAll(/\bt\(\s*'((?:[^'\\]|\\.)*)'/g)) keys.add(unq(m[1]));
    for (const m of code.matchAll(/\btn\([^']*?'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)'/g)) { keys.add(unq(m[1])); keys.add(unq(m[2])); }
  });
  return keys;
}

function load(file, init) {
  const ctx = { window: {}, HSK_I18N: null };
  ctx.window.HSK_I18N = ctx.HSK_I18N = Object.assign({ dict: {}, add(pairs) { pairs.forEach((p) => { if (p[0] in this.dict) this.dup.push(p[0]); this.dict[p[0]] = p[1]; }); }, dup: [] }, init || {});
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  return ctx;
}
const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
const tags = (s) => (String(s).match(/<\/?[a-z]+/gi) || []).map((x) => x.toLowerCase()).sort().join(',');

const keys = collectKeys();
if (process.argv.includes('--keys')) { console.log(JSON.stringify(Array.from(keys), null, 1)); process.exit(0); }

// datos de referencia
const base = load(path.join(ROOT, 'js/data/vocab.js'));
const vocab = base.window.HSK_VOCAB;
const gctx = load(path.join(ROOT, 'js/data/grammar.js'));
const grammar = gctx.window.HSK_GRAMMAR;

let problems = 0;
const report = (lang, msg) => { problems++; console.log(`  [${lang}] ${msg}`); };
console.log(`Claves de interfaz en el código: ${keys.size}`);

LANGS.forEach((lang) => {
  console.log(`\n== ${lang} ==`);
  const ui = path.join(ROOT, `js/lang/${lang}.js`);
  if (!fs.existsSync(ui)) { report(lang, 'falta ' + ui); return; }
  const c = load(ui);
  const D = c.HSK_I18N.dict;
  c.HSK_I18N.dup.forEach((k) => report(lang, 'clave repetida: ' + k));
  const missing = Array.from(keys).filter((k) => !(k in D) || !String(D[k]).trim());
  const extra = Object.keys(D).filter((k) => !keys.has(k));
  missing.forEach((k) => report(lang, 'FALTA: ' + k));
  extra.forEach((k) => report(lang, 'sobra: ' + k));
  Object.keys(D).forEach((k) => {
    if (keys.has(k) && ph(k) !== ph(D[k])) report(lang, `marcadores distintos: «${k}» → «${D[k]}»`);
    if (keys.has(k) && tags(k) !== tags(D[k])) report(lang, `etiquetas HTML distintas: «${k}» → «${D[k]}»`);
  });
  if (!Array.isArray(c.HSK_I18N.pron) || !c.HSK_I18N.pron.length) report(lang, 'falta la guía de pronunciación (HSK_I18N.pron)');
  console.log(`  interfaz: ${keys.size - missing.length}/${keys.size}`);

  const vf = path.join(ROOT, `js/lang/${lang}.vocab.js`);
  if (!fs.existsSync(vf)) report(lang, 'falta ' + vf);
  else {
    const v = load(vf).HSK_I18N.meanings || [];
    const ids = new Map();
    v.forEach(([id, m]) => { if (ids.has(id)) report(lang, 'vocabulario: id repetido ' + id); ids.set(id, m); });
    const lack = vocab.filter((w) => !ids.has(w[0]) || !String(ids.get(w[0])).trim()).map((w) => w[0]);
    const unknown = Array.from(ids.keys()).filter((id) => !vocab.some((w) => w[0] === id));
    if (lack.length) report(lang, `vocabulario: faltan ${lack.length} (p. ej. ${lack.slice(0, 10).join(', ')})`);
    if (unknown.length) report(lang, 'vocabulario: ids desconocidos ' + unknown.slice(0, 10).join(', '));
    console.log(`  vocabulario: ${vocab.length - lack.length}/${vocab.length}`);
  }

  const gf = path.join(ROOT, `js/lang/${lang}.grammar.js`);
  if (!fs.existsSync(gf)) report(lang, 'falta ' + gf);
  else {
    const G = load(gf).HSK_I18N.grammar || {};
    let ok = 0;
    grammar.forEach((g) => {
      const x = G[g.id];
      if (!x) { report(lang, 'gramática: falta ' + g.id); return; }
      const errs = [];
      ['title', 'sum', 'exp'].forEach((k) => { if (!x[k]) errs.push('sin ' + k); });
      if (!x.zh) errs.push('sin zh');
      if (!Array.isArray(x.st) || x.st.length !== g.st.length) errs.push(`st ${x.st ? x.st.length : 0}≠${g.st.length}`);
      if (!Array.isArray(x.ex) || x.ex.length !== g.ex.length) errs.push(`ex ${x.ex ? x.ex.length : 0}≠${g.ex.length}`);
      if (!Array.isArray(x.qz) || x.qz.length !== g.qz.length) errs.push(`qz ${x.qz ? x.qz.length : 0}≠${g.qz.length}`);
      if (!!g.tip !== !!x.tip) errs.push('tip');
      if (x.exp && tags(x.exp) !== tags(g.exp)) errs.push('etiquetas de exp');
      if (x.tip && g.tip && tags(x.tip) !== tags(g.tip)) errs.push('etiquetas de tip');
      if (errs.length) report(lang, `gramática ${g.id}: ${errs.join(', ')}`); else ok++;
    });
    Object.keys(G).filter((id) => !grammar.some((g) => g.id === id)).forEach((id) => report(lang, 'gramática: id desconocido ' + id));
    console.log(`  gramática: ${ok}/${grammar.length}`);
  }
});

console.log(problems ? `\n${problems} problema(s).` : '\nTodo correcto.');
process.exit(problems ? 1 : 0);
