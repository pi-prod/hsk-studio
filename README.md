# HSK Studio · Chino mandarín HSK 1–6

Web para estudiar chino mandarín con el **vocabulario oficial del HSK 3.0** (niveles 1 a 6, 5.400 palabras), con interfaz en español.

## Cómo abrirla

1. Haz doble clic en **`index.html`**. Se abre en el navegador y no necesita instalación ni servidor.
2. Navegador recomendado: **Microsoft Edge** o **Google Chrome** (tienen voces chinas para la pronunciación).
3. Tu progreso se guarda automáticamente en el navegador. Desde **Ajustes** puedes exportarlo e importarlo.

> Funciona sin conexión, salvo el animador de trazos de **Escritura**, que descarga Hanzi Writer y los datos de trazos desde internet. Sin conexión, se muestra el carácter de referencia.

## Secciones

| Pestaña | Qué hace |
|---|---|
| **Inicio** | Saludo diario, objetivo del día, repasos pendientes, racha, palabra del día, progreso por nivel e información sobre el HSK 3.0. |
| **Vocabulario** | Las 5.400 palabras oficiales con buscador (hanzi, pinyin con o sin tonos, `ni3hao3` o español), filtros por nivel, estado y categoría, vista de cuadrícula o tabla, y una ficha detallada de cada palabra (caracteres, palabras relacionadas, audio y progreso). |
| **Tarjetas** | Tarjetas con **repetición espaciada** (tipo Anki: Otra vez / Difícil / Bien / Fácil) o práctica libre. Cuatro modos de anverso: hanzi → significado, español → hanzi, audio → significado y pinyin → hanzi. |
| **Escritura** | Orden de trazos animado de los 1.940 caracteres del HSK 1–6, práctica guiada sobre cuadrícula 米字格 y modo «de memoria» sin guía. |
| **Gramática** | 73 puntos gramaticales del HSK 1 al 6 con explicación, estructura, ejemplos con audio y ejercicios (completar y ordenar frases). |
| **Práctica y examen** | Cuestionarios de significado, reconocimiento de hanzi, comprensión auditiva y tonos, y un **simulacro de examen** cronometrado (audición, lectura y gramática). |
| **Tonos y pinyin** | Los cuatro tonos con gráficos y audio, un entrenador de tonos de oído, las reglas de cambio de tono (sandhi) y una guía de pronunciación para hispanohablantes. |
| **Análisis** | Palabras aprendidas y dominadas, caracteres conocidos, preparación para cada nivel, mapa de actividad, respuestas por día, previsión de repasos, solidez de la memoria, palabras difíciles… Cada gráfico tiene vista de tabla. |
| **Ajustes** | Objetivo diario, palabras nuevas al día, niveles, tema claro u oscuro, fuente de los hanzi, colores de los tonos, voz y velocidad, y exportar, importar o borrar el progreso. |

### Atajos de teclado

- `/` abre el buscador de palabras.
- **Tarjetas:** `Espacio` gira la tarjeta, `1`–`4` califica y `P` reproduce el audio.
- **Práctica:** `1`–`4` elige una opción, `Intro` pasa a la siguiente y `R` repite el audio.
- **Tonos:** `1`–`5` marca el tono y `R` repite.
- **Escritura:** `←` y `→` cambian de carácter, `A` anima y `Q` inicia la práctica.

## Datos y fuentes

- **Vocabulario:** lista oficial de palabras del *Programa del examen HSK (HSK 3.0, 2025)* del Centro de Educación y Cooperación Lingüística (CLEC). Incluye hanzi, pinyin, categoría gramatical y numeración oficial. Los exámenes HSK 1–6 con este programa empiezan el **13 de diciembre de 2026**.
- **Gramática:** selección de puntos según el programa oficial y el *Estándar de niveles de chino para la educación internacional* (GF 0025-2021).
- **De elaboración propia** (no son material oficial): las traducciones al español, las explicaciones gramaticales, los ejemplos y los ejercicios.
- **Trazos:** [Hanzi Writer](https://hanziwriter.org) (MIT), con datos de [Make Me a Hanzi](https://github.com/skishore/makemeahanzi).

## Varios dispositivos

Por defecto, el progreso se guarda en el navegador de cada dispositivo. Para tenerlo igual en todos, activa la sincronización en la nube (Supabase, gratuita) siguiendo [SYNC.md](SYNC.md). Sin activarla, puedes pasar el progreso con **Ajustes → Exportar** e **Importar**.

## Audio (voz china)

La pronunciación usa la síntesis de voz del navegador.

- **Edge:** incluye voces «Natural» en chino (por ejemplo, Xiaoxiao) que funcionan con conexión a internet.
- **Windows:** si no oyes nada, ve a *Configuración → Hora e idioma → Voz → Agregar voces* e instala **Chino (simplificado)**.
- La voz y la velocidad se cambian en **Ajustes**.

## Estructura de archivos

```
index.html            página principal
css/styles.css        diseño (tema claro y oscuro, adaptable a móvil)
js/core.js            núcleo: datos, pinyin, repetición espaciada, voz, enrutador, componentes
js/sync.js            sincronización opcional del progreso con Supabase
js/sync-config.js     URL y clave de Supabase (vacío = sin sincronización)
js/main.js            arranque y navegación
supabase/schema.sql   tabla del progreso para la sincronización
SYNC.md               cómo activar la sincronización entre dispositivos
js/data/vocab.js      vocabulario oficial HSK 3.0 (5.400 palabras) con traducción al español
js/data/grammar.js    puntos de gramática y ejercicios
js/views/*.js         una vista por pestaña
```
