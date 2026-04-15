// Console typewriter
const lines = [
  './nova --route --agent theorex',
  'MARKET STATE: LONDON SESSION · ACTIVE',
  './allocator --mode regime-adaptive',
  'BUDGETS SOLVED · OSQP · OPTIMAL',
  './poly-scanner --market BTC-binary',
  'EDGE DETECTED · KELLY: 0.12 · SIZING',
];
let lineIdx = 0, charIdx = 0, deleting = false, pause = 0;
const el = document.getElementById('consoleText');

function type() {
  if (!el) return;
  if (pause > 0) { pause--; setTimeout(type, 60); return; }
  const line = lines[lineIdx];
  if (!deleting) {
    el.textContent = line.slice(0, ++charIdx);
    if (charIdx === line.length) { deleting = true; pause = 28; }
    setTimeout(type, 55);
  } else {
    el.textContent = line.slice(0, --charIdx);
    if (charIdx === 0) { deleting = false; lineIdx = (lineIdx + 1) % lines.length; pause = 6; }
    setTimeout(type, 28);
  }
}
type();

// Scroll fade-up
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .stack-group, .arch-node, .arch-chip, .stat').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Nav scroll state
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 40
    ? 'rgba(0,212,255,0.15)'
    : 'rgba(255,255,255,0.07)';
}, { passive: true });
