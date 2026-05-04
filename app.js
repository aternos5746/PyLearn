/**
 * app.js
 * ──────────────────────────────────────────────────────
 * Main entry point for the lesson page.
 * Reads ?id=b03 from the URL, loads the correct lesson
 * from CURRICULUM, and wires progress + editor + quiz.
 *
 * Also exports helpers used by courses.html and index.html.
 */

/* ── Lesson page bootstrap ─────────────────────────── */

/** Called on DOMContentLoaded in lesson.html */
function bootLesson() {
  restoreSession();                              // auth: re-apply user namespace
  injectAuthModal();
  updateNavbarForUser(currentUser());
  initTheme();
  const id      = getLessonIdFromURL();
  const lesson  = getLessonById(id);

  if (!lesson) {
    document.body.innerHTML = `
      <div style="padding:60px;font-family:sans-serif;color:#f0ede8;background:#0d0f12;min-height:100vh">
        <h2>Lesson not found: "${id}"</h2>
        <a href="courses.html" style="color:#2dd4a8">← Back to courses</a>
      </div>`;
    return;
  }

  recordVisit(lesson.id);
  renderLesson(lesson);
  initEditor(lesson);
  initQuiz(lesson, (score) => onQuizComplete(lesson, score));
  renderSidebar(lesson);
  updateNavbar(lesson);
  renderNav(lesson);
}

/** Read ?id= from the URL, default to 'b01' */
function getLessonIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') || resumeLesson() || 'b01';
}

/* ── Render lesson content ─────────────────────────── */
function renderLesson(lesson) {
  // Eyebrow / meta
  setEl('lessonBadge',     lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1));
  setEl('lessonNumLabel',  `Lesson ${String(lesson.num).padStart(2,'0')} of ${CURRICULUM[lesson.level].length}`);
  setEl('lessonTitle',     lesson.title);

  // Body HTML (content field is safe HTML we authored)
  const body = document.getElementById('lessonBody');
  if (body) body.innerHTML = lesson.content;
}

/* ── Sidebar ────────────────────────────────────────── */
function renderSidebar(activelesson) {
  const sidebar = document.getElementById('sidebarList');
  if (!sidebar) return;

  const levels  = ['beginner', 'intermediate', 'advanced'];
  const levelColors = { beginner: '#2dd4a8', intermediate: '#f5a623', advanced: '#f06460' };

  let html = '';

  levels.forEach(level => {
    const unlocked = isLevelUnlocked(level);
    const pct      = levelPercent(level);

    html += `<div class="sidebar-section-label">${level.charAt(0).toUpperCase() + level.slice(1)} <span class="sidebar-pct">${pct}%</span></div>`;

    CURRICULUM[level].forEach(lesson => {
      const done    = isCompleted(lesson.id);
      const active  = lesson.id === activelesson.id;
      const locked  = !unlocked;
      const score   = getQuizScore(lesson.id);

      let icon  = lesson.num;
      let cls   = 'sidebar-item';

      if (locked)  { icon = '🔒'; cls += ' locked'; }
      else if (active)  { icon = '→';  cls += ' active'; }
      else if (done)    { icon = '✓';  cls += ' done'; }

      const href = locked ? '#' : `lesson.html?id=${lesson.id}`;
      const scoreTag = score !== null && done
        ? `<span class="sidebar-score">${score}%</span>` : '';

      html += `
        <a href="${href}" class="${cls}" title="${lesson.subtitle}">
          <span class="s-icon">${icon}</span>
          <span class="s-title">${lesson.title}</span>
          ${scoreTag}
        </a>`;
    });
  });

  sidebar.innerHTML = html;

  // Overall progress bar
  const pct = overallPercent();
  setEl('sidebarOverallPct', `${pct}%`);
  const fill = document.getElementById('sidebarProgressFill');
  if (fill) fill.style.width = pct + '%';
}

/* ── Top navbar ─────────────────────────────────────── */
function updateNavbar(lesson) {
  setEl('navLevel',    lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1));
  setEl('navLessonNum', `Lesson ${lesson.num}`);
  setEl('navTitle',    lesson.title);

  const pct = levelPercent(lesson.level);
  setEl('navProgressPct', `${pct}%`);
  const fill = document.getElementById('navProgressFill');
  if (fill) fill.style.width = pct + '%';
}

