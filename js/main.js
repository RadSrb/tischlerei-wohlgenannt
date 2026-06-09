'use strict';

/* ═══════════════════════════════════════════════════
   Navigation
   ═══════════════════════════════════════════════════ */
const navbar     = document.getElementById('navbar');
const navToggle  = document.getElementById('navToggle');
const navMobile  = document.getElementById('navMobile');

// Scroll: compact + blur
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// Hamburger toggle
navToggle?.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navMobile.setAttribute('aria-hidden', !open);
});

// Close mobile menu on link click
navMobile?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navMobile.setAttribute('aria-hidden', 'true');
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    navMobile?.classList.contains('open') &&
    !navMobile.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    navMobile.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});


/* ═══════════════════════════════════════════════════
   Smooth Scroll — offset for fixed nav
   ═══════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navH = navbar?.offsetHeight ?? 70;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ═══════════════════════════════════════════════════
   Scroll Reveal (Intersection Observer)
   ═══════════════════════════════════════════════════ */
function createRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );
  return observer;
}

// Shared observer instance — gallery.js can reference window._galleryRevealObserver
window._galleryRevealObserver = createRevealObserver();

// Observe all static .reveal elements
document.querySelectorAll('.reveal').forEach(el => {
  window._galleryRevealObserver.observe(el);
});


/* ═══════════════════════════════════════════════════
   Active Nav Section (highlight current section)
   ═══════════════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const matches = link.getAttribute('href') === `#${entry.target.id}`;
          link.setAttribute('aria-current', matches ? 'page' : 'false');
          link.classList.toggle('active', matches);
        });
      }
    });
  },
  {
    threshold: 0.35,
    rootMargin: `-${navbar?.offsetHeight ?? 70}px 0px 0px 0px`,
  }
);
sections.forEach(s => sectionObserver.observe(s));


/* ═══════════════════════════════════════════════════
   Contact Form
   ═══════════════════════════════════════════════════ */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formReset   = document.getElementById('formReset');

function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (!field || !error) return false;
  field.classList.add('invalid');
  field.setAttribute('aria-invalid', 'true');
  error.textContent = message;
  error.classList.add('show');
  return true;
}
function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (!field || !error) return;
  field.classList.remove('invalid');
  field.removeAttribute('aria-invalid');
  error.classList.remove('show');
}
function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

// Live validation on blur
document.getElementById('fname')?.addEventListener('blur', function () {
  if (this.value.trim().length < 2) showError('fname', 'fnameError', 'Bitte Vornamen eingeben.');
  else clearError('fname', 'fnameError');
});
document.getElementById('lname')?.addEventListener('blur', function () {
  if (this.value.trim().length < 2) showError('lname', 'lnameError', 'Bitte Nachnamen eingeben.');
  else clearError('lname', 'lnameError');
});
document.getElementById('email')?.addEventListener('blur', function () {
  if (!isValidEmail(this.value)) showError('email', 'emailError', 'Bitte gültige E-Mail-Adresse eingeben.');
  else clearError('email', 'emailError');
});
document.getElementById('nachricht')?.addEventListener('blur', function () {
  if (this.value.trim().length < 10) showError('nachricht', 'nachrichtError', 'Bitte eine etwas längere Nachricht eingeben.');
  else clearError('nachricht', 'nachrichtError');
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const fname    = document.getElementById('fname')?.value.trim() ?? '';
  const lname    = document.getElementById('lname')?.value.trim() ?? '';
  const email    = document.getElementById('email')?.value.trim() ?? '';
  const nachricht = document.getElementById('nachricht')?.value.trim() ?? '';
  const privacy  = document.getElementById('privacy')?.checked ?? false;

  let hasError = false;

  if (fname.length < 2) { showError('fname', 'fnameError', 'Bitte Vornamen eingeben.'); hasError = true; }
  else clearError('fname', 'fnameError');

  if (lname.length < 2) { showError('lname', 'lnameError', 'Bitte Nachnamen eingeben.'); hasError = true; }
  else clearError('lname', 'lnameError');

  if (!isValidEmail(email)) { showError('email', 'emailError', 'Bitte gültige E-Mail-Adresse eingeben.'); hasError = true; }
  else clearError('email', 'emailError');

  if (nachricht.length < 10) { showError('nachricht', 'nachrichtError', 'Bitte eine etwas längere Nachricht eingeben.'); hasError = true; }
  else clearError('nachricht', 'nachrichtError');

  if (!privacy) { showError('privacy', 'privacyError', 'Bitte Datenschutz bestätigen.'); hasError = true; }
  else clearError('privacy', 'privacyError');

  if (hasError) {
    // Focus first invalid field
    form.querySelector('.invalid')?.focus();
    return;
  }

  // Success
  form.hidden = true;
  formSuccess.hidden = false;
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

formReset?.addEventListener('click', () => {
  form.reset();
  form.hidden = false;
  formSuccess.hidden = true;
  form.querySelectorAll('.invalid').forEach(el => {
    el.classList.remove('invalid');
    el.removeAttribute('aria-invalid');
  });
  form.querySelectorAll('.form-error.show').forEach(el => el.classList.remove('show'));
});


/* ═══════════════════════════════════════════════════
   Impressum Toggle
   ═══════════════════════════════════════════════════ */
document.getElementById('impressumToggle')?.addEventListener('click', function () {
  const panel   = document.getElementById('impressumPanel');
  const isHidden = panel.hidden;
  panel.hidden  = !isHidden;
  this.setAttribute('aria-expanded', isHidden);

  if (isHidden) {
    requestAnimationFrame(() => {
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});
