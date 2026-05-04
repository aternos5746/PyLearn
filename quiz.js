/**
 * quiz.js
 * ──────────────────────────────────────────────────────
 * Renders the quiz for a lesson and handles answer
 * selection, feedback, scoring, and completion.
 *
 * Quiz state per lesson:
 *   answered: { 0: true/false, 1: true/false, 2: true/false }
 *   score: 0-100 (percentage correct)
 */

let _quizLesson   = null;
let _answered     = {};   // { questionIndex: isCorrect }
let _onComplete   = null; // callback(score) when all answered

/**
 * Initialise the quiz section for a lesson.
 * @param {object} lesson      — lesson from CURRICULUM
 * @param {function} onComplete — called with score when all done
 */
function initQuiz(lesson, onComplete) {
  _quizLesson  = lesson;
  _answered    = {};
  _onComplete  = onComplete;

  const container = document.getElementById('quizContainer');
  if (!container) return;

  container.innerHTML = renderQuiz(lesson.quiz);
  updateQuizCounter();
  updateNextBtn();
}

/** Build the quiz HTML */
function renderQuiz(questions) {
  if (!questions || !questions.length) {
    return '<p class="quiz-empty">No quiz for this lesson.</p>';
  }

  return questions.map((q, qi) => `
    <div class="quiz-card" id="qcard-${qi}">
      <p class="quiz-question">
        <span class="q-num">${qi + 1}.</span>
        ${q.question}
      </p>
      <div class="quiz-options" id="qopts-${qi}">
        ${q.options.map((opt, oi) => `
          <div
            class="quiz-option"
            data-qi="${qi}"
            data-oi="${oi}"
            data-correct="${oi === q.correct}"
            onclick="handleAnswer(${qi}, ${oi})"
          >
            <div class="option-key">${'ABCD'[oi]}</div>
            <span>${opt}</span>
          </div>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="qfb-${qi}"></div>
    </div>
  `).join('');
}

/**
 * Called when the user clicks an answer option.
 * @param {number} qi  — question index (0-based)
 * @param {number} oi  — option index chosen
 */
function handleAnswer(qi, oi) {
  // Already answered — ignore
  if (_answered[qi] !== undefined) return;

  const q         = _quizLesson.quiz[qi];
  const isCorrect = oi === q.correct;

  _answered[qi] = isCorrect;

  // Lock all options for this question
  const allOpts = document.querySelectorAll(`#qopts-${qi} .quiz-option`);
  allOpts.forEach(el => {
    el.style.pointerEvents = 'none';

    const optIdx   = parseInt(el.dataset.oi);
    const correct  = el.dataset.correct === 'true';

    if (correct) {
      el.classList.add('correct');
    } else if (optIdx === oi && !isCorrect) {
      el.classList.add('wrong');
    }
  });

  // Show feedback
  const fb = document.getElementById(`qfb-${qi}`);
  if (fb) {
    const prefix  = isCorrect ? '✓ ' : '✗ ';
    fb.textContent = prefix + q.explanation;
    fb.className   = 'quiz-feedback show ' + (isCorrect ? 'correct' : 'wrong');
  }

  updateQuizCounter();

  // Check if all questions answered
  if (Object.keys(_answered).length === _quizLesson.quiz.length) {
    onAllAnswered();
  }
}

/** Called when every question has been answered */
function onAllAnswered() {
  const total   = _quizLesson.quiz.length;
  const correct = Object.values(_answered).filter(Boolean).length;
  const score   = Math.round((correct / total) * 100);

  updateNextBtn(true, score);

  if (typeof _onComplete === 'function') {
    _onComplete(score);
  }
}

/** Update the "X / N answered" counter */
function updateQuizCounter() {
  const el = document.getElementById('quizCount');
  if (!el || !_quizLesson) return;
  const total    = _quizLesson.quiz.length;
  const answered = Object.keys(_answered).length;
  el.textContent = `${answered} / ${total} answered`;
}

/** Enable/disable the "Complete & continue" button */
function updateNextBtn(enable = false, score = 0) {
  const btn = document.getElementById('nextBtn');
  if (!btn) return;

  if (enable) {
    btn.disabled = false;
    btn.textContent = score === 100
      ? 'Perfect! Continue →'
      : `Score ${score}% — continue →`;
  } else {
    btn.disabled = true;
    btn.textContent = 'Answer all questions to continue';
  }
}

/** Return the score of the last completed quiz (0-100) */
function getCurrentQuizScore() {
  if (!_quizLesson) return 0;
  const total   = _quizLesson.quiz.length;
  if (!total)    return 100;
  const correct = Object.values(_answered).filter(Boolean).length;
  return Math.round((correct / total) * 100);
}
