/**
 * levelData.js — La Tesis Infinita
 * ==========================================
 * Datos de contenido de los 10 niveles del juego.
 *
 * Cada nivel exporta una constante L{N}_DATA con toda la
 * información necesaria para renderizar su puzzle:
 * preguntas, respuestas, pares de matching, fragmentos, etc.
 *
 * Separación de responsabilidades:
 *   - Este archivo = QUÉ se pregunta (datos)
 *   - src/levels/  = CÓMO se presenta (UI)
 *   - src/config/levels.js = metadatos del nivel (duración, tipo, pistas)
 *
 * @module config/levelData
 */

// ─── Nivel 1: La Matrícula ────────────────────────────────────
/**
 * @typedef {Object} L1Question
 * @property {string}   text        - Enunciado de la pregunta
 * @property {string[]} options     - Cuatro opciones de respuesta
 * @property {number}   correct     - Índice (0-based) de la opción correcta
 * @property {string}   explanation - Explicación mostrada tras responder
 */

/** Datos del Nivel 1: formulario absurdo + pregunta de idoneidad. */
export const L1_DATA = {
  /** Campos del formulario de matrícula (humorísticos). */
  formFields: [
    {
      label: "Nombre completo",
      type: "text",
      placeholder: "(el que no vas a poder cambiar por vergüenza en 10 años)",
    },
    {
      label: "¿Cuántos años cree que le va a tomar?",
      type: "select",
      options: ["2 años (jajaja)", "3 años (optimismo saludable)", "4 años (realismo brutal)", "5+ años (honestidad dolorosa)", "No sé leer calendarios"],
    },
    {
      label: "¿Su mamá sabe exactamente qué estudia?",
      type: "select",
      options: ["Sí, lo expliqué mil veces", "Cree que es 'algo de computadoras'", "Cree que ya me doctoré", "Le dije que trabajo en NASA para simplificar"],
    },
    {
      label: "Número de tazas de café diarias actuales",
      type: "select",
      options: ["0-1 (principiante)", "2-3 (en camino)", "4-5 (comprometido/a)", "6+ (ya soy café)"],
    },
  ],
  /** Texto de la cláusula oculta que contiene la pista. */
  fineprint: `CLÁUSULA 7.4.1 — [...] el/la candidato/a acepta que los próximos años de su vida girarán alrededor de una pregunta que todavía no sabe formular completamente [...] y deberá demostrar comprensión de los fundamentos del área respondiendo correctamente la pregunta de idoneidad al final de este formulario. La diferencia fundamental entre IA generativa e IA simbólica radica en que la primera trabaja con patrones estadísticos para generar contenido nuevo, mientras que la segunda opera mediante reglas explícitas y representaciones declarativas del conocimiento [...]`,
  /** Pregunta de opción múltiple de idoneidad. */
  question: {
    text: "CLÁUSULA 7.4.1 — Demostración de Idoneidad Básica: ¿Cuál es la diferencia fundamental entre IA generativa e IA simbólica?",
    options: [
      "La IA generativa crea contenido nuevo a partir de patrones estadísticos aprendidos; la IA simbólica opera con reglas y representaciones explícitas del conocimiento.",
      "La IA generativa es más nueva y por eso es mejor; la IA simbólica es la IA de antes de que inventaran el deep learning.",
      "La IA generativa genera imágenes; la IA simbólica genera texto.",
      "Son lo mismo pero con diferente nombre según el país.",
    ],
    correct: 0,
    explanation:
      "La IA generativa (como los LLMs) aprende distribuciones estadísticas de datos y genera nuevo contenido. La IA simbólica usa reglas explícitas, lógica formal y representaciones declarativas del conocimiento (como CLARION en su parte explícita). Las arquitecturas híbridas combinan ambas.",
  },
};

// ─── Nivel 2: El Seminario de las Siglas ──────────────────────
/**
 * @typedef {Object} TermPair
 * @property {string} id   - Identificador único
 * @property {string} term - Sigla o término técnico
 * @property {string} def  - Definición en lenguaje cotidiano
 */

export const L2_DATA = {
  /** Pares término–definición para el ejercicio de matching. */
  pairs: [
    { id: "llm", term: "LLM", def: "Modelo de lenguaje que aprende patrones estadísticos de texto masivo. No 'entiende' como vos, pero puede sorprenderte con lo que genera. Como ese compañero que siempre parece preparado pero nunca fue al seminario." },
    { id: "clarion", term: "CLARION", def: "Arquitectura cognitiva híbrida con subsistemas explícito e implícito. Intenta modelar cómo los humanos combinamos reglas conscientes con intuiciones automáticas. Básicamente, tu proceso para elegir qué comer para el almuerzo." },
    { id: "mamba", term: "Mamba", def: "Arquitectura de procesamiento de secuencias basada en state space models. Más eficiente que los transformers en secuencias largas. Como leer un paper: los transformers leen todo el tiempo, Mamba recuerda lo importante." },
    { id: "sera", term: "SeRA", term_alt: "S.e.R.A.", def: "Corrección de correlaciones espurias en aprendizaje por refuerzo. Evita que el agente aprenda que 'A siempre va con B' cuando en realidad solo fue una coincidencia. El antídoto contra el pensamiento mágico estadístico." },
    { id: "piccolo", term: "PICCOLO", def: "Instrumento estandarizado para observar la calidad del scaffolding parental. Mide cómo los cuidadores apoyan el aprendizaje de los niños. Tiene ítems de baja inferencia (lo que se ve) y alta inferencia (lo que se interpreta)." },
    { id: "4e", term: "4E Cognition", def: "Cognición Embodied (corporal), Embedded (situada), Enacted (enactiva), Extended (extendida). La mente no está solo en el cerebro; está en el cuerpo, el ambiente y los objetos que usamos. Incluye tu laptop y, según algunos, tu taza de café." },
    { id: "rr", term: "Relevance Realization", def: "Punto ciego de la IA actual. Es el proceso por el cual elegimos qué información es relevante en un contexto infinito. La IA procesa todo; vos sabés qué importa.", hidden: true }, // Concepto Oculto
    { id: "frame", term: "Frame Problem", def: "El desafío computacional de determinar qué cambia y qué permanece igual en el mundo tras una acción, sin tener que recalcular el universo entero. Los humanos lo hacemos gratis; para la IA es un dolor de cabeza algorítmico." },
    { id: "parrot", term: "Stochastic Parrot", def: "Loro estocástico. Término crudo para referirse a los LLMs: modelos que repiten patrones lingüísticos complejos basados en probabilidad, pero sin anclaje en el mundo real ni comprensión genuina de lo que enuncian." }
  ],
  /** Términos trampa (decoys) que no tienen par correcto. */
  decoys: [
    { id: "d1", term: "S.C.A.M.", def: "Super Computational Adaptive Model. Suena increíble pero no existe. Es el 'humo' académico que citás cuando no leíste la bibliografía." },
    { id: "d2", term: "Neural-Kombucha", def: "Redes neuronales que simulan el crecimiento de bacterias probióticas. Muy popular en Silicon Valley, nula validez científica." },
    { id: "d3", term: "B.L.A.H.", def: "Binary Logic Associated Heuristics. El método preferido de los tesistas que quieren llenar páginas con siglas vacías." }
  ]
};

