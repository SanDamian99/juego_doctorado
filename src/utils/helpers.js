/**
 * helpers.js — La Tesis Infinita
 * ============================================
 * Funciones utilitarias puras compartidas entre componentes.
 * Todas las funciones son puras (sin efectos secundarios).
 *
 * @module utils/helpers
 */

/**
 * Formatea segundos como string MM:SS.
 * @param {number} totalSeconds - Segundos totales (entero no-negativo).
 * @returns {string} Tiempo formateado, e.g. "3:07".
 *
 * @example
 * fmtTime(187) // "3:07"
 * fmtTime(60)  // "1:00"
 */
export function fmtTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Mezcla un array de forma aleatoria usando el algoritmo Fisher-Yates.
 * No muta el array original — retorna una copia mezclada.
 *
 * @template T
 * @param {T[]} array - Array a mezclar.
 * @returns {T[]} Nueva copia del array mezclada.
 *
 * @example
 * shuffle([1, 2, 3, 4]) // → [3, 1, 4, 2] (orden aleatorio)
 */
export function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

/**
 * Cuenta el número de palabras en un string.
 * Divide por espacios en blanco y filtra tokens vacíos.
 *
 * @param {string} text - Texto a analizar.
 * @returns {number} Cantidad de palabras.
 *
 * @example
 * countWords("hola mundo")    // 2
 * countWords("  un  texto ") // 2
 * countWords("")              // 0
 */
export function countWords(text) {
    if (!text || typeof text !== 'string') return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Verifica si un texto contiene al menos `minCount` keywords
 * de una lista dada (búsqueda case-insensitive y partial-match).
 *
 * @param {string}   text       - Respuesta del jugador.
 * @param {string[]} keywords   - Lista de palabras clave a buscar.
 * @param {number}   [minCount=1] - Mínimo de keywords requeridas.
 * @returns {{ found: string[], score: number, pass: boolean }}
 *
 * @example
 * checkKeywords("uso participatory knowing", ["participatory", "procedural"], 1)
 * // → { found: ["participatory"], score: 100, pass: true }
 */
export function checkKeywords(text, keywords, minCount = 1) {
    const lower = text.toLowerCase();
    const found = keywords.filter((k) => lower.includes(k.toLowerCase()));
    const score = Math.min(100, Math.round((found.length / Math.max(minCount, 1)) * 100));
    return { found, score, pass: found.length >= minCount };
}

/**
 * Genera un laberinto perfecto usando el algoritmo Recursive Backtracker.
 *
 * Retorna una grilla 2D donde cada celda tiene un objeto `walls`
 * con las cuatro direcciones cardinales (N, S, E, W).
 * Una pared en `true` significa que hay pared; `false` = hay paso.
 *
 * @param {number} rows - Número de filas de la grilla.
 * @param {number} cols - Número de columnas de la grilla.
 * @returns {Array<Array<{walls: {N:boolean, S:boolean, E:boolean, W:boolean}}>>}
 *
 * @example
 * const maze = generateMaze(10, 10);
 * maze[0][0].walls.N // → true (borde exterior)
 */
export function generateMaze(rows, cols) {
    // Inicializar grilla con todas las paredes cerradas
    const grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({
            walls: { N: true, S: true, E: true, W: true },
            visited: false,
        }))
    );

    /**
     * Retorna celdas vecinas no visitadas con información de dirección.
     * @param {number} r - Fila actual.
     * @param {number} c - Columna actual.
     * @returns {Array<{r:number, c:number, d1:string, d2:string}>}
     */
    function getNeighbors(r, c) {
        return [
            { dr: -1, dc: 0, d1: 'N', d2: 'S' },
            { dr: 1, dc: 0, d1: 'S', d2: 'N' },
            { dr: 0, dc: -1, d1: 'W', d2: 'E' },
            { dr: 0, dc: 1, d1: 'E', d2: 'W' },
        ]
            .filter(({ dr, dc }) => {
                const nr = r + dr;
                const nc = c + dc;
                return nr >= 0 && nr < rows && nc >= 0 && nc < cols && !grid[nr][nc].visited;
            })
            .map(({ dr, dc, d1, d2 }) => ({ r: r + dr, c: c + dc, d1, d2 }));
    }

    // Recursive Backtracker (stack-based para evitar stack overflow en grillas grandes)
    const stack = [];
    let current = { r: 0, c: 0 };
    grid[0][0].visited = true;
    stack.push(current);

    while (stack.length > 0) {
        const neighbors = getNeighbors(current.r, current.c);
        if (neighbors.length > 0) {
            const next = neighbors[Math.floor(Math.random() * neighbors.length)];
            // Derribar pared entre current y next
            grid[current.r][current.c].walls[next.d1] = false;
            grid[next.r][next.c].walls[next.d2] = false;
            grid[next.r][next.c].visited = true;
            stack.push(next);
            current = next;
        } else {
            current = stack.pop();
        }
    }

    return grid;
}
