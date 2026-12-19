/**
 * Nexora — Main Script (rebuilt)
 * Navbar, menu, scroll UI, typing, filters, forms, reveals
 */

(function () {
  'use strict';

  var loader = document.getElementById('loader');
  var header = document.getElementById('header');
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  var scrollProgress = document.getElementById('scrollProgress');
  var backToTop = document.getElementById('backToTop');
  var contactForm = document.getElementById('contactForm');
  var newsletterForm = document.getElementById('newsletterForm');
  var footerNewsletter = document.getElementById('footerNewsletter');
  var copyrightYear = document.getElementById('copyrightYear');
  var loaderHidden = false;

  /* ---------- Loader (never stuck on external assets) ---------- */
  function hideLoader() {
    if (loaderHidden || !loader) {
      document.body.classList.add('loaded');
      return;
    }
    loaderHidden = true;
    loader.classList.add('hidden');
    document.body.classList.add('loaded');
    window.setTimeout(function () {
      if (loader) loader.style.display = 'none';
    }, 550);
  }

  // Hide quickly after DOM is ready; hard timeout as safety net
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      window.setTimeout(hideLoader, 600);
    });
  } else {
    window.setTimeout(hideLoader, 600);
  }
  window.addEventListener('load', function () {
    window.setTimeout(hideLoader, 200);
  });
  window.setTimeout(hideLoader, 2500);

  if (copyrightYear) {
    copyrightYear.textContent = String(new Date().getFullYear());
  }

  /* ---------- Mobile menu ---------- */
  var navOverlay = document.createElement('div');
  navOverlay.className = 'nav-overlay';
  navOverlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(navOverlay);

  function openMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.add('active');
    navToggle.classList.add('active');
    navOverlay.classList.add('active');
    navOverlay.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close mobile menu');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    navOverlay.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open mobile menu');
    document.body.classList.remove('menu-open');
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (!navMenu) return;
      if (navMenu.classList.contains('active')) closeMenu();
      else openMenu();
    });
  }

  navOverlay.addEventListener('click', closeMenu);

  if (navMenu) {
    navMenu.querySelectorAll('.navbar__link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Active nav ---------- */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.navbar__link');

  function updateActiveNav() {
    var scrollPos = window.scrollY + 120;
    var currentId = '';

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === '#' + currentId);
    });
  }

  /* ---------- Scroll UI ---------- */
  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      var pastHero = scrollY > 60;
      header.classList.toggle('scrolled', pastHero);
      header.classList.toggle('header--transparent', !pastHero);
    }

    if (scrollProgress && docHeight > 0) {
      var percent = Math.min((scrollY / docHeight) * 100, 100);
      scrollProgress.style.width = percent + '%';
      scrollProgress.setAttribute('aria-valuenow', String(Math.round(percent)));
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 400);
    }

    updateActiveNav();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Smooth anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      var target = null;
      try {
        target = document.querySelector(targetId);
      } catch (err) {
        return;
      }
      if (!target) return;

      e.preventDefault();
      var offset = header ? header.offsetHeight : 80;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-zoom'
  );

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* ---------- Typing effect ---------- */
  function initTyping() {
    var el = document.querySelector('.typing-text');
    if (!el) return;

    var wordsAttr = el.getAttribute('data-words');
    if (!wordsAttr) return;

    var words = wordsAttr.split(',').map(function (w) {
      return w.trim();
    }).filter(Boolean);

    if (!words.length) return;

    var wordIndex = 0;
    var charIndex = 0;
    var isDeleting = false;

    function type() {
      var currentWord = words[wordIndex];
      var typingSpeed = 80;

      if (isDeleting) {
        charIndex -= 1;
        el.textContent = currentWord.substring(0, charIndex);
        typingSpeed = 40;
      } else {
        charIndex += 1;
        el.textContent = currentWord.substring(0, charIndex);
        typingSpeed = 80;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 400;
      }

      window.setTimeout(type, typingSpeed);
    }

    type();
  }

  initTyping();

  /* ---------- Button ripple ---------- */
  document.querySelectorAll('.btn--ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      var rect = btn.getBoundingClientRect();
      ripple.style.left = e.clientX - rect.left + 'px';
      ripple.style.top = e.clientY - rect.top + 'px';
      btn.appendChild(ripple);
      window.setTimeout(function () {
        ripple.remove();
      }, 600);
    });
  });

  /* ---------- Solution filters ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var solutionCards = document.querySelectorAll('.solution-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      solutionCards.forEach(function (card) {
        var category = card.getAttribute('data-category');
        var show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- Form helpers ---------- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function isValidPhone(phone) {
    if (!phone) return true;
    return /^[\d\s\-+()]{7,20}$/.test(phone);
  }

  function showError(inputEl, errorEl, message) {
    if (inputEl) inputEl.classList.add('error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(inputEl, errorEl) {
    if (inputEl) inputEl.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
  }

  /* ---------- Contact form ---------- */
  if (contactForm) {
    var nameInput = document.getElementById('contactName');
    var emailInput = document.getElementById('contactEmail');
    var phoneInput = document.getElementById('contactPhone');
    var subjectInput = document.getElementById('contactSubject');
    var messageInput = document.getElementById('contactMessage');
    var formSuccess = document.getElementById('formSuccess');

    var fields = [
      {
        input: nameInput,
        error: document.getElementById('nameError'),
        validate: function (v) {
          if (!v.trim()) return 'Please enter your name.';
          if (v.trim().length < 2) return 'Name must be at least 2 characters.';
          return '';
        }
      },
      {
        input: emailInput,
        error: document.getElementById('emailError'),
        validate: function (v) {
          if (!v.trim()) return 'Please enter your email.';
          if (!isValidEmail(v.trim())) return 'Please enter a valid email address.';
          return '';
        }
      },
      {
        input: phoneInput,
        error: document.getElementById('phoneError'),
        validate: function (v) {
          if (v.trim() && !isValidPhone(v.trim())) return 'Please enter a valid phone number.';
          return '';
        }
      },
      {
        input: subjectInput,
        error: document.getElementById('subjectError'),
        validate: function (v) {
          if (!v.trim()) return 'Please enter a subject.';
          return '';
        }
      },
      {
        input: messageInput,
        error: document.getElementById('messageError'),
        validate: function (v) {
          if (!v.trim()) return 'Please enter your message.';
          if (v.trim().length < 10) return 'Message must be at least 10 characters.';
          return '';
        }
      }
    ];

    fields.forEach(function (field) {
      if (!field.input) return;
      field.input.addEventListener('blur', function () {
        var msg = field.validate(field.input.value);
        if (msg) showError(field.input, field.error, msg);
        else clearError(field.input, field.error);
      });
      field.input.addEventListener('input', function () {
        clearError(field.input, field.error);
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;

      fields.forEach(function (field) {
        if (!field.input) return;
        var msg = field.validate(field.input.value);
        if (msg) {
          showError(field.input, field.error, msg);
          isValid = false;
        } else {
          clearError(field.input, field.error);
        }
      });

      if (!isValid) {
        var firstError = contactForm.querySelector('.error');
        if (firstError) firstError.focus();
        return;
      }

      if (formSuccess) formSuccess.hidden = false;
      contactForm.reset();
      window.setTimeout(function () {
        if (formSuccess) formSuccess.hidden = true;
      }, 5000);
    });
  }

  /* ---------- Newsletter forms ---------- */
  function handleNewsletterSubmit(form, emailInputId, errorId, successId) {
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = document.getElementById(emailInputId);
      var errorEl = document.getElementById(errorId);
      var successEl = successId ? document.getElementById(successId) : null;
      if (!emailInput) return;

      var value = emailInput.value.trim();

      if (!value) {
        showError(emailInput, errorEl, 'Please enter your email.');
        return;
      }
      if (!isValidEmail(value)) {
        showError(emailInput, errorEl, 'Please enter a valid email address.');
        return;
      }

      clearError(emailInput, errorEl);
      form.reset();

      if (successEl) {
        successEl.hidden = false;
        window.setTimeout(function () {
          successEl.hidden = true;
        }, 4000);
      } else if (errorEl) {
        errorEl.style.color = '#6EE7B7';
        errorEl.textContent = "You're subscribed! Thank you.";
        window.setTimeout(function () {
          errorEl.textContent = '';
          errorEl.style.color = '';
        }, 4000);
      }
    });
  }

  handleNewsletterSubmit(newsletterForm, 'newsletterEmail', 'newsletterError', 'newsletterSuccess');
  handleNewsletterSubmit(footerNewsletter, 'footerEmail', 'footerNewsletterError', null);

  /* ---------- Image fallbacks ---------- */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      if (img.classList.contains('hero__photo')) {
        img.style.display = 'none';
        return;
      }
      img.src =
        'data:image/svg+xml,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
            '<rect fill="#E2E8F0" width="800" height="600"/>' +
            '<text x="400" y="310" text-anchor="middle" fill="#64748B" font-family="Arial,sans-serif" font-size="20">Image unavailable</text>' +
          '</svg>'
        );
    });
  });
})();
