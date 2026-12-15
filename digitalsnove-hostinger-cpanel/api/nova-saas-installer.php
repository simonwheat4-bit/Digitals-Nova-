<?php
/**
 * NOVA AI for Business — Universal Platform Installation Artifacts & Package Generator
 * Generates strictly validated, secret-free, customer-specific code, React/Next.js components,
 * Shopify Liquid snippets, HTML/PHP examples, Developer Handoff briefs, and WordPress/WooCommerce ZIP plugins.
 */

if (!function_exists('novaSaasInstallSanitizeWidgetId')) {
    function novaSaasInstallSanitizeWidgetId($wid) {
        $clean = preg_replace('/[^A-Za-z0-9_\-]/', '', (string)$wid);
        return (strlen($clean) >= 6 && strlen($clean) <= 64) ? $clean : '';
    }
}

if (!function_exists('novaSaasBuildWpPluginPhp')) {
    function novaSaasBuildWpPluginPhp($preconfiguredWidgetId = '', $businessName = 'DigitalsNova Client', $siteUrl = '') {
        $widSafe = novaSaasInstallSanitizeWidgetId($preconfiguredWidgetId);
        $bizSafe = addslashes(substr(preg_replace('/[^\w\s\-\.\&]/u', '', (string)$businessName), 0, 80) ?: 'NOVA AI Assistant');
        $siteSafe = addslashes(substr(filter_var((string)$siteUrl, FILTER_SANITIZE_URL), 0, 180));
        return <<<PHP
<?php
/**
 * Plugin Name: DigitalsNova NOVA AI Assistant
 * Plugin URI: https://digitalsnova.com/nova-ai
 * Description: Embed your trained NOVA AI Assistant ({$bizSafe}) site-wide on WordPress & WooCommerce with async loading, duplicate-render prevention, and shortcode [nova_ai].
 * Version: 2.0.0
 * Author: DigitalsNova
 * Author URI: https://digitalsnova.com
 * License: GPL-2.0+
 */

if (!defined('ABSPATH')) {
    exit;
}

class DigitalsNova_Nova_AI_Plugin {
    const OPTION_WIDGET_ID = 'nova_ai_widget_id';
    const OPTION_ENABLED = 'nova_ai_enabled';
    const PRECONFIGURED_WIDGET_ID = '{$widSafe}';
    private static \$rendered = false;

    public function __construct() {
        register_activation_hook(__FILE__, [\$this, 'on_activate']);
        add_action('admin_menu', [\$this, 'add_admin_menu']);
        add_action('admin_init', [\$this, 'register_settings']);
        add_action('wp_footer', [\$this, 'render_global_embed'], 99);
        add_shortcode('nova_ai', [\$this, 'render_shortcode']);
    }

    public function on_activate() {
        if (self::PRECONFIGURED_WIDGET_ID !== '' && get_option(self::OPTION_WIDGET_ID, '') === '') {
            update_option(self::OPTION_WIDGET_ID, self::PRECONFIGURED_WIDGET_ID);
        }
        if (get_option(self::OPTION_ENABLED, null) === null) {
            update_option(self::OPTION_ENABLED, '1');
        }
    }

    public function add_admin_menu() {
        add_options_page(
            'NOVA AI Assistant',
            'NOVA AI Assistant',
            'manage_options',
            'digitalsnova-nova-ai',
            [\$this, 'render_settings_page']
        );
    }

    public function register_settings() {
        register_setting('nova_ai_settings_group', self::OPTION_WIDGET_ID, [
            'type' => 'string',
            'sanitize_callback' => function (\$val) {
                return preg_replace('/[^A-Za-z0-9_\\-]/', '', (string)\$val);
            },
            'default' => self::PRECONFIGURED_WIDGET_ID
        ]);
        register_setting('nova_ai_settings_group', self::OPTION_ENABLED, [
            'type' => 'string',
            'sanitize_callback' => function (\$val) { return \$val ? '1' : '0'; },
            'default' => '1'
        ]);
    }

    public function active_widget_id(\$override = '') {
        \$cand = \$override !== '' ? \$override : get_option(self::OPTION_WIDGET_ID, self::PRECONFIGURED_WIDGET_ID);
        if (\$cand === '') \$cand = self::PRECONFIGURED_WIDGET_ID;
        return preg_replace('/[^A-Za-z0-9_\\-]/', '', (string)\$cand);
    }

    public function render_settings_page() {
        \$wid = esc_attr(\$this->active_widget_id());
        \$enabled = get_option(self::OPTION_ENABLED, '1') === '1';
        \$pre = esc_html(self::PRECONFIGURED_WIDGET_ID ?: 'None (enter manually)');
        ?>
        <div class="wrap">
            <h1>DigitalsNova NOVA AI Assistant</h1>
            <p>Pre-linked Business: <strong>{$bizSafe}</strong> <?php if ('{$siteSafe}' !== '') echo ' &bull; ' . esc_html('{$siteSafe}'); ?></p>
            <p>Preconfigured Widget ID: <code><?php echo \$pre; ?></code></p>
            <form method="post" action="options.php">
                <?php settings_fields('nova_ai_settings_group'); ?>
                <table class="form-table">
                    <tr>
                        <th scope="row">Enable Site-Wide Assistant</th>
                        <td>
                            <label><input type="checkbox" name="<?php echo esc_attr(self::OPTION_ENABLED); ?>" value="1" <?php checked(\$enabled, true); ?> /> Show NOVA AI on all WordPress &amp; WooCommerce pages</label>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="nova_ai_widget_id">Public Widget ID</label></th>
                        <td>
                            <input name="<?php echo esc_attr(self::OPTION_WIDGET_ID); ?>" id="nova_ai_widget_id" type="text" value="<?php echo \$wid; ?>" class="regular-text" placeholder="pub_nv_..." />
                            <p class="description">Automatically prefilled when downloaded from NOVA Studio. Optional shortcode override: <code>[nova_ai id="<?php echo \$wid ?: 'PUBLIC_WIDGET_ID'; ?>"]</code></p>
                        </td>
                    </tr>
                </table>
                <?php submit_button('Save NOVA AI Settings'); ?>
            </form>
            <hr />
            <p>After saving, visit your homepage once and click <strong>Verify Installation</strong> inside <a href="https://digitalsnova.com/nova-ai/studio/" target="_blank" rel="noopener">NOVA Studio</a>.</p>
        </div>
        <?php
    }

    private function script_tag(\$widget_id, \$platform = 'wordpress') {
        if (self::\$rendered) return '';
        \$clean = preg_replace('/[^A-Za-z0-9_\\-]/', '', (string)\$widget_id);
        if (\$clean === '') return '';
        self::\$rendered = true;
        \$plat = (class_exists('WooCommerce') || function_exists('WC')) ? 'woocommerce' : \$platform;
        return '<script src="https://digitalsnova.com/nova/embed.js" data-widget-id="' . esc_attr(\$clean) . '" data-platform="' . esc_attr(\$plat) . '" async></script>';
    }

    public function render_global_embed() {
        if (is_admin() || get_option(self::OPTION_ENABLED, '1') !== '1') return;
        \$wid = \$this->active_widget_id();
        if (\$wid !== '') {
            echo "\n" . \$this->script_tag(\$wid) . "\n";
        }
    }

    public function render_shortcode(\$atts = []) {
        \$pairs = shortcode_atts(['id' => \$this->active_widget_id()], \$atts, 'nova_ai');
        return \$this->script_tag(\$pairs['id']);
    }
}

new DigitalsNova_Nova_AI_Plugin();
PHP;
    }
}

