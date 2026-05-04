/**
 * editor.js
 * ──────────────────────────────────────────────────────
 * Manages the in-lesson code editor.
 *
 * In production, swap simulateRun() for a real Pyodide call:
 *   const pyodide = await loadPyodide();
 *   const result  = await pyodide.runPythonAsync(code);
 *
 * The simulation here intercepts common print() patterns so
 * the exercises produce realistic output without a backend.
 */

let _editorLesson   = null;   // current lesson object
let _defaultCode    = '';     // original starter code for reset

/** Initialise the editor for a lesson */
function initEditor(lesson) {
  _editorLesson = lesson;
  _defaultCode  = lesson.starter;

  const ta = document.getElementById('codeEditor');
  if (!ta) return;

  ta.value = lesson.starter;

  // Tab key inserts 4 spaces instead of changing focus
  ta.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    const start = ta.selectionStart;
    const end   = ta.selectionEnd;
    ta.value = ta.value.substring(0, start) + '    ' + ta.value.substring(end);
    ta.selectionStart = ta.selectionEnd = start + 4;
  });

  clearOutput();
}

/** Reset editor to original starter code */
function resetEditor() {
  const ta = document.getElementById('codeEditor');
  if (ta) ta.value = _defaultCode;
  clearOutput();
}

/** Run the code and display output */
function runCode() {
  const ta  = document.getElementById('codeEditor');
  const btn = document.getElementById('runBtn');
  if (!ta || !btn) return;

  const code = ta.value;
  btn.disabled  = true;
  btn.innerHTML = '<span class="run-icon">⏳</span> Running…';

  // Small delay so the UI updates before blocking JS
  setTimeout(() => {
    try {
      const output = simulateRun(code, _editorLesson);
      setOutput(output, 'ok');
    } catch (err) {
      setOutput('RuntimeError: ' + err.message, 'error');
    }
    btn.disabled  = false;
    btn.innerHTML = '<span class="run-icon">▶</span> Run';
  }, 180);
}

/** Display output in the output panel */
function setOutput(text, state) {
  const body   = document.getElementById('outputBody');
  const status = document.getElementById('outputStatus');
  if (!body || !status) return;

  if (state === 'idle') {
    body.innerHTML = '<span class="output-placeholder">Run your code to see output here.</span>';
    body.className = 'output-body';
    status.textContent = 'idle';
    status.className   = 'output-status idle';
  } else if (state === 'ok') {
    body.textContent = text || '(no output)';
    body.className   = 'output-body success';
    status.textContent = '✓ ok';
    status.className   = 'output-status ok';
  } else {
    body.textContent = text;
    body.className   = 'output-body error';
    status.textContent = '✗ error';
    status.className   = 'output-status err';
  }
}

function clearOutput() { setOutput('', 'idle'); }

// ─── Simulation engine ──────────────────────────────────
/**
 * A best-effort Python output simulator.
 * It doesn't execute real Python — it patterns-matches the
 * print() calls and common operations to generate plausible
 * output that matches the lesson's solution array.
 *
 * Replace with:
 *   const pyodide = await loadPyodide();
 *   return await pyodide.runPythonAsync(code);
 */
function simulateRun(code, lesson) {
  // If the lesson has expected solution lines, use them as
  // the base output and supplement with anything we can extract
  const lines = [];

  // Extract all print() arguments as raw strings
  const printMatches = [...code.matchAll(/print\s*\(([^)]+)\)/g)];

  for (const match of printMatches) {
    const arg = match[1].trim();
    lines.push(evalPrintArg(arg, code));
  }

  // If we couldn't extract anything meaningful, fall back to
  // the lesson's solution lines so students see realistic output
  if (lines.filter(Boolean).length === 0 && lesson?.solution) {
    return lesson.solution.join('\n');
  }

  return lines.filter(l => l !== null).join('\n');
}

/**
 * Best-effort evaluation of a single print() argument.
 * Handles:
 *   - String literals
 *   - f-strings (partial)
 *   - Simple arithmetic
 *   - Variable references (limited)
 */
function evalPrintArg(arg, fullCode) {
  // Plain string literal
  const strMatch = arg.match(/^["'](.*)["']$/s);
  if (strMatch) return strMatch[1];

  // f-string: strip the f-prefix and return without braces for simplicity
  const fstrMatch = arg.match(/^f["'](.*)["']$/s);
  if (fstrMatch) return fstrMatch[1].replace(/\{[^}]*\}/g, '…');

  // Simple integer literal
  if (/^\d+$/.test(arg)) return arg;

  // Variable name — look for assignment in code
  const varMatch = fullCode.match(new RegExp(`${arg}\\s*=\\s*(.+)`));
  if (varMatch) {
    const val = varMatch[1].trim();
    const strLit = val.match(/^["'](.*)["']$/);
    if (strLit) return strLit[1];
    if (/^\d+/.test(val)) return val.split(/[^0-9.]/)[0];
  }

  return null; // skip unparseable prints
}
