import React from 'react';

export default function Support({ strong }) {
  return (
    <aside className={`support${strong ? ' strong' : ''}`}>
      <strong>
        {strong ? 'You deserve support right now.' : 'Need more than a reflection?'}
      </strong>{' '}
      {strong
        ? 'If you might hurt yourself or are in danger, call your local emergency number (112 in India) or go to someone nearby. '
        : 'Talking with someone you trust or a counsellor can help. '}
      In India, Tele-MANAS is free and open day and night:{' '}
      <span className="num">14416</span>. Elsewhere, find a line at{' '}
      <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
        findahelpline.com
      </a>
      .
    </aside>
  );
}
