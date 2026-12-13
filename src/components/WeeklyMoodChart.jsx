import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Calendar, HeartHandshake } from 'lucide-react';
import { EMOTIONS, byId } from '../data/emotions';

const EMOTION_HEX = {
  joy: '#d6b356',
  sadness: '#7ca2c7',
  anger: '#d47c72',
  fear: '#a991c9',
  surprise: '#5cb3ac',
  disgust: '#9bb05b',
};

function toLocalDayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function CustomMoodTooltip({ active, payload, maxScale }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;

  return (
    <div className="mood-tooltip">
      <div className="mood-tooltip-date">{point.fullDate}</div>
      {point.count === 0 ? (
        <div className="muted" style={{ fontSize: '0.82rem' }}>
          No check-in logged
        </div>
      ) : (
        <>
          <div className="mood-tooltip-row">
            <span
              className="mood-dot"
              style={{ background: point.color }}
              aria-hidden="true"
            />
            <strong>{point.emotionName}</strong>
            <span className="muted">
              ({point.count} check-in{point.count > 1 ? 's' : ''})
            </span>
          </div>
          <div style={{ fontSize: '0.85rem', marginTop: '0.2rem' }}>
            Avg intensity: <strong>{point.intensity}</strong> / {maxScale}
          </div>
          {point.feelings.length > 0 && (
            <div className="muted" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>
              Feelings: {point.feelings.join(', ')}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function WeeklyMoodChart({ log, loading, onCheckIn }) {
  const { days, hasAnyData, maxScale } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const grouped = new Map();
    let maxFound = 5;

    log.forEach((entry) => {
      if (!entry?.at) return;
      const d = new Date(entry.at);
      const key = toLocalDayKey(d);
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(entry);
      if (typeof entry.level === 'number' && entry.level > 5) {
        maxFound = 10;
      }
    });

    const result = [];
    let anyData = false;

    for (let offset = 6; offset >= 0; offset -= 1) {
      const day = new Date(today);
      day.setDate(today.getDate() - offset);
      const key = toLocalDayKey(day);
      const entries = grouped.get(key) || [];

      if (entries.length > 0) {
        anyData = true;
      }

      const counts = {};
      let sum = 0;
      const feelingSet = new Set();

      entries.forEach((e) => {
        counts[e.eid] = (counts[e.eid] || 0) + 1;
        sum += Number(e.level) || 0;
        if (e.fname) feelingSet.add(e.fname);
      });

      const dominantEid = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
      const dominantEmotion = dominantEid ? byId(dominantEid) : null;
      const avg = entries.length ? Number((sum / entries.length).toFixed(1)) : 0;

      result.push({
        key,
        shortLabel: day.toLocaleDateString(undefined, { weekday: 'short' }),
        dateLabel: day.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        fullDate: day.toLocaleDateString(undefined, {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
        intensity: avg,
        count: entries.length,
        eid: dominantEid,
        emotionName: dominantEmotion?.name || 'None',
        color: dominantEid ? EMOTION_HEX[dominantEid] : 'var(--sage-soft)',
        feelings: Array.from(feelingSet),
      });
    }

    return { days: result, hasAnyData: anyData, maxScale: maxFound };
  }, [log]);

  return (
    <section className="card" aria-label="Weekly mood chart">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.1rem' }}>Weekly Mood Overview</h2>
          <p className="muted" style={{ fontSize: '0.86rem', margin: 0 }}>
            Last 7 days · Daily check-in intensity (1–{maxScale}) by emotion
          </p>
        </div>
        <span className="pill-badge">
          <Calendar size={14} aria-hidden="true" />
          7 days
        </span>
      </div>

      {loading ? (
        <div style={{ paddingTop: '0.5rem' }}>
          <div className="skeleton" style={{ height: 220, borderRadius: 16 }} />
        </div>
      ) : !hasAnyData ? (
        <div className="empty" style={{ padding: '1.75rem 1rem' }}>
          <span
            className="quick-icon"
            style={{ margin: '0 auto 0.75rem', width: 44, height: 44, borderRadius: 14 }}
          >
            <HeartHandshake size={20} aria-hidden="true" />
          </span>
          <h3 style={{ marginBottom: '0.35rem' }}>No check-ins in the last 7 days</h3>
          <p className="muted" style={{ marginBottom: '1rem' }}>
            Complete a quick daily emotional check-in and your real mood patterns for the week will
            appear here automatically.
          </p>
          <button type="button" className="btn sm" onClick={onCheckIn}>
            Complete today&apos;s check-in
          </button>
        </div>
      ) : (
        <>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={235}>
              <BarChart
                data={days}
                margin={{ top: 10, right: 8, left: -18, bottom: 2 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
                <XAxis
                  dataKey="dateLabel"
                  tick={{ fill: 'var(--muted)', fontSize: 12 }}
                  axisLine={{ stroke: 'var(--line)' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, maxScale]}
                  allowDecimals={false}
                  tick={{ fill: 'var(--muted)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'color-mix(in srgb, var(--sage-soft) 35%, transparent)' }}
                  content={<CustomMoodTooltip maxScale={maxScale} />}
                />
                <Bar dataKey="intensity" radius={[8, 8, 2, 2]} maxBarSize={38}>
                  {days.map((entry) => (
                    <Cell
                      key={entry.key}
                      fill={entry.count > 0 ? entry.color : 'transparent'}
                      stroke={entry.count > 0 ? entry.color : 'var(--line)'}
                      strokeDasharray={entry.count > 0 ? undefined : '3 3'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mood-legend" aria-label="Emotion legend">
            {EMOTIONS.map((e) => (
              <span key={e.id} className="mood-legend-item">
                <span
                  className="mood-dot"
                  style={{ background: EMOTION_HEX[e.id] }}
                  aria-hidden="true"
                />
                {e.name}
              </span>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
