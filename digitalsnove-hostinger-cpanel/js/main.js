/**
 * DigitalSnove — Official JavaScript Engine
 * Brand: DigitalSnove | Tagline: Think Digital. Go Global.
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
  // 2C. Simplified 6-Pillar Progressive Mega-Menu & Pillar Tab Switcher
  // =========================================================================
  const DS_NAV_CONFIG = {
    pillars: [
      {
        key: 'seo',
        title: 'SEO & AI Search',
        shortDesc: 'Technical, eCommerce, Local & AEO/GEO',
        href: '/services/seo/',
        paneDesc: 'Technical foundations, local search & AI visibility — SEO audits powered by RankPulse AI.',
        overviewLabel: 'SEO & AI Search Hub →',
        items: [
          { title: 'Technical SEO', href: '/services/seo/technical-seo/', badge: 'Sub-Page', desc: 'Crawling, indexing, architecture, schema & redirects' },
          { title: 'E-Commerce SEO', href: '/services/seo/ecommerce-seo/', badge: 'Sub-Page', desc: 'Collection hierarchy, faceted nav, schema & feeds' },
          { title: 'Local SEO & Maps', href: '/services/seo/local-seo/', badge: 'Sub-Page', desc: 'GBP setup, multi-branch optimization & city pages' },
          { title: 'AEO & GEO Optimization', href: '/services/seo/aeo-geo/', badge: 'Sub-Page', desc: 'AI Overviews, ChatGPT & Perplexity visibility' }
        ]
      },
      {
        key: 'web',
        title: 'Web Development',
        shortDesc: 'WordPress CMS, Portals & CWV Speed',
        href: '/services/web-development/',
        paneDesc: 'Custom websites, portals & speed engineering (Corporate, Landing Pages & UI/UX unified on Pillar).',
        overviewLabel: 'Web Development Hub →',
        items: [
          { title: 'WordPress & Custom CMS', href: '/services/web-development/wordpress-cms/', badge: 'Sub-Page', desc: 'Custom WordPress themes, lightweight blocks & security' },
          { title: 'Web Apps & Portals', href: '/services/web-development/web-apps-portals/', badge: 'Sub-Page', desc: 'Multi-tenant dashboards, REST APIs & portals' },
          { title: 'Core Web Vitals & Care', href: '/services/web-development/core-web-vitals/', badge: 'Sub-Page', desc: 'LCP/INP speed tuning & maintenance retainers' }
        ]
      },
      {
        key: 'ecom',
        title: 'E-Commerce',
        shortDesc: 'Shopify Plus, WooCommerce & CRO',
        href: '/services/ecommerce/',
        paneDesc: 'High-converting online stores with checkout CRO, mobile speed & multi-currency built in.',
        overviewLabel: 'E-Commerce Hub →',
        items: [
          { title: 'Shopify & Shopify Plus', href: '/services/ecommerce/shopify/', badge: 'Sub-Page', desc: 'Custom OS 2.0 Liquid themes, PDPs & Markets' },
          { title: 'WooCommerce & CRO', href: '/services/ecommerce/woocommerce-cro/', badge: 'Sub-Page', desc: 'Custom WooCommerce builds, cart CRO & speed' }
        ]
      },
      {
        key: 'ai',
        title: 'AI & Automation',
        shortDesc: 'Workflows, Webhooks & NOVA AI',
        href: '/services/ai-automation/',
        paneDesc: 'CRM/WhatsApp pipeline engineering plus NOVA AI for Business 24/7 website assistant.',
        overviewLabel: 'AI & Automation Hub →',
        items: [
          { title: 'Workflow Automation', href: '/services/ai-automation/workflow-automation/', badge: 'Agency SOW', desc: 'CRM pipelines, WhatsApp Cloud API & webhooks' },
          { title: 'NOVA AI for Business', href: '/services/ai-automation/nova-ai/', badge: 'SaaS Product', desc: 'Standalone 24/7 AI sales/support website assistant' }
        ]
      },
      {
        key: 'ads',
        title: 'Paid Growth',
        shortDesc: 'Google Ads, Meta Ads, CRO & GA4',
        href: '/services/paid-ads/',
        paneDesc: 'Performance acquisition paired with landing CRO and server-side GA4 attribution.',
        overviewLabel: 'Paid Growth Hub →',
        items: [
          { title: 'Google Ads Management', href: '/services/paid-ads/google-ads/', badge: 'Sub-Page', desc: 'Search, Shopping feeds, PMax & remarketing' },
          { title: 'Meta Ads & CAPI', href: '/services/paid-ads/meta-ads/', badge: 'Sub-Page', desc: 'Creative testing, lead gen, Pixel & Meta CAPI' }
        ]
      },
      {
        key: 'brand',
        title: 'Brand & Content',
        shortDesc: 'Identity, Packaging & Copy',
        href: '/services/branding-content/',
        paneDesc: 'Cohesive brand systems, packaging, conversion copywriting & editorial authority.',
        overviewLabel: 'Brand & Content Hub →',
        items: [
          { title: 'Logo, Identity & Packaging', href: '/services/branding-content/logo-identity-packaging/', badge: 'Sub-Page', desc: 'Vector logos, brand guidelines & packaging/labels' },
          { title: 'Conversion Copy & Content', href: '/services/branding-content/conversion-copy-content/', badge: 'Sub-Page', desc: 'Website copy, SEO articles & email flows' }
        ]
      }
    ]
  };
  window.DS_NAV_CONFIG = DS_NAV_CONFIG;

  document.querySelectorAll('.ds-services-mega').forEach((mega) => {
    const triggers = mega.querySelectorAll('.ds-srv-trigger');
    const panes = mega.querySelectorAll('.ds-sub-pane');
    const parentDropdown = mega.closest('.dropdown-parent');
    const parentTriggerLink = parentDropdown ? parentDropdown.querySelector(':scope > a.nav-link') : null;

    function clampMegaPosition() {
      if (!parentDropdown) return;
      const pRect = parentDropdown.getBoundingClientRect();
      const vw = window.innerWidth || document.documentElement.clientWidth;
      const targetW = mega.classList.contains('ds-mega--has-col2') ? Math.min(760, vw - 32) : Math.min(300, vw - 24);
      const minLeft = -pRect.left + 12;
      const maxLeft = vw - pRect.left - targetW - 12;
      const clampedLeft = Math.max(minLeft, Math.min(-32, maxLeft));
      mega.style.setProperty('left', clampedLeft.toFixed(0) + 'px', 'important');
    }

    function resetMegaSelection() {
      mega.classList.remove('ds-mega--has-col2', 'ds-mega--has-col3');
      triggers.forEach((tr) => {
        tr.classList.remove('active');
        tr.setAttribute('aria-expanded', 'false');
      });
      panes.forEach((pn) => pn.classList.remove('active'));
      delete mega.dataset.activeHub;
      clampMegaPosition();
    }

    function activateServicePane(key) {
      if (!key) {
        resetMegaSelection();
        return;
      }
      mega.classList.add('ds-mega--has-col2');
      triggers.forEach((tr) => {
        const match = tr.dataset.srv === key;
        tr.classList.toggle('active', match);
        tr.setAttribute('aria-expanded', match ? 'true' : 'false');
      });
      panes.forEach((pn) => {
        pn.classList.toggle('active', pn.dataset.srv === key);
      });
      mega.dataset.activeHub = key;
      clampMegaPosition();
    }

    resetMegaSelection();

    if (parentDropdown) {
      let leaveTimer = null;
      parentDropdown.addEventListener('mouseenter', () => {
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        clampMegaPosition();
      });
      parentDropdown.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover: hover)').matches) {
          if (leaveTimer) clearTimeout(leaveTimer);
          leaveTimer = setTimeout(() => {
            if (!parentDropdown.matches(':hover')) {
              parentDropdown.classList.remove('open');
              resetMegaSelection();
            }
          }, 80);
        }
      });
      parentDropdown.addEventListener('focusout', (e) => {
        if (!parentDropdown.contains(e.relatedTarget)) {
          parentDropdown.classList.remove('open');
          resetMegaSelection();
        }
      });
      parentDropdown.addEventListener('keydown', (e) => {
        const key = e.key;
        if (key === 'Escape') {
          parentDropdown.classList.remove('open');
          resetMegaSelection();
          if (parentTriggerLink) parentTriggerLink.focus();
          return;
        }
        if (key === 'ArrowDown' || key === 'ArrowUp') {
          const activeEl = document.activeElement;
          if (activeEl === parentTriggerLink && key === 'ArrowDown') {
            e.preventDefault();
            parentDropdown.classList.add('open');
            const firstLink = mega.querySelector('.ds-srv-trigger-link');
            if (firstLink) firstLink.focus();
            return;
          }
          if (mega.contains(activeEl)) {
            let groupLinks = [];
            if (activeEl.closest('.ds-mega-left')) {
              groupLinks = Array.from(mega.querySelectorAll('.ds-mega-left .ds-srv-trigger-link'));
            } else if (activeEl.closest('.ds-mega-right')) {
              const ap = mega.querySelector('.ds-sub-pane.active');
              if (ap) groupLinks = Array.from(ap.querySelectorAll('a.ds-sub-card'));
            }
            const idx = groupLinks.indexOf(activeEl);
            if (idx !== -1 && groupLinks.length) {
              e.preventDefault();
              const nextIdx = key === 'ArrowDown' ? (idx + 1) % groupLinks.length : (idx - 1 + groupLinks.length) % groupLinks.length;
              groupLinks[nextIdx].focus();
            }
          }
        } else if (key === 'ArrowRight') {
          const activeEl = document.activeElement;
          const tr = activeEl.closest && activeEl.closest('.ds-srv-trigger');
          if (tr) {
            e.preventDefault();
            activateServicePane(tr.dataset.srv);
            const firstCard = mega.querySelector('.ds-sub-pane.active a.ds-sub-card');
            if (firstCard) firstCard.focus();
          }
        } else if (key === 'ArrowLeft') {
          const activeEl = document.activeElement;
          if (activeEl.closest && activeEl.closest('.ds-mega-right')) {
            e.preventDefault();
            const actTrLink = mega.querySelector('.ds-srv-trigger.active .ds-srv-trigger-link');
            resetMegaSelection();
            if (actTrLink) actTrLink.focus();
          }
        }
      });
    }

    triggers.forEach((tr) => {
      tr.setAttribute('aria-expanded', 'false');
      tr.addEventListener('mouseenter', () => activateServicePane(tr.dataset.srv));
      tr.addEventListener('focusin', () => activateServicePane(tr.dataset.srv));
      const trLink = tr.querySelector('.ds-srv-trigger-link');
      if (trLink) {
        trLink.addEventListener('click', (e) => {
          const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
          if (isTouch && !tr.classList.contains('active')) {
            e.preventDefault();
            e.stopPropagation();
            if (parentDropdown) parentDropdown.classList.add('open');
            activateServicePane(tr.dataset.srv);
          }
        });
      }
      const caretBtn = tr.querySelector('.ds-srv-caret-btn');
      if (caretBtn) {
        caretBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (parentDropdown) parentDropdown.classList.add('open');
          activateServicePane(tr.dataset.srv);
        });
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-parent')) {
      document.querySelectorAll('.ds-services-mega').forEach((mega) => {
        mega.classList.remove('ds-mega--has-col2', 'ds-mega--has-col3');
        mega.querySelectorAll('.ds-srv-trigger.active').forEach((t) => t.classList.remove('active'));
        mega.querySelectorAll('.ds-sub-pane.active').forEach((p) => p.classList.remove('active'));
      });
    }
  });

  // Tab switcher for merged specialization blocks inside consolidated Pillar & Sub-pages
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
