// ── CUSTOM CURSOR ──
(function(){
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if(!dot || !ring) return;

  let mx=0, my=0, rx=0, ry=0;

  document.addEventListener('mousemove', e=>{
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  (function animRing(){
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  // Hover state for clickable elements
  const hoverTargets = document.querySelectorAll('a, button, .toc-card, .proj-card, .cert-card, .exp-card, .skill-card, .footer-nav-card');
  hoverTargets.forEach(el=>{
    el.addEventListener('mouseenter', ()=> ring.classList.add('hovered'));
    el.addEventListener('mouseleave', ()=> ring.classList.remove('hovered'));
  });
})();

// ── SMOOTH SCROLL for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// ── SCROLL-TRIGGERED ANIMATIONS ──
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
},{threshold:0.08});

document.querySelectorAll(
  '.toc-card,.proj-card,.cert-card,.footer-nav-card,.exp-card,.skill-card'
).forEach(el=>{
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  obs.observe(el);
});

// ── ACTIVE NAV HIGHLIGHT on scroll ──
(function(){
  const sections = document.querySelectorAll('section[id], div[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');
  const onScroll = ()=>{
    let current = '';
    sections.forEach(s=>{
      if(window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l=>{
      l.classList.toggle('active', l.getAttribute('href') === '#'+current);
    });
  };
  window.addEventListener('scroll', onScroll, {passive:true});
})();