// ─── Nivel 3: La Búsqueda Bibliográfica ───────────────────────
export const L3_DATA = {
  question: "Filtra los estudios que aborden modelos computacionales (CLARION, Mamba, LLM) Y procesos cognitivos (scaffolding, interacciones, cognición 4E). Excluye distractores.",
  /** Justificaciones para los relevantes (V2) */
  justifications: {
    r1: "Correcto. CLARION es una arquitectura cognitiva y el paper aborda el aprendizaje dual.",
    r2: "Correcto. Vervaeke y la cognición 4E son centrales para entender la relevancia cognitiva.",
    r3: "Correcto. Analiza el uso de LLMs en evaluación psicológica.",
    r4: "Correcto. Compara arquitecturas (Mamba vs Transformers) en modelado cognitivo.",
    r5: "Correcto. Aborda el diseño ético en sistemas de IA para evaluación parental.",
    r6: "Correcto. Discute la sintonía emocional y su modelado computacional.",
    r7: "Correcto. Explora cómo el lenguaje natural emerge de interacciones sociales mediadas por IA.",
    r8: "Correcto. Analiza el sesgo de confirmación en algoritmos de recomendación académica."
  },
  relevant: [
    { id: "r1", title: "CLARION y el aprendizaje dual: integrando procesos implícitos y explícitos en arquitecturas cognitivas", abstract: "Este estudio examina cómo la arquitectura cognitiva CLARION modela la interacción entre el aprendizaje implícito (subsistema no-simbólico) y explícito (subsistema simbólico) en humanos. Se presentan simulaciones de fenómenos cognitivos reales como el aprendizaje de reglas gramaticales artificiales.", keywords: ["CLARION", "arquitectura cognitiva", "aprendizaje dual", "modelos computacionales"], author: "Ron Sun" },
    { id: "r2", title: "Relevance Realization y la cognición 4E: hacia una teoría computacional de la relevancia", abstract: "Vervaeke y colaboradores proponen que la relevance realization -el proceso por el cual la mente identifica qué información importa- es fundamental para entender la inteligencia. Este paper explora sus implicaciones para el diseño de IA.", keywords: ["Vervaeke", "relevance realization", "cognición 4E", "IA"], author: "John Vervaeke" },
    { id: "r3", title: "LLMs como non-human raters: limitaciones y oportunidades en evaluación psicológica", abstract: "Analizamos el uso de modelos de lenguaje masivos como evaluadores automáticos de comportamientos observados. Identificamos el gradient of inference como variable crítica: los LLM son más confiables en ítems de baja inferencia vs. ítems de alta inferencia que requieren interpretación.", keywords: ["LLM", "non-human rater", "gradient of inference", "evaluación"], author: "Amorocho, J." },
    { id: "r4", title: "Mamba vs Transformers en modelado de procesos cognitivos secuenciales", abstract: "Comparamos la arquitectura Mamba con transformers estándar para modelar datos de observación longitudinal de interacciones cuidador-niño. Mamba muestra ventajas significativas en eficiencia computacional manteniendo precisión equivalente.", keywords: ["Mamba", "transformers", "secuencias", "cognición"], author: "Gu, A." },
    { id: "r5", title: "Equity-first design en sistemas de IA para contextos LMIC: auditorías de sesgo en evaluación parental", abstract: "Presentamos un framework de diseño centrado en equidad para sistemas de IA aplicados en contextos de bajos y medianos ingresos. Incluye auditorías de sesgo por sexo, edad y nivel socioeconómico en modelos de evaluación del scaffolding parental.", keywords: ["equity", "LMIC", "sesgo", "IA", "scaffolding"], author: "Garcia, L." },
    { id: "r6", title: "Sintonía emocional y modelado computacional: El rol del participatory knowing", abstract: "Exploramos cómo el modelo de participatory knowing de Vervaeke puede informar el diseño de agentes artificiales que sincronicen sus respuestas afectivas con usuarios humanos en escenarios de aprendizaje.", keywords: ["participatory knowing", "Vervaeke", "IA", "afecto"], author: "Vervaeke, J." },
    { id: "r7", title: "Emergencia de lenguaje en sistemas multi-agente con arquitectura Mamba", abstract: "Investigamos si agentes equipados con memoria selectiva tipo Mamba desarrollan protocolos de comunicación más eficientes en tareas de scaffolding simulado comparado con arquitecturas RNN tradicionales.", keywords: ["Mamba", "scaffolding", "comunicación", "agentes"], author: "Wang, S." },
    { id: "r8", title: "Sesgos de confirmación en la recomendación de bibliografía: Un estudio de auditoría algorítmica", abstract: "Analizamos cómo los algoritmos de búsqueda académica pueden crear cámaras de eco, dificultando la pluralidad en el marco teórico de las tesis doctorales.", keywords: ["sesgo", "algoritmos", "búsqueda", "bibliografía"], author: "Smith, K." }
  ],
  decoys: [
    { id: "d1", title: "Fermentación cuántica y la consciencia del kombucha", abstract: "Estudio sobre bacterias que procesan información de manera análoga a redes neuronales.", keywords: ["kombucha", "cuántico"], author: "Zimmerman, X." },
    { id: "d2", title: "Astrología computacional: prediciendo personalidad según Mercurio retrógrado", abstract: "ML aplicado a horóscopos de doctorandos de ciencias sociales.", keywords: ["astrología", "ML"], author: "Nostradamus, P." },
    { id: "d3", title: "El índice de gluten como predictor del rendimiento doctoral", abstract: "Correlación negativa entre gluten y tasa de terminación doctoral.", keywords: ["gluten", "nutrición"], author: "Bread, J." },
    { id: "d4", title: "Matemática del amor con ecuaciones diferenciales parciales", abstract: "Modelando la atracción romántica y los plazos de entrega.", keywords: ["amor", "matemática"], author: "Cupid, D." },
    { id: "d5", title: "Crystal healing para el síndrome de la hoja en blanco", abstract: "Efecto de la turmalina negra sobre la productividad académica.", keywords: ["cristales", "bienestar"], author: "Crystal, S." },
    { id: "d6", title: "El efecto del color de la taza de café en la percepción de avance", abstract: "Experimento sobre tazas blancas vs negras y esperanza doctoral.", keywords: ["café", "color"], author: "Bean, R." },
    { id: "d7", title: "Biohacking doctoral con electrodos de bajo costo", abstract: "Inducción de estados de flujo durante la escritura usando headsets EEG.", keywords: ["biohacking", "EEG"], author: "Volt, T." },
    { id: "d8", title: "Feng shui del despacho académico y su impacto en publicaciones", abstract: "Análisis de la orientación del escritorio y tasa de citación.", keywords: ["feng shui", "oficina"], author: "Vibe, M." },
    { id: "d9", title: "El ciclo lunar y los plazos de entrega doctoral", abstract: "Sincronicidad jungiana en el calendario académico.", keywords: ["luna", "Jung"], author: "Moon, L." },
    { id: "d10", title: "Yoga aéreo y escritura: inversión corporal y claridad conceptual", abstract: "Comparativa de abstractos escritos colgado de una hamaca.", keywords: ["yoga", "inversión"], author: "Yogi, B." },
    { id: "d11", title: "La influencia de los gatos en la revisión por pares", abstract: "Estudio sobre cómo tener un felino reduce la agresividad del Revisor 2.", keywords: ["gatos", "peer-review"], author: "Meow, C." },
    { id: "d12", title: "Crypto-doctorado: Minando tesis en la blockchain", abstract: "Propuesta para descentralizar los títulos académicos usando NFTs.", keywords: ["blockchain", "NFT", "tesis"], author: "Bitcoin, S." },
    { id: "d13", title: "El efecto de la música lo-fi en la codificación de video", abstract: "Ritmos de 80bpm para mejorar la paciencia humana en PICCOLO.", keywords: ["música", "lo-fi", "codificación"], author: "Beats, L." },
    { id: "d14", title: "Patrones de sueño de los directores de tesis en Estambul", abstract: "Por qué tu director nunca contesta los emails los domingos.", keywords: ["sueño", "director"], author: "Travel, P." },
    { id: "d15", title: "Crecimiento de suculentas y resiliencia doctoral", abstract: "Una comparación entre regar plantas y escribir conclusiones.", keywords: ["suculentas", "resiliencia"], author: "Green, F." },
    { id: "d16", title: "Análisis semiótico del menú del bar de la facultad", abstract: "Qué dice la milanesa napolitana sobre el futuro de la educación pública.", keywords: ["semiótica", "milanesa"], author: "Eco, U." },
    { id: "d17", title: "El impacto del sarcasmo en los hilos de Twitter académicos", abstract: "Por qué pelearse con extraños en internet no cuenta como citación.", keywords: ["twitter", "sarcasmo"], author: "Angry, T." },
    { id: "d18", title: "Arqueología de carpetas con nombres como 'tesis_final_v5_ESTA_SI_2.doc'", abstract: "Cómo el caos digital refleja la fragmentación del self.", keywords: ["arqueología", "archivos"], author: "Chaos, V." },
    { id: "d19", title: "La física de las migas en el teclado del estudiante de posgrado", abstract: "Un modelo de gravedad cero para el consumo de galletitas.", keywords: ["física", "migas"], author: "Newton, I." },
    { id: "d20", title: "Gramática emocional de los insultos al Revisor 2", abstract: "Un corpus lingüístico de la indignación académica no publicada.", keywords: ["emoción", "revisor 2"], author: "Rant, E." },
    { id: "d21", title: "Detección de IA en cartas de amor victorianas", abstract: "Cómo hubiera usado Lord Byron un LLM para sus amantes.", keywords: ["literatura", "LLM"], author: "Byron, L." },
    { id: "d22", title: "Optimización del espacio en la heladera compartida del doctorado", abstract: "La tragedia de los comunes aplicada al tupper ajeno.", keywords: ["economía", "tupper"], author: "Hardin, G." },
    { id: "d23", title: "Resistencia de materiales en grapas de tesis de 300 páginas", abstract: "Por qué el metal tiene límites y tu paciencia también.", keywords: ["ingeniería", "grapas"], author: "Iron, S." },
    { id: "d24", title: "Teoría de juegos aplicada a la elección del orden de autores", abstract: "Quién va primero y por qué todos terminan odiándose.", keywords: ["teoría de juegos", "autores"], author: "Nash, J." },
    { id: "d25", title: "Mitología de la impresora que siempre se traba antes de una entrega", abstract: "Un estudio sobre el animismo tecnológico y los dioses del tóner.", keywords: ["mitología", "impresora"], author: "Ink, P." },
    { id: "d26", title: "Sustentabilidad de los post-its usados en el marco teórico", abstract: "El ciclo de vida del papel amarillo en una mente saturada.", keywords: ["ecología", "post-it"], author: "Yellow, S." },
    { id: "d27", title: "Ergonomía de dormir en la biblioteca los fines de semana", abstract: "Comparativa entre un tomo de la Enciclopedia Británica y una almohada.", keywords: ["ergonomía", "biblioteca"], author: "Rest, P." },
    { id: "d28", title: "El rol del silencio en las llamadas de Zoom con el director", abstract: "Interpretando los 30 segundos donde nadie sabe qué decir.", keywords: ["zoom", "silencio"], author: "Lacan, J." },
    { id: "d29", title: "Termodinámica del mate que se enfría durante la escritura", abstract: "Pérdida de calor e incremento de la ansiedad por segundo.", keywords: ["termodinámica", "mate"], author: "Heat, Q." },
    { id: "d30", title: "Ventas de humo y su correlación con el éxito en congresos", abstract: "Por qué un buen diseño de diapositivas compensa la falta de data.", keywords: ["marketing", "congresos"], author: "Smoke, A." },
    { id: "d31", title: "El efecto de la lluvia en la productividad de los tesistas británicos", abstract: "Si siempre llueve, ¿cuándo se supone que escribís?", keywords: ["clima", "productividad"], author: "Rain, B." },
    { id: "d32", title: "Buscando a Wally en el dataset de 10 millones de entradas", abstract: "Detección de anomalías visuales en ruido blanco estadístico.", keywords: ["Wally", "datos"], author: "Waldo, W." }
  ]
};

