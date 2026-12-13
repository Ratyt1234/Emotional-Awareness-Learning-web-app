import React, { useMemo, useState } from 'react';
import { BookMarked, Lock, Pencil, Search, Trash2 } from 'lucide-react';
import { INTENSITY, byId } from '../data/emotions';
import Support from './Support';

const tally = (list, key) =>
  Object.entries(
    list.reduce((a, x) => {
      a[x[key]] = (a[x[key]] || 0) + 1;
      return a;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

const when = (t) =>
  new Date(t).toLocaleString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });

export default function Journal({
  user,
  log,
  loading,
  error,
  save,
  remove,
  clear,
  goCheckIn,
  onRequireAuth,
}) {
  const [confirm, setConfirm] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [actionError, setActionError] = useState('');
  const [filterEid, setFilterEid] = useState('all');
  const [query, setQuery] = useState('');

  // Inline edit state
  const [editingId, setEditingId] = useState(null);
  const [editLevel, setEditLevel] = useState(3);
  const [editNote, setEditNote] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  // Strict frontend ownership filter
  const ownedLog = useMemo(() => {
    if (!user?.uid) return [];
    return log.filter((x) => !x.userId || x.userId === user.uid);
  }, [log, user?.uid]);

  const filteredLog = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ownedLog.filter((x) => {
      if (filterEid !== 'all' && x.eid !== filterEid) return false;
      if (!q) return true;
      const emotionName = byId(x.eid)?.name.toLowerCase() || '';
      return (
        x.fname.toLowerCase().includes(q) ||
        emotionName.includes(q) ||
        (x.note && x.note.toLowerCase().includes(q))
      );
    });
  }, [ownedLog, filterEid, query]);

  // Defense-in-depth auth guard
  if (!user || !user.uid) {
    return (
      <section className="card empty">
        <span
          className="quick-icon"
          style={{ margin: '0 auto 0.85rem', width: 48, height: 48, borderRadius: 16 }}
        >
          <Lock size={22} aria-hidden="true" />
        </span>
        <h2>Private Journal Locked</h2>
        <p className="muted">
          Access denied. Please log in with your personal account to read, create, edit, or delete
          your private journal entries.
        </p>
        {onRequireAuth && (
          <button type="button" className="btn" onClick={onRequireAuth}>
            Go to Login
          </button>
        )}
      </section>
    );
  }

  if (loading) {
    return (
      <div className="stack">
        <div className="page-header">
          <div>
            <h2>Private Journal</h2>
            <p className="muted">Loading your saved reflections...</p>
          </div>
        </div>
        <div className="journal-grid">
          <section className="card">
            <div className="skeleton skel-line lg" />
            <div className="skeleton skel-line" />
            <div className="skeleton skel-line" />
            <div className="skeleton skel-line sm" />
          </section>
          <div className="stack-sm">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card">
                <div className="skeleton skel-line sm" />
                <div className="skeleton skel-line lg" />
                <div className="skeleton skel-line" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <section className="card empty">
        <h2>Could not load your journal</h2>
        <p className="muted">{error}</p>
        <button type="button" className="btn" onClick={goCheckIn}>
          Go to Check-In
        </button>
      </section>
    );
  }

  if (!ownedLog.length) {
    return (
      <section className="card empty">
        <span
          className="quick-icon"
          style={{ margin: '0 auto 0.85rem', width: 48, height: 48, borderRadius: 16 }}
        >
          <BookMarked size={22} aria-hidden="true" />
        </span>
        <h2>Your journal is ready</h2>
        <p className="muted">
          Each check-in you make appears here with its time, feeling and intensity, plus a summary
          of what comes up most. Only your account can read or edit these entries.
        </p>
        <button type="button" className="btn" onClick={goCheckIn}>
          Make your first check-in
        </button>
      </section>
    );
  }

  const cores = tally(ownedLog, 'eid');
  const words = tally(ownedLog, 'fname');
  const top = cores.filter((c) => c[1] === cores[0][1]).map((c) => byId(c[0])?.name || c[0]);
  const avg = (ownedLog.reduce((s, x) => s + x.level, 0) / ownedLog.length).toFixed(1);

  const verifyEntryOwnership = (entry) => {
    if (!user?.uid) {
      throw new Error('Authentication required.');
    }
    if (entry.userId && entry.userId !== user.uid) {
      throw new Error('You do not have permission to modify this entry.');
    }
  };

  const handleClear = async () => {
    setActionError('');
    setClearing(true);
    try {
      await clear();
      setConfirm(false);
    } catch (err) {
      setActionError(err?.message || 'Could not clear your journal. Please try again.');
    } finally {
      setClearing(false);
    }
  };

  const handleDelete = async (entry) => {
    setActionError('');
    try {
      verifyEntryOwnership(entry);
      await remove(entry.id);
      if (editingId === entry.id) setEditingId(null);
    } catch (err) {
      setActionError(err?.message || 'Could not delete this check-in. Please try again.');
    }
  };

  const startEditing = (entry) => {
    setActionError('');
    try {
      verifyEntryOwnership(entry);
      setEditingId(entry.id);
      setEditLevel(entry.level);
      setEditNote(entry.note || '');
    } catch (err) {
      setActionError(err?.message);
    }
  };

  const handleSaveEdit = async (entry) => {
    setActionError('');
    setSavingEdit(true);
    try {
      verifyEntryOwnership(entry);
      await save({
        ...entry,
        userId: user.uid,
        level: editLevel,
        note: editNote.trim(),
      });
      setEditingId(null);
    } catch (err) {
      setActionError(err?.message || 'Could not update this check-in. Please try again.');
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h2>Private Journal</h2>
          <p className="muted">
            {ownedLog.length} check-in{ownedLog.length > 1 ? 's' : ''} saved · Average intensity{' '}
            {avg} of 5
          </p>
        </div>
        <button type="button" className="btn sm" onClick={goCheckIn}>
          New check-in
        </button>
      </div>

      <div className="journal-grid">
        {/* Left: Summary & Management */}
        <div className="stack journal-summary-sticky">
          <section className="card">
            <h3 style={{ fontSize: '1.22rem' }}>
              {top.length > 1
                ? `Most often: ${top.join(' and ')}`
                : `${top[0]} has come up most`}
            </h3>
            <div className="counts">
              {cores.map(([id, n]) => {
                const emotion = byId(id);
                if (!emotion) return null;
                return (
                  <div key={id} className={`count ${emotion.tone}`}>
                    <span>{emotion.name}</span>
                    <span className="track">
                      <i style={{ width: `${(n / cores[0][1]) * 100}%` }} />
                    </span>
                    <span className="n">{n}</span>
                  </div>
                );
              })}
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.92rem' }}>
              <b>Words used most:</b>{' '}
              <span className="muted">
                {words
                  .slice(0, 3)
                  .map(([w, n]) => `${w} (${n})`)
                  .join(', ')}
              </span>
            </p>
          </section>

          <section className="card card-compact stack-sm">
            {actionError && (
              <div className="auth-alert" role="alert">
                {actionError}
              </div>
            )}

            <div className="row" style={{ justifyContent: 'space-between' }}>
              {confirm ? (
                <div className="stack-sm" style={{ width: '100%' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Delete all {ownedLog.length} check-ins permanently?
                  </span>
                  <div className="row">
                    <button
                      type="button"
                      className="btn sm"
                      disabled={clearing}
                      onClick={handleClear}
                    >
                      {clearing ? 'Deleting...' : 'Yes, delete all'}
                    </button>
                    <button
                      type="button"
                      className="btn ghost sm"
                      disabled={clearing}
                      onClick={() => setConfirm(false)}
                    >
                      Keep them
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <span className="muted" style={{ fontSize: '0.84rem' }}>
                    <Lock size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                    Private to your account
                  </span>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => setConfirm(true)}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Clear journal
                  </button>
                </>
              )}
            </div>
          </section>

          <Support />
        </div>

        {/* Right: Filterable Entries */}
        <div className="stack-sm">
          <section className="card card-compact journal-toolbar">
            <div className="search-wrap">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <input
                type="search"
                className="field-input"
                placeholder="Search feelings or notes..."
                aria-label="Search journal entries"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="wheel-chips-bar" style={{ justifyContent: 'flex-start' }}>
              <button
                type="button"
                className="btn ghost sm"
                style={
                  filterEid === 'all'
                    ? { background: 'var(--sage-soft)', borderColor: 'var(--sage-deep)' }
                    : undefined
                }
                aria-pressed={filterEid === 'all'}
                onClick={() => setFilterEid('all')}
              >
                All ({ownedLog.length})
              </button>
              {cores.map(([id, n]) => {
                const emotion = byId(id);
                if (!emotion) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`wheel-chip ${emotion.tone}`}
                    aria-pressed={filterEid === id}
                    onClick={() => setFilterEid(filterEid === id ? 'all' : id)}
                  >
                    {emotion.name} ({n})
                  </button>
                );
              })}
            </div>
          </section>

          {!filteredLog.length ? (
            <section className="card empty" style={{ padding: '1.75rem 1rem' }}>
              <h3>No matching entries</h3>
              <p className="muted" style={{ marginBottom: '0.85rem' }}>
                Try clearing your search or switching the emotion filter.
              </p>
              <button
                type="button"
                className="btn soft sm"
                onClick={() => {
                  setFilterEid('all');
                  setQuery('');
                }}
              >
                Reset filters
              </button>
            </section>
          ) : (
            <ul className="entries">
              {filteredLog.map((x) => {
                const emotion = byId(x.eid);
                if (!emotion) return null;
                const isEditing = editingId === x.id;

                return (
                  <li key={x.id} className={`card entry ${emotion.tone}`}>
                    <div className="ehead">
                      <time dateTime={new Date(x.at).toISOString()}>{when(x.at)}</time>
                      <div className="row" style={{ gap: '0.5rem' }}>
                        {!isEditing && (
                          <button
                            type="button"
                            className="link"
                            onClick={() => startEditing(x)}
                            aria-label={`Edit ${x.fname} check-in`}
                          >
                            <Pencil size={12} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                            Edit
                          </button>
                        )}
                        <button
                          type="button"
                          className="link"
                          onClick={() => handleDelete(x)}
                          aria-label={`Delete ${x.fname} check-in`}
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="tags">
                      <span className="tag core">{emotion.name}</span>
                      <span className="tag">{x.fname}</span>
                      <span
                        className="dots"
                        role="img"
                        aria-label={`Intensity ${x.level} of 5`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <i key={n} className={n <= x.level ? 'on' : ''} />
                        ))}
                        <em>{x.level}/5</em>
                      </span>
                    </div>

                    {isEditing ? (
                      <div className="stack-sm rise" style={{ marginTop: '0.75rem' }}>
                        <fieldset>
                          <legend style={{ fontSize: '0.88rem' }}>
                            Intensity:{' '}
                            <span className="muted" style={{ fontWeight: 400 }}>
                              {editLevel} of 5 — {INTENSITY[editLevel - 1]?.toLowerCase()}
                            </span>
                          </legend>
                          <div className="levels">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <button
                                key={n}
                                type="button"
                                aria-pressed={editLevel === n}
                                onClick={() => setEditLevel(n)}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </fieldset>

                        <div>
                          <label htmlFor={`edit-note-${x.id}`} style={{ fontSize: '0.88rem' }}>
                            Note
                          </label>
                          <textarea
                            id={`edit-note-${x.id}`}
                            rows="2"
                            maxLength={400}
                            value={editNote}
                            onChange={(e) => setEditNote(e.target.value)}
                          />
                        </div>

                        <div className="row">
                          <button
                            type="button"
                            className="btn sm"
                            disabled={savingEdit}
                            onClick={() => handleSaveEdit(x)}
                          >
                            {savingEdit ? 'Saving...' : 'Save changes'}
                          </button>
                          <button
                            type="button"
                            className="btn ghost sm"
                            disabled={savingEdit}
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      x.note && <p className="note">{x.note}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
