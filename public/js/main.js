/**
 * DigitalSnove — Official JavaScript Engine
 * Brand: DigitalSnove | Tagline: Think Digital. Go Global.
 * Written in clean, vanilla JavaScript for 100% compatibility with Hostinger / cPanel
 * Easy to read and edit section-by-section.
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // =========================================================================
  // 0. Clean URLs in Browser Address Bar (Hide .html)
  // =========================================================================
  if (window.location.protocol.startsWith('http') && window.location.pathname.endsWith('.html')) {
    try {
      const cleanPath = window.location.pathname.replace(/\.html$/, '');
      window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
    } catch(e) {}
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
  // 2C. Interactive Per-Service Sub-Dropdown Switcher + Nested SEO Sub-Services
  // =========================================================================
  const SEO_SUB_SERVICES = [
    { name: 'Technical SEO', href: 'service-technical-seo.html', desc: 'Crawlability, CWV & Schema' },
    { name: 'On-Page SEO', href: 'service-on-page-seo.html', desc: 'Intent, metadata & links' },
    { name: 'Local SEO', href: 'service-local-seo.html', desc: 'Google Business & Maps' },
    { name: 'eCommerce SEO', href: 'service-ecommerce-seo.html', desc: 'Product feeds & categories' },
    { name: 'Content SEO', href: 'service-content-seo.html', desc: 'Topic clusters & E-E-A-T' },
    { name: 'Off-Page SEO', href: 'service-off-page-seo.html', desc: 'Digital PR & authority' },
    { name: 'International SEO', href: 'service-international-seo.html', desc: 'Hreflang & global markets' },
    { name: 'AI Search / GEO', href: 'service-ai-search-optimization.html', desc: 'AI answers & entity clarity' },
    { name: 'SEO Audits & GA4', href: 'service-seo-audit-analytics.html', desc: 'Audits, GSC & attribution' }
  ];

  document.querySelectorAll('.ds-services-mega').forEach((mega) => {
    const triggers = mega.querySelectorAll('.ds-srv-trigger');
    const rightCol = mega.querySelector('.ds-mega-right');
    const parentDropdown = mega.closest('.dropdown-parent');
    const seoCard = mega.querySelector('.ds-sub-pane[data-srv="dm"] a.ds-sub-card[href*="service-seo"]');

    // Build Level-3 SEO Sub-Services pane dynamically inside .ds-mega-right
    if (rightCol && seoCard && !rightCol.querySelector('.ds-sub-pane[data-srv="seo-sub"]')) {
      const spanArrow = seoCard.querySelector('strong span');
      if (spanArrow) {
        spanArrow.className = 'ds-sub-expand-pill';
        spanArrow.innerHTML = '9 Services &#9656;';
      }
      seoCard.setAttribute('aria-expanded', 'false');
      seoCard.setAttribute('title', 'Open all 9 SEO sub-services');

      const seoSubPane = document.createElement('div');
      seoSubPane.className = 'ds-sub-pane ds-sub-pane--nested';
      seoSubPane.setAttribute('data-srv', 'seo-sub');
      seoSubPane.innerHTML =
        '<div class="ds-sub-pane-head ds-sub-head--nested">' +
          '<div class="ds-sub-head-left">' +
            '<button type="button" class="ds-sub-back-btn" aria-label="Back to Digital Marketing">&larr; Back</button>' +
            '<div>' +
              '<h4>SEO Sub-Services (9)</h4>' +
              '<p>Select a dedicated SEO capability below</p>' +
            '</div>' +
          '</div>' +
          '<a href="service-seo.html" class="ds-sub-overview-link">SEO Overview &rarr;</a>' +
        '</div>' +
        '<div class="ds-sub-grid ds-sub-grid--seo-9">' +
          SEO_SUB_SERVICES.map((s) =>
            '<a href="' + s.href + '" class="ds-sub-card">' +
              '<strong>' + s.name + ' <span>&rarr;</span></strong>' +
              '<small>' + s.desc + '</small>' +
            '</a>'
          ).join('') +
        '</div>';
      rightCol.appendChild(seoSubPane);
    }

    const panes = mega.querySelectorAll('.ds-sub-pane');

    function activateServicePane(key, triggerKey) {
      const leftKey = triggerKey || key;
      triggers.forEach((tr) => tr.classList.toggle('active', tr.dataset.srv === leftKey));
      panes.forEach((pn) => pn.classList.toggle('active', pn.dataset.srv === key));
      mega.classList.toggle('ds-mega--expanded', key === 'seo-sub');
      if (seoCard) {
        seoCard.setAttribute('aria-expanded', key === 'seo-sub' ? 'true' : 'false');
      }
    }

    if (seoCard) {
      seoCard.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        e.stopPropagation();
        if (parentDropdown) parentDropdown.classList.add('open');
        activateServicePane('seo-sub', 'dm');
      });
    }

    const backBtn = mega.querySelector('.ds-sub-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        activateServicePane('dm', 'dm');
      });
    }

    if (parentDropdown) {
      parentDropdown.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover: hover)').matches) {
          parentDropdown.classList.remove('open');
          if (mega.classList.contains('ds-mega--expanded')) {
            activateServicePane('dm', 'dm');
          }
        }
      });
    }

    triggers.forEach((tr) => {
      tr.addEventListener('mouseenter', () => activateServicePane(tr.dataset.srv));
      tr.addEventListener('focusin', () => activateServicePane(tr.dataset.srv));
      const caretBtn = tr.querySelector('.ds-srv-caret-btn');
      if (caretBtn) {
        caretBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          activateServicePane(tr.dataset.srv);
        });
      }
    });
  });

  // Also nest all 9 SEO sub-services under Mobile Drawer -> Digital Marketing -> SEO
  document.querySelectorAll('.drawer-srv-children a[href*="service-seo.html"]').forEach((seoLink) => {
    const parentChildren = seoLink.closest('.drawer-srv-children');
    if (!parentChildren || seoLink.closest('.drawer-sub-nested')) return;
    const nestedWrap = document.createElement('div');
    nestedWrap.className = 'drawer-sub-nested';
    nestedWrap.innerHTML =
      '<div class="drawer-sub-nested-row"></div>' +
      '<div class="drawer-sub-nested-list">' +
        SEO_SUB_SERVICES.map((s) => '<a href="' + s.href + '">&bull; ' + s.name + '</a>').join('') +
      '</div>';
    seoLink.parentNode.insertBefore(nestedWrap, seoLink);
    const row = nestedWrap.querySelector('.drawer-sub-nested-row');
    row.appendChild(seoLink);
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'drawer-sub-nested-toggle';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Toggle all 9 SEO sub-services');
    toggleBtn.innerHTML = '9 &#9662;';
    row.appendChild(toggleBtn);
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !nestedWrap.classList.contains('open');
      nestedWrap.classList.toggle('open', willOpen);
      toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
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
        name: nameEl ? nameEl.value.trim() : '',
        email: emailEl ? emailEl.value.trim() : '',
        phone: phoneEl ? phoneEl.value.trim() : '',
        service: serviceEl ? serviceEl.value : '',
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
          throw new Error((data && data.error) || 'Failed to send request to server. Please email info@digitalsnove.com or message us directly.');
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
          alertBox.innerHTML = '&#9888; ' + ((err && err.message) || 'Backend unavailable or network error. Your inquiry was NOT submitted — please email info@digitalsnove.com.');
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
