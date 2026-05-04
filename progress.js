/**
 * progress.js
 * ──────────────────────────────────────────────────────
 * Single source of truth for all progress state.
 * Everything is stored in localStorage under the key
 * "pylearn_progress" as a JSON object.
 *
 * Shape:
 * {
 *   completed: { "b01": true, "b02": true, ... },
 *   quizScores: { "b01": 100, "b02": 66, ... },   // 0-100
 *   lastVisited: "b03",
 *   streakDate: "2025-11-01",
 *   streakCount: 4,
 * }
 */

const STORAGE_KEY = 'pylearn_progress';

/**
 * Resolve the active key — auth.js sets window.ACTIVE_PROGRESS_KEY
 * to namespace progress per user. Falls back to the shared key
 * for guest (unauthenticated) users.
 */
function activeKey() {
  return window.ACTIVE_PROGRESS_KEY || STORAGE_KEY;
}

/** Load the full progress object from localStorage */
function loadProgress() {
  try {
    const raw = localStorage.getItem(activeKey());
    return raw ? JSON.parse(raw) : defaultProgress();
  } catch {
    return defaultProgress();
  }
}

/** Default empty progress */
function defaultProgress() {
  return {
    completed:   {},
    quizScores:  {},
    lastVisited: null,
    streakDate:  null,
    streakCount: 0,
  };
}

/** Persist progress to localStorage */
function saveProgress(data) {
  try {
    localStorage.setItem(activeKey(), JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save progress:', e);
  }
}

/** Mark a lesson as complete and record quiz score (0-100) */
function markComplete(lessonId, quizScore = 100) {
  const p = loadProgress();
  p.completed[lessonId] = true;
  p.quizScores[lessonId] = quizScore;
  p.lastVisited = lessonId;
  updateStreak(p);
  saveProgress(p);
}

/** Record that the user visited a lesson (without completing) */
function recordVisit(lessonId) {
  const p = loadProgress();
  p.lastVisited = lessonId;
  saveProgress(p);
}

/** Return true if a lesson is completed */
function isCompleted(lessonId) {
  return !!loadProgress().completed[lessonId];
}

/** Return the quiz score for a lesson, or null */
function getQuizScore(lessonId) {
  const score = loadProgress().quizScores[lessonId];
  return score !== undefined ? score : null;
}

/**
 * Check whether a level is unlocked.
 * beginner is always unlocked.
 * intermediate unlocks after all beginner lessons are done.
 * advanced unlocks after all intermediate lessons are done.
 */
function isLevelUnlocked(level) {
  if (level === 'beginner') return true;
  const p = loadProgress();
  const prereq = level === 'intermediate' ? 'beginner' : 'intermediate';
  return CURRICULUM[prereq].every(l => p.completed[l.id]);
}

/** How many lessons in a level are completed (0-n) */
function levelProgress(level) {
  const p = loadProgress();
  return CURRICULUM[level].filter(l => p.completed[l.id]).length;
}

/** Percentage 0-100 */
function levelPercent(level) {
  const total = CURRICULUM[level].length;
  return Math.round((levelProgress(level) / total) * 100);
}

/** Overall percent across all 45 lessons */
function overallPercent() {
  const p = loadProgress();
  const total = Object.values(CURRICULUM).reduce((s, arr) => s + arr.length, 0);
  const done  = Object.keys(p.completed).length;
  return Math.round((done / total) * 100);
}

/** Return the ID of the next uncompleted lesson, or null */
function resumeLesson() {
  const p = loadProgress();
  const all = allLessons();
  // First uncompleted lesson
  const next = all.find(l => !p.completed[l.id]);
  return next ? next.id : all[all.length - 1].id;
}

/** Update streak logic: if studied today, increment; else reset if gap > 1 day */
function updateStreak(p) {
  const today = new Date().toISOString().slice(0, 10);
  if (p.streakDate === today) return; // already counted today
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (p.streakDate === yesterday) {
    p.streakCount = (p.streakCount || 0) + 1;
  } else {
    p.streakCount = 1; // gap — reset streak
  }
  p.streakDate = today;
}

/** Get current streak count */
function getStreak() {
  return loadProgress().streakCount || 0;
}

/** Clear all progress (for testing / reset button) */
function resetProgress() {
  localStorage.removeItem(activeKey());
}

/** Average quiz score across all completed quizzes */
function avgQuizScore() {
  const p = loadProgress();
  const scores = Object.values(p.quizScores);
  if (!scores.length) return 0;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

/** Total number of completed lessons */
function totalCompleted() {
  return Object.keys(loadProgress().completed).length;
}
