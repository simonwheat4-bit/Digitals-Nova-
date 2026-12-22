/**
 * DigitalSnove — Global Pricing Renderer, Cost Calculator & Non-PII Conversion Telemetry
 * Reads window.DIGITALSNOVE_PRICING_CONFIG (js/pricing-config.js).
 */
(function (global, doc) {
  'use strict';

  var seenSectionViews = {};
  var calcStarted = false;
  var calcDebounce = null;

  function trackEvent(eventName, params) {
    try {
      var cleanParams = {};
      if (params && typeof params === 'object') {
        Object.keys(params).forEach(function (k) {
          // Enforce zero PII in analytics telemetry
          if (!/email|phone|name|mobile|address|company/i.test(k)) {
            cleanParams[k] = params[k];
          }
        });
      }
      cleanParams.page_path = (global.location && global.location.pathname) || '/';
      if (Array.isArray(global.dataLayer)) {
        global.dataLayer.push(Object.assign({ event: eventName }, cleanParams));
      }
      if (typeof global.gtag === 'function') {
        global.gtag('event', eventName, cleanParams);
      }
    } catch (_) {}
  }

  global.dsTrackPricingEvent = trackEvent;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatUsd(num) {
    return '$' + Number(num || 0).toLocaleString('en-US');
  }

  function buildQuoteUrl(slug, svc, plan, extraReqs, extraAddons, estimatedBudget) {
    var params = new URLSearchParams();
    params.set('service', svc.quoteKey || 'web-development');
    params.set('serviceName', svc.name);
    params.set('package', plan.name);
    params.set('billing', plan.billing || 'Scoped Proposal');
    params.set('budget', estimatedBudget || (plan.price + (plan.period || '')));
    if (extraAddons) params.set('addons', extraAddons);
    if (extraReqs) params.set('requirements', extraReqs);
    params.set('source', slug || global.location.pathname);
    return '/quote?' + params.toString();
  }

  function renderPricingSection(container, slug, cfg) {
    var svc = cfg.services[slug];
    if (!svc || !svc.plans) return;

    var sourcePage = slug;
    var cardsHtml = svc.plans.map(function (plan) {
      var isFeat = Boolean(plan.featured);
      var quoteHref = buildQuoteUrl(sourcePage, svc, plan);
      var deliverablesHtml = (plan.deliverables || []).map(function (d) {
        return '<li><span class="ds-pr-check" aria-hidden="true">&#10003;</span><span>' + esc(d) + '</span></li>';
      }).join('');

      return (
        '<article class="ds-pricing-card' + (isFeat ? ' ds-pricing-card--featured' : '') + '">' +
          '<div class="ds-pr-card-top">' +
            '<span class="ds-pr-tier-badge">' + esc(isFeat ? 'Recommended Balance' : (plan.isCustom ? 'Scoped Engagement' : 'Service Package')) + '</span>' +
            '<h3>' + esc(plan.name) + '</h3>' +
            '<p class="ds-pr-sub">' + esc(plan.subtitle) + '</p>' +
            '<div class="ds-pr-price-row">' +
              '<span class="ds-pr-price">' + esc(plan.price) + '</span>' +
              (plan.period ? '<span class="ds-pr-period">' + esc(plan.period) + '</span>' : '') +
            '</div>' +
            '<div class="ds-pr-billing">' + esc(plan.billing) + '</div>' +
            '<div class="ds-pr-meta-row">' +
              (plan.timeline ? '<span>&#9201; Timeline: <strong>' + esc(plan.timeline) + '</strong></span>' : '') +
              (plan.support ? '<span>&#128737; Support: <strong>' + esc(plan.support) + '</strong></span>' : '') +
            '</div>' +
          '</div>' +
          '<ul class="ds-pr-list">' + deliverablesHtml + '</ul>' +
          (plan.scopeLimit ? '<p class="ds-pr-limit"><strong>Scope Limit:</strong> ' + esc(plan.scopeLimit) + '</p>' : '') +
          '<a href="' + esc(quoteHref) + '" class="ds-pr-cta ' + (isFeat ? 'btn-primary' : 'btn-outline') + '" ' +
             'data-ds-plan="' + esc(plan.name) + '" ' +
             'data-ds-service="' + esc(svc.name) + '" ' +
             'data-ds-billing="' + esc(plan.billing) + '" ' +
             'data-ds-custom="' + (plan.isCustom ? '1' : '0') + '">' +
            esc(plan.cta || 'Select Plan') + ' &rarr;' +
          '</a>' +
        '</article>'
      );
    }).join('');

    var html =
      '<div class="ds-pricing-wrap">' +
        '<div class="ds-pricing-head">' +
          '<span class="eyebrow ds-pr-eyebrow">TRANSPARENT USD PRICING &amp; SCOPES</span>' +
          '<h2>' + esc(svc.name) + ' Packages &amp; Engagement Options</h2>' +
          '<p>' + esc(svc.billingSummary || cfg.disclaimer) + '</p>' +
        '</div>' +
        '<div class="ds-pricing-grid">' + cardsHtml + '</div>' +
        (svc.showCalculator ? '<div id="calculator" class="ds-calc-mount" data-calc-slug="' + esc(slug) + '"></div>' : '') +
        '<p class="ds-pricing-disclaimer">' + esc(svc.note || cfg.disclaimer) + '</p>' +
      '</div>';

    container.innerHTML = html;

    // Bind plan click analytics & same-page form prefill when form exists (#lead / #brief)
    container.querySelectorAll('.ds-pr-cta').forEach(function (cta) {
      cta.addEventListener('click', function () {
        var isCustom = cta.dataset.dsCustom === '1';
        trackEvent(isCustom ? 'custom_quote_click' : 'pricing_plan_click', {
          service_slug: slug,
          service_name: cta.dataset.dsService,
          package_name: cta.dataset.dsPlan,
          billing_model: cta.dataset.dsBilling
        });
      });
    });

    // Mount calculator if enabled for this service
    var calcMount = container.querySelector('.ds-calc-mount');
    if (calcMount) {
      renderCalculator(calcMount, slug, cfg);
    }

    // Track pricing_section_view once per viewport entry
    if ('IntersectionObserver' in global && !seenSectionViews[slug]) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !seenSectionViews[slug]) {
            seenSectionViews[slug] = true;
            trackEvent('pricing_section_view', { service_slug: slug, service_name: svc.name });
            obs.disconnect();
          }
        });
      }, { threshold: 0.25 });
      obs.observe(container);
    }
  }

  function optionHtml(list, selectedId) {
    return list.map(function (item) {
      return '<option value="' + esc(item.id) + '"' + (item.id === selectedId ? ' selected' : '') + '>' + esc(item.label) + '</option>';
    }).join('');
  }

  function findOpt(list, id) {
    return list.find(function (x) { return x.id === id; }) || list[0];
  }

  function renderCalculator(mount, slug, cfg) {
    var calc = cfg.calculator;
    var svc = (cfg.services && cfg.services[slug]) || { name: 'Web Project', quoteKey: 'web-development' };
    var presetType = svc.calcPresetType || 'corporate';

    mount.innerHTML =
      '<div class="ds-calc-card" id="ds-project-calculator">' +
        '<div class="ds-calc-top">' +
          '<div>' +
            '<span class="ds-pr-tier-badge">INTERACTIVE INVESTMENT ESTIMATOR</span>' +
            '<h3>Website &amp; Project Cost Calculator</h3>' +
            '<p>Configure your project size, design depth, integrations, and optional recurring care. Complex systems automatically route to custom scoping.</p>' +
          '</div>' +
          '<button type="button" class="btn-outline ds-calc-reset" id="dsCalcResetBtn">Reset Defaults</button>' +
        '</div>' +
        '<div class="ds-calc-grid">' +
          '<label class="ds-calc-field"><span>1. Website Type</span><select id="dsCalcType">' + optionHtml(calc.websiteTypes, presetType) + '</select></label>' +
          '<label class="ds-calc-field"><span>2. Number of Pages</span><select id="dsCalcPages">' + optionHtml(calc.pageTiers, 'p5') + '</select></label>' +
          '<label class="ds-calc-field"><span>3. Design Complexity</span><select id="dsCalcDesign">' + optionHtml(calc.designLevels, 'standard') + '</select></label>' +
          '<label class="ds-calc-field"><span>4. CMS Requirements</span><select id="dsCalcCms">' + optionHtml(calc.cmsOptions, presetType === 'wordpress' ? 'cms' : 'none') + '</select></label>' +
          '<label class="ds-calc-field"><span>5. eCommerce Functionality</span><select id="dsCalcEcom">' + optionHtml(calc.ecomOptions, presetType === 'ecommerce' ? 'std_ecom' : 'no_ecom') + '</select></label>' +
          '<label class="ds-calc-field"><span>6. Product Quantity (SKUs)</span><select id="dsCalcSkus">' + optionHtml(calc.productCounts, presetType === 'ecommerce' ? 'sku_50' : 'sku_na') + '</select></label>' +
          '<label class="ds-calc-field"><span>7. API &amp; CRM Integrations</span><select id="dsCalcApi">' + optionHtml(calc.integrations, 'int_none') + '</select></label>' +
          '<label class="ds-calc-field"><span>8. Custom Functionality</span><select id="dsCalcFeat">' + optionHtml(calc.customFeatures, presetType === 'webapp' ? 'feat_portal' : 'feat_std') + '</select></label>' +
          '<label class="ds-calc-field"><span>9. Multilingual Setup</span><select id="dsCalcLang">' + optionHtml(calc.multilingual, 'lang_1') + '</select></label>' +
          '<label class="ds-calc-field"><span>10. Content &amp; Copywriting</span><select id="dsCalcCopy">' + optionHtml(calc.contentNeeds, 'copy_client') + '</select></label>' +
          '<label class="ds-calc-field"><span>11. Maintenance &amp; Support</span><select id="dsCalcMaint">' + optionHtml(calc.maintenancePlans, 'maint_none') + '</select></label>' +
          '<label class="ds-calc-field"><span>12. Optional SEO Add-On</span><select id="dsCalcSeo">' + optionHtml(calc.seoAddons, 'seo_none') + '</select></label>' +
        '</div>' +
        '<div class="ds-calc-result-bar">' +
          '<div class="ds-calc-outputs">' +
            '<div class="ds-calc-metric">' +
              '<small>Estimated One-Time Development</small>' +
              '<output id="dsCalcOneTimeOut" aria-live="polite">$499</output>' +
            '</div>' +
            '<div class="ds-calc-metric">' +
              '<small>Estimated Recurring Monthly</small>' +
              '<output id="dsCalcMonthlyOut" aria-live="polite">$0/mo</output>' +
            '</div>' +
          '</div>' +
          '<div class="ds-calc-actions">' +
            '<button type="button" class="btn-outline ds-calc-copy-btn" id="dsCalcCopyBtn">Copy Estimate</button>' +
            '<a href="/quote" class="btn-primary ds-calc-quote-btn" id="dsCalcQuoteBtn">Request Scoped Quote &rarr;</a>' +
          '</div>' +
        '</div>' +
        '<p class="ds-calc-disclaimer" id="dsCalcStatusNote">Indicative USD estimate, subject to written scope approval. Third-party licenses, domain, and paid hosting are excluded.</p>' +
      '</div>';

    var ids = [
      'dsCalcType', 'dsCalcPages', 'dsCalcDesign', 'dsCalcCms',
      'dsCalcEcom', 'dsCalcSkus', 'dsCalcApi', 'dsCalcFeat',
      'dsCalcLang', 'dsCalcCopy', 'dsCalcMaint', 'dsCalcSeo'
    ];

    function computeAndRender(userInitiated) {
      var wType = findOpt(calc.websiteTypes, doc.getElementById('dsCalcType').value);
      var pages = findOpt(calc.pageTiers, doc.getElementById('dsCalcPages').value);
      var design = findOpt(calc.designLevels, doc.getElementById('dsCalcDesign').value);
      var cms = findOpt(calc.cmsOptions, doc.getElementById('dsCalcCms').value);
      var ecom = findOpt(calc.ecomOptions, doc.getElementById('dsCalcEcom').value);
      var skus = findOpt(calc.productCounts, doc.getElementById('dsCalcSkus').value);
      var api = findOpt(calc.integrations, doc.getElementById('dsCalcApi').value);
      var feat = findOpt(calc.customFeatures, doc.getElementById('dsCalcFeat').value);
      var lang = findOpt(calc.multilingual, doc.getElementById('dsCalcLang').value);
      var copy = findOpt(calc.contentNeeds, doc.getElementById('dsCalcCopy').value);
      var maint = findOpt(calc.maintenancePlans, doc.getElementById('dsCalcMaint').value);
      var seo = findOpt(calc.seoAddons, doc.getElementById('dsCalcSeo').value);

      var needsCustom = Boolean(
        wType.customOnly || pages.customOnly || design.customOnly ||
        cms.customOnly || ecom.customOnly || skus.customOnly || api.customOnly || feat.customOnly
      );

      var oneTimeTotal = Math.max(
        249,
        wType.baseAdd + pages.price + design.price + cms.price + ecom.price + skus.price + api.price + lang.price + copy.price + (seo.oneTime || 0)
      );
      var monthlyTotal = (maint.monthly || 0) + (seo.monthly || 0);

      var oneTimeText = needsCustom ? 'Custom Quote (Discovery)' : formatUsd(oneTimeTotal);
      var monthlyText = monthlyTotal > 0 ? (formatUsd(monthlyTotal) + '/mo') : '$0/mo';

      doc.getElementById('dsCalcOneTimeOut').textContent = oneTimeText;
      doc.getElementById('dsCalcMonthlyOut').textContent = monthlyText;

      var statusNote = doc.getElementById('dsCalcStatusNote');
      if (needsCustom) {
        statusNote.textContent = 'Complex architecture, custom workflows, or large SKU scope detected — routed automatically to Custom Quote after technical discovery.';
      } else {
        statusNote.textContent = 'Indicative USD estimate, subject to written scope approval. Third-party licenses, domain, and paid hosting are excluded.';
      }

      var summaryLines = [
        'Website Type: ' + wType.label,
        'Pages: ' + pages.label,
        'Design: ' + design.label,
        'CMS: ' + cms.label,
        'eCommerce: ' + ecom.label + ' (' + skus.label + ')',
        'Integrations: ' + api.label,
        'Functionality: ' + feat.label,
        'Multilingual: ' + lang.label,
        'Content: ' + copy.label,
        'Maintenance: ' + maint.label,
        'SEO Add-On: ' + seo.label,
        'Estimated One-Time: ' + oneTimeText,
        'Estimated Monthly: ' + monthlyText
      ];

      var addons = [];
      if (maint.monthly > 0) addons.push(maint.label);
      if (seo.oneTime > 0 || seo.monthly > 0) addons.push(seo.label);

      var quoteUrl = buildQuoteUrl(
        slug,
        svc,
        {
          name: needsCustom ? 'Custom Architecture Scope' : 'Calculated Project Estimate',
          billing: monthlyTotal > 0 ? 'One-Time + Monthly Add-Ons' : 'One-Time Project',
          price: oneTimeText,
          period: monthlyTotal > 0 ? (' + ' + monthlyText) : ''
        },
        summaryLines.join(' | '),
        addons.join(', '),
        oneTimeText + (monthlyTotal > 0 ? (' + ' + monthlyText) : '')
      );

      var qBtn = doc.getElementById('dsCalcQuoteBtn');
      if (qBtn) {
        qBtn.setAttribute('href', quoteUrl);
        qBtn.dataset.summaryText = summaryLines.join('\n');
        qBtn.dataset.customFlag = needsCustom ? '1' : '0';
      }

      var copyBtn = doc.getElementById('dsCalcCopyBtn');
      if (copyBtn) {
        copyBtn.onclick = function () {
          var fullText = 'DigitalSnove Project Estimate\n' + summaryLines.join('\n') + '\n(Indicative USD estimate subject to written scope approval.)';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullText).then(function () {
              copyBtn.textContent = 'Copied Estimate ✓';
              setTimeout(function () { copyBtn.textContent = 'Copy Estimate'; }, 2200);
            }).catch(function () {});
          }
          trackEvent('calculator_complete', {
            service_slug: slug,
            custom_routed: needsCustom,
            has_monthly: monthlyTotal > 0
          });
        };
      }

      if (userInitiated) {
        if (!calcStarted) {
          calcStarted = true;
          trackEvent('calculator_start', { service_slug: slug });
        }
        clearTimeout(calcDebounce);
        calcDebounce = setTimeout(function () {
          trackEvent('calculator_complete', {
            service_slug: slug,
            custom_routed: needsCustom,
            has_monthly: monthlyTotal > 0
          });
        }, 450);
      }
    }

    ids.forEach(function (id) {
      var el = doc.getElementById(id);
      if (el) {
        el.addEventListener('change', function () { computeAndRender(true); });
      }
    });

    var resetBtn = doc.getElementById('dsCalcResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        doc.getElementById('dsCalcType').value = presetType;
        doc.getElementById('dsCalcPages').value = 'p5';
        doc.getElementById('dsCalcDesign').value = 'standard';
        doc.getElementById('dsCalcCms').value = presetType === 'wordpress' ? 'cms' : 'none';
        doc.getElementById('dsCalcEcom').value = presetType === 'ecommerce' ? 'std_ecom' : 'no_ecom';
        doc.getElementById('dsCalcSkus').value = presetType === 'ecommerce' ? 'sku_50' : 'sku_na';
        doc.getElementById('dsCalcApi').value = 'int_none';
        doc.getElementById('dsCalcFeat').value = presetType === 'webapp' ? 'feat_portal' : 'feat_std';
        doc.getElementById('dsCalcLang').value = 'lang_1';
        doc.getElementById('dsCalcCopy').value = 'copy_client';
        doc.getElementById('dsCalcMaint').value = 'maint_none';
        doc.getElementById('dsCalcSeo').value = 'seo_none';
        computeAndRender(true);
      });
    }

    var quoteBtnEl = doc.getElementById('dsCalcQuoteBtn');
    if (quoteBtnEl) {
      quoteBtnEl.addEventListener('click', function () {
        var isCustom = quoteBtnEl.dataset.customFlag === '1';
        trackEvent(isCustom ? 'custom_quote_click' : 'pricing_plan_click', {
          service_slug: slug,
          source_tool: 'project_calculator'
        });
      });
    }

    computeAndRender(false);
  }

  var CANONICAL_SERVICE_URLS = {
    'service-seo': '/services/seo/',
    'service-technical-seo': '/services/seo/technical-seo/',
    'service-ecommerce-seo': '/services/seo/ecommerce-seo/',
    'service-local-seo': '/services/seo/local-seo/',
    'service-ai-search-optimization': '/services/seo/aeo-geo/',
    'service-on-page-seo': '/services/seo/',
    'service-content-seo': '/services/seo/',
    'service-off-page-seo': '/services/seo/',
    'service-international-seo': '/services/seo/',
    'service-seo-audit-analytics': '/services/seo/',
    'service-web-development': '/services/web-development/',
    'service-wordpress-development': '/services/web-development/wordpress-cms/',
    'service-web-applications': '/services/web-development/web-apps-portals/',
    'service-website-maintenance': '/services/web-development/core-web-vitals/',
    'service-corporate-websites': '/services/web-development/',
    'service-landing-page-development': '/services/web-development/',
    'service-ui-ux-design': '/services/web-development/',
    'service-ecommerce': '/services/ecommerce/',
    'service-shopify-development': '/services/ecommerce/shopify/',
    'service-woocommerce-development': '/services/ecommerce/woocommerce-cro/',
    'service-checkout-optimization': '/services/ecommerce/',
    'service-mobile-commerce': '/services/ecommerce/',
    'service-global-commerce': '/services/ecommerce/',
    'service-ai-automation': '/services/ai-automation/',
    'service-digital-marketing': '/services/paid-ads/',
    'service-google-ads': '/services/paid-ads/google-ads/',
    'service-meta-ads': '/services/paid-ads/meta-ads/',
    'service-cro': '/services/paid-ads/',
    'service-analytics-attribution': '/services/paid-ads/',
    'service-graphic-design': '/services/branding-content/',
    'service-content-creation': '/services/branding-content/',
    'service-logo-design': '/services/branding-content/logo-identity-packaging/',
    'service-packaging-design': '/services/branding-content/logo-identity-packaging/',
    'service-website-copywriting': '/services/branding-content/conversion-copy-content/',
    'service-seo-content-writing': '/services/branding-content/conversion-copy-content/',
    'service-email-copywriting': '/services/branding-content/conversion-copy-content/',
    'service-social-media-design': '/services/branding-content/',
    'service-advertising-creatives': '/services/branding-content/',
    'service-print-design': '/services/branding-content/',
    'service-pitch-deck-design': '/services/branding-content/',
    'service-ad-copywriting': '/services/branding-content/',
    'service-video-scriptwriting': '/services/branding-content/',
    'service-case-study-writing': '/services/branding-content/'
  };

  function getCanonicalScopeUrl(slug, svc) {
    return (svc && svc.canonicalUrl) || CANONICAL_SERVICE_URLS[slug] || '/services';
  }

  function renderPricingCatalog(catalogEl, cfg) {
    var categories = ['All', 'Web Development', 'SEO Services', 'Digital Marketing & Ads', 'Design & Branding', 'E-Commerce Solutions', 'Content Creation', 'AI Tools & Automation'];
    var activeCat = 'All';

    var MERGED_HIDDEN = {
      'service-on-page-seo': true, 'service-content-seo': true, 'service-off-page-seo': true, 'service-international-seo': true, 'service-seo-audit-analytics': true,
      'service-corporate-websites': true, 'service-landing-page-development': true, 'service-ui-ux-design': true,
      'service-checkout-optimization': true, 'service-mobile-commerce': true, 'service-global-commerce': true,
      'service-digital-marketing': true, 'service-cro': true, 'service-analytics-attribution': true,
      'service-content-creation': true, 'service-packaging-design': true, 'service-seo-content-writing': true, 'service-email-copywriting': true,
      'service-social-media-design': true, 'service-advertising-creatives': true, 'service-print-design': true, 'service-pitch-deck-design': true,
      'service-ad-copywriting': true, 'service-video-scriptwriting': true, 'service-case-study-writing': true
    };

    function draw() {
      var entries = Object.keys(cfg.services).map(function (slug) {
        return { slug: slug, svc: cfg.services[slug] };
      }).filter(function (entry) {
        return !MERGED_HIDDEN[entry.slug] && (activeCat === 'All' || entry.svc.category === activeCat);
      });

      var filterHtml = categories.map(function (c) {
        return '<button type="button" class="filter-btn' + (activeCat === c ? ' active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
      }).join('');

      var cardsHtml = entries.map(function (entry) {
        var svc = entry.svc;
        var rows = (svc.plans || []).map(function (p) {
          return (
            '<div class="ds-cat-tier-row">' +
              '<span><strong>' + esc(p.name) + '</strong></span>' +
              '<span class="ds-cat-tier-price">' + esc(p.price + (p.period || '')) + '</span>' +
            '</div>'
          );
        }).join('');
        var firstPlan = (svc.plans && svc.plans[1]) || (svc.plans && svc.plans[0]) || { name: 'Custom Scope', price: 'Custom Quote', billing: 'Scoped Proposal' };
        var qUrl = buildQuoteUrl(entry.slug, svc, firstPlan);
        var scopeUrl = getCanonicalScopeUrl(entry.slug, svc);

        return (
          '<article class="service-card ds-catalog-card">' +
            '<div>' +
              '<div class="card-header-flex">' +
                '<span class="card-num-badge">' + esc(svc.category) + '</span>' +
              '</div>' +
              '<h3>' + esc(svc.name) + '</h3>' +
              '<p class="card-desc">' + esc(svc.billingSummary || 'Scoped project & retainer options') + '</p>' +
              '<div class="ds-cat-tiers">' + rows + '</div>' +
            '</div>' +
            '<div class="card-footer" style="margin-top:16px;padding-top:14px;border-top:1px solid #E2E8F0;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
              '<a href="' + esc(scopeUrl) + '#pricing" class="card-link">View Full Scope &rarr;</a>' +
              '<a href="' + esc(qUrl) + '" class="btn-outline" style="padding:7px 14px;font-size:12px;">Request Quote</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      catalogEl.innerHTML =
        '<div class="filter-bar" style="justify-content:center;margin-bottom:32px;display:flex;flex-wrap:wrap;gap:10px;">' + filterHtml + '</div>' +
        '<div class="services-grid ds-catalog-grid">' + cardsHtml + '</div>';

      catalogEl.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = btn.dataset.cat;
          draw();
        });
      });
    }

    draw();
  }

  function hydrateWithOptionalBackendOverrides(cfg, cb) {
    // Allow admin overrides from /api/sync.php?action=get_pricing_plans (if agencyServices object exists)
    try {
      fetch('/api/sync.php?action=get_pricing_plans', { method: 'GET', cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          var changed = false;
          if (data && data.agencyServices && typeof data.agencyServices === 'object') {
            Object.keys(data.agencyServices).forEach(function (slug) {
              if (cfg.services[slug] && data.agencyServices[slug].plans) {
                cfg.services[slug].plans = data.agencyServices[slug].plans;
                changed = true;
              }
            });
          }
          if (changed) cb(cfg);
        })
        .catch(function () {});
    } catch (_) {}
  }

  doc.addEventListener('DOMContentLoaded', function () {
    var cfg = global.DIGITALSNOVE_PRICING_CONFIG;
    if (!cfg) return;

    function initAll(activeCfg) {
      doc.querySelectorAll('[data-pricing-slug]').forEach(function (el) {
        renderPricingSection(el, el.getAttribute('data-pricing-slug'), activeCfg);
      });
      doc.querySelectorAll('[data-calculator-for]').forEach(function (el) {
        renderCalculator(el, el.getAttribute('data-calculator-for'), activeCfg);
      });
      var catEl = doc.querySelector('[data-pricing-catalog]');
      if (catEl) {
        renderPricingCatalog(catEl, activeCfg);
      }
    }

    // Immediate sync render first (zero layout shift / works offline too)
    initAll(cfg);
    // Optional background hydration only if backend overrides exist
    if (global.location && global.location.protocol.indexOf('http') === 0) {
      hydrateWithOptionalBackendOverrides(cfg, initAll);
    }
  });
})(window, document);
