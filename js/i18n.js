(function () {
  'use strict';

  const defaultLang = 'he';

  function getSavedLanguage() {
    return localStorage.getItem('maintor_lang') || defaultLang;
  }

  function saveLanguage(lang) {
    localStorage.setItem('maintor_lang', lang);
  }

  function applyLanguage(lang) {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    if (lang === 'he') {
      html.setAttribute('dir', 'rtl');
    } else {
      html.setAttribute('dir', 'ltr');
    }

    // Update all translatable elements
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (window.MaintorTranslations && window.MaintorTranslations[lang] && window.MaintorTranslations[lang][key]) {
        let translation = window.MaintorTranslations[lang][key];
        
        // Check if there is HTML inside
        if (el.dataset.i18nHtml === 'true') {
          el.innerHTML = translation;
        } else {
          el.textContent = translation;
        }
      }
    });

    // Update language toggle buttons
    const langBtns = document.querySelectorAll('.lang-switcher-btn');
    langBtns.forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Fire custom event so other scripts can adapt if necessary
    window.dispatchEvent(new CustomEvent('languagechanged', { detail: { language: lang } }));
  }

  // Set language immediately on script load to avoid layout flash
  const currentLang = getSavedLanguage();
  applyLanguage(currentLang);

  document.addEventListener('DOMContentLoaded', () => {
    // Re-apply on DOMContentLoaded to ensure elements are translated
    applyLanguage(getSavedLanguage());

    // Bind event listeners to lang switchers
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('.lang-switcher-btn');
      if (btn) {
        e.preventDefault();
        const lang = btn.getAttribute('data-lang');
        saveLanguage(lang);
        applyLanguage(lang);
      }
    });
  });

  // Expose function globally
  window.MaintorI18n = {
    getLanguage: getSavedLanguage,
    setLanguage: (lang) => {
      saveLanguage(lang);
      applyLanguage(lang);
    }
  };
})();
