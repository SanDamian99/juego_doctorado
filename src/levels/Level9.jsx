import { useState } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L9_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { countWords } from '../utils/helpers.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level9({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(9);
  const [selected, setSelected] = useState(new Set());
  const [corrections, setCorr] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  function toggleError(id) {
    if (submitted) return;
    const s = new Set(selected);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelected(s);
  }

  function handleSubmit() {
    const found = L9_DATA.errors.filter((e) => selected.has(e.id));
    const withCorr = found.filter((e) => corrections[e.id] && countWords(corrections[e.id]) >= L9_DATA.minWordsPerCorrection);

    // Check for "Humo" keywords in corrections
    const hasSmoke = Object.values(corrections).some(text =>
      L9_DATA.smokeKeywords.some(kw => text.toLowerCase().includes(kw.toLowerCase()))
    );

    let finalScore = withCorr.length;
    if (hasSmoke) {
      finalScore = Math.max(0, finalScore - 2);
      onCrisis(); // Smoke detection penalty
    }

    const pass = finalScore >= L9_DATA.minCorrectionsToPass;
    if (!pass) onCrisis();

    setResult({
      score: finalScore,
      found: found.length,
      pass,
      hasSmoke,
      revisorComment: pass ? "A regañadientes, acepto que tiene mérito." : L9_DATA.revisor2Sarcasm
    });

    if (pass && found.length === L9_DATA.errors.length && !hasSmoke) {
      onAchievement('rigorous_reviewer');
    }

    setSubmitted(true);
  }

  function renderArticle() {
    let parts = [L9_DATA.article];

    L9_DATA.errors.forEach((err) => {
      const newParts = [];
      parts.forEach((p) => {
        if (typeof p !== 'string') {
          newParts.push(p);
          return;
        }
        const pieces = p.split(err.pos);
        pieces.forEach((piece, idx) => {
          newParts.push(piece);
          if (idx < pieces.length - 1) {
            const isSel = selected.has(err.id);
            newParts.push(
              <button
                key={`m-${err.id}-${idx}`}
                onClick={() => toggleError(err.id)}
                className={`
                  inline-block px-1 mx-0.5 rounded transition-all cursor-pointer font-bold border-b-2
                  ${isSel ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-transparent border-amber-500/50 text-amber-600 hover:bg-amber-500/20'}
                `}
              >
                {err.pos}
              </button>
            );
          }
        });
      });
      parts = newParts;
    });

    return parts.map((p, i) => <span key={i} className="leading-loose">{p}</span>);
  }

  return (
    <LevelWrapper {...meta}>
      <div className="card max-w-3xl mx-auto overflow-hidden">
        <div className="flex justify-between items-start mb-6 border-b border-zinc-800 pb-4">
          <p className="narrative flex-1 text-lg italic leading-relaxed pr-6">{NARRATIVES.l9}</p>
          <div className="bg-red-950/20 border border-red-500/30 p-3 rounded-xl flex items-center gap-3 animate-pulse">
            <span className="text-2xl">👺</span>
            <div className="text-[9px] uppercase font-black text-red-500 leading-none">
              REVISOR 2<br /><span className="text-zinc-500">CONECTADO</span>
            </div>
          </div>
        </div>

        {/* Article View */}
        <div className="bg-zinc-50 text-zinc-900 rounded-3xl p-8 mb-8 shadow-2xl relative rotate-[-0.5deg] border-4 border-zinc-300">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none select-none italic font-serif">CONFIDENCIAL / DRAFT</div>
          <h4 className="font-mono text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4 border-b border-zinc-200 pb-2 flex justify-between">
            <span>Manuscript ID: THESIS-2024-X</span>
            <span>{selected.size}/{L9_DATA.errors.length} Flags</span>
          </h4>
          <div className="font-serif leading-relaxed text-sm md:text-base space-y-4 text-justify">
            {renderArticle()}
          </div>
        </div>

        {/* Warning about smoke keywords */}
        {!submitted && (
          <div className="mb-6 p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex items-center gap-4">
            <span className="text-xl">💡</span>
            <p className="text-xs text-zinc-400 italic">
              "Evitá el humo. Palabras como <span className="text-amber-500 font-bold">'{L9_DATA.smokeKeywords.slice(0, 3).join("', '")}'</span> disparan las alertas del Revisor 2 y restan puntos."
            </p>
          </div>
        )}

        {/* Annotations */}
        <div className="space-y-4 mb-8">
          {L9_DATA.errors.map((err) =>
            selected.has(err.id) && (
              <div key={err.id} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 animate-in slide-in-from-left duration-300">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black uppercase text-red-500 tracking-widest bg-red-500/10 px-2 py-1 rounded">
                    Error Detectado: {err.label}
                  </span>
                  {!submitted && (
                    <span className={`text-[10px] font-mono ${countWords(corrections[err.id] || '') >= L9_DATA.minWordsPerCorrection ? 'text-green-500' : 'text-zinc-600'}`}>
                      {countWords(corrections[err.id] || '')}/{L9_DATA.minWordsPerCorrection} palabras
                    </span>
                  )}
                </div>

                {submitted ? (
                  <div className="space-y-2">
                    <p className="text-sm text-zinc-400 font-mono italic">Su corrección: "{corrections[err.id]}"</p>
                    <p className="text-sm text-green-400 font-bold">✓ Respuesta Esperada: {err.explanation}</p>
                  </div>
                ) : (
                  <textarea
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-500 rounded-xl p-4 text-sm text-zinc-300 outline-none h-24 transition-all"
                    placeholder="Escribí tu refutación técnica aquí..."
                    value={corrections[err.id] || ''}
                    onChange={(e) => setCorr((c) => ({ ...c, [err.id]: e.target.value }))}
                  />
                )}
              </div>
            )
          )}
        </div>

        {!submitted ? (
          <button
            className={`btn btn-primary btn--lg w-full py-5 text-lg font-black tracking-tighter ${selected.size < L9_DATA.minErrorsToFind ? 'opacity-30 grayscale cursor-not-allowed' : 'pulse'}`}
            onClick={handleSubmit}
            disabled={selected.size < L9_DATA.minErrorsToFind}
          >
            {selected.size < L9_DATA.minErrorsToFind
              ? `DETECCIÓN INCOMPLETA (MÍN. ${L9_DATA.minErrorsToFind})`
              : 'ENVIAR REVISIÓN AL COMITÉ →'}
          </button>
        ) : (
          <div className={`p-8 rounded-3xl border-2 animate-in zoom-in duration-500 ${result.pass ? 'bg-green-950/20 border-green-500/50' : 'bg-red-950/20 border-red-500/50'}`}>
            <div className="flex items-start gap-6 mb-6">
              <span className="text-5xl">👺</span>
              <div>
                <p className="text-[10px] font-black uppercase text-red-500 tracking-widest mb-1">Feedback del Revisor 2:</p>
                <p className="text-xl font-serif italic text-zinc-100 italic leading-snug">
                  "{result.revisorComment}"
                </p>
                {result.hasSmoke && (
                  <p className="text-xs text-red-400 font-black mt-2 uppercase tracking-tighter animate-pulse">
                    ⚠️ DETECTADO CONTENIDO "HUMO" EN LAS EXPLICACIONES. PENALIZACIÓN APLICADA.
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center mb-8 bg-zinc-950/50 p-4 rounded-xl">
              <span className="text-zinc-500 font-black uppercase text-[10px]">Efectividad de Revisión:</span>
              <span className={`text-2xl font-mono font-bold ${result.pass ? 'text-green-400' : 'text-red-400'}`}>
                {result.score}/{L9_DATA.errors.length}
              </span>
            </div>

            {result.pass ? (
              <button className="btn btn-primary w-full py-4 tracking-tighter font-black" onClick={onComplete}>
                IR A LA DEFENSA FINAL →
              </button>
            ) : (
              <button className="btn btn-ghost border-red-500/30 text-red-500 w-full uppercase text-xs font-bold" onClick={() => { setSubmitted(false); setResult(null); }}>
                VOLVER A REVISAR (BAJO PROPIA RESPONSABILIDAD)
              </button>
            )}
          </div>
        )}
      </div>
    </LevelWrapper>
  );
}
