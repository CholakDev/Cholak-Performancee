/* Mobile interaction layer for CHOLAK PERFORMANCE.
   The original script.js navigation handler is removed on mobile-preview to avoid double toggling. */
(() => {
  const burger = document.querySelector('.burger-menu');
  const nav = document.querySelector('.navbar');
  const modal = document.getElementById('car-modal');
  const close = document.querySelector('.close-modal');
  if (!burger || !nav) return;

  burger.setAttribute('role', 'button');
  burger.setAttribute('tabindex', '0');
  burger.setAttribute('aria-label', 'Відкрити меню');
  burger.setAttribute('aria-controls', 'primary-navigation');
  burger.setAttribute('aria-expanded', 'false');
  nav.id = 'primary-navigation';

  const setMenu = (open) => {
    burger.classList.toggle('active', open);
    nav.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  };
  const toggleMenu = () => setMenu(!nav.classList.contains('active'));

  burger.addEventListener('click', toggleMenu);
  burger.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleMenu();
    }
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (event) => {
    if (nav.classList.contains('active') && !nav.contains(event.target) && !burger.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (nav.classList.contains('active')) { setMenu(false); burger.focus(); }
      if (modal?.classList.contains('open') && typeof window.closeModal === 'function') window.closeModal();
    }
  });

  // Cards already use the original inline openModal(index) handler; only add keyboard access.
  const enhanceCards = () => {
    document.querySelectorAll('#car-grid .car-card').forEach((card) => {
      if (card.dataset.mobileEnhanced) return;
      card.dataset.mobileEnhanced = 'true';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Відкрити деталі: ' + (card.querySelector('.car-model')?.textContent?.trim() || 'Автомобіль'));
      card.addEventListener('keydown', (event) => {
        if (event.target !== card) return;
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); card.click(); }
      });
    });
  };
  const grid = document.getElementById('car-grid');
  enhanceCards();
  if (grid && 'MutationObserver' in window) new MutationObserver(enhanceCards).observe(grid, { childList: true });

  if (close) {
    close.setAttribute('role', 'button');
    close.setAttribute('tabindex', '0');
    close.setAttribute('aria-label', 'Закрити вікно автомобіля');
    close.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && modal?.classList.contains('open')) {
        event.preventDefault();
        if (typeof window.closeModal === 'function') window.closeModal();
      }
    });
  }
  document.querySelector('.prev-btn')?.setAttribute('aria-label', 'Попереднє фото');
  document.querySelector('.next-btn')?.setAttribute('aria-label', 'Наступне фото');

  const gallery = document.querySelector('.modal-gallery');
  if (gallery) {
    let startX = 0, startY = 0;
    gallery.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }, { passive: true });
    gallery.addEventListener('touchend', (event) => {
      if (!modal?.classList.contains('open') || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      (dx < 0 ? document.querySelector('.next-btn') : document.querySelector('.prev-btn'))?.click();
    }, { passive: true });
  }
  if (modal) {
    modal.setAttribute('aria-hidden', 'true');
    new MutationObserver(() => {
      const open = modal.classList.contains('open');
      modal.setAttribute('aria-hidden', String(!open));
      if (open) close?.focus();
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  }
  document.querySelectorAll('.filter-btn').forEach((button) => button.setAttribute('type', 'button'));
})();
