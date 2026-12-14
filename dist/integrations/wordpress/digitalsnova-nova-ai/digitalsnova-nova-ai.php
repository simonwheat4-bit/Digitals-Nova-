<?php
/**
 * Plugin Name: DigitalsNova NOVA AI Assistant
 * Plugin URI: https://digitalsnova.com/service-ai-automation
 * Description: Embed your trained NOVA AI website assistant cleanly on WordPress & WooCommerce using async loading and shortcode [nova_ai id="PUBLIC_WIDGET_ID"].
 * Version: 1.0.0
 * Author: DigitalsNova
 * Author URI: https://digitalsnova.com
 * License: GPL-2.0+
 */

if (!defined('ABSPATH')) {
    exit;
}

class DigitalsNova_Nova_AI_Plugin {
    const OPTION_WIDGET_ID = 'nova_ai_widget_id';
    const OPTION_POSITION = 'nova_ai_position';

    public function __construct() {
        add_action('admin_menu', [$this, 'add_admin_menu']);
        add_action('admin_init', [$this, 'register_settings']);
        add_action('wp_footer', [$this, 'render_global_embed']);
        add_shortcode('nova_ai', [$this, 'render_shortcode']);
    }

    public function add_admin_menu() {
        add_options_page(
            'NOVA AI Assistant',
            'NOVA AI Assistant',
            'manage_options',
            'digitalsnova-nova-ai',
            [$this, 'render_settings_page']
        );
    }

    public function register_settings() {
        register_setting('nova_ai_settings_group', self::OPTION_WIDGET_ID, [
            'type' => 'string',
            'sanitize_callback' => 'sanitize_text_field'
        ]);
        register_setting('nova_ai_settings_group', self::OPTION_POSITION, [
            'type' => 'string',
            'sanitize_callback' => 'sanitize_text_field',
            'default' => 'right'
        ]);
    }

    public function render_settings_page() {
        $wid = esc_attr(get_option(self::OPTION_WIDGET_ID, ''));
        ?>
        <div class="wrap">
            <h1>DigitalsNova NOVA AI Assistant</h1>
            <p>Connect your trained AI chatbot from <a href="https://digitalsnova.com/nova-ai/studio/" target="_blank" rel="noopener">NOVA AI Studio</a>.</p>
            <form method="post" action="options.php">
                <?php settings_fields('nova_ai_settings_group'); ?>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="nova_ai_widget_id">Public Widget ID</label></th>
                        <td>
                            <input name="<?php echo esc_attr(self::OPTION_WIDGET_ID); ?>" id="nova_ai_widget_id" type="text" value="<?php echo $wid; ?>" class="regular-text" placeholder="pub_nv_..." />
                            <p class="description">Find your Widget ID inside NOVA AI Studio &rarr; Installation. Or use shortcode <code>[nova_ai id="PUBLIC_WIDGET_ID"]</code> on specific pages.</p>
                        </td>
                    </tr>
                </table>
                <?php submit_button('Save NOVA AI Settings'); ?>
            </form>
        </div>
        <?php
    }

    private function script_tag($widget_id) {
        $clean = preg_replace('/[^A-Za-z0-9_\-]/', '', (string)$widget_id);
        if ($clean === '') return '';
        return '<script src="https://digitalsnova.com/nova/embed.js" data-widget-id="' . esc_attr($clean) . '" data-platform="wordpress" async></script>';
    }

    public function render_global_embed() {
        if (is_admin()) return;
        $wid = trim((string)get_option(self::OPTION_WIDGET_ID, ''));
        if ($wid !== '') {
            echo "\n" . $this->script_tag($wid) . "\n";
        }
    }

    public function render_shortcode($atts = []) {
        $pairs = shortcode_atts(['id' => get_option(self::OPTION_WIDGET_ID, '')], $atts, 'nova_ai');
        return $this->script_tag($pairs['id']);
    }
}

new DigitalsNova_Nova_AI_Plugin();
