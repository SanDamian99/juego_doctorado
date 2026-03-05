/**
 * IntroScreen.jsx — La Tesis Infinita
 * ============================================
 * Pantalla de bienvenida. Recibe el nombre del jugador
 * y dispara el inicio del juego.
 *
 * @module screens/IntroScreen
 */
import { useState } from 'react';
import { NARRATIVES } from '../config/narratives.js';

/**
 * @param {Object}   props
 * @param {Function} props.onStart - Callback(playerName:string) al iniciar
 */
export default function IntroScreen({ onStart, onCheckpoint }) {
    const [name, setName] = useState('');
    const [showCheckpoint, setShowCheckpoint] = useState(false);
    const [checkpointCode, setCheckpointCode] = useState('');

    const handleStart = () => {
        const trimmed = name.trim();
        if (trimmed) onStart(trimmed);
    };

    return (
        <main className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '3rem 1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }} aria-hidden="true">📚</div>

            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--amber)', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                La Tesis Infinita
            </h1>

            <p style={{ color: 'var(--amber)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', marginBottom: '1.75rem' }}>
                Escape Room Doctoral · 10 Niveles · ~2 Horas
            </p>

            {/* Cita narrativa */}
            <blockquote className="card" style={{ marginBottom: '1.75rem', textAlign: 'left' }} cite="La Tesis Infinita">
                <p className="narrative">{NARRATIVES.intro}</p>
                <footer style={{ marginTop: '1rem', textAlign: 'right' }}>
                    <cite style={{ color: 'var(--amber)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontStyle: 'normal' }}>
                        — Narrador de La Tesis Infinita
                    </cite>
                </footer>
            </blockquote>

            {/* Resumen de features */}
            <div className="card" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', fontSize: '0.88rem' }}>
                    {[
                        ['🎯', '10 niveles', 'De la matrícula a la defensa'],
                        ['⏱', '~2 horas', 'Para completar el juego completo'],
                        ['🧠', 'Puzzle académico', 'IA, cognición y metodología'],
                        ['📖', 'Atentos a la historia', 'No se preocupen, no es Historia'],
                    ].map(([icon, label, sub]) => (
                        <div key={label} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '1.4rem', flexShrink: 0 }} aria-hidden="true">{icon}</span>
                            <div>
                                <div style={{ fontWeight: 600 }}>{label}</div>
                                <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginTop: '0.1rem' }}>{sub}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Ingreso de nombre */}
            <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
                <label htmlFor="player-name" style={{ display: 'block', color: 'var(--muted)', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                    ¿Tu nombre, doctorando/a?
                </label>
                <input
                    id="player-name"
                    className="input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                    placeholder="Ingresá tu nombre..."
                    style={{ fontSize: '1rem', padding: '0.8rem 1rem' }}
                    autoFocus
                    aria-describedby="name-hint"
                />
                <p id="name-hint" style={{ fontSize: '0.78rem', color: 'var(--subtle)', marginTop: '0.35rem' }}>
                    Aparecerá en tu diploma doctoral al final.
                </p>
            </div>

            <button
                className="btn btn-primary btn--full btn--lg pulse"
                disabled={!name.trim()}
                onClick={handleStart}
                aria-label="Iniciar el juego"
            >
                Matricularse en el doctorado →
            </button>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                {!showCheckpoint ? (
                    <button
                        className="btn btn-ghost text-zinc-500 text-xs uppercase font-bold tracking-widest border border-zinc-800"
                        onClick={() => setShowCheckpoint(true)}
                    >
                        Tengo un código de Checkpoint
                    </button>
                ) : (
                    <div className="bg-zinc-900 border border-amber-500/30 p-4 rounded-xl flex gap-2 animate-in slide-in-from-bottom-2">
                        <input
                            className="input w-full bg-zinc-950 border-zinc-800 font-mono text-center text-amber-500 placeholder-zinc-700"
                            placeholder="Ej: L5-COMITE"
                            value={checkpointCode}
                            onChange={e => setCheckpointCode(e.target.value.toUpperCase())}
                        />
                        <button
                            className="btn btn-secondary border-amber-500 text-amber-500"
                            disabled={!checkpointCode.trim()}
                            onClick={() => onCheckpoint(checkpointCode)}
                        >
                            Usar
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}
