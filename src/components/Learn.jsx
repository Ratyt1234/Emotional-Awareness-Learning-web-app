import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { BODY } from '../data/emotions';
import { LESSON_QUIZZES, PASSING_PERCENTAGE } from '../data/quizzes';

function LessonQuiz({ lessonId, lessonTitle, questions, savedResult, alreadyDone, onCompleteQuiz }) {
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finishedResult, setFinishedResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Reset quiz UI whenever user switches to another lesson
  useEffect(() => {
    setStarted(false);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinishedResult(null);
    setSaveError('');
  }, [lessonId]);

  const startOrRetryQuiz = () => {
    setStarted(true);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinishedResult(null);
    setSaveError('');
  };

  const currentQuestion = questions[currentIdx];
  const hasAnsweredCurrent = selectedOption !== null;
  const isCorrect = hasAnsweredCurrent && selectedOption === currentQuestion.answer;

  const handleSelectOption = (optionIndex) => {
    if (hasAnsweredCurrent) return; // lock answer so user gets immediate feedback
    setSelectedOption(optionIndex);
    setAnswers((prev) => [
      ...prev,
      {
        questionIndex: currentIdx,
        picked: optionIndex,
        correct: optionIndex === currentQuestion.answer,
      },
    ]);
  };

  const handleNextOrFinish = async () => {
    if (!hasAnsweredCurrent) return; // prevent skipping unanswered question

    if (currentIdx < questions.length - 1) {
      setCurrentIdx((idx) => idx + 1);
      setSelectedOption(null);
      return;
    }

    const totalQuestions = questions.length;
    const score = answers.filter((a) => a.correct).length;
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = percentage >= PASSING_PERCENTAGE;

    const resultPayload = {
      score,
      totalQuestions,
      percentage,
      passed,
    };

    setSaving(true);
    setSaveError('');
    try {
      await onCompleteQuiz(lessonId, resultPayload);
      setFinishedResult(resultPayload);
    } catch (err) {
      setSaveError(err?.message || 'Could not save quiz score. Please try again.');
      setFinishedResult(resultPayload);
    } finally {
      setSaving(false);
    }
  };

  const getCompletionMessage = (pct, passed) => {
    if (pct === 100) {
      return 'Outstanding work! You answered every question correctly and mastered this lesson.';
    }
    if (passed) {
      return 'Well done! You passed with at least 70%, and this lesson is now marked as completed.';
    }
    return `You scored ${pct}%. You need at least ${PASSING_PERCENTAGE}% (4 out of 5) to mark this lesson complete — review the notes above and try again.`;
  };

  return (
    <div className="quiz">
      {!started && !finishedResult && (
        <div className="quiz-launch-box">
          <div style={{ minWidth: 0, flex: '1 1 16rem' }}>
            <h4 style={{ marginBottom: '0.2rem' }}>Lesson Quiz · 5 Questions</h4>
            <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              Score at least {PASSING_PERCENTAGE}% (4/5) to mark “{lessonTitle}” complete.
              {savedResult && (
                <>
                  {' '}
                  Best score:{' '}
                  <strong>
                    {savedResult.bestScore ?? savedResult.score}/{savedResult.totalQuestions ?? 5} (
                    {savedResult.bestPercentage ?? savedResult.percentage}%)
                  </strong>
                  .
                </>
              )}
            </p>
          </div>

          <button type="button" className="btn" onClick={startOrRetryQuiz}>
            <ClipboardCheck size={16} aria-hidden="true" />
            {alreadyDone || savedResult ? 'Retake Quiz' : 'Take Lesson Quiz'}
          </button>
        </div>
      )}

      {started && !finishedResult && (
        <div className="quiz-active rise">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.65rem' }}>
            <span className="pill-badge">
              Question {currentIdx + 1} of {questions.length}
            </span>
            <div className="quiz-step-dots" aria-hidden="true">
              {questions.map((_, i) => {
                const answered = answers[i];
                let cls = 'quiz-step-dot';
                if (i === currentIdx) cls += ' current';
                else if (answered?.correct) cls += ' right';
                else if (answered && !answered.correct) cls += ' wrong';
                return <span key={i} className={cls} />;
              })}
            </div>
          </div>

          <h4 style={{ fontSize: '1.04rem', marginBottom: '0.75rem' }}>
            {currentQuestion.q}
          </h4>

          <div role="radiogroup" aria-label={`Question ${currentIdx + 1} options`}>
            {currentQuestion.options.map((optionText, idx) => {
              let optionClass = 'opt';
              if (hasAnsweredCurrent) {
                if (idx === currentQuestion.answer) {
                  optionClass += ' right';
                } else if (idx === selectedOption) {
                  optionClass += ' wrong';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  className={optionClass}
                  disabled={hasAnsweredCurrent}
                  aria-pressed={selectedOption === idx}
                  onClick={() => handleSelectOption(idx)}
                >
                  <span className="opt-letter">{String.fromCharCode(65 + idx)}.</span>
                  <span>{optionText}</span>
                </button>
              );
            })}
          </div>

          {hasAnsweredCurrent && (
            <div
              className={`quiz-feedback-box rise ${isCorrect ? 'is-right' : 'is-wrong'}`}
              aria-live="polite"
            >
              <div className="row" style={{ gap: '0.45rem', marginBottom: '0.25rem' }}>
                {isCorrect ? (
                  <CheckCircle2 size={17} aria-hidden="true" />
                ) : (
                  <XCircle size={17} aria-hidden="true" />
                )}
                <strong>
                  {isCorrect
                    ? 'Correct!'
                    : `Not quite — the correct answer is ${String.fromCharCode(65 + currentQuestion.answer)}. ${currentQuestion.options[currentQuestion.answer]}`}
                </strong>
              </div>
              <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                {currentQuestion.why}
              </p>
            </div>
          )}

          <div className="row" style={{ justifyContent: 'space-between', marginTop: '0.85rem' }}>
            <span className="muted" style={{ fontSize: '0.82rem' }}>
              {hasAnsweredCurrent
                ? 'Ready for the next step'
                : 'Select an answer to continue (questions cannot be skipped)'}
            </span>
            <button
              type="button"
              className="btn sm"
              disabled={!hasAnsweredCurrent || saving}
              onClick={handleNextOrFinish}
            >
              {saving
                ? 'Saving score...'
                : currentIdx < questions.length - 1
                  ? 'Next question'
                  : 'See final score'}
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {finishedResult && (
        <div
          className={`quiz-summary rise ${finishedResult.passed ? 'passed' : 'needs-retry'}`}
          aria-live="polite"
        >
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span className="pill-badge" style={{ marginBottom: '0.45rem' }}>
                <Award size={14} aria-hidden="true" />
                {finishedResult.passed ? 'Quiz Passed' : 'Keep Practising'}
              </span>
              <h4 style={{ fontSize: '1.22rem', margin: 0 }}>
                Final Score: {finishedResult.score} / {finishedResult.totalQuestions} (
                {finishedResult.percentage}%)
              </h4>
            </div>
          </div>

          <p className="muted" style={{ margin: '0.55rem 0 0.85rem' }}>
            {getCompletionMessage(finishedResult.percentage, finishedResult.passed)}
          </p>

          {saveError && (
            <div className="auth-alert" role="alert" style={{ marginBottom: '0.75rem' }}>
              {saveError}
            </div>
          )}

          <div className="row">
            <button type="button" className="btn soft sm" onClick={startOrRetryQuiz}>
              <RotateCcw size={14} aria-hidden="true" />
              Retry Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Naming() {
  const [pick, setPick] = useState(null);
  const words = {
    Nervous: 'Now you might prepare, breathe, or ask a question.',
    Embarrassed: 'Now you might remind yourself that mistakes are common.',
    'Left out': 'Now you might reach out to one person.',
  };

  return (
    <>
      <p>
        When you put a feeling into words, it often becomes easier to handle. Psychiatrist Dan
        Siegel calls this “name it to tame it”, and brain imaging studies suggest that labelling
        feelings can calm the brain&apos;s alarm response.
      </p>
      <p>
        <b>Try it.</b> “I feel bad about tomorrow&apos;s group presentation.” Which more precise
        word might fit?
      </p>
      <div className="chips">
        {Object.keys(words).map((w) => (
          <button
            key={w}
            type="button"
            aria-pressed={pick === w}
            onClick={() => setPick(w)}
          >
            {w}
          </button>
        ))}
      </div>
      <p className="hint" aria-live="polite">
        {pick ? words[pick] : 'Each word points to a different kind of help.'}
      </p>
    </>
  );
}

function BodyMap() {
  const [sel, setSel] = useState('anger');
  const b = BODY.find((x) => x.id === sel);
  const z = (n) => (b.zones.includes(n) ? 'zone on' : 'zone');

  return (
    <>
      <p>
        Your body often notices a feeling before your mind names it. Signals differ from person to
        person, so treat these as clues and learn your own.
      </p>
      <div className="chips">
        {BODY.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={sel === x.id}
            onClick={() => setSel(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className={`bodymap ${sel}`}>
        <svg
          viewBox="0 0 160 260"
          role="img"
          aria-label={`Body areas often linked with ${b.label}: ${b.zones.join(', ')}`}
        >
          <g className="figure">
            <circle cx="80" cy="34" r="24" />
            <path d="M70 56h20v12c22 2 32 12 34 34l8 54-15 3-13-47v36l4 100H90l-8-76h-4l-8 76H52l4-100v-36l-13 47-15-3 8-54c2-22 12-32 34-34z" />
          </g>
          <ellipse className={z('head')} cx="80" cy="26" rx="17" ry="11" />
          <ellipse className={z('jaw')} cx="80" cy="46" rx="13" ry="7" />
          <ellipse className={z('throat')} cx="80" cy="64" rx="9" ry="8" />
          <ellipse className={z('chest')} cx="80" cy="95" rx="22" ry="18" />
          <ellipse className={z('stomach')} cx="80" cy="132" rx="18" ry="16" />
          <g className={z('arms')}>
            <ellipse cx="45" cy="112" rx="7" ry="22" />
            <ellipse cx="115" cy="112" rx="7" ry="22" />
          </g>
          <g className={z('hands')}>
            <circle cx="36" cy="160" r="10" />
            <circle cx="124" cy="160" r="10" />
          </g>
          <g className={z('legs')}>
            <ellipse cx="65" cy="202" rx="8" ry="30" />
            <ellipse cx="95" cy="202" rx="8" ry="30" />
          </g>
        </svg>
        <p aria-live="polite">
          <b>{b.label}</b>
          <br />
          {b.text}
        </p>
      </div>
    </>
  );
}

function Pause() {
  const [mode, setMode] = useState(null);

  return (
    <>
      <p>
        A <b>reaction</b> is fast and automatic. A <b>response</b> includes a short pause, so you
        can choose what fits your values. One way to practise is STOP: <b>S</b>top, <b>T</b>ake a
        breath, <b>O</b>bserve what you feel, <b>P</b>roceed on purpose.
      </p>
      <p>
        <b>Try it.</b> A friend cancels your plans at the last minute. What happens next?
      </p>
      <div className="chips">
        <button type="button" aria-pressed={mode === 'a'} onClick={() => setMode('a')}>
          Send “Fine. Whatever.”
        </button>
        <button type="button" aria-pressed={mode === 'b'} onClick={() => setMode('b')}>
          Pause, then reply
        </button>
      </div>
      <p className="hint" aria-live="polite">
        {mode === 'a'
          ? 'Quick relief, but your friend may not learn that you were looking forward to it.'
          : mode === 'b'
            ? "“I'm disappointed, I was looking forward to it. Is everything okay? Can we pick another day?”"
            : 'Choose one to see where it leads.'}
      </p>
    </>
  );
}

export const LESSONS = [
  {
    id: 'l1',
    title: 'Naming Emotions',
    sub: 'Name It to Tame It',
    Body: Naming,
  },
  {
    id: 'l2',
    title: 'Body Signals',
    sub: 'Physical clues',
    Body: BodyMap,
  },
  {
    id: 'l3',
    title: 'Responding vs. Reacting',
    sub: 'The space in between',
    Body: Pause,
  },
];

export default function Learn({ done, quizResults = {}, onCompleteQuiz }) {
  const [activeId, setActiveId] = useState('l1');
  const detailRef = useRef(null);

  // Deduplicate completed lessons strictly against valid LESSONS IDs
  const totalLessons = LESSONS.length;
  const completedIds = new Set(
    LESSONS.filter((l) => Boolean(done[l.id] || quizResults[l.id]?.passed)).map((l) => l.id)
  );
  const completedCount = completedIds.size;
  const remainingCount = Math.max(0, totalLessons - completedCount);
  const rawPct = totalLessons ? (completedCount / totalLessons) * 100 : 0;
  const percentageLabel = Number.isInteger(rawPct) ? String(rawPct) : rawPct.toFixed(1);

  const activeIndex = LESSONS.findIndex((l) => l.id === activeId);
  const activeLesson = LESSONS[activeIndex] || LESSONS[0];
  const isCurrentDone = completedIds.has(activeLesson.id);

  const selectLesson = (id) => {
    setActiveId(id);
    if (window.innerWidth < 920 && detailRef.current) {
      setTimeout(() => {
        detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  };

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h2>Small lessons, a few minutes each</h2>
          <p className="muted">
            {completedCount === totalLessons
              ? 'All lessons completed! You can revisit any lesson or retake a quiz anytime.'
              : 'Read each lesson and pass its 5-question quiz (70%+) to mark it complete.'}
          </p>
        </div>
        <span className="pill-badge">
          <BookOpen size={14} aria-hidden="true" />
          {completedCount} / {totalLessons} completed
        </span>
      </div>

      {/* Detailed Learning Progress Indicator */}
      <section className="card card-compact learn-progress-card" aria-label="Learning progress">
        <div className="learn-progress-bar">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
            <div>
              <strong style={{ fontSize: '0.96rem' }}>Learning Progress</strong>
              <span className="muted" style={{ fontSize: '0.86rem', marginLeft: '0.6rem' }}>
                {completedCount} / {totalLessons} lessons completed
              </span>
            </div>
            <span className="pill-badge">Progress: {percentageLabel}%</span>
          </div>

          <div
            className="track"
            style={{ height: 10 }}
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax={totalLessons}
            aria-valuenow={completedCount}
          >
            <i style={{ width: `${rawPct}%`, background: 'var(--sage-deep)' }} />
          </div>

          <div className="learn-progress-meta">
            <span>
              Total lessons: <strong>{totalLessons}</strong>
            </span>
            <span>
              Completed: <strong>{completedCount}</strong>
            </span>
            <span>
              Remaining: <strong>{remainingCount}</strong>
            </span>
          </div>
        </div>
      </section>

      <div className="learn-grid">
        {/* Left: Lesson List */}
        <div className="lesson-list" role="tablist" aria-label="Lessons">
          {LESSONS.map((l, i) => {
            const isDone = completedIds.has(l.id);
            const isSelected = activeLesson.id === l.id;
            const res = quizResults[l.id];

            return (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className="lesson-nav-btn"
                onClick={() => selectLesson(l.id)}
              >
                <span className={`num-dot${isDone ? ' done' : ''}`}>
                  {isDone ? <Check size={16} aria-hidden="true" /> : i + 1}
                </span>
                <span>
                  <span className="ltitle">{l.title}</span>
                  <span className="muted" style={{ fontSize: '0.84rem' }}>
                    {l.sub}
                    {res ? ` · Best quiz: ${res.bestPercentage ?? res.percentage}%` : ''}
                  </span>
                </span>
                {isDone && (
                  <span className="pill-badge" style={{ fontSize: '0.72rem' }}>
                    Done
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Active Lesson Content + 5-Question Quiz */}
        <section ref={detailRef} key={activeLesson.id} className="card rise" role="tabpanel">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <div>
              <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                LESSON {activeIndex + 1} OF {totalLessons} · {activeLesson.sub.toUpperCase()}
              </span>
              <h3 style={{ fontSize: '1.35rem', margin: '0.15rem 0 0' }}>
                {activeLesson.title}
              </h3>
            </div>
            {isCurrentDone && (
              <span className="pill-badge">
                <Check size={14} aria-hidden="true" />
                Completed
              </span>
            )}
          </div>

          <div className="lbody">
            <activeLesson.Body />
            <LessonQuiz
              lessonId={activeLesson.id}
              lessonTitle={activeLesson.title}
              questions={LESSON_QUIZZES[activeLesson.id] || []}
              savedResult={quizResults[activeLesson.id]}
              alreadyDone={isCurrentDone}
              onCompleteQuiz={onCompleteQuiz}
            />
            {activeIndex < totalLessons - 1 && isCurrentDone && (
              <div style={{ marginTop: '0.85rem' }}>
                <button
                  type="button"
                  className="btn soft"
                  onClick={() => selectLesson(LESSONS[activeIndex + 1].id)}
                >
                  Next lesson
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
