/* ============================================
   Деплой.Практика — основной скрипт
   Читаемая версия. Для публикации используется
   минифицированная копия: js/script.min.js
   ============================================ */
(function () {
  'use strict';

  /* Текущий год в подвале */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Бургер-меню */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function closeMenu() {
    if (!burger || !nav) { return; }
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.classList.contains('nav__link')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  /* Подсветка активного пункта навигации при скролле */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* Плавное появление секций при скролле */
  var revealTargets = document.querySelectorAll('.card, .service, .checklist__item, .form__field');
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach(function (el) { el.classList.add('reveal'); });
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function (el) { revealer.observe(el); });
  }

  /* Валидация формы обратной связи */
  var form = document.getElementById('feedback-form');

  function setError(input, errorEl, message) {
    input.classList.toggle('is-invalid', Boolean(message));
    errorEl.textContent = message || '';
  }

  function validateField(input) {
    var errorEl = document.getElementById(input.id + '-error');
    var value = input.value.trim();
    var message = '';

    if (!value) {
      message = 'Заполните это поле.';
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Введите корректный e-mail, например ivan@example.com.';
    } else if (input.minLength > 0 && value.length < input.minLength) {
      message = 'Минимум ' + input.minLength + ' символов, сейчас ' + value.length + '.';
    }

    setError(input, errorEl, message);
    return !message;
  }

  if (form) {
    var inputs = Array.prototype.slice.call(form.querySelectorAll('.form__input'));
    var success = document.getElementById('form-success');

    inputs.forEach(function (input) {
      input.addEventListener('blur', function () { validateField(input); });
      input.addEventListener('input', function () {
        if (input.classList.contains('is-invalid')) { validateField(input); }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var isValid = inputs.map(validateField).every(Boolean);
      if (!isValid) {
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) { firstInvalid.focus(); }
        success.hidden = true;
        return;
      }
      success.hidden = false;
      form.reset();
      inputs.forEach(function (input) { input.classList.remove('is-invalid'); });
    });
  }
})();
