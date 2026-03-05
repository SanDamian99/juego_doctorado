/**
 * creditSystem.js — La Tesis Infinita
 * ==========================================
 * Lógica de economía, rangos y recompensas.
 *
 * @module config/creditSystem
 */

/**
 * @typedef {Object} DoctoralRank
 * @property {string} title  - Título del rango
 * @property {string} phrase - Frase humorística asociada
 * @property {number} min    - Créditos necesarios
 */

/** Rangos doctorales según Créditos Doctorales (CD) acumulados. */
export const RANKS = [
    { min: 900, title: 'Doctor Honoris Causa', phrase: 'Tu tesis es tan buena que el Rector la usa de posavasos (con respeto).' },
    { min: 800, title: 'Investigador Senior', phrase: 'Ya no preguntás, ahora dictás cátedra. El comité te teme.' },
    { min: 500, title: 'Candidato a Doctor', phrase: 'La luz al final del túnel no es un tren. Es la defensa.' },
    { min: 0, title: 'Estudiante Doctoral', phrase: 'Todavía tenés esperanza en los ojos. Disfrutala.' },
];

/**
 * Retorna el rango correspondiente a un puntaje dado.
 * @param {number} totalCredits 
 * @returns {DoctoralRank}
 */
export function getRank(totalCredits) {
    return RANKS.find(r => totalCredits >= r.min) || RANKS[RANKS.length - 1];
}

/** Precios de las pistas en Créditos Doctorales (CD). */
export const HINT_PRICES = {
    HINT_1: 10,
    HINT_2: 25,
    MEGA_HINT: 75
};

/**
 * Calcula los créditos otorgados al completar un nivel.
 * @param {Object} params
 * @param {number} params.baseCredits - Créditos base del nivel
 * @param {number} params.elapsed     - Tiempo real en segundos
 * @param {number} params.estimated   - Tiempo estimado en minutos
 * @param {number} params.hintsUsed   - Cantidad de pistas usadas
 * @param {number} params.attempts    - Intentos realizados
 * @returns {Object} Desglose de créditos ganados
 */
export function calculateLevelCredits({ baseCredits = 100, elapsed, estimated, hintsUsed, attempts }) {
    let bonus = 0;
    const details = [];

    // Bonus de velocidad: < 60% del tiempo estimado
    const estimatedSecs = estimated * 60;
    if (elapsed < estimatedSecs * 0.6) {
        bonus += 50;
        details.push({ label: 'Bonus de velocidad', value: 50 });
    }

    // Bonus sin pistas
    if (hintsUsed === 0) {
        bonus += 30;
        details.push({ label: 'Sin pistas', value: 30 });
    }

    // Bonus primer intento
    if (attempts === 1) {
        bonus += 20;
        details.push({ label: 'Primer intento', value: 20 });
    }

    return {
        base: baseCredits,
        bonus,
        total: baseCredits + bonus,
        details
    };
}

/**
 * Genera una mención honorífica basada en el estilo de juego.
 * @param {Object} stats
 * @returns {string}
 */
export function getHonoraryMention(stats) {
    const { sideQuests, hintsUsed, elapsed, totalLevels } = stats;

    if (sideQuests >= 5) return 'Mención en Investigación Obsesiva';
    if (hintsUsed <= 2) return 'Mención en Terquedad Académica';
    if (elapsed < totalLevels * 120) return 'Mención en Productividad Sospechosa';
    return 'Mención en Profundidad Existencial';
}