if (!function_exists('novaSaasBuildInstallCatalog')) {
    function novaSaasBuildInstallCatalog($asst, $embedOrigin = 'https://digitalsnova.com') {
        $wid = novaSaasInstallSanitizeWidgetId($asst['widget_id'] ?? '');
        $name = (string)($asst['name'] ?? 'NOVA AI Assistant');
        $domain = (string)($asst['primary_domain'] ?? '');
        $origin = rtrim((string)$embedOrigin, '/');
        $script = "<script src=\"{$origin}/nova/embed.js\" data-widget-id=\"{$wid}\" async></script>";

        $reactCode = <<<JSX
import { useEffect } from 'react';

/**
 * NOVA AI Assistant Component for React ({$name})
 * Strict-Mode & route-change safe (prevents duplicate widget initialization).
 */
export default function NovaAssistant({ widgetId = '{$wid}' }) {
  useEffect(() => {
    if (typeof document === 'undefined' || !widgetId) return;
    const selector = 'script[data-nova-loader="' + widgetId + '"]';
    if (!document.querySelector(selector)) {
      const s = document.createElement('script');
      s.src = '{$origin}/nova/embed.js';
      s.async = true;
      s.setAttribute('data-widget-id', widgetId);
      s.setAttribute('data-platform', 'react');
      s.setAttribute('data-nova-loader', widgetId);
      document.body.appendChild(s);
    } else if (window.DigitalsNovaEmbed && typeof window.DigitalsNovaEmbed.mount === 'function') {
      window.DigitalsNovaEmbed.mount();
    }
    return () => {
      if (window.DigitalsNovaEmbed && typeof window.DigitalsNovaEmbed.destroy === 'function') {
        window.DigitalsNovaEmbed.destroy();
      }
    };
  }, [widgetId]);

  return null;
}
JSX;

        $nextjsCode = <<<TSX
'use client';

import { useEffect } from 'react';
import Script from 'next/script';

/**
 * NOVA AI Assistant Component for Next.js App Router & Pages Router ({$name})
 */
export default function NovaAssistant({ widgetId = '{$wid}' }: { widgetId?: string }) {
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && (window as any).DigitalsNovaEmbed?.destroy) {
        (window as any).DigitalsNovaEmbed.destroy();
      }
    };
  }, []);

  return (
    <Script
      id="nova-ai-embed-script"
      src="{$origin}/nova/embed.js"
      data-widget-id={widgetId}
      data-platform="nextjs"
      strategy="afterInteractive"
    />
  );
}
TSX;

        $shopifySnippet = "{% comment %}\n  NOVA AI Assistant for {$name} ({$domain})\n  Paste before </body> in Online Store -> Themes -> Edit code -> layout/theme.liquid\n{% endcomment %}\n<script src=\"{$origin}/nova/embed.js\" data-widget-id=\"{$wid}\" data-platform=\"shopify\" async></script>";

        $htmlExample = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>{$name} — Live Website Example</title>\n</head>\n<body>\n  <h1>Welcome to {$name}</h1>\n  <p>Your NOVA AI assistant loads asynchronously from the footer.</p>\n\n  <!-- Paste right before closing </body> in your global website footer -->\n  {$script}\n</body>\n</html>\n";

        $platforms = [
            'shopify' => [
                'id' => 'shopify', 'name' => 'Shopify', 'badge' => 'Online Store',
                'packageLabel' => 'Download Shopify Snippet (.liquid)',
                'kitLabel' => 'Download Complete Shopify Kit (.zip)',
                'code' => $shopifySnippet,
                'disclosure' => 'Installed via your theme layout without requiring third-party app store review.',
                'steps' => [
                    'Open Shopify Admin.',
                    'Go to Online Store -> Themes.',
                    'Duplicate/back up your active theme first.',
                    'Click (...) -> Edit code.',
                    'Open layout/theme.liquid.',
                    'Paste the generated snippet right before closing </body>.',
                    'Save, visit your storefront, and click Verify Installation.'
                ]
            ],
            'wordpress' => [
                'id' => 'wordpress', 'name' => 'WordPress', 'badge' => '1-Click Plugin ZIP',
                'packageLabel' => 'Download Preconfigured WP Plugin (.zip)',
                'kitLabel' => 'Download Complete WordPress Kit (.zip)',
                'code' => "[nova_ai id=\"{$wid}\"]",
                'disclosure' => 'Preconfigured with your Public Widget ID (no manual ID copy-paste needed; no secrets stored).',
                'steps' => [
                    'Download your preconfigured WordPress plugin ZIP.',
                    'Open WordPress Admin.',
                    'Go to Plugins -> Add New -> Upload Plugin.',
                    'Upload the ZIP file and click Install Now.',
                    'Click Activate Plugin (site-wide assistant activates immediately).',
                    'Visit your website homepage and click Verify Installation.'
                ]
            ],
            'woocommerce' => [
                'id' => 'woocommerce', 'name' => 'WooCommerce', 'badge' => 'Store + Catalog Ready',
                'packageLabel' => 'Download Preconfigured WooCommerce Plugin (.zip)',
                'kitLabel' => 'Download Complete WooCommerce Kit (.zip)',
                'code' => "[nova_ai id=\"{$wid}\"]",
                'disclosure' => 'Same official plugin automatically detects WooCommerce and avoids duplicate footer + shortcode widgets.',
                'steps' => [
                    'Download your preconfigured WooCommerce-ready plugin ZIP.',
                    'Open WordPress Admin -> Plugins -> Add New -> Upload Plugin.',
                    'Upload the ZIP and click Activate Plugin.',
                    'Verify your store product pages load the NOVA robot launcher.',
                    'Click Verify Installation below to confirm live connection.'
                ]
            ],
            'html' => [
                'id' => 'html', 'name' => 'HTML / PHP', 'badge' => 'Universal Script',
                'packageLabel' => 'Download HTML Footer Example (.html)',
                'kitLabel' => 'Download HTML / PHP Installation Kit (.zip)',
                'code' => $script,
                'disclosure' => 'Place once in your shared global footer file (e.g. footer.php or index.html before </body>) so it appears across all pages.',
                'steps' => [
                    'Copy the async JavaScript snippet below.',
                    'Open your shared website footer layout or HTML template.',
                    'Paste the snippet immediately before the closing </body> tag.',
                    'Publish/upload the file, open a page on your domain, and click Verify Installation.'
                ]
            ],
            'react' => [
                'id' => 'react', 'name' => 'React', 'badge' => 'StrictMode-Safe JSX',
                'packageLabel' => 'Download NovaAssistant.jsx',
                'kitLabel' => 'Download React Component Kit (.zip)',
                'code' => $reactCode,
                'disclosure' => 'Safe for React 18/19 Strict Mode double-effects and SPA route changes without duplicate launchers.',
                'steps' => [
                    'Download or copy NovaAssistant.jsx into src/components/NovaAssistant.jsx.',
                    'Import and render <NovaAssistant /> once inside your root src/App.jsx.',
                    'Deploy your React app and click Verify Installation.'
                ]
            ],
            'nextjs' => [
                'id' => 'nextjs', 'name' => 'Next.js', 'badge' => 'App & Pages Router',
                'packageLabel' => 'Download NovaAssistant.tsx',
                'kitLabel' => 'Download Next.js Integration Kit (.zip)',
                'code' => $nextjsCode,
                'disclosure' => 'Uses next/script strategy="afterInteractive" for zero hydration mismatch and fast Core Web Vitals.',
                'steps' => [
                    'Save NovaAssistant.tsx into components/NovaAssistant.tsx.',
                    'App Router: render <NovaAssistant /> inside app/layout.tsx before </body> (or inside pages/_app.tsx for Pages Router).',
                    'Deploy and click Verify Installation.'
                ]
            ],
            'wix' => [
                'id' => 'wix', 'name' => 'Wix', 'badge' => 'Custom Code',
                'packageLabel' => 'Download Wix Snippet & Guide (.txt)',
                'kitLabel' => 'Download Wix Installation Kit (.zip)',
                'code' => $script,
                'disclosure' => 'Note: Wix requires a connected custom domain and a paid Wix plan that includes Dashboard -> Settings -> Custom Code.',
                'steps' => [
                    'Open Wix Dashboard -> Settings -> Custom Code (under Development & Integrations).',
                    'Click + Add Custom Code in the Body - end section.',
                    'Paste the snippet, set Load Code on Each New Page, and click Apply.',
                    'Visit your live Wix domain and click Verify Installation.'
                ]
            ],
            'webflow' => [
                'id' => 'webflow', 'name' => 'Webflow', 'badge' => 'Site Footer Code',
                'packageLabel' => 'Download Webflow Snippet & Guide (.txt)',
                'kitLabel' => 'Download Webflow Installation Kit (.zip)',
                'code' => $script,
                'disclosure' => 'Note: Webflow Footer Custom Code requires a Webflow Site Plan (Starter free sites disallow custom site-wide scripts).',
                'steps' => [
                    'Open Webflow Project Settings -> Custom Code.',
                    'Paste the generated snippet into the Footer Code box.',
                    'Save changes and Publish to your custom domain.',
                    'Click Verify Installation to confirm heartbeat.'
                ]
            ],
            'other' => [
                'id' => 'other', 'name' => 'Other Platform', 'badge' => 'Squarespace / Ghost / Custom',
                'packageLabel' => 'Download Universal Snippet (.html)',
                'kitLabel' => 'Download Universal Installation Kit (.zip)',
                'code' => $script,
                'disclosure' => 'Works on any website builder supporting asynchronous <script> footer tags without CSP blocking digitalsnova.com.',
                'steps' => [
                    'Open your website builder Header/Footer Code Injection settings.',
                    'Paste the generated snippet into the Footer / Before </body> box.',
                    'If your site sets Content-Security-Policy, allow https://digitalsnova.com in script-src, frame-src, and connect-src.',
                    'Save, visit a public page, and click Verify Installation.'
                ]
            ]
        ];

        return [
            'widgetId' => $wid,
            'assistantName' => $name,
            'domain' => $domain,
            'embedOrigin' => $origin,
            'universalScript' => $script,
            'htmlExample' => $htmlExample,
            'reactCode' => $reactCode,
            'nextjsCode' => $nextjsCode,
            'shopifySnippet' => $shopifySnippet,
            'wpShortcode' => "[nova_ai id=\"{$wid}\"]",
            'platforms' => $platforms
        ];
    }
}

