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
      const curSource = path.join(source, file);
      const curTarget = path.join(target, file);
      if (fs.lstatSync(curSource).isDirectory()) {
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

  // Remove legacy retired root HTML files & old seo-auditor dir from destDir
  const retiredDirs = ['tools/seo-auditor'];
  retiredDirs.forEach(rd => {
    const p = path.join(destDir, rd);
    if (fs.existsSync(p)) {
      fs.rmSync(p, { recursive: true, force: true });
    }
  });
  fs.readdirSync(destDir).forEach(f => {
    if (/^(service-.*|clinics|restaurants|pharmacy|retail|nova-ai)\.html$/i.test(f) && !fs.existsSync(f)) {
      try { fs.unlinkSync(path.join(destDir, f)); } catch (_) {}
    }
  });

  // Copy root HTML files
  if (fs.existsSync('index.html')) {
    fs.copyFileSync('index.html', path.join(destDir, 'index.html'));
  }
  if (fs.existsSync('cloud-pos-saas.html')) {
    fs.copyFileSync('cloud-pos-saas.html', path.join(destDir, 'cloud-pos-saas.html'));
  }
  if (fs.existsSync('agency-home.html')) {
    fs.copyFileSync('agency-home.html', path.join(destDir, 'agency-home.html'));
  }
  if (fs.existsSync('style.css')) {
    fs.copyFileSync('style.css', path.join(destDir, 'style.css'));
  }
  if (fs.existsSync('sw.js')) {
    fs.copyFileSync('sw.js', path.join(destDir, 'sw.js'));
  }
  if (fs.existsSync('manifest.json')) {
    fs.copyFileSync('manifest.json', path.join(destDir, 'manifest.json'));
  }
  ['icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'favicon.ico', 'sitemap.xml', 'robots.txt'].forEach(iconFile => {
    if (fs.existsSync(iconFile)) {
      fs.copyFileSync(iconFile, path.join(destDir, iconFile));
    }
  });

  // Copy all other subpage HTML files
  const rootFiles = fs.readdirSync('.');
  rootFiles.forEach(file => {
    if (file.endsWith('.html') && file !== 'index.html' && file !== 'netlify-live.html') {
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
  ['css', 'js', 'assets', 'portal', 'api', 'downloads', 'nova', 'nova-ai', 'integrations', 'tools', 'services', 'pos'].forEach(folder => {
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

# Consolidated Service Architecture & Tool/POS Single-Hop 301 Redirects
/service-digital-marketing  /services  301!
/service-digital-marketing.html  /services  301!
/service-seo  /services/seo/  301!
/service-seo.html  /services/seo/  301!
/service-on-page-seo  /services/seo/  301!
/service-on-page-seo.html  /services/seo/  301!
/service-off-page-seo  /services/seo/  301!
/service-off-page-seo.html  /services/seo/  301!
/service-content-seo  /services/seo/  301!
/service-content-seo.html  /services/seo/  301!
/service-international-seo  /services/seo/  301!
/service-international-seo.html  /services/seo/  301!
/service-seo-audit-analytics  /services/seo/  301!
/service-seo-audit-analytics.html  /services/seo/  301!
/service-technical-seo  /services/seo/technical-seo/  301!
/service-technical-seo.html  /services/seo/technical-seo/  301!
/service-ecommerce-seo  /services/seo/ecommerce-seo/  301!
/service-ecommerce-seo.html  /services/seo/ecommerce-seo/  301!
/service-local-seo  /services/seo/local-seo/  301!
/service-local-seo.html  /services/seo/local-seo/  301!
/service-ai-search-optimization  /services/seo/aeo-geo/  301!
/service-ai-search-optimization.html  /services/seo/aeo-geo/  301!
/service-web-development  /services/web-development/  301!
/service-web-development.html  /services/web-development/  301!
/service-corporate-websites  /services/web-development/  301!
/service-corporate-websites.html  /services/web-development/  301!
/service-landing-page-development  /services/web-development/  301!
/service-landing-page-development.html  /services/web-development/  301!
/service-ui-ux-design  /services/web-development/  301!
/service-ui-ux-design.html  /services/web-development/  301!
/service-wordpress-development  /services/web-development/wordpress-cms/  301!
/service-wordpress-development.html  /services/web-development/wordpress-cms/  301!
/service-web-applications  /services/web-development/web-apps-portals/  301!
/service-web-applications.html  /services/web-development/web-apps-portals/  301!
/service-website-maintenance  /services/web-development/core-web-vitals/  301!
/service-website-maintenance.html  /services/web-development/core-web-vitals/  301!
/service-ecommerce  /services/ecommerce/  301!
/service-ecommerce.html  /services/ecommerce/  301!
/service-checkout-optimization  /services/ecommerce/  301!
/service-checkout-optimization.html  /services/ecommerce/  301!
/service-mobile-commerce  /services/ecommerce/  301!
/service-mobile-commerce.html  /services/ecommerce/  301!
/service-global-commerce  /services/ecommerce/  301!
/service-global-commerce.html  /services/ecommerce/  301!
/service-shopify-development  /services/ecommerce/shopify/  301!
/service-shopify-development.html  /services/ecommerce/shopify/  301!
/service-woocommerce-development  /services/ecommerce/woocommerce-cro/  301!
/service-woocommerce-development.html  /services/ecommerce/woocommerce-cro/  301!
/service-ai-automation  /services/ai-automation/  301!
/service-ai-automation.html  /services/ai-automation/  301!
/nova-ai  /services/ai-automation/nova-ai/  301!
/nova-ai.html  /services/ai-automation/nova-ai/  301!
/nova-ai-for-business  /services/ai-automation/nova-ai/  301!
/nova-ai-for-business.html  /services/ai-automation/nova-ai/  301!
/ai-sales-assistant  /services/ai-automation/nova-ai/  301!
/ai-sales-assistant.html  /services/ai-automation/nova-ai/  301!
/ai-chatbot  /services/ai-automation/nova-ai/  301!
/ai-chatbot.html  /services/ai-automation/nova-ai/  301!
/ai-tools  /services/ai-automation/nova-ai/  301!
/ai-tools.html  /services/ai-automation/nova-ai/  301!
/service-ai-chatbots  /services/ai-automation/nova-ai/  301!
/service-ai-chatbots.html  /services/ai-automation/nova-ai/  301!
/service-cro  /services/paid-ads/  301!
/service-cro.html  /services/paid-ads/  301!
/service-analytics-attribution  /services/paid-ads/  301!
/service-analytics-attribution.html  /services/paid-ads/  301!
/service-google-ads  /services/paid-ads/google-ads/  301!
/service-google-ads.html  /services/paid-ads/google-ads/  301!
/service-meta-ads  /services/paid-ads/meta-ads/  301!
/service-meta-ads.html  /services/paid-ads/meta-ads/  301!
/service-graphic-design  /services/branding-content/  301!
/service-graphic-design.html  /services/branding-content/  301!
/service-content-creation  /services/branding-content/  301!
/service-content-creation.html  /services/branding-content/  301!
/service-social-media-design  /services/branding-content/  301!
/service-social-media-design.html  /services/branding-content/  301!
/service-advertising-creatives  /services/branding-content/  301!
/service-advertising-creatives.html  /services/branding-content/  301!
/service-print-design  /services/branding-content/  301!
/service-print-design.html  /services/branding-content/  301!
/service-pitch-deck-design  /services/branding-content/  301!
/service-pitch-deck-design.html  /services/branding-content/  301!
/service-ad-copywriting  /services/branding-content/  301!
/service-ad-copywriting.html  /services/branding-content/  301!
/service-video-scriptwriting  /services/branding-content/  301!
/service-video-scriptwriting.html  /services/branding-content/  301!
/service-case-study-writing  /services/branding-content/  301!
/service-case-study-writing.html  /services/branding-content/  301!
/service-logo-design  /services/branding-content/logo-identity-packaging/  301!
/service-logo-design.html  /services/branding-content/logo-identity-packaging/  301!
/service-packaging-design  /services/branding-content/logo-identity-packaging/  301!
/service-packaging-design.html  /services/branding-content/logo-identity-packaging/  301!
/service-website-copywriting  /services/branding-content/conversion-copy-content/  301!
/service-website-copywriting.html  /services/branding-content/conversion-copy-content/  301!
/service-seo-content-writing  /services/branding-content/conversion-copy-content/  301!
/service-seo-content-writing.html  /services/branding-content/conversion-copy-content/  301!
/service-email-copywriting  /services/branding-content/conversion-copy-content/  301!
/service-email-copywriting.html  /services/branding-content/conversion-copy-content/  301!
/tools/seo-auditor  /tools/rankpulse-ai/  301!
/tools/seo-auditor.html  /tools/rankpulse-ai/  301!
/clinics  /pos/clinics-hms/  301!
/clinics.html  /pos/clinics-hms/  301!
/clinic  /pos/clinics-hms/  301!
/clinic.html  /pos/clinics-hms/  301!
/restaurants  /pos/restaurants-cafes/  301!
/restaurants.html  /pos/restaurants-cafes/  301!
/restaurant  /pos/restaurants-cafes/  301!
/restaurant.html  /pos/restaurants-cafes/  301!
/pharmacy  /pos/pharmacy-medical/  301!
/pharmacy.html  /pos/pharmacy-medical/  301!
/retail  /pos/retail-mart/  301!
/retail.html  /pos/retail-mart/  301!
/tools/seo-auditor/* /tools/rankpulse-ai/ 301!

# Rewrites & App Routes
/admin              /portal/index.html?view=super-admin 200
/admin/*            /portal/index.html?view=super-admin 200
/super-admin        /portal/index.html?view=super-admin 200
/super-admin/*      /portal/index.html?view=super-admin 200
/portal/super-admin /portal/index.html?view=super-admin 200
/portal/admin       /portal/index.html?view=super-admin 200
/tools              /tools/index.html      200
/tools/             /tools/index.html      200
/tools/rankpulse-ai /tools/rankpulse-ai/index.html 200
/tools/rankpulse-ai/ /tools/rankpulse-ai/index.html 200
/api/rankpulse/:route /api/rankpulse.php?route=:route 200
/super-admin/nova-saas   /portal/index.html?view=super-admin 200
/super-admin/nova-saas/* /portal/index.html?view=super-admin 200
/pricing            /pricing.html           200
/cloud-pos-saas     /cloud-pos-saas.html    200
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
console.log('✓ Wrote _redirects to root, public/, dist/, and cPanel');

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
  from = "/service-digital-marketing"
  to = "/services"
  status = 301

[[redirects]]
  from = "/service-digital-marketing.html"
  to = "/services"
  status = 301

[[redirects]]
  from = "/service-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-seo.html"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-on-page-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-on-page-seo.html"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-off-page-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-off-page-seo.html"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-content-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-content-seo.html"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-international-seo"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-international-seo.html"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-seo-audit-analytics"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-seo-audit-analytics.html"
  to = "/services/seo/"
  status = 301

[[redirects]]
  from = "/service-technical-seo"
  to = "/services/seo/technical-seo/"
  status = 301

[[redirects]]
  from = "/service-technical-seo.html"
  to = "/services/seo/technical-seo/"
  status = 301

[[redirects]]
  from = "/service-ecommerce-seo"
  to = "/services/seo/ecommerce-seo/"
  status = 301

[[redirects]]
  from = "/service-ecommerce-seo.html"
  to = "/services/seo/ecommerce-seo/"
  status = 301

[[redirects]]
  from = "/service-local-seo"
  to = "/services/seo/local-seo/"
  status = 301

[[redirects]]
  from = "/service-local-seo.html"
  to = "/services/seo/local-seo/"
  status = 301

[[redirects]]
  from = "/service-ai-search-optimization"
  to = "/services/seo/aeo-geo/"
  status = 301

[[redirects]]
  from = "/service-ai-search-optimization.html"
  to = "/services/seo/aeo-geo/"
  status = 301

[[redirects]]
  from = "/service-web-development"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-web-development.html"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-corporate-websites"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-corporate-websites.html"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-landing-page-development"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-landing-page-development.html"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-ui-ux-design"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-ui-ux-design.html"
  to = "/services/web-development/"
  status = 301

[[redirects]]
  from = "/service-wordpress-development"
  to = "/services/web-development/wordpress-cms/"
  status = 301

[[redirects]]
  from = "/service-wordpress-development.html"
  to = "/services/web-development/wordpress-cms/"
  status = 301

[[redirects]]
  from = "/service-web-applications"
  to = "/services/web-development/web-apps-portals/"
  status = 301

[[redirects]]
  from = "/service-web-applications.html"
  to = "/services/web-development/web-apps-portals/"
  status = 301

[[redirects]]
  from = "/service-website-maintenance"
  to = "/services/web-development/core-web-vitals/"
  status = 301

[[redirects]]
  from = "/service-website-maintenance.html"
  to = "/services/web-development/core-web-vitals/"
  status = 301

[[redirects]]
  from = "/service-ecommerce"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-ecommerce.html"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-checkout-optimization"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-checkout-optimization.html"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-mobile-commerce"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-mobile-commerce.html"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-global-commerce"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-global-commerce.html"
  to = "/services/ecommerce/"
  status = 301

[[redirects]]
  from = "/service-shopify-development"
  to = "/services/ecommerce/shopify/"
  status = 301

[[redirects]]
  from = "/service-shopify-development.html"
  to = "/services/ecommerce/shopify/"
  status = 301

[[redirects]]
  from = "/service-woocommerce-development"
  to = "/services/ecommerce/woocommerce-cro/"
  status = 301

[[redirects]]
  from = "/service-woocommerce-development.html"
  to = "/services/ecommerce/woocommerce-cro/"
  status = 301

[[redirects]]
  from = "/service-ai-automation"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/service-ai-automation.html"
  to = "/services/ai-automation/"
  status = 301

[[redirects]]
  from = "/nova-ai"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/nova-ai.html"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/nova-ai-for-business"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/nova-ai-for-business.html"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/ai-sales-assistant"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/ai-sales-assistant.html"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/ai-chatbot"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/ai-chatbot.html"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/ai-tools"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/ai-tools.html"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/service-ai-chatbots"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/service-ai-chatbots.html"
  to = "/services/ai-automation/nova-ai/"
  status = 301

[[redirects]]
  from = "/service-cro"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-cro.html"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-analytics-attribution"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-analytics-attribution.html"
  to = "/services/paid-ads/"
  status = 301

[[redirects]]
  from = "/service-google-ads"
  to = "/services/paid-ads/google-ads/"
  status = 301

[[redirects]]
  from = "/service-google-ads.html"
  to = "/services/paid-ads/google-ads/"
  status = 301

[[redirects]]
  from = "/service-meta-ads"
  to = "/services/paid-ads/meta-ads/"
  status = 301

[[redirects]]
  from = "/service-meta-ads.html"
  to = "/services/paid-ads/meta-ads/"
  status = 301

[[redirects]]
  from = "/service-graphic-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-graphic-design.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-content-creation"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-content-creation.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-social-media-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-social-media-design.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-advertising-creatives"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-advertising-creatives.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-print-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-print-design.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-pitch-deck-design"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-pitch-deck-design.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-ad-copywriting"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-ad-copywriting.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-video-scriptwriting"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-video-scriptwriting.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-case-study-writing"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-case-study-writing.html"
  to = "/services/branding-content/"
  status = 301

[[redirects]]
  from = "/service-logo-design"
  to = "/services/branding-content/logo-identity-packaging/"
  status = 301

[[redirects]]
  from = "/service-logo-design.html"
  to = "/services/branding-content/logo-identity-packaging/"
  status = 301

[[redirects]]
  from = "/service-packaging-design"
  to = "/services/branding-content/logo-identity-packaging/"
  status = 301

[[redirects]]
  from = "/service-packaging-design.html"
  to = "/services/branding-content/logo-identity-packaging/"
  status = 301

[[redirects]]
  from = "/service-website-copywriting"
  to = "/services/branding-content/conversion-copy-content/"
  status = 301

[[redirects]]
  from = "/service-website-copywriting.html"
  to = "/services/branding-content/conversion-copy-content/"
  status = 301

[[redirects]]
  from = "/service-seo-content-writing"
  to = "/services/branding-content/conversion-copy-content/"
  status = 301

[[redirects]]
  from = "/service-seo-content-writing.html"
  to = "/services/branding-content/conversion-copy-content/"
  status = 301

[[redirects]]
  from = "/service-email-copywriting"
  to = "/services/branding-content/conversion-copy-content/"
  status = 301

[[redirects]]
  from = "/service-email-copywriting.html"
  to = "/services/branding-content/conversion-copy-content/"
  status = 301

[[redirects]]
  from = "/tools/seo-auditor"
  to = "/tools/rankpulse-ai/"
  status = 301

[[redirects]]
  from = "/tools/seo-auditor.html"
  to = "/tools/rankpulse-ai/"
  status = 301

[[redirects]]
  from = "/clinics"
  to = "/pos/clinics-hms/"
  status = 301

[[redirects]]
  from = "/clinics.html"
  to = "/pos/clinics-hms/"
  status = 301

[[redirects]]
  from = "/clinic"
  to = "/pos/clinics-hms/"
  status = 301

[[redirects]]
  from = "/clinic.html"
  to = "/pos/clinics-hms/"
  status = 301

[[redirects]]
  from = "/restaurants"
  to = "/pos/restaurants-cafes/"
  status = 301

[[redirects]]
  from = "/restaurants.html"
  to = "/pos/restaurants-cafes/"
  status = 301

[[redirects]]
  from = "/restaurant"
  to = "/pos/restaurants-cafes/"
  status = 301

[[redirects]]
  from = "/restaurant.html"
  to = "/pos/restaurants-cafes/"
  status = 301

[[redirects]]
  from = "/pharmacy"
  to = "/pos/pharmacy-medical/"
  status = 301

[[redirects]]
  from = "/pharmacy.html"
  to = "/pos/pharmacy-medical/"
  status = 301

[[redirects]]
  from = "/retail"
  to = "/pos/retail-mart/"
  status = 301

[[redirects]]
  from = "/retail.html"
  to = "/pos/retail-mart/"
  status = 301

[[redirects]]
  from = "/admin"
  to = "/portal/index.html?view=super-admin"
  status = 200

[[redirects]]
  from = "/super-admin"
  to = "/portal/index.html?view=super-admin"
  status = 200

[[redirects]]
  from = "/portal/super-admin"
  to = "/portal/index.html?view=super-admin"
  status = 200

[[redirects]]
  from = "/portal/admin"
  to = "/portal/index.html?view=super-admin"
  status = 200

[[redirects]]
  from = "/pricing"
  to = "/pricing.html"
  status = 200

[[redirects]]
  from = "/cloud-pos-saas"
  to = "/cloud-pos-saas.html"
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
# DigitalSnove — Hostinger / cPanel Apache Configuration (.htaccess)
# ==============================================================================

ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # NOVA AI Studio SaaS App (Must precede /nova-ai 301 redirect!)
  RewriteRule ^nova-ai/studio/?$ nova-ai/studio/index.html [L,QSA]

  # Permanent Single-Hop 301 SEO Redirects (Zero Chains, Zero 404s)
  RewriteRule ^services/$ /services [R=301,L]
  RewriteRule ^pos/?$ /cloud-pos-saas [R=301,L]
  RewriteRule ^service-digital-marketing(?:\.html)?/?$ /services [R=301,L]
  RewriteRule ^service-seo(?:\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-on-page-seo(?:\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-off-page-seo(?:\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-content-seo(?:\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-international-seo(?:\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-seo-audit-analytics(?:\.html)?/?$ /services/seo/ [R=301,L]
  RewriteRule ^service-technical-seo(?:\.html)?/?$ /services/seo/technical-seo/ [R=301,L]
  RewriteRule ^service-ecommerce-seo(?:\.html)?/?$ /services/seo/ecommerce-seo/ [R=301,L]
  RewriteRule ^service-local-seo(?:\.html)?/?$ /services/seo/local-seo/ [R=301,L]
  RewriteRule ^service-ai-search-optimization(?:\.html)?/?$ /services/seo/aeo-geo/ [R=301,L]
  RewriteRule ^service-web-development(?:\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-corporate-websites(?:\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-landing-page-development(?:\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-ui-ux-design(?:\.html)?/?$ /services/web-development/ [R=301,L]
  RewriteRule ^service-wordpress-development(?:\.html)?/?$ /services/web-development/wordpress-cms/ [R=301,L]
  RewriteRule ^service-web-applications(?:\.html)?/?$ /services/web-development/web-apps-portals/ [R=301,L]
  RewriteRule ^service-website-maintenance(?:\.html)?/?$ /services/web-development/core-web-vitals/ [R=301,L]
  RewriteRule ^service-ecommerce(?:\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-checkout-optimization(?:\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-mobile-commerce(?:\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-global-commerce(?:\.html)?/?$ /services/ecommerce/ [R=301,L]
  RewriteRule ^service-shopify-development(?:\.html)?/?$ /services/ecommerce/shopify/ [R=301,L]
  RewriteRule ^service-woocommerce-development(?:\.html)?/?$ /services/ecommerce/woocommerce-cro/ [R=301,L]
  RewriteRule ^service-ai-automation(?:\.html)?/?$ /services/ai-automation/ [R=301,L]
  RewriteRule ^nova-ai(?:\.html)?/?$ /services/ai-automation/nova-ai/ [R=301,L]
  RewriteRule ^nova-ai-for-business(?:\.html)?/?$ /services/ai-automation/nova-ai/ [R=301,L]
  RewriteRule ^ai-sales-assistant(?:\.html)?/?$ /services/ai-automation/nova-ai/ [R=301,L]
  RewriteRule ^ai-chatbot(?:\.html)?/?$ /services/ai-automation/nova-ai/ [R=301,L]
  RewriteRule ^ai-tools(?:\.html)?/?$ /services/ai-automation/nova-ai/ [R=301,L]
  RewriteRule ^service-ai-chatbots(?:\.html)?/?$ /services/ai-automation/nova-ai/ [R=301,L]
  RewriteRule ^service-cro(?:\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^service-analytics-attribution(?:\.html)?/?$ /services/paid-ads/ [R=301,L]
  RewriteRule ^service-google-ads(?:\.html)?/?$ /services/paid-ads/google-ads/ [R=301,L]
  RewriteRule ^service-meta-ads(?:\.html)?/?$ /services/paid-ads/meta-ads/ [R=301,L]
  RewriteRule ^service-graphic-design(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-content-creation(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-social-media-design(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-advertising-creatives(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-print-design(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-pitch-deck-design(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-ad-copywriting(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-video-scriptwriting(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-case-study-writing(?:\.html)?/?$ /services/branding-content/ [R=301,L]
  RewriteRule ^service-logo-design(?:\.html)?/?$ /services/branding-content/logo-identity-packaging/ [R=301,L]
  RewriteRule ^service-packaging-design(?:\.html)?/?$ /services/branding-content/logo-identity-packaging/ [R=301,L]
  RewriteRule ^service-website-copywriting(?:\.html)?/?$ /services/branding-content/conversion-copy-content/ [R=301,L]
  RewriteRule ^service-seo-content-writing(?:\.html)?/?$ /services/branding-content/conversion-copy-content/ [R=301,L]
  RewriteRule ^service-email-copywriting(?:\.html)?/?$ /services/branding-content/conversion-copy-content/ [R=301,L]
  RewriteRule ^tools/seo-auditor(?:/index\.html|/?)$ /tools/rankpulse-ai/ [R=301,L,QSA]
  RewriteRule ^clinics(?:\.html)?/?$ /pos/clinics-hms/ [R=301,L]
  RewriteRule ^clinic(?:\.html)?/?$ /pos/clinics-hms/ [R=301,L]
  RewriteRule ^restaurants(?:\.html)?/?$ /pos/restaurants-cafes/ [R=301,L]
  RewriteRule ^restaurant(?:\.html)?/?$ /pos/restaurants-cafes/ [R=301,L]
  RewriteRule ^pharmacy(?:\.html)?/?$ /pos/pharmacy-medical/ [R=301,L]
  RewriteRule ^retail(?:\.html)?/?$ /pos/retail-mart/ [R=301,L]

    RewriteRule ^services$ services.html [L,QSA]

  # Dedicated Super Admin SaaS Control Panel & API Routes
  RewriteRule ^admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^super-admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^portal/super-admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^portal/admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^tools/rankpulse-ai/?$ tools/rankpulse-ai/index.html [L,QSA]
  RewriteRule ^tools/?$ tools/index.html [L,QSA]
  RewriteRule ^api/rankpulse/([A-Za-z0-9_-]+)/?$ api/rankpulse.php?route=$1 [L,QSA]

  # Automated Stripe & Card Payment Gateway Endpoints
  RewriteRule ^api/subscription/card-checkout/?$ api/stripe-checkout.php [L,QSA]
  RewriteRule ^api/webhooks/subscription-payment/?$ api/stripe-webhook.php [L,QSA]
  RewriteRule ^api/stripe-checkout/?$ api/stripe-checkout.php [L,QSA]
  RewriteRule ^api/stripe-webhook/?$ api/stripe-webhook.php [L,QSA]
  RewriteRule ^portal/api/subscription/card-checkout/?$ portal/api/stripe-checkout.php [L,QSA]
  RewriteRule ^portal/api/webhooks/subscription-payment/?$ portal/api/stripe-webhook.php [L,QSA]

  # Enforce trailing slash on canonical pillar/subpage/pos directories (zero duplicate URLs)
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^((?:services|pos|tools)/.*[^/])$ /$1/ [R=301,L]

  # Redirect /index.html and /dir/index.html to / and /dir/
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\ /.*index\.html\ HTTP/ [NC]
  RewriteRule ^(.*)index\.html$ /$1 [R=301,L]

  # Clean URLs for root .html pages
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\ /([^.]+)\.html\ HTTP/ [NC]
  RewriteRule ^ %1 [R=301,L]

  # Serve root .html silently without extension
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
