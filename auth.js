/**
 * auth.js
 * ─────────────────────────────────────────────────────
 * Lightweight auth using localStorage only — no server.
 *
 * Storage layout:
 *   pylearn_users  → { "alice@x.com": { name, email, passwordHash, createdAt } }
 *   pylearn_session → { email, name, loggedInAt }
 *
 * Progress is namespaced per user:
 *   pylearn_progress_alice@x.com → { completed, quizScores, … }
 *
 * Security note: passwords are hashed with a simple djb2 hash —
 * sufficient for a client-side demo but NOT for production.
 * In production replace with a real auth provider (Supabase, Auth0, etc.).
 */

const USERS_KEY   = 'pylearn_users';
const SESSION_KEY = 'pylearn_session';

/* ── Hash ────────────────────────────────────────────── */
/** djb2 hash — deterministic, non-reversible for this context */
function hashPassword(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i);
  }
  return (h >>> 0).toString(36); // unsigned 32-bit base-36 string
}

/* ── Storage helpers ─────────────────────────────────── */
function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}'); }
  catch { return {}; }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}

function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/* ── Progress namespacing ────────────────────────────── */
/**
 * Override the STORAGE_KEY used by progress.js so each
 * user gets their own progress namespace.
 * Called right after login / signup.
 */
function applyUserProgressNamespace(email) {
  // progress.js reads STORAGE_KEY at call time — we monkey-patch it
  window.ACTIVE_PROGRESS_KEY = `pylearn_progress_${email}`;
}

function clearUserProgressNamespace() {
  window.ACTIVE_PROGRESS_KEY = null;
}

/* ── Auth actions ────────────────────────────────────── */
/**
 * Sign up a new user.
 * @returns { ok: true } | { ok: false, error: string }
 */
function signUp(name, email, password) {
  name     = (name  || '').trim();
  email    = (email || '').trim().toLowerCase();
  password = (password || '');

  if (!name)               return { ok: false, error: 'Name is required.' };
  if (!isValidEmail(email)) return { ok: false, error: 'Enter a valid email.' };
  if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };

  const users = getUsers();
  if (users[email]) return { ok: false, error: 'An account with this email already exists.' };

  users[email] = {
    name,
    email,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  saveUsers(users);
  const session = { email, name, loggedInAt: new Date().toISOString() };
  saveSession(session);
  applyUserProgressNamespace(email);
  return { ok: true, session };
}

/**
 * Log in an existing user.
 * @returns { ok: true, session } | { ok: false, error: string }
 */
function logIn(email, password) {
  email    = (email    || '').trim().toLowerCase();
  password = (password || '');

  const users = getUsers();
  const user  = users[email];

  if (!user) return { ok: false, error: 'No account found with this email.' };
  if (user.passwordHash !== hashPassword(password)) {
    return { ok: false, error: 'Incorrect password.' };
  }

  const session = { email, name: user.name, loggedInAt: new Date().toISOString() };
  saveSession(session);
  applyUserProgressNamespace(email);
  return { ok: true, session };
}

/** Log out the current user */
function logOut() {
  localStorage.removeItem(SESSION_KEY);
  clearUserProgressNamespace();
  window.location.href = 'index.html';
}

/** Return current session or null */
function currentUser() {
  return getSession();
}

/** True if a user is logged in */
function isLoggedIn() {
  return !!getSession();
}

/* ── Restore session on page load ────────────────────── */
/** Call this once per page before any progress calls */
function restoreSession() {
  const s = getSession();
  if (s?.email) applyUserProgressNamespace(s.email);
}

/* ── Utility ─────────────────────────────────────────── */
function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

/* ── Modal HTML ──────────────────────────────────────── */
/**
 * Inject the auth modal into the page.
 * Call once on DOMContentLoaded.
 */
function injectAuthModal() {
  if (document.getElementById('authModal')) return;

  const modal = document.createElement('div');
  modal.id        = 'authModal';
  modal.className = 'auth-modal-backdrop';
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('role', 'dialog');
  modal.innerHTML = `
    <div class="auth-modal" id="authModalBox">
      <button class="auth-close" onclick="closeAuthModal()" aria-label="Close">✕</button>

      <!-- Tab bar -->
      <div class="auth-tabs">
        <button class="auth-tab active" id="tab-login"  onclick="switchAuthTab('login')">Sign in</button>
        <button class="auth-tab"        id="tab-signup" onclick="switchAuthTab('signup')">Create account</button>
      </div>

      <!-- Login form -->
      <div id="form-login" class="auth-form">
        <h2 class="auth-title">Welcome back</h2>
        <p class="auth-sub">Sign in to sync your progress across devices.</p>
        <div class="auth-field">
          <label for="loginEmail">Email</label>
          <input id="loginEmail" type="email" placeholder="you@example.com" autocomplete="email" />
        </div>
        <div class="auth-field">
          <label for="loginPassword">Password</label>
          <input id="loginPassword" type="password" placeholder="••••••••" autocomplete="current-password" />
        </div>
        <div class="auth-error" id="loginError"></div>
        <button class="btn btn-primary auth-submit" onclick="handleLogin()">Sign in →</button>
        <p class="auth-footer-text">No account? <button class="auth-link" onclick="switchAuthTab('signup')">Create one free</button></p>
      </div>

      <!-- Signup form -->
      <div id="form-signup" class="auth-form" style="display:none">
        <h2 class="auth-title">Start learning</h2>
        <p class="auth-sub">Create a free account to save your progress.</p>
        <div class="auth-field">
          <label for="signupName">Your name</label>
          <input id="signupName" type="text" placeholder="Alice" autocomplete="name" />
        </div>
        <div class="auth-field">
          <label for="signupEmail">Email</label>
          <input id="signupEmail" type="email" placeholder="you@example.com" autocomplete="email" />
        </div>
        <div class="auth-field">
          <label for="signupPassword">Password <span class="auth-hint">(min 6 characters)</span></label>
          <input id="signupPassword" type="password" placeholder="••••••••" autocomplete="new-password" />
        </div>
        <div class="auth-error" id="signupError"></div>
        <button class="btn btn-primary auth-submit" onclick="handleSignup()">Create account →</button>
        <p class="auth-footer-text">Already have one? <button class="auth-link" onclick="switchAuthTab('login')">Sign in</button></p>
      </div>
    </div>`;

  document.body.appendChild(modal);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeAuthModal();
  });

  // Enter key submits
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const active = document.getElementById('form-login').style.display !== 'none'
      ? 'login' : 'signup';
    active === 'login' ? handleLogin() : handleSignup();
  });
}

