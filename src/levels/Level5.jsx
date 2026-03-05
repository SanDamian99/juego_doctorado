import { useState, useEffect } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L5_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level5({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(5);
  const [profIdx, setProfIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [perfectRun, setPerfectRun] = useState(true);
  const [isDone, setIsDone] = useState(false);

  const prof = L5_DATA.committee[profIdx];
  const question = prof ? prof.questions[qIdx] : null;
  const totalQ = L5_DATA.committee.reduce((s, p) => s + p.questions.length, 0);
  const isLastQuestion = answers.length === totalQ;

  useEffect(() => {
    if (isDone && perfectRun) {
      onAchievement('data_scientist');
    }
  }, [isDone, perfectRun, onAchievement]);

  function handleAnswer(idx) {
    if (selected !== null) return;
    setSelected(idx);
    const ok = idx === question.correct;
    if (!ok) {
      onCrisis();
      setPerfectRun(false);
    }
    setFeedback({ ok, msg: question.explain });
    setAnswers((a) => [...a, { ok, profIdx, qIdx }]);
  }

  function handleNext() {
    setSelected(null);
    setFeedback(null);
    if (qIdx + 1 < prof.questions.length) {
      setQIdx((q) => q + 1);
    } else if (profIdx + 1 < L5_DATA.committee.length) {
      setProfIdx((p) => p + 1);
      setQIdx(0);
    } else {
      setIsDone(true);
    }
  }

  const correctCount = answers.filter((a) => a.ok).length;

  if (isDone) {
    return (
      <LevelWrapper {...meta}>
        <div className="card text-center p-12">
          <div className="mb-8 relative flex justify-center">
            <span className="text-6xl animate-bounce-slow">🎓</span>
            {perfectRun && (
              <div className="absolute top-0 right-1/4 bg-amber-500 text-white text-[10px] px-2 py-1 rounded-full font-black animate-pulse shadow-lg">
                ELITE
              </div>
            )}
          </div>

          <h3 className={`text-3xl font-serif italic mb-4 ${perfectRun ? 'text-amber-400' : 'text-zinc-300'}`}>
            {correctCount}/{totalQ} Decisiones Robustas
          </h3>

          <div className="bg-zinc-900/50 border border-zinc-700/50 rounded-2xl p-6 mb-8 shadow-inner">
            <p className="narrative text-lg mb-4 text-zinc-200">
              {perfectRun
                ? L5_DATA.bonusText
                : '"Hasta acá las preguntas tenían una respuesta. A partir de ahora, las preguntas te tienen a vos."'}
            </p>
            {perfectRun && (
              <div className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 font-bold text-sm tracking-widest">
                🏆 {L5_DATA.bonusTitle}
              </div>
            )}
          </div>

          <div className="grid gap-3 max-w-sm mx-auto">
            {correctCount >= 6 ? (
              <button className="btn btn-primary btn--lg w-full py-4 shadow-[0_0_30px_rgba(245,158,11,0.2)]" onClick={onComplete}>
                PASAR AL LABERINTO METODOLÓGICO →
              </button>
            ) : (
              <div className="p-6 bg-red-950/20 border border-red-500/30 rounded-xl">
                <p className="text-red-400 text-sm mb-4">El comité no está convencido con {correctCount}/{totalQ}. Exigen rigor (mín. 6).</p>
                <button className="btn btn-ghost border-red-500/30 text-red-500 w-full" onClick={() => { setAnswers([]); setProfIdx(0); setQIdx(0); setPerfectRun(true); setSelected(null); setFeedback(null); }}>
                  Volver a Enfrentar al Comité
                </button>
              </div>
            )}
          </div>
        </div>
      </LevelWrapper>
    );
  }

  return (
    <LevelWrapper {...meta}>
      <div className="card">
        <div className="flex flex-col md:flex-row gap-6 mb-8 justify-between items-start">
          <p className="narrative flex-1 text-lg leading-relaxed">{NARRATIVES.l5}</p>
          <div className="flex gap-2 bg-zinc-900 p-2 rounded-xl border border-zinc-800 self-stretch md:self-auto">
            {L5_DATA.committee.map((p, i) => {
              const isDone = i < profIdx;
              const isCurrent = i === profIdx;
              const profAnswers = answers.filter(a => a.profIdx === i);
              const profCorrect = profAnswers.filter(a => a.ok).length;

              return (
                <div
                  key={i}
                  className={`flex-1 min-w-[80px] p-2 rounded-lg border transition-all flex flex-col items-center justify-center
                    ${isCurrent ? 'bg-amber-500/10 border-amber-500' : isDone ? 'bg-green-950/10 border-green-500/30' : 'bg-zinc-900 border-zinc-700 opacity-40'}
                  `}
                >
                  <span className="text-xl mb-1">{p.icon}</span>
                  <span className={`text-[8px] font-black uppercase tracking-widest text-center ${isCurrent ? 'text-amber-500' : 'text-zinc-500'}`}>
                    {p.name.split(' ')[1]}
                  </span>
                  <div className="flex gap-0.5 mt-1">
                    {p.questions.map((_, qi) => {
                      const ans = profAnswers.find(a => a.qIdx === qi);
                      const isQDone = !!ans;
                      return (
                        <div key={qi} className={`w-1.5 h-1.5 rounded-full ${ans ? (ans.ok ? 'bg-green-500' : 'bg-red-500') : (isCurrent && qi === qIdx ? 'bg-amber-500 animate-pulse' : 'bg-zinc-700')}`} />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pregunta actual */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden transition-all duration-500">
          <div className="absolute top-0 right-0 p-8 opacity-5 filter grayscale">
            <span className="text-[120px]">{prof.icon}</span>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-3xl bg-zinc-800" style={{ border: `2px solid ${prof.color}40` }}>
                {prof.icon}
              </div>
              <div className="text-left">
                <p className="font-black uppercase tracking-[.2em] text-xs" style={{ color: prof.color }}>{prof.name}</p>
                <p className="text-[10px] text-zinc-500 font-mono italic">{prof.role}</p>
              </div>
            </div>

            <h2 className="text-xl md:text-2xl font-serif italic mb-8 leading-snug text-zinc-100">
              "{question.q}"
            </h2>

            <div className="grid gap-3">
              {question.opts.map((opt, i) => {
                const isCorrect = selected !== null && i === question.correct;
                const isWrong = selected === i && i !== question.correct;

                return (
                  <button
                    key={i}
                    disabled={selected !== null}
                    onClick={() => handleAnswer(i)}
                    className={`
                      w-full p-4 text-left rounded-xl border-2 transition-all duration-200 group relative
                      ${selected === null ? 'bg-zinc-900/50 border-zinc-700 hover:border-amber-500/50 hover:bg-amber-500/5' :
                        isCorrect ? 'bg-green-950/20 border-green-500 text-green-200 shadow-[0_0_20px_rgba(34,197,94,0.1)]' :
                          isWrong ? 'bg-red-950/20 border-red-500 text-red-200 animate-shake' : 'bg-zinc-900 border-zinc-800 opacity-40'}
                    `}
                  >
                    <div className="flex items-center">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center mr-4 text-xs font-black transition-colors ${selected === null ? 'bg-zinc-800 group-hover:bg-amber-500' : isCorrect ? 'bg-green-500' : isWrong ? 'bg-red-500' : 'bg-zinc-800'}`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-sm md:text-base font-medium">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {feedback && (
              <div className={`mt-8 p-6 rounded-2xl border-l-4 animate-in fade-in slide-in-from-top-2 duration-300 ${feedback.ok ? 'bg-green-950/20 border-green-500 text-green-200/90' : 'bg-red-950/20 border-red-500 text-red-200/90'}`}>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{feedback.ok ? '✅' : '❌'}</span>
                  <div>
                    <p className="font-bold mb-1">{feedback.ok ? 'PUNTO VÁLIDO' : 'FALLA ARGUMENTAL'}</p>
                    <p className="text-sm italic leading-relaxed">{feedback.msg}</p>
                  </div>
                </div>
              </div>
            )}

            {selected !== null && (
              <div className="mt-8 flex justify-end">
                <button className="btn btn-primary btn--lg group" onClick={handleNext}>
                  {isLastQuestion ? 'ESCUCHAR VEREDICTO FINAL' : 'Siguiente pregunta'}
                  <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </LevelWrapper>
  );
}
