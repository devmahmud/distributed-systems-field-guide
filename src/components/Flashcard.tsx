import { useCallback, useEffect, useState } from 'react';

interface Card {
  front: string;
  back: string;
}

interface FlashcardProps {
  cards: Card[];
}

export default function Flashcard({ cards }: FlashcardProps) {
  const [deck, setDeck] = useState(cards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = deck[index];
  const total = deck.length;

  const flip = useCallback(() => setFlipped((f) => !f), []);
  const next = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (i + 1) % total);
  }, [total]);
  const prev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const shuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      if (e.key === 'ArrowRight' || e.key === 'n') next();
      if (e.key === 'ArrowLeft' || e.key === 'p') prev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [flip, next, prev]);

  if (!current) return null;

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
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.75rem',
        }}
      >
        <div
          style={{
            fontWeight: 600,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            color: 'var(--ifm-color-primary)',
          }}
        >
          Flashcards
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--ifm-font-color-secondary)' }}>
          {index + 1} / {total}
        </div>
      </div>

      <div
        onClick={flip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } }}
        style={{
          minHeight: '120px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          border: '1px solid var(--ifm-color-emphasis-300)',
          borderRadius: '6px',
          background: flipped ? 'var(--ifm-color-emphasis-200)' : 'var(--ifm-background-color)',
          cursor: 'pointer',
          textAlign: 'center',
          lineHeight: 1.6,
          fontSize: '1.05rem',
          transition: 'background 0.2s',
          userSelect: 'none',
        }}
      >
        {flipped ? current.back : current.front}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          marginTop: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <button onClick={prev} style={btnStyle}>Previous</button>
        <button onClick={flip} style={btnStyle}>{flipped ? 'Show question' : 'Show answer'}</button>
        <button onClick={next} style={btnStyle}>Next</button>
        <button onClick={shuffle} style={{ ...btnStyle, color: 'var(--ifm-font-color-secondary)' }}>
          Shuffle
        </button>
      </div>
      <div
        style={{
          textAlign: 'center',
          fontSize: '0.8rem',
          color: 'var(--ifm-font-color-secondary)',
          marginTop: '0.5rem',
        }}
      >
        Space/Enter to flip, arrows to navigate
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  background: 'transparent',
  color: 'var(--ifm-color-primary)',
  border: '1px solid var(--ifm-color-emphasis-300)',
  borderRadius: '6px',
  padding: '0.4rem 0.9rem',
  cursor: 'pointer',
  fontSize: '0.85rem',
  fontWeight: 500,
};
