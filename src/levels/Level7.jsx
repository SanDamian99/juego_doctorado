import { useState } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L7_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level7({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(7);
  const [cart, setCart] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const totalCost = Object.entries(cart).reduce((sum, [id, qty]) => {
    const r = L7_DATA.resources.find((x) => x.id === id);
    return sum + (r ? r.base * qty : 0);
  }, 0);

  function setQty(id, qty) {
    if (submitted) return;
    setCart((c) => ({ ...c, [id]: qty }));
  }

  function handleSubmit() {
    const cartArr = Object.entries(cart).filter(([, q]) => q > 0).map(([id, qty]) => ({ id, qty }));
    const missing = L7_DATA.resources.filter((r) => r.required && (!cart[r.id] || cart[r.id] < 1));

    if (missing.length) {
      onCrisis();
      setResult({ score: 0, notes: [`⚠️ Faltan elementos obligatorios: ${missing.map((r) => r.name).join(', ')}`], pass: false });
      setSubmitted(true);
      return;
    }

    const res = L7_DATA.scoreStudy(cartArr);
    if (!res.pass) onCrisis();

    // Check for high prestige/balance
    if (res.score >= 90) {
      // Bonus logical flow handled by component or game state
    }

    setResult(res);
    setSubmitted(true);
  }

  const budgetProgress = (totalCost / 100) * 100;

  return (
    <LevelWrapper {...meta}>
      <div className="card max-w-2xl mx-auto">
        <p className="narrative mb-8 text-lg">{NARRATIVES.l7}</p>

        {/* HUD de Presupuesto */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8 shadow-inner overflow-hidden relative">
          <div className="flex justify-between items-center mb-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 font-black tracking-widest uppercase">Créditos de Investigación</span>
              <span className="text-2xl font-mono font-bold text-amber-500">💰 100.00 CD</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-zinc-500 font-black tracking-widest uppercase">Gasto Proyectado</span>
              <span className={`text-2xl font-mono font-bold ${totalCost > 100 ? 'text-red-500' : 'text-green-500'}`}>
                {totalCost.toFixed(2)} CD
              </span>
            </div>
          </div>

          <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700">
            <div
              className={`h-full transition-all duration-500 rounded-full ${totalCost > 100 ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-green-500'}`}
              style={{ width: `${Math.min(100, budgetProgress)}%` }}
            />
          </div>

          {totalCost > 100 && (
            <div className="mt-4 text-[10px] text-red-400 font-bold animate-pulse text-center">
              ⚠️ PRESUPUESTO EXCEDIDO: REDUCE RECURSOS O CANCELA LA INVESTIGACIÓN
            </div>
          )}
        </div>

        {/* Lista de Recursos */}
        <div className="grid gap-3 mb-10">
          {L7_DATA.resources.map((res) => {
            const qty = cart[res.id] || 0;
            const isFull = qty >= res.max;

            return (
              <div
                key={res.id}
                className={`
                  p-5 rounded-2xl border transition-all duration-200
                  ${qty > 0 ? 'bg-zinc-900 border-amber-500/30' : 'bg-zinc-900/40 border-zinc-800 opacity-60'}
                `}
              >
                <div className="flex justify-between items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{res.icon}</span>
                      <h4 className="font-bold text-zinc-100">{res.name}</h4>
                      {res.required && <span className="text-[9px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-full font-black uppercase">Esencial</span>}
                      {res.ethical && <span className="text-[9px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full font-black uppercase">Equity+</span>}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-3">{res.desc}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] bg-zinc-800 text-zinc-500 px-2 py-1 rounded font-mono">
                        {res.base} CD / u
                      </span>
                      <span className="text-[10px] text-zinc-600 italic">
                        Máx: {res.max}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-2 bg-zinc-950 p-2 rounded-xl border border-zinc-800">
                    <button
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-500 text-zinc-400 disabled:opacity-30 disabled:hover:border-zinc-800"
                      onClick={() => setQty(res.id, Math.min(res.max, qty + 1))}
                      disabled={isFull || submitted}
                    >
                      <span className="text-xl">+</span>
                    </button>
                    <span className={`w-10 text-center font-mono font-black text-lg ${qty > 0 ? 'text-amber-500' : 'text-zinc-700'}`}>
                      {qty}
                    </span>
                    <button
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 hover:border-amber-500 text-zinc-400 disabled:opacity-30 disabled:hover:border-zinc-800"
                      onClick={() => setQty(res.id, Math.max(0, qty - 1))}
                      disabled={qty === 0 || submitted}
                    >
                      <span className="text-xl">−</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {!submitted && (
          <button
            className={`btn btn-primary btn--lg w-full py-5 text-lg font-black tracking-tighter ${totalCost > 100 ? 'opacity-50 grayscale cursor-not-allowed' : 'pulse'}`}
            onClick={handleSubmit}
            disabled={totalCost > 100}
          >
            {totalCost > 100 ? 'PRESUPUESTO EXCEDIDO' : 'SOLICITAR FINANCIAMIENTO →'}
          </button>
        )}

        {result && (
          <div className={`mt-8 p-8 rounded-3xl border-2 animate-in slide-in-from-bottom duration-500 ${result.pass ? 'bg-green-950/20 border-green-500/50' : 'bg-red-950/20 border-red-500/50'}`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className={`text-xl font-bold ${result.pass ? 'text-green-400' : 'text-red-400'}`}>
                {result.pass ? 'DISEÑO VALIDADO' : 'PROPUESTA RECHAZADA'}
              </h3>
              <div className="text-right">
                <span className="text-[10px] text-zinc-500 block uppercase font-black">Score de Validez</span>
                <span className={`text-3xl font-mono font-black ${result.pass ? 'text-green-400' : 'text-red-400'}`}>
                  {result.score}/100
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {result.notes && result.notes.map((n, i) => (
                <div key={i} className="flex gap-3 text-sm text-zinc-300 items-start">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <p>{n}</p>
                </div>
              ))}
            </div>

            {result.pass ? (
              <button className="btn btn-primary w-full py-4 tracking-tighter font-black" onClick={onComplete}>
                INICIAR RECOLECCIÓN DE CAMPO →
              </button>
            ) : (
              <button className="btn btn-ghost border-red-500/30 text-red-500 w-full uppercase text-xs font-bold" onClick={() => { setSubmitted(false); setResult(null); setCart({}); }}>
                Revisar Plan de Gastos
              </button>
            )}
          </div>
        )}
      </div>
    </LevelWrapper>
  );
}