// ─── Nivel 4: El Marco Teórico ────────────────────────────────
/**
 * @typedef {Object} TheoryFragment
 * @property {string} id    - Identificador
 * @property {string} text  - Contenido del fragmento teórico
 * @property {number} order - Posición correcta (0-based)
 * @property {string} icon  - Emoji identificador
 * @property {string} meta  - Etiqueta corta del contenido
 */

/** Fragmentos del argumento teórico a ordenar en el Nivel 4. */
export const L4_DATA = {
  /** @type {TheoryFragment[]} */
  fragments: [
    { id: "f1", order: 0, icon: "📚", meta: "Fundamento teórico: Vygotsky", text: "El aprendizaje humano en la infancia temprana está mediado por la interacción social. Vygotsky (1978) propuso el concepto de scaffolding: el apoyo temporal que un experto otorga a un aprendiz para que alcance lo que aún no puede lograr solo. El cuidador que habla con su hijo no solo transmite información — construye andamiaje cognitivo." },
    { id: "f2", order: 1, icon: "🔬", meta: "El instrumento observacional", text: "Para estudiar estas interacciones, los investigadores desarrollaron instrumentos de observación estandarizados como PICCOLO (Parenting Interactions with Children: Checklist of Observations Linked to Outcomes). Estos instrumentos permiten codificar sistemáticamente comportamientos específicos de scaffolding parental en contextos naturales." },
    { id: "f3", order: 2, icon: "⚠️", meta: "Problema: escalabilidad", text: "Sin embargo, la observación sistemática tiene limitaciones de escala. Entrenar codificadores humanos es costoso. Garantizar confiabilidad entre observadores requiere supervisión continua. Aplicar estos instrumentos a grandes muestras en contextos latinoamericanos de bajos recursos (LMIC) es logísticamente prohibitivo." },
    { id: "f4", order: 3, icon: "🤖", meta: "La promesa tecnológica", text: "Los avances en IA —particularmente los modelos de lenguaje masivos (LLMs) y las arquitecturas de procesamiento multimodal— ofrecen una oportunidad sin precedentes para asistir en la codificación automatizada. Sistemas como GABRIEL pueden procesar video, audio y texto simultáneamente para analizar interacciones cuidador-niño." },
    { id: "f5", order: 4, icon: "🎯", meta: "El problema del sesgo", text: "Pero la IA no es neutral. Los modelos entrenados con datos predominantemente anglosajones y de clase media pueden no capturar adecuadamente los patrones de interacción en familias colombianas, mexicanas o peruanas. El riesgo de perpetuar sesgos culturales bajo la apariencia de objetividad científica es real y documentado." },
    { id: "f6", order: 5, icon: "🤝", meta: "IA como co-evaluador", text: "La propuesta es conceptualizar la IA no como reemplazo del observador humano, sino como 'non-human rater': un evaluador automatizado que asiste pero no sustituye. Este marco preserva la agencia humana mientras aprovecha la escala computacional. La augmented intelligence, no la artificial intelligence." },
    { id: "f7", order: 6, icon: "📊", meta: "Gradient of inference", text: "Un concepto clave es el 'gradient of inference': los ítems de evaluación varían en cuánta interpretación requieren. Los ítems de baja inferencia (¿el cuidador nombró un objeto?) son más confiables para la IA. Los ítems de alta inferencia (¿el cuidador sintonizó emotivamente con el niño?) requieren juicio humano matizado." },
    { id: "f8", order: 7, icon: "⚖️", meta: "Equity-first design", text: "El sistema resultante debe ser diseñado desde la equidad: auditado por sesgos de sexo, edad y nivel socioeconómico. Offline-first para funcionar sin conectividad estable. Culturalmente calibrado en contextos latinoamericanos. Esto no es un detalle de implementación — es el núcleo ético del proyecto." },
  ],
  /** V2: Fragmentos distractores teóricos y buzzwords */
  decoys: [
    { id: "d1", icon: "💨", meta: "Neuro-buzz", text: "La sinergia cuántica de las neuronas espejo permite una transferencia inmediata de conocimiento sin necesidad de mediación social. El cerebro simplemente 'resuena' con el campo morfogenético del tesista." },
    { id: "d2", icon: "💫", meta: "Paradigma holístico", text: "Debemos abandonar el método científico tradicional para abrazar una metodología holístico-vibracional donde los datos se recolectan mediante la intuición pura y el alineamiento de chakras académicos." },
    { id: "d3", icon: "🦜", meta: "Loro Estocástico", text: "Los LLMs superan a los humanos porque tienen acceso a toda la red, desarrollando una ontología superior y exenta de los sesgos inherentes al 'Frame Problem'. Son, por definición, observadores absolutos." },
    { id: "d4", icon: "⛓️", meta: "Determinismo Fuerte", text: "Cualquier interacción cuidador-niño está rígidamente determinada por el genoma, haciendo que las intervenciones de scaffolding y el diseño 'equity-first' sean esfuerzos irrelevantes frente al imperativo biológico." }
  ],
  hiddenConcept: { id: "polysemy", icon: "🧠", title: "Polisemia Cognitiva", text: "Has descubierto que un mismo término puede significar cosas distintas según el marco teórico. +10 CD por agudeza semántica." }
};

