/* HSK Studio · idioma de la interfaz
   Se carga antes que todo lo demás. Decide el idioma así:
     1. el que el usuario eligió (Ajustes o selector del menú), guardado en el progreso;
     2. si no eligió ninguno, el idioma del navegador o del sistema;
     3. si no está disponible, inglés.
   El español está integrado en el código. Para los demás idiomas se cargan tres archivos de js/lang/:
     xx.js (interfaz), xx.vocab.js (significados) y xx.grammar.js (gramática). */
(function () {
  'use strict';
  var LANGS = {
    es: { name: 'Español', locale: 'es-ES', zh: '西' },
    en: { name: 'English', locale: 'en-GB', zh: '英' },
    fr: { name: 'Français', locale: 'fr-FR', zh: '法' },
    it: { name: 'Italiano', locale: 'it-IT', zh: '意' },
    de: { name: 'Deutsch', locale: 'de-DE', zh: '德' }
  };
  // Lenguas cercanas que no tienen traducción propia.
  var ALIAS = { ca: 'es', gl: 'es', eu: 'es', ast: 'es' };

  function detect() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i] || '').toLowerCase().split('-')[0];
      if (LANGS[base]) return base;
      if (ALIAS[base]) return ALIAS[base];
    }
    return 'en';
  }

  var saved = '';
  try {
    var st = JSON.parse(localStorage.getItem('hskstudio.v1') || 'null');
    saved = (st && st.settings && st.settings.lang) || '';
  } catch (e) { /* sin almacenamiento: se usa el idioma del sistema */ }

  var detected = detect();
  var lang = LANGS[saved] ? saved : detected;

  window.HSK_I18N = { langs: LANGS, lang: lang, detected: detected, locale: LANGS[lang].locale, dict: {}, pron: null, grammar: null, meanings: null };
  window.HSK_I18N.add = function (pairs) { pairs.forEach(function (p) { window.HSK_I18N.dict[p[0]] = p[1]; }); };
  document.documentElement.lang = lang;

  if (lang !== 'es') {
    // Escritura síncrona durante la carga: los archivos quedan listos antes que el resto de scripts.
    document.write(['', '.vocab', '.grammar'].map(function (s) { return '<script src="js/lang/' + lang + s + '.js"><\/script>'; }).join(''));
  }
})();
