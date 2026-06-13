/* ═══════════════════════════════════════
   NAVBAR – active link highlight on scroll
═══════════════════════════════════════ */
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks  = document.querySelectorAll('.nav-links a[data-section]');

function setActiveNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top <= 90) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.dataset.section === current);
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

/* ═══════════════════════════════════════
   MOBILE NAV TOGGLE
═══════════════════════════════════════ */
const toggle   = document.getElementById('navToggle');
const navMenu  = document.querySelector('.nav-links');
toggle.addEventListener('click', () => navMenu.classList.toggle('open'));

/* ═══════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // stagger siblings
      const siblings = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal') || c.classList.contains('reveal-dark'));
      const idx = siblings.indexOf(e.target);
      setTimeout(() => e.target.classList.add('visible'), idx * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-dark').forEach(el => revealObserver.observe(el));

/* ═══════════════════════════════════════
   SMOOTH SCROLL for nav links
═══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navMenu.classList.remove('open');
    }
  });
});

/* ═══════════════════════════════════════
   CUSTOM CURSOR (yellow dot)
═══════════════════════════════════════ */
const cursor = document.createElement('div');
cursor.id = 'custom-cursor';
cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
document.body.appendChild(cursor);

const dot  = cursor.querySelector('.cursor-dot');
const ring = cursor.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.transform  = `translate(${mouseX}px, ${mouseY}px)`;
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

// Grow ring on hoverable elements
document.querySelectorAll('a, button, .toc-card, .proj-card, .exp-card, .cert-card, .qa-card').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
});
