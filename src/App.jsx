/**
 * App.jsx — La Tesis Infinita
 * ==========================================
 * Componente raíz de la aplicación.
 *
 * Maneja la máquina de estados del juego:
 *   intro → level → transition → level → ... → victory → activity
 *
 * Estado global persistente en memoria (sin sessionStorage/localStorage):
 *   - player:          Nombre del jugador
 *   - currentLevel:    Nivel activo (1–10)
 *   - completed:       Array de IDs de niveles completados
 *   - elapsed:         Segundos de juego transcurridos
 *   - coffee:          Tazas de café acumuladas (1 por cada 10 min)
 *   - crises:          Número de errores/crisis existenciales
 *   - notes:           Texto libre del panel de pistas
 *   - totalHintsUsed:  Total de pistas reveladas
 *
 * @module App
 */
import { useState, useEffect, useCallback } from 'react';

// ── Persistence helpers (sessionStorage — clears when tab closes) ───────────
const SAVE_KEY = 'thesis_infinita_save';

function loadSave() {
    try {
        const raw = sessionStorage.getItem(SAVE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
}

function writeSave(state) {
    try { sessionStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch { }
}

function clearSave() {
    try { sessionStorage.removeItem(SAVE_KEY); } catch { }
}


import Header from './components/common/Header.jsx';
import HintPanel from './components/common/HintPanel.jsx';
import Transition from './components/common/Transition.jsx';
import ToastSystem from './components/common/ToastSystem.jsx';

import IntroScreen from './screens/IntroScreen.jsx';
import LevelMap from './screens/LevelMap.jsx';
import VictoryScreen from './screens/VictoryScreen.jsx';
import ActivityScreen from './screens/ActivityScreen.jsx';

import Level1 from './levels/Level1.jsx';
import Level2 from './levels/Level2.jsx';
import Level3 from './levels/Level3.jsx';
import Level4 from './levels/Level4.jsx';
import Level5 from './levels/Level5.jsx';
import Level6 from './levels/Level6.jsx';
import Level7 from './levels/Level7.jsx';
import Level8 from './levels/Level8.jsx';
import Level9 from './levels/Level9.jsx';
import Level10 from './levels/Level10.jsx';

import { LEVELS, getLevelMeta } from './config/levels.js';
import { NARRATIVES } from './config/narratives.js';
import { calculateLevelCredits, HINT_PRICES } from './config/creditSystem.js';

// ── Tipos de pantalla del juego ───────────────────────────────
// 'intro' | 'level' | 'transition' | 'map' | 'victory' | 'activity' | 'diary'

/** Mapa de ID de nivel → componente React correspondiente. */
const LEVEL_COMPONENTS = {
    1: Level1, 2: Level2, 3: Level3, 4: Level4, 5: Level5,
    6: Level6, 7: Level7, 8: Level8, 9: Level9, 10: Level10,
};

export default function App() {
    // ── Estado del juego (V1) ────────────────────────────────────
    // Init from sessionStorage if a save exists
    const _save = loadSave();
    const [screen, setScreen] = useState(_save ? 'level' : 'intro');
    const [player, setPlayer] = useState(_save?.player || '');
    const [currentLevel, setCurrentLevel] = useState(_save?.currentLevel || 1);
    const [completed, setCompleted] = useState(_save?.completed || []);
    const [elapsed, setElapsed] = useState(_save?.elapsed || 0);
    const [coffee, setCoffee] = useState(_save?.coffee || 0);
    const [crises, setCrises] = useState(_save?.crises || 0);
    const [hintOpen, setHintOpen] = useState(false);
    const [hintUsed, setHintUsed] = useState([false, false]);
    const [totalHintsUsed, setTotalHints] = useState(_save?.totalHintsUsed || 0);
    const [notes, setNotes] = useState(_save?.notes || '');

    // ── Estado V2 (Economía y Progresión) ────────────────────────
    const [credits, setCredits] = useState(_save?.credits || 0);
    const [achievements, setAchievements] = useState(_save?.achievements || []);
    const [sideQuests, setSideQuests] = useState(_save?.sideQuests || []);
    const [toasts, setToasts] = useState([]);
    const [levelStartTime, setLevelStartTime] = useState(Date.now());
    const [levelAttempts, setLevelAttempts] = useState(1);
    const [debugMode, setDebugMode] = useState(false);

    // Estado de la pantalla de transición
    const [pendingLevel, setPendingLevel] = useState(null);
    const [transNarrative, setTransNarr] = useState('');
    const [transFromLevel, setTransFrom] = useState(0);

    // ── Timer global ─────────────────────────────────────────────
    useEffect(() => {
        if (screen === 'intro' || screen === 'victory') return;
        const iv = setInterval(() => {
            setElapsed((e) => {
                const next = e + 1;
                setCoffee(Math.floor(next / 600)); // 1 taza cada 10 min
                return next;
            });
        }, 1000);
        return () => clearInterval(iv);
    }, [screen]);

    // ── Gestión de Notificaciones (Toasts) ───────────────────────
    const addToast = useCallback((message, type = 'credits') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts(prev => [...prev, { id, message, type }]);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    // ── Resiliencia: Konami Code "debug" ────────────────────
    useEffect(() => {
        let seq = '';
        const onKey = (e) => {
            if (e.key.length === 1) seq += e.key.toLowerCase();
            if (seq.includes('debug')) {
                setDebugMode(prev => {
                    addToast(`Modo Debug ${!prev ? 'Activado' : 'Desactivado'}`, 'achievement');
                    return !prev;
                });
                seq = '';
            }
            if (seq.length > 10) seq = seq.slice(-5);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    // ── Callbacks ─────────────────────────────────────────────────

    /** Inicia el juego con el nombre del jugador. */
    function handleStart(name) {
        setPlayer(name);
        setCurrentLevel(1);
        setCompleted([]);
        setElapsed(0); setCoffee(0); setCrises(0); setTotalHints(0);
        setCredits(0); setAchievements([]); setSideQuests([]);
        setHintUsed([false, false]);
        setScreen('level');
        setLevelStartTime(Date.now());
        setLevelAttempts(1);
        // Persist the new game start immediately
        writeSave({ player: name, currentLevel: 1, completed: [], elapsed: 0, coffee: 0, crises: 0, totalHintsUsed: 0, notes: '', credits: 0, achievements: [], sideQuests: [] });
    }

    /** Reinicia completamente el juego desde la intro. */
    function handleRestart() {
        clearSave();
        setScreen('intro');
        setPlayer(''); setCompleted([]); setCurrentLevel(1);
        setElapsed(0); setCoffee(0); setCrises(0); setTotalHints(0);
        setCredits(0); setAchievements([]); setSideQuests([]);
        setHintUsed([false, false]); setNotes('');
    }

    // ── Checkpoint System ───────────────────────────────────
    const CHECKPOINTS = {
        'TESIS-L2': 2, 'TESIS-L3': 3, 'TESIS-L4': 4, 'TESIS-L5': 5,
        'TESIS-L6': 6, 'TESIS-L7': 7, 'TESIS-L8': 8, 'TESIS-L9': 9, 'TESIS-L10': 10
    };

    function handleCheckpoint(code) {
        const c = code.trim().toUpperCase();
        if (CHECKPOINTS[c]) {
            const target = CHECKPOINTS[c];
            setCurrentLevel(target);
            const prevCompleted = Array.from({ length: target - 1 }, (_, i) => i + 1);
            setCompleted(prevCompleted);
            setCredits(prevCompleted.length * 100); // 100 CD por nivel saltado aprox
            setScreen('level');
            setLevelStartTime(Date.now());
            setLevelAttempts(1);
            addToast(`Checkpoint Restaurado: Avanzaste al Nivel ${target}`, 'achievement');
        } else {
            addToast('Código de Checkpoint inválido o corrupto', 'loss');
        }
    }

    /** Registra un error/crisis existencial del jugador. */
    function handleCrisis() {
        setCrises((c) => c + 1);
        setLevelAttempts(a => a + 1);
        addToast("Crisis existencial detectada. El comité toma nota.", "loss");
    }

    /** Registra un logro desbloqueado. */
    function handleAchievement(id) {
        if (achievements.includes(id)) return;
        setAchievements(prev => [...prev, id]);
        const msg = NARRATIVES[`ach_${id}`] || "Nuevo logro desbloqueado!";
        addToast(`¡Logro! ${msg}`, "achievement");
    }

    /**
     * Llamado cuando un nivel es completado exitosamente.
     * @param {number} levelNum - ID del nivel completado
     */
    function handleLevelComplete(levelNum) {
        // Cálculo de créditos V2
        const meta = getLevelMeta(levelNum);
        const timeSpent = (Date.now() - levelStartTime) / 1000;
        const hintsUsedInLevel = hintUsed.filter(Boolean).length;

        const rewards = calculateLevelCredits({
            baseCredits: meta?.baseCredits || 100,
            elapsed: timeSpent,
            estimated: meta?.estimated || 10,
            hintsUsed: hintsUsedInLevel,
            attempts: levelAttempts
        });

        setCredits(prev => prev + rewards.total);
        // TOAST FIX: Un solo toast consolidado en lugar de N toasts individuales
        const bonusSummary = rewards.bonus > 0
            ? ` (+${rewards.bonus} bonos)`
            : '';
        addToast(`Nivel completado: +${rewards.total} CD${bonusSummary}`, 'credits');

        // Progresión de niveles
        const newCompleted = completed.includes(levelNum) ? completed : [...completed, levelNum];
        const newCredits = credits + rewards.total;
        setCompleted(newCompleted);

        if (levelNum === 10) {
            handleAchievement('completionist');
            clearSave(); // Fin del juego — limpiar save
            setScreen('victory');
            return;
        }

        const nextLevel = levelNum + 1;

        // Persistir progreso inmediatamente
        writeSave({
            player, currentLevel: nextLevel, completed: newCompleted,
            elapsed, coffee, crises, totalHintsUsed, notes,
            credits: newCredits, achievements, sideQuests,
        });

        const tranKey = `t${levelNum}${nextLevel}`;
        setTransNarr(NARRATIVES[tranKey] ?? `Nivel ${levelNum} completado. Siguiente: ${getLevelMeta(nextLevel)?.title}.`);
        setTransFrom(levelNum);
        setPendingLevel(nextLevel);
        setHintUsed([false, false]);
        setScreen('transition');
    }

    /** Compra una pista usando créditos. */
    function handleUseHint(i, isMega = false) {
        if (!isMega && hintUsed[i]) return;

        const price = isMega ? HINT_PRICES.MEGA_HINT : (i === 0 ? HINT_PRICES.HINT_1 : HINT_PRICES.HINT_2);

        if (credits < price) {
            addToast(`Créditos insuficientes (${price} CD necesarios)`, "loss");
            return;
        }

        setCredits(prev => prev - price);
        if (!isMega) {
            const nu = [...hintUsed]; nu[i] = true;
            setHintUsed(nu);
            setTotalHints((t) => t + 1);
        }
        addToast(`Pista desbloqueada: -${price} CD`, "credits");
    }

    // ── Pantallas sin Header/HintPanel ─────────────────────────
    if (screen === 'intro') return <IntroScreen onStart={handleStart} onCheckpoint={handleCheckpoint} />;

    // ── Datos de pistas para el nivel actual ────────────────────
    const meta = getLevelMeta(currentLevel);
    const hintsForLevel = meta ? [meta.hint1, meta.hint2] : ['Pista no disponible.', 'Pista no disponible.'];

    // ── Pantalla actual del juego ───────────────────────────────
    let content;
    if (screen === 'activity') {
        content = (
            <ActivityScreen onBack={() => setScreen(completed.length === 10 ? 'victory' : 'level')} />
        );
    } else if (screen === 'victory') {
        content = (
            <VictoryScreen
                player={player} elapsed={elapsed} coffee={coffee}
                crises={crises} hintsUsed={totalHintsUsed}
                credits={credits} achievements={achievements}
                sideQuests={sideQuests}
                onActivity={() => setScreen('activity')}
                onRestart={handleRestart}
            />
        );
    } else if (screen === 'map') {
        content = (
            <LevelMap
                currentLevel={currentLevel}
                completedLevels={completed}
                player={player}
                onSelect={(n) => {
                    setCurrentLevel(n);
                    setHintUsed([false, false]);
                    setScreen('level');
                    setLevelStartTime(Date.now());
                    setLevelAttempts(1);
                }}
            />
        );
    } else if (screen === 'transition') {
        content = (
            <Transition
                narrative={transNarrative}
                fromLevel={transFromLevel}
                nextLevel={pendingLevel}
                onNext={() => {
                    setCurrentLevel(pendingLevel);
                    setScreen('level');
                    setLevelStartTime(Date.now());
                    setLevelAttempts(1);
                }}
            />
        );
    } else {
        // screen === 'level'
        const LevelComponent = LEVEL_COMPONENTS[currentLevel];
        content = LevelComponent
            ? <LevelComponent
                onComplete={() => handleLevelComplete(currentLevel)}
                onCrisis={handleCrisis}
                onAchievement={handleAchievement}
                credits={credits}
                achievementsCount={achievements.length}
            />
            : (
                <div style={{ padding: '4rem 2rem', textAlign: 'center', color: '#E8E6DF' }}>
                    <h2 style={{ color: '#F59E0B', fontSize: '2rem', marginBottom: '1rem' }}>🗺️ Nivel {currentLevel} no encontrado</h2>
                    <p style={{ marginBottom: '2rem' }}>Algo se perdió en el camino. Los apuntes están ilegibles.</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button className="btn btn-ghost" onClick={() => {
                            const prev = Math.max(1, currentLevel - 1);
                            setCurrentLevel(prev);
                            setScreen('level');
                        }}>
                            ← Volver al nivel anterior
                        </button>
                        <button className="btn btn-secondary" onClick={handleRestart}>
                            🏠 Volver al inicio
                        </button>
                    </div>
                </div>
            );
    }

    // ── Lógica de Resiliencia: Emergency Skip ───────────────────
    const showEmergencySkip = screen === 'level' && (levelAttempts > 3 || (Date.now() - levelStartTime > 10 * 60 * 1000));

    function handleEmergencySkip() {
        addToast("Nivel saltado por emergencia. 0 CD.", "loss");
        // Forzar completación sin créditos
        setCompleted((c) => (c.includes(currentLevel) ? c : [...c, currentLevel]));

        if (currentLevel === 10) {
            setScreen('victory');
            return;
        }

        const nextLevel = currentLevel + 1;
        writeSave({
            player, currentLevel: nextLevel, completed: [...completed, currentLevel],
            elapsed, coffee, crises, totalHintsUsed, notes,
            credits, achievements, sideQuests,
        });

        const tranKey = `t${currentLevel}${nextLevel}`;
        setTransNarr(NARRATIVES[tranKey] ?? `Nivel saltado. Avanzando al siguiente.`);
        setTransFrom(currentLevel);
        setPendingLevel(nextLevel);
        setHintUsed([false, false]);
        setScreen('transition');
    }

    return (
        <>
            <ToastSystem toasts={toasts} onRemove={removeToast} />
            <Header
                player={player}
                level={currentLevel}
                elapsed={elapsed}
                coffee={coffee}
                crises={crises}
                credits={credits}
                onDiary={() => setScreen('diary')}
                onActivity={() => setScreen('activity')}
            />
            <HintPanel
                open={hintOpen}
                onClose={() => setHintOpen(false)}
                hints={hintsForLevel}
                used={hintUsed}
                onUse={handleUseHint}
                notes={notes}
                onNotes={setNotes}
                credits={credits}
            />
            <main className="game-container">
                {content}

                {showEmergencySkip && (
                    <div className="card" style={{ marginTop: '2rem', opacity: 0.8, border: '1px solid var(--red)', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.85rem', color: 'var(--zinc-400)', marginBottom: '1rem' }}>
                            "A veces en el doctorado hay que dejar un capítulo para después. No pasa nada. Seguí avanzando."
                        </p>
                        <button className="btn btn-ghost" style={{ color: 'var(--red)', border: '1px solid var(--red)' }} onClick={handleEmergencySkip}>
                            ⏭️ Saltar este nivel (penalización: 0 CD)
                        </button>
                    </div>
                )}
            </main>

            {/* Panel de Debug Oculto */}
            {debugMode && (
                <div style={{ position: 'fixed', bottom: '1rem', right: '1rem', background: 'rgba(0,0,0,0.9)', border: '1px solid #0f0', color: '#0f0', padding: '1rem', borderRadius: '8px', zIndex: 9999, fontFamily: 'monospace', fontSize: '10px' }}>
                    <b style={{ display: 'block', marginBottom: '8px' }}>🔧 DEBUG MODE</b>
                    <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                        <button style={{ border: '1px solid #0f0', background: '#020', color: '#0f0', padding: '4px' }} onClick={() => setCredits(c => c + 1000)}>+1000 CD</button>
                        <button style={{ border: '1px solid #0f0', background: '#020', color: '#0f0', padding: '4px' }} onClick={() => { setCompleted((prev) => [...prev, currentLevel]); setPendingLevel(currentLevel === 10 ? 1 : currentLevel + 1); setScreen('transition'); }}>Forzar Transition Next</button>
                        <button style={{ border: '1px solid #0f0', background: '#020', color: '#0f0', padding: '4px' }} onClick={() => setScreen('victory')}>Forzar Victory Screen</button>
                    </div>
                </div>
            )}
        </>
    );
}
