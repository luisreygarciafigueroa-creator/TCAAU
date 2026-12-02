import { Fragment } from 'react';
import type { TwoLinesStyle } from '../core/iomCore';

export function StyleGlyph({
  estilo,
  className = '',
}: {
  estilo: TwoLinesStyle;
  className?: string;
}) {
  if (estilo === 'continuo') {
    return (
      <svg
        viewBox="0 0 14 14"
        role="img"
        aria-label="⧠ (continuo)"
        className={`inline-block w-[0.9em] h-[0.9em] align-[-0.12em] shrink-0 ${className}`}
      >
        <rect
          x="2.5"
          y="2.5"
          width="9"
          height="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 14 14"
      role="img"
      aria-label="⿻ (superpuesto)"
      className={`inline-block w-[0.95em] h-[0.95em] align-[-0.14em] shrink-0 ${className}`}
    >
      <rect
        x="1.8"
        y="4.2"
        width="7.6"
        height="7.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="4.6"
        y="1.8"
        width="7.6"
        height="7.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function TcdText({ text }: { text: string }) {
  const parts = text.split(/(⧠|⿻)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part === '⧠') {
          return <StyleGlyph key={idx} estilo="continuo" />;
        }
        if (part === '⿻') {
          return <StyleGlyph key={idx} estilo="superpuesto" />;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