// ─── Nivel 5: El Comité Evaluador ─────────────────────────────
/**
 * @typedef {Object} CommitteeMember
 * @property {string} name  - Nombre del evaluador
 * @property {string} role  - Rol académico
 * @property {string} icon  - Emoji
 * @property {string} color - Color representativo (hex)
 * @property {CommitteeQuestion[]} questions - Preguntas del evaluador
 */

/**
 * @typedef {Object} CommitteeQuestion
 * @property {string}   q       - Enunciado de la pregunta
 * @property {string[]} opts    - Opciones de respuesta
 * @property {number}   correct - Índice correcto (0-based)
 * @property {string}   explain - Explicación posterior
 */

/** Comité evaluador con sus preguntas sobre tipos de conocimiento de Vervaeke. */
export const L5_DATA = {
  /** @type {CommitteeMember[]} */
  committee: [
    {
      name: "Dra. Constructa", role: "Constructivista", icon: "🌱", color: "#10B981",
      questions: [
        { q: "Cuando aplicás la cognición 4E a tu investigación, ¿qué tipo de conocimiento de Vervaeke estás priorizando?", opts: ["Propositional — hechos y datos fríos", "Participatory — la co-participación cuidador-niño", "Procedural — algoritmos de caja negra", "Perspectival — el mapa mental del Revisor 2"], correct: 1, explain: "Estudiar el vínculo es participatory knowing. Las opciones de 'caja negra' o 'Revisor 2' son humo de variables." },
        { q: "¿Qué relación ves entre el scaffolding y el 'extended mind'?", opts: ["Incompatibles por definición", "La mente del niño se extiende al apoyo del cuidador", "La mente es un software en la nube", "El scaffolding es solo para andamios de construcción"], correct: 1, explain: "La mente no termina en el cráneo; el apoyo del cuidador la extiende funcionalmente." },
        { q: "¿Por qué un diseño 'equity-first' es un imperativo ético en tu tesis?", opts: ["Porque lo pide el comité", "Porque evita que la IA herede sesgos coloniales de datos anglosajones", "Porque suena bien en el abstract", "Para ganar más CD"], correct: 1, explain: "La equidad no es estética, es justicia epistemológica." },
      ],
    },
    {
      name: "Dr. Número", role: "Metodólogo cuantitativo", icon: "📊", color: "#6366F1",
      questions: [
        { q: "¿Qué valida un coeficiente de correlación según Vervaeke?", opts: ["Participatory — bailamos con los números", "Propositional — una declaración sobre la varianza", "Procedural — saber apretar 'Run' en R", "Perspectival — depende de si el p-valor es bajo"], correct: 1, explain: "Es propositional knowing: una afirmación sobre hechos medibles." },
        { q: "Tu modelo tiene un R² de 0.99 pero falla con datos reales. ¿Qué concepto de V2 te ayuda?", opts: ["Hidden Layers", "SeRA — Correlaciones espurias", "Blockchain Doctoral", "Gradient Descent Infinito"], correct: 1, explain: "SeRA (Corrección de Correlaciones Espurias) es la clave para la validez externa." },
        { q: "¿Cuál es la limitación técnica de usar LLMs en evaluación de alta inferencia?", opts: ["Consumen mucha luz", "Falta de perspectival/participatory knowing genuino", "No tienen sentimientos (como mi ex)", "La API es muy cara"], correct: 1, explain: "La IA simula perspectiva pero no la encarna. Es un problema de perspectival knowing." },
      ],
    },
    {
      name: "Dr. Escéptico", role: "Filósofo de la ciencia", icon: "🤔", color: "#F59E0B",
      questions: [
        { q: "¿Puede un LLM 'saber nadar'?", opts: ["Sí, si leyó todo Wikipedia sobre natación", "No, le falta procedural y participatory knowing encarnado", "Solo si es un modelo multimodal", "Depende de la temperatura del sampling"], correct: 1, explain: "Saber SOBRE algo no es SABER algo. La IA se queda en lo propositional." },
        { q: "¿Qué es la 'relevance realization' en tu contexto?", opts: ["Saber qué variables importan en un mar de ruido estadístico", "Darse cuenta de que la tesis no tiene sentido", "Lograr que el PDF pese menos de 10MB", "Publicar en una revista Q1"], correct: 0, explain: "Es el proceso cognitivo de filtrar la relevancia en el infinito." },
        { q: "¿Cuál es el riesgo de la augmented intelligence?", opts: ["Que Skynet nos domine", "Delegar la responsabilidad ética al algoritmo", "Que se acaben las suscripciones a ChatGPT", "Perder los archivos .docx"], correct: 1, explain: "La IA asiste, pero el investigador es el responsable último." },
      ],
    },
  ],
  bonusTitle: "Data Scientist Elite",
  bonusText: "Has respondido sin una sola duda. El comité te ofrece una beca post-doc (imaginaria). +50 CD."
};

