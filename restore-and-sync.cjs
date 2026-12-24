const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Export verified pricing catalog JSON for PHP backend & NOVA AI package comparison API
try {
  const pricingJsPath = path.join(__dirname, 'js', 'pricing-config.js');
  if (fs.existsSync(pricingJsPath)) {
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(pricingJsPath, 'utf8'), sb);
    if (sb.window.DIGITALSNOVE_PRICING_CONFIG && sb.window.DIGITALSNOVE_PRICING_CONFIG.services) {
      fs.writeFileSync(
        path.join(__dirname, 'api', 'pricing-catalog.json'),
        JSON.stringify(sb.window.DIGITALSNOVE_PRICING_CONFIG, null, 2),
        'utf8'
      );
      console.log('✓ Exported verified api/pricing-catalog.json from js/pricing-config.js');
    }
  }
} catch (e) {
  console.warn('Pricing catalog export warning:', e.message);
}

// Keep RankPulse Knowledge Engine synced from single canonical source into api/rankpulse/
try {
  const rpSrc = path.join(__dirname, 'rankpulse-backend', 'knowledge', 'google_seo_rules.json');
  const rpDstDir = path.join(__dirname, 'api', 'rankpulse');
  if (fs.existsSync(rpSrc)) {
    fs.mkdirSync(rpDstDir, { recursive: true });
    fs.copyFileSync(rpSrc, path.join(rpDstDir, 'google_seo_rules.json'));
    console.log('✓ Synced canonical google_seo_rules.json to api/rankpulse/');
  }
} catch (e) {
  console.warn('RankPulse rules sync warning:', e.message);
}

// Keep portal/api PHP files mirrored from root api/
['bootstrap.php', 'sync.php', 'nova-core.php', 'nova-ai.php', 'nova-saas-db.php', 'nova-saas-crawler.php', 'nova-saas-installer.php', 'nova-saas.php', 'pricing-catalog.json'].forEach(apiFile => {
  const srcApi = path.join(__dirname, 'api', apiFile);
  const dstApi = path.join(__dirname, 'portal', 'api', apiFile);
  if (fs.existsSync(srcApi) && fs.existsSync(path.join(__dirname, 'portal', 'api'))) {
    fs.copyFileSync(srcApi, dstApi);
  }
});

// Ensure download packages and sector pages are freshly generated
if (fs.existsSync(path.join(__dirname, 'generate_download_packages.cjs'))) {
  try { require('./generate_download_packages.cjs'); } catch(e) { console.warn(e); }
}
if (fs.existsSync(path.join(__dirname, 'build_all_sector_pages.cjs'))) {
  try { require('./build_all_sector_pages.cjs'); } catch(e) { console.warn(e); }
}

function copyFolderRecursiveSync(source, target) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  if (fs.lstatSync(source).isDirectory()) {
    const files = fs.readdirSync(source);
    files.forEach((file) => {
      if (file.includes('.pre_master.bak')) return;
      const curSource = path.join(source, file);
      const curTarget = path.join(target, file);
      const normSource = source.replace(/\\/g, '/');
      if (fs.lstatSync(curSource).isDirectory()) {
        if ((file === 'assets' || file === 'portal') && (normSource.endsWith('portal/assets') || normSource.endsWith('assets'))) return;
        copyFolderRecursiveSync(curSource, curTarget);
      } else {
        fs.copyFileSync(curSource, curTarget);
      }
    });
  }
}

console.log('--- 1. Syncing Authoritative Homepage (index.html -> netlify-live.html) ---');
if (fs.existsSync('index.html')) {
  fs.copyFileSync('index.html', 'netlify-live.html');
  console.log('✓ Synced index.html -> netlify-live.html');
}

console.log('--- 2. Synchronizing to digitalsnove-hostinger-cpanel, public, and dist ---');
const targetDirectories = ['digitalsnove-hostinger-cpanel', 'public', 'dist'];

