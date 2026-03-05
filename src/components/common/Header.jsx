/**
 * Header.jsx — La Tesis Infinita
 * ==========================================
 * Barra de estado fija en la parte superior de la pantalla.
 * Muestra estadísticas del jugador y accesos rápidos.
 *
 * @module components/common/Header
 */

import { fmtTime } from '../../utils/helpers.js';

import RankBadge from './RankBadge.jsx';

/**
 * Componente Header — barra de estado persistente del juego.
 *
 * @param {Object}   props
 * @param {string}   props.player      - Nombre del jugador
 * @param {number}   props.level       - Nivel actual (1–10)
 * @param {number}   props.elapsed     - Segundos transcurridos totales
 * @param {number}   props.coffee      - Tazas de café consumidas (cada 10 min = 1)
 * @param {number}   props.crises      - Contador de crisis existenciales
 * @param {number}   props.credits     - Créditos Doctorales (CD) acumulados
 * @param {Function} props.onDiary     - Callback al abrir el Diario de Investigación
 * @param {Function} props.onActivity  - Callback al abrir la Actividad Literaria
 */
export default function Header({ player, level, elapsed, coffee, crises, credits, onDiary, onActivity }) {
    return (
        <header className="header">
            <span className="header__logo">📚 La Tesis Infinita</span>

            <div className="stat-chip">
                <span aria-hidden="true">👤</span>
                <span>{player}</span>
            </div>

            <RankBadge credits={credits} />

            <div className="stat-chip" title="Créditos Doctorales (CD)">
                <span aria-hidden="true">💰</span>
                <span className="font-mono text-amber-100">{credits} CD</span>
            </div>

            <div className="stat-chip">
                <span aria-hidden="true">🎯</span>
                <span>Nivel {level}/10</span>
            </div>

            <div className="stat-chip">
                <span aria-hidden="true">⏱</span>
                <time dateTime={`PT${elapsed}S`}>{fmtTime(elapsed)}</time>
            </div>

            <div className="stat-chip stat-chip--coffee" title={`Café consumido: ${coffee} tazas`}>
                <span aria-hidden="true" style={{ position: 'relative' }}>
                    ☕
                    <span className="steam-icon" aria-hidden="true">〜</span>
                </span>
                <span>{coffee}</span>
            </div>

            <div className="stat-chip" title="Crisis existenciales">
                <span aria-hidden="true">😰</span>
                <span>{crises}</span>
            </div>

            <button
                className="btn btn-ghost btn--sm"
                onClick={onDiary}
                aria-label="Abrir Diario de Investigación"
            >
                📓 Diario
            </button>

            <button
                className="btn btn-secondary btn--sm"
                onClick={onActivity}
                aria-label="Abrir Actividad Literaria"
            >
                📖 Act. Literaria
            </button>
        </header>
    );
}
