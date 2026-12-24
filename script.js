const toggle = document.getElementById('themeToggle');
const body = document.body;

// Respect system preference on first load
if (window.matchMedia('(prefers-color-scheme: light)').matches) {
  body.classList.add('light');
  toggle.textContent = '☀️';
}

toggle.addEventListener('click', () => {
  body.classList.toggle('light');
  toggle.textContent = body.classList.contains('light') ? '☀️' : '🌙';
});

// Subtle entrance animation for cards
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card, .hero-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});