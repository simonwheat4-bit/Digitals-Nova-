/* ==========================================================================
   DigitalsNova — Shared Public Brand & Contact Configuration (Single Source)
   Owner-authorized public contact channels only.
   WhatsApp URL remains disabled until business WhatsApp activation is verified.
   ========================================================================== */
(function (global) {
  'use strict';

  var BRAND_CONFIG = Object.freeze({
    brandName: 'DigitalsNova',
    domain: 'https://digitalsnova.com',
    hq: 'Karachi, Pakistan',
    email: 'digitalsnovaofficial@gmail.com',
    mailtoHref: 'mailto:digitalsnovaofficial@gmail.com',
    phoneLocal: '03492116670',
    phoneDisplay: '+92 349 2116670',
    phoneE164: '+923492116670',
    telHref: 'tel:+923492116670',
    whatsappVerified: false,
    whatsappHref: null,
    supportHours: 'Mon - Sat, 10:00 AM - 8:00 PM PKT (Remote coverage for UAE, UK, USA, CA & AU)',
  });

  global.DIGITALSNOVA_BRAND_CONFIG = BRAND_CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
