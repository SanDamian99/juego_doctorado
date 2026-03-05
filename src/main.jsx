/**
 * main.jsx — La Tesis Infinita
 * ==========================================
 * Punto de entrada de la aplicación Vite + React.
 * Monta el componente App en el elemento #root del HTML.
 *
 * @module main
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App.jsx';
import GameErrorBoundary from './components/common/GameErrorBoundary.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <GameErrorBoundary onReset={() => window.location.reload()}>
            <App />
        </GameErrorBoundary>
    </StrictMode>
);
