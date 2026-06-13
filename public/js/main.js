(function () {
  'use strict';

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobile-nav');
  const progress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav a, .mobile-nav a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');
  const heroImg = document.querySelector('.hero-bg-img');
  const heroContent = document.querySelector('.hero-content');
  const hero = document.querySelector('.hero');
  const heroGlow = document.getElementById('hero-glow');
  const heroAccent = document.querySelector('.hero-accent');
  const heroOrbs = document.querySelector('.hero-orbs');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Nav stagger on load */
  document.querySelectorAll('.nav a').forEach((a, i) => {
    a.style.setProperty('--i', i);
  });

  /* Scroll progress + header */
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress && max > 0) {
      progress.style.width = `${(y / max) * 100}%`;
    }

    header.classList.toggle('is-scrolled', y > 24);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hero parallax + mouse glow */
  if (!reducedMotion) {
    window.addEventListener('scroll', () => {
      if (!heroImg || !hero) return;
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const offset = rect.top * 0.18;
        heroImg.style.transform = `scale(1.04) translateY(${offset * 0.15}px)`;
      }
    }, { passive: true });

    if (hero) {
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;

        if (heroGlow) {
          heroGlow.style.left = `${x}px`;
          heroGlow.style.top = `${y}px`;
        }

        if (heroAccent) {
          heroAccent.style.transform = `translate(${px * 12}px, ${py * 8}px)`;
        }

        if (heroOrbs) {
          heroOrbs.style.transform = `translate(${px * -8}px, ${py * -6}px)`;
        }
      });

      hero.addEventListener('mouseenter', () => hero.classList.add('is-active'));
      hero.addEventListener('mouseleave', () => {
        hero.classList.remove('is-active');
        if (heroAccent) heroAccent.style.transform = '';
        if (heroOrbs) heroOrbs.style.transform = '';
      });
    }
  }

  /* Button ripple */
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (reducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  /* Mobile menu */
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mobileNav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
      mobileNav.querySelectorAll('a').forEach((a, i) => {
        a.style.setProperty('--i', i);
      });
    }
  });

  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* Active nav */
  function setActiveNav() {
    let current = '';
    const y = window.scrollY + header.offsetHeight + 80;
    sections.forEach((s) => {
      if (y >= s.offsetTop) current = s.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  /* Hero entrance */
  function revealHero() {
    document.querySelectorAll('.hero-content .anim-item').forEach((el) => {
      el.classList.add('is-visible');
    });
    if (heroContent) heroContent.classList.add('is-loaded');
  }

  if (document.readyState === 'complete') {
    requestAnimationFrame(revealHero);
  } else {
    window.addEventListener('load', () => requestAnimationFrame(revealHero));
  }

  const observerOpts = { threshold: 0.12, rootMargin: '0px 0px -50px 0px' };

  function setStaggerIndex(el, parentSelector) {
    const parent = el.closest(parentSelector);
    if (!parent) return;
    const siblings = [...parent.querySelectorAll('.fade-up, .anim-item, .card')];
    const idx = siblings.indexOf(el);
    if (idx >= 0) el.style.setProperty('--i', idx);
  }

  /* Scroll reveal with stagger */
  const revealEls = document.querySelectorAll('.fade-up, .anim-item:not(.hero-content .anim-item)');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      setStaggerIndex(el, '.services-grid, .process-row, .trust-grid, .about-points, .about-grid, .trust-points');

      el.classList.add('show', 'is-visible');
      io.unobserve(el);
    });
  }, observerOpts);

  revealEls.forEach((el) => {
    if (!el.closest('.hero-content')) io.observe(el);
  });

  /* Process section — dedicated staggered reveal */
  const processRow = document.getElementById('process-row');

  if (processRow) {
    const processIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        processRow.classList.add('is-visible');
        processIo.unobserve(processRow);
      });
    }, { threshold: 0.25, rootMargin: '0px 0px -80px 0px' });

    processIo.observe(processRow);
  }

  const sectionIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      sectionIo.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.section-anim, .cta-box, .footer').forEach((el) => {
    sectionIo.observe(el);
  });

  /* Stagger trust strip on load */
  setTimeout(() => {
    document.querySelectorAll('.trust-item.fade-up').forEach((el, i) => {
      el.style.setProperty('--i', i);
      el.classList.add('show');
    });
  }, 780);
})();
