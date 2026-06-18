/* Faithful Flavas — Theme JS */

// Header scroll state
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Mobile nav toggle
(function () {
  const openBtn = document.querySelector('.mobile-menu-btn');
  const closeBtn = document.querySelector('.mobile-nav__close');
  const overlay = document.querySelector('.mobile-nav__overlay');
  const nav = document.querySelector('.mobile-nav');
  if (!openBtn || !nav) return;

  const open = () => {
    nav.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn && closeBtn.focus();
  };
  const close = () => {
    nav.classList.remove('open');
    document.body.style.overflow = '';
    openBtn.focus();
  };

  openBtn.addEventListener('click', open);
  closeBtn && closeBtn.addEventListener('click', close);
  overlay && overlay.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) close();
  });
})();

// Cart count from Shopify
(function () {
  const badge = document.querySelector('.cart-count__badge');
  if (!badge) return;
  fetch('/cart.js')
    .then(r => r.json())
    .then(data => {
      const count = data.item_count;
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    })
    .catch(() => {});
})();

// Announcement bar close
(function () {
  const bar = document.querySelector('.announcement-bar');
  const closeBtn = bar && bar.querySelector('.announcement-bar__close');
  if (!closeBtn) return;
  closeBtn.addEventListener('click', () => {
    bar.style.display = 'none';
    try { sessionStorage.setItem('ff-announcement-closed', '1'); } catch (e) {}
  });
  try {
    if (sessionStorage.getItem('ff-announcement-closed')) bar.style.display = 'none';
  } catch (e) {}
})();

// Lazy intersection observer for fade-in animations
(function () {
  const els = document.querySelectorAll('[data-animate]');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
})();
