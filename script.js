// ── Theme toggle ──────────────────────────────────────────
const html = document.documentElement;
const btn  = document.getElementById('themeToggle');

function getEffectiveTheme() {
  const stored = localStorage.getItem('theme');
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

// Init
applyTheme(getEffectiveTheme());

btn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// System change listener
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!localStorage.getItem('theme')) applyTheme(e.matches ? 'dark' : 'light');
});

// ── Hamburger ──────────────────────────────────────────────
const ham       = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.mob-link, .mobile-nav a').forEach(link => {
  link.addEventListener('click', () => {
    ham.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

// ── Navbar CTA show on scroll ──────────────────────────────
const navCta = document.getElementById('navCta');
window.addEventListener('scroll', () => {
  if (navCta) {
    navCta.style.display = window.scrollY > 300 ? 'inline-flex' : 'none';
  }
});

// ── Fade-up intersection observer ─────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Smooth scroll for anchor links ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});