/**
 * HintPanel.jsx — La Tesis Infinita
 * ==========================================
 * Panel deslizante lateral con pistas del nivel y notas libres.
 * Se abre desde el botón del Header.
 *
 * @module components/common/HintPanel
 */

import { HINT_PRICES } from '../../config/creditSystem.js';

/**
 * Panel de pistas y notas del jugador.
 *
 * @param {Object}   props
 * @param {boolean}  props.open       - Si el panel está visible
 * @param {Function} props.onClose    - Callback para cerrar
 * @param {string[]} props.hints      - Array de 2 pistas del nivel actual
 * @param {boolean[]} props.used      - Array de 2 booleans: si cada pista fue revelada
 * @param {Function} props.onUse      - Callback(index, isMega) al revelar una pista
 * @param {string}   props.notes      - Contenido de las notas libres del jugador
 * @param {Function} props.onNotes    - Callback(text) al editar las notas
 * @param {number}   props.credits    - Créditos actuales para validar compra
 */
export default function HintPanel({ open, onClose, hints, used, onUse, notes, onNotes, credits }) {
    return (
        <>
            {/* Overlay para cerrar al hacer clic fuera */}
            <div
                className={`overlay ${open ? 'overlay--open' : ''}`}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Panel lateral */}
            <aside
                className={`hint-panel ${open ? 'hint-panel--open' : ''}`}
                role="complementary"
                aria-label="Panel de pistas"
                aria-hidden={!open}
            >
                <div className="hint-panel__body">
                    {/* Header del panel */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                        <div className="flex flex-col">
                            <h3 style={{ color: 'var(--amber)', fontSize: '1rem', marginBottom: '0.2rem' }}>💡 Pistas & Notas</h3>
                            <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Saldo: {credits} CD</span>
                        </div>
                        <button className="btn btn-ghost btn--sm" onClick={onClose} aria-label="Cerrar panel">
                            ✕
                        </button>
                    </div>

                    {/* Pistas del Nivel */}
                    <div style={{ marginBottom: '1.75rem' }}>
                        <h4 className="text-[11px] uppercase text-zinc-500 mb-3 border-b border-zinc-800 pb-1">Nivel Actual</h4>
                        {hints.map((hint, i) => {
                            const price = i === 0 ? HINT_PRICES.HINT_1 : HINT_PRICES.HINT_2;
                            const canAfford = credits >= price;

                            return used[i] ? (
                                <div
                                    key={i}
                                    className="bg-indigo-950/20 border border-indigo-500/20 rounded-lg p-4 mb-3 animate-in fade-in duration-500"
                                >
                                    <p className="text-[10px] uppercase font-bold text-indigo-400 mb-1">
                                        Pista {i + 1} ✓
                                    </p>
                                    <p style={{ fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--text)' }}>{hint}</p>
                                </div>
                            ) : (
                                <button
                                    key={i}
                                    className={`btn btn--full mb-2 flex justify-between items-center px-4 py-3 ${canAfford ? 'btn-ghost' : 'opacity-40 cursor-not-allowed'}`}
                                    onClick={() => onUse(i)}
                                    disabled={!canAfford}
                                >
                                    <span style={{ fontSize: '0.88rem' }}>🔍 Revelar pista {i + 1}</span>
                                    <span className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-amber-200">{price} CD</span>
                                </button>
                            );
                        })}

                        {/* Mega Pista (V2 Exclusive) */}
                        <button
                            className={`btn btn--full mt-4 flex justify-between items-center px-4 py-3 border-dashed border-2 ${credits >= HINT_PRICES.MEGA_HINT ? 'border-amber-500/30 text-amber-200 hover:bg-amber-950/20' : 'border-zinc-800 text-zinc-600 opacity-50 cursor-not-allowed'}`}
                            onClick={() => onUse(null, true)}
                            disabled={credits < HINT_PRICES.MEGA_HINT}
                        >
                            <span style={{ fontSize: '0.88rem' }}>💎 Revelar MEGA-PISTA</span>
                            <span className="text-[10px] bg-amber-950 px-2 py-1 rounded text-amber-400 font-bold">{HINT_PRICES.MEGA_HINT} CD</span>
                        </button>
                    </div>

                    {/* Notas libres */}
                    <h4 style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                        📝 Mis notas
                    </h4>
                    <textarea
                        className="input"
                        value={notes}
                        onChange={(e) => onNotes(e.target.value)}
                        placeholder="Espacio libre para tus apuntes..."
                        rows={8}
                        style={{ fontSize: '0.87rem' }}
                        aria-label="Notas personales"
                    />
                </div>
            </aside>
        </>
    );
}
