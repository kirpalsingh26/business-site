/**
 * Nexora — Animated Counters (rebuilt)
 */

(function () {
  'use strict';

  var counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  var hasAnimated = false;

  function animateCounter(el, duration) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var startTime = null;

    function update(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + suffix;
    }

    requestAnimationFrame(update);
  }

  function startCounters() {
    if (hasAnimated) return;
    hasAnimated = true;
    counters.forEach(function (counter) {
      animateCounter(counter, 2000);
    });
  }

  var statsSection = document.getElementById('stats');

  if (statsSection && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(statsSection);
  } else if (statsSection) {
    function onScroll() {
      var rect = statsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        startCounters();
        window.removeEventListener('scroll', onScroll);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  } else {
    startCounters();
  }
})();
