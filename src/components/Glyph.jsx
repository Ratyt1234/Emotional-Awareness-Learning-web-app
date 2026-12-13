import React from 'react';

export default function Glyph({ id }) {
  const shapes = {
    joy: (
      <g>
        <circle cx="24" cy="24" r="9" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} d="M24 6v6" transform={`rotate(${a} 24 24)`} />
        ))}
      </g>
    ),
    sadness: <path d="M24 7c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22z" />,
    anger: (
      <path d="M25 5c2 10 13 13 13 24a14 14 0 0 1-28 0c0-6 3-9 6-12 0 4 2 6 4 7-1-8 1-14 5-19z" />
    ),
    fear: (
      <g>
        <path d="M7 18c6-8 11 8 17 0s11 8 17 0" />
        <path d="M7 31c6-8 11 8 17 0s11 8 17 0" />
      </g>
    ),
    surprise: <path d="M24 5l4.5 14.5L43 24l-14.5 4.5L24 43l-4.5-14.5L5 24l14.5-4.5z" />,
    disgust: (
      <path d="M24 24a4 4 0 1 1 4 4 8 8 0 1 1-8-8 12 12 0 1 1-2 22M24 24" />
    ),
  };

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="glyph">
      {shapes[id]}
    </svg>
  );
}
