/* HSK Studio · Ajustes */
(function () {
  'use strict';
  const H = window.H;
  const t = H.t;
  let onVoices = null;

  const sw = (id, on) => `<label class="switch"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span class="track"></span></label>`;
  const rateText = (r) => H.dec(r, 2, 2) + '×';
  // «Idioma» en cada lengua, para que la sección se encuentre aunque la interfaz esté en un idioma que no entiendes.
  const LANG_WORDS = [['es', 'Idioma'], ['en', 'Language'], ['fr', 'Langue'], ['it', 'Lingua'], ['de', 'Sprache']];

  function voiceOptions() {
    const S = H.state.settings;
    const vs = H.tts.voices;
    if (!vs.length) return `<option value="">${t('No hay voces chinas instaladas')}</option>`;
    const cur = H.pickVoice();
    return `<option value="">${t('Automática (recomendada)')}</option>` + vs.map((v) => `<option value="${H.esc(v.voiceURI)}" ${S.voice && (S.voice === v.voiceURI) ? 'selected' : ''}>${H.esc(v.name)} · ${H.esc(v.lang)}${!S.voice && cur && cur.voiceURI === v.voiceURI ? ' ' + t('(en uso)') : ''}</option>`).join('');
  }

  function langOptions() {
    const cur = H.state.settings.lang;
    const auto = `<option value="" ${!cur ? 'selected' : ''}>${t('Automático: idioma del sistema ({lang})', { lang: H.LANGS[H.detectedLang].name })}</option>`;
    return auto + Object.keys(H.LANGS).map((code) => `<option value="${code}" ${cur === code ? 'selected' : ''} lang="${code}">${H.LANGS[code].name}</option>`).join('');
  }

  H.view('ajustes', {
    title: t('Ajustes'),
    render(el) {
      const S = H.state.settings;
      let bytes = 0;
      try { bytes = (localStorage.getItem('hskstudio.v1') || '').length * 2; } catch (e) { /* nada */ }
      el.innerHTML = `
        <section class="card mb">
          <div class="card-head"><h3>${H.icon('globe')} ${t('Idioma')} <span class="muted" style="font-weight:500">${LANG_WORDS.filter((x) => x[0] !== H.lang).map((x) => '· ' + x[1]).join(' ')}</span></h3></div>
          <div class="set-row" style="flex-wrap:wrap"><div class="sr-text"><b>${t('Idioma de la interfaz')}</b><span>${t('Menús, explicaciones, significados del vocabulario y gramática. Si inicias sesión en varios dispositivos, el idioma elegido se sincroniza con tu progreso.')}</span></div>
            <select class="input lang-select" id="s-lang" aria-label="${t('Idioma de la interfaz')}">${langOptions()}</select></div>
        </section>

        <div class="settings-grid">
          <section class="card">
            <div class="card-head"><h3>${H.icon('cards')} ${t('Estudio')}</h3></div>
            <div class="set-row"><div class="sr-text"><b>${t('Objetivo diario')}</b><span>${t('Tarjetas y preguntas que quieres responder cada día')}</span></div><input class="input" type="number" id="s-goal" min="5" max="500" step="5" value="${S.dailyGoal}"></div>
            <div class="set-row"><div class="sr-text"><b>${t('Palabras nuevas al día')}</b><span>${t('Cuántas palabras nuevas introducen las tarjetas cada día')}</span></div><input class="input" type="number" id="s-new" min="0" max="100" value="${S.newPerDay}"></div>
            <div class="set-row" style="flex-wrap:wrap"><div class="sr-text"><b>${t('Niveles de estudio')}</b><span>${t('De dónde salen las palabras nuevas y la palabra del día')}</span></div><div id="s-lv">${H.levelSeg(S.levels, { multi: true })}</div></div>
            <div class="set-row"><div class="sr-text"><b>${t('Pinyin en el anverso')}</b><span>${t('Mostrar el pinyin junto al hanzi antes de girar la tarjeta')}</span></div>${sw('s-pyfront', S.showPinyinFront)}</div>
          </section>

          <section class="card">
            <div class="card-head"><h3>${H.icon('sun')} ${t('Apariencia')}</h3></div>
            <div class="set-row"><div class="sr-text"><b>${t('Tema')}</b><span>${t('Claro, oscuro o según el sistema')}</span></div>
              <div class="seg" id="s-theme">${[['auto', t('Sistema')], ['light', t('Claro')], ['dark', t('Oscuro')]].map(([v, l]) => `<button type="button" class="seg-btn ${S.theme === v ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div></div>
            <div class="set-row"><div class="sr-text"><b>${t('Fuente de los hanzi')}</b><span>${t('Caligráfica (Kai) o de palo seco')}</span></div>
              <div class="seg" id="s-font">${[['kai', '楷 Kai'], ['sans', '黑 Sans']].map(([v, l]) => `<button type="button" class="seg-btn ${S.hanziFont === v ? 'on' : ''}" data-v="${v}"><span lang="zh-CN">${l}</span></button>`).join('')}</div></div>
            <div class="set-row"><div class="sr-text"><b>${t('Colores de los tonos')}</b><span>${t('Colorear pinyin y hanzi según el tono:')} <span class="t1">1</span> <span class="t2">2</span> <span class="t3">3</span> <span class="t4">4</span> <span class="t5">${t('neutro')}</span></span></div>${sw('s-tones', S.toneColors)}</div>
          </section>

          <section class="card">
            <div class="card-head"><h3>${H.icon('sound')} ${t('Audio')}</h3></div>
            <div class="set-row" style="flex-wrap:wrap"><div class="sr-text"><b>${t('Voz')}</b><span>${t('Síntesis de voz del navegador')}</span></div>
              <div class="row gap"><select class="input" id="s-voice">${voiceOptions()}</select><button type="button" class="btn btn-ghost btn-sm" id="s-test">${H.icon('play')} ${t('Probar')}</button></div></div>
            <div class="set-row"><div class="sr-text"><b>${t('Velocidad')}</b><span id="s-rate-l">${rateText(S.ttsRate)}</span></div><input type="range" id="s-rate" min="0.5" max="1.2" step="0.05" value="${S.ttsRate}" style="max-width:220px"></div>
            <div class="set-row"><div class="sr-text"><b>${t('Reproducir automáticamente')}</b><span>${t('Pronunciar la palabra al girar la tarjeta o al corregir')}</span></div>${sw('s-auto', S.autoplay)}</div>
            <div class="note mt-s" id="s-voice-note" ${H.tts.voices.length ? 'hidden' : ''}>${H.icon('info')}<div>${t('No se ha encontrado ninguna voz china. En <b>Windows</b>: Configuración → Hora e idioma → Voz → <i>Agregar voces</i> → «Chino (simplificado)». En <b>Edge</b> las voces «Natural» funcionan sin instalar nada (requieren internet).')}</div></div>
          </section>

          <section class="card">
            <div class="card-head"><h3>${H.icon('download')} ${t('Tus datos')}</h3></div>
            <p class="muted">${t('Tu progreso se guarda en este navegador ({kb} KB). Exporta una copia para no perderlo o para pasarlo a otro dispositivo.', { kb: H.fmt(Math.ceil(bytes / 1024)) })}</p>
            <div class="row gap wrap">
              <button type="button" class="btn btn-ghost" id="s-export">${H.icon('download')} ${t('Exportar progreso')}</button>
              <label class="btn btn-ghost" for="s-file">${H.icon('upload')} ${t('Importar progreso')}</label>
              <input type="file" id="s-file" accept="application/json,.json" hidden>
              <button type="button" class="btn btn-ghost" id="s-reset" style="color:var(--bad-ink)">${H.icon('trash')} ${t('Borrar todo')}</button>
            </div>
          </section>

          <section class="card" aria-labelledby="sync-title">
            <div class="card-head"><h3 id="sync-title">${H.icon('info')} ${t('Usar en varios dispositivos')}</h3></div>
            <p class="muted">${t('Guarda tu progreso en la nube para verlo en otros dispositivos. Si no lo activas, el progreso queda solo en este navegador. Se usa siempre la copia más reciente.')}</p>
            <div id="sync-card"></div>
          </section>
        </div>

        <section class="card mt">
          <div class="card-head"><h3>${H.icon('info')} ${t('Fuentes y créditos')}</h3></div>
          <div class="stack">
            <p>${t('<b>Vocabulario oficial.</b> Las 5.400 palabras de los niveles 1 a 6, con su pinyin, categoría y numeración, proceden de la lista de vocabulario del <b>Programa del examen HSK (HSK 3.0, 2025)</b>, publicado por el Centro de Educación y Cooperación Lingüística (中外语言交流合作中心, CLEC). Los exámenes HSK 1–6 con este programa empiezan el 13 de diciembre de 2026.')}</p>
            <p>${t('<b>Gramática.</b> La selección de puntos sigue el programa oficial y el <i>Estándar de niveles de chino para la educación internacional</i> (GF 0025-2021). Las explicaciones, ejemplos y ejercicios son de elaboración propia.')}</p>
            <p>${t('<b>Traducciones al español.</b> De elaboración propia, a partir de las definiciones del programa. Si encuentras algún error, puedes usar la ficha de la palabra para estudiarla igualmente; las palabras chinas y su pinyin son las oficiales.')}</p>
            <p>${t('<b>Orden de trazos.</b> Librería <a href="https://hanziwriter.org" target="_blank" rel="noopener">Hanzi Writer</a> (MIT) con datos del proyecto <a href="https://github.com/skishore/makemeahanzi" target="_blank" rel="noopener">Make Me a Hanzi</a> (licencia Arphic Public License), cargados desde jsDelivr.')}</p>
            <p class="muted"><small>${t('HSK Studio no está afiliado al CLEC ni a Chinese Testing International. «HSK» es una marca de sus respectivos titulares.')}</small></p>
          </div>
        </section>`;

      H.sync.paint();
      const save = () => { H.save(); };
      H.$('#s-lang', el).addEventListener('change', (e) => H.setLang(e.target.value));
      H.$('#s-goal', el).addEventListener('change', (e) => { S.dailyGoal = H.clamp(parseInt(e.target.value, 10) || 40, 5, 500); e.target.value = S.dailyGoal; save(); });
      H.$('#s-new', el).addEventListener('change', (e) => { S.newPerDay = H.clamp(parseInt(e.target.value, 10) || 0, 0, 100); e.target.value = S.newPerDay; save(); H.updateChrome(); });
      H.$('#s-pyfront', el).addEventListener('change', (e) => { S.showPinyinFront = e.target.checked; save(); });
      H.$('#s-tones', el).addEventListener('change', (e) => { S.toneColors = e.target.checked; save(); });
      H.$('#s-auto', el).addEventListener('change', (e) => { S.autoplay = e.target.checked; save(); });
      H.$('#s-voice', el).addEventListener('change', (e) => { S.voice = e.target.value; save(); H.speak('你好，欢迎学习汉语。'); });
      H.$('#s-rate', el).addEventListener('input', (e) => { S.ttsRate = parseFloat(e.target.value); H.$('#s-rate-l', el).textContent = rateText(S.ttsRate); save(); });
      H.$('#s-rate', el).addEventListener('change', () => H.speak('我在学习汉语。'));
      H.$('#s-test', el).addEventListener('click', () => H.speak('你好，欢迎学习汉语。'));

      el.addEventListener('click', (e) => {
        const lv = e.target.closest('#s-lv [data-lv]');
        if (lv) {
          const l = +lv.dataset.lv; const set = new Set(S.levels);
          if (set.has(l)) { if (set.size > 1) set.delete(l); } else set.add(l);
          S.levels = Array.from(set).sort(); save();
          H.$('#s-lv', el).innerHTML = H.levelSeg(S.levels, { multi: true });
          return;
        }
        const th = e.target.closest('#s-theme [data-v]');
        if (th) { S.theme = th.dataset.v; save(); H.applyTheme(); H.$$('#s-theme .seg-btn', el).forEach((b) => b.classList.toggle('on', b === th)); return; }
        const ft = e.target.closest('#s-font [data-v]');
        if (ft) { S.hanziFont = ft.dataset.v; save(); H.$$('#s-font .seg-btn', el).forEach((b) => b.classList.toggle('on', b === ft)); return; }
        if (e.target.closest('#s-export')) {
          H.saveNow();
          const blob = new Blob([JSON.stringify(H.state, null, 1)], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `hsk-studio-${H.dayKey()}.json`;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
          H.toast(t('Progreso exportado.'), 'good');
          return;
        }
        if (e.target.closest('#s-reset')) {
          H.confirm(t('¿Borrar <b>todo</b> tu progreso, historial y ajustes? Esta acción no se puede deshacer, y si tienes la sincronización activada, también se borra la copia de la nube. Te recomendamos exportar una copia antes.'), t('Borrar todo'), true).then((ok) => {
            if (!ok) return;
            H.resetState(); H.applyTheme(); H.toast(t('Progreso borrado.'));
            if (!H.reloadIfLangChanged()) H.refresh();
          });
        }
      });
      H.$('#s-file', el).addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          let s;
          try { s = JSON.parse(rd.result); } catch (er) { s = null; }
          if (!s || s.v !== 1 || typeof s.cards !== 'object') { H.toast(t('El archivo no es una copia válida de HSK Studio.'), 'bad'); return; }
          const n = Object.keys(s.cards).length;
          H.confirm(t('Se reemplazará tu progreso actual por el del archivo ({n} palabras con historial). ¿Continuar?', { n: H.fmt(n) }), t('Importar')).then((ok) => {
            if (!ok) return;
            H.replaceState(s); H.applyTheme(); H.toast(t('Progreso importado.'), 'good');
            if (!H.reloadIfLangChanged()) H.refresh();
          });
        };
        rd.readAsText(f);
        e.target.value = '';
      });

      onVoices = () => {
        const sel = H.$('#s-voice', el); if (sel) sel.innerHTML = voiceOptions();
        const note = H.$('#s-voice-note', el); if (note) note.hidden = !!H.tts.voices.length;
      };
      document.addEventListener('voices-changed', onVoices);
    },
    destroy() { if (onVoices) document.removeEventListener('voices-changed', onVoices); onVoices = null; }
  });
})();
