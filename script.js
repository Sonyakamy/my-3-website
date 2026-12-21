// ===== Мобильное меню =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Закрытие меню при клике по ссылке
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// ===== Фильтр команды =====
const filters = document.querySelectorAll('.filter');
const lawyers = document.querySelectorAll('.lawyer');

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    lawyers.forEach(lawyer => {
      const role = lawyer.dataset.role;
      if (filter === 'all' || role === filter) {
        lawyer.style.display = '';
      } else {
        lawyer.style.display = 'none';
      }
    });
  });
});

// ===== Форма обратной связи (демо) =====
const form = document.getElementById('contactForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button');
  const original = btn.textContent;

  btn.textContent = 'Отправлено ✓';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
    form.reset();
  }, 2500);
});

// ===== Плавное появление секций при скролле =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section, .hero__inner').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  observer.observe(el);
});