/* ================================================================
   MAINTOR.SYSTEMS — Main JavaScript
   ================================================================ */

(function () {
  'use strict';

  // ── 1. Sticky Nav Scroll Effect ─────────────────────────────────
  const nav = document.getElementById('main-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── 2. Mobile Menu Toggle ───────────────────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ── 3. Smooth Scroll For Anchor Links ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  // ── 4. Active Nav Link Intersection Observer ─────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sections.forEach(s => sectionObserver.observe(s));
  }

  // ── 5. FAQ Accordion Interaction ────────────────────────────────
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.closest('.faq-item');
      if (!faqItem) return;

      const isOpen = faqItem.classList.contains('open');

      // Optional: close other open items for cleaner accordion
      document.querySelectorAll('.faq-item.open').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('open');
          const qBtn = item.querySelector('.faq-question');
          if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
        }
      });

      faqItem.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // ── 6. Demo Booking & Lead Capture Form ─────────────────────────
  const demoForm = document.getElementById('demo-form');
  const successBanner = document.getElementById('form-success-banner');
  const errorBanner = document.getElementById('form-error-banner');
  const submitBtn = document.getElementById('demo-submit-btn');

  if (demoForm) {
    demoForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fullName = document.getElementById('full-name')?.value.trim();
      const companyName = document.getElementById('company-name')?.value.trim();
      const phone = document.getElementById('phone')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const gotcha = document.getElementById('form-gotcha')?.value.trim();

      if (!fullName || !companyName || !phone || !email) {
        alert('אנא מלאו את כל שדות החובה המסומנים בכוכבית (*)');
        return;
      }

      // Hide any previous messages
      if (successBanner) successBanner.style.display = 'none';
      if (errorBanner) errorBanner.style.display = 'none';

      // Indicate loading state
      const btnSpan = submitBtn?.querySelector('span');
      const originalBtnText = btnSpan?.textContent || 'תיאום הדגמה וקבלת הצעה';
      if (submitBtn) {
        submitBtn.disabled = true;
        if (btnSpan) btnSpan.textContent = 'שולח פרטים...';
      }

      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const apiUrl = isLocal
        ? 'http://localhost:8080/v1/public/leads'
        : 'https://api.maintor.systems/v1/public/leads';

      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName,
            companyName,
            phone,
            email,
            _gotcha: gotcha || ''
          })
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Submission failed');
        }

        // Store lead in localStorage as local cache
        try {
          const leads = JSON.parse(localStorage.getItem('maintor_leads') || '[]');
          leads.push({
            fullName,
            companyName,
            phone,
            email,
            timestamp: new Date().toISOString()
          });
          localStorage.setItem('maintor_leads', JSON.stringify(leads));
        } catch (err) {
          console.warn('Could not save lead to localStorage', err);
        }

        // Show success banner
        if (successBanner) {
          successBanner.style.display = 'block';
        }

        if (submitBtn) {
          submitBtn.style.display = 'none';
        }

        demoForm.reset();

      } catch (err) {
        console.error('Lead submission failed:', err);
        if (errorBanner) {
          errorBanner.style.display = 'block';
        } else {
          alert('אירעה שגיאה בשליחת הטופס. אנא נסו שוב או צרו עמנו קשר.');
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          if (btnSpan) btnSpan.textContent = originalBtnText;
        }
      }
    });
  }

})();