// ─── Nivel 6: El Laberinto Metodológico ──────────────────────
/** Dimensiones del laberinto del Nivel 6. */
export const MAZE_ROWS = 19;
export const MAZE_COLS = 19;

/**
 * @typedef {Object} MazeQuestion
 * @property {number} r        - Fila donde aparece la pregunta
 * @property {number} c        - Columna donde aparece la pregunta
 * @property {string} question - Dilema metodológico
 * @property {{left:string, right:string}} paths - Descripción de cada camino
 * @property {'left'|'right'} better - Camino metodológicamente superior
 * @property {string} explain  - Justificación de la elección óptima
 */

/** Preguntas en bifurcaciones del laberinto. */
export const MAZE_QUESTIONS = [
  { r: 4, c: 9, question: "¿Qué tipo de datos garantizan validez cultural?", paths: { left: "Big Data anglosajón", right: "Codesign comunitario" }, better: "right", explain: "El codesign aporta participatory knowing, vital para la validez cultural. El Big Data suele ser 'humo' si no está contextualizado." },
  { r: 9, c: 4, question: "¿Cómo tratarías las 'correlaciones espurias'?", paths: { left: "Ignorarlas si p < 0.05", right: "Aplicar SeRA (Corrección)" }, better: "right", explain: "Un p-valor bajo no quita lo espurio. SeRA es la herramienta metodológica correcta." },
  { r: 14, c: 9, question: "¿Qué priorizarías en la codificación de video?", paths: { left: "Velocidad de la IA cloud", right: "Privacidad y Calibración Offline" }, better: "right", explain: "La IA offline-first (GABRIEL) es ética y factible en LMIC. La nube es un riesgo de seguridad innecesario." },
];

