/**
 * Confetti.jsx — La Tesis Infinita
 * ==========================================
 * Efecto visual de confetti para la pantalla de victoria.
 * Renderiza 80 piezas con colores y animaciones aleatorias.
 *
 * @module components/common/Confetti
 */

/** Colores del confetti — paleta del juego + colores festivos. */
const COLORS = ['#F59E0B', '#6366F1', '#10B981', '#EF4444', '#EC4899', '#8B5CF6', '#F97316', '#06B6D4'];

/**
 * Genera una pieza de confetti con propiedades aleatorias.
 * @param {number} id - Índice único de la pieza
 * @returns {Object} Props de la pieza
 */
function createPiece(id) {
    return {
        id,
        color: COLORS[id % COLORS.length],
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        duration: 2 + Math.random() * 3,
        size: 7 + Math.random() * 9,
        shape: id % 3 === 0 ? '50%' : id % 3 === 1 ? '2px' : '0',
    };
}

/**
 * Componente Confetti — animación de celebración al completar el juego.
 * Usa CSS animation `confettiFall` definida en globals.css.
 */
export default function Confetti() {
    const pieces = Array.from({ length: 80 }, (_, i) => createPiece(i));

    return (
        <div aria-hidden="true">
            {pieces.map((p) => (
                <div
                    key={p.id}
                    className="confetti-piece"
                    style={{
                        left: `${p.left}%`,
                        background: p.color,
                        width: p.size,
                        height: p.size,
                        borderRadius: p.shape,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}
