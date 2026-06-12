// Noisette Pâtisserie — demo
// Responsabilidades: navbar scrolled, menú mobile, filtros de la colección,
// animaciones de entrada con Intersection Observer (respetando prefers-reduced-motion).

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navbar: estado scrolled (sin eventos de scroll) ---------- */
  const nav = document.querySelector('.nav');
  const sentinel = document.querySelector('.nav-sentinel');
  if (nav && sentinel && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(([entry]) => {
      nav.classList.toggle('nav--scrolled', !entry.isIntersecting);
    });
    navObserver.observe(sentinel);
  }

  /* ---------- Menú mobile ---------- */
  const toggle = document.querySelector('.nav__toggle');
  const drawer = document.querySelector('.nav__drawer');

  const closeDrawer = () => {
    if (!drawer || !toggle) return;
    drawer.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  };

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      drawer.hidden = isOpen;
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  /* ---------- Filtros de La Collection ---------- */
  const filterButtons = document.querySelectorAll('.filter');
  const pieces = document.querySelectorAll('.piece');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });
      const category = button.dataset.filter;
      pieces.forEach((piece) => {
        const hidden = category !== 'todos' && piece.dataset.category !== category;
        piece.classList.toggle('is-hidden', hidden);
      });
    });
  });

  /* ---------- Animaciones de entrada ---------- */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    // Solo con esta clase el CSS oculta los elementos: sin JS la página es visible.
    document.documentElement.classList.add('has-motion');

    // Stagger: 110ms entre hijos de cada grid marcado.
    document.querySelectorAll('[data-stagger]').forEach((group) => {
      Array.from(group.children).forEach((child, index) => {
        child.style.transitionDelay = `${index * 110}ms`;
      });
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    // threshold 0: los bloques más altos que el viewport nunca alcanzan un % visible mayor.
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach((element) => {
      revealObserver.observe(element);
    });
  }
});
