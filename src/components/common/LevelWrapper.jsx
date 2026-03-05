/**
 * LevelWrapper.jsx — La Tesis Infinita
 * ==============================================
 * Contenedor estándar para todos los niveles del juego.
 * Renderiza el encabezado del nivel (ícono, badges, título)
 * y el área de contenido del puzzle.
 *
 * @module components/common/LevelWrapper
 */

/**
 * Envuelve el contenido de un nivel con su encabezado estándar.
 *
 * @param {Object}         props
 * @param {number}         props.num      - Número de nivel (1–10)
 * @param {string}         props.title    - Título del nivel
 * @param {string}         props.icon     - Emoji del nivel
 * @param {'well'|'ill'}   props.type     - Tipo de problema
 * @param {number}         props.duration - Duración estimada en minutos
 * @param {React.ReactNode} props.children - Contenido del puzzle
 */
export default function LevelWrapper({ num, title, icon, type, duration, children }) {
    return (
        <article className="page-container fade-in" aria-label={`Nivel ${num}: ${title}`}>
            {/* ── Encabezado del nivel ── */}
            <header style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '2.2rem', lineHeight: 1, flexShrink: 0 }} aria-hidden="true">
                    {icon}
                </span>
                <div>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                        <span className="badge badge-amber">Nivel {num}</span>
                        <span className={`badge ${type === 'well' ? 'badge-indigo' : 'badge-amber'}`}>
                            {type === 'well' ? 'Well-defined' : 'Ill-defined'}
                        </span>
                        <span className="badge badge-muted">~{duration} min</span>
                    </div>
                    <h2 style={{ fontSize: '1.3rem', lineHeight: 1.25 }}>{title}</h2>
                </div>
            </header>

            {/* ── Contenido del puzzle ── */}
            {children}
        </article>
    );
}