/* ── Modal control ───────────────────────────────────── */
function openAuthModal(tab = 'login') {
  switchAuthTab(tab);
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.add('open');
    // Focus first input
    setTimeout(() => {
      const input = modal.querySelector('input');
      if (input) input.focus();
    }, 80);
  }
}

function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) modal.classList.remove('open');
  clearAuthErrors();
}

function switchAuthTab(tab) {
  document.getElementById('tab-login').classList.toggle('active',  tab === 'login');
  document.getElementById('tab-signup').classList.toggle('active', tab === 'signup');
  document.getElementById('form-login').style.display  = tab === 'login'  ? 'block' : 'none';
  document.getElementById('form-signup').style.display = tab === 'signup' ? 'block' : 'none';
  clearAuthErrors();
}

function clearAuthErrors() {
  ['loginError','signupError'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

function showAuthError(formId, msg) {
  const el = document.getElementById(formId + 'Error');
  if (el) { el.textContent = msg; el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); }
}

/* ── Form handlers ───────────────────────────────────── */
function handleLogin() {
  const email    = document.getElementById('loginEmail')?.value;
  const password = document.getElementById('loginPassword')?.value;
  const result   = logIn(email, password);

  if (result.ok) {
    closeAuthModal();
    onAuthSuccess(result.session);
  } else {
    showAuthError('login', result.error);
  }
}

function handleSignup() {
  const name     = document.getElementById('signupName')?.value;
  const email    = document.getElementById('signupEmail')?.value;
  const password = document.getElementById('signupPassword')?.value;
  const result   = signUp(name, email, password);

  if (result.ok) {
    closeAuthModal();
    onAuthSuccess(result.session);
  } else {
    showAuthError('signup', result.error);
  }
}

/**
 * Called after successful login or signup.
 * Updates navbar and refreshes page state without a full reload.
 */
function onAuthSuccess(session) {
  updateNavbarForUser(session);

  // Re-run the relevant boot function to refresh progress displays
  if (typeof bootIndex   === 'function') bootIndex();
  if (typeof bootCourses === 'function') bootCourses();
  if (typeof bootLesson  === 'function') {
    // Re-render sidebar with user's saved progress
    const id     = getLessonIdFromURL?.();
    const lesson = getLessonById?.(id);
    if (lesson) renderSidebar(lesson);
  }

  showToast(`Welcome, ${session.name}!`);
}

/* ── Navbar user UI ──────────────────────────────────── */
/**
 * Renders the correct auth state in the navbar.
 * Works on all three pages — finds #navAuthArea.
 */
function updateNavbarForUser(session) {
  const area = document.getElementById('navAuthArea');
  if (!area) return;

  if (session) {
    const initial = session.name.charAt(0).toUpperCase();
    area.innerHTML = `
      <div class="user-menu" id="userMenu">
        <button class="user-avatar" onclick="toggleUserMenu()" title="${session.name}">
          ${initial}
        </button>
        <div class="user-dropdown" id="userDropdown">
          <div class="user-dropdown-name">${session.name}</div>
          <div class="user-dropdown-email">${session.email}</div>
          <div class="user-dropdown-divider"></div>
          <button class="user-dropdown-item" onclick="logOut()">Sign out</button>
        </div>
      </div>`;

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      const menu = document.getElementById('userMenu');
      if (menu && !menu.contains(e.target)) {
        document.getElementById('userDropdown')?.classList.remove('open');
      }
    });
  } else {
    area.innerHTML = `
      <button class="btn btn-ghost btn-sm" onclick="openAuthModal('login')">Sign in</button>
      <button class="btn btn-primary btn-sm" onclick="openAuthModal('signup')">Sign up</button>`;
  }
}

function toggleUserMenu() {
  document.getElementById('userDropdown')?.classList.toggle('open');
}

/* ── Toast ───────────────────────────────────────────── */
function showToast(msg, duration = 3000) {
  let toast = document.getElementById('pyToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'pyToast';
    toast.className = 'py-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── Dark mode ───────────────────────────────────────── */
const THEME_KEY = 'pylearn_theme';

function getTheme() {
  return localStorage.getItem(THEME_KEY) ||
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  // Update all toggle buttons
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    btn.textContent = theme === 'dark' ? '☀' : '☾';
  });
}

function toggleTheme() {
  const current = getTheme();
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

/** Call once on page load */
function initTheme() {
  applyTheme(getTheme());
}
