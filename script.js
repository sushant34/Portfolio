(() => {
  'use strict';

  // ---------- Mobile menu toggle ----------
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMenu() {
    mobileMenu.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    const bars = menuToggle.querySelectorAll('.menu-bar');
    bars[0].classList.remove('rotate-45', 'translate-y-1.5');
    bars[1].classList.remove('opacity-0');
    bars[2].classList.remove('-rotate-45', '-translate-y-1.5');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        closeMenu();
      } else {
        mobileMenu.classList.remove('hidden');
        menuToggle.setAttribute('aria-expanded', 'true');
        const bars = menuToggle.querySelectorAll('.menu-bar');
        bars[0].classList.add('rotate-45', 'translate-y-1.5');
        bars[1].classList.add('opacity-0');
        bars[2].classList.add('-rotate-45', '-translate-y-1.5');
      }
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // ---------- Sticky navbar style on scroll ----------
  const navbar = document.getElementById('navbar');

  function onScroll() {
    if (window.scrollY > 24) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Active nav link highlighting ----------
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            link.classList.toggle('text-accent-cyan', active);
            link.classList.toggle('text-slate-300', !active);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // ---------- Scroll reveal animations ----------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    el.classList.add('reveal-hidden');
    revealObserver.observe(el);
  });

  // ---------- Skill chips interactive pulse ----------
  document.querySelectorAll('.skill-chip').forEach((chip) => {
    chip.addEventListener('mouseenter', () => {
      chip.style.transform = 'scale(1.06)';
    });
    chip.addEventListener('mouseleave', () => {
      chip.style.transform = 'scale(1)';
    });
  });

  // ---------- Contact form (demo handler) ----------
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Simulate async send
      setTimeout(() => {
        status.classList.remove('hidden');
        status.classList.add('text-accent-emerald', 'bg-accent-emerald/10', 'border', 'border-accent-emerald/30');
        status.textContent = '✓ Message ready to send! Connect directly via email: asushant34@gmail.com';

        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';

        setTimeout(() => {
          status.classList.add('hidden');
          status.classList.remove('text-accent-emerald', 'bg-accent-emerald/10', 'border', 'border-accent-emerald/30');
        }, 6000);
      }, 900);
    });
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();