/** V2: Blind Coding Logic Markers */
export const BLIND_CODING_MARKERS = [
  { r: 2, c: 2, label: "Variable ciega A" },
  { r: 16, c: 16, label: "Variable ciega B" },
  { r: 2, c: 16, label: "Control de sesgo" }
];

// ─── Nivel 7: La Recolección de Datos ────────────────────────
/**
 * @typedef {Object} StudyResource
 * @property {string}  id          - Identificador único
 * @property {string}  name        - Nombre del recurso
 * @property {string}  icon        - Emoji
 * @property {number}  base        - Costo en fichas por unidad
 * @property {number}  max         - Cantidad máxima que se puede comprar
 * @property {string}  desc        - Descripción para el jugador
 * @property {boolean} [required]  - Si es obligatorio para pasar
 * @property {boolean} [ethical]   - Si aporta puntos de equidad/ética
 */

/** Recursos disponibles para diseñar el estudio (Nivel 7). */
export const L7_DATA = {
  budget: 100,
  /** @type {StudyResource[]} */
  resources: [
    { id: "participants", name: "Familias participantes", icon: "👨‍👩‍👧", base: 5, max: 4, desc: "Cada unidad = 5 familias. Más participantes = mayor validez externa. Mínimo recomendado: 2 unidades (10 familias).", ethical: false },
    { id: "recording", name: "Equipo de grabación de video", icon: "📹", base: 15, max: 2, desc: "Cámara + micrófono + software. Sin esto no hay datos. Necesario al menos 1 unidad.", required: true, ethical: false },
    { id: "analysis_human", name: "Tiempo de codificación humana", icon: "👁️", base: 8, max: 4, desc: "Cada unidad = 20 horas de codificador entrenado. Lento pero gold standard. Combinar con IA reduce este costo.", ethical: false },
    { id: "ai_offline", name: "Pipeline IA offline-first (GABRIEL)", icon: "🤖", base: 10, max: 1, desc: "Una sola unidad. IA que funciona sin internet, auditable, equity-first. Más lento de implementar, más ético y factible en LMIC.", ethical: true },
    { id: "ai_cloud", name: "IA cloud-based (API externa)", icon: "☁️", base: 5, max: 2, desc: "Rápido y potente. Requiere internet estable —raro en contextos rurales LMIC. Datos salen del contexto local: riesgo de privacidad.", ethical: false },
    { id: "consent", name: "Protocolo de consentimiento informado", icon: "📋", base: 3, max: 1, desc: "Obligatorio. Sin esto el estudio es inético. Costo bajo, valor alto.", required: true, ethical: true },
    { id: "training", name: "Entrenamiento de codificadores", icon: "🎓", base: 7, max: 2, desc: "Para garantizar confiabilidad inter-rater. Necesario si usás codificación humana.", ethical: false },
    { id: "community", name: "Consulta comunitaria / codesign", icon: "🌍", base: 8, max: 1, desc: "Equity-first: involucrar a las comunidades en el diseño. Transforma propositional en participatory knowing. Mejora la validez cultural.", ethical: true },
  ],
  /**
   * Calcula la puntuación del diseño del estudio según criterios
   * de ética, validez científica y factibilidad en LMIC.
   *
   * @param {Array<{id:string, qty:number}>} cart - Recursos seleccionados
   * @returns {{ score: number, notes: string[], breakdown: Object, pass: boolean }}
   */
  scoreStudy(cart) {
    let eth = 0, val = 0, feas = 0;
    const notes = [];
    const ids = cart.map((c) => c.id);
    const consent = ids.includes("consent");
    const recording = ids.includes("recording");
    const participants = cart.find((c) => c.id === "participants");
    const hasOffline = ids.includes("ai_offline");
    const hasCloud = ids.includes("ai_cloud");
    const hasHuman = ids.includes("analysis_human");
    const hasComm = ids.includes("community");

    if (!consent) { notes.push("⚠️ Sin consentimiento informado el estudio es inético."); eth -= 30; }
    else { eth += 20; }

    if (!recording) { notes.push("⚠️ Sin grabación no hay datos."); feas -= 20; }
    else { feas += 10; }

    if (!participants || participants.qty < 2) { notes.push("⚠️ Muestra insuficiente para generalizar."); }
    else { val += 15; }

    if (hasOffline) { eth += 15; feas += 15; notes.push("✓ GABRIEL offline-first: ético y factible en LMIC."); }
    if (hasCloud && !hasOffline) { eth -= 10; feas -= 10; notes.push("⚠️ IA cloud en LMIC: riesgo de conectividad y privacidad."); }
    if (hasHuman) { val += 10; }
    if (hasOffline && hasHuman) { val += 10; notes.push("✓ Combinación IA + humano: robustez metodológica."); }
    if (hasComm) { eth += 20; val += 5; notes.push("✓ Codesign comunitario: participatory knowing aplicado."); }

    const score = Math.max(0, Math.min(100, eth + val + feas + 40));
    return { score, notes, breakdown: { ética: Math.max(0, eth + 20), validez: Math.max(0, val + 10), factibilidad: Math.max(0, feas + 10) }, pass: score >= 60 };
  },
};

