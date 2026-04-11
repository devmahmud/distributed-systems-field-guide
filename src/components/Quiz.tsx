import { useMemo, useState } from 'react';

interface QuizOptionObject {
  text: string;
  correct?: boolean;
  explanation?: string;
}

interface QuizProps {
  question: string;
  options: (string | QuizOptionObject)[];
  correct?: number;
  explanation?: string;
}

export default function Quiz({ question, options: rawOptions, correct, explanation }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Normalize options to always be QuizOptionObject[]
  const options: QuizOptionObject[] = useMemo(() => {
    return rawOptions.map((opt, i) => {
      if (typeof opt === 'string') {
        return {
          text: opt,
          correct: correct === i,
          explanation: correct === i ? explanation : undefined,
        };
      }
      return opt;
    });
  }, [rawOptions, correct, explanation]);

  const handleSubmit = () => {
    if (selected !== null) setSubmitted(true);
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  // Unique name per quiz instance to avoid radio button conflicts
  const radioName = useMemo(() => `quiz-${Math.random().toString(36).slice(2, 8)}`, []);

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
        Quiz
      </div>
      <div style={{ fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1rem', fontWeight: 500 }}>
        {question}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {options.map((option, i) => {
          let borderColor = 'var(--ifm-color-emphasis-300)';
          let bg = 'transparent';
          if (submitted && selected === i) {
            borderColor = option.correct ? '#2e7d32' : '#c62828';
            bg = option.correct ? 'rgba(46, 125, 50, 0.08)' : 'rgba(198, 40, 40, 0.08)';
          } else if (submitted && option.correct) {
            borderColor = '#2e7d32';
            bg = 'rgba(46, 125, 50, 0.08)';
          }

          return (
            <label
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                padding: '0.75rem',
                border: `2px solid ${borderColor}`,
                borderRadius: '6px',
                cursor: submitted ? 'default' : 'pointer',
                background: bg,
                transition: 'border-color 0.15s, background 0.15s',
              }}
            >
              <input
                type="radio"
                name={radioName}
                checked={selected === i}
                onChange={() => !submitted && setSelected(i)}
                disabled={submitted}
                style={{ marginTop: '0.2rem', accentColor: 'var(--ifm-color-primary)' }}
              />
              <div>
                <div style={{ lineHeight: 1.5 }}>{option.text}</div>
                {submitted && selected === i && option.explanation && (
                  <div
                    style={{
                      marginTop: '0.5rem',
                      fontSize: '0.9rem',
                      color: 'var(--ifm-font-color-secondary)',
                      lineHeight: 1.5,
                    }}
                  >
                    {option.explanation}
                  </div>
                )}
              </div>
            </label>
          );
        })}
      </div>
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            style={{
              background: selected === null ? 'var(--ifm-color-emphasis-300)' : 'var(--ifm-color-primary)',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '0.5rem 1.25rem',
              cursor: selected === null ? 'not-allowed' : 'pointer',
              fontSize: '0.9rem',
              fontWeight: 500,
            }}
          >
            Check answer
          </button>
        ) : (
          <button
            onClick={handleReset}
            style={{
              background: 'transparent',
              color: 'var(--ifm-color-primary)',
              border: '1px solid var(--ifm-color-primary)',
              borderRadius: '6px',
              padding: '0.5rem 1.25rem',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 500,
            }}
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
