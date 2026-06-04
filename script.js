/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 2000);
});

/* ── NAV ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60));

const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');
burger.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

/* ── TERMINAL TYPEWRITER ── */
const lines = [
  'whoami',
  '> tarunika_b',
  'cat skills.txt',
  '> MERN · AI · DSA · Python',
  'ls ./wins',
  '> 6 hackathons 130 leetcode',
];

let li = 0, ci = 0, output = '';
const cmdEl = document.getElementById('termCmd');
const bodyEl = document.getElementById('termBody');

function typeTerminal() {
  if (li >= lines.length) { li = 0; output = ''; bodyEl.innerHTML = '<p><span class="tc-prompt">~</span> <span class="tc-cmd" id="termCmd"></span><span class="tc-cursor">█</span></p>'; }
  const line = lines[li];
  if (ci < line.length) {
    output += line[ci++];
    const cmdElem = document.getElementById('termCmd');
    if (cmdElem) cmdElem.textContent = output;
    setTimeout(typeTerminal, 80);
  } else {
    setTimeout(() => {
      // append completed line
      const isCmd = !line.startsWith('>');
      bodyEl.innerHTML += `<p style="color:${isCmd ? 'rgba(255,255,255,0.85)' : '#28c840'};font-family:'JetBrains Mono',monospace;font-size:0.78rem;line-height:1.8">${line}</p>`;
      // reset current line
      bodyEl.innerHTML += '<p><span class="tc-prompt" style="color:#febc2e;margin-right:0.5rem">~</span> <span class="tc-cmd" id="termCmd"></span><span class="tc-cursor" style="color:#fff;animation:blink 0.8s step-end infinite">█</span></p>';
      output = ''; ci = 0; li++;
      // keep scroll at bottom
      bodyEl.scrollTop = bodyEl.scrollHeight;
      // cap lines
      const all = bodyEl.querySelectorAll('p');
      if (all.length > 8) all[0].remove();
      setTimeout(typeTerminal, 400);
    }, 900);
  }
}
setTimeout(typeTerminal, 2400);

/* ── SCROLL REVEAL ── */
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 100);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.wi-reveal').forEach(el => obs.observe(el));

/* ── ACTIVE NAV ── */
const secs = document.querySelectorAll('section[id], header[id]');
const navAs = document.querySelectorAll('.nav-menu a');
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
  navAs.forEach(a => { a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--orange)' : ''; });
});

/* ── CONTACT FORM ── */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('.cf-btn');
  btn.innerHTML = 'Sent ✓';
  btn.style.background = 'var(--green)';
  setTimeout(() => {
    btn.innerHTML = 'Send it <i class="fas fa-paper-plane"></i>';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

/* ── WORK ITEM HOVER LINE ANIMATION ── */
document.querySelectorAll('.work-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.borderBottomColor = 'var(--orange)';
  });
  item.addEventListener('mouseleave', () => {
    item.style.borderBottomColor = '';
  });
});

/* ── RESUME MODAL ── */
const resumeModal = document.getElementById('resumeModal');
const resumeFrame = document.getElementById('resumeFrame');
const rmFallback  = document.getElementById('rmFallback');

function openResume() {
  resumeModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  // show fallback if iframe fails to load PDF
  resumeFrame.onerror = () => {
    resumeFrame.style.display = 'none';
    rmFallback.style.display = 'flex';
  };
}
function closeResume() {
  resumeModal.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('resumeBtn').addEventListener('click', openResume);
document.getElementById('rmClose').addEventListener('click', closeResume);
document.getElementById('rmBackdrop').addEventListener('click', closeResume);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeResume(); });
