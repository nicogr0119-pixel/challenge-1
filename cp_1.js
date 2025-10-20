const form = document.getElementById('feedback-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const commentsInput = document.getElementById('comments');

const nameCount = document.getElementById('name-count');
const emailCount = document.getElementById('email-count');
const commentsCount = document.getElementById('comments-count');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const commentsError = document.getElementById('comments-error');

const feedbackDisplay = document.getElementById('feedback-display');
const tooltip = document.getElementById('tooltip');

const liveRegion = document.getElementById('live-region');
const errorRegion = document.getElementById('error-region');

const app = document.getElementById('app');
const pageBackground = document.getElementById('page-background');

// ====== UTILS ======
function updateCount(el, counterEl) {
  const max = Number(el.getAttribute('maxlength')) || 0;
  const len = el.value.length;
  counterEl.textContent = `${len}/${max}`;
}

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  commentsError.textContent = '';
}

function announce(msg) {
  liveRegion.textContent = msg;
}

function announceError(msg) {
  errorRegion.textContent = msg;
}

function isValidEmail(email) {
  // Simple, class-safe email test (good enough for client-side UX)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function makeFeedbackCard({ name, email, comments }) {
  const card = document.createElement('article');
  card.className = 'feedback-card';
  const when = new Date().toLocaleString();

  card.innerHTML = `
    <h3>${escapeHtml(name)}</h3>
    <div class="meta">${escapeHtml(email)} • ${when}</div>
    <p>${escapeHtml(comments)}</p>
  `;
  return card;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
