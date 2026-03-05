import { useState, useEffect } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L10_DATA, L5_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { countWords, checkKeywords } from '../utils/helpers.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function, credits: number, achievementsCount: number }} props */
export default function Level10({ onComplete, onCrisis, onAchievement, credits = 0, achievementsCount = 0 }) {
  const meta = getLevelMeta(10);
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '', secret: '' });
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState(null);
  const [showRector, setShowRector] = useState(false);

  // Trigger Rector Oculto if performance is elite
  useEffect(() => {
    if (credits >= 750 || achievementsCount >= 3) {
      setShowRector(true);
    }
  }, [credits, achievementsCount]);

  function handleSubmit() {
    const q1 = checkKeywords(answers.q1, L10_DATA.questions[0].keywords, L10_DATA.questions[0].minKeywords || 2);
    const q2 = checkKeywords(answers.q2, L10_DATA.questions[1].keywords, L10_DATA.questions[1].minKeywords || 2);
    const q3 = checkKeywords(answers.q3, L10_DATA.questions[2].keywords, L10_DATA.questions[2].minKeywords || 1);

    // Rector Oculto check
    let rectorPass = true;
    if (showRector) {
      const rectorRes = checkKeywords(answers.secret, L10_DATA.secretQuestion.keywords, 1);
      rectorPass = rectorRes.pass;
    }

    const totalWords = Object.values(answers).reduce((s, a) => s + countWords(a), 0);
    const allPass = q1.pass && q2.pass && q3.pass && rectorPass && totalWords >= L10_DATA.totalMinWords;

    if (!allPass) onCrisis();

    if (allPass && credits >= 900) {
      onAchievement('doctorado_honoris');
    }

    setScores({ q1, q2, q3, rectorPass, allPass, totalWords });
    setSubmitted(true);
  }

  const getRank = () => {
    if (credits >= 900) return "Doctorado Honoris Causa";
    if (credits >= 700) return "Científico de Élite";
    return "Doctor en Ciencias";
  };

  if (submitted && scores?.allPass) return (
    <LevelWrapper {...meta}>
      <div className="card text-center p-12 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
          {Array(20).fill("PASSED APPROVED CUM-LAUDE VALIDATED ").join(" ")}
        </div>

        <div className="text-8xl mb-6 animate-bounce-slow relative z-10">🎓</div>
        <h2 className="text-4xl font-serif italic text-amber-500 mb-2 relative z-10">¡TESIS APROBADA!</h2>
        <p className="text-sm font-black tracking-widest text-zinc-500 mb-8 relative z-10 uppercase">Calificación: Summa Cum Laude</p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-8 shadow-2xl relative z-10">
          <p className="narrative text-lg italic mb-6">
            "Este es el momento. Tres años, siete crisis existenciales, cuatrocientos papers leídos. Estás frente al comité. Tu director te guiña un ojo. O le dio un tic. No estás seguro. Da igual. Es ahora."
          </p>
          <div className="inline-block px-6 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 font-bold tracking-widest text-xs">
            Rango Obtenido: {getRank()}
          </div>
        </div>

        <button className="btn btn-primary btn--lg w-full py-5 text-xl font-black tracking-tighter" onClick={onComplete}>
          FINALIZAR DEFENSA →
        </button>
      </div>
    </LevelWrapper>
  );

  return (
    <LevelWrapper {...meta}>
      <div className="card max-w-3xl mx-auto">
        <div className="border-l-4 border-amber-500 pl-6 mb-8">
          <p className="narrative text-xl italic text-zinc-100">{NARRATIVES.l10}</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8 text-xs text-zinc-400 font-mono flex gap-4 items-start">
          <span className="text-2xl">💡</span>
          <div>
            <p className="font-black text-amber-500 mb-2 uppercase tracking-widest">Protocolo de Evidencia:</p>
            <p className="leading-relaxed">
              El Tribunal detectará automáticamente el rigor de tu discurso. Integrá conceptos clave como:
              <span className="text-zinc-200"> participatory knowing, gradient of inference, equity-first, augmented intelligence, SeRA, PICCOLO, cognición 4E, relevance realization, LMIC...</span>
            </p>
          </div>
        </div>

        <div className="space-y-8 mb-12">
          {L10_DATA.questions.map((q, i) => {
            const key = `q${i + 1}`;
            const sc = scores?.[key];
            const comm = L5_DATA.committee[i];
            return (
              <div key={q.id} className={`bg-zinc-950 border-2 rounded-3xl p-8 transition-all duration-500 ${submitted ? (sc?.pass ? 'border-green-500/50' : 'border-red-500/50') : 'border-zinc-800'}`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-zinc-900 border border-zinc-800" style={{ boxShadow: `0 0 15px ${comm.color}20` }}>
                    {comm.icon}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-[.2em]" style={{ color: comm.color }}>Pregunta {i + 1} — {comm.name}</p>
                    <p className="text-lg font-serif italic text-zinc-100 leading-snug">"{q.text}"</p>
                  </div>
                </div>

                <textarea
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-2xl p-6 text-zinc-300 outline-none h-40 transition-all font-serif italic text-lg shadow-inner"
                  value={answers[key]}
                  onChange={(e) => setAnswers((a) => ({ ...a, [key]: e.target.value }))}
                  disabled={submitted}
                  placeholder="Redactá tu defensa con rigor académico..."
                />

                <div className="flex justify-between items-center mt-3">
                  <span className={`text-[10px] font-mono ${countWords(answers[key]) >= L10_DATA.minWordsPerAnswer ? 'text-green-500' : 'text-zinc-600'}`}>
                    {countWords(answers[key])} palabras (Mín. {L10_DATA.minWordsPerAnswer})
                  </span>
                  {submitted && (
                    <span className={`text-[10px] font-black uppercase ${sc.pass ? 'text-green-500' : 'text-red-500'}`}>
                      {sc.pass ? '✓ Conceptos validados' : '✗ Argumento insuficiente'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* El Rector Oculto Appearance */}
          {showRector && (
            <div className={`bg-zinc-900 border-2 border-amber-500/50 rounded-3xl p-8 animate-in slide-in-from-bottom duration-1000 ${submitted && !scores?.rectorPass ? 'ring-2 ring-red-500' : ''}`}>
              <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(245,158,11,0.3)] animate-pulse border-2 border-amber-500">
                  🕶️
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-amber-500 tracking-[.3em]">EL RECTOR OCULTO</p>
                  <p className="text-xl font-serif italic text-zinc-100 uppercase">"{L10_DATA.secretQuestion.text}"</p>
                </div>
              </div>
              <textarea
                className="w-full bg-zinc-950 border border-amber-500/30 focus:border-amber-500 rounded-2xl p-6 text-zinc-300 outline-none h-32 transition-all font-serif italic text-lg"
                value={answers.secret}
                onChange={(e) => setAnswers((a) => ({ ...a, secret: e.target.value }))}
                disabled={submitted}
                placeholder="Esta es la pregunta final. No falles."
              />
            </div>
          )}
        </div>

        {!submitted ? (
          <button
            className={`btn btn-primary btn--lg w-full py-6 text-xl font-black tracking-tighter ${Object.values(answers).slice(0, 3).some((a) => countWords(a) < L10_DATA.minWordsPerAnswer) ? 'opacity-30 grayscale' : 'pulse'}`}
            onClick={handleSubmit}
            disabled={Object.values(answers).slice(0, 3).some((a) => countWords(a) < L10_DATA.minWordsPerAnswer)}
          >
            NOTIFICAR FINALIZACIÓN DE DEFENSA →
          </button>
        ) : !scores?.allPass && (
          <div className="bg-red-950/20 border-2 border-red-500/30 rounded-3xl p-8 animate-in shake duration-500">
            <h4 className="text-red-400 font-black uppercase mb-2 tracking-widest">DEFENSA COMPROMETIDA</h4>
            <p className="text-sm text-zinc-400 mb-6 italic">
              "El Tribunal ha detectado inconsistencias terminológicas. Total: {scores?.totalWords} palabras registradas. Revisá los conceptos clave marcados en rojo."
            </p>
            <button className="btn btn-ghost border-zinc-800 text-zinc-500 w-full uppercase text-xs font-bold" onClick={() => { setSubmitted(false); setScores(null); }}>
              Reestructurar Discurso
            </button>
          </div>
        )}
      </div>
    </LevelWrapper>
  );
}
