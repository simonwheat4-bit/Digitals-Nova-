/**
 * DigitalsNova — Official JavaScript Engine
 * Brand: DigitalsNova | Tagline: Think Digital. Go Global.
 * Written in clean, vanilla JavaScript for 100% compatibility with Hostinger / cPanel
 * Easy to read and edit section-by-section.
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // =========================================================================
  // 0. Clean URLs in Browser Address Bar (Hide .html / index.html)
  // =========================================================================
  if (window.location.protocol.startsWith('http') && window.location.pathname.endsWith('.html')) {
    try {
      const cleanPath = window.location.pathname
        .replace(/\/index\.html$/, '/')
        .replace(/\.html$/, '');
      window.history.replaceState(null, '', (cleanPath || '/') + window.location.search + window.location.hash);
    } catch(e) {}
  }

  // =========================================================================
  // 0.1 Accessibility: Inject Skip-to-Content link & main landmark target
  // =========================================================================
  if (document.body && !document.querySelector('.skip-to-content')) {
    const mainTarget = document.querySelector('main') || document.querySelector('section.page-hero, section.hero-section, section');
    if (mainTarget && !mainTarget.id) mainTarget.id = 'main-content';
    const skip = document.createElement('a');
    skip.href = '#' + ((mainTarget && mainTarget.id) ? mainTarget.id : 'main-content');
    skip.className = 'skip-to-content';
    skip.textContent = 'Skip to main content';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  // =========================================================================
  // 1. Header Scroll Blur & Sticky Effect
  // =========================================================================
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // =========================================================================
  // 2. Mobile Navigation Drawer & Overlay
  // =========================================================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  function openMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', openMobileDrawer);
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  }
  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileDrawer);
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      document.querySelectorAll('.dropdown-parent.open').forEach((d) => d.classList.remove('open'));
    }
  });

  // =========================================================================
  // 2B. Accessible Click / Touch Toggle for Mega Dropdowns (Services & POS Software)
  // =========================================================================
  const dropdownParents = document.querySelectorAll('.dropdown-parent');
  dropdownParents.forEach((parent) => {
    const trigger = parent.querySelector(':scope > a.nav-link, :scope > button.nav-link');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      const isTouchLike = window.matchMedia('(hover: none), (pointer: coarse)').matches;
      if (isTouchLike && !parent.classList.contains('open')) {
        e.preventDefault();
        dropdownParents.forEach((other) => {
          if (other !== parent) other.classList.remove('open');
        });
        parent.classList.add('open');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown-parent')) {
      document.querySelectorAll('.dropdown-parent.open').forEach((d) => d.classList.remove('open'));
    }
  });

  // =========================================================================
  // 2C. Minimal 6-Pillar Navigation, Tab Switcher & Contact Form Prefill
  // =========================================================================
  const DS_NAV_CONFIG = {
    pillars: [
      { key: 'seo', title: 'SEO & Growth', href: '/services/seo/', desc: 'Technical SEO, eCommerce, Local & AEO/GEO' },
      { key: 'web', title: 'Web Development', href: '/services/web-development/', desc: 'WordPress CMS, Portals & Core Web Vitals' },
      { key: 'ecom', title: 'E-Commerce & Shopify', href: '/services/ecommerce/', desc: 'Shopify OS 2.0, WooCommerce & Checkout CRO' },
      { key: 'ai', title: 'AI Automation & Agents', href: '/services/ai-automation/', desc: 'CRM/WhatsApp Workflows & NOVA AI Agents' },
      { key: 'ads', title: 'Paid Ads (PPC & Meta)', href: '/services/paid-ads/', desc: 'Google Ads, Meta CAPI, Landing CRO & GA4' },
      { key: 'brand', title: 'Branding & Content', href: '/services/branding-content/', desc: 'Identity, Packaging & Conversion Copy' }
    ]
  };
  window.DS_NAV_CONFIG = DS_NAV_CONFIG;

  // Accessible keyboard handling for clean single-panel dropdown menus
  dropdownParents.forEach((parent) => {
    const trigger = parent.querySelector(':scope > a.nav-link, :scope > button.nav-link');
    const menu = parent.querySelector('.dropdown-menu');
    if (!trigger || !menu) return;
    parent.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        parent.classList.remove('open');
        trigger.focus();
      } else if (e.key === 'ArrowDown' && document.activeElement === trigger) {
        e.preventDefault();
        parent.classList.add('open');
        const first = menu.querySelector('a');
        if (first) first.focus();
      }
    });
  });

  // Auto-prefill Contact / Strategy Call form when navigated from package or calculator CTA
  const contactFormEl = document.getElementById('contact-form');
  if (contactFormEl) {
    try {
      const qp = new URLSearchParams(window.location.search);
      const svcKey = qp.get('service');
      const svcName = qp.get('serviceName');
      const pkg = qp.get('package');
      const budget = qp.get('budget');
      const reqs = qp.get('requirements');
      const sel = document.getElementById('service-select');
      const msg = document.getElementById('message');
      if (sel && svcKey) {
        const mapVal = /seo|paid|ads|cro|analytics|marketing/i.test(svcKey) ? (/paid|ads/i.test(svcKey) ? 'paid-ads' : 'seo')
          : /ecom|shopify|woo/i.test(svcKey) ? 'ecommerce'
          : /ai/i.test(svcKey) ? 'ai'
          : /design|brand|content|copy/i.test(svcKey) ? 'branding'
          : /web|word/i.test(svcKey) ? 'web' : '';
        if (mapVal) sel.value = mapVal;
      }
      if (msg && !msg.value && (svcName || pkg || reqs)) {
        const parts = [];
        if (svcName) parts.push('Service: ' + svcName);
        if (pkg) parts.push('Package: ' + pkg);
        if (budget) parts.push('Budget / Scope: ' + budget);
        if (reqs) parts.push('Details: ' + reqs);
        msg.value = parts.join('\n');
      }
    } catch (_) {}
  }

  // Tab switcher for merged specialization blocks inside consolidated Pillar pages
  document.querySelectorAll('.ds-pillar-tabs-wrap').forEach((wrap) => {
    const btns = Array.from(wrap.querySelectorAll('.ds-tab-btn'));
    const panels = Array.from(wrap.querySelectorAll('.ds-tab-panel'));
    if (!btns.length || !panels.length) return;
    function activateTab(tabId) {
      btns.forEach((b) => {
        const active = b.dataset.tab === tabId;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach((p) => {
        const active = p.dataset.tabPanel === tabId;
        p.classList.toggle('active', active);
        p.hidden = !active;
      });
    }
    btns.forEach((b, i) => {
      b.addEventListener('click', () => activateTab(b.dataset.tab));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const next = e.key === 'ArrowRight' ? btns[(i + 1) % btns.length] : btns[(i - 1 + btns.length) % btns.length];
          next.focus();
          activateTab(next.dataset.tab);
        }
      });
    });
  });

  document.querySelectorAll('.drawer-srv-toggle').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const node = btn.closest('.drawer-srv-node');
      if (!node) return;
      const willOpen = !node.classList.contains('open');
      document.querySelectorAll('.drawer-srv-node.open').forEach((n) => {
        if (n !== node) {
          n.classList.remove('open');
          const b = n.querySelector('.drawer-srv-toggle');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      node.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  // =========================================================================
  // 3. Services Slider / Carousel (Homepage)
  // =========================================================================
  const servicesTrack = document.getElementById('services-slider-track');
  const prevServiceBtn = document.getElementById('services-prev-btn');
  const nextServiceBtn = document.getElementById('services-next-btn');

  if (servicesTrack && prevServiceBtn && nextServiceBtn) {
    const scrollAmount = 380;

    nextServiceBtn.addEventListener('click', function () {
      servicesTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevServiceBtn.addEventListener('click', function () {
      servicesTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 4. Testimonials Slider
  // =========================================================================
  const testimonialCards = document.querySelectorAll('.testimonial-slide-item');
  const testPrevBtn = document.getElementById('test-prev-btn');
  const testNextBtn = document.getElementById('test-next-btn');
  const testDots = document.querySelectorAll('.slider-dots .dot');

  if (testimonialCards.length > 0) {
    let currentTestimonial = 0;

    function showTestimonial(index) {
      testimonialCards.forEach((card, i) => {
        card.style.display = i === index ? 'flex' : 'none';
      });
      testDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      currentTestimonial = index;
    }

    if (testNextBtn) {
      testNextBtn.addEventListener('click', function () {
        let nextIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(nextIndex);
      });
    }

    if (testPrevBtn) {
      testPrevBtn.addEventListener('click', function () {
        let prevIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(prevIndex);
      });
    }

    testDots.forEach((dot, i) => {
      dot.addEventListener('click', function () {
        showTestimonial(i);
      });
    });

    // Auto-advance testimonials every 7 seconds
    let testimonialTimer = setInterval(() => {
      let nextIndex = (currentTestimonial + 1) % testimonialCards.length;
      showTestimonial(nextIndex);
    }, 7000);

    const testContainer = document.querySelector('.testimonials-slider-wrap');
    if (testContainer) {
      testContainer.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
      testContainer.addEventListener('mouseleave', () => {
        clearInterval(testimonialTimer);
        testimonialTimer = setInterval(() => {
          let nextIndex = (currentTestimonial + 1) % testimonialCards.length;
          showTestimonial(nextIndex);
        }, 7000);
      });
    }

    showTestimonial(0);
  }

  // =========================================================================
  // 5. FAQ Accordion
  // =========================================================================
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', function () {
      const parentItem = this.closest('.accordion-item');
      const isOpen = parentItem.classList.contains('open');

      // Optional: Close other open accordion items
      document.querySelectorAll('.accordion-item.open').forEach((openItem) => {
        if (openItem !== parentItem) {
          openItem.classList.remove('open');
        }
      });

      // Toggle current
      if (isOpen) {
        parentItem.classList.remove('open');
      } else {
        parentItem.classList.add('open');
      }
    });
  });

  // =========================================================================
  // 6. Animated Statistics Numbers on Scroll
  // =========================================================================
  const statNumbers = document.querySelectorAll('.stat-count');
  if ('IntersectionObserver' in window && statNumbers.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10) || 0;
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 1800; // ms
            const stepTime = 30;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                el.textContent = target + suffix;
                clearInterval(timer);
              } else {
                el.textContent = Math.floor(current) + suffix;
              }
            }, stepTime);

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach((el) => countObserver.observe(el));
  }

  // =========================================================================
  // 7. Portfolio Category Filters & Coming Soon Panel
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-item-card');
  const aiComingSoonPanel = document.getElementById('portfolio-coming-soon-panel');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      filterBtns.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');

      if (aiComingSoonPanel) {
        aiComingSoonPanel.style.display = filterValue === 'ai-coming-soon' ? 'block' : 'none';
      }

      portfolioCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });

  // =========================================================================
  // 8. Contact Form Handler (Live PHP Cloud Sync)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const alertBox = document.getElementById('form-alert-success');
      const nameEl = document.getElementById('full-name');
      const emailEl = document.getElementById('email');
      const phoneEl = document.getElementById('phone');
      const serviceEl = document.getElementById('service-select');
      const dateEl = document.getElementById('preferred-date');
      const windowEl = document.getElementById('preferred-window');
      const tzEl = document.getElementById('timezone');
      const msgEl = document.getElementById('message');

      const origBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Message &rarr;';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending message...';
      }
      if (alertBox) {
        alertBox.style.display = 'none';
      }

      const payload = {
        source: 'CONTACT_FORM',
        sourcePage: window.location.pathname,
        name: nameEl ? nameEl.value.trim() : '',
        email: emailEl ? emailEl.value.trim() : '',
        phone: phoneEl ? phoneEl.value.trim() : '',
        service: serviceEl ? serviceEl.value : '',
        preferredDate: dateEl ? dateEl.value : '',
        preferredWindow: windowEl ? windowEl.value : '',
        timezone: tzEl ? tzEl.value : '',
        message: msgEl ? msgEl.value.trim() : ''
      };

      try {
        const res = await fetch('/api/sync.php?action=submit_lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.success) {
          throw new Error((data && data.error) || 'Failed to send message. Please check your details and try again.');
        }
        if (alertBox) {
          alertBox.className = 'alert-box alert-success';
          alertBox.style.background = '';
          alertBox.style.border = '';
          alertBox.style.color = '';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#10003; ' + (data.message || 'Thank you! Your message has been sent successfully. We will contact you within 24 hours.');
        }
        contactForm.reset();
      } catch (err) {
        if (alertBox) {
          alertBox.className = 'alert-box';
          alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
          alertBox.style.border = '1px solid rgba(239, 68, 68, 0.5)';
          alertBox.style.color = '#fca5a5';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#9888; ' + ((err && err.message) || 'Network error while sending message. Please try again.');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }
    });
  }

  // =========================================================================
  // 9. Get a Quote Form Handler + Pricing CTA Auto-Population (Live PHP Sync)
  // =========================================================================
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    // Auto-populate from URL params when navigated from pricing card or calculator
    try {
      const qParams = new URLSearchParams(window.location.search);
      const pService = qParams.get('service') || '';
      const pServiceName = qParams.get('serviceName') || '';
      const pPkg = qParams.get('package') || '';
      const pBilling = qParams.get('billing') || '';
      const pBudget = qParams.get('budget') || '';
      const pAddons = qParams.get('addons') || '';
      const pReqs = qParams.get('requirements') || '';
      const pSource = qParams.get('source') || '';

      if (pService) {
        const svcCb = quoteForm.querySelector('input[name="services"][value="' + pService + '"]');
        if (svcCb) svcCb.checked = true;
      }
      if (pPkg || pServiceName || pBudget || pReqs) {
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
        setVal('quote-package', pPkg);
        setVal('quote-billing', pBilling);
        setVal('quote-est-budget', pBudget);
        setVal('quote-addons', pAddons);
        setVal('quote-source-page', pSource);

        const summaryBox = document.getElementById('ds-selected-plan-summary');
        const summaryTxt = document.getElementById('ds-selected-plan-text');
        if (summaryBox && summaryTxt) {
          summaryBox.style.display = 'block';
          const parts = [];
          if (pServiceName) parts.push('<strong>Service:</strong> ' + pServiceName.replace(/</g, '&lt;'));
          if (pPkg) parts.push('<strong>Package:</strong> ' + pPkg.replace(/</g, '&lt;'));
          if (pBudget) parts.push('<strong>Estimate:</strong> ' + pBudget.replace(/</g, '&lt;'));
          if (pBilling) parts.push('<strong>Billing:</strong> ' + pBilling.replace(/</g, '&lt;'));
          if (pAddons) parts.push('<strong>Add-Ons:</strong> ' + pAddons.replace(/</g, '&lt;'));
          summaryTxt.innerHTML = parts.join(' &bull; ');
        }

        const notesEl = document.getElementById('quote-notes');
        if (notesEl && !notesEl.value.trim()) {
          const lines = [];
          if (pServiceName) lines.push('Selected Service: ' + pServiceName);
          if (pPkg) lines.push('Selected Package: ' + pPkg);
          if (pBudget) lines.push('Estimated Budget: ' + pBudget);
          if (pBilling) lines.push('Billing Model: ' + pBilling);
          if (pAddons) lines.push('Selected Add-Ons: ' + pAddons);
          if (pSource) lines.push('Source Page: ' + pSource);
          if (pReqs) lines.push('Requirements / Calculator Selections:\n' + pReqs.replace(/\s*\|\s*/g, '\n'));
          notesEl.value = lines.join('\n');
        }
      }
    } catch (_) {}

    quoteForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const alertBox = document.getElementById('quote-alert-success');
      const origBtnHtml = submitBtn ? submitBtn.innerHTML : 'Submit Quote Request &rarr;';
      const hpEl = document.getElementById('quote-hp');
      const consentEl = document.getElementById('quote-consent');

      if (hpEl && hpEl.value.trim() !== '') return;
      if (consentEl && !consentEl.checked) {
        if (alertBox) {
          alertBox.className = 'alert-box';
          alertBox.style.background = '#FEF2F2';
          alertBox.style.border = '1px solid #FCA5A5';
          alertBox.style.color = '#991B1B';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = 'Please accept the Privacy Policy consent checkbox before submitting.';
        }
        return;
      }

      const selectedServices = Array.from(quoteForm.querySelectorAll('input[name="services"]:checked')).map((el) => el.value);
      const budgetEl = quoteForm.querySelector('input[name="budget"]:checked');
      const timelineEl = quoteForm.querySelector('input[name="timeline"]:checked');
      const nameEl = document.getElementById('quote-name');
      const emailEl = document.getElementById('quote-email');
      const phoneEl = document.getElementById('quote-phone');
      const companyEl = document.getElementById('quote-company');
      const notesEl = document.getElementById('quote-notes');
      const pkgEl = document.getElementById('quote-package');
      const billEl = document.getElementById('quote-billing');
      const estEl = document.getElementById('quote-est-budget');
      const addEl = document.getElementById('quote-addons');
      const srcEl = document.getElementById('quote-source-page');

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Submitting quote request...';
      }
      if (alertBox) {
        alertBox.style.display = 'none';
      }

      const payload = {
        source: 'QUOTE_FORM',
        website_hp: hpEl ? hpEl.value : '',
        services: selectedServices,
        budget: budgetEl ? budgetEl.value : '',
        estimatedBudget: estEl && estEl.value ? estEl.value : (budgetEl ? budgetEl.value : ''),
        package: pkgEl ? pkgEl.value : '',
        billingModel: billEl ? billEl.value : '',
        addons: addEl ? addEl.value : '',
        sourcePage: srcEl ? srcEl.value : window.location.pathname,
        timeline: timelineEl ? timelineEl.value : '',
        name: nameEl ? nameEl.value.trim() : '',
        email: emailEl ? emailEl.value.trim() : '',
        phone: phoneEl ? phoneEl.value.trim() : '',
        company: companyEl ? companyEl.value.trim() : '',
        notes: notesEl ? notesEl.value.trim() : ''
      };

      try {
        const res = await fetch('/api/sync.php?action=submit_lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.success) {
          throw new Error((data && data.error) || 'Failed to send request to server. Please email digitalsnovaofficial@gmail.com or call +92 349 2116670.');
        }
        if (typeof window.dsTrackPricingEvent === 'function') {
          window.dsTrackPricingEvent('generate_lead', {
            lead_source: 'QUOTE_FORM',
            package_name: payload.package || 'Custom Quote',
            billing_model: payload.billingModel || 'Project'
          });
        }
        if (alertBox) {
          alertBox.className = 'alert-box alert-success';
          alertBox.style.background = '';
          alertBox.style.border = '';
          alertBox.style.color = '';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#10003; ' + (data.message || 'Quote inquiry received! Our senior strategy team will review your requirements and provide a customized proposal shortly.');
        }
        quoteForm.reset();
      } catch (err) {
        if (alertBox) {
          alertBox.className = 'alert-box';
          alertBox.style.background = '#FEF2F2';
          alertBox.style.border = '1px solid #FCA5A5';
          alertBox.style.color = '#991B1B';
          alertBox.style.display = 'flex';
          alertBox.innerHTML = '&#9888; ' + ((err && err.message) || 'Backend unavailable or network error. Your inquiry was NOT submitted — please email digitalsnovaofficial@gmail.com.');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnHtml;
        }
      }
    });
  }

  // =========================================================================
  // 10. Smooth Scrolling for Anchor Links
  // =========================================================================
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileDrawer();
      }
    });
  });

});
