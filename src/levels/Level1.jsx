/**
 * Level1.jsx — La Matrícula
 * ==========================================
 * Nivel 1: Tutorial. Formulario de matrícula absurdo + pregunta
 * de opción múltiple sobre IA generativa vs simbólica.
 *
 * Mecánica nueva: Input de texto + selects + opción múltiple.
 *
 * @module levels/Level1
 */
import { useState } from 'react';
import LevelWrapper from '../components/common/LevelWrapper.jsx';
import { L1_DATA } from '../config/levelData.js';
import { NARRATIVES } from '../config/narratives.js';
import { getLevelMeta } from '../config/levels.js';

/**
 * @param {Object}   props
 * @param {Function} props.onComplete - Callback al completar el nivel
 * @param {Function} props.onCrisis   - Callback al fallar (incrementa crisis)
 */
export default function Level1({ onComplete, onCrisis }) {
  const [phase, setPhase] = useState('form');    // 'form' | 'question'
  const [form, setForm] = useState({});
  const [selected, setSelected] = useState(null); // índice seleccionado
  const [feedback, setFeedback] = useState(null); // { ok, msg }
  const [shake, setShake] = useState(false);

  const meta = getLevelMeta(1);

  // ── Validar y avanzar del formulario a la pregunta ──────────
  function handleFormSubmit() {
    const allFilled = L1_DATA.formFields.every((f) => form[f.label]);
    if (!allFilled) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setPhase('question');
  }

  // ── Evaluar respuesta de opción múltiple ────────────────────
  function handleAnswer(idx) {
    if (selected !== null) return; // ya respondió
    setSelected(idx);
    const ok = idx === L1_DATA.question.correct;
    if (!ok) onCrisis();
    setFeedback({ ok, msg: L1_DATA.question.explanation });
  }

  // ── Render: Formulario ────────────────────────────────────────
  if (phase === 'form') {
    return (
      <LevelWrapper {...meta}>
        <div className="card">
          <p className="narrative" style={{ marginBottom: '1.5rem' }}>{NARRATIVES.l1}</p>

          {/* Cláusula con la pista oculta */}
          <div style={{ background: 'var(--amber-dim)', border: '1px solid var(--amber-border)', borderRadius: 'var(--radius-md)', padding: '0.85rem 1rem', marginBottom: '1.5rem' }}>
            <p className="fine-print" style={{ color: 'var(--amber)', marginBottom: '0.4rem' }}>
              FORMULARIO DE INSCRIPCIÓN DOCTORAL — VERSIÓN 7.4.1 (Rev. 2024)
            </p>
            <p className="fine-print">{L1_DATA.fineprint}</p>
          </div>

          {/* Campos del formulario */}
          <div className={shake ? 'shake' : ''} style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
            {L1_DATA.formFields.map((field) => (
              <div key={field.label}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '0.3rem' }}>
                  {field.label}
                </label>
                {field.type === 'text' ? (
                  <input
                    className="input"
                    placeholder={field.placeholder}
                    value={form[field.label] || ''}
                    onChange={(e) => setForm({ ...form, [field.label]: e.target.value })}
                  />
                ) : (
                  <select
                    className="input"
                    value={form[field.label] || ''}
                    onChange={(e) => setForm({ ...form, [field.label]: e.target.value })}
                  >
                    <option value="">-- Seleccionar --</option>
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>

          <button className="btn btn-primary" onClick={handleFormSubmit}>
            Firmar y continuar →
          </button>
        </div>
      </LevelWrapper>
    );
  }

  // ── Render: Pregunta de opción múltiple ───────────────────────
  return (
    <LevelWrapper {...meta}>
      <div className="card">
        <p style={{ fontFamily: 'var(--font-serif)', lineHeight: 1.8, marginBottom: '1.25rem', color: 'var(--muted)', fontStyle: 'italic' }}>
          {L1_DATA.question.text}
        </p>

        <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1.25rem' }}>
          {L1_DATA.question.options.map((opt, i) => (
            <button
              key={i}
              className={[
                'answer-option',
                selected !== null && i === L1_DATA.question.correct ? 'answer-option--correct' : '',
                selected === i && i !== L1_DATA.question.correct ? 'answer-option--wrong' : '',
              ].join(' ')}
              disabled={selected !== null}
              onClick={() => handleAnswer(i)}
            >
              {opt}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`feedback ${feedback.ok ? 'feedback--correct' : 'feedback--wrong'}`}>
            <p className="feedback__title">{feedback.ok ? '✓ ¡Correcto!' : '✗ No exactamente...'}</p>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.65 }}>{feedback.msg}</p>
          </div>
        )}

        {feedback?.ok && (
          <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={onComplete}>
            Completar nivel →
          </button>
        )}
      </div>
    </LevelWrapper>
  );
}
