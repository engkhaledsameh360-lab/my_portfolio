// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.navigation');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('show');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Scroll progress bar
const progressBar = document.getElementById('progressBar');
const onScroll = () => {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  if (progressBar) progressBar.style.width = scrolled + '%';
};
document.addEventListener('scroll', onScroll);

// Scroll reveal
const revealEls = document.querySelectorAll('[data-reveal]');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.18 });
revealEls.forEach((el) => io.observe(el));

// Stats counter
const counters = document.querySelectorAll('.num[data-count]');
const animateCount = (el) => {
  const target = parseInt(el.dataset.count, 10);
  let cur = 0;
  const step = Math.ceil(target / 60);
  const tick = () => {
    cur += step;
    if (cur >= target) { cur = target; }
    el.textContent = cur.toString();
    if (cur < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const statsIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.num[data-count]').forEach(animateCount);
      statsIO.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
const heroCard = document.querySelector('.hero-card');
if (heroCard) statsIO.observe(heroCard);

// Tilt effect (simple)
if (heroCard) {
  heroCard.addEventListener('mousemove', (e) => {
    const rect = heroCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = -((y / rect.height) - 0.5) * 10;
    heroCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  heroCard.addEventListener('mouseleave', () => {
    heroCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

// Back to top
const toTop = document.getElementById('toTop');
if (toTop) {
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Dynamic year
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
