import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

const RADIUS = 23;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Exercise({ feeling }) {
  const [t, setT] = useState(0);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!on) return undefined;
    const i = setInterval(() => setT((x) => Math.min(60, x + 1)), 1000);
    return () => clearInterval(i);
  }, [on]);

  useEffect(() => {
    if (t >= 60) setOn(false);
  }, [t]);

  const step = Math.min(2, Math.floor(t / 20));
  const started = on || t > 0;
  const remaining = 60 - t;
  const dashOffset = CIRCUMFERENCE * (1 - t / 60);

  return (
    <div className="exercise">
      <div className="exercise-head">
        <div style={{ minWidth: 0 }}>
          <span
            className="muted"
            style={{ fontSize: '0.78rem', fontWeight: 700, display: 'block' }}
          >
            1-MINUTE GROUNDING
          </span>
          <h4 style={{ margin: 0 }}>{feeling.t}</h4>
        </div>

        <div
          className="exercise-ring-wrap"
          aria-label={t >= 60 ? 'Exercise complete' : `${remaining} seconds remaining`}
        >
          <svg className="exercise-ring" viewBox="0 0 56 56" aria-hidden="true">
            <circle className="ring-bg" cx="28" cy="28" r={RADIUS} />
            <circle
              className="ring-fg"
              cx="28"
              cy="28"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="exercise-ring-num">{t >= 60 ? '✓' : `${remaining}s`}</span>
        </div>
      </div>

      <ol>
        {feeling.s.map((s, i) => {
          const isCurrent = started && t < 60 && i === step;
          const isDone = (started && i < step) || t >= 60;
          return (
            <li
              key={i}
              className={isCurrent ? 'now' : isDone ? 'step-done' : ''}
            >
              <span className="exercise-step-num" aria-hidden="true">
                {isDone ? '✓' : i + 1}
              </span>
              <span>{s}</span>
            </li>
          );
        })}
      </ol>

      <div
        className="bar"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="60"
        aria-valuenow={t}
      >
        <i style={{ width: `${(t / 60) * 100}%` }} />
      </div>

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div className="row">
          <button
            type="button"
            className="btn soft sm"
            onClick={() => {
              if (t >= 60) setT(0);
              setOn(!on);
            }}
          >
            {on ? (
              <>
                <Pause size={15} aria-hidden="true" />
                Pause
              </>
            ) : t >= 60 ? (
              <>
                <RotateCcw size={15} aria-hidden="true" />
                Do it again
              </>
            ) : t > 0 ? (
              <>
                <Play size={15} aria-hidden="true" />
                Resume
              </>
            ) : (
              <>
                <Play size={15} aria-hidden="true" />
                Start 1 minute
              </>
            )}
          </button>

          {started && t < 60 && (
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => {
                setOn(false);
                setT(0);
              }}
            >
              Reset
            </button>
          )}
        </div>

        <span className="muted" aria-live="polite" style={{ fontSize: '0.84rem' }}>
          {t >= 60
            ? 'Nicely done. Notice how you feel now.'
            : started
              ? `${remaining} seconds left`
              : 'About 20 seconds per step'}
        </span>
      </div>
    </div>
  );
}
