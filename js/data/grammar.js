/* HSK Studio · Gramática
   Selección de puntos gramaticales organizada por nivel siguiendo el Programa del examen HSK 3.0
   y el Estándar de niveles de chino para la educación internacional (GF 0025-2021).
   Explicaciones, ejemplos y ejercicios: elaboración propia.
   Formato de ejercicios:
     {t:'c', q:'frase con ___', o:[opciones], a:índice correcto, es:'traducción'}
     {t:'o', w:[fragmentos en orden correcto], p:'puntuación final', alt:[[órdenes alternativos válidos]], es:'traducción'}
*/
window.HSK_GRAMMAR = [
  /* ============================== HSK 1 ============================== */
  {
    id: 'g1-01', lv: 1, zh: 'A 是 B', title: 'El verbo 是 («ser»)', sum: 'Unir dos sustantivos: «A es B».',
    exp: '<b>是</b> une dos sustantivos o pronombres: «A es B». No se usa delante de adjetivos (no se dice <code>我是高</code>). Se niega con <b>不是</b>.',
    st: ['A + 是 + B', 'A + 不是 + B'],
    ex: [['我是学生。', 'Wǒ shì xuésheng.', 'Soy estudiante.'], ['她是我的老师。', 'Tā shì wǒ de lǎoshī.', 'Ella es mi profesora.'], ['他不是中国人。', 'Tā bú shì Zhōngguó rén.', 'Él no es chino.']],
    tip: 'Con adjetivos no se usa 是, sino 很: <code>她很高</code> = «Ella es alta».',
    qz: [
      { t: 'c', q: '我___医生。', o: ['是', '很', '在', '有'], a: 0, es: 'Soy médico.' },
      { t: 'c', q: '他___高。', o: ['是', '很', '的', '吗'], a: 1, es: 'Él es alto.' },
      { t: 'o', w: ['他', '是', '北京', '大学的', '学生'], es: 'Es estudiante de la Universidad de Pekín.' }
    ]
  },
  {
    id: 'g1-02', lv: 1, zh: '很 + adjetivo', title: 'Frases con adjetivo', sum: 'Los adjetivos funcionan como verbos.',
    exp: 'En chino los adjetivos funcionan como verbos: <b>no necesitan 是</b>. En las frases afirmativas sencillas se pone <b>很</b> delante del adjetivo, aunque muchas veces no significa «muy»: sin 很 la frase suena a comparación. La negación es <b>不 + adjetivo</b>.',
    st: ['Sujeto + 很 + adjetivo', 'Sujeto + 不 + adjetivo'],
    ex: [['我很好。', 'Wǒ hěn hǎo.', 'Estoy bien.'], ['今天很冷。', 'Jīntiān hěn lěng.', 'Hoy hace frío.'], ['这个苹果不大。', 'Zhège píngguǒ bú dà.', 'Esta manzana no es grande.']],
    tip: '✗ <code>我是很高</code> → ✓ <code>我很高</code>.',
    qz: [
      { t: 'c', q: '她的汉语___好。', o: ['很', '是', '有', '的'], a: 0, es: 'Su chino es bueno.' },
      { t: 'c', q: '这个菜不___。', o: ['好吃', '是', '很', '了'], a: 0, es: 'Este plato no está rico.' },
      { t: 'o', w: ['我的', '房间', '很', '大'], es: 'Mi habitación es grande.' }
    ]
  },
  {
    id: 'g1-03', lv: 1, zh: '有 / 没有', title: 'Tener y haber', sum: '有 = tener, haber. Se niega con 没有.',
    exp: '<b>有</b> significa «tener» y también «haber». Para decir que hay algo en un lugar: <b>Lugar + 有 + cosa</b>. Su negación es siempre <b>没有</b>, nunca <code>不有</code>.',
    st: ['Sujeto + 有 + objeto', 'Lugar + 有 + cosa / persona', 'Sujeto + 没有 + objeto'],
    ex: [['我有一个哥哥。', 'Wǒ yǒu yí ge gēge.', 'Tengo un hermano mayor.'], ['桌子上有一本书。', 'Zhuōzi shang yǒu yì běn shū.', 'Hay un libro encima de la mesa.'], ['我没有钱。', 'Wǒ méiyǒu qián.', 'No tengo dinero.']],
    tip: '✗ <code>我不有时间</code> → ✓ <code>我没有时间</code>.',
    qz: [
      { t: 'c', q: '我___有中文书。', o: ['不', '没', '很', '是'], a: 1, es: 'No tengo libros en chino.' },
      { t: 'c', q: '教室里___很多学生。', o: ['有', '是', '在', '都'], a: 0, es: 'En el aula hay muchos estudiantes.' },
      { t: 'o', w: ['你', '有', '几个', '中国', '朋友'], p: '？', es: '¿Cuántos amigos chinos tienes?' }
    ]
  },
  {
    id: 'g1-04', lv: 1, zh: '……吗？', title: 'Preguntas de sí o no con 吗', sum: 'Añade 吗 al final de una afirmación.',
    exp: 'Para convertir una afirmación en una pregunta de sí o no basta con añadir <b>吗</b> al final. El orden de las palabras no cambia.',
    st: ['Afirmación + 吗？'],
    ex: [['你是老师吗？', 'Nǐ shì lǎoshī ma?', '¿Eres profesor?'], ['你喜欢喝茶吗？', 'Nǐ xǐhuan hē chá ma?', '¿Te gusta beber té?'], ['他明天来吗？', 'Tā míngtiān lái ma?', '¿Viene mañana?']],
    tip: 'No uses 吗 con palabras interrogativas (什么, 谁, 哪儿…): ✗ <code>你叫什么名字吗？</code>',
    qz: [
      { t: 'c', q: '你是中国人___？', o: ['吗', '呢', '的', '了'], a: 0, es: '¿Eres chino?' },
      { t: 'c', q: '他在家___？', o: ['吗', '什么', '谁', '很'], a: 0, es: '¿Está en casa?' },
      { t: 'o', w: ['你', '会', '说', '汉语', '吗'], p: '？', es: '¿Sabes hablar chino?' }
    ]
  },
  {
    id: 'g1-05', lv: 1, zh: '什么 · 谁 · 哪儿 · 呢', title: 'Palabras interrogativas y 呢', sum: 'La palabra interrogativa no se mueve.',
    exp: 'La palabra interrogativa (<b>什么</b> qué, <b>谁</b> quién, <b>哪儿</b> dónde, <b>几</b> / <b>多少</b> cuánto, <b>怎么</b> cómo) ocupa el mismo lugar que tendría la respuesta: no se mueve al principio. <b>呢</b> al final pregunta «¿y…?» retomando el tema: <code>我很好，你呢？</code>',
    st: ['你叫什么名字？ → 我叫 + nombre', 'Sujeto + 去 + 哪儿？', 'Tema + 呢？ («¿y…?»)'],
    ex: [['他是谁？', 'Tā shì shéi?', '¿Quién es él?'], ['你去哪儿？', 'Nǐ qù nǎr?', '¿Adónde vas?'], ['我很好，你呢？', 'Wǒ hěn hǎo, nǐ ne?', 'Estoy bien, ¿y tú?'], ['你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', '¿Cuántas personas hay en tu familia?']],
    tip: '<b>几</b> se usa para cantidades pequeñas (normalmente menos de 10) y lleva clasificador; <b>多少</b> sirve para cualquier cantidad.',
    qz: [
      { t: 'c', q: '你的手机___钱？', o: ['多少', '几', '什么', '谁'], a: 0, es: '¿Cuánto cuesta tu móvil?' },
      { t: 'c', q: '我是西班牙人，你___？', o: ['呢', '吗', '的', '了'], a: 0, es: 'Soy español, ¿y tú?' },
      { t: 'o', w: ['你', '明天', '去', '哪儿'], p: '？', alt: [['明天', '你', '去', '哪儿']], es: '¿Adónde vas mañana?' }
    ]
  },
  {
    id: 'g1-06', lv: 1, zh: '不 / 没', title: 'La negación: 不 y 没', sum: '不 para presente y hábitos; 没 para el pasado.',
    exp: '<b>不</b> niega el presente, el futuro, los hábitos y la voluntad; también niega adjetivos y 是. <b>没（有）</b> niega acciones pasadas o que no han ocurrido, y el verbo 有.',
    st: ['不 + verbo / adjetivo (presente, futuro, hábito)', '没（有）+ verbo (pasado, no ocurrido)', '没有 = no tener / no haber'],
    ex: [['我不喝咖啡。', 'Wǒ bù hē kāfēi.', 'No bebo café.'], ['昨天我没去学校。', 'Zuótiān wǒ méi qù xuéxiào.', 'Ayer no fui a la escuela.'], ['他今天不来。', 'Tā jīntiān bù lái.', 'Hoy no viene.']],
    tip: '不 cambia a segundo tono delante de un cuarto tono: 不是 <b>bú</b> shì, 不去 <b>bú</b> qù.',
    qz: [
      { t: 'c', q: '昨天他___来上课。', o: ['没', '不', '很', '吗'], a: 0, es: 'Ayer no vino a clase.' },
      { t: 'c', q: '我明天___去。', o: ['不', '没', '没有', '了'], a: 0, es: 'Mañana no voy.' },
      { t: 'c', q: '我___有时间。', o: ['没', '不', '很', '是'], a: 0, es: 'No tengo tiempo.' }
    ]
  },
  {
    id: 'g1-07', lv: 1, zh: '三本书', title: 'Números y clasificadores', sum: 'Número + clasificador + sustantivo.',
    exp: 'Entre un número (o 这, 那, 几) y un sustantivo siempre va un <b>clasificador</b>. El más general es <b>个</b>; otros: <b>本</b> (libros), <b>口</b> (miembros de la familia), <b>杯</b> (vasos, tazas), <b>块</b> (trozos; yuanes), <b>张</b> (objetos planos). Delante de un clasificador, «dos» es <b>两</b>, no 二.',
    st: ['Número + clasificador + sustantivo', '这 / 那 / 几 + clasificador + sustantivo'],
    ex: [['我有三本书。', 'Wǒ yǒu sān běn shū.', 'Tengo tres libros.'], ['这个人是谁？', 'Zhège rén shì shéi?', '¿Quién es esta persona?'], ['我要两杯茶。', 'Wǒ yào liǎng bēi chá.', 'Quiero dos tazas de té.']],
    tip: '✗ <code>二个人</code> → ✓ <code>两个人</code>.',
    qz: [
      { t: 'c', q: '我家有五___人。', o: ['口', '本', '杯', '张'], a: 0, es: 'En mi familia somos cinco.' },
      { t: 'c', q: '我买了___个苹果。', o: ['两', '二', '第二', '双'], a: 0, es: 'He comprado dos manzanas.' },
      { t: 'o', w: ['那', '本', '书', '是', '我的'], es: 'Ese libro es mío.' }
    ]
  },
  {
    id: 'g1-08', lv: 1, zh: 'A 的 B', title: 'La partícula 的', sum: 'Posesión y modificación del sustantivo.',
    exp: '<b>的</b> une un modificador con un sustantivo: «A 的 B» = «el B de A». Sirve para la posesión (<code>我的书</code>) y para adjetivos o frases que describen (<code>红色的衣服</code>). Con familiares y relaciones cercanas se puede omitir: <code>我妈妈</code>, <code>我朋友</code>.',
    st: ['Poseedor + 的 + sustantivo', 'Adjetivo / frase + 的 + sustantivo'],
    ex: [['这是我的手机。', 'Zhè shì wǒ de shǒujī.', 'Este es mi móvil.'], ['她是我妈妈。', 'Tā shì wǒ māma.', 'Ella es mi madre.'], ['我喜欢红色的衣服。', 'Wǒ xǐhuan hóngsè de yīfu.', 'Me gusta la ropa roja.']],
    tip: 'El orden es el contrario al del español: <code>老师的书</code> = «el libro del profesor».',
    qz: [
      { t: 'c', q: '这是老师___书。', o: ['的', '是', '很', '了'], a: 0, es: 'Este es el libro del profesor.' },
      { t: 'c', q: '他是我哥哥___朋友。', o: ['的', '了', '吗', '是'], a: 0, es: 'Es amigo de mi hermano.' },
      { t: 'o', w: ['这', '是', '谁', '的', '杯子'], p: '？', alt: [['这', '杯子', '是', '谁', '的']], es: '¿De quién es esta taza?' }
    ]
  },
  {
    id: 'g1-09', lv: 1, zh: '在 + lugar', title: 'Estar en un lugar: 在', sum: '在 + lugar va antes del verbo.',
    exp: '<b>在</b> como verbo significa «estar en (un lugar)». Como preposición, <b>在 + lugar</b> va <b>delante del verbo</b> para decir dónde ocurre la acción.',
    st: ['Sujeto + 在 + lugar', 'Sujeto + 在 + lugar + verbo (+ objeto)'],
    ex: [['我妈妈在家。', 'Wǒ māma zài jiā.', 'Mi madre está en casa.'], ['他在医院工作。', 'Tā zài yīyuàn gōngzuò.', 'Trabaja en un hospital.'], ['我们在饭店吃饭吧。', 'Wǒmen zài fàndiàn chī fàn ba.', 'Comamos en el restaurante.']],
    tip: '✗ <code>我工作在北京</code> → ✓ <code>我在北京工作</code>.',
    qz: [
      { t: 'c', q: '你的书___桌子上。', o: ['在', '有', '是', '去'], a: 0, es: 'Tu libro está encima de la mesa.' },
      { t: 'c', q: '他___北京工作。', o: ['在', '是', '有', '到'], a: 0, es: 'Trabaja en Pekín.' },
      { t: 'o', w: ['我', '在', '学校', '学习', '汉语'], es: 'Estudio chino en la escuela.' }
    ]
  },
  {
    id: 'g1-10', lv: 1, zh: '时间 + 地点 + 动词', title: 'El orden: tiempo y lugar', sum: 'Tiempo y lugar van antes del verbo.',
    exp: 'El orden básico es Sujeto + Verbo + Objeto, como en español, pero las expresiones de <b>tiempo</b> y <b>lugar</b> van <b>antes del verbo</b>: primero el tiempo y luego el lugar. El tiempo también puede ir al principio de la frase.',
    st: ['Sujeto + tiempo + lugar + verbo + objeto', 'Tiempo + sujeto + lugar + verbo + objeto'],
    ex: [['我明天在家看书。', 'Wǒ míngtiān zài jiā kàn shū.', 'Mañana leo en casa.'], ['他每天早上七点起床。', 'Tā měi tiān zǎoshang qī diǎn qǐchuáng.', 'Se levanta cada día a las siete de la mañana.'], ['下午我们在学校学习。', 'Xiàwǔ wǒmen zài xuéxiào xuéxí.', 'Por la tarde estudiamos en la escuela.']],
    tip: '✗ <code>我看书在家明天</code> → ✓ <code>我明天在家看书</code>.',
    qz: [
      { t: 'o', w: ['我', '明天', '在', '家', '看', '电影'], alt: [['明天', '我', '在', '家', '看', '电影']], es: 'Mañana veo una película en casa.' },
      { t: 'o', w: ['他', '晚上', '在', '饭店', '吃', '饭'], alt: [['晚上', '他', '在', '饭店', '吃', '饭']], es: 'Por la noche cena en un restaurante.' },
      { t: 'c', q: '我___去北京。', o: ['明年', '在', '很', '的'], a: 0, es: 'El año que viene voy a Pekín.' }
    ]
  },
  {
    id: 'g1-11', lv: 1, zh: '了', title: 'La partícula 了', sum: 'Acción completada y cambio de situación.',
    exp: '<b>了</b> detrás del verbo indica que una acción se ha completado. Al final de la frase indica un <b>cambio</b> de situación o algo nuevo. Para negar una acción completada se usa <b>没（有）+ verbo</b>, sin 了.',
    st: ['Verbo + 了 + (cantidad) + objeto', 'Frase + 了 (cambio de situación)', 'Negación: 没 + verbo (sin 了)'],
    ex: [['我买了三本书。', 'Wǒ mǎi le sān běn shū.', 'He comprado tres libros.'], ['下雨了。', 'Xià yǔ le.', 'Ha empezado a llover.'], ['我昨天没去。', 'Wǒ zuótiān méi qù.', 'Ayer no fui.']],
    tip: '✗ <code>我没去了</code> → ✓ <code>我没去</code>.',
    qz: [
      { t: 'c', q: '他已经走___。', o: ['了', '的', '吗', '很'], a: 0, es: 'Ya se ha ido.' },
      { t: 'c', q: '我昨天没___电影。', o: ['看', '看了', '不看', '看的'], a: 0, es: 'Ayer no vi la película.' },
      { t: 'o', w: ['我', '喝', '了', '两杯', '咖啡'], es: 'Me he tomado dos cafés.' }
    ]
  },
  {
    id: 'g1-12', lv: 1, zh: '想 · 要 · 会 · 能 · 可以', title: 'Verbos modales', sum: 'Querer, saber, poder… delante del verbo.',
    exp: 'Van delante del verbo principal. <b>想</b>: querer, tener ganas. <b>要</b>: querer (más firme), tener que, ir a. <b>会</b>: saber hacer algo aprendido. <b>能</b>: poder (capacidad o circunstancias). <b>可以</b>: poder (permiso).',
    st: ['Sujeto + modal + verbo + objeto', 'Negación: 不 + modal + verbo'],
    ex: [['我想喝水。', 'Wǒ xiǎng hē shuǐ.', 'Quiero beber agua.'], ['她会说汉语。', 'Tā huì shuō Hànyǔ.', 'Ella sabe hablar chino.'], ['我可以坐这儿吗？', 'Wǒ kěyǐ zuò zhèr ma?', '¿Puedo sentarme aquí?'], ['我今天不能去。', 'Wǒ jīntiān bù néng qù.', 'Hoy no puedo ir.']],
    tip: '«No hace falta» no es 不要 («no lo hagas»), sino <b>不用</b>: <code>你不用来</code> = «No hace falta que vengas».',
    qz: [
      { t: 'c', q: '我___说一点儿汉语。', o: ['会', '是', '在', '有'], a: 0, es: 'Sé hablar un poco de chino.' },
      { t: 'c', q: '老师，我___进来吗？', o: ['可以', '会', '想', '是'], a: 0, es: 'Profesor, ¿puedo entrar?' },
      { t: 'o', w: ['我', '想', '去', '中国', '学习'], es: 'Quiero ir a China a estudiar.' }
    ]
  },
  {
    id: 'g1-13', lv: 1, zh: '也 · 都', title: 'También y todos: 也 y 都', sum: 'Adverbios: detrás del sujeto, delante del verbo.',
    exp: '<b>也</b> («también») y <b>都</b> («todos, ambos») son adverbios: van <b>detrás del sujeto y delante del verbo</b>. Si aparecen juntos, el orden es <b>也都</b>. 都 se refiere a lo que va antes: <code>我们都是学生</code>.',
    st: ['Sujeto + 也 + verbo', 'Sujeto (plural) + 都 + verbo', 'Sujeto + 也都 + verbo'],
    ex: [['我也是学生。', 'Wǒ yě shì xuésheng.', 'Yo también soy estudiante.'], ['我们都喜欢中国菜。', 'Wǒmen dōu xǐhuan Zhōngguó cài.', 'A todos nos gusta la comida china.'], ['他们也都去。', 'Tāmen yě dōu qù.', 'Ellos también van, todos.']],
    tip: '✗ <code>也我是学生</code> → ✓ <code>我也是学生</code>.',
    qz: [
      { t: 'c', q: '他是老师，我___是老师。', o: ['也', '都', '很', '在'], a: 0, es: 'Él es profesor y yo también.' },
      { t: 'c', q: '我爸爸妈妈___是医生。', o: ['都', '也', '很', '有'], a: 0, es: 'Mi padre y mi madre son médicos los dos.' },
      { t: 'o', w: ['我们', '也', '都', '喜欢', '喝', '茶'], es: 'A todos nosotros también nos gusta el té.' }
    ]
  },
  {
    id: 'g1-14', lv: 1, zh: '太……了', title: 'Demasiado: 太……了', sum: '«Demasiado» o «¡qué…!».',
    exp: '<b>太 + adjetivo + 了</b> expresa «demasiado» o, en tono positivo, «¡qué…!» (<code>太好了</code> = «¡genial!»). En negativo, <b>不太 + adjetivo</b> significa «no muy».',
    st: ['太 + adjetivo + 了', '不太 + adjetivo'],
    ex: [['太好了！', 'Tài hǎo le!', '¡Genial!'], ['这件衣服太贵了。', 'Zhè jiàn yīfu tài guì le.', 'Esta prenda es demasiado cara.'], ['今天不太热。', 'Jīntiān bú tài rè.', 'Hoy no hace mucho calor.']],
    tip: '',
    qz: [
      { t: 'c', q: '这个菜太好吃___！', o: ['了', '的', '吗', '呢'], a: 0, es: '¡Este plato está buenísimo!' },
      { t: 'c', q: '我___太喜欢喝咖啡。', o: ['不', '没', '很', '是'], a: 0, es: 'No me gusta mucho el café.' },
      { t: 'o', w: ['你的', '汉语', '太', '好', '了'], p: '！', es: '¡Tu chino es buenísimo!' }
    ]
  },
  {
    id: 'g1-15', lv: 1, zh: '正在……呢', title: 'Acción en curso: 正在……呢', sum: '«Estar haciendo» algo ahora.',
    exp: 'Para decir que algo está ocurriendo en este momento se pone <b>正在</b>, <b>正</b> o <b>在</b> delante del verbo, y a menudo <b>呢</b> al final.',
    st: ['Sujeto + 正在 / 在 + verbo + (objeto) + 呢'],
    ex: [['我正在吃饭呢。', 'Wǒ zhèngzài chī fàn ne.', 'Estoy comiendo.'], ['他在打电话。', 'Tā zài dǎ diànhuà.', 'Está hablando por teléfono.'], ['你在做什么呢？', 'Nǐ zài zuò shénme ne?', '¿Qué estás haciendo?']],
    tip: 'Negación: <code>我没在看电视</code> = «No estoy viendo la tele».',
    qz: [
      { t: 'c', q: '妈妈___做饭呢。', o: ['正在', '了', '过', '着'], a: 0, es: 'Mamá está cocinando.' },
      { t: 'c', q: '你在看什么___？', o: ['呢', '吗', '了', '的'], a: 0, es: '¿Qué estás viendo?' },
      { t: 'o', w: ['他们', '正在', '上课', '呢'], es: 'Están en clase.' }
    ]
  },
  {
    id: 'g1-16', lv: 1, zh: '……吧', title: 'Propuestas con 吧', sum: 'Proponer, suavizar o pedir confirmación.',
    exp: '<b>吧</b> al final suaviza la frase: sirve para <b>proponer</b> algo («vamos a…»), pedir algo con amabilidad o pedir <b>confirmación</b> («…, ¿no?»).',
    st: ['Propuesta + 吧', 'Suposición + 吧？'],
    ex: [['我们走吧。', 'Wǒmen zǒu ba.', 'Vámonos.'], ['你是西班牙人吧？', 'Nǐ shì Xībānyá rén ba?', 'Eres español, ¿no?'], ['喝点儿茶吧。', 'Hē diǎnr chá ba.', 'Toma un poco de té.']],
    tip: '',
    qz: [
      { t: 'c', q: '太晚了，我们回家___。', o: ['吧', '吗', '呢', '的'], a: 0, es: 'Es muy tarde, volvamos a casa.' },
      { t: 'o', w: ['我们', '一起', '去', '吧'], es: 'Vamos juntos.' }
    ]
  },

  /* ============================== HSK 2 ============================== */
  {
    id: 'g2-01', lv: 2, zh: 'A 比 B + adj.', title: 'Comparaciones con 比', sum: '«A es más… que B».',
    exp: '<b>A 比 B + adjetivo</b> = «A es más… que B». No se pone 很 ni 非常 delante del adjetivo: para «mucho más» se añade <b>多了</b> o <b>得多</b> detrás, y para «un poco más», <b>一点儿</b>. La negación más común es <b>A 没有 B（那么）+ adjetivo</b>.',
    st: ['A + 比 + B + adjetivo', 'A + 比 + B + adjetivo + 一点儿 / 多了', 'A + 没有 + B + adjetivo'],
    ex: [['今天比昨天冷。', 'Jīntiān bǐ zuótiān lěng.', 'Hoy hace más frío que ayer.'], ['哥哥比我高多了。', 'Gēge bǐ wǒ gāo duō le.', 'Mi hermano es mucho más alto que yo.'], ['我的汉语没有他好。', 'Wǒ de Hànyǔ méiyǒu tā hǎo.', 'Mi chino no es tan bueno como el suyo.']],
    tip: '✗ <code>他比我很高</code> → ✓ <code>他比我高</code> / <code>他比我高得多</code>.',
    qz: [
      { t: 'c', q: '这个比那个___。', o: ['便宜', '很便宜', '非常便宜', '太便宜'], a: 0, es: 'Este es más barato que aquel.' },
      { t: 'c', q: '我___他那么忙。', o: ['没有', '不比', '不是', '比'], a: 0, es: 'No estoy tan ocupado como él.' },
      { t: 'o', w: ['他', '比', '我', '大', '两岁'], es: 'Es dos años mayor que yo.' }
    ]
  },
  {
    id: 'g2-02', lv: 2, zh: '动词 + 过', title: 'Experiencias con 过', sum: '«Haber hecho algo alguna vez».',
    exp: '<b>过</b> detrás del verbo indica que alguna vez se ha tenido una <b>experiencia</b>. Se niega con <b>没（有）+ verbo + 过</b>.',
    st: ['Sujeto + verbo + 过 + objeto', 'Sujeto + 没（有）+ verbo + 过 + objeto'],
    ex: [['我去过中国。', 'Wǒ qù guo Zhōngguó.', 'He estado en China.'], ['你吃过北京烤鸭吗？', 'Nǐ chī guo Běijīng kǎoyā ma?', '¿Has probado el pato laqueado de Pekín?'], ['我没看过这个电影。', 'Wǒ méi kàn guo zhège diànyǐng.', 'No he visto esta película.']],
    tip: '',
    qz: [
      { t: 'c', q: '你以前来___这儿吗？', o: ['过', '了', '着', '在'], a: 0, es: '¿Habías venido aquí antes?' },
      { t: 'c', q: '我___去过日本。', o: ['没', '不', '很', '是'], a: 0, es: 'No he estado nunca en Japón.' },
      { t: 'o', w: ['你', '见', '过', '他的', '女朋友', '吗'], p: '？', es: '¿Has visto alguna vez a su novia?' }
    ]
  },
  {
    id: 'g2-03', lv: 2, zh: '因为……所以……', title: 'Causa y consecuencia', sum: '«Como…, (por eso)…».',
    exp: '<b>因为</b> introduce la causa y <b>所以</b>, la consecuencia. Se pueden usar juntos o solo uno de los dos. Normalmente la causa va primero.',
    st: ['因为 + causa，所以 + consecuencia'],
    ex: [['因为下雨，所以我们没去公园。', 'Yīnwèi xià yǔ, suǒyǐ wǒmen méi qù gōngyuán.', 'Como llovía, no fuimos al parque.'], ['因为他病了，所以今天没来上课。', 'Yīnwèi tā bìng le, suǒyǐ jīntiān méi lái shàngkè.', 'Como está enfermo, hoy no ha venido a clase.'], ['我很累，所以想早点儿睡觉。', 'Wǒ hěn lèi, suǒyǐ xiǎng zǎo diǎnr shuìjiào.', 'Estoy muy cansado, así que quiero acostarme pronto.']],
    tip: '',
    qz: [
      { t: 'c', q: '___太贵了，所以我没买。', o: ['因为', '但是', '虽然', '如果'], a: 0, es: 'Como era demasiado caro, no lo compré.' },
      { t: 'c', q: '因为我没带钱，___不能买。', o: ['所以', '但是', '可是', '还是'], a: 0, es: 'Como no he traído dinero, no puedo comprarlo.' },
      { t: 'o', w: ['因为', '我', '病了，', '所以', '没去', '上班'], alt: [['我', '因为', '病了，', '所以', '没去', '上班']], es: 'Como estaba enfermo, no fui a trabajar.' }
    ]
  },
  {
    id: 'g2-04', lv: 2, zh: '虽然……但是……', title: 'Concesión: aunque…', sum: 'En chino se usan los dos conectores.',
    exp: '«Aunque…, …». A diferencia del español, en chino se usan <b>los dos</b>: <b>虽然</b> en la primera parte y <b>但是</b> (o 可是) en la segunda.',
    st: ['（Sujeto）虽然 + A，但是 + B'],
    ex: [['虽然汉语很难，但是很有意思。', 'Suīrán Hànyǔ hěn nán, dànshì hěn yǒu yìsi.', 'Aunque el chino es difícil, es muy interesante.'], ['他虽然很忙，但是每天都运动。', 'Tā suīrán hěn máng, dànshì měi tiān dōu yùndòng.', 'Aunque está muy ocupado, hace deporte todos los días.'], ['虽然下雪了，可是不太冷。', 'Suīrán xià xuě le, kěshì bú tài lěng.', 'Aunque ha nevado, no hace mucho frío.']],
    tip: '✗ <code>虽然…，所以…</code>: 虽然 va con 但是 / 可是, no con 所以.',
    qz: [
      { t: 'c', q: '虽然很贵，___我很喜欢。', o: ['但是', '所以', '因为', '如果'], a: 0, es: 'Aunque es caro, me gusta mucho.' },
      { t: 'c', q: '___他是中国人，但是不会写汉字。', o: ['虽然', '因为', '所以', '如果'], a: 0, es: 'Aunque es chino, no sabe escribir caracteres.' },
      { t: 'o', w: ['虽然', '我', '很累，', '但是', '很', '高兴'], alt: [['我', '虽然', '很累，', '但是', '很', '高兴']], es: 'Aunque estoy cansado, estoy contento.' }
    ]
  },
  {
    id: 'g2-05', lv: 2, zh: '动词 + 来 / 去', title: 'Complementos de dirección', sum: '来 hacia quien habla; 去 alejándose.',
    exp: '<b>来</b> detrás de un verbo indica movimiento <b>hacia quien habla</b>; <b>去</b>, <b>alejándose</b>. Se combinan con 上, 下, 进, 出, 回, 过, 起: <code>走进来</code>, <code>跑出去</code>. Si hay un lugar, va entre el verbo y 来 / 去: <code>回家去</code>.',
    st: ['Verbo + 来 / 去', 'Verbo + lugar + 来 / 去', 'Verbo + 上/下/进/出/回/过 + 来/去'],
    ex: [['你快下来！', 'Nǐ kuài xiàlai!', '¡Baja rápido!'], ['他回家去了。', 'Tā huí jiā qù le.', 'Se ha ido a casa.'], ['老师走进教室来了。', 'Lǎoshī zǒu jìn jiàoshì lái le.', 'El profesor ha entrado en el aula.']],
    tip: '',
    qz: [
      { t: 'c', q: '（Estás en casa）你什么时候回___？', o: ['来', '去', '到', '在'], a: 0, es: '¿Cuándo vuelves?' },
      { t: 'c', q: '（Estás dentro）外面很冷，快进___吧！', o: ['来', '去', '上', '了'], a: 0, es: 'Fuera hace frío, ¡entra rápido!' },
      { t: 'c', q: '我在楼下，他已经上楼___了。', o: ['去', '来', '下', '到'], a: 0, es: 'Yo estoy abajo; él ya ha subido.' }
    ]
  },
  {
    id: 'g2-06', lv: 2, zh: 'A 离 B', title: 'Distancia con 离', sum: '«A está cerca / lejos de B».',
    exp: '<b>离</b> expresa la distancia entre dos puntos: <b>A 离 B + 远 / 近</b>. También sirve para el tiempo que falta: <code>离考试还有三天</code>.',
    st: ['A + 离 + B + 很远 / 很近', '离 + momento + 还有 + tiempo'],
    ex: [['我家离学校很近。', 'Wǒ jiā lí xuéxiào hěn jìn.', 'Mi casa está cerca de la escuela.'], ['机场离这儿远吗？', 'Jīchǎng lí zhèr yuǎn ma?', '¿El aeropuerto está lejos de aquí?'], ['离春节还有一个星期。', 'Lí Chūnjié hái yǒu yí ge xīngqī.', 'Falta una semana para la Fiesta de la Primavera.']],
    tip: '✗ <code>我家从学校很近</code> → ✓ <code>我家离学校很近</code>.',
    qz: [
      { t: 'c', q: '医院___这儿不远。', o: ['离', '从', '在', '到'], a: 0, es: 'El hospital no está lejos de aquí.' },
      { t: 'c', q: '___考试还有两天。', o: ['离', '从', '在', '往'], a: 0, es: 'Faltan dos días para el examen.' },
      { t: 'o', w: ['你家', '离', '公司', '远', '吗'], p: '？', es: '¿Tu casa está lejos de la empresa?' }
    ]
  },
  {
    id: 'g2-07', lv: 2, zh: '动词 + 得 + adj.', title: 'Complemento de grado con 得', sum: 'Valorar cómo se hace algo.',
    exp: 'Para valorar cómo se hace una acción se usa <b>verbo + 得 + valoración</b>. Si hay objeto, se repite el verbo o se pone el objeto delante: <code>他说汉语说得很好</code> / <code>他汉语说得很好</code>.',
    st: ['Sujeto + verbo + 得 + (很) + adjetivo', 'Sujeto + (verbo) + objeto + verbo + 得 + adjetivo', 'Negación: verbo + 得 + 不 + adjetivo'],
    ex: [['她跑得很快。', 'Tā pǎo de hěn kuài.', 'Corre muy rápido.'], ['他说汉语说得很好。', 'Tā shuō Hànyǔ shuō de hěn hǎo.', 'Habla chino muy bien.'], ['我昨天睡得不好。', 'Wǒ zuótiān shuì de bù hǎo.', 'Ayer dormí mal.']],
    tip: 'Hay tres «de»: <b>的</b> (delante de sustantivos), <b>得</b> (detrás de verbos, grado) y <b>地</b> (delante de verbos, manera).',
    qz: [
      { t: 'c', q: '他写汉字写___很漂亮。', o: ['得', '的', '地', '了'], a: 0, es: 'Escribe los caracteres muy bonitos.' },
      { t: 'c', q: '你今天来___太晚了！', o: ['得', '的', '了', '过'], a: 0, es: '¡Hoy has llegado demasiado tarde!' },
      { t: 'o', w: ['她', '唱歌', '唱', '得', '非常', '好'], es: 'Canta muy bien.' }
    ]
  },
  {
    id: 'g2-08', lv: 2, zh: '动词 + 着', title: 'Estados continuos con 着', sum: 'Un estado que se mantiene.',
    exp: '<b>着</b> detrás de un verbo indica que una acción o un estado <b>se mantiene</b> (la puerta está abierta, lleva puesto…). También describe la manera en que se hace otra acción: <code>站着吃</code> («comer de pie»).',
    st: ['Verbo + 着 (estado)', 'Lugar + verbo + 着 + cosa', 'V1 + 着 + V2 (manera)'],
    ex: [['门开着。', 'Mén kāi zhe.', 'La puerta está abierta.'], ['他穿着一件红色的衣服。', 'Tā chuān zhe yí jiàn hóngsè de yīfu.', 'Lleva puesta una prenda roja.'], ['他笑着说：“你好！”', 'Tā xiào zhe shuō: “Nǐ hǎo!”', 'Dijo sonriendo: «¡Hola!».']],
    tip: '',
    qz: [
      { t: 'c', q: '教室的门开___呢。', o: ['着', '过', '得', '的'], a: 0, es: 'La puerta del aula está abierta.' },
      { t: 'c', q: '他喜欢躺___看书。', o: ['着', '了', '过', '得'], a: 0, es: 'Le gusta leer tumbado.' },
      { t: 'o', w: ['她', '笑', '着', '说', '谢谢'], es: 'Dijo «gracias» sonriendo.' }
    ]
  },
  {
    id: 'g2-09', lv: 2, zh: '快要……了', title: 'Futuro inminente: (快)要……了', sum: '«Estar a punto de…».',
    exp: '<b>要……了</b>, <b>快……了</b> y <b>快要……了</b> indican que algo va a pasar muy pronto. Si hay una expresión de tiempo concreta, se usa <b>就要……了</b> (no 快要).',
    st: ['（快）要 + verbo + 了', '快 + adjetivo / verbo + 了', 'Tiempo + 就要 + verbo + 了'],
    ex: [['火车快要开了。', 'Huǒchē kuài yào kāi le.', 'El tren está a punto de salir.'], ['快下雨了，我们回去吧。', 'Kuài xià yǔ le, wǒmen huíqu ba.', 'Va a llover enseguida, volvamos.'], ['他下个月就要结婚了。', 'Tā xià ge yuè jiù yào jiéhūn le.', 'Se casa el mes que viene.']],
    tip: '✗ <code>明天快要考试了</code> → ✓ <code>明天就要考试了</code>.',
    qz: [
      { t: 'c', q: '电影快要开始___。', o: ['了', '的', '过', '着'], a: 0, es: 'La película está a punto de empezar.' },
      { t: 'c', q: '我们下星期___要放假了。', o: ['就', '快', '很', '太'], a: 0, es: 'La semana que viene empiezan las vacaciones.' },
      { t: 'o', w: ['天', '快', '黑', '了'], es: 'Está a punto de anochecer.' }
    ]
  },
  {
    id: 'g2-10', lv: 2, zh: '每……都……', title: 'Cada…: 每……都', sum: '每 casi siempre va con 都.',
    exp: '<b>每</b> («cada») va con un clasificador o con palabras como 天 y 年, y casi siempre lleva <b>都</b> delante del verbo.',
    st: ['每 + clasificador + sustantivo + 都 + verbo', '每天 / 每年 + 都 + verbo'],
    ex: [['我每天都喝咖啡。', 'Wǒ měi tiān dōu hē kāfēi.', 'Bebo café todos los días.'], ['每个学生都有一本书。', 'Měi ge xuésheng dōu yǒu yì běn shū.', 'Cada estudiante tiene un libro.'], ['他每个星期都去游泳。', 'Tā měi ge xīngqī dōu qù yóuyǒng.', 'Va a nadar todas las semanas.']],
    tip: '',
    qz: [
      { t: 'c', q: '我们每个人___喜欢他。', o: ['都', '也', '很', '在'], a: 0, es: 'A todos nos cae bien.' },
      { t: 'c', q: '她___天早上都跑步。', o: ['每', '都', '各', '很'], a: 0, es: 'Corre todas las mañanas.' },
      { t: 'o', w: ['他', '每天', '都', '七点', '起床'], es: 'Se levanta a las siete todos los días.' }
    ]
  },
  {
    id: 'g2-11', lv: 2, zh: '从……到……', title: 'Desde… hasta…', sum: 'Punto de partida y de llegada.',
    exp: '<b>从</b> indica el punto de partida y <b>到</b>, el de llegada, en el espacio o en el tiempo.',
    st: ['从 + A + 到 + B', 'Sujeto + 从 + A + 到 + B + verbo'],
    ex: [['我从九点到五点工作。', 'Wǒ cóng jiǔ diǎn dào wǔ diǎn gōngzuò.', 'Trabajo de nueve a cinco.'], ['从这儿到火车站要多长时间？', 'Cóng zhèr dào huǒchēzhàn yào duō cháng shíjiān?', '¿Cuánto se tarda de aquí a la estación de tren?'], ['他从北京来。', 'Tā cóng Běijīng lái.', 'Viene de Pekín.']],
    tip: '',
    qz: [
      { t: 'c', q: '我们___星期一到星期五上课。', o: ['从', '离', '在', '往'], a: 0, es: 'Tenemos clase de lunes a viernes.' },
      { t: 'c', q: '从我家___学校要十分钟。', o: ['到', '离', '从', '在'], a: 0, es: 'De mi casa a la escuela se tardan diez minutos.' },
      { t: 'o', w: ['她', '从', '上海', '来'], es: 'Viene de Shanghái.' }
    ]
  },
  {
    id: 'g2-12', lv: 2, zh: '还是 / 或者', title: '«O»: 还是 y 或者', sum: '还是 en preguntas; 或者 en afirmaciones.',
    exp: 'Los dos significan «o», pero <b>还是</b> se usa en <b>preguntas</b> de elección («¿A o B?») y <b>或者</b> en <b>afirmaciones</b> («A o B, cualquiera»).',
    st: ['¿A + 还是 + B？', 'A + 或者 + B (afirmación)'],
    ex: [['你喝茶还是喝咖啡？', 'Nǐ hē chá háishi hē kāfēi?', '¿Bebes té o café?'], ['我们明天或者后天去。', 'Wǒmen míngtiān huòzhě hòutiān qù.', 'Iremos mañana o pasado mañana.'], ['你是学生还是老师？', 'Nǐ shì xuésheng háishi lǎoshī?', '¿Eres estudiante o profesor?']],
    tip: '',
    qz: [
      { t: 'c', q: '你想去北京___上海？', o: ['还是', '或者', '和', '跟'], a: 0, es: '¿Quieres ir a Pekín o a Shanghái?' },
      { t: 'c', q: '周末我在家看书___看电影。', o: ['或者', '还是', '和', '但是'], a: 0, es: 'Los fines de semana leo o veo películas en casa.' },
      { t: 'c', q: '你是坐火车来的___坐飞机来的？', o: ['还是', '或者', '也', '都'], a: 0, es: '¿Has venido en tren o en avión?' }
    ]
  },
  {
    id: 'g2-13', lv: 2, zh: '看看 · 看一下', title: 'Suavizar: reduplicación y 一下', sum: '«Echar un vistazo, probar un poco».',
    exp: 'Repetir un verbo (<code>看看</code>, <code>休息休息</code>) o añadir <b>一下</b> suaviza la acción: «echar un vistazo», «probar un poco». Los verbos de una sílaba admiten también <b>V一V</b> (<code>看一看</code>).',
    st: ['Verbo + verbo (看看)', 'Verbo + 一 + verbo (看一看)', 'Verbo + 一下 (看一下)'],
    ex: [['你看看这本书。', 'Nǐ kànkan zhè běn shū.', 'Échale un vistazo a este libro.'], ['我们休息休息吧。', 'Wǒmen xiūxi xiūxi ba.', 'Descansemos un poco.'], ['请等一下。', 'Qǐng děng yíxià.', 'Espera un momento, por favor.']],
    tip: '',
    qz: [
      { t: 'c', q: '我可以试___这件衣服吗？', o: ['一下', '一次', '一点', '了'], a: 0, es: '¿Puedo probarme esta prenda?' },
      { t: 'c', q: '你___这个菜，很好吃！', o: ['尝尝', '尝了', '尝过', '尝着'], a: 0, es: 'Prueba este plato, ¡está muy rico!' },
      { t: 'o', w: ['我', '想', '问', '一下'], es: 'Quería preguntar una cosa.' }
    ]
  },

  /* ============================== HSK 3 ============================== */
  {
    id: 'g3-01', lv: 3, zh: '把字句', title: 'La construcción con 把', sum: 'Qué se hace con el objeto y con qué resultado.',
    exp: 'La construcción con <b>把</b> coloca el objeto delante del verbo para destacar <b>qué se hace con él y cuál es el resultado</b>. El verbo nunca va solo: lleva un complemento (de resultado, dirección o lugar), 了, etc.',
    st: ['Sujeto + 把 + objeto + verbo + complemento / 了'],
    ex: [['我把作业写完了。', 'Wǒ bǎ zuòyè xiě wán le.', 'He terminado los deberes.'], ['请把门关上。', 'Qǐng bǎ mén guān shang.', 'Cierra la puerta, por favor.'], ['他把书放在桌子上了。', 'Tā bǎ shū fàng zài zhuōzi shang le.', 'Ha dejado el libro encima de la mesa.']],
    tip: '✗ <code>我把饭吃</code> → ✓ <code>我把饭吃完了</code>. La negación va delante de 把: <code>我没把作业写完</code>.',
    qz: [
      { t: 'c', q: '他___我的自行车骑走了。', o: ['把', '被', '对', '从'], a: 0, es: 'Se ha llevado mi bici.' },
      { t: 'c', q: '我___把护照带来。', o: ['没', '不是', '很', '别了'], a: 0, es: 'No he traído el pasaporte.' },
      { t: 'o', w: ['请', '把', '窗户', '打开'], es: 'Abre la ventana, por favor.' }
    ]
  },
  {
    id: 'g3-02', lv: 3, zh: '被字句', title: 'La pasiva con 被', sum: 'Algo le ocurre al sujeto.',
    exp: '<b>被</b> introduce a quien realiza la acción en las frases pasivas: <b>Paciente + 被 + agente + verbo + complemento</b>. Se usa sobre todo para hechos desagradables o inesperados. El agente se puede omitir.',
    st: ['Objeto + 被 + (agente) + verbo + complemento / 了'],
    ex: [['我的钱包被偷了。', 'Wǒ de qiánbāo bèi tōu le.', 'Me han robado la cartera.'], ['蛋糕被弟弟吃完了。', 'Dàngāo bèi dìdi chī wán le.', 'Mi hermano pequeño se ha comido todo el pastel.'], ['他被老师批评了。', 'Tā bèi lǎoshī pīpíng le.', 'El profesor le ha regañado.']],
    tip: '',
    qz: [
      { t: 'c', q: '我的自行车___人骑走了。', o: ['被', '把', '对', '从'], a: 0, es: 'Alguien se ha llevado mi bici.' },
      { t: 'c', q: '杯子被他打___了。', o: ['破', '完', '好', '到'], a: 0, es: 'Él ha roto la taza.' },
      { t: 'o', w: ['我的', '电脑', '被', '弟弟', '用', '坏', '了'], es: 'Mi hermano pequeño me ha estropeado el ordenador.' }
    ]
  },
  {
    id: 'g3-03', lv: 3, zh: '不但……而且……', title: 'No solo…, sino también…', sum: 'Suma dos ideas, la segunda más fuerte.',
    exp: '«No solo…, sino también…». Si las dos partes comparten sujeto, este va delante de <b>不但</b>. <b>而且</b> suele ir acompañado de 也 o 还.',
    st: ['Sujeto + 不但 + A，而且（还 / 也）+ B'],
    ex: [['她不但漂亮，而且很聪明。', 'Tā búdàn piàoliang, érqiě hěn cōngming.', 'No solo es guapa, sino también muy lista.'], ['这家饭馆不但便宜，而且好吃。', 'Zhè jiā fànguǎn búdàn piányi, érqiě hǎochī.', 'Este restaurante no solo es barato, sino que además está rico.'], ['他不但会说汉语，而且还会写汉字。', 'Tā búdàn huì shuō Hànyǔ, érqiě hái huì xiě Hànzì.', 'No solo habla chino, sino que también sabe escribir caracteres.']],
    tip: '',
    qz: [
      { t: 'c', q: '他不但会唱歌，___会跳舞。', o: ['而且还', '但是', '所以', '可是'], a: 0, es: 'No solo sabe cantar, sino también bailar.' },
      { t: 'c', q: '这个房间___大，而且很干净。', o: ['不但', '虽然', '因为', '如果'], a: 0, es: 'Esta habitación no solo es grande, sino también muy limpia.' },
      { t: 'o', w: ['这件', '衣服', '不但', '便宜，', '而且', '很', '漂亮'], es: 'Esta prenda no solo es barata, sino también muy bonita.' }
    ]
  },
  {
    id: 'g3-04', lv: 3, zh: '如果……就……', title: 'Condicional: si…, entonces…', sum: '如果 + condición, 就 + resultado.',
    exp: '<b>如果</b> introduce la condición y <b>就</b> (delante del verbo de la segunda parte) el resultado. En la lengua hablada también se usa <b>要是</b>.',
    st: ['如果 + condición，（sujeto）+ 就 + resultado'],
    ex: [['如果明天下雨，我们就不去了。', 'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.', 'Si mañana llueve, no iremos.'], ['如果你有问题，就问我吧。', 'Rúguǒ nǐ yǒu wèntí, jiù wèn wǒ ba.', 'Si tienes alguna pregunta, pregúntame.'], ['要是你不舒服，就早点儿休息。', 'Yàoshi nǐ bù shūfu, jiù zǎo diǎnr xiūxi.', 'Si no te encuentras bien, descansa pronto.']],
    tip: '就 va detrás del sujeto: ✗ <code>就我们不去了</code> → ✓ <code>我们就不去了</code>.',
    qz: [
      { t: 'c', q: '___你累了，就休息一下吧。', o: ['如果', '虽然', '因为', '不但'], a: 0, es: 'Si estás cansado, descansa un poco.' },
      { t: 'c', q: '如果明天天气好，我们___去爬山。', o: ['就', '才', '还', '都'], a: 0, es: 'Si mañana hace buen tiempo, iremos a la montaña.' },
      { t: 'o', w: ['如果', '你', '有', '时间，', '我们', '就', '一起', '去'], es: 'Si tienes tiempo, vamos juntos.' }
    ]
  },
  {
    id: 'g3-05', lv: 3, zh: '应该 · 必须 · 不用', title: 'Obligación y consejo', sum: 'Debería, tener que, no hace falta.',
    exp: '<b>应该</b> = «deber, debería» (consejo, lo correcto). <b>必须</b> = «tener que, ser obligatorio». La negación de 必须 suele ser <b>不用</b> o <b>不必</b> («no hace falta»); <b>不应该</b> = «no se debería».',
    st: ['Sujeto + 应该 + verbo', 'Sujeto + 必须 + verbo', 'Sujeto + 不用 / 不必 + verbo'],
    ex: [['你应该多喝水。', 'Nǐ yīnggāi duō hē shuǐ.', 'Deberías beber más agua.'], ['上课必须关手机。', 'Shàngkè bìxū guān shǒujī.', 'En clase hay que apagar el móvil.'], ['明天你不用来了。', 'Míngtiān nǐ bú yòng lái le.', 'Mañana no hace falta que vengas.']],
    tip: '',
    qz: [
      { t: 'c', q: '你感冒了，___多休息。', o: ['应该', '不用', '可能', '还是'], a: 0, es: 'Estás resfriado, deberías descansar más.' },
      { t: 'c', q: '坐飞机___带护照。', o: ['必须', '不用', '不必', '还是'], a: 0, es: 'Para viajar en avión es obligatorio llevar el pasaporte.' },
      { t: 'c', q: '我已经买了，你___买了。', o: ['不用', '必须', '应该', '要'], a: 0, es: 'Ya lo he comprado yo, no hace falta que lo compres.' }
    ]
  },
  {
    id: 'g3-06', lv: 3, zh: '一边……一边……', title: 'Acciones simultáneas', sum: '«Hacer A mientras se hace B».',
    exp: 'Dos acciones <b>simultáneas</b> realizadas por el mismo sujeto: «mientras…».',
    st: ['Sujeto + 一边 + verbo 1 + 一边 + verbo 2'],
    ex: [['他一边吃饭一边看电视。', 'Tā yìbiān chī fàn yìbiān kàn diànshì.', 'Come mientras ve la tele.'], ['我们一边走一边聊天吧。', 'Wǒmen yìbiān zǒu yìbiān liáotiān ba.', 'Charlemos mientras caminamos.'], ['她喜欢一边听音乐一边做作业。', 'Tā xǐhuan yìbiān tīng yīnyuè yìbiān zuò zuòyè.', 'Le gusta hacer los deberes escuchando música.']],
    tip: '',
    qz: [
      { t: 'c', q: '妈妈一边做饭，___唱歌。', o: ['一边', '一起', '一样', '一下'], a: 0, es: 'Mamá canta mientras cocina.' },
      { t: 'c', q: '别一边开车一边___电话！', o: ['打', '做', '说', '看'], a: 0, es: '¡No hables por teléfono mientras conduces!' },
      { t: 'o', w: ['他', '一边', '喝', '咖啡', '一边', '看', '报纸'], alt: [['他', '一边', '看', '报纸', '一边', '喝', '咖啡']], es: 'Lee el periódico mientras se toma un café.' }
    ]
  },
  {
    id: 'g3-07', lv: 3, zh: '越来越……', title: 'Cada vez más: 越来越', sum: 'Un cambio progresivo.',
    exp: '«Cada vez más». Va delante de un adjetivo o de un verbo psicológico (喜欢, 想…). No se combina con 很 ni con 非常.',
    st: ['Sujeto + 越来越 + adjetivo / verbo'],
    ex: [['天气越来越冷了。', 'Tiānqì yuè lái yuè lěng le.', 'Hace cada vez más frío.'], ['你的汉语越来越好了。', 'Nǐ de Hànyǔ yuè lái yuè hǎo le.', 'Tu chino es cada vez mejor.'], ['我越来越喜欢这个城市了。', 'Wǒ yuè lái yuè xǐhuan zhège chéngshì le.', 'Cada vez me gusta más esta ciudad.']],
    tip: '✗ <code>越来越很冷</code> → ✓ <code>越来越冷</code>.',
    qz: [
      { t: 'c', q: '他的孩子越来越___了。', o: ['高', '很高', '非常高', '太高'], a: 0, es: 'Su hijo está cada vez más alto.' },
      { t: 'c', q: '北京的车___多了。', o: ['越来越', '越越', '很多', '越来'], a: 0, es: 'En Pekín hay cada vez más coches.' },
      { t: 'o', w: ['学', '汉语', '的', '人', '越来越', '多', '了'], es: 'Cada vez hay más gente que estudia chino.' }
    ]
  },
  {
    id: 'g3-08', lv: 3, zh: '除了……以外', title: 'Excepto / además de', sum: 'Con 都 = excepto; con 还 / 也 = además.',
    exp: 'Con <b>都</b> significa «excepto» (<code>除了A以外，都…</code>); con <b>还</b> o <b>也</b> significa «además de» (<code>除了A以外，还…</code>). 以外 se puede omitir.',
    st: ['除了 A（以外），… 都 … («excepto A»)', '除了 A（以外），… 还 / 也 … («además de A»)'],
    ex: [['除了小王以外，我们都去了。', 'Chúle Xiǎo Wáng yǐwài, wǒmen dōu qù le.', 'Fuimos todos menos Xiao Wang.'], ['除了汉语，他还会说日语。', 'Chúle Hànyǔ, tā hái huì shuō Rìyǔ.', 'Además de chino, también habla japonés.'], ['除了星期天，我每天都工作。', 'Chúle xīngqītiān, wǒ měi tiān dōu gōngzuò.', 'Trabajo todos los días excepto los domingos.']],
    tip: '',
    qz: [
      { t: 'c', q: '除了苹果以外，我___喜欢吃香蕉。', o: ['还', '都', '就', '才'], a: 0, es: 'Además de manzanas, también me gustan los plátanos.' },
      { t: 'c', q: '除了他，大家___知道这件事。', o: ['都', '还', '才', '就'], a: 0, es: 'Todos lo saben menos él.' },
      { t: 'o', w: ['除了', '跑步，', '他', '还', '喜欢', '游泳'], es: 'Además de correr, le gusta nadar.' }
    ]
  },
  {
    id: 'g3-09', lv: 3, zh: '看完 · 听懂 · 找到', title: 'Complementos de resultado', sum: 'El resultado de la acción.',
    exp: 'Un verbo o adjetivo detrás del verbo principal indica el <b>resultado</b> de la acción: <code>吃完</code> (terminar de comer), <code>听懂</code> (entender lo que se oye), <code>找到</code> (encontrar), <code>看见</code> (ver). Se niegan con <b>没</b>: <code>没听懂</code>.',
    st: ['Verbo + resultado (+ 了)', 'Negación: 没 + verbo + resultado'],
    ex: [['我做完作业了。', 'Wǒ zuò wán zuòyè le.', 'He terminado los deberes.'], ['你听懂了吗？', 'Nǐ tīng dǒng le ma?', '¿Lo has entendido?'], ['我没找到我的钥匙。', 'Wǒ méi zhǎo dào wǒ de yàoshi.', 'No he encontrado mis llaves.']],
    tip: '',
    qz: [
      { t: 'c', q: '我找了半天，终于找___了。', o: ['到', '完', '懂', '见'], a: 0, es: 'Tras buscarlo mucho rato, por fin lo he encontrado.' },
      { t: 'c', q: '我在路上看___了你的老师。', o: ['见', '完', '懂', '好'], a: 0, es: 'Vi a tu profesor por la calle.' },
      { t: 'o', w: ['我', '没', '听', '懂', '他的', '话'], es: 'No he entendido lo que ha dicho.' }
    ]
  },
  {
    id: 'g3-10', lv: 3, zh: '看得懂 · 听不懂', title: 'Complementos potenciales', sum: 'Poder o no poder lograr un resultado.',
    exp: 'Entre el verbo y su complemento de resultado o dirección se inserta <b>得</b> («se puede») o <b>不</b> («no se puede»): <code>看得懂</code> = poder entender (leyendo), <code>听不懂</code> = no poder entender (oyendo), <code>回不来</code> = no poder volver.',
    st: ['Verbo + 得 + complemento («poder»)', 'Verbo + 不 + complemento («no poder»)'],
    ex: [['这个字太小，我看不清楚。', 'Zhège zì tài xiǎo, wǒ kàn bu qīngchu.', 'Este carácter es demasiado pequeño, no lo veo bien.'], ['你听得懂上海话吗？', 'Nǐ tīng de dǒng Shànghǎihuà ma?', '¿Entiendes el dialecto de Shanghái?'], ['菜太多了，我吃不完。', 'Cài tài duō le, wǒ chī bu wán.', 'Hay demasiada comida, no puedo acabármela.']],
    tip: '',
    qz: [
      { t: 'c', q: '作业太多了，今天我做___完。', o: ['不', '没', '得不', '很'], a: 0, es: 'Hay demasiados deberes, hoy no puedo terminarlos.' },
      { t: 'c', q: '黑板上的字你看得___吗？', o: ['见', '了', '过', '着'], a: 0, es: '¿Ves lo que pone en la pizarra?' },
      { t: 'o', w: ['他', '说', '得', '太快，', '我', '听', '不', '懂'], es: 'Habla demasiado rápido, no lo entiendo.' }
    ]
  },
  {
    id: 'g3-11', lv: 3, zh: '是……的', title: 'Énfasis con 是……的', sum: 'Cuándo, dónde o cómo ocurrió algo.',
    exp: 'Para destacar <b>cuándo, dónde, cómo o con quién</b> ocurrió algo ya pasado, se pone <b>是</b> delante del dato destacado y <b>的</b> al final. En la lengua hablada 是 se puede omitir.',
    st: ['Sujeto + 是 + tiempo / lugar / manera + verbo + 的'],
    ex: [['我是去年来中国的。', 'Wǒ shì qùnián lái Zhōngguó de.', 'Vine a China el año pasado.'], ['你是怎么来的？', 'Nǐ shì zěnme lái de?', '¿Cómo has venido?'], ['我是坐地铁来的。', 'Wǒ shì zuò dìtiě lái de.', 'He venido en metro.']],
    tip: '',
    qz: [
      { t: 'c', q: '他是跟朋友一起来___。', o: ['的', '了', '过', '着'], a: 0, es: 'Ha venido con unos amigos.' },
      { t: 'c', q: '你是在哪儿学___汉语？', o: ['的', '了', '过', '得'], a: 0, es: '¿Dónde aprendiste chino?' },
      { t: 'o', w: ['我', '是', '坐', '飞机', '来', '的'], es: 'He venido en avión.' }
    ]
  },
  {
    id: 'g3-12', lv: 3, zh: '先……然后…… · 一……就……', title: 'Secuencia: primero…, en cuanto…', sum: 'Ordenar acciones en el tiempo.',
    exp: '<b>先……然后（再）……</b> ordena acciones: «primero…, luego…». <b>一……就……</b> indica que algo ocurre inmediatamente después de otra cosa: «en cuanto…».',
    st: ['先 + A，然后（再）+ B', 'Sujeto + 一 + A + 就 + B'],
    ex: [['我们先吃饭，然后去看电影。', 'Wǒmen xiān chī fàn, ránhòu qù kàn diànyǐng.', 'Primero comemos y luego vamos al cine.'], ['他一到家就睡觉了。', 'Tā yí dào jiā jiù shuìjiào le.', 'En cuanto llegó a casa, se fue a dormir.'], ['我一看就明白了。', 'Wǒ yí kàn jiù míngbai le.', 'Lo entendí nada más verlo.']],
    tip: '',
    qz: [
      { t: 'c', q: '他一下课___去图书馆了。', o: ['就', '才', '都', '还'], a: 0, es: 'En cuanto acabó la clase, se fue a la biblioteca.' },
      { t: 'c', q: '你先洗手，___吃饭。', o: ['然后再', '所以', '但是', '一边'], a: 0, es: 'Primero lávate las manos y luego come.' },
      { t: 'o', w: ['我', '一', '听', '就', '知道', '是', '你'], es: 'En cuanto lo oí, supe que eras tú.' }
    ]
  },

  /* ============================== HSK 4 ============================== */
  {
    id: 'g4-01', lv: 4, zh: '越……越……', title: 'Cuanto más…, más…', sum: 'Dos cambios relacionados.',
    exp: '<b>越 A 越 B</b>: «cuanto más A, más B». Relaciona dos cambios. Si los sujetos son distintos, cada uno va delante de su 越.',
    st: ['Sujeto + 越 + A + 越 + B', 'Sujeto 1 + 越 + A，sujeto 2 + 越 + B'],
    ex: [['雨越下越大。', 'Yǔ yuè xià yuè dà.', 'Cada vez llueve más fuerte.'], ['汉语我越学越喜欢。', 'Hànyǔ wǒ yuè xué yuè xǐhuan.', 'Cuanto más estudio chino, más me gusta.'], ['你越着急，越容易出错。', 'Nǐ yuè zháojí, yuè róngyì chūcuò.', 'Cuanto más nervioso te pones, más fácil es equivocarse.']],
    tip: '',
    qz: [
      { t: 'c', q: '这个故事我越听越___。', o: ['有意思', '很有意思', '非常有意思', '有意思了'], a: 0, es: 'Cuanto más escucho esta historia, más interesante me parece.' },
      { t: 'c', q: '东西___便宜，买的人越多。', o: ['越', '很', '更', '太'], a: 0, es: 'Cuanto más barato es algo, más gente lo compra.' },
      { t: 'o', w: ['他', '越', '说', '越', '高兴'], es: 'Cuanto más hablaba, más contento estaba.' }
    ]
  },
  {
    id: 'g4-02', lv: 4, zh: '即使……也……', title: 'Incluso si…: 即使……也', sum: 'Una hipótesis que no cambia el resultado.',
    exp: '«Aunque (suponiendo que)…, igualmente…». Plantea una <b>hipótesis</b> y afirma que el resultado no cambia.',
    st: ['即使 + hipótesis，（sujeto）+ 也 + resultado'],
    ex: [['即使明天下雨，我也要去。', 'Jíshǐ míngtiān xià yǔ, wǒ yě yào qù.', 'Aunque mañana llueva, iré igualmente.'], ['即使你不说，我也知道。', 'Jíshǐ nǐ bù shuō, wǒ yě zhīdao.', 'Aunque no me lo digas, lo sé.'], ['即使工作再忙，他也每天锻炼身体。', 'Jíshǐ gōngzuò zài máng, tā yě měi tiān duànliàn shēntǐ.', 'Por muy ocupado que esté, hace ejercicio cada día.']],
    tip: 'Diferencia con 虽然: <b>虽然</b> habla de un hecho real; <b>即使</b>, de una suposición.',
    qz: [
      { t: 'c', q: '即使你不同意，我___要这么做。', o: ['也', '就', '才', '都'], a: 0, es: 'Aunque no estés de acuerdo, lo haré así.' },
      { t: 'c', q: '___失败了，也没关系。', o: ['即使', '虽然', '因为', '既然'], a: 0, es: 'Aunque fracases, no pasa nada.' },
      { t: 'o', w: ['即使', '很', '累，', '他', '也', '不', '休息'], es: 'Aunque esté muy cansado, no descansa.' }
    ]
  },
  {
    id: 'g4-03', lv: 4, zh: '既然……就……', title: 'Ya que…: 既然……就', sum: 'Conclusión a partir de un hecho conocido.',
    exp: '«Ya que…, (entonces)…». Parte de un <b>hecho conocido</b> por los dos hablantes y saca una conclusión o propuesta.',
    st: ['既然 + hecho conocido，（sujeto）+ 就 + conclusión'],
    ex: [['既然你不舒服，就别去上班了。', 'Jìrán nǐ bù shūfu, jiù bié qù shàngbān le.', 'Ya que no te encuentras bien, no vayas a trabajar.'], ['既然来了，就多住几天吧。', 'Jìrán lái le, jiù duō zhù jǐ tiān ba.', 'Ya que has venido, quédate unos días más.'], ['既然你已经决定了，我就不说什么了。', 'Jìrán nǐ yǐjīng juédìng le, wǒ jiù bù shuō shénme le.', 'Ya que lo has decidido, no diré nada más.']],
    tip: '',
    qz: [
      { t: 'c', q: '___你喜欢，就送给你吧。', o: ['既然', '即使', '虽然', '不但'], a: 0, es: 'Ya que te gusta, te lo regalo.' },
      { t: 'c', q: '既然大家都同意，我们___这么办吧。', o: ['就', '也', '才', '还'], a: 0, es: 'Ya que todos estamos de acuerdo, hagámoslo así.' },
      { t: 'o', w: ['既然', '你', '知道', '了，', '就', '告诉', '我', '吧'], es: 'Ya que lo sabes, dímelo.' }
    ]
  },
  {
    id: 'g4-04', lv: 4, zh: '无论 / 不管……都……', title: 'Da igual…: 无论 / 不管', sum: 'El resultado es siempre el mismo.',
    exp: '«Da igual…, siempre…». Detrás de <b>无论</b> o <b>不管</b> va una pregunta (什么, 谁, 怎么, 多…), una alternativa (A 还是 B) o una forma «A 不 A». En la segunda parte, <b>都</b> o <b>也</b>.',
    st: ['无论 / 不管 + pregunta o alternativa，（sujeto）+ 都 / 也 + resultado'],
    ex: [['无论多忙，他都会给妈妈打电话。', 'Wúlùn duō máng, tā dōu huì gěi māma dǎ diànhuà.', 'Por muy ocupado que esté, siempre llama a su madre.'], ['不管你去不去，我都去。', 'Bùguǎn nǐ qù bu qù, wǒ dōu qù.', 'Vayas o no, yo voy.'], ['无论是谁，都要遵守规定。', 'Wúlùn shì shéi, dōu yào zūnshǒu guīdìng.', 'Sea quien sea, hay que respetar las normas.']],
    tip: '✗ <code>无论天气很好</code>: detrás de 无论 no va una afirmación simple, sino una pregunta o una alternativa.',
    qz: [
      { t: 'c', q: '不管天气怎么样，他___去跑步。', o: ['都', '就', '才', '还是'], a: 0, es: 'Haga el tiempo que haga, sale a correr.' },
      { t: 'c', q: '无论你说___，我都不信。', o: ['什么', '这个', '很多', '了'], a: 0, es: 'Digas lo que digas, no te creo.' },
      { t: 'o', w: ['不管', '多', '难，', '我', '都', '要', '学', '下去'], es: 'Por difícil que sea, voy a seguir estudiando.' }
    ]
  },
  {
    id: 'g4-05', lv: 4, zh: '只要……就……', title: 'Basta con que…: 只要……就', sum: 'Condición suficiente.',
    exp: '«Basta con que…, con tal de que…». Es una <b>condición suficiente</b>: si se cumple, el resultado está asegurado.',
    st: ['只要 + condición，（sujeto）+ 就 + resultado'],
    ex: [['只要你努力，就一定能学好汉语。', 'Zhǐyào nǐ nǔlì, jiù yídìng néng xué hǎo Hànyǔ.', 'Con tal de que te esfuerces, seguro que aprenderás bien chino.'], ['只要有时间，我就去看你。', 'Zhǐyào yǒu shíjiān, wǒ jiù qù kàn nǐ.', 'En cuanto tenga tiempo, iré a verte.'], ['只要不下雨，比赛就照常进行。', 'Zhǐyào bú xià yǔ, bǐsài jiù zhàocháng jìnxíng.', 'Mientras no llueva, el partido se celebrará con normalidad.']],
    tip: '',
    qz: [
      { t: 'c', q: '只要多练习，你___能说得很流利。', o: ['就', '才', '也', '都'], a: 0, es: 'Con que practiques mucho, hablarás con fluidez.' },
      { t: 'c', q: '___你喜欢，买多少都可以。', o: ['只要', '只有', '虽然', '因为'], a: 0, es: 'Con tal de que te guste, puedes comprar cuanto quieras.' },
      { t: 'o', w: ['只要', '你', '来，', '我', '就', '高兴'], es: 'Con que vengas, ya me alegro.' }
    ]
  },
  {
    id: 'g4-06', lv: 4, zh: '只有……才……', title: 'Solo si…: 只有……才', sum: 'Condición imprescindible.',
    exp: '«Solo si…, solo…». Es una <b>condición necesaria</b>: sin ella no hay resultado. Fíjate en el par: <b>只要……就</b> (suficiente) frente a <b>只有……才</b> (imprescindible).',
    st: ['只有 + condición，（sujeto）+ 才 + resultado'],
    ex: [['只有多听多说，才能学好外语。', 'Zhǐyǒu duō tīng duō shuō, cái néng xué hǎo wàiyǔ.', 'Solo escuchando y hablando mucho se aprende bien un idioma.'], ['只有他才知道答案。', 'Zhǐyǒu tā cái zhīdao dá’àn.', 'Solo él sabe la respuesta.'], ['只有周末我才有时间。', 'Zhǐyǒu zhōumò wǒ cái yǒu shíjiān.', 'Solo tengo tiempo los fines de semana.']],
    tip: '',
    qz: [
      { t: 'c', q: '只有努力，___能成功。', o: ['才', '就', '都', '也'], a: 0, es: 'Solo con esfuerzo se puede triunfar.' },
      { t: 'c', q: '___你亲自去，问题才能解决。', o: ['只有', '只要', '即使', '既然'], a: 0, es: 'Solo si vas tú en persona se resolverá el problema.' },
      { t: 'o', w: ['只有', '坚持', '下去，', '才', '会', '有', '结果'], es: 'Solo si perseveras obtendrás resultados.' }
    ]
  },
  {
    id: 'g4-07', lv: 4, zh: '连……都 / 也……', title: 'Incluso: 连……都', sum: 'Destaca un caso extremo.',
    exp: '«Incluso, hasta…». Destaca un <b>caso extremo</b>: si hasta esto es así, lo demás con más razón.',
    st: ['连 + elemento destacado + 都 / 也 + verbo'],
    ex: [['他忙得连饭都没时间吃。', 'Tā máng de lián fàn dōu méi shíjiān chī.', 'Está tan ocupado que ni siquiera tiene tiempo para comer.'], ['这个问题连孩子都知道。', 'Zhège wèntí lián háizi dōu zhīdao.', 'Esto lo sabe hasta un niño.'], ['我连一个字也没听懂。', 'Wǒ lián yí ge zì yě méi tīng dǒng.', 'No he entendido ni una palabra.']],
    tip: '',
    qz: [
      { t: 'c', q: '这么简单的题，连小学生___会做。', o: ['都', '就', '才', '还'], a: 0, es: 'Un ejercicio tan fácil lo sabe hacer hasta un alumno de primaria.' },
      { t: 'c', q: '他___自己的名字都写错了。', o: ['连', '把', '被', '对'], a: 0, es: 'Hasta su propio nombre ha escrito mal.' },
      { t: 'o', w: ['我', '连', '他的', '名字', '都', '不', '知道'], es: 'Ni siquiera sé cómo se llama.' }
    ]
  },
  {
    id: 'g4-08', lv: 4, zh: '难道……吗？', title: 'Preguntas retóricas: 难道', sum: '«¿Acaso…?».',
    exp: 'Pregunta <b>retórica</b> que expresa sorpresa o reproche: «¿acaso…?, ¿es que…?». La respuesta se da por supuesta y es la contraria de lo que se pregunta.',
    st: ['难道 + frase + 吗？'],
    ex: [['难道你不知道吗？', 'Nándào nǐ bù zhīdao ma?', '¿Acaso no lo sabías?'], ['你难道忘了我们的约定吗？', 'Nǐ nándào wàng le wǒmen de yuēdìng ma?', '¿Es que te has olvidado de lo que quedamos?'], ['难道这是真的吗？', 'Nándào zhè shì zhēn de ma?', '¿Será verdad esto?']],
    tip: '',
    qz: [
      { t: 'c', q: '这么重要的事，难道你没听说___？', o: ['吗', '呢', '吧', '的'], a: 0, es: 'Algo tan importante, ¿acaso no te has enterado?' },
      { t: 'c', q: '___你不想家吗？', o: ['难道', '到底', '究竟', '怎么样'], a: 0, es: '¿Acaso no echas de menos tu casa?' },
      { t: 'o', w: ['难道', '你', '不', '认识', '他', '吗'], p: '？', alt: [['你', '难道', '不', '认识', '他', '吗']], es: '¿Es que no lo conoces?' }
    ]
  },
  {
    id: 'g4-09', lv: 4, zh: '……起来 · ……下去', title: 'Usos figurados de 起来 y 下去', sum: 'Empezar, valorar y continuar.',
    exp: '<b>起来</b> detrás de un verbo indica el <b>inicio</b> de una acción (<code>笑起来</code>, <code>下起雨来</code>) o una <b>valoración</b> («al + verbo…»: <code>看起来</code>, <code>听起来</code>). <b>下去</b> indica que una acción <b>continúa</b>: <code>说下去</code>, <code>坚持下去</code>.',
    st: ['Verbo + 起来 (empezar / al hacer…)', 'Verbo + 下去 (continuar)'],
    ex: [['这个主意听起来不错。', 'Zhège zhǔyi tīng qilai búcuò.', 'Esta idea suena bien.'], ['孩子们一见到他就笑了起来。', 'Háizimen yí jiàndào tā jiù xiào le qilai.', 'En cuanto le vieron, los niños se echaron a reír.'], ['别停，你说下去。', 'Bié tíng, nǐ shuō xiaqu.', 'No pares, sigue hablando.']],
    tip: '',
    qz: [
      { t: 'c', q: '这件衣服看___很贵。', o: ['起来', '下去', '出来', '过去'], a: 0, es: 'Esta prenda parece cara.' },
      { t: 'c', q: '不管多难，我都要坚持___。', o: ['下去', '起来', '出来', '上去'], a: 0, es: 'Por difícil que sea, voy a seguir adelante.' },
      { t: 'c', q: '天突然下___大雨来。', o: ['起', '下', '出', '过'], a: 0, es: 'De repente empezó a llover a cántaros.' }
    ]
  },
  {
    id: 'g4-10', lv: 4, zh: '尽管……还是……', title: 'A pesar de que…: 尽管', sum: 'Concesión enfática sobre un hecho real.',
    exp: '«A pesar de que…». Parecido a 虽然, pero algo más enfático y formal. En la segunda parte aparece <b>但是</b>, <b>可是</b>, <b>还是</b> o <b>仍然</b>.',
    st: ['尽管 + hecho，（sujeto）+ 还是 / 但是 / 仍然 + …'],
    ex: [['尽管很累，他还是坚持把工作做完了。', 'Jǐnguǎn hěn lèi, tā háishi jiānchí bǎ gōngzuò zuò wán le.', 'A pesar del cansancio, siguió hasta terminar el trabajo.'], ['尽管外面下着雨，我们还是出去了。', 'Jǐnguǎn wàimiàn xià zhe yǔ, wǒmen háishi chūqu le.', 'Aunque llovía, salimos.'], ['尽管他是中国人，但是从来没去过北京。', 'Jǐnguǎn tā shì Zhōngguó rén, dànshì cónglái méi qù guo Běijīng.', 'Aunque es chino, nunca ha estado en Pekín.']],
    tip: '',
    qz: [
      { t: 'c', q: '尽管我们是第一次见面，___聊得很开心。', o: ['但是', '所以', '因此', '于是'], a: 0, es: 'Aunque era la primera vez que nos veíamos, charlamos muy a gusto.' },
      { t: 'c', q: '___失败了很多次，他还是没有放弃。', o: ['尽管', '即使', '只要', '既然'], a: 0, es: 'A pesar de haber fracasado muchas veces, no se rindió.' },
      { t: 'o', w: ['尽管', '天气', '不好，', '比赛', '还是', '照常', '进行', '了'], es: 'Aunque hacía mal tiempo, el partido se celebró con normalidad.' }
    ]
  },
  {
    id: 'g4-11', lv: 4, zh: '由于……因此……', title: 'Causa formal: 由于……因此', sum: 'Versión escrita de 因为……所以.',
    exp: 'Versión más <b>formal</b> de 因为……所以……, típica de los textos escritos. <b>由于</b> introduce la causa; <b>因此</b> o 所以, la consecuencia.',
    st: ['由于 + causa，（因此 / 所以）+ consecuencia'],
    ex: [['由于天气原因，航班推迟了。', 'Yóuyú tiānqì yuányīn, hángbān tuīchí le.', 'Por motivos meteorológicos, el vuelo se ha retrasado.'], ['由于他工作很努力，因此得到了奖金。', 'Yóuyú tā gōngzuò hěn nǔlì, yīncǐ dédào le jiǎngjīn.', 'Como trabaja mucho, ha recibido una prima.'], ['由于时间关系，我们今天就讲到这儿。', 'Yóuyú shíjiān guānxi, wǒmen jīntiān jiù jiǎng dào zhèr.', 'Por falta de tiempo, lo dejamos aquí por hoy.']],
    tip: '',
    qz: [
      { t: 'c', q: '由于准备得很充分，___这次考试他考得很好。', o: ['因此', '但是', '而且', '可是'], a: 0, es: 'Como se preparó a fondo, le fue muy bien en el examen.' },
      { t: 'c', q: '___堵车，他迟到了半个小时。', o: ['由于', '虽然', '即使', '无论'], a: 0, es: 'Por el atasco, llegó media hora tarde.' },
      { t: 'o', w: ['由于', '下', '大雪，', '学校', '因此', '停课', '了'], alt: [['由于', '下', '大雪，', '因此', '学校', '停课', '了']], es: 'Por la gran nevada, se suspendieron las clases.' }
    ]
  },
  {
    id: 'g4-12', lv: 4, zh: '跟……一样 · 不如', title: 'Igualdad e inferioridad', sum: '«Igual de… que» y «no tan… como».',
    exp: '<b>A 跟 B 一样（+ adjetivo）</b> = «A es igual (de…) que B». <b>A 不如 B（+ adjetivo）</b> = «A no es tan… como B»; es más formal que 没有.',
    st: ['A + 跟 / 和 + B + 一样 (+ adjetivo)', 'A + 不如 + B (+ adjetivo)'],
    ex: [['我的手机跟你的一样。', 'Wǒ de shǒujī gēn nǐ de yíyàng.', 'Mi móvil es igual que el tuyo.'], ['弟弟跟哥哥一样高。', 'Dìdi gēn gēge yíyàng gāo.', 'El hermano pequeño es igual de alto que el mayor.'], ['坐公共汽车不如坐地铁快。', 'Zuò gōnggòng qìchē bùrú zuò dìtiě kuài.', 'Ir en autobús no es tan rápido como ir en metro.']],
    tip: '',
    qz: [
      { t: 'c', q: '他的汉语跟中国人___好。', o: ['一样', '一起', '一下', '一点'], a: 0, es: 'Su chino es tan bueno como el de un chino.' },
      { t: 'c', q: '我做的菜___妈妈做的好吃。', o: ['不如', '不太', '一样', '跟'], a: 0, es: 'Mi comida no está tan rica como la de mi madre.' },
      { t: 'o', w: ['这个', '办法', '不如', '那个', '好'], es: 'Este método no es tan bueno como aquel.' }
    ]
  },

  /* ============================== HSK 5 ============================== */
  {
    id: 'g5-01', lv: 5, zh: '哪怕……也……', title: 'Aunque sea…: 哪怕', sum: 'Hipótesis extrema, más coloquial que 即使.',
    exp: '«Aunque sea…, incluso si…». Muy parecido a 即使, pero más coloquial y enfático; suele introducir un <b>caso extremo</b>.',
    st: ['哪怕 + hipótesis extrema，（sujeto）+ 也 / 都 + …'],
    ex: [['哪怕只有一点儿希望，我们也不会放弃。', 'Nǎpà zhǐ yǒu yìdiǎnr xīwàng, wǒmen yě bú huì fàngqì.', 'Aunque solo haya un poco de esperanza, no nos rendiremos.'], ['哪怕再忙，也要按时吃饭。', 'Nǎpà zài máng, yě yào ànshí chī fàn.', 'Por muy ocupado que estés, tienes que comer a tus horas.'], ['哪怕是下大雨，他也每天去跑步。', 'Nǎpà shì xià dà yǔ, tā yě měi tiān qù pǎobù.', 'Aunque caiga un chaparrón, sale a correr todos los días.']],
    tip: '',
    qz: [
      { t: 'c', q: '哪怕只有一分钟，我___想见他。', o: ['也', '就', '才', '却'], a: 0, es: 'Aunque sea un minuto, quiero verle.' },
      { t: 'c', q: '___失败一百次，我也要试下去。', o: ['哪怕', '既然', '只要', '因为'], a: 0, es: 'Aunque fracase cien veces, seguiré intentándolo.' },
      { t: 'o', w: ['哪怕', '很', '贵，', '我', '也', '要', '买'], es: 'Aunque sea muy caro, lo voy a comprar.' }
    ]
  },
  {
    id: 'g5-02', lv: 5, zh: '反而', title: 'Al contrario: 反而', sum: 'Un resultado opuesto al esperado.',
    exp: '«Al contrario, en cambio». Indica un resultado <b>opuesto a lo que se esperaba</b>. Va delante del verbo o del adjetivo. Es frecuente en la estructura <code>不但不……，反而……</code>.',
    st: ['A，（sujeto）+ 反而 + resultado contrario', '不但不 / 没 + A，反而 + B'],
    ex: [['吃了药，他的病反而更重了。', 'Chī le yào, tā de bìng fǎn’ér gèng zhòng le.', 'Después de tomarse la medicina, empeoró.'], ['我帮了他，他反而生我的气。', 'Wǒ bāng le tā, tā fǎn’ér shēng wǒ de qì.', 'Le ayudé y, en cambio, se enfadó conmigo.'], ['雨不但没停，反而越下越大。', 'Yǔ búdàn méi tíng, fǎn’ér yuè xià yuè dà.', 'La lluvia no solo no paró, sino que cada vez llovía más.']],
    tip: '',
    qz: [
      { t: 'c', q: '我以为他会生气，没想到他___笑了。', o: ['反而', '而且', '因此', '于是'], a: 0, es: 'Creía que se iba a enfadar, pero, al contrario, se rio.' },
      { t: 'c', q: '他不但不感谢我，___批评我。', o: ['反而', '而且', '所以', '何况'], a: 0, es: 'No solo no me lo agradeció, sino que encima me criticó.' },
      { t: 'o', w: ['走', '小路', '反而', '更', '慢'], es: 'Ir por el camino pequeño es, en realidad, más lento.' }
    ]
  },
  {
    id: 'g5-03', lv: 5, zh: '毕竟', title: 'Al fin y al cabo: 毕竟', sum: 'Recuerda un hecho que lo explica todo.',
    exp: '«Al fin y al cabo, después de todo». Recuerda un <b>hecho importante</b> que explica o justifica algo.',
    st: ['…，（sujeto）+ 毕竟 + hecho que lo explica'],
    ex: [['别怪他了，他毕竟还是个孩子。', 'Bié guài tā le, tā bìjìng hái shì ge háizi.', 'No le culpes, al fin y al cabo todavía es un niño.'], ['毕竟是第一次，紧张很正常。', 'Bìjìng shì dì yī cì, jǐnzhāng hěn zhèngcháng.', 'Al fin y al cabo es la primera vez; es normal estar nervioso.'], ['他毕竟在中国住了十年，汉语说得很好。', 'Tā bìjìng zài Zhōngguó zhù le shí nián, Hànyǔ shuō de hěn hǎo.', 'Al fin y al cabo ha vivido diez años en China; habla muy bien chino.']],
    tip: '',
    qz: [
      { t: 'c', q: '你别太难过了，这___不是你的错。', o: ['毕竟', '反而', '居然', '难道'], a: 0, es: 'No te pongas tan triste; al fin y al cabo no es culpa tuya.' },
      { t: 'c', q: '他___是专家，说得很有道理。', o: ['毕竟', '难道', '反而', '何况'], a: 0, es: 'Al fin y al cabo es un experto; tiene mucha razón.' },
      { t: 'o', w: ['他', '毕竟', '是', '你的', '哥哥'], es: 'Al fin y al cabo es tu hermano.' }
    ]
  },
  {
    id: 'g5-04', lv: 5, zh: '居然 · 竟然', title: 'Sorpresa: 居然 / 竟然', sum: '«¡Quién lo iba a decir!».',
    exp: '«Increíblemente, ¡quién lo iba a decir!». Expresan <b>sorpresa</b> ante algo inesperado. Van delante del verbo.',
    st: ['Sujeto + 居然 / 竟然 + verbo / adjetivo'],
    ex: [['他居然一个人吃了三碗饭。', 'Tā jūrán yí ge rén chī le sān wǎn fàn.', 'Increíble: se comió él solo tres cuencos de arroz.'], ['这么简单的题，我竟然做错了。', 'Zhème jiǎndān de tí, wǒ jìngrán zuò cuò le.', 'Un ejercicio tan fácil y, aun así, lo hice mal.'], ['没想到他居然会说西班牙语。', 'Méi xiǎngdào tā jūrán huì shuō Xībānyáyǔ.', 'No me esperaba que hablara español.']],
    tip: '',
    qz: [
      { t: 'c', q: '才学了三个月，他___能看中文报纸了！', o: ['居然', '毕竟', '反而', '难道'], a: 0, es: '¡Solo lleva tres meses estudiando y ya puede leer el periódico en chino!' },
      { t: 'c', q: '我们等了他两个小时，他___忘了！', o: ['竟然', '毕竟', '难道', '从而'], a: 0, es: 'Le esperamos dos horas y ¡resulta que se le había olvidado!' },
      { t: 'o', w: ['他', '居然', '没', '告诉', '我'], es: 'Increíble: no me lo dijo.' }
    ]
  },
  {
    id: 'g5-05', lv: 5, zh: '不然 · 否则', title: 'Si no…: 不然 / 否则', sum: 'Consecuencia negativa de no hacer algo.',
    exp: '«Si no, de lo contrario». Introducen la <b>consecuencia negativa</b> de no hacer lo que se ha dicho antes. <b>否则</b> es más formal; en el habla también se usa <b>要不然</b>.',
    st: ['Consejo / condición，不然 / 否则 + consecuencia negativa'],
    ex: [['快走吧，不然就迟到了。', 'Kuài zǒu ba, bùrán jiù chídào le.', 'Vámonos ya, que si no llegaremos tarde.'], ['你得早点儿订票，否则就买不到了。', 'Nǐ děi zǎo diǎnr dìng piào, fǒuzé jiù mǎi bu dào le.', 'Tienes que reservar pronto; si no, te quedarás sin billete.'], ['多穿点儿衣服，要不然会感冒的。', 'Duō chuān diǎnr yīfu, yàobùrán huì gǎnmào de.', 'Abrígate más, que si no te vas a resfriar.']],
    tip: '',
    qz: [
      { t: 'c', q: '你最好带把伞，___会被雨淋湿。', o: ['否则', '所以', '而且', '于是'], a: 0, es: 'Más vale que lleves paraguas; si no, te vas a mojar.' },
      { t: 'c', q: '我们得马上出发，___赶不上火车了。', o: ['不然', '然后', '而且', '从而'], a: 0, es: 'Tenemos que salir ya; si no, perderemos el tren.' },
      { t: 'o', w: ['快', '睡觉', '吧，', '不然', '明天', '起不来'], es: 'Vete a dormir ya, que si no mañana no podrás levantarte.' }
    ]
  },
  {
    id: 'g5-06', lv: 5, zh: '从而', title: 'Con lo cual: 从而', sum: 'Une una acción con el resultado que logra.',
    exp: '«De este modo, con lo cual». Une una acción con el <b>resultado u objetivo</b> que se consigue gracias a ella. Es propio de la lengua escrita.',
    st: ['Medio / acción，从而 + resultado'],
    ex: [['他改进了学习方法，从而提高了成绩。', 'Tā gǎijìn le xuéxí fāngfǎ, cóng’ér tígāo le chéngjì.', 'Mejoró su método de estudio y así subió sus notas.'], ['公司降低了价格，从而吸引了更多顾客。', 'Gōngsī jiàngdī le jiàgé, cóng’ér xīyǐn le gèng duō gùkè.', 'La empresa bajó los precios y así atrajo a más clientes.'], ['多读书可以开阔眼界，从而更好地认识世界。', 'Duō dú shū kěyǐ kāikuò yǎnjiè, cóng’ér gèng hǎo de rènshi shìjiè.', 'Leer mucho amplía horizontes y así se entiende mejor el mundo.']],
    tip: '',
    qz: [
      { t: 'c', q: '政府增加了投入，___改善了交通状况。', o: ['从而', '反而', '否则', '毕竟'], a: 0, es: 'El Gobierno aumentó la inversión y así mejoró el tráfico.' },
      { t: 'c', q: '通过锻炼，他增强了体质，___减少了生病的次数。', o: ['从而', '然而', '不然', '何况'], a: 0, es: 'Con el ejercicio se fortaleció y así se pone enfermo menos veces.' },
      { t: 'o', w: ['我们', '加强', '了', '合作，', '从而', '提高', '了', '效率'], es: 'Reforzamos la cooperación y así mejoramos la eficiencia.' }
    ]
  },
  {
    id: 'g5-07', lv: 5, zh: '便', title: '便 = 就 (registro formal)', sum: '«Entonces, enseguida» en lengua escrita.',
    exp: '<b>便</b> equivale a <b>就</b> («entonces, enseguida, ya») en la lengua escrita o formal. Va delante del verbo.',
    st: ['Sujeto + 便 + verbo (= 就)'],
    ex: [['天一亮，他们便出发了。', 'Tiān yí liàng, tāmen biàn chūfā le.', 'En cuanto amaneció, se pusieron en marcha.'], ['只要努力，便能成功。', 'Zhǐyào nǔlì, biàn néng chénggōng.', 'Basta con esforzarse para triunfar.'], ['说完，他便离开了。', 'Shuō wán, tā biàn líkāi le.', 'Dicho esto, se marchó.']],
    tip: '',
    qz: [
      { t: 'c', q: '他一毕业___找到了工作。', o: ['便', '却', '才', '反而'], a: 0, es: 'Nada más licenciarse, encontró trabajo.' },
      { t: 'c', q: '只要你需要，我___会来帮你。', o: ['便', '却', '倒', '竟'], a: 0, es: 'Siempre que lo necesites, vendré a ayudarte.' },
      { t: 'o', w: ['他', '听', '了', '这个', '消息', '便', '哭', '了'], es: 'Al oír la noticia, se echó a llorar.' }
    ]
  },
  {
    id: 'g5-08', lv: 5, zh: '难以', title: 'Difícil de…: 难以', sum: 'Más formal que 很难.',
    exp: '«Difícil de…, apenas se puede…». Va delante de un verbo (normalmente de dos sílabas) y es más formal que 很难. Combinaciones frecuentes: <code>难以相信</code>, <code>难以理解</code>, <code>难以忘记</code>.',
    st: ['难以 + verbo'],
    ex: [['这件事让人难以相信。', 'Zhè jiàn shì ràng rén nányǐ xiāngxìn.', 'Esto es difícil de creer.'], ['那次旅行让我难以忘记。', 'Nà cì lǚxíng ràng wǒ nányǐ wàngjì.', 'Aquel viaje es inolvidable para mí.'], ['他的决定让人难以理解。', 'Tā de juédìng ràng rén nányǐ lǐjiě.', 'Su decisión es difícil de entender.']],
    tip: '',
    qz: [
      { t: 'c', q: '这么好的成绩，真让人难以___。', o: ['相信', '好', '高兴的', '快'], a: 0, es: 'Unas notas tan buenas son difíciles de creer.' },
      { t: 'c', q: '他说的话让人___理解。', o: ['难以', '难过', '很难的', '不难以'], a: 0, es: 'Lo que dice es difícil de entender.' },
      { t: 'o', w: ['这', '种', '痛苦', '是', '难以', '想象', '的'], es: 'Es un dolor difícil de imaginar.' }
    ]
  },
  {
    id: 'g5-09', lv: 5, zh: '甚至', title: 'Incluso: 甚至', sum: 'El elemento más extremo de una serie.',
    exp: '«Incluso, hasta». Introduce el <b>elemento más extremo</b> de una serie. Puede ir delante del verbo o de un sustantivo.',
    st: ['…，甚至 + elemento más extremo', 'Sujeto + 甚至 + verbo'],
    ex: [['他忙得甚至忘了吃饭。', 'Tā máng de shènzhì wàng le chī fàn.', 'Estaba tan ocupado que hasta se olvidó de comer.'], ['这首歌大人、孩子，甚至老人都会唱。', 'Zhè shǒu gē dàrén, háizi, shènzhì lǎorén dōu huì chàng.', 'Esta canción la saben cantar adultos, niños e incluso ancianos.'], ['他不但会说汉语，甚至会说上海话。', 'Tā búdàn huì shuō Hànyǔ, shènzhì huì shuō Shànghǎihuà.', 'No solo habla chino, sino incluso el dialecto de Shanghái.']],
    tip: '',
    qz: [
      { t: 'c', q: '天气热得让人睡不着，___吃不下饭。', o: ['甚至', '何况', '毕竟', '否则'], a: 0, es: 'Hace tanto calor que no se puede dormir, ni siquiera comer.' },
      { t: 'c', q: '这个问题很难，___老师也不会。', o: ['甚至', '难道', '反而', '从而'], a: 0, es: 'Este problema es muy difícil; ni siquiera el profesor sabe resolverlo.' },
      { t: 'o', w: ['他', '甚至', '连', '自己的', '生日', '都', '忘', '了'], es: 'Hasta se olvidó de su propio cumpleaños.' }
    ]
  },
  {
    id: 'g5-10', lv: 5, zh: '何况', title: 'Con mayor razón: 何况', sum: 'Si A ya es así, B con más motivo.',
    exp: '«Y más aún, con mayor razón». Argumento <i>a fortiori</i>: si A ya es así, B lo es con más motivo. Suele combinarse con <code>连……都……</code> en la primera parte.',
    st: ['A 都 / 也……，何况 + B（呢）？'],
    ex: [['这个问题连老师都不会，何况学生呢？', 'Zhège wèntí lián lǎoshī dōu bú huì, hékuàng xuésheng ne?', 'Si ni el profesor sabe resolverlo, ¡cuánto menos los alumnos!'], ['走路去要一个小时，何况现在还下着雨。', 'Zǒulù qù yào yí ge xiǎoshí, hékuàng xiànzài hái xià zhe yǔ.', 'Andando se tarda una hora, y además ahora está lloviendo.'], ['大人都觉得累，何况孩子。', 'Dàrén dōu juéde lèi, hékuàng háizi.', 'Si los adultos están cansados, más aún los niños.']],
    tip: '',
    qz: [
      { t: 'c', q: '中国人都觉得难，___外国人呢？', o: ['何况', '毕竟', '反而', '从而'], a: 0, es: 'Si a los chinos les parece difícil, ¡imagínate a los extranjeros!' },
      { t: 'c', q: '平时都没时间，___现在是考试前呢。', o: ['何况', '难道', '居然', '不然'], a: 0, es: 'Normalmente ya no tengo tiempo, y menos ahora antes de los exámenes.' },
      { t: 'o', w: ['连', '他', '都', '不知道，', '何况', '我', '呢'], p: '？', es: 'Si ni él lo sabe, ¿cómo voy a saberlo yo?' }
    ]
  },

  /* ============================== HSK 6 ============================== */
  {
    id: 'g6-01', lv: 6, zh: '与其……不如……', title: 'Más vale…: 与其……不如', sum: 'Se prefiere la segunda opción.',
    exp: '«Más vale… que…; en lugar de…, mejor…». Compara dos opciones y <b>prefiere la segunda</b>, la que va detrás de 不如.',
    st: ['与其 + A，不如 + B (B es mejor)'],
    ex: [['与其在家睡觉，不如出去走走。', 'Yǔqí zài jiā shuìjiào, bùrú chūqu zǒuzou.', 'En lugar de dormir en casa, mejor salir a dar un paseo.'], ['与其抱怨，不如想办法解决问题。', 'Yǔqí bàoyuàn, bùrú xiǎng bànfǎ jiějué wèntí.', 'Más vale buscar una solución que quejarse.'], ['与其坐车，不如走路，反正也不远。', 'Yǔqí zuò chē, bùrú zǒulù, fǎnzhèng yě bù yuǎn.', 'Mejor ir andando que en coche; total, no está lejos.']],
    tip: '',
    qz: [
      { t: 'c', q: '与其等别人帮你，___自己动手。', o: ['不如', '不然', '否则', '何况'], a: 0, es: 'En lugar de esperar a que te ayuden, mejor hazlo tú.' },
      { t: 'c', q: '___花钱买新的，不如把旧的修一修。', o: ['与其', '尽管', '哪怕', '凡是'], a: 0, es: 'En vez de gastar en uno nuevo, mejor arreglar el viejo.' },
      { t: 'o', w: ['与其', '后悔，', '不如', '现在', '就', '开始'], es: 'En lugar de arrepentirte, mejor empezar ahora mismo.' }
    ]
  },
  {
    id: 'g6-02', lv: 6, zh: '之所以……是因为……', title: 'Si…, es porque…', sum: 'Primero el resultado, luego la causa.',
    exp: '«Si…, es porque…». Presenta primero el <b>resultado</b> y después explica la <b>causa</b>, dándole énfasis. Es propio de un registro formal.',
    st: ['Sujeto + 之所以 + resultado，是因为 + causa'],
    ex: [['他之所以成功，是因为他从不放弃。', 'Tā zhīsuǒyǐ chénggōng, shì yīnwèi tā cóng bù fàngqì.', 'Si ha triunfado es porque nunca se rinde.'], ['我之所以选择这个专业，是因为我对历史很感兴趣。', 'Wǒ zhīsuǒyǐ xuǎnzé zhège zhuānyè, shì yīnwèi wǒ duì lìshǐ hěn gǎn xìngqù.', 'Si elegí esta carrera es porque me interesa mucho la historia.'], ['这座城市之所以吸引游客，是因为它有悠久的历史。', 'Zhè zuò chéngshì zhīsuǒyǐ xīyǐn yóukè, shì yīnwèi tā yǒu yōujiǔ de lìshǐ.', 'Si esta ciudad atrae a los turistas es por su larga historia.']],
    tip: '',
    qz: [
      { t: 'c', q: '他之所以迟到，___路上堵车了。', o: ['是因为', '所以', '因此', '于是'], a: 0, es: 'Si llegó tarde es porque había atasco.' },
      { t: 'c', q: '我___喜欢这里，是因为这里的人很热情。', o: ['之所以', '所以', '因为', '由于'], a: 0, es: 'Si me gusta este sitio es porque la gente es muy cálida.' },
      { t: 'o', w: ['他', '之所以', '瘦', '了，', '是因为', '每天', '锻炼'], es: 'Si ha adelgazado es porque hace ejercicio a diario.' }
    ]
  },
  {
    id: 'g6-03', lv: 6, zh: '以便 · 以免', title: 'Para que / para evitar', sum: 'Finalidad positiva o negativa.',
    exp: '<b>以便</b> = «para que, con el fin de (facilitar)…». <b>以免</b> = «para evitar que, no sea que…». Ambos introducen la segunda parte de la frase y son formales.',
    st: ['Acción，以便 + objetivo deseado', 'Acción，以免 + resultado que se quiere evitar'],
    ex: [['请留下您的电话，以便我们联系您。', 'Qǐng liú xià nín de diànhuà, yǐbiàn wǒmen liánxì nín.', 'Deje su teléfono para que podamos contactarle.'], ['出门前看看天气预报，以免被雨淋。', 'Chū mén qián kànkan tiānqì yùbào, yǐmiǎn bèi yǔ lín.', 'Mira el pronóstico antes de salir, no sea que te pille la lluvia.'], ['他把重要的内容记了下来，以便复习。', 'Tā bǎ zhòngyào de nèiróng jì le xialai, yǐbiàn fùxí.', 'Apuntó lo importante para poder repasarlo.']],
    tip: '',
    qz: [
      { t: 'c', q: '开车要慢一点，___发生事故。', o: ['以免', '以便', '从而', '何况'], a: 0, es: 'Hay que conducir despacio para evitar accidentes.' },
      { t: 'c', q: '我们提前出发，___早点儿到。', o: ['以便', '以免', '不然', '何必'], a: 0, es: 'Salimos antes para llegar pronto.' },
      { t: 'c', q: '请把文件保存好，___丢失。', o: ['以免', '以便', '以至', '从而'], a: 0, es: 'Guarda bien los documentos para que no se pierdan.' }
    ]
  },
  {
    id: 'g6-04', lv: 6, zh: '即便……也……', title: 'Aun cuando…: 即便', sum: 'Sinónimo formal de 即使.',
    exp: 'Sinónimo formal de 即使: «aun cuando, incluso si». Plantea una <b>hipótesis</b> y mantiene el resultado.',
    st: ['即便 + hipótesis，（sujeto）+ 也 + resultado'],
    ex: [['即便遇到再大的困难，我们也不能放弃。', 'Jíbiàn yùdào zài dà de kùnnan, wǒmen yě bù néng fàngqì.', 'Por grandes que sean las dificultades, no podemos rendirnos.'], ['即便你说得对，也不应该这样说话。', 'Jíbiàn nǐ shuō de duì, yě bù yīnggāi zhèyàng shuōhuà.', 'Aunque tengas razón, no deberías hablar así.'], ['即便是专家，也会犯错误。', 'Jíbiàn shì zhuānjiā, yě huì fàn cuòwù.', 'Incluso un experto puede equivocarse.']],
    tip: '',
    qz: [
      { t: 'c', q: '即便明天下雪，比赛___照常进行。', o: ['也', '就', '才', '却'], a: 0, es: 'Aunque mañana nieve, el partido se celebrará con normalidad.' },
      { t: 'c', q: '___失败了，这也是一次宝贵的经验。', o: ['即便', '既然', '只有', '由于'], a: 0, es: 'Aunque fracases, será una experiencia valiosa.' },
      { t: 'o', w: ['即便', '没有', '人', '支持，', '他', '也', '会', '坚持'], es: 'Aunque nadie le apoye, seguirá adelante.' }
    ]
  },
  {
    id: 'g6-05', lv: 6, zh: '凡是……都……', title: 'Todo lo que…: 凡是', sum: 'Generaliza sin excepción.',
    exp: '«Todo aquello que…, todos los que…». <b>Generaliza sin excepción</b>: todo lo que cumple la condición está incluido. En la segunda parte va 都.',
    st: ['凡是 + grupo / condición，都 + …'],
    ex: [['凡是去过那儿的人，都说那儿很美。', 'Fánshì qù guo nàr de rén, dōu shuō nàr hěn měi.', 'Todos los que han estado allí dicen que es precioso.'], ['凡是他答应的事，都一定会做到。', 'Fánshì tā dāying de shì, dōu yídìng huì zuò dào.', 'Todo lo que promete, lo cumple.'], ['凡是年满十八岁的公民，都有选举权。', 'Fánshì nián mǎn shíbā suì de gōngmín, dōu yǒu xuǎnjǔquán.', 'Todos los ciudadanos mayores de dieciocho años tienen derecho a voto.']],
    tip: '',
    qz: [
      { t: 'c', q: '凡是参加比赛的人，___能得到一份礼物。', o: ['都', '就', '才', '却'], a: 0, es: 'Todos los que participen recibirán un regalo.' },
      { t: 'c', q: '___认识他的人，都很喜欢他。', o: ['凡是', '只要', '哪怕', '即使'], a: 0, es: 'Todos los que le conocen le aprecian.' },
      { t: 'o', w: ['凡是', '重要的', '事，', '他', '都', '亲自', '去', '做'], es: 'Todo lo importante lo hace él personalmente.' }
    ]
  },
  {
    id: 'g6-06', lv: 6, zh: '不至于', title: 'No llegar a tanto: 不至于', sum: 'Algo no alcanzará un grado tan grave.',
    exp: '«No llegar a (tal extremo), no ser para tanto». Afirma que algo <b>no alcanzará un grado tan grave</b>. En la lengua hablada, <code>至于吗？</code> = «¿es para tanto?».',
    st: ['Sujeto + 不至于 + verbo / adjetivo'],
    ex: [['他虽然生气，但不至于不理你。', 'Tā suīrán shēngqì, dàn bú zhìyú bù lǐ nǐ.', 'Aunque esté enfadado, no llegará a dejar de hablarte.'], ['只是个小感冒，不至于住院吧。', 'Zhǐ shì ge xiǎo gǎnmào, bú zhìyú zhùyuàn ba.', 'Es solo un resfriado; no será para ingresar en el hospital.'], ['你这么聪明，不至于连这个都不懂。', 'Nǐ zhème cōngming, bú zhìyú lián zhège dōu bù dǒng.', 'Con lo listo que eres, no puede ser que no entiendas ni esto.']],
    tip: '',
    qz: [
      { t: 'c', q: '只是迟到几分钟，___被老板批评吧。', o: ['不至于', '不见得', '不得不', '不在乎'], a: 0, es: 'Solo son unos minutos de retraso; no será para que te riña el jefe.' },
      { t: 'c', q: '他做事很认真，___犯这么低级的错误。', o: ['不至于', '不得不', '不由得', '不禁'], a: 0, es: 'Es muy cuidadoso; no cometería un error tan tonto.' },
      { t: 'o', w: ['问题', '没', '那么', '严重，', '不至于', '失败'], es: 'El problema no es tan grave; no llegará a fracasar.' }
    ]
  },
  {
    id: 'g6-07', lv: 6, zh: '以……为……', title: 'Tomar A como B: 以……为', sum: '为主, 为例, 为荣, 为中心…',
    exp: '«Tomar A como B, considerar A como B». Estructura formal muy frecuente: <code>以……为主</code> (principalmente), <code>以……为例</code> (tomando como ejemplo), <code>以……为荣</code> (estar orgulloso de). Aquí 为 se lee <b>wéi</b>.',
    st: ['以 + A + 为 + B', '以……为主 / 为例 / 为荣 / 为中心'],
    ex: [['这家餐厅以川菜为主。', 'Zhè jiā cāntīng yǐ chuāncài wéi zhǔ.', 'Este restaurante es sobre todo de cocina de Sichuan.'], ['以北京为例，人口超过两千万。', 'Yǐ Běijīng wéi lì, rénkǒu chāoguò liǎngqiān wàn.', 'Tomando Pekín como ejemplo, su población supera los veinte millones.'], ['父母以孩子为荣。', 'Fùmǔ yǐ háizi wéi róng.', 'Los padres están orgullosos de sus hijos.']],
    tip: '',
    qz: [
      { t: 'c', q: '我们的课程以口语练习___主。', o: ['为', '是', '作', '成'], a: 0, es: 'Nuestro curso se centra en la práctica oral.' },
      { t: 'c', q: '___他为榜样，我们努力学习。', o: ['以', '把', '被', '对'], a: 0, es: 'Tomándolo como ejemplo, estudiamos con empeño.' },
      { t: 'o', w: ['这次', '会议', '以', '环境保护', '为', '主题'], es: 'El tema de esta reunión es la protección del medio ambiente.' }
    ]
  },
  {
    id: 'g6-08', lv: 6, zh: '为……所……', title: 'Pasiva literaria: 为……所', sum: 'Equivale a 被 en registro escrito.',
    exp: 'Pasiva literaria: <b>为 (wéi) + agente + 所 + verbo</b>. Equivale a 被 en registro escrito y es frecuente en prensa y literatura.',
    st: ['Sujeto + 为 + agente + 所 + verbo'],
    ex: [['这个故事为大家所熟悉。', 'Zhège gùshi wéi dàjiā suǒ shúxī.', 'Esta historia es bien conocida por todos.'], ['他的努力终于为人们所认可。', 'Tā de nǔlì zhōngyú wéi rénmen suǒ rènkě.', 'Su esfuerzo por fin fue reconocido por la gente.'], ['不要为表面现象所迷惑。', 'Búyào wéi biǎomiàn xiànxiàng suǒ míhuò.', 'No te dejes engañar por las apariencias.']],
    tip: '',
    qz: [
      { t: 'c', q: '这位作家的作品为广大读者___喜爱。', o: ['所', '被', '把', '的'], a: 0, es: 'La obra de este escritor es muy apreciada por los lectores.' },
      { t: 'c', q: '他的观点不___大多数人所接受。', o: ['为', '以', '把', '对'], a: 0, es: 'Su punto de vista no es aceptado por la mayoría.' },
      { t: 'o', w: ['这', '种', '方法', '已', '为', '人们', '所', '接受'], es: 'Este método ya ha sido aceptado por la gente.' }
    ]
  },
  {
    id: 'g6-09', lv: 6, zh: '宁可……也不……', title: 'Preferir…: 宁可……也不', sum: 'Elegir el mal menor.',
    exp: '«Prefiero… antes que…». Se elige la opción menos mala (<b>宁可</b> A) para no tener que hacer B (<b>也不</b> B). También existe <code>宁可……也要……</code>: «aunque cueste A, quiero B».',
    st: ['Sujeto + 宁可 + A，也不 + B', 'Sujeto + 宁可 + A，也要 + B'],
    ex: [['我宁可走路，也不坐他的车。', 'Wǒ nìngkě zǒulù, yě bú zuò tā de chē.', 'Prefiero ir andando antes que subir a su coche.'], ['他宁可饿着，也不吃快餐。', 'Tā nìngkě è zhe, yě bù chī kuàicān.', 'Prefiere pasar hambre antes que comer comida rápida.'], ['宁可多花点儿钱，也要买质量好的。', 'Nìngkě duō huā diǎnr qián, yě yào mǎi zhìliàng hǎo de.', 'Prefiero gastar un poco más y comprar algo de buena calidad.']],
    tip: '',
    qz: [
      { t: 'c', q: '我宁可自己做，___求别人。', o: ['也不', '不如', '否则', '何况'], a: 0, es: 'Prefiero hacerlo yo antes que pedírselo a otros.' },
      { t: 'c', q: '她宁可不睡觉，___要把工作做完。', o: ['也', '就', '才', '便'], a: 0, es: 'Prefiere no dormir con tal de terminar el trabajo.' },
      { t: 'o', w: ['我', '宁可', '站', '着，', '也不', '跟', '他', '坐', '在一起'], es: 'Prefiero quedarme de pie antes que sentarme con él.' }
    ]
  },
  {
    id: 'g6-10', lv: 6, zh: '未必', title: 'No necesariamente: 未必', sum: 'Negación suave y matizada.',
    exp: '«No necesariamente, puede que no». Niega de forma <b>suave y matizada</b>; es más formal que 不一定.',
    st: ['Sujeto + 未必 + verbo / adjetivo'],
    ex: [['贵的东西未必好。', 'Guì de dōngxi wèibì hǎo.', 'Lo caro no es necesariamente bueno.'], ['他说的未必是真的。', 'Tā shuō de wèibì shì zhēn de.', 'Lo que dice no tiene por qué ser verdad.'], ['学历高的人未必能力强。', 'Xuélì gāo de rén wèibì nénglì qiáng.', 'Tener muchos títulos no implica necesariamente ser capaz.']],
    tip: '',
    qz: [
      { t: 'c', q: '看起来简单的事，___容易做。', o: ['未必', '必须', '必然', '务必'], a: 0, es: 'Lo que parece sencillo no siempre es fácil de hacer.' },
      { t: 'c', q: '他今天___会来，你别等了。', o: ['未必', '必定', '一定', '肯定'], a: 0, es: 'Puede que hoy no venga; no le esperes.' },
      { t: 'o', w: ['名人', '说', '的', '话', '未必', '都', '对'], es: 'Lo que dicen los famosos no siempre es cierto.' }
    ]
  }
];
