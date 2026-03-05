import { useState, useEffect, useRef } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L8_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { shuffle } from '../utils/helpers.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level8({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(8);
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'result'
  const [attempts, setAttempts] = useState(0);
  const [words] = useState(() => shuffle([...L8_DATA.words]));
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [results, setResults] = useState([]);
  const [timeLeft, setTimeLeft] = useState(L8_DATA.timePerRound);
  const [finalScore, setFinalScore] = useState(null);
  const [burnoutActive, setBurnoutActive] = useState(false);
  const inputRef = useRef(null);

  const current = words[idx];

  // BUG-01 FIX: endGame now receives finalResults to avoid stale closure
  function endGame(finalResults) {
    const totalAcad = words.filter((w) => w.academic).length;
    const correctAcad = finalResults.filter((r) => r.correct).length;
    const totalFalsePos = finalResults.filter((r) => r.falsePos).length;
    const score = Math.max(0, Math.round((correctAcad / Math.max(totalAcad, 1)) * 100 - totalFalsePos * 10));
    const pass = score >= L8_DATA.minAccuracy;
    setFinalScore({ score, correctAcad, totalAcad, totalFalsePos, pass });
    if (!pass) onCrisis();
    setPhase('result');
    if (pass && totalFalsePos === 0) onAchievement('academic_integrity');
  }

  // BUG-02-L8 FIX: Timer calls endGame with the results accumulated so far (timeout branch)
  useEffect(() => {
    if (phase !== 'playing') return;
    const iv = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          // Use functional updater to capture latest results
          setResults((currentResults) => {
            endGame(currentResults);
            return currentResults;
          });
          return L8_DATA.timePerRound;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (phase === 'playing') inputRef.current?.focus(); }, [phase, idx]);

  function advance(typedText, skipped = false) {
    const isAcademic = current.academic;
    const matched = typedText.trim().toLowerCase() === current.text.toLowerCase();
    const falsePos = !isAcademic && typedText.trim().length > 0 && !skipped;

    if (falsePos) {
      setBurnoutActive(true);
      onCrisis();
      setTimeout(() => setBurnoutActive(false), 1000);
    }

    const correct = isAcademic && matched && !skipped;
    const nextResults = [...results, { text: current.text, academic: isAcademic, typed: typedText.trim(), correct, falsePos }];
    setResults(nextResults);
    setTyped('');

    if (idx + 1 >= words.length) {
      endGame(nextResults); // BUG-01 FIX: pass fresh results directly
      return;
    }
    setIdx((i) => i + 1);
  }

  function restart() {
    setAttempts((a) => a + 1);
    setPhase('playing');
    setIdx(0); setTyped(''); setResults([]); setTimeLeft(L8_DATA.timePerRound); setFinalScore(null);
  }

  if (phase === 'intro') return (
    <LevelWrapper {...meta}>
      <div className="card text-center relative overflow-hidden">
        {/* Background Noise Effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none font-mono text-[10px] leading-tight select-none">
          {Array(40).fill("BURN-OUT 010101 DEADLINE OVERLOAD CRITICAL_PRESSURE ").join(" ")}
        </div>

        <p className="narrative mb-8 text-left relative z-10 text-lg">{NARRATIVES.l8}</p>

        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 mb-8 text-left relative z-10">
          <h4 className="text-red-500 font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="text-lg">🚨</span> Protocolo de Emergencia:
          </h4>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex gap-3">
              <span className="text-red-500 font-bold">A.</span>
              <span>Tipea fragmentos <strong className="text-indigo-400">académicos</strong> exactamente. [ENTER]</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-500 font-bold">B.</span>
              <span>Ignora <strong className="text-zinc-500">distractores</strong> (Redes sociales, Deliveries). [SKIP]</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-500 font-bold">C.</span>
              <span className="text-red-400 font-bold italic">Peligro:</span> <span>Tipear distractores causa Burnout ({L8_DATA.burnoutPenalty} CD penalización).</span>
            </li>
          </ul>
        </div>

        <button className="btn btn-primary btn--lg w-full py-5 text-lg font-black tracking-tighter sm:w-auto px-12" onClick={() => setPhase('playing')}>
          INICIAR SPRINT FINAL →
        </button>
      </div>
    </LevelWrapper>
  );

  if (phase === 'result') return (
    <LevelWrapper {...meta}>
      <div className="card text-center p-12">
        <div className="text-7xl mb-6">
          {finalScore?.pass ? (finalScore.totalFalsePos === 0 ? '🧠' : '🎉') : '😫'}
        </div>

        <h3 className={`text-4xl font-serif italic mb-2 ${finalScore?.pass ? 'text-green-400' : 'text-red-400'}`}>
          {finalScore?.score}% de Lucidez
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
          {[
            { label: 'Aceptados', val: finalScore?.correctAcad, max: finalScore?.totalAcad, color: 'text-green-400' },
            { label: 'Burnouts', val: finalScore?.totalFalsePos, color: 'text-red-500' },
            { label: 'Tiempo', val: timeLeft, unit: 's', color: 'text-amber-400' },
            { label: 'Intentos', val: attempts + 1, color: 'text-zinc-500' }
          ].map((stat, i) => (
            <div key={i} className="bg-zinc-950 border border-zinc-900 p-4 rounded-2xl">
              <span className="text-[9px] text-zinc-600 block uppercase font-black tracking-widest mb-1">{stat.label}</span>
              <span className={`text-xl font-mono font-bold ${stat.color}`}>
                {stat.val}{stat.max ? `/${stat.max}` : stat.unit || ''}
              </span>
            </div>
          ))}
        </div>

        {finalScore?.pass ? (
          <div className="grid gap-4 max-w-sm mx-auto">
            <p className="text-sm text-zinc-400 italic">"El borrador está listo. Tus dedos tiemblan, pero la tesis respira."</p>
            <button className="btn btn-primary btn--lg py-4" onClick={onComplete}>AVANZAR A REVISIÓN →</button>
          </div>
        ) : (
          <div className="grid gap-4 max-w-sm mx-auto">
            <p className="text-sm text-zinc-400 italic">"El ruido mental fue demasiado. Los distractores ganaron esta vuelta."</p>
            {attempts < L8_DATA.maxAttempts - 1 ? (
              <button className="btn btn-secondary py-4" onClick={restart}>Tomar Café y Reintentar →</button>
            ) : (
              <button className="btn btn-primary py-4" onClick={onComplete}>Avanzar con Fe de Erratas →</button>
            )}
          </div>
        )}
      </div>
    </LevelWrapper>
  );

  return (
    <LevelWrapper {...meta}>
      <div className={`card transition-all duration-300 ${burnoutActive ? 'ring-8 ring-red-500/20 bg-red-950/10' : ''}`}>
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-zinc-900 border ${timeLeft < 20 ? 'border-red-500 text-red-500 animate-pulse' : 'border-amber-500 text-amber-500'}`}>
              ⏱
            </div>
            <span className={`font-mono text-2xl font-bold ${timeLeft < 20 ? 'text-red-500' : 'text-amber-500'}`}>
              {timeLeft}s
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-zinc-600 block font-black mb-1">PROGRESO DEL SPRINT</span>
            <div className="w-32 h-2 bg-zinc-900 rounded-full border border-zinc-800 overflow-hidden">
              <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${(idx / words.length) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Fragmento Central */}
        <div className="relative py-12 px-6 bg-zinc-950 rounded-3xl border border-zinc-800 mb-8 flex flex-col items-center justify-center text-center">
          <span className={`text-[10px] font-black tracking-[.3em] uppercase mb-4 ${current.academic ? 'text-indigo-400' : 'text-red-500'}`}>
            {current.academic ? '📖 FUENTE ACADÉMICA' : '⚠️ DISTRACTOR COGNITIVO'}
          </span>
          <div className={`text-2xl md:text-3xl font-serif italic mb-2 tracking-tight ${current.academic ? 'text-zinc-100' : 'text-zinc-500 blur-[1px]'}`}>
            {current.academic ? current.text : current.text}
          </div>
          {!current.academic && (
            <div className="mt-2 text-[10px] text-red-500/50 font-mono animate-pulse uppercase">¡IGNORAR! NO TIPEAR</div>
          )}
        </div>

        {/* Zona de Acción */}
        <div className="max-w-xl mx-auto">
          {current.academic ? (
            <div className="space-y-4">
              <input
                ref={inputRef}
                className="w-full bg-zinc-900 border-2 border-zinc-800 focus:border-amber-500 rounded-2xl p-5 text-xl font-mono text-amber-500 outline-none transition-all"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); advance(typed); } }}
                placeholder="Transcribí con precisión científica..."
              />
              <div className="flex gap-4">
                <button className="flex-1 btn btn-primary py-4 text-sm font-black uppercase tracking-widest" onClick={() => advance(typed)}>
                  Validar Fragmento [↵]
                </button>
                <button className="px-8 btn btn-ghost border-zinc-800 text-zinc-500" onClick={() => advance('', true)}>
                  Skip →
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-4 animate-in zoom-in duration-300">
              <button
                className="flex-1 bg-green-500 hover:bg-green-600 text-zinc-950 py-6 rounded-2xl font-black text-lg tracking-widest shadow-[0_0_30px_rgba(34,197,94,0.2)] transition-all"
                onClick={() => advance('', true)}
              >
                CERRAR PESTAÑA / IGNORAR →
              </button>
              <button
                className="px-8 bg-red-500/10 border-2 border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                onClick={() => advance(current.text)}
              >
                Caer en la tentación
              </button>
            </div>
          )}
        </div>
      </div>
    </LevelWrapper>
  );
}
