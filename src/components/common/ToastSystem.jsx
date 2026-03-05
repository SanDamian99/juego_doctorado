/**
 * ToastSystem.jsx — La Tesis Infinita
 * ==========================================
 * Sistema de notificaciones emergentes (toasts).
 * Maneja cola de mensajes para evitar superposición.
 *
 * @module components/common/ToastSystem
 */
import { useState, useEffect, useCallback } from 'react';

/**
 * @typedef {Object} Toast
 * @property {string} id
 * @property {string} message
 * @property {('credits'|'loss'|'achievement'|'sidequest')} type
 * @property {number} [duration] - ms
 */

export default function ToastSystem({ toasts, onRemove }) {
    return (
        <div className="fixed top-20 right-4 z-[9999] flex flex-col gap-3 pointer-events-none">
            {toasts.map((t) => (
                <ToastItem key={t.id} toast={t} onRemove={() => onRemove(t.id)} />
            ))}
        </div>
    );
}

function ToastItem({ toast, onRemove }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const entryTimer = setTimeout(() => setVisible(true), 10);
        const exitTimer = setTimeout(() => {
            setVisible(false);
            setTimeout(onRemove, 300); // Wait for fade-out
        }, toast.duration || 4000);

        return () => {
            clearTimeout(entryTimer);
            clearTimeout(exitTimer);
        };
    }, [toast, onRemove]);

    const typeStyles = {
        credits: 'border-amber-500 bg-amber-950/90 text-amber-200',
        loss: 'border-red-500 bg-red-950/90 text-red-200',
        achievement: 'border-purple-500 bg-purple-950/90 text-purple-200',
        sidequest: 'border-emerald-500 bg-emerald-950/90 text-emerald-200',
    };

    const icons = {
        credits: '💰',
        loss: '⚠️',
        achievement: '🏆',
        sidequest: '📜',
    };

    return (
        <div
            className={`
                flex items-center gap-3 px-4 py-3 rounded-lg border shadow-2xl transition-all duration-300 transform
                ${typeStyles[toast.type] || 'border-zinc-500 bg-zinc-900'}
                ${visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
            `}
            style={{ minWidth: '240px' }}
        >
            <span className="text-xl">{icons[toast.type]}</span>
            <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest opacity-60 font-serif">
                    {toast.type === 'credits' ? 'Créditos' : toast.type}
                </span>
                <span className="text-sm font-medium">{toast.message}</span>
            </div>
        </div>
    );
}
