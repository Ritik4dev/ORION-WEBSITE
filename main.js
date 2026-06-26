/* ===================================================
   BMS — BRIDGE MONITORING SYSTEM
   main.js — Full interaction layer
   =================================================== */

'use strict';

/* -------- CURSOR -------- */
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, .process-card, .member-card, .faq-question, .tab-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '36px';
    cursor.style.height = '36px';
    cursor.style.background = 'rgba(255,69,0,0.15)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '18px';
    cursor.style.height = '18px';
    cursor.style.background = 'transparent';
  });
});

/* -------- SCROLL PROGRESS -------- */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / total * 100) + '%';
}, { passive: true });

/* -------- MOBILE MENU -------- */
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

/* -------- REVEAL ON SCROLL -------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* -------- NAV ACTIVE STATE -------- */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--primary)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* -------- TYPEWRITER -------- */
const words = ['Autonomous', 'AI-powered', 'Bridge-safe', 'Open source', 'Precision'];
let wIdx = 0, cIdx = 0, deleting = false;
const twEl = document.getElementById('typewriter');

function typeEffect() {
  const current = words[wIdx];
  if (deleting) {
    cIdx--;
  } else {
    cIdx++;
  }
  if (twEl) twEl.textContent = current.slice(0, cIdx);

  let delay = deleting ? 60 : 110;
  if (!deleting && cIdx === current.length) {
    delay = 1800;
    deleting = true;
  }
  if (deleting && cIdx === 0) {
    deleting = false;
    wIdx = (wIdx + 1) % words.length;
    delay = 300;
  }
  setTimeout(typeEffect, delay);
}
typeEffect();

/* -------- TERMINAL TYPEWRITER -------- */
const termLines = [
  '> bms-ai init --model yolov8m',
  'Loading model weights...',
  'Model ready. mAP@50: 0.74',
  '',
  '> bms-ai run --source camera0',
  'Frame #0047 | Processing...',
  '[DETECT] crack | conf: 0.81',
  '         width: 2.4mm | length: 7.1mm',
  '         severity: NORMAL',
  '',
  'Frame #0051 | Processing...',
  '[DETECT] crack | conf: 0.88',
  '         width: 3.1mm | length: 14.2mm',
  '         severity: DANGER ⚠',
  '',
  '> bms-alert --send --unit operator',
  'ALERT transmitted via ESP32',
  'Latency: 12ms | Range: 68m',
  '',
  '> _'
];

let tLineIdx = 0, tCharIdx = 0;
const termOut = document.getElementById('terminal-output');
const termCursor = document.getElementById('term-cursor');

function termType() {
  if (tLineIdx >= termLines.length) return;
  const line = termLines[tLineIdx];

  if (tCharIdx < line.length) {
    const text = termOut.textContent.replace('█', '');
    termOut.innerHTML = text + line[tCharIdx] + '<span id="term-cursor">█</span>';
    tCharIdx++;
    setTimeout(termType, line.startsWith('>') ? 45 : 25);
  } else {
    const text = termOut.textContent.replace('█', '');
    termOut.innerHTML = text + '\n' + '<span id="term-cursor">█</span>';
    tLineIdx++;
    tCharIdx = 0;
    const delay = line === '' ? 100 : 180;
    setTimeout(termType, delay);
  }
}

const termObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    termType();
    termObserver.disconnect();
  }
}, { threshold: 0.3 });

if (termOut) termObserver.observe(termOut);

/* -------- WAVEFORM BARS -------- */
const waveContainer = document.getElementById('waveform-bars');
if (waveContainer) {
  const barCount = 60;
  for (let i = 0; i < barCount; i++) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    const h = Math.random() * 50 + 10;
    bar.style.height = h + 'px';
    bar.style.animationDelay = (Math.random() * 1).toFixed(2) + 's';
    bar.style.animationDuration = (0.6 + Math.random() * 0.8).toFixed(2) + 's';
    waveContainer.appendChild(bar);
  }
}

/* -------- CLOCK -------- */
function updateClock() {
  const el = document.getElementById('db-time');
  if (!el) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  el.textContent = h + ':' + m + ':' + s;
}
setInterval(updateClock, 1000);
updateClock();

/* -------- TABS -------- */
function switchTab(idx) {
  document.querySelectorAll('.tab-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('.tab-panel').forEach((panel, i) => {
    panel.classList.toggle('active', i === idx);
  });
}

/* -------- FAQ ACCORDION -------- */
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  if (!isOpen) {
    item.classList.add('open');
  }
}

/* -------- CONTACT FORM -------- */
// URL of the Google Apps Script web‑app that writes to the Google Sheet.
// Replace the placeholder with the actual deployment URL before publishing.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyhwUj6jer7-SVFd1sDczhNoBEpjy59CxxUIpLcxH1QOef0YayGO465LCo8R6pGwKxChA/exec";

