(() => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  function closeMenu() {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen && window.innerWidth <= 640);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 640) closeMenu(); });

  const revealItems = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => {
        const active = link.getAttribute('href') === `#${visible.target.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-20% 0px -55%', threshold: [0, 0.2, 0.5] });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const cards = [...document.querySelectorAll('.photo-card')];
  const filters = document.querySelectorAll('.filter');
  const visibleCount = document.getElementById('visibleCount');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let currentCard = cards[0];

  let activeGallery = null;
  const visibleCards = () => activeGallery || cards.filter(card => !card.hidden);

  document.querySelectorAll('.case-gallery').forEach(gallery => {
    const screens = [...gallery.querySelectorAll('.screen-card')];
    const row = gallery.querySelector('.screens-row');
    const counter = gallery.querySelector('[data-screen-current]');
    const updateCounter = () => {
      const left = row.getBoundingClientRect().left + 10;
      let closest = 0, distance = Infinity;
      screens.forEach((screen, index) => {
        const delta = Math.abs(screen.getBoundingClientRect().left - left);
        if (delta < distance) { distance = delta; closest = index; }
      });
      counter.textContent = String(closest + 1).padStart(2, '0');
    };
    const moveScreen = direction => {
      const index = Math.max(0, Math.min(screens.length - 1, Number(counter.textContent) - 1 + direction));
      row.scrollTo({ left: screens[index].offsetLeft - row.offsetLeft, behavior: reducedMotion ? 'auto' : 'smooth' });
    };
    gallery.querySelector('[data-screen-prev]').addEventListener('click', () => moveScreen(-1));
    gallery.querySelector('[data-screen-next]').addEventListener('click', () => moveScreen(1));
    row.addEventListener('scroll', updateCounter, { passive: true });
  });

  filters.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
      visibleCount.textContent = String(visibleCards().length).padStart(2, '0');
    });
  });

  function showPhoto(card) {
    if (!card) return;
    currentCard = card;
    const image = card.querySelector('img');
    const available = visibleCards();
    const index = available.indexOf(card);
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = card.dataset.caption;
    lightboxCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(available.length).padStart(2, '0')}`;
  }

  function movePhoto(direction) {
    const available = visibleCards();
    const index = available.indexOf(currentCard);
    showPhoto(available[(index + direction + available.length) % available.length]);
  }

  cards.forEach(card => card.addEventListener('click', () => {
    activeGallery = null;
    showPhoto(card);
    lightbox.classList.remove('lightbox-project');
    lightbox.showModal();
    document.body.classList.add('lightbox-open');
  }));

  document.querySelectorAll('.screen-card').forEach(card => card.addEventListener('click', () => {
    activeGallery = [...card.closest('.screens-row').querySelectorAll('.screen-card')];
    showPhoto(card);
    lightbox.classList.add('lightbox-project');
    lightbox.showModal();
    document.body.classList.add('lightbox-open');
  }));

  document.getElementById('lightboxPrev').addEventListener('click', () => movePhoto(-1));
  document.getElementById('lightboxNext').addEventListener('click', () => movePhoto(1));
  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => document.body.classList.remove('lightbox-open'));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); movePhoto(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); movePhoto(1); }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
