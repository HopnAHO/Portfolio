// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Close mobile menu after clicking a link
document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Animate skill bars when they scroll into view
const fills = document.querySelectorAll('.skill');
const setLevel = el => {
  el.querySelector('.skill-fill').style.width = el.dataset.level + '%';
};
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { setLevel(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  fills.forEach(el => io.observe(el));
} else {
  fills.forEach(setLevel);
}

// Contact form validation (front-end demo; connect to a backend or Laravel route to send for real)
// const form = document.getElementById('contactForm');
// const status = document.getElementById('formStatus');
// form.addEventListener('submit', e => {
//   e.preventDefault();
//   if (!form.checkValidity()) {
//     form.classList.add('was-validated');
//     status.textContent = '';
//     return;
//   }
//   status.textContent = 'Thanks! Your message is ready to send.';
//   form.reset();
//   form.classList.remove('was-validated');
// });
