/* DANAH | دانة — lightweight interactions */
(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const backToTop = document.getElementById('back-to-top');
  const toast = document.getElementById('toast');
  const instagram = 'https://www.instagram.com/danah.hijab/';

  // Official Instagram destination across all social calls to action.
  document.querySelectorAll('[data-social-platform="Instagram"]').forEach((link) => {
    link.href = instagram;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('data-url');
    const note = link.querySelector('small');
    if (note) note.textContent = '@danah.hijab';
  });

  // Do not invent destinations for social profiles that have not been supplied.
  document.querySelectorAll('[data-social-platform]:not([data-social-platform="Instagram"])').forEach((link) => {
    link.href = '#contact';
    link.setAttribute('aria-disabled', 'true');
    link.addEventListener('click', (event) => event.preventDefault());
    const note = link.querySelector('small');
    if (note) note.textContent = 'Coming soon';
  });

  const setMenu = (open) => {
    if (!toggle || !drawer) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-is-open', open);
  };

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', (event) => {
      if (toggle.getAttribute('aria-expanded') === 'true' &&
          !drawer.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
  }

  const updateScrollUI = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 480);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Reveal content as it enters the viewport; preserve visibility without IO support.
  const revealItems = document.querySelectorAll('.reveal, .reveal-image');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach((item) => {
      if (!item.classList.contains('is-visible')) observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Keep the desktop and mobile section indicators in sync.
  const sections = [...document.querySelectorAll('main section[id], footer[id]')];
  const navLinks = document.querySelectorAll('.nav-link, .mobile-drawer__link');
  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
        });
      });
    }, { rootMargin: '-28% 0px -62% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Friendly fallback for any future form or action that uses the toast.
  if (toast) {
    window.danahToast = (message) => {
      toast.textContent = message;
      toast.classList.add('is-visible');
      window.clearTimeout(window.danahToastTimer);
      window.danahToastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
    };
  }
})();
