/* ==========================================================
   Suelos del Norte — main.js
   - Hero slider (autoplay + dots)
   - Header scroll state
   - Mobile nav toggle
   - Reveal on scroll
   - Contact form (mailto fallback)
   - Footer year
   ========================================================== */

(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 30);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Hero slider ---------- */
  const slider = document.getElementById('heroSlider');
  const dotsWrap = document.getElementById('heroDots');

  if (slider && dotsWrap) {
    const slides = Array.from(slider.querySelectorAll('.hero-slide'));
    let current = 0;
    let timer = null;
    const INTERVAL = 5500;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Mostrar imagen ${i + 1}`);
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => goTo(i, true));
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.querySelectorAll('button'));

    function goTo(index, manual) {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
      if (manual) restart();
    }

    function next() { goTo(current + 1); }

    function start() { timer = setInterval(next, INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function restart() { stop(); start(); }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    start();
  }

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.section-header, .service-card, .cliente-card, .nosotros-text, .nosotros-image, .gallery-item, .contacto-form, .contacto-info'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Contact form (mailto fallback) ---------- */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.classList.remove('is-error');
      feedback.textContent = '';

      const data = new FormData(form);
      const nombre = (data.get('nombre') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();

      if (!nombre || !email) {
        feedback.textContent = 'Por favor completá nombre y email.';
        feedback.classList.add('is-error');
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        feedback.textContent = 'Revisá el formato del email.';
        feedback.classList.add('is-error');
        return;
      }

      const subject = encodeURIComponent(`Consulta web — ${nombre}`);
      const bodyLines = [
        `Nombre: ${nombre}`,
        `Email: ${email}`,
        `Teléfono: ${data.get('telefono') || '-'}`,
        `Barrio / empresa: ${data.get('empresa') || '-'}`,
        `Servicio: ${data.get('servicio') || '-'}`,
        '',
        'Mensaje:',
        (data.get('mensaje') || '').toString(),
      ];
      const body = encodeURIComponent(bodyLines.join('\n'));

      window.location.href = `mailto:contacto@suelosdelnorte.com.ar?subject=${subject}&body=${body}`;

      feedback.textContent = '¡Gracias! Se va a abrir tu cliente de email para enviar la consulta.';
      form.reset();
    });
  }
})();
