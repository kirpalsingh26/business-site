/**
 * Nexora — FAQ Accordion (rebuilt)
 */

(function () {
  'use strict';

  var faqList = document.getElementById('faqList');
  if (!faqList) return;

  var items = Array.prototype.slice.call(faqList.querySelectorAll('.faq__item'));

  function closeAll() {
    items.forEach(function (item) {
      var btn = item.querySelector('.faq__question');
      var answer = item.querySelector('.faq__answer');
      item.classList.remove('active');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (answer) answer.style.maxHeight = '0px';
    });
  }

  function toggleItem(item) {
    var btn = item.querySelector('.faq__question');
    var answer = item.querySelector('.faq__answer');
    var isOpen = item.classList.contains('active');

    closeAll();

    if (!isOpen && answer) {
      item.classList.add('active');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }

  items.forEach(function (item) {
    var btn = item.querySelector('.faq__question');
    var answer = item.querySelector('.faq__answer');
    if (answer) answer.style.maxHeight = '0px';
    if (!btn) return;

    btn.addEventListener('click', function () {
      toggleItem(item);
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      var buttons = Array.prototype.slice.call(faqList.querySelectorAll('.faq__question'));
      var index = buttons.indexOf(btn);
      if (index < 0) return;
      var next =
        e.key === 'ArrowDown'
          ? buttons[(index + 1) % buttons.length]
          : buttons[(index - 1 + buttons.length) % buttons.length];
      if (next) next.focus();
    });
  });

  // Recalculate open panel height on resize
  window.addEventListener('resize', function () {
    items.forEach(function (item) {
      if (!item.classList.contains('active')) return;
      var answer = item.querySelector('.faq__answer');
      if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
    });
  });
})();
