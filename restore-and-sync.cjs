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

console.log('--- 1. Setting Authentic Agency Homepage as Root index.html ---');
// If netlify-live.html exists, that is the exact 100% authentic working live page from Netlify
if (fs.existsSync('netlify-live.html')) {
  fs.copyFileSync('netlify-live.html', 'index.html');
  console.log('✓ Restored root index.html directly from netlify-live.html');
} else if (fs.existsSync('agency-home.html')) {
  fs.copyFileSync('agency-home.html', 'index.html');
  console.log('✓ Restored root index.html from agency-home.html');
}

console.log('--- 2. Synchronizing to digitalsnove-hostinger-cpanel, public, and dist ---');
const targetDirectories = ['digitalsnove-hostinger-cpanel', 'public', 'dist'];

targetDirectories.forEach(destDir => {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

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
  ['css', 'js', 'assets', 'portal', 'api', 'downloads', 'nova', 'nova-ai', 'integrations', 'tools'].forEach(folder => {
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

console.log('--- 3. Writing Bulletproof Redirects & Netlify Config ---');
const redirectRules = `/nova-ai-for-business /nova-ai              301!
/ai-sales-assistant   /nova-ai              301!
/ai-chatbot           /nova-ai              301!
/ai-tools             /nova-ai              301!
/service-ai-chatbots  /nova-ai              301!
/admin              /portal/index.html?view=super-admin 200
/admin/*            /portal/index.html?view=super-admin 200
/super-admin        /portal/index.html?view=super-admin 200
/super-admin/*      /portal/index.html?view=super-admin 200
/portal/super-admin /portal/index.html?view=super-admin 200
/portal/admin       /portal/index.html?view=super-admin 200
/nova-ai/studio     /nova-ai/studio/index.html 200
/nova-ai/studio/*   /nova-ai/studio/index.html 200
/nova-ai            /nova-ai.html          200
/tools              /tools/index.html      200
/tools/             /tools/index.html      200
/tools/seo-auditor  /tools/seo-auditor/index.html 200
/tools/seo-auditor/ /tools/seo-auditor/index.html 200
/api/rankpulse/:route /api/rankpulse.php?route=:route 200
/super-admin/nova-saas   /portal/index.html?view=super-admin 200
/super-admin/nova-saas/* /portal/index.html?view=super-admin 200
/pricing            /pricing.html           200
/cloud-pos-saas     /cloud-pos-saas.html    200
/clinics            /clinics.html           200
/clinic             /clinics.html           200
/pharmacy           /pharmacy.html          200
/retail             /retail.html            200
/restaurants        /restaurants.html       200
/restaurant         /restaurants.html       200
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
  from = "/nova-ai-for-business"
  to = "/nova-ai"
  status = 301

[[redirects]]
  from = "/ai-sales-assistant"
  to = "/nova-ai"
  status = 301

[[redirects]]
  from = "/ai-chatbot"
  to = "/nova-ai"
  status = 301

[[redirects]]
  from = "/ai-tools"
  to = "/nova-ai"
  status = 301

[[redirects]]
  from = "/service-ai-chatbots"
  to = "/nova-ai"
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
  from = "/clinics"
  to = "/clinics.html"
  status = 200

[[redirects]]
  from = "/clinic"
  to = "/clinics.html"
  status = 200

[[redirects]]
  from = "/pharmacy"
  to = "/pharmacy.html"
  status = 200

[[redirects]]
  from = "/retail"
  to = "/retail.html"
  status = 200

[[redirects]]
  from = "/restaurants"
  to = "/restaurants.html"
  status = 200

[[redirects]]
  from = "/restaurant"
  to = "/restaurants.html"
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

  # Permanent 301 SEO redirects for consolidated AI product aliases
  RewriteRule ^nova-ai-for-business/?$ /nova-ai [R=301,L]
  RewriteRule ^ai-sales-assistant/?$ /nova-ai [R=301,L]
  RewriteRule ^ai-chatbot/?$ /nova-ai [R=301,L]
  RewriteRule ^ai-tools/?$ /nova-ai [R=301,L]
  RewriteRule ^service-ai-chatbots/?$ /nova-ai [R=301,L]

  # Dedicated Super Admin SaaS Control Panel Routes (including /super-admin/nova-ai/* subpages)
  RewriteRule ^admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^super-admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^portal/super-admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^portal/admin(/.*)?$ portal/index.html?view=super-admin [L,QSA]
  RewriteRule ^nova-ai/studio/?$ nova-ai/studio/index.html [L,QSA]
  RewriteRule ^nova-ai/?$ nova-ai.html [L,QSA]
  RewriteRule ^tools/seo-auditor/?$ tools/seo-auditor/index.html [L,QSA]
  RewriteRule ^tools/?$ tools/index.html [L,QSA]
  RewriteRule ^api/rankpulse/([A-Za-z0-9_-]+)/?$ api/rankpulse.php?route=$1 [L,QSA]

  # Automated Stripe & Card Payment Gateway Endpoints
  RewriteRule ^api/subscription/card-checkout/?$ api/stripe-checkout.php [L,QSA]
  RewriteRule ^api/webhooks/subscription-payment/?$ api/stripe-webhook.php [L,QSA]
  RewriteRule ^api/stripe-checkout/?$ api/stripe-checkout.php [L,QSA]
  RewriteRule ^api/stripe-webhook/?$ api/stripe-webhook.php [L,QSA]
  RewriteRule ^portal/api/subscription/card-checkout/?$ portal/api/stripe-checkout.php [L,QSA]
  RewriteRule ^portal/api/webhooks/subscription-payment/?$ portal/api/stripe-webhook.php [L,QSA]

  # Redirect /index.html to /
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\\ /.*index\\.html\\ HTTP/ [NC]
  RewriteRule ^(.*)index\\.html$ /$1 [R=301,L]

  # Clean URLs
  RewriteCond %{THE_REQUEST} ^[A-Z]{3,9}\\ /([^.]+)\\.html\\ HTTP/ [NC]
  RewriteRule ^ %1 [R=301,L]

  # If requested path does not exist as a directory, but exists with .html, serve it silently
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME}\\.html -f
  RewriteRule ^(.*)$ $1.html [L]
  # Block internal backend artifacts, SQLite DBs, vault keys & worker scripts from public HTTP access
  RewriteRule ^(server|worker|rankpulse-backend|\.digitalsnova_data)/ - [F,L]
  RewriteRule \.(sqlite|sqlite3|db|key|log|bak)$ - [F,L]
</IfModule>

<IfModule mod_headers.c>
  # Disable caching on HTML, JS, CSS, and JSON manifests so installed PWAs and browsers always fetch live updates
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
