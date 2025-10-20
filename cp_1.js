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

updateCount(nameInput, nameCount);
updateCount(emailInput, emailCount);
updateCount(commentsInput, commentsCount);

form.addEventListener('input', (e) => {
  const t = e.target;
  if (t === nameInput) updateCount(nameInput, nameCount);
  if (t === emailInput) updateCount(emailInput, emailCount);
  if (t === commentsInput) updateCount(commentsInput, commentsCount);
});
form.addEventListener('keydown', (e) => {
});
form.addEventListener('mouseover', (e) => {
  const t = e.target;
  if (t.matches('[data-tip]')) {
    tooltip.textContent = t.dataset.tip;
    tooltip.hidden = false;
    
    tooltip.style.left = `${e.pageX + 12}px`;
    tooltip.style.top = `${e.pageY + 12}px`;
  }
});

form.addEventListener('mousemove', (e) => {
  if (!tooltip.hidden) {
    tooltip.style.left = `${e.pageX + 12}px`;
    tooltip.style.top = `${e.pageY + 12}px`;
  }
});

form.addEventListener('mouseout', (e) => {
  const t = e.target;
  if (t.matches('[data-tip]')) {
    tooltip.hidden = true;
    tooltip.textContent = '';
  }
});
form.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent page reload so we can validate and append
  clearErrors();

  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const commentsVal = commentsInput.value.trim();

  let ok = true;

  if (!nameVal) {
    nameError.textContent = 'Name is required.';
    ok = false;
  }

  if (!emailVal) {
    emailError.textContent = 'Email is required.';
    ok = false;
  } else if (!isValidEmail(emailVal)) {
    emailError.textContent = 'Please enter a valid email.';
    ok = false;
  }

  if (!commentsVal) {
    commentsError.textContent = 'Comments are required.';
    ok = false;
  }

  if (!ok) {
    announceError('Please fix the errors and try again.');
    return;
  }
  const card = makeFeedbackCard({ name: nameVal, email: emailVal, comments: commentsVal });
  feedbackDisplay.prepend(card);
  announce('Feedback submitted.');
    form.reset();
  updateCount(nameInput, nameCount);
  updateCount(emailInput, emailCount);
  updateCount(commentsInput, commentsCount);
});

