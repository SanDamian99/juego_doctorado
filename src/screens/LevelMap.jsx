/**
 * LevelMap.jsx — La Tesis Infinita
 * ============================================
 * Mapa visual del progreso doctoral.
 *
 * @module screens/LevelMap
 */
import { LEVELS } from '../config/levels.js';

/**
 * @param {Object}   props
 * @param {number}   props.currentLevel    - Nivel actualmente disponible
 * @param {number[]} props.completedLevels - IDs de niveles completados
 * @param {string}   props.player          - Nombre del jugador
 * @param {Function} props.onSelect        - Callback(levelId) al elegir un nivel
 */
export default function LevelMap({ currentLevel, completedLevels, player, onSelect }) {
    const completedSet = new Set(completedLevels);

    return (
        <main className="page-container--wide fade-in">
            <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', color: 'var(--amber)', marginBottom: '0.4rem' }}>La Tesis Infinita</h1>
                <p style={{ color: 'var(--muted)', fontStyle: 'italic' }}>Bienvenido/a, {player}. Tu camino doctoral te espera.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {LEVELS.map((level) => {
                    const done = completedSet.has(level.id);
                    const active = level.id === currentLevel;
                    const locked = level.id > currentLevel;
                    return (
                        <article
                            key={level.id}
                            className="card"
                            style={{ border: `1px solid ${done ? 'var(--green)' : active ? 'var(--amber)' : 'var(--border)'}`, cursor: locked ? 'default' : 'pointer', opacity: locked ? 0.5 : 1, transition: 'all 0.2s' }}
                            onClick={() => !locked && onSelect(level.id)}
                            role={locked ? 'article' : 'button'}
                            tabIndex={locked ? -1 : 0}
                            onKeyDown={(e) => !locked && e.key === 'Enter' && onSelect(level.id)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                <div className={`level-dot ${done ? 'level-dot--done' : active ? 'level-dot--active' : 'level-dot--locked'}`} aria-hidden="true">
                                    {done ? '✅' : level.icon}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: done ? 'var(--green)' : active ? 'var(--amber)' : 'var(--muted)', marginBottom: '0.2rem' }}>
                                        {done ? '✓ Completado' : active ? '▶ Disponible' : '🔒 Bloqueado'}
                                    </div>
                                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.92rem' }}>{level.id}. {level.title}</div>
                                    <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                                        <span className={`badge ${level.type === 'well' ? 'badge-indigo' : 'badge-amber'}`}>{level.type === 'well' ? 'Well-defined' : 'Ill-defined'}</span>
                                        <span className="badge badge-muted">~{level.duration} min</span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            <footer style={{ textAlign: 'center' }}>
                <div className="progress-bar" style={{ maxWidth: 400, margin: '0 auto 0.75rem' }}>
                    <div className="progress-fill" style={{ width: `${(completedLevels.length / 10) * 100}%` }} />
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{completedLevels.length}/10 niveles completados</p>
            </footer>
        </main>
    );
}
