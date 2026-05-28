// ===== MOCK DATA =====
const DATA = {
  brief: {
    date: "Miércoles 28 de mayo, 2025",
    priority: {
      title: "Narrativa sobre gestión económica creciendo en Lima Norte — ventana de respuesta: próximas 4 horas",
      reasoning: "Detectamos 14,200 menciones en las últimas 6 horas vinculando posiciones económicas con desempleo juvenil. La conversación está desplazándose de Twitter a TikTok, donde se acelera entre audiencias 18–25 sin contranarrativa activa. Una pieza explicativa publicada hoy antes de las 18:00 puede cortar la curva ascendente.",
    },
    risks: [
      {
        title: "Resurgimiento de clips antiguos en TikTok",
        platform: "TikTok",
        severity: "CRÍTICO",
        desc: "Clip editado del año 2000 reaparece con remix viral; audiencia 18–25 lo está reinterpretando.",
        reach: "≈ 280,000 vistas",
      },
      {
        title: "Hashtag #SinRespuesta creciendo en Lima Sur",
        platform: "X · Facebook",
        severity: "MODERADO",
        desc: "Vecinos de Villa El Salvador exigen postura sobre seguridad ciudadana tras evento del fin de semana.",
        reach: "≈ 41,000 alcance",
      },
      {
        title: "Columna de opinión hostil en medio regional",
        platform: "Prensa Cusco",
        severity: "BAJO",
        desc: "Editorial cuestiona ausencia en agenda andina; bajo eco en redes hasta ahora.",
        reach: "≈ 8,400 lectores",
      },
    ],
    opportunities: [
      {
        title: "Tendencia: reconstrucción de Chosica tras huaicos",
        type: "TENDENCIA",
        desc: "Ciudadanos compartiendo imágenes de daños; falta de figuras políticas en el terreno.",
        action: "Comunicado + visita programada para jueves",
      },
      {
        title: "Rival López Aliaga expuesto en gestión vial",
        type: "RIVAL EXPUESTO",
        desc: "Comentarios negativos sobre demoras en obras de la Línea 2; sin defensa propia activa.",
        action: "Contraste con propuesta de transporte regional",
      },
      {
        title: "Aniversario Combate de Iquique — 21 de mayo",
        type: "FECHA CÍVICA",
        desc: "Ventana de mensaje patriótico, eco emocional comprobado en el sur.",
        action: "Reel emotivo con conexión a legado histórico",
      },
      {
        title: "Silencio temático: salud rural",
        type: "SILENCIO TEMÁTICO",
        desc: "Ningún rival hablando de postas médicas en sierra norte esta semana.",
        action: "Ocupar el tema con propuesta concreta",
      },
    ],
    actions: [
      { txt: "Publicar reel de contraste sobre economía juvenil — Lima Norte", impact: "ALTO", deadline: "Antes 18:00" },
      { txt: "Coordinar visita relámpago a Chosica con equipo de prensa", impact: "ALTO", deadline: "Jueves 09:00" },
      { txt: "Pre-aprobar respuesta al clip viral del 2000 — no reactivar tema", impact: "MEDIO", deadline: "Hoy 14:00" },
      { txt: "Agendar entrevista en radio Arequipa sobre infraestructura", impact: "MEDIO", deadline: "Viernes" },
      { txt: "Llamada al equipo regional Cusco — alinear postura andina", impact: "BAJO", deadline: "Hoy 16:00" },
      { txt: "Revisar borrador de propuesta salud rural antes de publicar", impact: "ALTO", deadline: "Hoy 20:00" },
    ],
    metrics: [
      { label: "Momentum semanal", value: "67", suffix: "/100", trend: "↑", trendNote: "vs 61 la semana pasada", tone: "good" },
      { label: "Sentimiento positivo", value: "54", suffix: "%", trend: "↑", trendNote: "de menciones favorables · 24h", tone: "good" },
      { label: "Alertas activas", value: "3", suffix: "", trend: "—", trendNote: "señales críticas detectadas", tone: "warn" },
      { label: "Contenido programado", value: "4", suffix: "", trend: "—", trendNote: "piezas esta semana", tone: "neutral" },
      { label: "Rivales en alerta", value: "2", suffix: "", trend: "↑", trendNote: "con actividad inusual", tone: "warn" },
      { label: "Cobertura departamental", value: "18", suffix: "/25", trend: "↑", trendNote: "departamentos monitoreados", tone: "neutral" },
    ],
  },

  signals: [
    {
      id: "s1",
      title: "Resurgimiento de clips del 2000 en TikTok — audiencia 18–25",
      severity: "CRÍTICO",
      platforms: ["TikTok", "Instagram"],
      time: "hace 2 h 14 min",
      velocity: "CRECIENDO RÁPIDO",
      summary: "Un clip editado de una entrevista del año 2000 está siendo remixado con audios virales por cuentas de meme política. La narrativa apunta a 'contradicciones generacionales' y está captando audiencia joven que no conoce el contexto histórico original.",
      origin: "Iniciado en cuenta @politicachicha_pe (TikTok, 220K seguidores) el lunes 12:30. Replicado por 14 cuentas afines en 36 horas.",
      reach: "≈ 280,000 vistas totales · TikTok 71% · Instagram Reels 22% · X 7%",
      audience: "73% entre 18–25 años · concentración Lima Metropolitana (52%) y Trujillo (14%) · sin afiliación partidaria declarada",
      narrative: "\"Decía X en el 2000 y ahora dice lo contrario — todos los políticos son iguales\"",
      risk: "ALTO si supera 500K vistas. Precedente: agosto 2024 un clip similar generó 1.2M vistas en 5 días y bajó 4 puntos de favorabilidad en cohorte juvenil.",
      sources: [
        { label: "tiktok.com/@politicachicha_pe/video/...", url: "#" },
        { label: "tiktok.com/@memes_lima/video/...", url: "#" },
        { label: "instagram.com/reel/Cx9...", url: "#" },
        { label: "x.com/cuentaopinion/status/...", url: "#" },
      ],
      links: ["s4"],
      tactic: "No responder al clip directamente — refuerza el alcance. Publicar pieza nueva con la posición actual contextualizada, formato Reel, tono cercano, en próximas 4 horas.",
    },
    {
      id: "s2",
      title: "Comentarios negativos sobre propuesta de seguridad en Lima Este",
      severity: "MODERADO",
      platforms: ["Facebook", "X"],
      time: "hace 5 h",
      velocity: "ESTABLE",
      summary: "Vecinos de San Juan de Lurigancho y Ate están cuestionando la viabilidad de la propuesta de seguridad ciudadana presentada el lunes. La crítica se centra en presupuesto y articulación con serenazgo distrital.",
      origin: "Iniciado en grupo de Facebook 'Vecinos SJL Unidos' (45,000 miembros). Posteado por moderador con captura del comunicado oficial.",
      reach: "≈ 41,000 alcance · Facebook 88% · X 12%",
      audience: "Mayoría 35–55 años · Lima Este · jefas y jefes de familia · sensibilidad alta al tema seguridad",
      narrative: "\"Suena bien pero ¿de dónde sale la plata? Aquí ya prometieron lo mismo hace 3 años\"",
      risk: "MEDIO. Sin moderación puede contaminar la lectura nacional de la propuesta. Precedente: marzo 2024 una propuesta similar perdió 11 puntos de aprobación tras debate en grupos vecinales sin contranarrativa.",
      sources: [
        { label: "facebook.com/groups/sjlunidos/posts/...", url: "#" },
        { label: "facebook.com/groups/ateprogresista/...", url: "#" },
        { label: "x.com/serenazgosjl/status/...", url: "#" },
      ],
      links: [],
      tactic: "Carrusel explicativo con presupuesto desglosado, lenguaje vecinal, publicar en horario 19:00–21:00 con segmentación geográfica a SJL/Ate.",
    },
    {
      id: "s3",
      title: "Narrativa positiva sobre gestión de infraestructura ganando tracción en Arequipa",
      severity: "OPORTUNIDAD",
      platforms: ["Facebook", "TikTok"],
      time: "hace 8 h",
      velocity: "CRECIENDO RÁPIDO",
      summary: "Usuarios arequipeños están compartiendo orgánicamente comparativos de obras viales con regiones vecinas, posicionando favorablemente la gestión propuesta. Es una ventana espontánea sin inducción de campaña.",
      origin: "Hilo en X de cuenta @arequipa_data (12K seguidores) replicado en grupos de Facebook regionales.",
      reach: "≈ 67,000 alcance · Facebook 54% · TikTok 31% · X 15%",
      audience: "Mixto 25–55 · Arequipa, Camaná, Mollendo · clase media · interés en obras públicas y desarrollo regional",
      narrative: "\"Por fin alguien que entiende que Arequipa necesita conectarse con el sur, no más promesas de Lima\"",
      risk: "BAJO — es favorable. Riesgo de NO actuar: la conversación se enfría sin amplificación en 48–72 horas.",
      sources: [
        { label: "x.com/arequipa_data/status/...", url: "#" },
        { label: "facebook.com/arequipaesnoticia/posts/...", url: "#" },
        { label: "tiktok.com/@sur_peru/video/...", url: "#" },
      ],
      links: [],
      tactic: "Amplificar con contenido propio: reel testimonial desde Arequipa, agradecer la conversación sin apropiársela, anunciar visita técnica.",
    },
    {
      id: "s4",
      title: "Rival López Aliaga atacando posición sobre economía informal",
      severity: "MODERADO",
      platforms: ["X", "Instagram"],
      time: "hace 11 h",
      velocity: "ESTABLE",
      summary: "El rival publicó dos posts consecutivos cuestionando la postura sobre formalización laboral, citando declaraciones descontextualizadas. El engagement es alto pero el alcance está concentrado en su base.",
      origin: "Posts coordinados en X e Instagram a las 21:15 del martes. Apoyo de 6 cuentas afines.",
      reach: "≈ 95,000 impresiones · X 62% · Instagram 38%",
      audience: "Base partidaria del rival · 40–65 años · Lima, La Libertad, Lambayeque",
      narrative: "\"Promete formalizar pero antes dijo que el sector informal era 'un sistema funcional'\"",
      risk: "MEDIO. Si no se aclara en 48h, la cita descontextualizada puede ser repetida por medios.",
      sources: [
        { label: "x.com/rival/status/...", url: "#" },
        { label: "instagram.com/p/Cx8...", url: "#" },
      ],
      links: ["s1"],
      tactic: "Respuesta corta con la cita completa en contexto, formato carrusel, sin nombrar al rival directamente. Reforzar propuesta concreta de formalización progresiva.",
    },
  ],

  // Peru: 24 departments + Callao (Provincia Constitucional). Shapes approximate
  // real geography; viewBox 380 × 580. cx/cy = label centroid.
  peru: [
    { id: "TUM", name: "Tumbes",           s: 58, cx: 76,  cy: 58,  path: "M55,42 L92,40 L96,62 L80,76 L60,72 L48,58 Z" },
    { id: "PIU", name: "Piura",            s: 62, cx: 88,  cy: 105, path: "M48,72 L96,62 L122,82 L128,108 L114,138 L82,142 L52,128 L40,98 Z" },
    { id: "LAM", name: "Lambayeque",       s: 55, cx: 78,  cy: 162, path: "M52,128 L92,140 L96,160 L82,180 L58,172 L46,150 Z" },
    { id: "CAJ", name: "Cajamarca",        s: 47, cx: 122, cy: 158, path: "M114,138 L150,142 L162,168 L150,192 L122,192 L102,170 L96,148 Z" },
    { id: "AMA", name: "Amazonas",         s: 51, cx: 168, cy: 138, path: "M150,98 L188,108 L200,140 L188,170 L162,168 L148,142 L142,118 Z" },
    { id: "LOR", name: "Loreto",           s: 49, cx: 258, cy: 152, path: "M150,98 L218,52 L298,46 L342,84 L358,150 L348,220 L320,252 L278,258 L232,242 L200,212 L188,168 L188,138 Z" },
    { id: "LIB", name: "La Libertad",      s: 53, cx: 108, cy: 215, path: "M82,180 L96,180 L122,192 L150,192 L158,218 L142,242 L112,250 L82,232 L68,208 Z" },
    { id: "SMA", name: "San Martín",       s: 56, cx: 195, cy: 205, path: "M162,168 L200,170 L228,200 L222,232 L200,250 L172,238 L158,218 L150,192 Z" },
    { id: "ANC", name: "Áncash",           s: 50, cx: 115, cy: 278, path: "M68,208 L82,232 L112,250 L142,242 L156,265 L148,295 L120,310 L88,300 L66,275 Z" },
    { id: "HCO", name: "Huánuco",          s: 44, cx: 182, cy: 272, path: "M156,242 L200,250 L222,272 L218,300 L195,315 L168,308 L150,288 L150,260 Z" },
    { id: "UCA", name: "Ucayali",          s: 41, cx: 282, cy: 298, path: "M222,232 L278,258 L320,252 L338,278 L342,328 L320,360 L282,372 L240,358 L218,332 L210,300 L218,272 Z" },
    { id: "PAS", name: "Pasco",            s: 46, cx: 188, cy: 320, path: "M168,308 L195,315 L210,328 L205,348 L182,352 L162,338 L160,322 Z" },
    { id: "JUN", name: "Junín",            s: 48, cx: 188, cy: 365, path: "M148,338 L162,338 L182,352 L210,348 L228,372 L222,398 L195,412 L168,408 L148,388 L138,362 Z" },
    { id: "LIM", name: "Lima",             s: 58, cx: 112, cy: 332, path: "M88,300 L120,310 L148,295 L160,322 L148,338 L138,362 L130,388 L108,400 L82,388 L66,358 L62,322 Z" },
    { id: "CAL", name: "Callao",           s: 55, cx: 70,  cy: 360, path: "M70,352 L82,348 L86,362 L74,368 Z" },
    { id: "ICA", name: "Ica",              s: 52, cx: 128, cy: 432, path: "M108,400 L130,388 L150,408 L168,425 L162,455 L138,470 L112,460 L88,438 L88,418 Z" },
    { id: "HUV", name: "Huancavelica",     s: 45, cx: 168, cy: 408, path: "M150,408 L168,408 L195,412 L198,435 L182,450 L162,455 L148,438 L142,420 Z" },
    { id: "AYA", name: "Ayacucho",         s: 43, cx: 215, cy: 425, path: "M195,412 L222,398 L242,418 L248,445 L232,468 L210,468 L198,445 L182,450 Z" },
    { id: "APU", name: "Apurímac",         s: 49, cx: 250, cy: 450, path: "M242,418 L268,418 L285,438 L282,460 L262,478 L240,470 L232,448 Z" },
    { id: "CUS", name: "Cusco",            s: 57, cx: 280, cy: 388, path: "M228,372 L282,372 L312,375 L325,402 L320,432 L298,448 L282,460 L268,418 L242,418 L222,398 Z" },
    { id: "MDD", name: "Madre de Dios",    s: 38, cx: 322, cy: 332, path: "M312,288 L348,295 L362,332 L358,372 L332,388 L312,375 L298,358 L304,322 Z" },
    { id: "PUN", name: "Puno",             s: 39, cx: 318, cy: 462, path: "M285,438 L320,432 L348,438 L362,470 L355,500 L325,518 L295,510 L278,488 Z" },
    { id: "ARE", name: "Arequipa",         s: 61, cx: 210, cy: 480, path: "M162,455 L198,445 L232,468 L262,478 L282,495 L268,518 L228,520 L192,510 L158,490 L138,470 Z" },
    { id: "MOQ", name: "Moquegua",         s: 51, cx: 272, cy: 522, path: "M268,518 L295,510 L308,528 L298,548 L268,540 L252,528 Z" },
    { id: "TAC", name: "Tacna",            s: 50, cx: 290, cy: 552, path: "M268,540 L298,548 L312,558 L298,568 L272,560 Z" },
  ],

  peruDetail: {
    LIM: {
      score: 58, trend: "+3",
      concerns: ["Seguridad ciudadana en Lima Norte y Este", "Transporte público — tiempos y Línea 2", "Empleo juvenil y formalización"],
      narrative: "La gestión de seguridad domina el debate diario; tono crítico pero abierto a propuestas concretas.",
      activeSignals: ["s2"],
      rivals: "López Aliaga muy activo · Williams moderado en Lima Norte",
      history: [52, 54, 55, 58],
      content: "Carruseles explicativos sobre presupuesto vecinal. Reels cortos con propuesta concreta. Evitar generalidades.",
      events: ["Aniversario Lima — 18 enero", "Día del Vecino — 14 jun"],
    },
    ARE: {
      score: 61, trend: "+5",
      concerns: ["Corredor vial sur", "Agua potable en cono norte arequipeño", "Inversión minera responsable"],
      narrative: "Conversación favorable sobre infraestructura. Identidad regional fuerte; rechazo a discursos centralistas.",
      activeSignals: ["s3"],
      rivals: "Williams ausente · López Aliaga publica desde Lima sin tracción local",
      history: [54, 56, 59, 61],
      content: "Testimoniales con voces arequipeñas. Mencionar el corredor sur. Tono directo, sin paternalismo.",
      events: ["Aniversario Arequipa — 15 ago", "Combate de Angamos — 8 oct"],
    },
    CAL: {
      score: 55, trend: "+2",
      concerns: ["Seguridad en zonas portuarias", "Aeropuerto Jorge Chávez — obras", "Empleo logístico-portuario"],
      narrative: "Identidad chalaca fuerte; sensibilidad al ser tratados como parte de Lima. Reclamo histórico de autonomía operativa.",
      activeSignals: [],
      rivals: "Williams con dos visitas al puerto este mes · López Aliaga ausente",
      history: [51, 52, 54, 55],
      content: "Reconocer la identidad chalaca antes de la propuesta. Hablar del puerto, no del aeropuerto solamente.",
      events: ["Aniversario Callao — 20 ago", "Día del Marino — 8 oct"],
    },
    CUS: {
      score: 57, trend: "+4",
      concerns: ["Turismo post-pandemia", "Conflictos socioambientales con minería", "Vías de acceso a comunidades altoandinas"],
      narrative: "Conversación con peso histórico. Sensibilidad alta al respeto cultural y al tema Machu Picchu.",
      activeSignals: [],
      rivals: "López Aliaga publicó columna percibida como centralista",
      history: [50, 53, 55, 57],
      content: "Tono respetuoso, mencionar comunidades por nombre, evitar tecnicismos de Lima.",
      events: ["Inti Raymi — 24 jun", "Aniversario Cusco — 23 mar"],
    },
    LOR: {
      score: 49, trend: "—",
      concerns: ["Acceso fluvial y aéreo", "Salud en comunidades amazónicas", "Deforestación y minería ilegal"],
      narrative: "Sensación de abandono histórico. Reclamo recurrente: 'Lima nos mira solo cuando hay petróleo'.",
      activeSignals: [],
      rivals: "Sin actividad significativa de rivales",
      history: [48, 49, 49, 49],
      content: "Compromiso con visita en terreno, vuelo a Iquitos. Hablar de comunidades nativas con respeto.",
      events: ["Aniversario Iquitos — 5 ene", "Día de la Amazonía — 5 sep"],
    },
    PUN: {
      score: 39, trend: "-2",
      concerns: ["Conflictos sociales con minería", "Frío y heladas en zona altoandina", "Comercio fronterizo con Bolivia"],
      narrative: "Memoria reciente de represión 2022-2023. Tensión alta ante cualquier discurso de orden público.",
      activeSignals: [],
      rivals: "López Aliaga muy criticado por declaraciones del año pasado",
      history: [44, 42, 41, 39],
      content: "Reconocer dolor histórico antes de cualquier propuesta. Sin tono de campaña. Sin militares en imagen.",
      events: ["Candelaria — 2 feb", "Aniversario Puno — 4 nov"],
    },
    TUM: {
      score: 58, trend: "+1",
      concerns: ["Contrabando frontera Ecuador", "Pesca artesanal", "Salud — dengue"],
      narrative: "Conversación bajo el radar nacional. Identidad fronteriza y costera, alejada del centralismo limeño.",
      activeSignals: [],
      rivals: "Sin actividad rival significativa",
      history: [56, 57, 57, 58],
      content: "Hablar de la frontera con concreción. Mencionar pesca artesanal. Tono cercano, sin discurso nacional.",
      events: ["Aniversario Tumbes — 25 nov", "Combate de Zarumilla — 24 ene"],
    },
  },
  // generic detail for any other dep
  peruDetailDefault: {
    score: 0, trend: "—",
    concerns: ["Empleo y oportunidades", "Acceso a servicios básicos", "Inseguridad ciudadana"],
    narrative: "Sin narrativa dominante esta semana. Conversación dispersa entre temas locales.",
    activeSignals: [],
    rivals: "Actividad rival baja esta semana",
    history: [48, 49, 50, 50],
    content: "Contenido territorial con mención específica de localidades. Evitar lenguaje urbano-limeño.",
    events: ["Por confirmar"],
  },

  regionNarratives: {
    NORTE: {
      theme: "Reactivación productiva agroindustrial y conexión vial con la costa",
      angle: "Trabajo concreto, sin promesas grandilocuentes. Mencionar productos locales por nombre.",
      tone: "Directo, terrenal, pragmático",
      avoid: "Tecnicismos, comparaciones con Lima, lenguaje moralizante",
    },
    CENTRO: {
      theme: "Seguridad, transporte y servicios urbanos saturados",
      angle: "Soluciones medibles con plazos. Contraste con incumplimientos de gestiones pasadas.",
      tone: "Empático con tono de gestión, no de campaña",
      avoid: "Promesas vagas, datos sin fuente, ataques personales",
    },
    SUR: {
      theme: "Identidad regional, agua, minería responsable y conectividad",
      angle: "Reconocer historia regional, hablar de obras visibles, mencionar autonomía",
      tone: "Respetuoso, formal pero cercano, con anclaje histórico",
      avoid: "Centralismo, paternalismo, ignorar conflictos socioambientales",
    },
  },

  // Section 5 — Calendar & content
  calendar: [
    { day: "LUN", date: "26", posts: [
      { plat: "IG", fmt: "Reel", topic: "Seguridad SJL", status: "Publicado", time: "19:00", reach: 24800, eng: "5.2%", caption: "Estuvimos en San Juan de Lurigancho escuchando a vecinos sobre seguridad. Lo que sigue: una propuesta concreta con presupuesto.", visual: "Toma cenital de reunión vecinal; B-roll de calles al atardecer", hashtags: ["#SJL", "#SeguridadCiudadana", "#Propuesta"], sentiment: "positive" },
    ]},
    { day: "MAR", date: "27", posts: [
      { plat: "FB", fmt: "Carrusel", topic: "Salud rural", status: "Publicado", time: "11:30", reach: 18200, eng: "3.8%", caption: "Las postas médicas en la sierra norte llevan años sin abastecimiento regular. Aquí cinco compromisos concretos.", visual: "5 imágenes tipo infografía editorial; paleta crema-navy", hashtags: ["#SaludRural", "#SierraDelNorte"], sentiment: "mixed" },
      { plat: "IG", fmt: "Historia", topic: "BTS Cusco", status: "Publicado", time: "20:00", reach: 9400, eng: "—", caption: "Detrás de cámaras de la visita a Cusco — equipo en territorio.", visual: "Stack vertical de fotos con audio ambiental", hashtags: [], sentiment: "positive" },
    ]},
    { day: "MIÉ", date: "28", posts: [
      { plat: "IG", fmt: "Reel", topic: "Economía juvenil", status: "Programado", time: "18:00", caption: "Hoy más de 1.4 millones de jóvenes peruanos no estudian ni trabajan. Tres medidas concretas que se pueden implementar en los primeros 100 días.", visual: "Reel hablado a cámara, captions grandes, B-roll de jóvenes en talleres", hashtags: ["#JuventudPeruana", "#Empleo", "#Propuesta"] },
      { plat: "FB", fmt: "Post", topic: "Chosica", status: "Borrador", time: "—", caption: "Mañana estaremos en Chosica con el equipo. La reconstrucción no espera.", visual: "Foto del equipo en preparación", hashtags: ["#Chosica"] },
    ]},
    { day: "JUE", date: "29", posts: [
      { plat: "IG", fmt: "Reel", topic: "Visita Chosica", status: "Programado", time: "13:00", caption: "Hoy desde Chosica — recorrido en zonas afectadas por los huaicos.", visual: "Reel en vivo desde terreno", hashtags: ["#Chosica", "#Reconstrucción"] },
    ]},
    { day: "VIE", date: "30", posts: [
      { plat: "FB", fmt: "Post", topic: "Entrevista radio", status: "Programado", time: "08:00", caption: "Esta mañana en Radio Arequipa hablando sobre el corredor vial sur.", visual: "Foto de entrevista con cita destacada", hashtags: ["#Arequipa"] },
    ]},
    { day: "SÁB", date: "31", posts: [] },
    { day: "DOM", date: "1", posts: [
      { plat: "IG", fmt: "Carrusel", topic: "Semana en imágenes", status: "Borrador", time: "—", caption: "Una semana completa, contada en seis imágenes.", visual: "Resumen visual de la semana, paleta uniforme", hashtags: [] },
    ]},
  ],

  bank: [
    { topic: "Seguridad SJL", plat: "IG", fmt: "Reel", date: "26 may", reach: 24800, eng: "5.2%", status: "Publicado", sentiment: "positive", caption: "Escuchando a vecinos de SJL sobre seguridad — propuesta concreta en camino." },
    { topic: "Salud rural", plat: "FB", fmt: "Carrusel", date: "27 may", reach: 18200, eng: "3.8%", status: "Publicado", sentiment: "mixed", caption: "Cinco compromisos para la sierra norte." },
    { topic: "Reconstrucción Ica", plat: "IG", fmt: "Reel", date: "22 may", reach: 41300, eng: "6.7%", status: "Publicado", sentiment: "positive", caption: "Lo aprendido en Ica: presencia primero, palabras después." },
    { topic: "Corredor sur", plat: "FB", fmt: "Post", date: "19 may", reach: 12100, eng: "2.9%", status: "Publicado", sentiment: "mixed", caption: "Arequipa, Moquegua y Tacna conectadas: una sola obra, tres regiones." },
    { topic: "Día de la Madre", plat: "IG", fmt: "Historia", date: "12 may", reach: 8800, eng: "—", status: "Publicado", sentiment: "positive", caption: "A todas las madres que sostienen al país." },
    { topic: "Borrador economía", plat: "IG", fmt: "Reel", date: "—", reach: 0, eng: "—", status: "Borrador", sentiment: "—", caption: "Tres medidas concretas para empleo juvenil." },
  ],

  // Memoria
  memoria: {
    positions: [
      { topic: "Seguridad", stance: "Articulación entre serenazgo distrital y policía nacional con presupuesto descentralizado y comando único territorial.", emphasis: ["Mando único", "Presupuesto vecinal", "Resultados medibles a 100 días"], avoid: ["'Mano dura' sin matices", "Comparaciones con dictaduras", "Promesas de erradicación total"] },
      { topic: "Economía", stance: "Formalización progresiva con incentivos, reducción de trámites para micro-empresas y reactivación productiva regional.", emphasis: ["Formalización con ventajas, no castigo", "Micro y pequeña empresa", "Empleo digno"], avoid: ["'Mercado libre' como dogma", "Atacar al sector informal", "Tecnicismos económicos"] },
      { topic: "Salud", stance: "Reforma del primer nivel de atención, postas médicas con abastecimiento garantizado y telemedicina rural.", emphasis: ["Atención primaria", "Postas rurales", "Profesionales en zonas alejadas"], avoid: ["Privatización", "Atacar al MINSA", "Promesas sin presupuesto"] },
      { topic: "Educación", stance: "Calidad docente, infraestructura básica garantizada y educación técnica vinculada al tejido productivo regional.", emphasis: ["Docentes bien pagados", "Conectividad escolar", "Educación técnica productiva"], avoid: ["Currículo como bandera política", "Ataques al magisterio", "Privatización general"] },
      { topic: "Infraestructura", stance: "Corredores viales regionales, agua y saneamiento como prioridad y obras visibles con cronogramas públicos.", emphasis: ["Corredor sur", "Agua y saneamiento", "Cronogramas transparentes"], avoid: ["Megaobras sin viabilidad", "Promesas con plazos imposibles", "Centralismo limeño"] },
    ],
    plan: [
      { sector: "Seguridad", proposals: ["Mando único distrital", "Cámaras y serenazgo articulado", "Plan barrio seguro 100 días"] },
      { sector: "Economía", proposals: ["Formalización progresiva con incentivos", "Compras estatales a pyme regional", "Reactivación productiva sur"] },
      { sector: "Salud", proposals: ["Postas médicas con stock garantizado", "Telemedicina rural", "Reforma primer nivel"] },
      { sector: "Educación", proposals: ["Conectividad escolar 100%", "Carrera magisterial revisada", "Educación técnica productiva"] },
      { sector: "Infraestructura", proposals: ["Corredor vial sur Tacna-Arequipa", "Agua segura para sierra norte", "Reconstrucción Chosica 18 meses"] },
    ],
    avoid: [
      { term: "'Pueblo'", why: "Usado en exceso suena populista; preferir 'ciudadanas y ciudadanos' o nombrar la región específica." },
      { term: "'Mano dura'", why: "Polariza sin sumar; reemplazar por 'autoridad con resultados'." },
      { term: "'Casta política'", why: "Resta autoridad propia; no se entra en ese marco." },
      { term: "'Modelo económico'", why: "Abstracto; hablar de personas, empleo y oportunidades concretas." },
      { term: "'Tema técnico'", why: "Suena evasivo; reemplazar por explicación corta y concreta." },
    ],
    crises: [
      { date: "Ago 2024", title: "Clip descontextualizado sobre informalidad", handled: "Aclaración con cita completa, sin nombrar al rival, en 24 horas.", worked: "Reformular sin reactivar el clip original.", didnt: "Responder en tono defensivo aumentó alcance del original." },
      { date: "Mar 2024", title: "Ausencia tras inundaciones en Ica", handled: "Visita presencial al cuarto día con equipo técnico.", worked: "La visita en terreno con compromisos concretos.", didnt: "El comunicado inicial sin presencia se leyó como tibieza." },
      { date: "Nov 2023", title: "Declaración sobre fuerzas armadas malinterpretada", handled: "Reunión institucional pública con minuta, sin redes.", worked: "Resolver en el canal institucional, no en redes.", didnt: "El primer hilo en X reactivó la crítica." },
    ],
    clips: [
      { title: "Entrevista año 2000 sobre formalización", context: "Cita descontextualizada por edición; respuesta original fue matizada.", response: "No responder al clip; publicar pieza nueva con posición actual contextualizada." },
      { title: "Declaración 2018 sobre transporte", context: "Frase usada fuera de contexto en debate municipal.", response: "Citar el párrafo completo en carrusel; tono neutro." },
    ],
    workedNarratives: [
      { msg: "'Primero el agua, después la promesa' — campaña sierra norte 2022", region: "Cajamarca, La Libertad sierra", audience: "35–65 años rural" },
      { msg: "'Arequipa decide su corredor' — abril 2025", region: "Arequipa, Moquegua", audience: "Mixto regional" },
      { msg: "'Cuatro paradas, una sola Lima' — transporte Lima Este", region: "Lima Este", audience: "25–55 urbano popular" },
    ],
    playbook: [
      { step: "Detectar y clasificar la señal en menos de 60 min", done: true },
      { step: "Alinear vocería única — un solo mensaje", done: true },
      { step: "Publicar pieza contextual sin reactivar el original", done: false },
      { step: "Activar respuesta regional segmentada si aplica", done: false },
      { step: "Reunión post-mortem en 48 horas", done: false },
    ],
    // Legacy / father (Alberto Kenya Fujimori Inomoto, 1938-2024)
    legacy: {
      identity: {
        name: "Alberto Kenya Fujimori Inomoto",
        epithet: "El Ingeniero · Presidente del Perú 1990-2000",
        years: "Lima, 1938 — Lima, 2024",
        roles: [
          "Ingeniero agrónomo · Rector de la Universidad Nacional Agraria La Molina (1984-1989)",
          "Conductor del programa Concertando (1989) · Fundador de Cambio 90",
          "Presidente Constitucional del Perú (28 jul 1990 — 17 nov 2000)",
          "Referente histórico de Fuerza Popular",
        ],
        identityLine: "El legado fujimorista combina pragmatismo técnico, presencia territorial y una narrativa de orden y desarrollo. Esta sección lo trata como manual operativo y como riesgo a administrar: cada decisión histórica viene con su lección y su trampa.",
      },
      timeline: [
        { year: "1938", title: "Nacimiento en Lima",                            desc: "Hijo de inmigrantes japoneses. Infancia popular en el barrio de La Victoria." },
        { year: "1956", title: "Ingreso a La Molina",                           desc: "Estudia Ingeniería Agronómica. Posgrado en Estados Unidos y Francia." },
        { year: "1984", title: "Rector de la Universidad Nacional Agraria",    desc: "Conducción universitaria durante años de crisis. Construye perfil técnico fuera de la política." },
        { year: "1989", title: "Conduce «Concertando» en televisión",          desc: "Programa que lo proyecta a la opinión pública nacional. Funda Cambio 90." },
        { year: "1990", title: "Presidente del Perú — segunda vuelta",         desc: "Triunfo histórico contra Mario Vargas Llosa. Slogan: «Honradez, Tecnología y Trabajo»." },
        { year: "1990", title: "Programa de estabilización económica",          desc: "Fin de la hiperinflación que llegó a 7,650% anual. Reinserción al sistema financiero internacional." },
        { year: "1992", title: "Captura de Abimael Guzmán",                    desc: "Operación del GEIN del 12 de septiembre. Punto de inflexión en la pacificación nacional." },
        { year: "1992", title: "Disolución del Congreso · «autogolpe»",         desc: "Quiebre democrático que abre proceso constituyente. Hito polarizante hasta hoy." },
        { year: "1993", title: "Nueva Constitución",                            desc: "Marco normativo que rige al Perú hasta la actualidad. Aprobada por referéndum." },
        { year: "1995", title: "Reelección con amplia mayoría",                desc: "Conflicto del Cenepa resuelto en su gobierno. Inversión en electrificación rural a gran escala." },
        { year: "1997", title: "Operación Chavín de Huántar",                  desc: "Rescate de 72 rehenes en la residencia del embajador de Japón. Operación militar de referencia." },
        { year: "2000", title: "Renuncia desde Japón",                          desc: "Crisis del régimen tras los «vladivideos». Vacancia por incapacidad moral declarada por el Congreso." },
        { year: "2007", title: "Extradición y proceso judicial",                desc: "Juicio histórico. Condenas por casos Barrios Altos, La Cantuta y otros." },
        { year: "2023", title: "Liberación tras indulto humanitario",          desc: "Sale de prisión por decisión del Tribunal Constitucional. Retorno al espacio público familiar." },
        { year: "2024", title: "Fallecimiento — funeral en Lima",              desc: "Cortejo masivo en Lima. Polarización pública persiste tras su muerte." },
      ],
      works: [
        { sector: "Economía",        title: "Estabilización macroeconómica",    where: "Nivel nacional",     year: "1990-91", who: "Fin de hiperinflación 7,650%",        angle: "Decisión técnica impopular sostenida; resultado medible en 18 meses",                       regions: ["LIM","CAL","ARE","LIB","PIU","LAM","CUS","JUN"] },
        { sector: "Seguridad",       title: "Pacificación · derrota de Sendero", where: "Sierra centro/sur, selva", year: "1990-95", who: "Captura de cúpula de SL y MRTA", angle: "Operaciones de inteligencia con permanencia territorial, no comunicados",                  regions: ["AYA","APU","HUV","JUN","HCO","SMA","UCA","PAS"] },
        { sector: "Infraestructura", title: "Electrificación rural masiva",     where: "Sierra y selva",      year: "1993-99", who: "≈ 6,000 localidades conectadas",      angle: "Obras pequeñas distribuidas — cobertura territorial antes que monumentalidad",            regions: ["CAJ","AMA","SMA","ANC","HUV","AYA","APU","PUN","CUS","JUN","HCO"] },
        { sector: "Educación",       title: "INFES — escuelas rurales",         where: "21 departamentos",   year: "1993-2000", who: "≈ 3,800 colegios construidos",     angle: "Inauguración no como evento de campaña sino como entrega trimestral sostenida",            regions: ["CAJ","AMA","LOR","SMA","HUV","AYA","APU","PUN","CUS","ARE","ANC","HCO","JUN","UCA","PAS","TAC","MOQ","LAM","LIB","ICA","PIU"] },
        { sector: "Social",          title: "FONCODES — núcleos ejecutores",    where: "Comunidades pobres", year: "1991-2000", who: "Decenas de miles de proyectos",     angle: "Asignación directa a comités locales; vínculo Estado-comunidad sin intermediarios",        regions: ["CAJ","AYA","APU","HUV","PUN","HCO","AMA","SMA","UCA","LOR"] },
        { sector: "Salud",           title: "Inmunizaciones masivas y postas",  where: "Sierra y selva",     year: "1992-99", who: "Cobertura récord en menores de 5",   angle: "Jornadas nacionales con presencia presidencial directa en operativos",                     regions: ["LOR","UCA","AMA","SMA","HCO","AYA","APU","PUN","CUS"] },
        { sector: "Seguridad",       title: "Operación Chavín de Huántar",     where: "Lima",               year: "1997",    who: "72 rehenes rescatados",              angle: "Operación militar planificada en secreto durante 126 días; ejecución impecable",            regions: ["LIM"] },
      ],
      doctrina: [
        { n: "01", title: "Decisión técnica sostenida sobre presión política", desc: "El programa de estabilización de 1990 fue brutal e impopular. Sostenerlo 18 meses fue lo que lo volvió histórico. La lección: cuando la decisión técnica es correcta, la resistencia política es ruido que pasa.",                       weight: "fundacional" },
        { n: "02", title: "Inteligencia paciente, no comunicado ruidoso",       desc: "La captura de Abimael Guzmán fue resultado de meses de inteligencia silenciosa, no de operativos de fuerza visibles. La presencia operativa supera al gesto público.",                                                                weight: "fundacional" },
        { n: "03", title: "Obra distribuida supera obra monumental",            desc: "Mil escuelas pequeñas valen más que un proyecto único. La electrificación rural y los colegios del INFES llegaron a 21 departamentos. La cobertura territorial construye memoria popular durable.",                                  weight: "operativa" },
        { n: "04", title: "Presencia presidencial en territorio",               desc: "Inauguraciones reales en zonas remotas — Hashimoto en Pichari, Tahuamanu, Acomayo. La señal de que el presidente llega físicamente vale más que mil afiches.",                                                                            weight: "operativa" },
        { n: "05", title: "Vocabulario directo, técnico, sin retórica",         desc: "«Honradez, Tecnología y Trabajo» — tres palabras, cero adornos. Hablar como ingeniero y no como político fue parte central de la identidad comunicativa.",                                                                              weight: "estilística" },
        { n: "06", title: "Conexión con comités locales, sin intermediarios",    desc: "FONCODES asignaba recursos directamente a núcleos ejecutores comunitarios, no a gobiernos regionales. La lógica: vincular Estado y comunidad esquivando las capas que diluyen.",                                                       weight: "doctrinal" },
        { n: "07", title: "Resultados medibles antes que promesas",              desc: "Tasa de inflación, número de escuelas, kilómetros electrificados. Cada acción se medía. La narrativa se construía sobre la cifra, no sobre el discurso.",                                                                            weight: "doctrinal" },
      ],
      style: "Habla directa, técnica, sin adjetivos. Tono pausado y firme. Modismos populares deliberados en territorio. Ropa funcional — chompa, casco, polo de campaña antes que terno. Presencia física en obra, no detrás de podio.",
      styleDetail: [
        { aspect: "Ritmo de habla",        desc: "Frases cortas, declarativas. Pausas largas. Cero subordinadas. La idea entra antes que el adorno." },
        { aspect: "Lenguaje y léxico",     desc: "Vocabulario técnico mezclado con modismos populares según audiencia. Evitar palabras de Lima académica." },
        { aspect: "Vestimenta",            desc: "Chompa, casco amarillo de obra, polo de campaña. El terno es excepción — solo Lima oficial. Nunca uniforme militar fuera de operativos." },
        { aspect: "Cuerpo en territorio",  desc: "Caminata, contacto físico breve, apretón de mano firme. Subir a tractor, helicóptero o trocha. Imagen de trabajo, no de visita." },
        { aspect: "Apertura de discurso",  desc: "Empieza por nombrar la obra concreta o la cifra. Nunca empieza agradeciendo autoridades. «Hemos terminado 1,200 metros…»" },
        { aspect: "Cierre",                desc: "Compromiso numérico con plazo. Nunca termina sin dejar un número en la mesa." },
      ],
      quotes: [
        { text: "Honradez, tecnología y trabajo.",                                                                               where: "Lema de campaña · 1990" },
        { text: "Hay decisiones que no son populares pero son necesarias.",                                                       where: "Estilo característico · paráfrasis de archivo" },
        { text: "El que tenga que rendir cuentas, las rendirá.",                                                                  where: "Estilo característico · paráfrasis de archivo" },
        { text: "El terrorismo no se derrota con discursos. Se derrota con inteligencia y constancia.",                          where: "Estilo característico · paráfrasis de archivo" },
        { text: "Yo no inauguro promesas. Inauguro obras terminadas.",                                                            where: "Estilo característico · paráfrasis de archivo" },
        { text: "Donde no llega el Estado, no hay desarrollo posible.",                                                           where: "Estilo característico · paráfrasis de archivo" },
      ],
      moments: [
        { title: "Discurso del «shock» — 8 ago 1990",          desc: "Anuncio del programa de estabilización en cadena nacional. Decisión sostenida pese al costo político inmediato.",     impact: "alto" },
        { title: "Captura de Abimael Guzmán — 12 sep 1992",    desc: "Operación del GEIN sin presencia presidencial ese día. La narrativa se construyó después, con sobriedad técnica.",     impact: "alto" },
        { title: "Rescate Chavín de Huántar — 22 abr 1997",    desc: "Operación militar tras 126 días de planificación silenciosa. Cero filtraciones. Imagen del presidente saliendo entre los rescatados.", impact: "alto" },
        { title: "Inauguraciones rurales en helicóptero",        desc: "Pichari, Tahuamanu, comunidades VRAEM, sierra de Apurímac. Llegada física a zonas donde nunca había llegado un presidente.",     impact: "alto" },
        { title: "Discurso en La Molina como rector",            desc: "Pre-1989: construyó perfil técnico hablando de productividad agraria. Esa identidad — el ingeniero — fue la base del salto político.", impact: "medio" },
        { title: "Funeral popular — 2024",                        desc: "Cortejo masivo en Lima pese a polarización persistente. Mostró capital simbólico vivo dos décadas después del fin de su mandato.", impact: "alto" },
      ],
      modern: [
        { historical: "Programa de estabilización 1990",            today: "Compromiso público con una decisión técnica impopular sostenida 18 meses, comunicada con cifras semanales.",                  similarity: 78 },
        { historical: "Captura de Guzmán · inteligencia 1992",      today: "Reactivar y dotar a unidades de inteligencia con bajo perfil mediático; resultados antes que conferencias de prensa.",        similarity: 82 },
        { historical: "Electrificación rural 1993-99",              today: "Plan de mil obras pequeñas distribuidas en los 24 departamentos antes que tres megaobras concentradas en Lima.",              similarity: 89 },
        { historical: "INFES — colegios rurales",                   today: "Programa de entrega trimestral sostenida de aulas, laboratorios y equipamiento; cero inauguraciones de campaña.",             similarity: 84 },
        { historical: "Presencia presidencial en territorio",        today: "Agenda mensual fija con tres pernoctes fuera de Lima, incluyendo VRAEM, Cajamarca y sierra sur.",                              similarity: 93 },
        { historical: "FONCODES — núcleos ejecutores",              today: "Mesas vecinales con presupuesto directo asignado vía aplicación municipal; bypass operativo a intermediarios políticos.",       similarity: 71 },
        { historical: "Chavín de Huántar · planificación silenciosa", today: "Manejo de crisis de seguridad con cero filtraciones; comunicación solo después del resultado.",                              similarity: 80 },
      ],
      insights: [
        { obs: "El capital simbólico del legado sigue vivo en 2026 — el funeral lo demostró. Pero polariza tanto como convoca.",                            action: "Usar el legado en territorio favorable (Cajamarca, sierra sur, selva); evitarlo en Lima moderna y audiencia universitaria joven." },
        { obs: "La derrota de Sendero es el activo histórico menos contestado del legado, incluso entre adversarios.",                                       action: "Anclar seguridad pública contemporánea (extorsión, sicariato) en esa línea de continuidad, sin invocar métodos cuestionados." },
        { obs: "La electrificación rural y los colegios del INFES son recordados en territorio como nadie más los entregó.",                                action: "Usar este eje en cualquier visita a comunidad rural — hay memoria viva concreta, no relato." },
        { obs: "Los jóvenes de 18-25 no tienen memoria del shock económico ni de la pacificación. La discusión les llega como historia, no como vivencia.", action: "Traducir cada referencia histórica a un equivalente actual concreto; nunca asumir contexto compartido." },
        { obs: "El sentimentalismo barato (música emotiva, velas) banaliza el legado y abre flanco a la burla en redes.",                                  action: "Registro sobrio siempre. Nunca recurso melodramático. La autoridad viene de la cifra y la obra, no de la lágrima." },
        { obs: "Cuando los adversarios atacan el legado, responder con cifra y con territorio, no con defensa emocional.",                                  action: "Tener listas tres cifras irrefutables y dos lugares específicos para cada ataque previsible — guion de respuesta breve." },
      ],
      risks: [
        { title: "Casos de derechos humanos",                desc: "Barrios Altos, La Cantuta y otros casos siguen siendo herida abierta. Cualquier mención del legado activa esta crítica. Tener posición clara, no esquiva.",                                                       severity: "alto" },
        { title: "Esterilizaciones forzadas (1996-2000)",    desc: "Polariza fuertemente a audiencia femenina y rural. Frente a una pregunta, no minimizar: reconocer, distinguir y precisar la posición propia con sobriedad.",                                                  severity: "alto" },
        { title: "Quiebre democrático del 5 de abril 1992",   desc: "Lectura crítica transversal — academia, prensa internacional, audiencia joven urbana. Argumento de eficacia no compensa lectura institucional.",                                                              severity: "alto" },
        { title: "Episodio Vladimiro Montesinos · vladivideos", desc: "Memoria de corrupción del régimen final. Nunca defender ese tramo. Marcar separación clara entre los logros de gestión y el cierre del segundo mandato.",                                                  severity: "alto" },
        { title: "Sobreuso de la figura paterna",             desc: "Toda mención de «mi padre» en Lima ante audiencia urbana joven se lee como falta de identidad propia. Usar el legado como manual, no como argumento de autoridad.",                                          severity: "alto" },
        { title: "Anclaje generacional perdido",              desc: "Personas menores de 30 no tienen memoria viva del fin de la hiperinflación ni de la pacificación. Hay que traducir cada referencia, nunca asumir contexto compartido.",                                       severity: "medio" },
        { title: "Apropiación adversaria de errores",         desc: "Adversarios usarán los pasajes oscuros del régimen. Tener listo el reconocimiento sobrio: «también hubo errores graves, y de eso también se aprende».",                                                       severity: "medio" },
      ],
      witnesses: [
        { name: "Carlos Boloña Behr",      role: "Ex-ministro de Economía (1991-92, 1998-2000)", note: "Voz técnica del programa de estabilización. Sensible — articular antes de cualquier mención pública." },
        { name: "Comandante (r) GEIN",     role: "Oficial del equipo de captura de A. Guzmán",     note: "Testimonio operativo sobre inteligencia. Requiere autorización institucional antes de uso público." },
        { name: "Beneficiario INFES Acomayo", role: "Director de escuela rural Cusco",            note: "Testimonio popular sobre obra concreta. Cero sensibilidad política — ideal para video corto." },
        { name: "Dirigenta cooperativa Pichari", role: "Comunidad VRAEM",                          note: "Recibió electrificación rural 1998. Voz femenina y territorial. Alta credibilidad." },
        { name: "Periodista regional Cajamarca", role: "Cubrió tres campañas (1990, 1995, 2000)",  note: "Archivo fotográfico y audio sin publicar. Posición crítica balanceada." },
        { name: "Profesor universitario UNALM", role: "Estudiante en época del rectorado",        note: "Voz desde la etapa pre-política. Conserva correspondencia y actas." },
      ],
      archive: [
        { kind: "Fotografía",  count: 4820, where: "Archivo familiar + Hemeroteca Nacional + Andina", note: "Inauguraciones rurales 1993-99 mayormente indexadas" },
        { kind: "Audio",       count: 217,  where: "RPP, Radio Programas regionales 1990-2000",      note: "32 horas restauradas, 185 horas pendientes" },
        { kind: "Video",       count: 156,  where: "Archivo IRTP + canales privados",                 note: "Mensajes a la nación íntegros; visitas regionales parciales" },
        { kind: "Discursos",   count: 312,  where: "Transcripciones oficiales Congreso/PCM",          note: "Mensajes presidenciales completos · indexar por tema" },
        { kind: "Documentos",  count: 1428, where: "Archivo Presidencia + archivo familiar",          note: "Decretos, memorandos internos; revisión legal previa a uso público" },
        { kind: "Objetos",     count: 89,   where: "Casa familiar + Museo de la Memoria propuesto",   note: "Casco amarillo, chompas, banda presidencial — uso reservado" },
      ],
    },
  },

  // Sentiment
  sentiment: {
    topics: [
      { name: "Seguridad",       vol: 100, pos: 28, neu: 35, neg: 37, trend: "↑", quote: "Necesitamos serenazgo de verdad, no más promesas de campaña" },
      { name: "Economía",        vol: 82,  pos: 41, neu: 33, neg: 26, trend: "↑", quote: "Si hay un plan concreto para empleo joven, lo apoyo" },
      { name: "Corrupción",      vol: 58,  pos: 22, neu: 28, neg: 50, trend: "↓", quote: "Hasta ver nombres y carcel no creo en nadie" },
      { name: "Propuestas",      vol: 64,  pos: 58, neu: 30, neg: 12, trend: "↑", quote: "Las propuestas suenan bien pero falta ver cómo se financian" },
      { name: "Legado",          vol: 45,  pos: 64, neu: 26, neg: 10, trend: "→", quote: "Su papá sí estuvo en el campo con la gente, ahí no había foto" },
      { name: "Rivales",         vol: 51,  pos: 18, neu: 40, neg: 42, trend: "→", quote: "Todos prometen y al final no hacen nada" },
      { name: "Infraestructura", vol: 39,  pos: 56, neu: 32, neg: 12, trend: "↑", quote: "Si avanza el corredor sur le creo todo lo demás" },
      { name: "Salud",           vol: 36,  pos: 49, neu: 33, neg: 18, trend: "→", quote: "En mi posta no hay ni paracetamol, qué propuesta voy a creer" },
    ],
    timeline: [
      { d: "L 19", s: 52 }, { d: "M 20", s: 54 }, { d: "M 21", s: 53, ev: "Combate de Iquique" },
      { d: "J 22", s: 56 }, { d: "V 23", s: 58 }, { d: "S 24", s: 55 },
      { d: "D 25", s: 57 }, { d: "L 26", s: 60, ev: "Propuesta SJL" }, { d: "M 27", s: 62 },
      { d: "M 28", s: 54, ev: "Clip viral 2000" },
    ],
    topConvos: [
      { topic: "Reconstrucción de Chosica tras huaicos", origin: "Facebook · grupos vecinales Lima Este", sentiment: "positivo", status: "Activa", related: "s3" },
      { topic: "Clip del 2000 sobre informalidad", origin: "TikTok · meme political accounts", sentiment: "negativo", status: "Activa", related: "s1" },
      { topic: "Corredor vial sur Arequipa-Tacna", origin: "X · cuentas de análisis regional", sentiment: "positivo", status: "Activa", related: "s3" },
      { topic: "Propuesta seguridad SJL", origin: "Facebook · vecinos SJL Unidos", sentiment: "mixto", status: "Activa", related: "s2" },
      { topic: "Aniversario Combate de Iquique", origin: "X · cuentas patrimoniales", sentiment: "positivo", status: "Enfriándose", related: null },
    ],
  },

  // Inteligencia competitiva
  rivals: [
    { id: "JW",   name: "José Williams",           party: "Avancemos",          activity: "MODERADO",  lastPost: "hace 4 h",  topic: "Seguridad",        eng: "↑ 12%",  threat: "MEDIUM", initials: "JW" },
    { id: "RLA",  name: "Rafael López Aliaga",     party: "Renovación Popular", activity: "MUY ACTIVO",lastPost: "hace 35 min", topic: "Transporte",      eng: "↑ 24%",  threat: "HIGH",   initials: "RLA" },
    { id: "JNM",  name: "Jorge Nieto Montesinos",  party: "Independiente",      activity: "INACTIVO",  lastPost: "hace 3 d",  topic: "Cultura",          eng: "↓ 8%",   threat: "LOW",    initials: "JNM" },
    { id: "OU",   name: "Óscar Ugarte",            party: "Independiente",      activity: "MODERADO",  lastPost: "hace 9 h",  topic: "Salud",            eng: "→ 0%",   threat: "MEDIUM", initials: "OU" },
  ],

  rivalTimeline: [
    { rival: "RLA", plat: "X", fmt: "Hilo", caption: "El gobierno municipal entrega resultados mientras otros se reúnen en comités. La Línea 2 avanza con nosotros.", eng: "32.4K · 4.1% engagement", tag: "POSICIONAMIENTO", time: "hace 35 min" },
    { rival: "JW", plat: "IG", fmt: "Reel", caption: "Vecinos de Comas reciben patrullaje articulado — la seguridad no se promete, se entrega.", eng: "18.2K · 3.6%", tag: "PROPUESTA", time: "hace 4 h" },
    { rival: "OU", plat: "FB", fmt: "Post", caption: "Sin atención primaria no hay sistema de salud. Hoy presentamos un plan integral.", eng: "9.1K · 2.4%", tag: "PROPUESTA", time: "hace 9 h" },
    { rival: "RLA", plat: "IG", fmt: "Reel", caption: "Mientras unos hablan de formalización, otros llevan años contradiciéndose. Las palabras tienen historia.", eng: "44.8K · 5.3%", tag: "ATAQUE DIRECTO", time: "hace 11 h" },
    { rival: "JW", plat: "FB", fmt: "Carrusel", caption: "Cinco compromisos firmados con vecinos de Lima Norte sobre seguridad ciudadana.", eng: "12.6K · 2.9%", tag: "POSICIONAMIENTO", time: "hace 1 d" },
    { rival: "JNM", plat: "X", fmt: "Post", caption: "La cultura no puede seguir siendo el cajón olvidado del presupuesto.", eng: "2.1K · 1.1%", tag: "CONTENIDO EMOCIONAL", time: "hace 3 d" },
  ],

  rivalProfileRLA: {
    posts: [
      { fmt: "Reel",     topic: "Ataque informalidad",  eng: "44.8K · 5.3%", desc: "Cita descontextualizada en formato vertical", date: "hace 11 h" },
      { fmt: "Reel",     topic: "Línea 2 avance",        eng: "38.2K · 4.8%", desc: "Recorrido por túneles con cámara en mano", date: "hace 2 d" },
      { fmt: "Hilo X",   topic: "Resultados municipales", eng: "32.4K · 4.1%", desc: "Hilo de 9 posts con cifras y fotos", date: "hace 35 min" },
      { fmt: "Carrusel", topic: "Seguridad Lima",         eng: "28.1K · 3.9%", desc: "10 slides con plan de cámaras", date: "hace 3 d" },
      { fmt: "Post",     topic: "Día de la Madre",        eng: "21.5K · 6.1%", desc: "Foto familiar con caption emotivo", date: "hace 16 d" },
      { fmt: "Reel",     topic: "Visita Surco",           eng: "19.8K · 3.4%", desc: "Recorrido en mercado", date: "hace 4 d" },
      { fmt: "Carrusel", topic: "Obras viales",           eng: "17.2K · 2.8%", desc: "Listado de obras con fechas", date: "hace 5 d" },
      { fmt: "Reel",     topic: "Crítica a gestión actual", eng: "16.4K · 2.6%", desc: "Cámara directa, tono confrontacional", date: "hace 6 d" },
      { fmt: "Post",     topic: "Aniversario partido",    eng: "12.1K · 2.1%", desc: "Foto histórica con militancia", date: "hace 8 d" },
      { fmt: "Historia", topic: "BTS reunión",            eng: "—",            desc: "Reels de la sala interna", date: "hace 9 d" },
    ],
    topics: { Seguridad: 24, Economía: 8, Ataques: 28, Propuestas: 22, Emocional: 18 },
    tone: "Confrontacional con destellos emotivos",
    keywords: [["resultados", 18], ["gestión", 14], ["promesas", 12], ["entregamos", 10], ["transporte", 9], ["Lima", 18], ["obras", 11], ["compromiso", 7]],
    heatmap: (() => {
      // 7x24 matrix with peaks at 8-10, 19-22
      const m = [];
      for (let d=0; d<7; d++) {
        const row = [];
        for (let h=0; h<24; h++) {
          let v = 0;
          if (h>=8 && h<=10) v = 0.6 + Math.random()*0.4;
          else if (h>=19 && h<=22) v = 0.7 + Math.random()*0.3;
          else if (h>=12 && h<=14) v = 0.3 + Math.random()*0.3;
          else v = Math.random()*0.25;
          if (d===6) v *= 0.4;
          row.push(v);
        }
        m.push(row);
      }
      return m;
    })(),
    formats: [
      { fmt: "Reel",     avg: "29.4K", count: 18 },
      { fmt: "Carrusel", avg: "18.2K", count: 12 },
      { fmt: "Hilo X",   avg: "22.1K", count: 9 },
      { fmt: "Post",     avg: "14.0K", count: 24 },
    ],
    audience: "40–65 años · Lima Metropolitana 62% · La Libertad 14% · Lambayeque 9% · base partidaria consolidada",
    vulnerabilities: [
      "Bajo engagement cuando habla de economía estructural (2.1% vs 5.3% promedio)",
      "Comentarios negativos frecuentes sobre demoras en obras viales municipales",
      "Audiencia joven 18–25 prácticamente ausente en su engagement orgánico",
    ],
    opportunities: [
      "Ocupar el espacio de economía juvenil — terreno donde su narrativa es débil",
      "Contrastar obras regionales (sur, sierra) con su enfoque limeño",
      "Capitalizar el desgaste de su tono confrontacional con piezas constructivas",
    ],
  },

  matrix: {
    cols: ["NOSOTROS", "Williams", "López Aliaga", "Nieto", "Ugarte"],
    rows: [
      { label: "Frecuencia (posts/sem)", values: ["14", "9", "21", "3", "7"], best: 2 },
      { label: "Engagement promedio",    values: ["4.4%", "3.2%", "3.8%", "1.6%", "2.4%"], best: 0 },
      { label: "Tema dominante semana",  values: ["Economía", "Seguridad", "Transporte", "Cultura", "Salud"], best: null, raw: true },
      { label: "Plataforma más fuerte",  values: ["Instagram", "Facebook", "X", "X", "Facebook"], best: null, raw: true },
      { label: "Momentum semanal",       values: ["67", "54", "71", "32", "48"], best: 2 },
      { label: "Nivel de amenaza",       values: ["—", "MEDIO", "ALTO", "BAJO", "MEDIO"], best: null, raw: true },
    ],
    gaps: [
      "López Aliaga publica 3× más Reels — oportunidad de igualar frecuencia en formato",
      "Ningún rival está abordando infraestructura regional esta semana — ventana abierta",
      "Williams ganando tracción en audiencia joven de Lima — monitorear de cerca",
    ],
  },

  // Bottom ticker
  ticker: [
    "Lima · @vecinosjl: \"al fin alguien que escucha sobre seguridad\" · hace 3 min",
    "Arequipa · grupo FB: comparten propuesta del corredor sur · hace 8 min",
    "TikTok · clip 2000 supera 280K vistas · hace 11 min",
    "Cusco · columna de opinión hostil publicada · hace 14 min",
    "Chosica · usuarios piden visita política tras huaicos · hace 18 min",
    "X · López Aliaga publica nuevo hilo sobre transporte · hace 22 min",
    "Trujillo · menciones positivas sobre salud rural · hace 27 min",
    "Lima Norte · hashtag #PropuestaJoven en alza · hace 31 min",
  ],
};

window.DATA = DATA;
