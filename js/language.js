(function () {
  'use strict';

  var selector = document.getElementById('language-select');
  if (!selector) return;
  var buttons = selector.querySelectorAll('[data-lang]');

  var root = document.documentElement;
  var translations = Array.from(document.querySelectorAll('[data-en]'), function (element) {
    return { element: element, id: element.textContent, en: element.dataset.en };
  });
  var attributes = [];
  ['aria-label', 'title', 'alt', 'content'].forEach(function (name) {
    document.querySelectorAll('[data-en-' + name + ']').forEach(function (element) {
      attributes.push({
        element: element,
        name: name,
        id: element.getAttribute(name),
        en: element.getAttribute('data-en-' + name)
      });
    });
  });

  function applyLanguage(language) {
    root.lang = language;
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === language));
    });
    translations.forEach(function (translation) {
      translation.element.textContent = translation[language];
      translation.element.setAttribute('lang', language);
    });
    attributes.forEach(function (translation) {
      translation.element.setAttribute(translation.name, translation[language]);
    });
    document.dispatchEvent(new Event('portfolio-language-change'));
  }

  var language = 'id';
  try {
    if (localStorage.getItem('portfolio-language') === 'en') language = 'en';
  } catch (error) {}
  applyLanguage(language);
  selector.hidden = false;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var selected = button.getAttribute('data-lang') === 'en' ? 'en' : 'id';
      if (selected === root.lang) return;
      applyLanguage(selected);
      try { localStorage.setItem('portfolio-language', selected); } catch (error) {}
    });
  });
})();