/**
 * Handles the contact form submission.
 * Collects form data, sends it to the Google Apps Script endpoint,
 * and provides user feedback via the toast notification.
 */
function submitForm(e) {
  e.preventDefault();

  // ---------------------------------------------------------------------
  // 1️⃣ Gather form values – the IDs are defined in `index.html`.
  // ---------------------------------------------------------------------
  const name = document.getElementById('f-name')?.value ?? '';
  const email = document.getElementById('f-email')?.value ?? '';
  const org = document.getElementById('f-org')?.value ?? '';
  const type = document.getElementById('f-type')?.value ?? '';
  const message = document.getElementById('f-msg')?.value ?? '';

  const payload = { name, email, org, type, message };

  // ---------------------------------------------------------------------
  // 2️⃣ Send data to Google Apps Script via `fetch`.
  // The script is expected to return a JSON object `{status: "success"}`
  // on successful write. CORS is handled by the Apps Script (`Access‑Control‑Allow‑Origin: *`).
  // ---------------------------------------------------------------------
  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain",
    },
    body: JSON.stringify(payload),
  })
    .then(() => {
      const toast = document.getElementById('toast');
      toast.textContent = "Message sent – we will reply shortly.";
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4500);
      e.target.reset();
    })
    .catch((error) => {
      const toast = document.getElementById('toast');
      toast.textContent = "Failed to send message – please try again later.";
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4500);
      console.error('Form submission error:', error);
    });
}

/* -------- ANIMATED COUNTER -------- */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const text = el.textContent;
    if (el.dataset.animated) return;
    el.dataset.animated = '1';
    // Simple opacity fade-in, the numbers are static for readability
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }, 200);
  });
}

const counterObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounters();
  }
}, { threshold: 0.3 });

const statRow = document.querySelector('.stat-row');
if (statRow) counterObserver.observe(statRow);

/* -------- TIMELINE FILL -------- */
const timelineAxis = document.getElementById('timeline-axis');
if (timelineAxis) {
  const axisObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      timelineAxis.style.transition = 'height 2s ease-out';
    }
  }, { threshold: 0.2 });
  axisObserver.observe(timelineAxis);
}

/* -------- HERO PARALLAX -------- */
const heroBox = document.getElementById('hero-mag-area');
window.addEventListener('scroll', () => {
  if (heroBox && window.scrollY < window.innerHeight) {
    heroBox.style.transform = `translateY(${window.scrollY * 0.12}px)`;
  }
}, { passive: true });

/* -------- PROGRESS BARS ANIMATE ON REVEAL -------- */
const pbObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.progress-bar-fill').forEach(bar => {
        const targetW = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = targetW; }, 200);
      });
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.telemetry-card').forEach(el => pbObserver.observe(el));

/* -------- CIRCLE ZOOM MAGNIFIER -------- */
const zoomArea = document.getElementById('zoomArea');
const lens = document.getElementById('lens');
const lensData = document.getElementById('lensData');
const zoomImage = document.getElementById('zoomImage');

if (zoomArea && lens && zoomImage) {
  zoomArea.addEventListener('mousemove', e => {
    const rect = zoomArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position the lens centered on cursor
    lens.style.left = `${x - 75}px`;
    lens.style.top = `${y - 75}px`;

    // Magnification math
    const w = rect.width;
    const h = rect.height;

    const px = (x / w) * 100;
    const py = (y / h) * 100;

    lens.style.backgroundImage = `url('${zoomImage.src}')`;
    lens.style.backgroundSize = `${w * 2.5}px ${h * 2.5}px`;
    lens.style.backgroundPosition = `-${(x * 2.5) - 75}px -${(y * 2.5) - 75}px`;

    // Dynamic context tags based on coordinate regions
    if (x / w > 0.65 && y / h < 0.35) {
      lensData.textContent = "ESC_MODULE_OK";
      lens.style.borderColor = "var(--secondary-container)"; // Blue border
    } else if (Math.abs(x - w / 2) < w * 0.15 && Math.abs(y - h / 2) < h * 0.15) {
      lensData.textContent = "ROTOR_HUB_ALIGNED";
      lens.style.borderColor = "var(--primary-container)"; // Orange border
    } else {
      lensData.textContent = `FRAME_COORD_X${Math.round(x)}:Y${Math.round(y)}`;
      lens.style.borderColor = "var(--on-surface)"; // Dark border
    }
  });
}

/* -------- STAGGERED SLIDE-IN OBSERVER -------- */
const slideObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      slideObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-in-up').forEach(el => {
  slideObserver.observe(el);
});

