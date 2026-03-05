import { useState, useMemo, useEffect } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L4_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { shuffle } from '../utils/helpers.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level4({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(4);

  // Mixed pool of items
  const [items, setItems] = useState(() => shuffle([
    ...L4_DATA.fragments.map((f) => ({ ...f, isDecoy: false })),
    ...L4_DATA.decoys.map((d) => ({ ...d, isDecoy: true }))
  ]));

  const [dragging, setDragging] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [polyFound, setPolyFound] = useState(false);

  function handleDragStart(idx) {
    if (submitted) return;
    setDragging(idx);
  }

  function handleDrop(targetIdx) {
    if (dragging === null || dragging === targetIdx) return;
    const newItems = [...items];
    const [removed] = newItems.splice(dragging, 1);
    newItems.splice(targetIdx, 0, removed);
    setItems(newItems);
    setDragging(null);
  }

  // BUG-05 FIX: Score only real fragments. A real fragment is 'correct' if it's
  // in the first 8 slots AND its order matches the correct sequence among real fragments.
  function handleCheck() {
    const top8 = items.slice(0, 8);
    const decoysInTop8 = top8.some(item => item.isDecoy);

    if (decoysInTop8) onCrisis();

    // Compute expected order for real fragments only:
    // The correct sequence is indices 0-7 for the 8 real fragments.
    // Among the real fragments that appear in the top 8, count those with order === their position among real peers.
    const realInTop8 = top8.filter(item => !item.isDecoy);
    const correctCount = realInTop8.filter((item, idx) => item.order === idx).length;

    if (correctCount < 6) onCrisis();
    setScore(correctCount);
    setSubmitted(true);
  }

  // BUG-05 FIX: correctPositions reflects whether each of the top-8 real fragments is in the right relative order
  const top8Real = items.slice(0, 8).filter(item => !item.isDecoy);
  const correctPositions = items.map((item, i) => {
    if (item.isDecoy) return false;
    const realIdxInTop8 = top8Real.indexOf(item);
    return realIdxInTop8 !== -1 && item.order === realIdxInTop8;
  });

  return (
    <LevelWrapper {...meta}>
      <div className="card relative overflow-hidden">
        {/* V2: Hidden Concept Element (Floating) */}
        {!polyFound && (
          <div
            className="absolute top-4 right-4 z-20 cursor-pointer animate-pulse-slow p-2 bg-amber-500/10 rounded-full border border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-white transition-all shadow-lg"
            onClick={() => {
              setPolyFound(true);
              onAchievement('polysemy');
            }}
            title="¿Qué es esto?"
          >
            {L4_DATA.hiddenConcept.icon}
          </div>
        )}

        <p className="narrative mb-6">{NARRATIVES.l4}</p>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 mb-6 flex items-center gap-3">
          <span className="text-xl">🧐</span>
          <p className="text-xs text-zinc-400 italic">
            "Un marco teórico no es una lista de citas; es una catedral de argumentos. Arrastrá para construirla. Ignorá las vigas podridas (buzzwords)."
          </p>
        </div>

        <div className="grid gap-3">
          {items.map((item, i) => {
            const isDragging = dragging === i;
            const isTargeted = i < 8; // Highlight the core sequence

            return (
              <div
                key={item.id}
                draggable={!submitted}
                onDragStart={() => handleDragStart(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(i)}
                className={`
                  flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200
                  ${submitted
                    ? item.isDecoy ? 'bg-red-950/20 border-red-500 opacity-50' : correctPositions[i] ? 'bg-green-950/10 border-green-500' : 'bg-red-950/10 border-red-500'
                    : isDragging ? 'opacity-0 scale-95' : isTargeted ? 'bg-zinc-900 border-amber-500/30 shadow-inner' : 'bg-zinc-900/40 border-zinc-800 opacity-60 hover:opacity-100 hover:border-zinc-700'}
                  ${!submitted ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}
                `}
              >
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className="text-xl block mb-1">{item.icon}</span>
                  <span className={`text-[10px] font-black font-mono ${isTargeted ? 'text-amber-500' : 'text-zinc-600'}`}>
                    {i < 8 ? `STEP ${i + 1}` : 'EXCLUDE'}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-[10px] uppercase font-black tracking-widest ${item.isDecoy ? 'text-red-400' : 'text-amber-400'}`}>
                      {item.meta} {item.isDecoy ? '(BUZZWORD DETECTED)' : ''}
                    </span>
                    {submitted && !item.isDecoy && (
                      <span className={`text-xs font-bold ${correctPositions[i] ? 'text-green-500' : 'text-red-500'}`}>
                        {correctPositions[i] ? '✓ CORRECTO' : `✗ DEBE IR EN #${item.order + 1}`}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${submitted && !correctPositions[i] && !item.isDecoy ? 'text-zinc-500 line-through decoration-red-500/50' : 'text-zinc-300'}`}>
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
            <button className="btn btn-primary btn--lg w-full sm:w-auto" onClick={handleCheck}>
              Consolidar Marco Teórico →
            </button>
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
              Asegúrate de que los 8 fragmentos clave estén al inicio.
            </span>
          </div>
        )}

        {score !== null && (
          <div className={`mt-8 p-6 rounded-2xl border-2 animate-in slide-in-from-bottom duration-500 ${score >= 6 ? 'bg-green-950/20 border-green-500/50' : 'bg-amber-950/20 border-amber-500/50'}`}>
            <h3 className={`text-lg font-bold mb-2 ${score >= 6 ? 'text-green-400' : 'text-amber-400'}`}>
              {score === 8 ? 'ARQUITECTURA PERFECTA' : score >= 6 ? 'ESTRUCTURA ACEPTABLE' : 'COLAPSO LÓGICO'}
            </h3>
            <p className="text-sm text-zinc-400 mb-6 italic leading-relaxed">
              {score === 8
                ? 'Tu argumento fluye como un río de sabiduría. El comité está sin palabras.'
                : score >= 6
                  ? 'Hay algunas grietas en la pared, pero el techo se sostiene. Podés avanzar.'
                  : 'Tu marco teórico parece un manual de instrucciones de una licuadora en sueco. Volvé a empezar.'}
            </p>

            {score >= 6 ? (
              <button className="btn btn-primary w-full py-4 tracking-tighter font-black" onClick={onComplete}>
                PASAR AL PESADILLO METODOLÓGICO →
              </button>
            ) : (
              <button className="btn btn-ghost w-full border-amber-500/30 text-amber-500 uppercase text-xs font-bold" onClick={() => { setSubmitted(false); setScore(null); setItems(shuffle(items)); }}>
                Reorganizar Argumentos
              </button>
            )}
          </div>
        )}
      </div>
    </LevelWrapper>
  );
}