// ─── Nivel 8: La Noche Antes del Deadline ────────────────────
/**
 * @typedef {Object} TypingWord
 * @property {string}  text     - Texto a tipear o ignorar
 * @property {boolean} academic - Si es fragmento académico (true) o distractor (false)
 */

/** Fragmentos académicos y distractores para el typing game. */
export const L8_DATA = {
  minAccuracy: 70, // % mínimo para pasar
  maxAttempts: 3,
  timePerRound: 90, // segundos
  /** @type {TypingWord[]} */
  words: [
    { text: "gradient of inference", academic: true },
    { text: "non-human rater", academic: true },
    { text: "equity-first design", academic: true },
    { text: "relevance realization", academic: true },
    { text: "participatory knowing", academic: true },
    { text: "scaffolding parental", academic: true },
    { text: "modelos de lenguaje masivos", academic: true },
    { text: "arquitectura cognitiva híbrida", academic: true },
    { text: "corrección de correlaciones espurias", academic: true },
    { text: "cognición embodied y enacted", academic: true },
    { text: "validación inter-rater", academic: true },
    { text: "offline-first pipeline", academic: true },
    { text: "algorithmic bias audit", academic: true },
    { text: "contextos LMIC", academic: true },
    // Distractores (¡NO TIPEAR!)
    { text: "Netflix: ¿Seguís ahí?", academic: false },
    { text: "WhatsApp: 50 mensajes del grupo de la familia", academic: false },
    { text: "TikTok: 'Este video te cambiará la vida'", academic: false },
    { text: "Instagram: Alguien que no conocés subió una story", academic: false },
    { text: "Amazon: Tu pedido llega hoy (o no)", academic: false },
    { text: "Uber Eats: 20% off en donuts", academic: false },
  ],
  burnoutPenalty: 5, // CD perdidos por cada distractor tipeado
};

// ─── Nivel 9: La Revisión por Pares ──────────────────────────
/**
 * @typedef {Object} ArticleError
 * @property {string}   id               - Identificador del error
 * @property {string}   pos              - Marcador en el texto (e.g., [ERROR-1])
 * @property {string}   label            - Etiqueta descriptiva del error
 * @property {string[]} correct_keywords - Palabras clave que validan la corrección
 * @property {string}   explanation      - Explicación oficial del error
 */

