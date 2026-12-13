import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db } from '../firebase';

function assertOwnership(uid) {
  if (!db) throw new Error('Database is not connected.');
  const currentUser = auth?.currentUser;
  if (!currentUser || !uid || currentUser.uid !== uid) {
    throw new Error('Authentication required. Please log in to access your private data.');
  }
}

export function subscribeJournal(uid, onData, onError) {
  if (!db || !uid || auth?.currentUser?.uid !== uid) return () => {};
  const q = query(collection(db, 'users', uid, 'checkins'), orderBy('at', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((item) => !item.userId || item.userId === uid);
      onData(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function saveCheckIn(uid, entry, existingAt) {
  assertOwnership(uid);
  const ref = doc(db, 'users', uid, 'checkins', entry.id);
  const payload = {
    id: entry.id,
    userId: uid,
    at: existingAt ?? entry.at,
    eid: entry.eid,
    fname: entry.fname,
    level: entry.level,
    note: typeof entry.note === 'string' ? entry.note.trim().slice(0, 400) : '',
    updatedAt: Date.now(),
  };
  await setDoc(ref, payload, { merge: true });
  return payload;
}

export async function deleteCheckIn(uid, id) {
  assertOwnership(uid);
  await deleteDoc(doc(db, 'users', uid, 'checkins', id));
}

export async function clearJournal(uid) {
  assertOwnership(uid);
  const snap = await getDocs(collection(db, 'users', uid, 'checkins'));
  const docs = snap.docs;
  for (let i = 0; i < docs.length; i += 450) {
    const batch = writeBatch(db);
    docs.slice(i, i + 450).forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
}

export function subscribeLessons(uid, onData) {
  if (!db || !uid || auth?.currentUser?.uid !== uid) return () => {};
  const ref = doc(db, 'users', uid, 'meta', 'lessons');
  return onSnapshot(
    ref,
    (snap) => {
      onData(snap.exists() ? snap.data() : {});
    },
    () => {
      // Lesson progress falls back gracefully if unreadable
    }
  );
}

export async function markLessonDone(uid, lessonId, alreadyDone = false) {
  assertOwnership(uid);
  if (alreadyDone) return;
  const ref = doc(db, 'users', uid, 'meta', 'lessons');
  await setDoc(
    ref,
    {
      [lessonId]: true,
      userId: uid,
      updatedAt: Date.now(),
    },
    { merge: true }
  );
}

export function subscribeQuizResults(uid, onData) {
  if (!db || !uid || auth?.currentUser?.uid !== uid) return () => {};
  const colRef = collection(db, 'users', uid, 'quizResults');
  return onSnapshot(
    colRef,
    (snap) => {
      const map = {};
      snap.docs.forEach((d) => {
        map[d.id] = d.data();
      });
      onData(map);
    },
    () => {
      // Quiz scores fall back gracefully if unreadable
    }
  );
}

export async function saveQuizResult(uid, lessonId, result, previousResult) {
  assertOwnership(uid);
  const ref = doc(db, 'users', uid, 'quizResults', lessonId);
  const previouslyPassed = Boolean(previousResult?.passed);
  const bestScore = Math.max(previousResult?.bestScore ?? 0, result.score);
  const bestPercentage = Math.max(previousResult?.bestPercentage ?? 0, result.percentage);
  const attempts = (previousResult?.attempts ?? 0) + 1;
  const now = Date.now();

  const payload = {
    lessonId,
    userId: uid,
    score: result.score,
    totalQuestions: result.totalQuestions,
    percentage: result.percentage,
    passed: previouslyPassed || result.passed,
    bestScore,
    bestPercentage,
    attempts,
    completedAt: previouslyPassed
      ? previousResult?.completedAt ?? now
      : result.passed
        ? now
        : null,
    updatedAt: now,
  };

  await setDoc(ref, payload, { merge: true });
  return payload;
}
