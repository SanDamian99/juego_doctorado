/**
 * RankBadge.jsx — La Tesis Infinita
 * ==========================================
 * Badge visual que muestra el rango doctoral del jugador.
 *
 * @module components/common/RankBadge
 */
import { getRank } from '../../config/creditSystem.js';

export default function RankBadge({ credits }) {
    const rank = getRank(credits);

    return (
        <div className="group relative flex items-center gap-2 px-3 py-1 bg-zinc-900/50 border border-zinc-700/50 rounded-full hover:border-amber-500/50 transition-colors cursor-help">
            <span className="text-sm font-serif italic text-amber-200/80">
                {rank.title}
            </span>

            {/* Tooltip */}
            <div className="absolute top-full right-0 mt-2 w-48 p-2 bg-zinc-900 border border-amber-500/30 rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-xs text-zinc-300 leading-relaxed italic">
                "{rank.phrase}"
            </div>

            {/* Rank progression dot */}
            <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)] animate-pulse" />
        </div>
    );
}
