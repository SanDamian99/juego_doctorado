/**
 * sideQuestData.js — La Tesis Infinita
 * ==========================================
 * Datos de las misiones secundarias (Side Quests).
 *
 * @module config/sideQuestData
 */

export const SIDE_QUESTS = [
    {
        id: 'sq_01',
        title: 'El Paper Fantasma 📊',
        appearsAtLevel: 3,
        difficulty: 'intermediate',
        topic: 'data_science',
        creditsReward: 100,
        estimatedTime: '10 min',
        description: 'Encuentra 3 anomalías estadísticas en un dataset sospechoso.',
        content: {
            rows: [
                { id: 1, piccolo: 30, ai: 31, ses: 'low', n: 45 },
                { id: 2, piccolo: 12, ai: 14, ses: 'low', n: 45 },
                { id: 3, piccolo: 40, ai: 39, ses: 'high', n: 45 },
                { id: 4, piccolo: 28, ai: 27, ses: 'medium', n: 45 },
                { id: 5, piccolo: 15, ai: 15, ses: 'low', n: 45 },
                { id: 6, piccolo: 33, ai: 35, ses: 'medium', n: 45 },
                { id: 7, piccolo: 22, ai: 22, ses: 'medium', n: 45 },
                { id: 8, piccolo: { value: 99.9, error: 'outlier' }, ai: 18, ses: 'low', n: 45 }, // Anomalía 1: Outlier extremo (media vs mediana)
                { id: 9, piccolo: 31, ai: 31, ses: 'medium', p: 0.049, n: 45 }, // Anomalía 2: p-value sospechoso
                { id: 10, piccolo: 27, ai: 28, ses: 'high', n: 43 }, // Anomalía 3: n inconsistente (43 vs 45)
            ]
        }
    },
    {
        id: 'sq_02',
        title: 'El Algoritmo de la Abuela 🤖',
        appearsAtLevel: 4,
        difficulty: 'advanced',
        topic: 'ai',
        creditsReward: 150,
        estimatedTime: '12 min',
        description: 'Diseña un pipeline de IA ético para explicarle a tu abuela.',
        content: {
            blocks: [
                { id: 'b1', type: 'input', label: 'Video de interacción' },
                { id: 'b2', type: 'model', label: 'Detección Facial de Emoción' },
                { id: 'b3', type: 'ethics', label: 'Consentimiento del Cuidador' },
                { id: 'b4', type: 'ethics', label: 'Calibración Cultural' },
                { id: 'b5', type: 'output', label: 'Score de Scaffolding' },
            ]
        }
    },
    {
        id: 'sq_03',
        title: 'La Terminal Olvidada 💻',
        appearsAtLevel: 5,
        difficulty: 'advanced',
        topic: 'dev',
        creditsReward: 150,
        estimatedTime: '15 min',
        description: 'Limpia un JSON corrupto mediante comandos de terminal.',
        content: {
            data: [
                { id: 1, age: 34, ses: 'low', piccolo: 28, ai: 31 },
                { id: 2, age: 27, ses: 'medium', piccolo: null, ai: 35 }, // Error
                { id: 3, age: 41, ses: 'high', piccolo: 40, ai: 38 },
            ]
        }
    },
    {
        id: 'sq_04',
        title: 'El Sesgo Invisible 🔍',
        appearsAtLevel: 7,
        difficulty: 'advanced',
        topic: 'ai_cognition',
        creditsReward: 120,
        estimatedTime: '12 min',
        description: 'Detecta sesgos culturales en justificaciones de IA.',
        content: {
            cases: [
                { id: 'c1', text: 'El cuidador no hace contacto visual directo, lo que indica baja sintonía.', biased: true, reason: 'En muchas culturas, el contacto visual directo es signo de falta de respeto.' },
                { id: 'c2', text: 'La madre habla poco, penalizando el desarrollo del lenguaje.', biased: true, reason: 'Ignora estilos de crianza más kinestésicos o centrados en la acción.' }
            ]
        }
    },
    {
        id: 'sq_05',
        title: 'Seis Meses Haciéndome el Loco 📖',
        appearsAtLevel: 8,
        difficulty: 'basic',
        topic: 'metacognition',
        creditsReward: 80,
        estimatedTime: '8 min',
        description: 'Una pausa reflexiva sobre tu viaje doctoral.',
        content: {
            milestones: [
                { mes: 1, q: '¿Qué creías que ibas a descubrir cuando empezaste?' },
                { mes: 6, q: '¿Cuál fue el momento en que pensaste que esto no era para vos?' },
                { mes: 12, q: '¿Qué concepto o idea cambió completamente tu forma de ver tu tema?' },
                { mes: 18, q: '¿A quién le explicarías tu tesis si tuvieras que elegir una sola persona?' },
                { mes: 24, q: '¿Qué pregunta todavía no podés responder y por qué eso es bueno?' },
                { mes: 30, q: 'Si pudieras viajar en el tiempo y hablar con vos mismo del Mes 1, ¿qué le dirías?' },
            ]
        }
    },
    {
        id: 'sq_06',
        title: 'El Dilema del Trolley Doctoral 🚂',
        appearsAtLevel: 9,
        difficulty: 'intermediate',
        topic: 'ethics',
        creditsReward: 100,
        estimatedTime: '10 min',
        description: 'Resuelve dilemas éticos sin respuestas fáciles.',
        content: {
            dilemmas: [
                { id: 'd1', q: '¿Reportas negligencia detectada por IA automáticamente o esperas validación humana?', response: 'Validación humana' }
            ]
        }
    }
];