/* ── Prev / Next nav ────────────────────────────────── */
function renderNav(lesson) {
  const prev = prevLesson(lesson.id);
  const next = nextLesson(lesson.id);

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn2 = document.getElementById('bottomNextBtn');

  if (prevBtn) {
    if (prev) {
      prevBtn.href = `lesson.html?id=${prev.id}`;
      prevBtn.textContent = `← ${prev.title}`;
    } else {
      prevBtn.href = 'courses.html';
      prevBtn.textContent = '← Back to courses';
    }
  }

  if (nextBtn2) {
    if (next) {
      nextBtn2.href = `lesson.html?id=${next.id}`;
      nextBtn2.textContent = `${next.title} →`;
    } else {
      nextBtn2.href = 'courses.html';
      nextBtn2.textContent = 'All done! Back to courses →';
    }
  }
}

/* ── Quiz completion ────────────────────────────────── */
function onQuizComplete(lesson, score) {
  markComplete(lesson.id, score);
  renderSidebar(lesson);
  updateNavbar(lesson);
  showCompletionBanner(lesson, score);
  showToast(score === 100 ? '🏆 Perfect score!' : `✓ Lesson complete — ${score}%`);
}

function showCompletionBanner(lesson, score) {
  const existing = document.getElementById('completionBanner');
  if (existing) existing.remove();

  const next = nextLesson(lesson.id);

  const banner = document.createElement('div');
  banner.id = 'completionBanner';
  banner.className = 'completion-banner';
  banner.innerHTML = `
    <div class="completion-inner">
      <div class="completion-icon">${score === 100 ? '🏆' : '✓'}</div>
      <div>
        <div class="completion-title">
          ${score === 100 ? 'Perfect score!' : `Lesson complete — ${score}%`}
        </div>
        <div class="completion-sub">
          ${score < 70 ? 'Review the lesson above and try the quiz again for a better score.' : 'Nice work. Keep going.'}
        </div>
      </div>
      ${next ? `<a href="lesson.html?id=${next.id}" class="btn btn-primary">Next: ${next.title} →</a>` : '<a href="courses.html" class="btn btn-primary">All done! 🎉</a>'}
    </div>
  `;

  const quizSection = document.querySelector('.quiz-section');
  if (quizSection) quizSection.appendChild(banner);
}

/* ── Utility ────────────────────────────────────────── */
function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/* ── Courses page ────────────────────────────────────── */

/** Called on DOMContentLoaded in courses.html */
function bootCourses() {
  restoreSession();
  injectAuthModal();
  updateNavbarForUser(currentUser());
  initTheme();
  ['beginner', 'intermediate', 'advanced'].forEach(level => {
    // Progress bar
    const fill = document.getElementById(`progress-fill-${level}`);
    if (fill) fill.style.width = levelPercent(level) + '%';

    // Done count label
    const done  = levelProgress(level);
    const total = CURRICULUM[level].length;
    const label = document.getElementById(`progress-label-${level}`);
    if (label) label.textContent = `${done} / ${total} done`;

    // Unlock state
    const unlocked = isLevelUnlocked(level);
    const lockMsg  = document.getElementById(`lock-msg-${level}`);
    if (lockMsg) lockMsg.style.display = unlocked ? 'none' : 'flex';

    // Lesson rows — update status icons and scores
    CURRICULUM[level].forEach(lesson => {
      const row       = document.getElementById(`row-${lesson.id}`);
      if (!row) return;

      const done      = isCompleted(lesson.id);
      const score     = getQuizScore(lesson.id);
      const iconEl    = row.querySelector('.lesson-status');
      const scoreEl   = row.querySelector('.lesson-score');

      if (!unlocked) {
        row.classList.add('locked');
        row.removeAttribute('href');
      } else if (done) {
        row.classList.add('done');
        if (iconEl) { iconEl.textContent = '✓'; iconEl.className = 'lesson-status status-done'; }
        if (scoreEl && score !== null) scoreEl.textContent = score + '%';
      }
    });
  });
}

/** Called on DOMContentLoaded in index.html */
function bootIndex() {
  restoreSession();
  injectAuthModal();
  updateNavbarForUser(currentUser());
  initTheme();
  const resumeBtn = document.getElementById('resumeBtn');
  if (!resumeBtn) return;

  const id = resumeLesson();
  const lesson = getLessonById(id);
  if (lesson) {
    resumeBtn.href = `lesson.html?id=${id}`;
    resumeBtn.textContent = totalCompleted() > 0
      ? `Resume: ${lesson.title} →`
      : 'Start learning free →';
  }

  // Update stat numbers
  setEl('statCompleted', totalCompleted());
  setEl('statStreak',    getStreak());
  setEl('statOverall',   overallPercent() + '%');
}

/* ── Tab key in textarea (used by editor.js too) ─────── */
function copyCode(btn, id) {
  const el = document.getElementById(id);
  if (!el) return;
  navigator.clipboard.writeText(el.innerText || el.textContent).then(() => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1800);
  });
}
