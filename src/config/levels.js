/**
 * levels.js — La Tesis Infinita
 * =========================================
 * Metadatos estáticos de los 10 niveles del juego.
 *
 * Cada entrada define el identificador, título, ícono, tipo pedagógico
 * (well-defined o ill-defined) y duración estimada en minutos.
 *
 * Esta separación permite que componentes como LevelMap y LevelWrapper
 * consuman metadatos sin importar la lógica de cada nivel.
 *
 * @module config/levels
 */

/**
 * @typedef {Object} LevelMeta
 * @property {number}          id       - Número de nivel (1–10)
 * @property {string}          title    - Título del nivel
 * @property {string}          icon     - Emoji representativo
 * @property {'well'|'ill'}   type     - Tipo de problema: well-defined o ill-defined
 * @property {number}          duration - Duración estimada en minutos
 * @property {string}          hint1    - Primera pista (temática/vaga)
 * @property {string}          hint2    - Segunda pista (específica)
 */

/** @type {LevelMeta[]} */
export const LEVELS = [
    {
        id: 1, title: 'La Matrícula', icon: '📋', type: 'well', estimated: 5, baseCredits: 100, sideQuestId: null,
        hint1: 'La respuesta está en la "letra chica" del contrato de matrícula. Buscá algo que mencione "reglas" vs "patrones".',
        hint2: 'La IA simbólica trabaja con reglas explícitas (como un árbol de decisión). La IA generativa trabaja con patrones estadísticos que ni el modelo puede explicar completamente.',
    },
    {
        id: 2, title: 'El Seminario de las Siglas', icon: '🔤', type: 'well', estimated: 8, baseCredits: 100, sideQuestId: null,
        hint1: '"Mamba" tiene que ver con eficiencia en secuencias largas. Pensá en qué animal es ágil y eficiente.',
        hint2: 'SeRA = Spurious correlation Removal in Agents. Evita que la IA aprenda causas falsas de los datos de entrenamiento.',
    },
    {
        id: 3, title: 'La Búsqueda Bibliográfica', icon: '📚', type: 'well', estimated: 12, baseCredits: 150, sideQuestId: 'sq_01',
        hint1: 'Las palabras clave de la pregunta son: "modelos computacionales" + "procesos cognitivos". Buscá esas palabras o sus sinónimos.',
        hint2: 'Los 5 relevantes hablan de: (1) arquitecturas cognitivas, (2) relevance realization, (3) LLMs como evaluadores, (4) Mamba y cognición, (5) equidad en IA.',
    },
    {
        id: 4, title: 'El Marco Teórico', icon: '🏗️', type: 'well', estimated: 15, baseCredits: 150, sideQuestId: 'sq_02',
        hint1: 'Pensá en el orden de un argumento académico: problema → propuesta → complicación → solución → refinamiento → ética.',
        hint2: 'El orden: Vygotsky → PICCOLO → escala → promesa IA → sesgo → non-human rater → gradient of inference → equity-first.',
    },
    {
        id: 5, title: 'El Comité Evaluador', icon: '👩‍🏫', type: 'well', estimated: 15, baseCredits: 200, sideQuestId: 'sq_03',
        hint1: 'Los 4 tipos de Vervaeke: Propositional (QUÉ), Procedural (CÓMO), Perspectival (DESDE DÓNDE), Participatory (CON).',
        hint2: 'Tip para el Dr. Escéptico: si una opción dice "la IA puede hacerlo todo", desconfiá. Las respuestas correctas reconocen limitaciones genuinas.',
    },
    {
        id: 6, title: 'El Laberinto Metodológico', icon: '🌀', type: 'ill', estimated: 15, baseCredits: 200, sideQuestId: null,
        hint1: 'Usá las flechas del teclado para navegar. En cada bifurcación aparece una pregunta — elegí el camino más coherente con lo que aprendiste.',
        hint2: 'IA offline-first > cloud en LMIC. Diseño mixto > solo cualitativo. PICCOLO > entrevista libre no estructurada.',
    },
    {
        id: 7, title: 'La Recolección de Datos', icon: '💰', type: 'ill', estimated: 10, baseCredits: 150, sideQuestId: 'sq_04',
        hint1: 'Checklist mínimo: (1) consentimiento — obligatorio, (2) grabación — sin ella no hay datos, (3) mínimo 10 familias.',
        hint2: 'En contexto LMIC: IA offline-first (GABRIEL) es más factible que cloud. El codesign comunitario mejora la validez cultural.',
    },
    {
        id: 8, title: 'La Noche Antes del Deadline', icon: '⌨️', type: 'ill', estimated: 8, baseCredits: 150, sideQuestId: 'sq_05',
        hint1: 'Los fragmentos académicos son frases técnicas de tu área. Los distractores son todo lo que normalmente abrís a las 2 AM.',
        hint2: 'Querés los fragmentos sobre IA, cognición, diseño ético y scaffolding. Todo lo demás (mamá, Netflix, gato, pizza) lo dejás pasar.',
    },
    {
        id: 9, title: 'La Revisión por Pares', icon: '🔍', type: 'ill', estimated: 15, baseCredits: 200, sideQuestId: 'sq_06',
        hint1: 'Buscá 7 errores marcados como [ERROR-1] a [ERROR-7] en el texto. Para cada uno, explicá qué está mal usando conceptos del juego.',
        hint2: 'Errores frecuentes: confundir correlación con causalidad, atribuir a la IA comprensión genuina, ignorar equity-first, confundir "leer sobre X" con "saber X" según Vervaeke.',
    },
    {
        id: 10, title: 'La Defensa', icon: '🎓', type: 'ill', estimated: 15, baseCredits: 250, sideQuestId: null,
        hint1: 'Usá los términos del juego: gradient of inference, participatory knowing, equity-first, non-human rater, LMIC, augmented intelligence, cognición 4E.',
        hint2: 'No hay respuesta única. El sistema busca que uses los conceptos correctamente. Cuantos más conceptos precisos uses, mejor puntuación.',
    },
];

/**
 * Retorna los metadatos de un nivel por su ID (1-based).
 * @param {number} id
 * @returns {LevelMeta | undefined}
 */
export function getLevelMeta(id) {
    return LEVELS.find((l) => l.id === id);
}