if (!function_exists('novaSaasRecommendPlatformKey')) {
    function novaSaasRecommendPlatformKey($detectedPlatform = '') {
        $p = strtolower((string)$detectedPlatform);
        if (strpos($p, 'shopify') !== false) return 'shopify';
        if (strpos($p, 'woocommerce') !== false) return 'woocommerce';
        if (strpos($p, 'wordpress') !== false) return 'wordpress';
        if (strpos($p, 'next') !== false) return 'nextjs';
        if (strpos($p, 'react') !== false) return 'react';
        if (strpos($p, 'wix') !== false) return 'wix';
        if (strpos($p, 'webflow') !== false) return 'webflow';
        return 'html';
    }
}

if (!function_exists('novaSaasBuildDeveloperHandoff')) {
    function novaSaasBuildDeveloperHandoff($asst, $platformId, $embedOrigin = 'https://digitalsnova.com') {
        $cat = novaSaasBuildInstallCatalog($asst, $embedOrigin);
        $pKey = isset($cat['platforms'][$platformId]) ? $platformId : 'html';
        $pInfo = $cat['platforms'][$pKey];
        $stepsTxt = '';
        foreach ($pInfo['steps'] as $i => $st) {
            $stepsTxt .= ($i + 1) . ". {$st}\n";
        }
        $summary = "NOVA AI Website Installation Brief\n"
            . "====================================\n"
            . "Assistant Name: {$cat['assistantName']}\n"
            . "Website Domain: " . ($cat['domain'] ?: 'Not set yet') . "\n"
            . "Selected Platform: {$pInfo['name']}\n"
            . "Public Widget ID: {$cat['widgetId']}\n\n"
            . "Installation Code:\n"
            . "------------------\n"
            . "{$pInfo['code']}\n\n"
            . "Step-by-Step Instructions:\n"
            . "--------------------------\n"
            . $stepsTxt . "\n"
            . "Important Notes:\n"
            . "- Notice there are NO API keys or passwords needed in website code.\n"
            . "- Once installed, load any public page on your domain and ask the business owner to click 'Verify Installation' in NOVA Studio.\n"
            . "- Support: support@digitalsnova.com | https://digitalsnova.com/nova-ai\n";
        return [
            'platform' => $pKey,
            'platformName' => $pInfo['name'],
            'subject' => "Install NOVA AI Assistant on {$cat['domain']} ({$pInfo['name']})",
            'body' => $summary,
            'mailto' => 'mailto:?subject=' . rawurlencode("Install NOVA AI Assistant on {$cat['domain']} ({$pInfo['name']})") . '&body=' . rawurlencode($summary)
        ];
    }
}