targetDirectories.forEach(destDir => {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  // Remove legacy retired directories and root HTML files from destDir
  const retiredDirs = [
    'tools/seo-auditor', 'pos', 'assets/assets', 'assets/portal', 'portal/assets/assets', 'portal/assets/portal',
    'services/seo/technical-seo', 'services/seo/ecommerce-seo', 'services/seo/local-seo', 'services/seo/aeo-geo',
    'services/web-development/wordpress-cms', 'services/web-development/web-apps-portals', 'services/web-development/core-web-vitals',
    'services/ecommerce/shopify', 'services/ecommerce/woocommerce-cro',
    'services/ai-automation/workflow-automation', 'services/ai-automation/nova-ai',
    'services/paid-ads/google-ads', 'services/paid-ads/meta-ads',
    'services/branding-content/logo-identity-packaging', 'services/branding-content/conversion-copy-content'
  ];
  retiredDirs.forEach(rd => {
    const p = path.join(destDir, rd);
    if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
  });
  if (fs.existsSync(path.join(destDir, 'tools', 'index.html'))) {
    try { fs.unlinkSync(path.join(destDir, 'tools', 'index.html')); } catch (_) {}
  }
  fs.readdirSync(destDir).forEach(f => {
    if (/^(service-.*|clinics|restaurants|pharmacy|retail|nova-ai|about|portfolio|contact|quote|pricing|blog|services|cloud-pos-saas|privacy-policy|terms-conditions)\.html$/i.test(f) && !fs.existsSync(f)) {
      try { fs.unlinkSync(path.join(destDir, f)); } catch (_) {}
    }
  });

  // Copy root HTML files
  const rootFiles = fs.readdirSync('.');
  rootFiles.forEach(file => {
    const ROOT_ALLOW = new Set(['sitemap.xml', 'robots.txt', 'style.css', 'sw.js', 'manifest.json', 'favicon.ico', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']);
    if ((file.endsWith('.html') && file !== 'netlify-live.html') || ROOT_ALLOW.has(file)) {
      fs.copyFileSync(file, path.join(destDir, file));
    }
  });

  // Copy folders: css, js, assets, portal, api, downloads
  ['downloads', 'portal/downloads'].forEach(dl => {
    const destDl = path.join(destDir, dl);
    if (fs.existsSync(destDl)) {
      fs.readdirSync(destDl).forEach(f => {
        if (f.endsWith('.apk')) {
          try { fs.unlinkSync(path.join(destDl, f)); } catch (_) {}
        }
      });
    }
  });
  ['css', 'js', 'assets', 'portal', 'api', 'downloads', 'nova', 'nova-ai', 'integrations', 'tools', 'services', 'products', 'case-studies', 'about', 'contact', 'blog', 'privacy-policy', 'terms', 'sitemap', 'admin'].forEach(folder => {
    if (fs.existsSync(folder)) {
      copyFolderRecursiveSync(folder, path.join(destDir, folder));
    }
  });

  console.log(`✓ Synchronized root files and assets to: ${destDir}`);
});

// Also copy portal build assets to root assets/ so both ./assets/ and /assets/ resolve
if (fs.existsSync('portal/assets')) {
  copyFolderRecursiveSync('portal/assets', 'assets');
  targetDirectories.forEach(d => {
    copyFolderRecursiveSync('portal/assets', path.join(d, 'assets'));
  });
  console.log('✓ Synced portal JS/CSS chunks to assets/ directory');
}

console.log('--- 3. Writing Bulletproof 301 Redirects & Configs ---');
const redirectRules = `# NOVA Studio & SaaS App Routes (Before /nova-ai 301!)
/nova-ai/studio     /nova-ai/studio/index.html 200
/nova-ai/studio/*   /nova-ai/studio/index.html 200

# Consolidated Single-Hop 301 Redirects
/services  /services/seo/  301!
/services/  /services/seo/  301!
/services.html  /services/seo/  301!
/service-digital-marketing  /services/paid-ads/  301!
/service-digital-marketing/  /services/paid-ads/  301!
/service-digital-marketing.html  /services/paid-ads/  301!
/pricing  /services/web-development/  301!
/pricing/  /services/web-development/  301!
/pricing.html  /services/web-development/  301!
/services/seo/technical-seo  /services/seo/  301!
/services/seo/technical-seo/  /services/seo/  301!
/services/seo/technical-seo.html  /services/seo/  301!
/services/seo/ecommerce-seo  /services/seo/  301!
/services/seo/ecommerce-seo/  /services/seo/  301!
/services/seo/ecommerce-seo.html  /services/seo/  301!
/services/seo/local-seo  /services/seo/  301!
/services/seo/local-seo/  /services/seo/  301!
/services/seo/local-seo.html  /services/seo/  301!
/services/seo/aeo-geo  /services/seo/  301!
/services/seo/aeo-geo/  /services/seo/  301!
/services/seo/aeo-geo.html  /services/seo/  301!
/service-seo  /services/seo/  301!
/service-seo/  /services/seo/  301!
/service-seo.html  /services/seo/  301!
/service-technical-seo  /services/seo/  301!
/service-technical-seo/  /services/seo/  301!
/service-technical-seo.html  /services/seo/  301!
/service-ecommerce-seo  /services/seo/  301!
/service-ecommerce-seo/  /services/seo/  301!
/service-ecommerce-seo.html  /services/seo/  301!
/service-local-seo  /services/seo/  301!
/service-local-seo/  /services/seo/  301!
/service-local-seo.html  /services/seo/  301!
/service-ai-search-optimization  /services/seo/  301!
/service-ai-search-optimization/  /services/seo/  301!
/service-ai-search-optimization.html  /services/seo/  301!
/service-on-page-seo  /services/seo/  301!
/service-on-page-seo/  /services/seo/  301!
/service-on-page-seo.html  /services/seo/  301!
/service-off-page-seo  /services/seo/  301!
/service-off-page-seo/  /services/seo/  301!
/service-off-page-seo.html  /services/seo/  301!
/service-content-seo  /services/seo/  301!
/service-content-seo/  /services/seo/  301!
/service-content-seo.html  /services/seo/  301!
/service-international-seo  /services/seo/  301!
/service-international-seo/  /services/seo/  301!
/service-international-seo.html  /services/seo/  301!
/service-seo-audit-analytics  /services/seo/  301!
/service-seo-audit-analytics/  /services/seo/  301!
/service-seo-audit-analytics.html  /services/seo/  301!
/services/web-development/wordpress-cms  /services/web-development/  301!
/services/web-development/wordpress-cms/  /services/web-development/  301!
/services/web-development/wordpress-cms.html  /services/web-development/  301!
/services/web-development/web-apps-portals  /services/web-development/  301!
/services/web-development/web-apps-portals/  /services/web-development/  301!
/services/web-development/web-apps-portals.html  /services/web-development/  301!
/services/web-development/core-web-vitals  /services/web-development/  301!
/services/web-development/core-web-vitals/  /services/web-development/  301!
/services/web-development/core-web-vitals.html  /services/web-development/  301!
/service-web-development  /services/web-development/  301!
/service-web-development/  /services/web-development/  301!
/service-web-development.html  /services/web-development/  301!
/service-wordpress-development  /services/web-development/  301!
/service-wordpress-development/  /services/web-development/  301!
/service-wordpress-development.html  /services/web-development/  301!
/service-web-applications  /services/web-development/  301!
/service-web-applications/  /services/web-development/  301!
/service-web-applications.html  /services/web-development/  301!
/service-website-maintenance  /services/web-development/  301!
/service-website-maintenance/  /services/web-development/  301!
/service-website-maintenance.html  /services/web-development/  301!
/service-corporate-websites  /services/web-development/  301!
/service-corporate-websites/  /services/web-development/  301!
/service-corporate-websites.html  /services/web-development/  301!
/service-landing-page-development  /services/web-development/  301!
/service-landing-page-development/  /services/web-development/  301!
/service-landing-page-development.html  /services/web-development/  301!
/service-ui-ux-design  /services/web-development/  301!
/service-ui-ux-design/  /services/web-development/  301!
/service-ui-ux-design.html  /services/web-development/  301!
/services/ecommerce/shopify  /services/ecommerce/  301!
/services/ecommerce/shopify/  /services/ecommerce/  301!
/services/ecommerce/shopify.html  /services/ecommerce/  301!
/services/ecommerce/woocommerce-cro  /services/ecommerce/  301!
/services/ecommerce/woocommerce-cro/  /services/ecommerce/  301!
/services/ecommerce/woocommerce-cro.html  /services/ecommerce/  301!
/service-ecommerce  /services/ecommerce/  301!
/service-ecommerce/  /services/ecommerce/  301!
/service-ecommerce.html  /services/ecommerce/  301!
/service-shopify-development  /services/ecommerce/  301!
/service-shopify-development/  /services/ecommerce/  301!
/service-shopify-development.html  /services/ecommerce/  301!
/service-woocommerce-development  /services/ecommerce/  301!
/service-woocommerce-development/  /services/ecommerce/  301!
/service-woocommerce-development.html  /services/ecommerce/  301!
/service-checkout-optimization  /services/ecommerce/  301!
/service-checkout-optimization/  /services/ecommerce/  301!
/service-checkout-optimization.html  /services/ecommerce/  301!
/service-mobile-commerce  /services/ecommerce/  301!
/service-mobile-commerce/  /services/ecommerce/  301!
/service-mobile-commerce.html  /services/ecommerce/  301!
/service-global-commerce  /services/ecommerce/  301!
/service-global-commerce/  /services/ecommerce/  301!
/service-global-commerce.html  /services/ecommerce/  301!
/services/ai-automation/workflow-automation  /services/ai-automation/  301!
/services/ai-automation/workflow-automation/  /services/ai-automation/  301!
/services/ai-automation/workflow-automation.html  /services/ai-automation/  301!
/services/ai-automation/nova-ai  /services/ai-automation/  301!
/services/ai-automation/nova-ai/  /services/ai-automation/  301!
/services/ai-automation/nova-ai.html  /services/ai-automation/  301!
/service-ai-automation  /services/ai-automation/  301!
/service-ai-automation/  /services/ai-automation/  301!
/service-ai-automation.html  /services/ai-automation/  301!
/nova-ai  /services/ai-automation/  301!
/nova-ai/  /services/ai-automation/  301!
/nova-ai.html  /services/ai-automation/  301!
/nova-ai-for-business  /services/ai-automation/  301!
/nova-ai-for-business/  /services/ai-automation/  301!
/nova-ai-for-business.html  /services/ai-automation/  301!
/ai-sales-assistant  /services/ai-automation/  301!
/ai-sales-assistant/  /services/ai-automation/  301!
/ai-sales-assistant.html  /services/ai-automation/  301!
/ai-chatbot  /services/ai-automation/  301!
/ai-chatbot/  /services/ai-automation/  301!
/ai-chatbot.html  /services/ai-automation/  301!
/ai-tools  /services/ai-automation/  301!
/ai-tools/  /services/ai-automation/  301!
/ai-tools.html  /services/ai-automation/  301!
/service-ai-chatbots  /services/ai-automation/  301!
/service-ai-chatbots/  /services/ai-automation/  301!
/service-ai-chatbots.html  /services/ai-automation/  301!
/services/paid-ads/google-ads  /services/paid-ads/  301!
/services/paid-ads/google-ads/  /services/paid-ads/  301!
/services/paid-ads/google-ads.html  /services/paid-ads/  301!
/services/paid-ads/meta-ads  /services/paid-ads/  301!
/services/paid-ads/meta-ads/  /services/paid-ads/  301!
/services/paid-ads/meta-ads.html  /services/paid-ads/  301!
/service-google-ads  /services/paid-ads/  301!
/service-google-ads/  /services/paid-ads/  301!
/service-google-ads.html  /services/paid-ads/  301!
/service-meta-ads  /services/paid-ads/  301!
/service-meta-ads/  /services/paid-ads/  301!
/service-meta-ads.html  /services/paid-ads/  301!
/service-cro  /services/paid-ads/  301!
/service-cro/  /services/paid-ads/  301!
/service-cro.html  /services/paid-ads/  301!
/service-analytics-attribution  /services/paid-ads/  301!
/service-analytics-attribution/  /services/paid-ads/  301!
/service-analytics-attribution.html  /services/paid-ads/  301!
/services/branding-content/logo-identity-packaging  /services/branding-content/  301!
/services/branding-content/logo-identity-packaging/  /services/branding-content/  301!
/services/branding-content/logo-identity-packaging.html  /services/branding-content/  301!
/services/branding-content/conversion-copy-content  /services/branding-content/  301!
/services/branding-content/conversion-copy-content/  /services/branding-content/  301!
/services/branding-content/conversion-copy-content.html  /services/branding-content/  301!
/service-graphic-design  /services/branding-content/  301!
/service-graphic-design/  /services/branding-content/  301!
/service-graphic-design.html  /services/branding-content/  301!
/service-content-creation  /services/branding-content/  301!
/service-content-creation/  /services/branding-content/  301!
/service-content-creation.html  /services/branding-content/  301!
/service-logo-design  /services/branding-content/  301!
/service-logo-design/  /services/branding-content/  301!
/service-logo-design.html  /services/branding-content/  301!
/service-packaging-design  /services/branding-content/  301!
/service-packaging-design/  /services/branding-content/  301!
/service-packaging-design.html  /services/branding-content/  301!
/service-website-copywriting  /services/branding-content/  301!
/service-website-copywriting/  /services/branding-content/  301!
/service-website-copywriting.html  /services/branding-content/  301!
/service-seo-content-writing  /services/branding-content/  301!
/service-seo-content-writing/  /services/branding-content/  301!
/service-seo-content-writing.html  /services/branding-content/  301!
/service-email-copywriting  /services/branding-content/  301!
/service-email-copywriting/  /services/branding-content/  301!
/service-email-copywriting.html  /services/branding-content/  301!
/service-social-media-design  /services/branding-content/  301!
/service-social-media-design/  /services/branding-content/  301!
/service-social-media-design.html  /services/branding-content/  301!
/service-advertising-creatives  /services/branding-content/  301!
/service-advertising-creatives/  /services/branding-content/  301!
/service-advertising-creatives.html  /services/branding-content/  301!
/service-print-design  /services/branding-content/  301!
/service-print-design/  /services/branding-content/  301!
/service-print-design.html  /services/branding-content/  301!
/service-pitch-deck-design  /services/branding-content/  301!
/service-pitch-deck-design/  /services/branding-content/  301!
/service-pitch-deck-design.html  /services/branding-content/  301!
/service-ad-copywriting  /services/branding-content/  301!
/service-ad-copywriting/  /services/branding-content/  301!
/service-ad-copywriting.html  /services/branding-content/  301!
/service-video-scriptwriting  /services/branding-content/  301!
/service-video-scriptwriting/  /services/branding-content/  301!
/service-video-scriptwriting.html  /services/branding-content/  301!
/service-case-study-writing  /services/branding-content/  301!
/service-case-study-writing/  /services/branding-content/  301!
/service-case-study-writing.html  /services/branding-content/  301!
/tools  /tools/rankpulse-ai/  301!
/tools/  /tools/rankpulse-ai/  301!
/tools.html  /tools/rankpulse-ai/  301!
/tools/seo-auditor  /tools/rankpulse-ai/  301!
/tools/seo-auditor/  /tools/rankpulse-ai/  301!
/tools/seo-auditor.html  /tools/rankpulse-ai/  301!
/cloud-pos-saas  /products/  301!
/cloud-pos-saas/  /products/  301!
/cloud-pos-saas.html  /products/  301!
/pos  /products/  301!
/pos/  /products/  301!
/pos.html  /products/  301!
/products/hms  /products/clinic-management/  301!
/products/hms/  /products/clinic-management/  301!
/products/hms.html  /products/clinic-management/  301!
/pos/clinics-hms  /products/clinic-management/  301!
/pos/clinics-hms/  /products/clinic-management/  301!
/pos/clinics-hms.html  /products/clinic-management/  301!
/clinics  /products/clinic-management/  301!
/clinics/  /products/clinic-management/  301!
/clinics.html  /products/clinic-management/  301!
/clinic  /products/clinic-management/  301!
/clinic/  /products/clinic-management/  301!
/clinic.html  /products/clinic-management/  301!
/pos/restaurants-cafes  /products/restaurant-pos/  301!
/pos/restaurants-cafes/  /products/restaurant-pos/  301!
/pos/restaurants-cafes.html  /products/restaurant-pos/  301!
/restaurants  /products/restaurant-pos/  301!
/restaurants/  /products/restaurant-pos/  301!
/restaurants.html  /products/restaurant-pos/  301!
/restaurant  /products/restaurant-pos/  301!
/restaurant/  /products/restaurant-pos/  301!
/restaurant.html  /products/restaurant-pos/  301!
/pos/pharmacy-medical  /products/pharmacy-pos/  301!
/pos/pharmacy-medical/  /products/pharmacy-pos/  301!
/pos/pharmacy-medical.html  /products/pharmacy-pos/  301!
/pharmacy  /products/pharmacy-pos/  301!
/pharmacy/  /products/pharmacy-pos/  301!
/pharmacy.html  /products/pharmacy-pos/  301!
/pos/retail-mart  /products/cloud-pos/  301!
/pos/retail-mart/  /products/cloud-pos/  301!
/pos/retail-mart.html  /products/cloud-pos/  301!
/retail  /products/cloud-pos/  301!
/retail/  /products/cloud-pos/  301!
/retail.html  /products/cloud-pos/  301!
/portfolio  /case-studies/  301!
/portfolio/  /case-studies/  301!
/portfolio.html  /case-studies/  301!
/quote  /contact/  301!
/quote/  /contact/  301!
/quote.html  /contact/  301!
/terms-conditions  /terms/  301!
/terms-conditions/  /terms/  301!
/terms-conditions.html  /terms/  301!
/tools/seo-auditor/* /tools/rankpulse-ai/ 301!

# Rewrites & App Routes
/admin/rankpulse    /admin/rankpulse/index.html 200
/admin/rankpulse/*  /admin/rankpulse/index.html 200
/admin              /portal/index.html?view=super-admin 200
/admin/*            /portal/index.html?view=super-admin 200
/super-admin        /portal/index.html?view=super-admin 200
/super-admin/*      /portal/index.html?view=super-admin 200
/portal/super-admin /portal/index.html?view=super-admin 200
/portal/admin       /portal/index.html?view=super-admin 200
/api/rankpulse/:route /api/rankpulse.php?route=:route 200
/api/subscription/card-checkout   /api/stripe-checkout.php 200
/api/webhooks/subscription-payment /api/stripe-webhook.php 200
/api/stripe-checkout              /api/stripe-checkout.php 200
/api/stripe-webhook               /api/stripe-webhook.php  200
/portal/*           /portal/index.html      200
`;

fs.writeFileSync('_redirects', redirectRules, 'utf8');
fs.writeFileSync('public/_redirects', redirectRules, 'utf8');
fs.writeFileSync('dist/_redirects', redirectRules, 'utf8');
fs.writeFileSync('digitalsnove-hostinger-cpanel/_redirects', redirectRules, 'utf8');
console.log('✓ Wrote _redirects');

const tomlContent = `[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/nova-ai/studio"
  to = "/nova-ai/studio/index.html"
  status = 200

[[redirects]]
  from = "/nova-ai/studio/*"
  to = "/nova-ai/studio/index.html"
  status = 200

[[redirects]]
  from = "/services"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-digital-marketing"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/pricing"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/services/seo/technical-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/services/seo/ecommerce-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/services/seo/local-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/services/seo/aeo-geo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-technical-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-ecommerce-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-local-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-ai-search-optimization"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-on-page-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-off-page-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-content-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-international-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-seo-audit-analytics"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/services/web-development/wordpress-cms"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/services/web-development/web-apps-portals"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/services/web-development/core-web-vitals"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-web-development"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-wordpress-development"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-web-applications"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-website-maintenance"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-corporate-websites"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-landing-page-development"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-ui-ux-design"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/services/ecommerce/shopify"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/services/ecommerce/woocommerce-cro"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-ecommerce"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-shopify-development"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-woocommerce-development"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-checkout-optimization"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-mobile-commerce"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-global-commerce"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/services/ai-automation/workflow-automation"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/services/ai-automation/nova-ai"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/service-ai-automation"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/nova-ai"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/nova-ai-for-business"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/ai-sales-assistant"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/ai-chatbot"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/ai-tools"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/service-ai-chatbots"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/services/paid-ads/google-ads"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/services/paid-ads/meta-ads"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-google-ads"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-meta-ads"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-cro"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-analytics-attribution"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/services/branding-content/logo-identity-packaging"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/services/branding-content/conversion-copy-content"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-graphic-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-content-creation"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-logo-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-packaging-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-website-copywriting"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-seo-content-writing"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-email-copywriting"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-social-media-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-advertising-creatives"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-print-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-pitch-deck-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-ad-copywriting"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-video-scriptwriting"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-case-study-writing"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/tools"
  to = "/tools/rankpulse-ai/"
  status = 301

[[redirects]]
  from = "/tools/seo-auditor"
  to = "/tools/rankpulse-ai/"
  status = 301

[[redirects]]
  from = "/cloud-pos-saas"
  to = "/products/"
  status = 301

[[redirects]]
  from = "/pos"
  to = "/products/"
  status = 301

[[redirects]]
  from = "/products/hms"
  to = "/products/clinic-management/"
  status = 301

[[redirects]]
  from = "/pos/clinics-hms"
  to = "/products/clinic-management/"
  status = 301

[[redirects]]
  from = "/clinics"
  to = "/products/clinic-management/"
  status = 301

[[redirects]]
  from = "/clinic"
  to = "/products/clinic-management/"
  status = 301

[[redirects]]
  from = "/pos/restaurants-cafes"
  to = "/products/restaurant-pos/"
  status = 301

[[redirects]]
  from = "/restaurants"
  to = "/products/restaurant-pos/"
  status = 301

[[redirects]]
  from = "/restaurant"
  to = "/products/restaurant-pos/"
  status = 301

[[redirects]]
  from = "/pos/pharmacy-medical"
  to = "/products/pharmacy-pos/"
  status = 301

[[redirects]]
  from = "/pharmacy"
  to = "/products/pharmacy-pos/"
  status = 301

[[redirects]]
  from = "/pos/retail-mart"
  to = "/products/cloud-pos/"
  status = 301

[[redirects]]
  from = "/retail"
  to = "/products/cloud-pos/"
  status = 301

[[redirects]]
  from = "/portfolio"
  to = "/case-studies/"
  status = 301

[[redirects]]
  from = "/quote"
  to = "/contact/"
  status = 301

[[redirects]]
  from = "/terms-conditions"
  to = "/terms/"
  status = 301

[[redirects]]
  from = "/admin/rankpulse"
  to = "/admin/rankpulse/index.html"
  status = 200

[[redirects]]
  from = "/admin"
  to = "/portal/index.html?view=super-admin"
  status = 200

[[redirects]]
  from = "/super-admin"
  to = "/portal/index.html?view=super-admin"
  status = 200

[[redirects]]
  from = "/portal/*"
  to = "/portal/index.html"
  status = 200
`;

fs.writeFileSync('netlify.toml', tomlContent, 'utf8');
console.log('✓ Wrote netlify.toml');

console.log('--- 4. Updating .htaccess ---');
const htaccessRules = `# ==============================================================================
# DigitalsNova — Hostinger / cPanel Apache Configuration (.htaccess)
# ==============================================================================

ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # NOVA AI Studio SaaS App (Must precede /nova-ai 301 redirect!)
  RewriteRule ^nova-ai/studio/?$ nova-ai/studio/index.html [L,QSA]

  # Permanent Single-Hop 301 SEO Redirects (Zero Chains, Zero 404s)
  RewriteRule ^tools/?$ /tools/rankpulse-ai/ [R=301,L]
  RewriteRule ^tools/index\.html$ /tools/rankpulse-ai/ [R=301,L]
  RewriteRule ^tools/seo-auditor(?:/index\.html|/?)$ /tools/rankpulse-ai/ [R=301,L,QSA]
  RewriteRule ^services(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-digital-marketing(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^pricing(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^services/seo/technical-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^services/seo/ecommerce-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^services/seo/local-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^services/seo/aeo-geo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-technical-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-ecommerce-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-local-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-ai-search-optimization(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-on-page-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-off-page-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-content-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-international-seo(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-seo-audit-analytics(?:/index\.html|\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^services/web-development/wordpress-cms(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^services/web-development/web-apps-portals(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^services/web-development/core-web-vitals(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-web-development(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-wordpress-development(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-web-applications(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-website-maintenance(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-corporate-websites(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-landing-page-development(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-ui-ux-design(?:/index\.html|\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^services/ecommerce/shopify(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^services/ecommerce/woocommerce-cro(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-ecommerce(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-shopify-development(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-woocommerce-development(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-checkout-optimization(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-mobile-commerce(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-global-commerce(?:/index\.html|\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^services/ai-automation/workflow-automation(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^services/ai-automation/nova-ai(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^service-ai-automation(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^nova-ai(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^nova-ai-for-business(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^ai-sales-assistant(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^ai-chatbot(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^ai-tools(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^service-ai-chatbots(?:/index\.html|\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^services/paid-ads/google-ads(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^services/paid-ads/meta-ads(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^service-google-ads(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^service-meta-ads(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^service-cro(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^service-analytics-attribution(?:/index\.html|\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^services/branding-content/logo-identity-packaging(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^services/branding-content/conversion-copy-content(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-graphic-design(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-content-creation(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-logo-design(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-packaging-design(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-website-copywriting(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-seo-content-writing(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-email-copywriting(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-social-media-design(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-advertising-creatives(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-print-design(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-pitch-deck-design(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-ad-copywriting(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-video-scriptwriting(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-case-study-writing(?:/index\.html|\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^cloud-pos-saas(?:/index\.html|\.html)?/?$ /products/ [R=301,L]
  RewriteRule ^pos(?:/index\.html|\.html)?/?$ /products/ [R=301,L]
  RewriteRule ^products/hms(?:/index\.html|\.html)?/?$ /products/clinic-management/ [R=301,L]
  RewriteRule ^pos/clinics-hms(?:/index\.html|\.html)?/?$ /products/clinic-management/ [R=301,L]
  RewriteRule ^clinics(?:/index\.html|\.html)?/?$ /products/clinic-management/ [R=301,L]
  RewriteRule ^clinic(?:/index\.html|\.html)?/?$ /products/clinic-management/ [R=301,L]
  RewriteRule ^pos/restaurants-cafes(?:/index\.html|\.html)?/?$ /products/restaurant-pos/ [R=301,L]
  RewriteRule ^restaurants(?:/index\.html|\.html)?/?$ /products/restaurant-pos/ [R=301,L]
  RewriteRule ^restaurant(?:/index\.html|\.html)?/?$ /products/restaurant-pos/ [R=301,L]
  RewriteRule ^pos/pharmacy-medical(?:/index\.html|\.html)?/?$ /products/pharmacy-pos/ [R=301,L]
  RewriteRule ^pharmacy(?:/index\.html|\.html)?/?$ /products/pharmacy-pos/ [R=301,L]
  RewriteRule ^pos/retail-mart(?:/index\.html|\.html)?/?$ /products/cloud-pos/ [R=301,L]
  RewriteRule ^retail(?:/index\.html|\.html)?/?$ /products/cloud-pos/ [R=301,L]
  RewriteRule ^portfolio(?:/index\.html|\.html)?/?$ /case-studies/ [R=301,L]
  RewriteRule ^quote(?:/index\.html|\.html)?/?$ /contact/ [R=301,L]
  RewriteRule ^terms-conditions(?:/index\.html|\.html)?/?$ /terms/ [R=301,L]
  RewriteRule ^about(?:\.html)$ /about/ [R=301,L]
  RewriteRule ^about$ /about/ [R=301,L]
  RewriteRule ^contact(?:\.html)$ /contact/ [R=301,L]
  RewriteRule ^contact$ /contact/ [R=301,L]
  RewriteRule ^blog(?:\.html)$ /blog/ [R=301,L]
  RewriteRule ^blog$ /blog/ [R=301,L]
  RewriteRule ^privacy-policy(?:\.html)$ /privacy-policy/ [R=301,L]
  RewriteRule ^privacy-policy$ /privacy-policy/ [R=301,L]
  RewriteRule ^terms(?:\.html)$ /terms/ [R=301,L]
  RewriteRule ^terms$ /terms/ [R=301,L]
  RewriteRule ^case-studies(?:\.html)$ /case-studies/ [R=301,L]
  RewriteRule ^case-studies$ /case-studies/ [R=301,L]
  RewriteRule ^sitemap(?:\.html)$ /sitemap/ [R=301,L]
  RewriteRule ^sitemap$ /sitemap/ [R=301,L]

  # Dedicated Super Admin SaaS Control Panel & API Routes
  RewriteRule ^admin/rankpulse$ /admin/rankpulse/ [R=301,L]
  RewriteRule ^admin/rankpulse(?:/.*)?$ - [L]
  RewriteCond %{REQUEST_URI} !^/admin/rankpulse(?:/|$)
  RewriteRule ^admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^super-admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^portal/super-admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^portal/admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^tools/rankpulse-ai/?$ tools/rankpulse-ai/index.html [L,QSA]
  RewriteRule ^api/rankpulse/([A-Za-z0-9_-]+)/?$ api/rankpulse.php?route=$1 [L,QSA]

  # Automated Stripe & Card Payment Gateway Endpoints
  RewriteRule ^api/subscription/card-checkout/?$ api/stripe-checkout.php [L,QSA]
  RewriteRule ^api/webhooks/subscription-payment/?$ api/stripe-webhook.php [L,QSA]
  RewriteRule ^api/stripe-checkout/?$ api/stripe-checkout.php [L,QSA]
  RewriteRule ^api/stripe-webhook/?$ api/stripe-webhook.php [L,QSA]
  RewriteRule ^portal/api/subscription/card-checkout/?$ portal/api/stripe-checkout.php [L,QSA]
  RewriteRule ^portal/api/webhooks/subscription-payment/?$ portal/api/stripe-webhook.php [L,QSA]

  # Enforce trailing slash on subfolder directories
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^((?:services|products|tools|case-studies|about|contact|blog|privacy-policy|terms|sitemap)(?:/.*)?[^/])$ /$1/ [R=301,L]

  # Redirect /index.html and /dir/index.html to / and /dir/
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\ /.*index\.html\ HTTP/ [NC]
  RewriteRule ^(.*)index\.html$ /$1 [R=301,L]

  # Clean URLs for any residual root .html pages
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\ /([^.]+)\.html\ HTTP/ [NC]
  RewriteRule ^ %1 [R=301,L]

  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME}\.html -f
  RewriteRule ^(.*)$ $1.html [L]

  # Block internal backend artifacts, SQLite DBs, vault keys & worker scripts from public HTTP access
  RewriteRule ^(server|worker|rankpulse-backend|\.digitalsnova_data)/ - [F,L]
  RewriteRule \.(sqlite|sqlite3|db|key|log|bak)$ - [F,L]
</IfModule>

<IfModule mod_headers.c>
  <FilesMatch "\\.(html|htm|js|css|json)$">
    Header set Cache-Control "no-cache, no-store, must-revalidate, max-age=0, proxy-revalidate"
    Header set Pragma "no-cache"
    Header set Expires "-1"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css
  AddOutputFilterByType DEFLATE application/javascript application/x-javascript text/javascript
  AddOutputFilterByType DEFLATE application/json application/xml
  AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 hour"
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 0 seconds"
  ExpiresByType application/javascript "access plus 0 seconds"
  ExpiresByType application/json "access plus 0 seconds"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

AddDefaultCharset UTF-8
AddType application/vnd.android.package-archive .apk
AddType application/x-msdos-program .bat
AddType application/zip .zip
AddType application/javascript .js
`;

fs.writeFileSync('.htaccess', htaccessRules, 'utf8');
fs.writeFileSync('public/.htaccess', htaccessRules, 'utf8');
fs.writeFileSync('dist/.htaccess', htaccessRules, 'utf8');
fs.writeFileSync('digitalsnove-hostinger-cpanel/.htaccess', htaccessRules, 'utf8');
console.log('✓ Wrote .htaccess to root, public/, dist/, and digitalsnove-hostinger-cpanel/');

console.log('--- RESTORE & SYNC FINISHED SUCCESSFULLY! ---');
