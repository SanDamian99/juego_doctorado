import { NARRATIVES } from '../config/narratives.js';
import Confetti from '../components/common/Confetti.jsx';
import { fmtTime } from '../utils/helpers.js';

/**
 * @param {Object}   props
 * @param {string}   props.player       - Nombre del jugador
 * @param {number}   props.elapsed      - Segundos totales jugados
 * @param {number}   props.coffee       - Tazas de café acumuladas
 * @param {number}   props.crises       - Crisis existenciales sufridas
 * @param {number}   props.credits      - Créditos acumulados (Global CD)
 * @param {Array}    props.achievements - Logros desbloqueados
 * @param {Function} props.onActivity   - Abrir la Actividad Literaria
 * @param {Function} props.onRestart    - Reiniciar el juego
 */
export default function VictoryScreen({ player, elapsed, coffee, crises, credits, achievements = [], onActivity, onRestart }) {

    // Calculate Rank based on credits
    const getRank = () => {
        if (credits >= 900) return { title: "Doctorado Honoris Causa", class: "text-amber-500", shadow: "shadow-amber-500/20" };
        if (credits >= 700) return { title: "Científico de Élite", class: "text-indigo-400", shadow: "shadow-indigo-500/20" };
        return { title: "Doctor en Ciencias", class: "text-zinc-300", shadow: "shadow-white/5" };
    };

    const rank = getRank();

    const stats = [
        { icon: '⏱', label: 'Tiempo total', value: fmtTime(elapsed) },
        { icon: '☕', label: 'Resiliencia (Café)', value: `${coffee}` },
        { icon: '💰', label: 'Créditos (CD)', value: `${credits}` },
        { icon: '🏆', label: 'Logros', value: `${achievements.length}` },
    ];

    return (
        <main className="fade-in max-w-4xl mx-auto py-12 px-6 text-center">
            <Confetti />

            {/* Header / Title */}
            <div className="relative mb-12">
                <div className="text-8xl mb-4 animate-bounce-slow">🎓</div>
                <h1 className="text-5xl font-serif italic mb-2 tracking-tighter">
                    Doctor/a <span className="text-amber-500 underline decoration-amber-500/30 underline-offset-8">{player}</span>
                </h1>
                <p className={`text-sm font-black uppercase tracking-[.4em] ${rank.class}`}>
                    RANGO: {rank.title}
                </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 items-start mb-12">
                {/* Main Narrative Card */}
                <div className="lg:col-span-3 space-y-8">
                    <blockquote className="bg-zinc-900 border border-zinc-800 rounded-[3rem] p-10 text-left relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[80px] pointer-events-none" />
                        <p className="narrative text-xl italic leading-relaxed text-zinc-100 relative z-10 font-serif">
                            "{NARRATIVES.victory}"
                        </p>
                        <footer className="mt-8 flex justify-between items-center border-t border-zinc-800 pt-6">
                            <span className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase">Diploma: VALIDADO</span>
                            <cite className="text-amber-500 text-xs font-mono not-italic uppercase tracking-widest">— El Director de Tesis</cite>
                        </footer>
                    </blockquote>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 btn btn-primary py-5 text-lg font-black tracking-tighter shadow-xl shadow-amber-500/10" onClick={onActivity}>
                            📖 CRÓNICA LITERARIA DE LA TESIS →
                        </button>
                        <button className="sm:w-1/3 btn btn-ghost border-zinc-800 text-zinc-500 hover:text-zinc-100 py-5" onClick={onRestart}>
                            REINICIAR CARRERA
                        </button>
                    </div>
                </div>

                {/* Stats & Achievements Sidebar */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {stats.map(({ icon, label, value }) => (
                            <div key={label} className="bg-zinc-950 border border-zinc-900 p-6 rounded-3xl text-center hover:border-amber-500/30 transition-all group">
                                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{icon}</div>
                                <div className="text-[9px] uppercase font-black text-zinc-600 tracking-widest mb-1">{label}</div>
                                <div className="text-xl font-mono font-bold text-amber-500">{value}</div>
                            </div>
                        ))}
                    </div>

                    {/* Achievements List */}
                    <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-3xl text-left shadow-inner">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-6 flex items-center justify-between">
                            <span>Menciones de Honor</span>
                            <span className="text-amber-500">{achievements.length}</span>
                        </h4>
                        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {achievements.length > 0 ? achievements.map((ach, i) => (
                                <div key={i} className="flex gap-4 items-center bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 group hover:border-amber-500/20 transition-all">
                                    <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-xl shadow-inner group-hover:bg-amber-500/20 transition-all">
                                        ✨
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-zinc-200 leading-none mb-1 capitalize">
                                            {ach.replace(/_/g, ' ')}
                                        </p>
                                        <p className="text-[10px] text-zinc-600 uppercase font-black tracking-tighter line-clamp-1 italic">MÉRITO ACADÉMICO</p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-xs text-zinc-700 italic text-center py-8 px-4 border-2 border-dashed border-zinc-900 rounded-2xl">
                                    No se obtuvieron menciones de honor. Aprobación por persistencia.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
