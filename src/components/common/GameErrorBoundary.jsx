import React from 'react';

/**
 * GameErrorBoundary — La Tesis Infinita
 * ==========================================
 * Captura crashes en cualquier parte del árbol de componentes
 * y muestra una UI de recuperación amigable en lugar de una pantalla negra.
 */
export default class GameErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('GAME CRASH CAPTURED BY BOUNDARY:', error, errorInfo);
        this.setState({ errorInfo });
    }

    handleRestart = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
        if (this.props.onReset) {
            this.props.onReset();
        }
    };

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#0F0F1A',
                    color: '#E8E6DF',
                    padding: '2rem',
                    textAlign: 'center',
                    fontFamily: 'serif'
                }}>
                    <h1 style={{ color: '#F59E0B', fontSize: '2rem', marginBottom: '1rem' }}>
                        💥 Crisis Existencial Técnica
                    </h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '600px', lineHeight: 1.6 }}>
                        "Como en todo doctorado, algo salió mal cuando menos lo esperabas.
                        Pero a diferencia de tu tesis, esto tiene solución inmediata."
                    </p>
                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <button
                            onClick={() => this.setState({ hasError: false, error: null })}
                            style={{
                                padding: '12px 24px',
                                background: '#F59E0B',
                                color: '#0F0F1A',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            🔄 Intentar Continuar
                        </button>
                        <button
                            onClick={this.handleRestart}
                            style={{
                                padding: '12px 24px',
                                background: 'transparent',
                                color: '#F59E0B',
                                border: '2px solid #F59E0B',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                cursor: 'pointer'
                            }}
                        >
                            🏠 Forzar Recarga (F5)
                        </button>
                    </div>
                    <details style={{ marginTop: '3rem', color: '#666', fontSize: '0.75rem', maxWidth: '800px', textAlign: 'left', background: '#000', padding: '1rem', borderRadius: '8px' }}>
                        <summary style={{ cursor: 'pointer', outline: 'none' }}>Ver detalles técnicos del crash (Stack Trace)</summary>
                        <pre style={{ overflow: 'auto', marginTop: '1rem', whiteSpace: 'pre-wrap' }}>
                            {this.state.error && this.state.error.toString()}
                            {'\n'}
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </details>
                </div>
            );
        }

        return this.props.children;
    }
}
