import { useState, type ReactNode } from 'react';

interface ThinkFirstProps {
  question: string;
  children: ReactNode;
}

export default function ThinkFirst({ question, children }: ThinkFirstProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      style={{
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: '8px',
        padding: '1.25rem',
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
          marginBottom: '0.5rem',
        }}
      >
        Think first
      </div>
      <div style={{ fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1rem' }}>
        {question}
      </div>
      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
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
          Reveal answer
        </button>
      ) : (
        <div
          style={{
            borderTop: '1px solid var(--ifm-color-emphasis-300)',
            paddingTop: '1rem',
            marginTop: '0.5rem',
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
