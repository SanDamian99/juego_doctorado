import { useState, useEffect, useCallback } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L2_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { shuffle } from '../utils/helpers.js';

/**
 * Level2 — El Glosario del Caos
 * Mecánica QUIZ: Se muestra un término, el jugador elige
 * la definición correcta entre 4 opciones.
 * Las definiciones incorrectas son otras defs reales del set.
 *
 * @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props
 */
export default function Level2({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(2);

  // Sólo términos reales (excluye concepto oculto)
  const allPairs = L2_DATA.pairs.filter(p => !p.hidden);

  // Orden aleatorio de preguntas
  const [questions] = useState(() => shuffle([...allPairs]));
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);
  const [chosen, setChosen] = useState(null);   // id de la opción elegida
  const [phase, setPhase] = useState('asking'); // 'asking' | 'feedback' | 'done'

  const current = questions[qIndex];

  // Construir 4 opciones: 1 correcta + 3 distractores del mismo set
  const [options, setOptions] = useState([]);

  const buildOptions = useCallback((correct, allQ) => {
    const distractors = shuffle(allQ.filter(p => p.id !== correct.id)).slice(0, 3);
    return shuffle([
      { id: correct.id, def: correct.def, correct: true },
      ...distractors.map(p => ({ id: p.id, def: p.def, correct: false })),
    ]);
  }, []);

  // BUGFIX: Only rebuild options when the question INDEX changes.
  // Previously `phase` was in the deps array, so when the user clicked an answer
  // (phase: 'asking' → 'feedback'), the effect re-ran, reshuffled the options,
  // and the `opt.correct` value became stale / wrong.
  useEffect(() => {
    setOptions(buildOptions(questions[qIndex], allPairs));
    setChosen(null);
    // Don't change phase here — caller (handleNext) manages it
  }, [qIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChoose(opt) {
    if (chosen) return;
    setChosen(opt.id);
    setPhase('feedback');
    if (opt.correct) {
      setScore(s => s + 1);
    } else {
      setErrors(e => e + 1);
      onCrisis();
    }
  }

  function handleNext() {
    const nextIdx = qIndex + 1;
    if (nextIdx >= questions.length) {
      // Award achievement before switching phase so errors count is final
      if (errors === 0) onAchievement('polyglot');
      setPhase('done');
    } else {
      setQIndex(nextIdx);   // triggers effect → rebuilds options + clears chosen
      setPhase('asking');   // reset phase for new question
    }
  }

  // ── Pantalla de resultados ─────────────────────────────────────
  if (phase === 'done') {
    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 60;

    return (
      <LevelWrapper {...meta}>
        <div className="card text-center space-y-8 py-10">
          <div className="text-7xl">{passed ? '🧠' : '📚'}</div>

          <div>
            <h3 className={`text-4xl font-serif italic mb-2 ${passed ? 'text-green-400' : 'text-red-400'}`}>
              {pct}% correcto
            </h3>
            <p className="text-zinc-500 text-sm font-mono">
              {score} de {total} términos identificados · {errors} error{errors !== 1 ? 'es' : ''}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
            {[
              { icon: '✅', val: score, lbl: 'Correctas', color: 'text-green-400' },
              { icon: '❌', val: errors, lbl: 'Errores', color: 'text-red-400' },
              { icon: '📊', val: `${pct}%`, lbl: 'Precisión', color: 'text-amber-400' },
            ].map(s => (
              <div key={s.lbl} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className={`text-xl font-mono font-bold ${s.color}`}>{s.val}</div>
                <div className="text-[10px] text-zinc-600 uppercase font-black tracking-wider mt-1">{s.lbl}</div>
              </div>
            ))}
          </div>

          {passed ? (
            <div className="space-y-3">
              <p className="text-sm text-zinc-400 italic">
                "El vocabulario técnico ya no te paraliza. El comité te ve venir."
              </p>
              <button className="btn btn-primary btn--lg w-full sm:w-auto" onClick={onComplete}>
                Continuar la Tesis →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-zinc-400 italic">
                "Necesitás al menos 60% para continuar. Las siglas no son decorativas."
              </p>
              <button
                className="btn btn-secondary w-full sm:w-auto"
                onClick={() => { setQIndex(0); setScore(0); setErrors(0); setPhase('asking'); }}
              >
                Intentar de nuevo →
              </button>
            </div>
          )}
        </div>
      </LevelWrapper>
    );
  }

  // ── Pantalla de pregunta ───────────────────────────────────────
  const pct = Math.round((qIndex / questions.length) * 100);

  return (
    <LevelWrapper {...meta}>
      <div className="card space-y-8">

        {/* Narrativa */}
        <p className="narrative text-base leading-relaxed">{NARRATIVES.l2}</p>

        {/* Barra de progreso */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] text-zinc-600 font-mono font-black uppercase">
            <span>Progreso</span>
            <span>{qIndex + 1} / {questions.length}</span>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full border border-zinc-800 overflow-hidden">
            <div
              className="h-full bg-amber-500 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-1 rounded-full transition-all ${i < qIndex
                  ? 'bg-green-500'
                  : i === qIndex
                    ? 'bg-amber-500 animate-pulse'
                    : 'bg-zinc-800'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Tarjeta del término */}
        <div className="bg-zinc-950 border-2 border-amber-500/30 rounded-3xl p-10 text-center shadow-[0_0_40px_rgba(245,158,11,0.05)]">
          <p className="text-[10px] uppercase text-amber-500/60 font-black tracking-[.3em] mb-4">
            Término académico #{qIndex + 1}
          </p>
          <h2 className="text-4xl md:text-5xl font-mono font-black text-amber-300 tracking-tighter">
            {current.term}
          </h2>
          {current.term_alt && (
            <p className="text-xs text-zinc-600 font-mono mt-2">(también: {current.term_alt})</p>
          )}
          <p className="text-xs text-zinc-600 mt-6 italic">
            ¿Cuál de estas definiciones corresponde a este término?
          </p>
        </div>

        {/* Opciones */}
        <div className="grid sm:grid-cols-2 gap-3">
          {options.map((opt, i) => {
            let style = 'bg-zinc-900 border-zinc-700 hover:border-amber-500/50 hover:bg-zinc-800 text-zinc-300 cursor-pointer';

            if (chosen) {
              if (opt.correct) {
                style = 'bg-green-950/30 border-green-500 text-green-200';
              } else if (chosen === opt.id) {
                style = 'bg-red-950/30 border-red-500 text-red-300';
              } else {
                style = 'bg-zinc-900 border-zinc-800 text-zinc-600 opacity-50';
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleChoose(opt)}
                disabled={!!chosen}
                className={`
                  relative text-left p-5 rounded-2xl border-2 transition-all duration-200
                  ${style}
                `}
              >
                <span className="absolute top-3 left-3 text-[9px] font-black text-zinc-600 font-mono">
                  {String.fromCharCode(65 + i)}
                </span>
                <p className="text-sm leading-relaxed pt-3">{opt.def}</p>
                {chosen && opt.correct && (
                  <span className="absolute top-3 right-3 text-green-400 font-black">✓</span>
                )}
                {chosen && chosen === opt.id && !opt.correct && (
                  <span className="absolute top-3 right-3 text-red-400 font-black">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback y botón siguiente */}
        {phase === 'feedback' && (
          <div className={`
            p-5 rounded-2xl border animate-in slide-in-from-bottom duration-300
            ${options.find(o => o.id === chosen)?.correct
              ? 'bg-green-950/20 border-green-500/40'
              : 'bg-red-950/20 border-red-500/40'}
          `}>
            <div className="flex items-center justify-between gap-4">
              <div>
                {options.find(o => o.id === chosen)?.correct ? (
                  <p className="text-green-400 font-bold text-sm">
                    ✓ ¡Correcto! Ese es el significado de <span className="font-mono">{current.term}</span>.
                  </p>
                ) : (
                  <div>
                    <p className="text-red-400 font-bold text-sm mb-1">✗ Incorrecto.</p>
                    <p className="text-xs text-zinc-400">
                      <span className="font-mono text-amber-400">{current.term}</span>
                      {' → '}
                      {options.find(o => o.correct)?.def.slice(0, 80)}...
                    </p>
                  </div>
                )}
              </div>
              <button
                className="btn btn-primary shrink-0 py-2 px-6"
                onClick={handleNext}
              >
                {qIndex + 1 >= questions.length ? 'Ver resultado →' : 'Siguiente →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </LevelWrapper>
  );
}
