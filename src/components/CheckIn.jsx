import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, Pencil } from 'lucide-react';
import { EMOTIONS, INTENSITY, RISK, byId } from '../data/emotions';
import Glyph from './Glyph';
import Exercise from './Exercise';
import Support from './Support';

export const BLANK_DRAFT = {
  eid: null,
  fname: null,
  level: 0,
  note: '',
  shown: false,
  savedId: null,
};

export default function CheckIn({ draft, setDraft, save, goJournal, goWheel }) {
  const { eid, fname, level, note, shown, savedId } = draft;
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const emotion = eid && byId(eid);
  const feeling = emotion && emotion.feelings.find((f) => f.n === fname);

  const set = (p) => setDraft((d) => ({ ...d, ...p }));
  const detail = useRef(null);
  const result = useRef(null);

  const scroll = (ref) =>
    setTimeout(() => {
      if (ref.current && window.innerWidth < 920) {
        ref.current.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }
    }, 60);

  const risky = RISK.test(note);

  const reflect = async () => {
    setSaveError('');
    setSaving(true);
    const id =
      savedId || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await save({ id, at: Date.now(), eid, fname, level, note: note.trim() });
      set({ shown: true, savedId: id });
      scroll(result);
    } catch (err) {
      setSaveError(err?.message || 'Could not save this check-in. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h2>How are you feeling right now?</h2>
          <p className="muted">There are no wrong answers. Pick the emotion that feels closest.</p>
        </div>
        <button type="button" className="btn ghost sm" onClick={goWheel}>
          <Compass size={15} aria-hidden="true" />
          Open Feelings Wheel
        </button>
      </div>

      <div className="checkin-grid">
        {/* Left Column: Core Emotions + Feeling Words */}
        <div className="stack">
          <section className="card">
            <h3 style={{ marginBottom: '0.75rem' }}>1. Choose a core emotion</h3>
            <div className="emotions">
              {EMOTIONS.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className={`emotion ${e.tone}`}
                  aria-pressed={eid === e.id}
                  onClick={() => {
                    if (e.id !== eid) setDraft({ ...BLANK_DRAFT, eid: e.id });
                    setSaveError('');
                    scroll(detail);
                  }}
                >
                  <Glyph id={e.id} />
                  <span className="ename">{e.name}</span>
                  <span className="eblurb">{e.blurb}</span>
                </button>
              ))}
            </div>
          </section>

          {emotion && (
            <section key={eid} ref={detail} className={`card rise ${emotion.tone}`}>
              <h3>2. Which word fits best?</h3>
              <p className="muted" style={{ fontSize: '0.93rem' }}>
                {emotion.about}
              </p>
              <div className="feelings">
                {emotion.feelings.map((f) => (
                  <button
                    key={f.n}
                    type="button"
                    className="feeling"
                    aria-pressed={fname === f.n}
                    onClick={() => {
                      set({ fname: f.n, shown: false, savedId: null });
                      setSaveError('');
                      scroll(result);
                    }}
                  >
                    <b>{f.n}</b>
                    <span>{f.d}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Intensity + Note OR Gentle Reflection + Exercise */}
        <div className="checkin-sticky">
          {!emotion && (
            <section className="card stack-sm">
              <div className="row" style={{ gap: '0.65rem' }}>
                <span className="quick-icon">
                  <HeartHandshake size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 style={{ margin: 0 }}>A gentle 3-step check-in</h3>
                  <span className="muted" style={{ fontSize: '0.86rem' }}>
                    Takes about a minute
                  </span>
                </div>
              </div>
              <p className="muted" style={{ marginBottom: '0.2rem' }}>
                1. Pick the broad emotion category closest to your state.
                <br />
                2. Narrow it down to a specific feeling word.
                <br />
                3. Rate its intensity and receive a tailored reflection prompt and 1-minute
                grounding exercise.
              </p>
              <Support />
            </section>
          )}

          {emotion && !feeling && (
            <section className={`card rise stack-sm ${emotion.tone}`}>
              <span className="tag core" style={{ alignSelf: 'flex-start' }}>
                {emotion.name}
              </span>
              <h3 style={{ margin: 0 }}>Now choose a closer word</h3>
              <p className="muted" style={{ margin: 0 }}>
                {emotion.about}
              </p>
              <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>
                Select any of the five {emotion.name.toLowerCase()} words on the left to rate its
                intensity and save your reflection.
              </p>
            </section>
          )}

          {emotion && feeling && !shown && (
            <section ref={result} className={`card rise stack ${emotion.tone}`}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div>
                  <span className="tag core" style={{ display: 'inline-block', marginBottom: '0.3rem' }}>
                    {emotion.name} · {feeling.n}
                  </span>
                  <h3 style={{ margin: 0 }}>3. Rate &amp; reflect</h3>
                </div>
              </div>

              <fieldset>
                <legend>
                  How intense is it?{' '}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    {level
                      ? `${level} of 5 — ${INTENSITY[level - 1].toLowerCase()}`
                      : 'Choose 1 to 5'}
                  </span>
                </legend>
                <div className="levels">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={level === n}
                      aria-label={`${n}, ${INTENSITY[n - 1]}`}
                      onClick={() => set({ level: n })}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <div className="ends muted">
                  <span>Barely there</span>
                  <span>Very strong</span>
                </div>
              </fieldset>

              <div>
                <label htmlFor="note">
                  What brought this on?{' '}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    Optional
                  </span>
                </label>
                <textarea
                  id="note"
                  rows="3"
                  maxLength={400}
                  value={note}
                  placeholder="For example: a message I haven't replied to"
                  onChange={(e) => set({ note: e.target.value })}
                />
                <div className="char-hint">
                  <span>Saved privately to your account</span>
                  <span>{note.length}/400</span>
                </div>
              </div>

              {risky && <Support strong />}

              {saveError && (
                <div className="auth-alert" role="alert">
                  {saveError}
                </div>
              )}

              <div className="row">
                <button
                  type="button"
                  className="btn"
                  disabled={!level || saving}
                  onClick={reflect}
                >
                  {saving ? 'Saving...' : savedId ? 'Update check-in' : 'Get Gentle Reflection'}
                  {!saving && <ArrowRight size={16} aria-hidden="true" />}
                </button>
                {!level && (
                  <span className="muted" style={{ fontSize: '0.86rem' }}>
                    Pick an intensity first.
                  </span>
                )}
              </div>
            </section>
          )}

          {shown && feeling && emotion && (
            <section ref={result} className={`card rise reflection ${emotion.tone}`}>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="saved">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Saved to your journal
                </span>
                <button
                  type="button"
                  className="link"
                  onClick={() => set({ shown: false })}
                >
                  <Pencil size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  Edit note
                </button>
              </div>

              <h3>You named it: {feeling.n.toLowerCase()}. That is a good first step.</h3>
              {level >= 4 && (
                <p className="muted" style={{ fontSize: '0.92rem' }}>
                  This feels intense. Try the exercise first and come back to the question when
                  things are a bit quieter.
                </p>
              )}

              <p className="prompt">{feeling.q}</p>

              <Exercise key={feeling.n} feeling={feeling} />

              <div className="row">
                <button type="button" className="btn soft" onClick={goJournal}>
                  View journal
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    setDraft(BLANK_DRAFT);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  New check-in
                </button>
              </div>

              <Support />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
