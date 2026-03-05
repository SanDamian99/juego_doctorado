import { useState, useEffect, useRef } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { MAZE_ROWS, MAZE_COLS, MAZE_QUESTIONS, BLIND_CODING_MARKERS } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';
import { generateMaze, fmtTime } from '../utils/helpers.js';

/** @param {{ onComplete: Function, onCrisis: Function, onAchievement: Function }} props */
export default function Level6({ onComplete, onCrisis, onAchievement }) {
  const meta = getLevelMeta(6);
  const [maze] = useState(() => generateMaze(MAZE_ROWS, MAZE_COLS));
  const [pos, setPos] = useState({ r: 0, c: 0 });
  const [timeLeft, setTimeLeft] = useState(300);
  const [activeQ, setActiveQ] = useState(null);
  const [answeredQ, setAnsweredQ] = useState(new Set());
  const [markersFound, setMarkersFound] = useState(new Set());
  const [wrongPath, setWrongPath] = useState(null);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const mazeRef = useRef(null);
  const [timedOut, setTimedOut] = useState(false); // BUG-02 FIX

  // BUG-02 FIX: Timer properly calls onCrisis and sets timedOut state
  useEffect(() => {
    if (!started || finished || activeQ || timedOut) return;
    const iv = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setTimedOut(true);
          onCrisis();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [started, finished, activeQ, timedOut, onCrisis]);

  useEffect(() => { if (started) mazeRef.current?.focus(); }, [started]);

  // Handle blind coding markers
  useEffect(() => {
    const marker = BLIND_CODING_MARKERS.find(m => m.r === pos.r && m.c === pos.c);
    if (marker && !markersFound.has(`${marker.r},${marker.c}`)) {
      const updated = new Set([...markersFound, `${marker.r},${marker.c}`]);
      setMarkersFound(updated);
      if (updated.size === BLIND_CODING_MARKERS.length) {
        onAchievement('blind_coding');
      }
    }
  }, [pos, markersFound, onAchievement]);

  const DIR_MAP = {
    ArrowUp: [-1, 0, 'N'],
    ArrowDown: [1, 0, 'S'],
    ArrowLeft: [0, -1, 'W'],
    ArrowRight: [0, 1, 'E'],
    w: [-1, 0, 'N'], s: [1, 0, 'S'], a: [0, -1, 'W'], d: [0, 1, 'E'],
  };

  function move(dr, dc, dir) {
    if (!started || activeQ || finished) return;
    const { r, c } = pos;
    const nr = r + dr, nc = c + dc;
    if (nr < 0 || nr >= MAZE_ROWS || nc < 0 || nc >= MAZE_COLS) return;
    if (maze[r][c].walls[dir]) return; // hay pared

    // Check for questions
    const qHere = MAZE_QUESTIONS.find((q) => q.r === nr && q.c === nc && !answeredQ.has(`${nr},${nc}`));
    if (qHere) { setActiveQ({ ...qHere, nr, nc }); return; }

    setPos({ r: nr, c: nc });
    if (nr === MAZE_ROWS - 1 && nc === MAZE_COLS - 1) setFinished(true);
  }

  function handleKey(e) {
    const d = DIR_MAP[e.key];
    if (d) { e.preventDefault(); move(...d); }
  }

  function answerQ(choice) {
    if (!activeQ) return;
    const ok = choice === activeQ.better;
    if (!ok) {
      onCrisis();
      setWrongPath(activeQ.explain);
      setTimeout(() => setWrongPath(null), 5000);
    }
    setAnsweredQ((s) => new Set([...s, `${activeQ.nr},${activeQ.nc}`]));
    setPos({ r: activeQ.nr, c: activeQ.nc });
    setActiveQ(null);
    if (activeQ.nr === MAZE_ROWS - 1 && activeQ.nc === MAZE_COLS - 1) setFinished(true);
  }

  const cellSize = Math.min(24, Math.floor(400 / MAZE_COLS));

  // BUG-02 FIX: Show a real timeout screen, not a silent reset
  if (timedOut && !finished) return (
    <LevelWrapper {...meta}>
      <div className="card text-center p-12">
        <div className="text-7xl mb-6">⏰</div>
        <h3 className="text-3xl font-serif italic text-red-400 mb-4">¡TIEMPO AGOTADO!</h3>
        <p className="narrative mb-8 text-zinc-400 text-lg italic">
          "El comité cerró el laberinto. Necesitás más velocidad analítica."
        </p>
        <button
          className="btn btn-secondary btn--lg py-4"
          onClick={() => { setTimedOut(false); setTimeLeft(300); setPos({ r: 0, c: 0 }); setAnsweredQ(new Set()); }}
        >
          Reintentar el Laberinto →
        </button>
      </div>
    </LevelWrapper>
  );

  if (!started) return (
    <LevelWrapper {...meta}>
      <div className="card text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none overflow-hidden font-mono text-[8px] leading-tight">
          {Array(100).fill("NULL POINTER EXCEPTION SELECCIÓN DE DATOS SESGO COGNITIVO ").join("")}
        </div>

        <p className="narrative mb-8 text-left relative z-10">{NARRATIVES.l6}</p>

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6 mb-8 text-left relative z-10">
          <h4 className="text-amber-500 font-black uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="text-lg">📋</span> Protocolo de Navegación:
          </h4>
          <ul className="space-y-3 text-sm text-zinc-300">
            <li className="flex gap-3">
              <span className="text-amber-500 font-bold">01.</span>
              <span>Usa las flechas o <kbd className="bg-zinc-800 px-1 border border-zinc-700 rounded text-[10px]">WASD</kbd>.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-500 font-bold">02.</span>
              <span>Tenés <span className="text-amber-400 font-bold">5 minutos</span> antes de que el comité cierre el laberinto.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-amber-500 font-bold">03.</span>
              <span className="italic">Side Quest:</span> <span>Encontrá los 3 puntos de "Blind Coding" para auditoría ética.</span>
            </li>
          </ul>
        </div>

        <button className="btn btn-primary btn--lg w-full py-5 text-lg font-black tracking-tighter" onClick={() => setStarted(true)}>
          INICIAR AUDITORÍA METODOLÓGICA →
        </button>
      </div>
    </LevelWrapper>
  );

  if (finished) return (
    <LevelWrapper {...meta}>
      <div className="card text-center p-12">
        <div className="text-7xl mb-6 bounce-slow">🏆</div>
        <h3 className="text-3xl font-serif italic text-green-400 mb-4">¡Salida Consolidada!</h3>
        <p className="narrative mb-8 text-lg">
          "No hay GPS. No hay Waze. Hay un montón de papers que se contradicen y un director en Estambul. Y aun así, llegaste."
        </p>
        <div className="grid gap-4 max-w-sm mx-auto">
          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex justify-between items-center text-xs">
            <span className="text-zinc-500 uppercase font-black">Markers Éticos Found:</span>
            <span className="text-amber-500 font-bold font-mono">{markersFound.size}/3</span>
          </div>
          <button className="btn btn-primary btn--lg py-4" onClick={onComplete}>AVANZAR A RECOLECCIÓN →</button>
        </div>
      </div>
    </LevelWrapper>
  );

  return (
    <LevelWrapper {...meta}>
      <div className="card max-w-2xl mx-auto">
        {/* Header Stats */}
        <div className="flex justify-between items-center mb-6 bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800 backdrop-blur-md">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-black tracking-widest">TIEMPO RESTANTE</span>
            <span className={`font-mono text-lg font-bold ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-amber-500'}`}>
              {fmtTime(timeLeft)}
            </span>
          </div>

          <div className="flex gap-4">
            <div className="text-right">
              <span className="text-[10px] text-zinc-500 font-black tracking-widest">MARKERS FOUND</span>
              <div className="flex gap-1 mt-0.5">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${markersFound.size > i ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-zinc-800'}`} />
                ))}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-zinc-500 font-black tracking-widest">DILEMAS</span>
              <div className="font-mono text-sm text-zinc-400">{answeredQ.size}/{MAZE_QUESTIONS.length}</div>
            </div>
          </div>
        </div>

        {wrongPath && (
          <div className="mb-4 p-4 bg-amber-500/10 border-l-4 border-amber-500 rounded-r-xl text-xs text-amber-200/80 animate-in slide-in-from-left duration-300">
            <span className="font-black text-amber-500 block mb-1">CORRECCIÓN METODOLÓGICA:</span>
            {wrongPath}
          </div>
        )}

        {/* HUD de Dilema */}
        <div className="relative">
          {activeQ && (
            <div className="absolute inset-0 z-50 bg-zinc-950/90 backdrop-blur-sm rounded-3xl flex items-center justify-center p-8 border-2 border-amber-500/50">
              <div className="max-w-md w-full text-center">
                <span className="text-4xl mb-4 block">🔀</span>
                <h3 className="text-xl font-serif italic mb-8 text-white leading-snug">"{activeQ.question}"</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <button className="btn btn-ghost border-zinc-700 hover:border-amber-500 hover:bg-amber-500/10 text-xs py-4 px-6 leading-tight" onClick={() => answerQ('left')}>
                    {activeQ.paths.left}
                  </button>
                  <button className="btn btn-ghost border-zinc-700 hover:border-amber-500 hover:bg-amber-500/10 text-xs py-4 px-6 leading-tight" onClick={() => answerQ('right')}>
                    {activeQ.paths.right}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Maze Surface — BUG-09 FIX: onClick re-focuses so keys work after clicking mobile buttons */}
          <div
            ref={mazeRef}
            tabIndex={0}
            onKeyDown={handleKey}
            onClick={() => mazeRef.current?.focus()}
            className="flex justify-center outline-none select-none focus:ring-2 focus:ring-amber-500/30 rounded-3xl"
            aria-label="Maze navigation"
          >
            <div className="bg-zinc-950 p-4 rounded-3xl shadow-2xl border border-zinc-800">
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${MAZE_COLS}, ${cellSize}px)` }}>
                {Array.from({ length: MAZE_ROWS }, (_, r) =>
                  Array.from({ length: MAZE_COLS }, (_, c) => {
                    const cell = maze[r][c];
                    const isPlayer = pos.r === r && pos.c === c;
                    const isExit = r === MAZE_ROWS - 1 && c === MAZE_COLS - 1;
                    const isQ = MAZE_QUESTIONS.some(q => q.r === r && q.c === c && !answeredQ.has(`${r},${c}`));
                    const hasMarker = BLIND_CODING_MARKERS.some(m => m.r === r && m.c === c && !markersFound.has(`${r},${c}`));

                    let bg = '#09090b';
                    let content = null;

                    if (isPlayer) bg = '#f59e0b';
                    else if (isExit) bg = '#10b981';
                    else if (isQ) bg = '#6366f133';
                    else if (hasMarker) bg = '#f59e0b11';

                    return (
                      <div
                        key={`${r}-${c}`}
                        className="relative transition-colors duration-100"
                        style={{
                          width: cellSize,
                          height: cellSize,
                          background: bg,
                          borderTop: cell.walls.N ? '1px solid #27272a' : 'none',
                          borderBottom: cell.walls.S ? '1px solid #27272a' : 'none',
                          borderLeft: cell.walls.W ? '1px solid #27272a' : 'none',
                          borderRight: cell.walls.E ? '1px solid #27272a' : 'none',
                        }}
                      >
                        {isPlayer && <div className="absolute inset-1 bg-white/20 rounded-full animate-ping" />}
                        {isExit && <div className="absolute inset-0 flex items-center justify-center text-[10px]">🏁</div>}
                        {isQ && !isPlayer && <div className="absolute inset-0 flex items-center justify-center text-[10px] text-indigo-400">?</div>}
                        {hasMarker && !isPlayer && <div className="absolute inset-0 flex items-center justify-center text-[10px] animate-pulse">👁️</div>}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Control Buttons (Mobile Optimized) */}
        <div className="mt-8 grid grid-cols-3 gap-2 w-32 mx-auto">
          <div />
          <button className="btn btn-ghost w-10 h-10 p-0 border-zinc-800" onClick={() => move(-1, 0, 'N')}>↑</button>
          <div />
          <button className="btn btn-ghost w-10 h-10 p-0 border-zinc-800" onClick={() => move(0, -1, 'W')}>←</button>
          <button className="btn btn-ghost w-10 h-10 p-0 border-zinc-800" onClick={() => move(1, 0, 'S')}>↓</button>
          <button className="btn btn-ghost w-10 h-10 p-0 border-zinc-800" onClick={() => move(0, 1, 'E')}>→</button>
        </div>
      </div>
    </LevelWrapper>
  );
}
