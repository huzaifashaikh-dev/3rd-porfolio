 // =========================================================
// CONFIG — edit these lines to personalize the hero terminal
// =========================================================
const heroScript = [
  { type: 'prompt', text: 'whoami' },
  { type: 'output', text: 'Huzaifa Shaikh — Software Engineering Student' },
  { type: 'prompt', text: 'cat about.txt' },
  { type: 'output', text: 'Based in Hyderabad, Pakistan. Learning to build for the web,\none section at a time — frontend today, backend next.' },
  { type: 'prompt', text: 'ls interests/' },
  { type: 'output', text: 'frontend/  backend/  ui-design/  side-projects/' },
];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// =========================================================
// TYPEWRITER HERO
// =========================================================
function runTypewriter() {
  const target = document.getElementById('typeTarget');
  const actions = document.getElementById('heroActions');
  if (!target) return;

  // Reduced motion: render instantly, skip the animation entirely
  if (prefersReducedMotion) {
    heroScript.forEach(line => target.appendChild(buildLine(line, line.text)));
    appendFinalPrompt(target);
    actions.hidden = false;
    return;
  }

  let lineIndex = 0;

  function typeNextLine() {
    if (lineIndex >= heroScript.length) {
      appendFinalPrompt(target);
      actions.hidden = false;
      return;
    }

    const line = heroScript[lineIndex];
    const el = buildLine(line, '');
    target.appendChild(el);

    const textEl = line.type === 'prompt' ? el.querySelector('.cmd') : el;
    typeText(textEl, line.text, () => {
      lineIndex++;
      setTimeout(typeNextLine, line.type === 'output' ? 250 : 120);
    });
  }

  typeNextLine();
}

function buildLine(line, initialText) {
  const el = document.createElement('p');
  if (line.type === 'prompt') {
    el.className = 'hero-line hero-line--prompt';
    el.innerHTML = '<span class="dim">guest@huzaifa:~$</span> <span class="cmd"></span>';
    el.querySelector('.cmd').textContent = initialText;
  } else {
    el.className = 'hero-line hero-line--output';
    el.textContent = initialText;
  }
  return el;
}

function typeText(el, fullText, onDone) {
  let i = 0;
  const speed = 28;
  (function step() {
    if (i <= fullText.length) {
      el.textContent = fullText.slice(0, i);
      i++;
      setTimeout(step, speed);
    } else {
      onDone();
    }
  })();
}

function appendFinalPrompt(target) {
  const el = document.createElement('p');
  el.className = 'hero-line hero-line--prompt';
  el.innerHTML = '<span class="dim">guest@huzaifa:~$</span><span class="cursor-inline"></span>';
  target.appendChild(el);
}

// =========================================================
// SCROLL REVEAL
// =========================================================
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
}

// =========================================================
// COPY EMAIL BUTTON
// =========================================================
function initCopyButton() {
  const btn = document.getElementById('copyBtn');
  const emailText = document.getElementById('emailText');
  if (!btn || !emailText) return;

  btn.addEventListener('click', async () => {
    const email = emailText.textContent.trim();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback for non-secure contexts / older browsers
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      showCopied(btn);
    } catch (err) {
      btn.querySelector('.copy-btn__label').textContent = 'select & copy manually';
    }
  });
}

function showCopied(btn) {
  const label = btn.querySelector('.copy-btn__label');
  const original = 'copy';
  label.textContent = 'copied ✓';
  btn.classList.add('is-copied');
  setTimeout(() => {
    label.textContent = original;
    btn.classList.remove('is-copied');
  }, 2000);
}

// =========================================================
// MOBILE NAV TOGGLE
// =========================================================
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// =========================================================
// FOOTER YEAR
// =========================================================
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

// =========================================================
// INIT
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  runTypewriter();
  initScrollReveal();
  initCopyButton();
  initNavToggle();
  setFooterYear();
});