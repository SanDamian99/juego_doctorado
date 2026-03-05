/**
 * Transition.jsx — La Tesis Infinita
 * ==========================================
 * Pantalla de transición entre niveles.
 * Muestra la narrativa que contextualiza el siguiente desafío.
 *
 * @module components/common/Transition
 */

import { LEVELS } from '../../config/levels.js';

/**
 * Pantalla de transición entre niveles con narrativa y botón de avance.
 *
 * @param {Object}   props
 * @param {string}   props.narrative  - Texto narrativo de transición
 * @param {number}   props.fromLevel  - Número del nivel que se acaba de completar
 * @param {number}   props.nextLevel  - Número del nivel al que se va
 * @param {Function} props.onNext     - Callback al hacer clic en "Continuar"
 */
export default function Transition({ narrative, fromLevel, nextLevel, onNext }) {
    const nextMeta = LEVELS.find((l) => l.id === nextLevel);
    const icon = LEVELS.find((l) => l.id === fromLevel)?.icon ?? '📖';

    return (
        <section
            className="fade-in"
            style={{ maxWidth: 640, margin: '3rem auto', padding: '0 1rem', textAlign: 'center' }}
            aria-label="Transición entre niveles"
        >
            {/* Ícono del nivel completado */}
            <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }} aria-hidden="true">
                {icon}
            </div>

            {/* Narrativa de transición */}
            <blockquote
                className="card"
                style={{ marginBottom: '2rem', textAlign: 'left' }}
                cite="La Tesis Infinita"
            >
                <p className="narrative narrative--large" style={{ marginBottom: '1rem' }}>
                    "{narrative}"
                </p>
                <footer style={{ textAlign: 'right' }}>
                    <cite
                        style={{ color: 'var(--amber)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontStyle: 'normal' }}
                    >
                        — Narrador de La Tesis Infinita
                    </cite>
                </footer>
            </blockquote>

            {/* Botón de avance */}
            <button
                className="btn btn-primary btn--lg pulse"
                onClick={onNext}
                aria-label={`Ir al Nivel ${nextLevel}: ${nextMeta?.title}`}
            >
                {nextMeta ? `Ir al Nivel ${nextLevel}: ${nextMeta.title} →` : 'Continuar →'}
            </button>
        </section>
    );
}
