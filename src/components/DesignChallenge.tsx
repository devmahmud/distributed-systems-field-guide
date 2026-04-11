import { useState, type ReactNode } from 'react';

interface DesignChallengeProps {
  title: string;
  scenario: string;
  hints: string[];
  children: ReactNode;
}

export default function DesignChallenge({ title, scenario, hints, children }: DesignChallengeProps) {
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      style={{
        border: '2px solid var(--ifm-color-primary)',
        borderRadius: '8px',
        padding: '1.5rem',
        margin: '1.5rem 0',
        background: 'var(--ifm-color-emphasis-100)',
      }}
    >
      <div
        style={{
          fontWeight: 600,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          color: 'var(--ifm-color-primary)',
          marginBottom: '0.25rem',
        }}
      >
        Design Challenge
      </div>
      <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem' }}>{title}</h3>
      <div style={{ lineHeight: 1.7, marginBottom: '1.25rem' }}>{scenario}</div>

      {hints.length > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          <div
            style={{
              fontWeight: 600,
              fontSize: '0.9rem',
              marginBottom: '0.5rem',
              color: 'var(--ifm-font-color-secondary)',
            }}
          >
            Hints ({revealedHints}/{hints.length})
          </div>
          {hints.slice(0, revealedHints).map((hint, i) => (
            <div
              key={i}
              style={{
                padding: '0.5rem 0.75rem',
                marginBottom: '0.4rem',
                background: 'var(--ifm-color-emphasis-200)',
                borderRadius: '4px',
                fontSize: '0.95rem',
                lineHeight: 1.5,
              }}
            >
              <strong>Hint {i + 1}:</strong> {hint}
            </div>
          ))}
          {revealedHints < hints.length && (
            <button
              onClick={() => setRevealedHints((h) => h + 1)}
              style={{
                background: 'transparent',
                color: 'var(--ifm-color-primary)',
                border: '1px solid var(--ifm-color-primary)',
                borderRadius: '6px',
                padding: '0.4rem 1rem',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 500,
                marginTop: '0.25rem',
              }}
            >
              Show hint {revealedHints + 1}
            </button>
          )}
        </div>
      )}

      {!showSolution ? (
        <button
          onClick={() => setShowSolution(true)}
          style={{
            background: 'var(--ifm-color-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '0.5rem 1.25rem',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 500,
          }}
        >
          Show reference solution
        </button>
      ) : (
        <div
          style={{
            borderTop: '2px solid var(--ifm-color-primary)',
            paddingTop: '1rem',
            marginTop: '0.5rem',
          }}
        >
          <div
            style={{
              fontWeight: 600,
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              color: 'var(--ifm-color-primary)',
              marginBottom: '0.5rem',
            }}
          >
            Reference Solution
          </div>
          {children}
        </div>
      )}
    </div>
  );
}
