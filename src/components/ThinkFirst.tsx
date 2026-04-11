import { useState, type ReactNode } from 'react';

interface ThinkFirstProps {
  question?: string;
  children: ReactNode;
}

export default function ThinkFirst({ question, children }: ThinkFirstProps) {
  const [revealed, setRevealed] = useState(false);

  // Two modes:
  // 1. question prop + children = question displayed, children hidden behind "Reveal answer"
  // 2. children only = question displayed as a thought prompt (no hidden answer)
  const hasHiddenAnswer = !!question;

  return (
    <div style={containerStyle}>
      <div style={labelStyle}>Think first</div>
      <div style={questionStyle}>
        {hasHiddenAnswer ? question : children}
      </div>
      {hasHiddenAnswer && (
        <>
          {!revealed ? (
            <button onClick={() => setRevealed(true)} style={buttonStyle}>
              Reveal answer
            </button>
          ) : (
            <div style={answerStyle}>{children}</div>
          )}
        </>
      )}
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  border: '1px solid var(--ifm-color-emphasis-300)',
  borderRadius: '8px',
  padding: '1.25rem',
  margin: '1.5rem 0',
  background: 'var(--ifm-color-emphasis-100)',
};

const labelStyle: React.CSSProperties = {
  fontWeight: 600,
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'var(--ifm-color-primary)',
  marginBottom: '0.5rem',
};

const questionStyle: React.CSSProperties = {
  fontSize: '1.05rem',
  lineHeight: 1.6,
  marginBottom: '1rem',
};

const buttonStyle: React.CSSProperties = {
  background: 'var(--ifm-color-primary)',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  padding: '0.5rem 1.25rem',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: 500,
};

const answerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--ifm-color-emphasis-300)',
  paddingTop: '1rem',
  marginTop: '0.5rem',
};
