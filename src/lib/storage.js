const KEY = 'qe-study-progress-v1';

const defaultState = () => ({
  version: 1,
  completedLessons: {}, // id -> ISO timestamp
  completedDays: {}, // dayId -> ISO timestamp
  quizAttempts: {}, // quizId -> { bestScore, passed, attempts: [{ts, score, detail}] }
  notes: {},
});

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function markLessonComplete(state, lessonId) {
  state.completedLessons[lessonId] = new Date().toISOString();
  saveState(state);
  return state;
}

export function markDayComplete(state, dayId) {
  state.completedDays[dayId] = new Date().toISOString();
  saveState(state);
  return state;
}

export function recordQuiz(state, quizId, score, passed, detail) {
  const prev = state.quizAttempts[quizId] || { bestScore: 0, passed: false, attempts: [] };
  prev.attempts.push({ ts: new Date().toISOString(), score, detail });
  prev.bestScore = Math.max(prev.bestScore, score);
  prev.passed = prev.passed || passed;
  state.quizAttempts[quizId] = prev;
  saveState(state);
  return state;
}

export function resetProgress() {
  const s = defaultState();
  saveState(s);
  return s;
}