/** Artículo con errores + definición de cada error para el Nivel 9. */
export const L9_DATA = {
  minErrorsToFind: 5,
  minWordsPerCorrection: 15,
  minCorrectionsToPass: 3,
  smokeKeywords: ["obvio", "tiene sentido", "es evidente", "inteligencia generativa superior", "como dice el prompt", "como modelo de lenguaje", "chatgpt"],
  revisor2Sarcasm: "Su análisis demuestra una alarmante falta de rigor metodológico. Rechazado.",
  article: `Inteligencia Artificial en Educación Superior: Promesas y Realidades

La inteligencia artificial ha transformado completamente la educación superior en los últimos cinco años. Los modelos de lenguaje masivos como GPT-4 ya pueden reemplazar a psicólogos educativos en la evaluación de estudiantes [ERROR-1], dado que han demostrado capacidad para comprender genuinamente el estado emocional de una persona a través del texto [ERROR-2]. Esto se debe a que las redes neuronales profundas han superado el 'Frame Problem' al poder calcular dinámicamente todas las consecuencias posibles de una acción en tiempo real [ERROR-8].

En términos metodológicos, cualquier correlación encontrada entre variables educativas y uso de IA debe interpretarse como evidencia de causalidad [ERROR-3]. Los estudios con muestras de universidades estadounidenses generalizan directamente a contextos latinoamericanos sin necesidad de adaptación cultural [ERROR-4].

Desde la perspectiva de Vervaeke, los LLMs poseen los cuatro tipos de conocimiento —propositional, procedural, perspectival y participatory— porque han sido entrenados con millones de textos que describen todos estos tipos de conocimiento [ERROR-5]. Su comprensión de diferentes culturas es neutral y objetiva. De hecho, los algoritmos operan en un vacío semántico donde la 'Relevance Realization' se reduce a un simple cálculo probabilístico que descarta la cognición situada [ERROR-9].

Los sesgos culturales en los sistemas de IA son un problema menor y técnico de calibración de datos [ERROR-6] que no afecta la validez de los resultados en contextos de bajos recursos. Además, el diseño de IA para evaluación psicológica no requiere involucrar a las comunidades afectadas, ya que los expertos técnicos conocen mejor sus necesidades [ERROR-7].

En conclusión, la IA representa el futuro inevitable de la evaluación educativa y psicológica. Vygotsky, de haber vivido hoy, probablemente hubiera considerado ChatGPT como el scaffolder ideal para todos los contextos educativos.`,
  /** @type {ArticleError[]} */
  errors: [
    { id: "e1", pos: "[ERROR-1]", label: "Error 1: Reemplazo Profesional", correct_keywords: ["non-human rater", "augmented", "asistir", "complementar"], explanation: "La IA no reemplaza psicólogos; los asiste como non-human rater." },
    { id: "e2", pos: "[ERROR-2]", label: "Error 2: Comprensión Emocional", correct_keywords: ["texto", "estadístico", "sin cuerpo", "simular"], explanation: "Los LLMs no comprenden; simulan patrones basados en datos de entrenamiento." },
    { id: "e3", pos: "[ERROR-3]", label: "Error 3: Causalidad Espuria", correct_keywords: ["SeRA", "espuria", "correlación"], explanation: "Toda correlación en IA debe ser auditada por SeRA para evitar sesgos espurios." },
    { id: "e4", pos: "[ERROR-4]", label: "Error 4: Universalidad Anglosajona", correct_keywords: ["cultural", "lmic", "latinoamér", "contexto"], explanation: "Los modelos requieren calibración cultural para ser válidos en contextos LMIC." },
    { id: "e5", pos: "[ERROR-5]", label: "Error 5: Omnisciencia de Vervaeke", correct_keywords: ["participatory", "embodied", "no tiene", "co-participación"], explanation: "La IA tiene propositional knowing, pero le falta el participatory/embodied knowing." },
    { id: "e6", pos: "[ERROR-6]", label: "Error 6: Minimización del Sesgo", correct_keywords: ["ético", "central", "equidad", "justicia"], explanation: "El sesgo no es un error de código; es un fallo ético y metodológico central." },
    { id: "e7", pos: "[ERROR-7]", label: "Error 7: Diseño Top-Down", correct_keywords: ["codesign", "comunidad", "participatory", "involucrar"], explanation: "El equity-first design requiere involucrar a las comunidades (participatory knowing)." },
    { id: "e8", pos: "[ERROR-8]", label: "Error 8: Mito del Frame Problem Resuelto", correct_keywords: ["ilusion", "estadistico", "frame problem", "no han superado", "loro estocástico"], explanation: "Mito. Los LLM no resuelven el Frame Problem, operan bajo inducción estadística ignorando qué no cambia en el mundo real." },
    { id: "e9", pos: "[ERROR-9]", label: "Error 9: Reduccionismo de Relevance Realization", correct_keywords: ["relevance realization", "corporal", "embodied", "no es", "infinito"], explanation: "Relevance Realization requiere cuerpos biológicos lidiando con fines en el entorno físico, no se reduce a algoritmos." },
  ],
  /** V2: Comentarios del Revisor 2 (Distractores que bajan puntos) */
  revisor2: [
    "¿Y dónde está la cita a mi tesis de 1984?",
    "Falta un análisis de componentes principales en el abstract.",
    "El color de la gráfica no es lo suficientemente académico.",
    "Sugiero usar Comic Sans para los anexos (sarcasmo)."
  ]
};

// ─── Nivel 10: La Defensa ─────────────────────────────────────
/**
 * @typedef {Object} DefenseQuestion
 * @property {string}   id           - Identificador
 * @property {string}   committee    - Nombre del evaluador que pregunta
 * @property {string}   text         - Enunciado de la pregunta abierta
 * @property {string[]} keywords     - Palabras clave que validan la respuesta
 * @property {number}   [minKeywords] - Mínimo de keywords requeridas (default 2)
 */

/** Preguntas abiertas de la defensa final (Nivel 10). */
export const L10_DATA = {
  minWordsPerAnswer: 30,
  totalMinWords: 60,
  /** @type {DefenseQuestion[]} */
  questions: [
    {
      id: "q1",
      committee: "Dr. Escéptico",
      text: "¿Puede la IA resolver el 'Frame Problem' y experimentar 'Relevance Realization' de la misma manera que un niño que juega con bloques? Justifique teóricamente.",
      keywords: ["participatory", "embodied", "enacted", "vervaeke", "comprensión", "frame problem", "relevance realization", "cuerpo", "no puede", "limitación", "texto", "patrones", "loro estocástico"],
      minKeywords: 2,
    },
    {
      id: "q2",
      committee: "Dra. Constructa",
      text: "¿Qué significa 'augmented intelligence' y por qué importa la distinción con 'artificial intelligence' en contextos latinoamericanos?",
      keywords: ["augmented", "aumentada", "humano", "asistir", "complementar", "reemplazar", "lmic", "latinoamér", "equity", "equidad", "sesgos", "non-human rater", "cultural", "comunidad", "offline", "gabriel"],
      minKeywords: 2,
    },
    {
      id: "q3",
      committee: "Dr. Número",
      text: "¿Qué tipo de conocimiento de Vervaeke cree que ha adquirido la IA y de cuál carece inherentemente? ¿Por qué?",
      keywords: ["propositional", "procedural", "perspectival", "participatory", "vervaeke", "conocimiento", "carece", "cuerpo"],
      minKeywords: 2,
    }
  ],
  secretQuestion: {
    id: "secret",
    committee: "La Mamá (Desde Barranquilla)",
    text: "Pregunta Final: 'Mijo/a, una pregunta, ¿entonces la computadora esa inteligente ya le hizo la tesis o usted todavía tiene que seguir leyendo esos libros?'",
    keywords: ["herramienta", "autoría", "responsabilidad", "non-human rater", "esfuerzo", "yo hice", "valida", "augmented", "no hace", "ayuda"],
    minKeywords: 2,
  },
  bonusHonorary: "Doctorado Honoris Causa por Resiliencia Extrema"
};
