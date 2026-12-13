import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  HeartHandshake,
  Sparkles,
  Sun,
} from 'lucide-react';
import { EMOTIONS, WELLNESS_QUOTES, byId } from '../data/emotions';
import { getFirstName } from '../utils/userName';
import Glyph from './Glyph';
import WeeklyMoodChart from './WeeklyMoodChart';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getDailyQuote() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  return WELLNESS_QUOTES[dayOfYear % WELLNESS_QUOTES.length];
}

function formatShortTime(ts) {
  return new Date(ts).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function Dashboard({
  user,
  log,
  loading,
  done,
  onNavigate,
  onQuickEmotion,
}) {
  const quote = getDailyQuote();
  const firstName = getFirstName(user);
  const todayStr = new Date().toDateString();
  const todayEntries = log.filter((x) => new Date(x.at).toDateString() === todayStr);
  const latestToday = todayEntries[0];
  const latestTodayEmotion = latestToday ? byId(latestToday.eid) : null;

  const lessonIds = ['l1', 'l2', 'l3'];
  const completedLessons = lessonIds.filter((id) => Boolean(done[id])).length;
  const totalLessons = lessonIds.length;

  const cores = Object.entries(
    log.reduce((acc, item) => {
      acc[item.eid] = (acc[item.eid] || 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const topEmotion = cores.length ? byId(cores[0][0]) : null;
  const avgIntensity = log.length
    ? (log.reduce((sum, x) => sum + x.level, 0) / log.length).toFixed(1)
    : '—';

  return (
    <div className="stack">
      {/* Welcome Banner + Daily Quote */}
      <section className="card dashboard-hero">
        <div style={{ flex: '1 1 18rem', minWidth: 0 }}>
          <span className="pill-badge" style={{ marginBottom: '0.55rem' }}>
            <Sun size={14} aria-hidden="true" />
            Daily emotional space
          </span>
          <h1>
            {getGreeting()}
            {firstName ? `, ${firstName}` : ''}
          </h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            Take a quiet moment to notice what is here right now — without needing to rush or fix
            it.
          </p>
        </div>

        <aside className="quote-box" aria-label="Daily wellness reflection">
          <p className="quote-text">“{quote.text}”</p>
          <span className="quote-author">— {quote.author}</span>
        </aside>
      </section>

      <div className="dashboard-grid">
        {/* Left column: Today's Check-In + Quick Actions */}
        <div className="stack">
          <section
            className={`card ${latestTodayEmotion ? `today-checkin-card ${latestTodayEmotion.tone}` : ''}`}
          >
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
              <h2 style={{ marginBottom: 0 }}>Today&apos;s Check-In</h2>
              {latestToday && (
                <span className="muted" style={{ fontSize: '0.84rem' }}>
                  {todayEntries.length} logged today · {formatShortTime(latestToday.at)}
                </span>
              )}
            </div>

            {loading ? (
              <div style={{ paddingTop: '0.35rem' }}>
                <div className="skeleton skel-line lg" />
                <div className="skeleton skel-line" />
                <div className="skeleton skel-line sm" />
              </div>
            ) : latestToday && latestTodayEmotion ? (
              <div className="stack-sm">
                <div className="tags" style={{ marginTop: '0.2rem' }}>
                  <span className="tag core">{latestTodayEmotion.name}</span>
                  <span className="tag">{latestToday.fname}</span>
                  <span
                    className="dots"
                    role="img"
                    aria-label={`Intensity ${latestToday.level} of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <i key={n} className={n <= latestToday.level ? 'on' : ''} />
                    ))}
                    <em>{latestToday.level}/5</em>
                  </span>
                </div>
                {latestToday.note && <p className="note">{latestToday.note}</p>}
                <div className="row" style={{ marginTop: '0.35rem' }}>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => onNavigate('check-in')}
                  >
                    Log another check-in
                  </button>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => onNavigate('journal')}
                  >
                    Open journal
                  </button>
                </div>
              </div>
            ) : (
              <div className="stack-sm">
                <p className="muted" style={{ marginBottom: '0.2rem' }}>
                  You haven&apos;t checked in yet today. Pick a feeling below or start a full
                  guided check-in.
                </p>
                <div className="wheel-chips-bar" style={{ justifyContent: 'flex-start' }}>
                  {EMOTIONS.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      className={`wheel-chip ${e.tone}`}
                      onClick={() => onQuickEmotion(e.id)}
                    >
                      {e.name}
                    </button>
                  ))}
                </div>
                <div>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => onNavigate('check-in')}
                  >
                    Start today&apos;s check-in
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </section>

          <section aria-label="Quick actions">
            <div className="quick-actions">
              <button
                type="button"
                className="quick-card"
                onClick={() => onNavigate('check-in')}
              >
                <span className="quick-icon">
                  <HeartHandshake size={18} aria-hidden="true" />
                </span>
                <span className="quick-title">Emotional Check-In</span>
                <span className="quick-sub">Name your feeling, rate intensity &amp; ground.</span>
              </button>

              <button
                type="button"
                className="quick-card"
                onClick={() => onNavigate('wheel')}
              >
                <span className="quick-icon">
                  <Compass size={18} aria-hidden="true" />
                </span>
                <span className="quick-title">Feelings Wheel</span>
                <span className="quick-sub">Explore 30 nuanced feelings across 6 core states.</span>
              </button>

              <button
                type="button"
                className="quick-card"
                onClick={() => onNavigate('learn')}
              >
                <span className="quick-icon">
                  <BookOpen size={18} aria-hidden="true" />
                </span>
                <span className="quick-title">Short Lessons</span>
                <span className="quick-sub">
                  {completedLessons === totalLessons
                    ? `All ${totalLessons} lessons completed`
                    : `${completedLessons} of ${totalLessons} lessons completed`}
                </span>
              </button>

              <button
                type="button"
                className="quick-card"
                onClick={() => onNavigate('journal')}
              >
                <span className="quick-icon">
                  <BookMarked size={18} aria-hidden="true" />
                </span>
                <span className="quick-title">Private Journal</span>
                <span className="quick-sub">
                  {log.length
                    ? `${log.length} saved check-in${log.length === 1 ? '' : 's'}`
                    : 'Your entries stay private'}
                </span>
              </button>
            </div>
          </section>
        </div>

        {/* Right column: Mood Summary */}
        <section className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.25rem' }}>
            <h2 style={{ marginBottom: 0 }}>Mood Summary</h2>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              All-time overview
            </span>
          </div>

          {loading ? (
            <div style={{ paddingTop: '0.5rem' }}>
              <div className="skeleton skel-line lg" />
              <div className="skeleton skel-line" />
              <div className="skeleton skel-line" />
              <div className="skeleton skel-line sm" />
            </div>
          ) : !log.length ? (
            <div className="stack-sm" style={{ paddingTop: '0.35rem' }}>
              <p className="muted">
                As you log check-ins, your personal patterns, most frequent emotions, and average
                intensity will appear here.
              </p>
              <div
                className="emotions"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(5.75rem, 1fr))' }}
              >
                {EMOTIONS.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    className={`emotion ${e.tone}`}
                    style={{ padding: '0.75rem 0.4rem' }}
                    onClick={() => onQuickEmotion(e.id)}
                  >
                    <Glyph id={e.id} />
                    <span className="ename" style={{ fontSize: '0.96rem' }}>
                      {e.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="stack-sm">
              <div className="stats-row">
                <div className="stat-tile">
                  <span className="stat-val">{log.length}</span>
                  <span className="stat-lbl">Check-ins</span>
                </div>
                <div className="stat-tile">
                  <span className="stat-val">{avgIntensity}</span>
                  <span className="stat-lbl">Avg intensity</span>
                </div>
                <div className="stat-tile">
                  <span className="stat-val" style={{ fontSize: '1.08rem' }}>
                    {topEmotion ? topEmotion.name : '—'}
                  </span>
                  <span className="stat-lbl">Most common</span>
                </div>
              </div>

              <div className="counts" style={{ margin: '0.25rem 0 0.5rem' }}>
                {cores.map(([id, count]) => {
                  const emotion = byId(id);
                  if (!emotion) return null;
                  return (
                    <div key={id} className={`count ${emotion.tone}`}>
                      <span>{emotion.name}</span>
                      <span className="track">
                        <i style={{ width: `${(count / cores[0][1]) * 100}%` }} />
                      </span>
                      <span className="n">{count}</span>
                    </div>
                  );
                })}
              </div>

              <div
                className="row"
                style={{
                  justifyContent: 'space-between',
                  paddingTop: '0.6rem',
                  borderTop: '1px solid var(--line)',
                }}
              >
                <span className="muted" style={{ fontSize: '0.84rem' }}>
                  <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  {completedLessons}/{totalLessons} lessons done
                </span>
                <button
                  type="button"
                  className="link"
                  onClick={() => onNavigate('journal')}
                >
                  View full history
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Real-data 7-Day Weekly Mood Chart */}
      <WeeklyMoodChart
        log={log}
        loading={loading}
        onCheckIn={() => onNavigate('check-in')}
      />
    </div>
  );
}
