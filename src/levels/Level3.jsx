import { useState, useMemo, useEffect } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L3_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { shuffle } from '../utils/helpers.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level3({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(3);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // V2: Bonus Tracking (Bibliographic Instinct)
  const [streak, setStreak] = useState(0);

  // Mezclar todos los abstracts una sola vez
  const allAbstracts = useMemo(
    () => shuffle([...L3_DATA.relevant, ...L3_DATA.decoys]),
    []
  );

  const relevantIds = useMemo(() => new Set(L3_DATA.relevant.map((r) => r.id)), []);

  // Filtrar por query
  const filtered = useMemo(() => {
    if (query.length < 2) return allAbstracts;
    const q = query.toLowerCase();
    return allAbstracts.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.abstract.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query, allAbstracts]);

  function toggleSelect(id) {
    if (submitted) return;
    const s = new Set(selected);
    if (s.has(id)) {
      // BUG-04 FIX: always allow deselect regardless of set size
      s.delete(id);
    } else if (s.size < 8) {
      s.add(id);
      // Penalizar si es un decoy — pero sin bloquear la deselección
      if (!relevantIds.has(id)) {
        setStreak(0);
        onCrisis();
      } else {
        setStreak(prev => prev + 1);
      }
    }
    setSelected(s);
  }

  function handleSubmit() {
    if (selected.size < 8) return;
    const correct = [...selected].filter((id) => relevantIds.has(id)).length;

    if (correct === 8) {
      if (streak >= 8) onAchievement('bibliographic_instinct');
    } else {
      onCrisis();
    }

    setResult({ correct, pass: correct >= 5 }); // BUG-04 FIX: mínimo 5/8 para pasar (realista)
    setSubmitted(true);
  }

  return (
    <LevelWrapper {...meta}>
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <p className="narrative flex-1 pr-6">{NARRATIVES.l3}</p>
          <div className="flex flex-col items-end gap-2">
            <div className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
              Selección: {selected.size}/8
            </div>
            {streak > 2 && (
              <div className="px-2 py-0.5 bg-amber-950/50 border border-amber-500/30 rounded text-[9px] text-amber-500 font-bold animate-bounce">
                STREAK: {streak} 🔥
              </div>
            )}
          </div>
        </div>

        {/* Pregunta de investigación */}
        <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-lg p-4 mb-6 shadow-[inset_0_0_15px_rgba(99,102,241,0.05)]">
          <p className="text-[10px] uppercase font-black text-indigo-400 tracking-[0.2em] mb-2">🎯 Objetivo del Filtro</p>
          <p className="font-serif italic text-indigo-100/90 leading-relaxed text-sm">{L3_DATA.question}</p>
        </div>

        {/* Buscador */}
        <div className="relative mb-6">
          <input
            className="input w-full pl-10 pr-4 py-3 bg-zinc-900/80 border-zinc-700 focus:border-amber-500 transition-all rounded-xl"
            placeholder="Interrogar al motor de búsqueda por palabras clave..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={submitted}
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">🔍</span>
          {query && !submitted && (
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400"
              onClick={() => setQuery('')}
            >✕</button>
          )}
        </div>

        {/* Lista de abstracts */}
        <div className="max-h-[45vh] overflow-y-auto space-y-3 pr-2 custom-scrollbar">
          {filtered.map((a) => {
            const sel = selected.has(a.id);
            const isR = relevantIds.has(a.id);
            const justification = L3_DATA.justifications?.[a.id];

            return (
              <div
                key={a.id}
                onClick={() => toggleSelect(a.id)}
                className={`
                  p-4 rounded-xl border-2 transition-all duration-200 group
                  ${submitted
                    ? isR ? 'bg-green-950/10 border-green-500 text-green-200' : sel ? 'bg-red-950/10 border-red-500 text-red-200' : 'bg-zinc-900/20 border-zinc-800 opacity-40'
                    : sel ? 'bg-amber-950/10 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 cursor-pointer'}
                `}
              >
                <div className="flex justify-between gap-4">
                  <h4 className="font-bold text-sm leading-tight mb-2 pr-4">{a.title}</h4>
                  {sel && <span className="text-amber-500 font-black">★</span>}
                </div>

                <p className="text-xs text-zinc-500 leading-relaxed mb-3 italic">
                  {submitted ? a.abstract : `${a.abstract.slice(0, 160)}...`}
                </p>

                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-[9px] uppercase font-bold text-zinc-600 border border-zinc-800 px-2 py-0.5 rounded">
                    {a.author}
                  </span>
                  {a.keywords.map((k) => (
                    <span key={k} className="text-[9px] text-zinc-400 bg-zinc-800/50 px-2 py-0.5 rounded">
                      #{k}
                    </span>
                  ))}
                </div>

                {submitted && (sel || isR) && justification && (
                  <div className={`mt-3 pt-3 border-t text-[11px] font-medium ${isR ? 'border-green-500/20 text-green-400/80' : 'border-red-500/20 text-red-400/80'}`}>
                    💡 {justification}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Acciones */}
        {!submitted && (
          <div className="mt-8 flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
            <span className="text-xs text-zinc-500 italic">
              Se requieren 8 fuentes robustas para el marco teórico.
            </span>
            <button
              className={`btn btn--lg ${selected.size === 8 ? 'btn-primary' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
              onClick={handleSubmit}
              disabled={selected.size !== 8}
            >
              Cerrar Búsqueda Bibliográfica →
            </button>
          </div>
        )}

        {result && (
          <div className={`mt-6 p-6 rounded-xl border-2 animate-in slide-in-from-bottom duration-500 ${result.pass ? 'bg-green-950/20 border-green-500/50' : 'bg-red-950/20 border-red-500/50'}`}>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl">{result.correct === 8 ? '🧐' : result.pass ? '👍' : '🤦‍♂️'}</span>
              <div className="text-left">
                <p className={`font-bold ${result.pass ? 'text-green-400' : 'text-red-400'}`}>
                  {result.correct === 8 ? 'FILTRO IMPECABLE' : `${result.correct}/8 fuentes pertinentes.`}
                </p>
                <p className="text-xs text-zinc-500 uppercase tracking-tighter">
                  {result.pass ? 'El marco teórico tiene sustento suficiente.' : 'Mucho humo bibliográfico. El comité exige rigor.'}
                </p>
              </div>
            </div>

            {result.pass ? (
              <button className="btn btn-primary w-full py-4 font-black tracking-widest" onClick={onComplete}>
                FUNDAMENTAR TESIS →
              </button>
            ) : (
              <button className="btn btn-ghost w-full border-red-500/30 text-red-400 text-xs uppercase" onClick={() => { setSubmitted(false); setResult(null); setSelected(new Set()); setStreak(0); }}>
                Volver a interrogar el motor de búsqueda
              </button>
            )}
          </div>
        )}
      </div>
    </LevelWrapper>
  );
}