/* -------- TYPEWRITER FOR USE CASES -------- */
function typeWriter(el, text, speed = 30, callback) {
  el.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

const typewriterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.dataset.text || el.textContent;
      el.dataset.text = text;
      const speed = parseInt(el.dataset.speed) || 25;
      typeWriter(el, text, speed);
      typewriterObserver.unobserve(el);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.typewriter').forEach(el => typewriterObserver.observe(el));

/* -------- PROCESS IMAGE BUTTON -------- */
document.getElementById('btn-process')?.addEventListener('click', function () {
  const overlay = document.getElementById('process-overlay');
  const afterImg = document.getElementById('img-after');
  const badge = document.getElementById('inference-badge');
  const btn = this;

  btn.disabled = true;
  btn.textContent = 'PROCESSING...';
  btn.style.opacity = '0.5';

  overlay.style.display = 'block';

  setTimeout(() => {
    overlay.style.display = 'none';
    if (afterImg) afterImg.classList.add('visible');
    if (badge) badge.style.opacity = '1';
    btn.textContent = 'RE-PROCESS';
    btn.style.opacity = '1';
    btn.disabled = false;
  }, 1200);
});

/* -------- COUNTER ANIMATION FOR STATIC TEXT -------- */
function animateCounter(el, targetText, duration = 1200) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  setTimeout(() => {
    el.textContent = targetText;
    el.style.opacity = '1';
    el.style.transform = 'none';
  }, 200);
}

const counterTextObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      if (el.dataset.animated) return;
      el.dataset.animated = '1';
      const target = el.dataset.target || el.textContent;
      animateCounter(el, target);
      counterTextObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.counter-text').forEach(el => counterTextObserver.observe(el));

/* -------- SCROLL-DRIVEN CARD ANIMATIONS -------- */
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeOutQuad(t) { return t * (2 - t); }

let scrollCardsData = [];

function initScrollCards() {
  const workflowGrid = document.getElementById('workflow-grid');
  if (workflowGrid) {
    const cards = workflowGrid.querySelectorAll('.workflow-card');
    if (cards.length) {
      const rects = [];
      cards.forEach(c => { const r = c.getBoundingClientRect(); rects.push({ top: r.top, left: r.left }); });
      const first = rects[0];
      scrollCardsData = [];
      cards.forEach((card, i) => {
        card.style.transition = 'none';
        card.style.opacity = '1';
        scrollCardsData.push({
          el: card,
          dx: first.left - rects[i].left,
          dy: first.top - rects[i].top
        });
      });
    }
  }
}

function updateScrollAnimations() {
  const winH = window.innerHeight;

  // WORKFLOW CARDS
  const wfSection = document.getElementById('systems');
  if (wfSection && scrollCardsData.length) {
    const rect = wfSection.getBoundingClientRect();
    const totalTravel = rect.height + winH;
    const scrolled = winH - rect.top;
    let p = scrolled / totalTravel;
    p = Math.max(0, Math.min(1, p));
    const scatterStart = 0.25;
    const scatterEnd = 0.75;
    const range = scatterEnd - scatterStart;
    const staggerGap = 0.06;
    scrollCardsData.forEach((d, i) => {
      const t = (p - scatterStart) / range;
      const individual = Math.max(0, Math.min(1, (t - i * staggerGap) / (1 - i * staggerGap)));
      const e = easeOutCubic(individual);
      d.el.style.transform = `translate(${d.dx * (1 - e)}px, ${d.dy * (1 - e)}px)`;
      d.el.style.opacity = Math.min(1, e * 1.5);
    });
  }


}

// Init on load, drive on scroll
function bootScrollCards() {
  initScrollCards();
  updateScrollAnimations();
  window.addEventListener('scroll', updateScrollAnimations, { passive: true });
  window.addEventListener('resize', () => { initScrollCards(); updateScrollAnimations(); });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootScrollCards);
} else {
  bootScrollCards();
}

/* -------- DARK MODE TOGGLE -------- */
function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('theme-btn');
  const isDark = html.classList.toggle('dark');
  if (btn) btn.textContent = isDark ? 'light_mode' : 'dark_mode';
  localStorage.setItem('bms-theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
  const saved = localStorage.getItem('bms-theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    const btn = document.getElementById('theme-btn');
    if (btn) btn.textContent = 'light_mode';
  }
}
loadTheme();

/* -------- RESOURCE DOWNLOADS -------- */
function triggerDownload(resource) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = `INITIATING SECURE DOWNLOAD: ${resource.toUpperCase()} // PACKAGE_READY`;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      // Reset toast message back to default after transition hides it
      setTimeout(() => {
        toast.textContent = "MESSAGE RECEIVED // WE WILL RESPOND WITHIN 48 HOURS";
      }, 500);
    }, 4000);
  }
}
