/**
 * ActivityScreen.jsx — La Tesis Infinita
 * ============================================
 * Actividad de Reflexión Literaria grupal.
 * Tres textos para reflexionar sobre IA, comprensión y equidad.
 *
 * @module screens/ActivityScreen
 */

const GROUPS = [
    {
        num: 1, name: 'El Golem', author: 'Leyenda judía / Gershom Scholem',
        icon: '🏺', color: '#F59E0B', rgb: '245,158,11',
        desc: 'La creación de un gigante de barro animado mediante la inscripción de "Emeth" (Verdad) en su frente.',
        context: 'Folclore judío de Praga, siglo XVI. ~15 min de lectura.',
        questions: [
            '¿Qué sucede cuando se borra una letra de "Emeth" y queda "Meth" (Muerte)? ¿Qué nos dice sobre el poder del lenguaje en los sistemas de IA?',
            'El Golem obedece literalmente. ¿Qué paralelos ven con las limitaciones de los LLM para comprender intención vs. instrucción literal?',
            '¿Qué tipo de conocimiento de Vervaeke le falta al Golem? ¿Por qué?',
        ],
    },
    {
        num: 2, name: 'Der Sandmann — El hombre de arena', author: 'E.T.A. Hoffmann (1816)',
        icon: '🤖', color: '#6366F1', rgb: '99,102,241',
        desc: 'Un joven se enamora de Olimpia, una mujer que solo dice "¡Ah, ah!", para descubrir que es un mecanismo de relojería.',
        context: 'Romanticismo alemán / literatura gótica. Episodio central: el autómata Olimpia. ~20 min de lectura.',
        questions: [
            'Hoffmann sugiere que la imitación tiene éxito porque el observador quiere ser engañado. ¿Cómo se relaciona con nuestra interacción con chatbots?',
            '¿Qué es más revelador: las limitaciones de Olimpia o la disposición de Nathanael a ignorarlas? ¿Qué dice sobre el "calibrated trust"?',
            'Si Olimpia pasara un test de Turing hoy, ¿significaría que comprende? Argumenten con los 4 tipos de conocimiento de Vervaeke.',
        ],
    },
    {
        num: 3, name: 'La última pregunta', author: 'Isaac Asimov (1956)',
        icon: '🌌', color: '#10B981', rgb: '16,185,129',
        desc: 'A lo largo de trillones de años, la humanidad le hace la misma pregunta a una supercomputadora: ¿puede revertirse la entropía?',
        context: 'Ciencia ficción clásica. El cuento favorito de Asimov. ~15 min de lectura.',
        questions: [
            'Asimov muestra la IA desde asistente técnico hasta entidad cuasi-divina. ¿Dónde están los LLMs actuales en esa escala?',
            'La IA del cuento trasciende a sus creadores. ¿Es una aspiración legítima o una confusión entre tipos de inteligencia? Usen "augmented intelligence".',
            '¿Qué relación ven entre la entropía del cuento y la "relevance realization" de Vervaeke?',
        ],
    },
];

/** @param {{ onBack: Function }} props */
export default function ActivityScreen({ onBack }) {
    return (
        <main className="page-container--wide fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.75rem', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--amber)', fontSize: '1.4rem', marginBottom: '0.3rem' }}>Actividad de Reflexión Literaria</h2>
                    <p style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: '0.95rem' }}>Tres espejos para mirarnos en la máquina</p>
                </div>
                <button className="btn btn-ghost" onClick={onBack} aria-label="Volver">← Volver</button>
            </div>

            <div className="card card--info" style={{ marginBottom: '1.75rem' }}>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>📋 Instrucciones:</p>
                <p style={{ lineHeight: 1.8, color: 'var(--muted)', fontSize: '0.92rem' }}>
                    Divídanse en 3 grupos. Cada grupo lee <strong style={{ color: 'var(--text)' }}>UN texto</strong> y prepara una reflexión de 10–15 minutos.
                    Luego, 10–15 min por grupo para compartir. <strong style={{ color: 'var(--amber)' }}>Regla de oro:</strong> no hay respuestas correctas, hay argumentos mejores y peores.
                </p>
            </div>

            {GROUPS.map((g) => (
                <article key={g.num} className="card" style={{ marginBottom: '1.5rem', borderColor: `rgba(${g.rgb},.35)` }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.1rem' }}>
                        <div style={{ width: 52, height: 52, borderRadius: '50%', background: `rgba(${g.rgb},.12)`, border: `2px solid ${g.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', flexShrink: 0 }} aria-hidden="true">
                            {g.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: g.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>Grupo {g.num}</div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '0.15rem' }}>{g.name}</h3>
                            <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{g.author}</p>
                        </div>
                    </div>

                    <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-md)', padding: '0.9rem 1rem', marginBottom: '1rem' }}>
                        <p style={{ fontStyle: 'italic', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{g.desc}</p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{g.context}</p>
                    </div>

                    <p style={{ fontWeight: 700, fontSize: '0.83rem', color: g.color, marginBottom: '0.65rem' }}>💬 Preguntas para la discusión:</p>
                    <ol style={{ paddingLeft: '1.1rem', display: 'grid', gap: '0.65rem' }}>
                        {g.questions.map((q, i) => (
                            <li key={i} style={{ lineHeight: 1.7, fontSize: '0.88rem' }}>{q}</li>
                        ))}
                    </ol>
                </article>
            ))}

            <blockquote className="card" style={{ textAlign: 'center', background: 'var(--green-dim)', borderColor: 'rgba(16,185,129,.25)' }}>
                <p className="narrative" style={{ color: 'var(--muted)' }}>
                    "No hay respuestas correctas. Hay argumentos mejores y peores. Y la diferencia entre leer sobre el Golem y haber jugado La Tesis Infinita es exactamente la diferencia que Vervaeke ve entre propositional knowing y participatory knowing."
                </p>
            </blockquote>
        </main>
    );
}
