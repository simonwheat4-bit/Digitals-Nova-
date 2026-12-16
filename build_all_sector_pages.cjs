const fs = require('fs');

const sectorsData = {
  clinics: {
    fileName: 'clinics.html',
    canonicalSlug: 'clinics',
    sectorKey: 'CLINIC_HMS',
    store: 'clinic',
    batName: 'DigitalsNova-Clinic-HMS-Windows-Setup.bat',
    industryName: 'Clinic / Hospital',
    shortLabel: 'Clinics & Hospitals (HMS)',
    appCategory: 'HealthCareApplication, BusinessApplication',
    pageTitle: 'Clinic & Hospital Management Software (HMS) | DigitalSnove',
    metaDesc: 'Cloud Clinic & Hospital HMS for aesthetic, dental & OPD clinics. Thermal tokens, QR patient EMR, multi-session ledgers, doctor splits & daily Z-Reports.',
    heroEyebrow: '🏥 HEALTHCARE CLINIC & HOSPITAL SUITE (HMS)',
    heroH1: 'Clinic & Hospital Management Software Built for Daily OPD Speed',
    heroDesc: 'Designed alongside aesthetic centers, dental practices, and busy outpatient clinics worldwide. Generate OPD tokens in under 2 seconds, manage multi-session treatment installments without paper registers, calculate doctor fee splits automatically, and keep every branch’s data strictly isolated.',
    monthlyPriceNum: '7,999',
    annualPriceNum: '79,990',
    annualEquiv: '6,665',
    annualSave: '15,998',
    threeYearPriceNum: '229,000',
    threeYearSave: '58,964',
    accentColor: '#4F46E5',
    mockPreview: {
      badge: 'OPD RECEPTION • LIVE SHIFT',
      status: 'SYNCED • MAIN BRANCH',
      title: 'Patient Treatment Ledger & Counter',
      sub: 'MR# PAT-1048 • Zainab Tariq (0300-4189210)',
      rows: [
        ['Active Package', 'HydraFacial + Laser (Session 2 of 5)', '#4F46E5'],
        ['Paid Today (Card / Cash)', 'PKR 8,000 • Slip Sent on WhatsApp', '#4F46E5'],
        ['Remaining Package Dues', 'PKR 12,000 (Auto-Tracked)', '#EEF2FF'],
        ['Doctor Commission Split', '70% Consultant / 30% Clinic', '#E2E8F0']
      ]
    },
    painSection: {
      eyebrow: 'REAL CLINIC WORKFLOW CHALLENGES SOLVED',
      heading: 'Why Growing Clinics Outgrow Notebooks & Legacy Desktop Tools',
      intro: 'When a clinic handles 40 to 250 patients a day across multiple consultation rooms or branches, small gaps in billing and session records quickly turn into revenue leakage and front-desk disputes.',
      items: [
        {
          icon: '📓',
          problem: 'Lost Advance Payments & Session Disputes',
          solution: 'Patients on 3- to 8-session dermatology, dental, or physiotherapy packages often ask how many visits remain. DigitalSnove maintains an immutable session-by-session ledger showing completed dates, partial payments, and exact remaining dues per branch.'
        },
        {
          icon: '🩺',
          problem: 'End-of-Day Doctor Settlement Friction',
          solution: 'Instead of manually adding paper slips at 10 PM, every consultation and procedure automatically calculates consultant vs clinic percentage splits (e.g., 70/30 or fixed fees) straight into your daily Z-Report.'
        },
        {
          icon: '🏢',
          problem: 'Multi-Branch Staff Seeing Other Branches’ Records',
          solution: 'Each clinic branch gets its own scoped counter, patient directory, inventory, and staff login credentials (such as reception.yourclinic) while clinic owners can inspect a single branch or view consolidated totals anytime.'
        }
      ]
    },
    featuresEyebrow: 'CLINICAL & FINANCIAL ARCHITECTURE',
    featuresHeading: 'Every Module Your Reception, Doctors & Admin Need',
    featuresIntro: 'Engineered from real clinic desk workflows—zero cluttered menus, instant barcode or treatment search, and full audit accountability.',
    featuresList: [
      {
        icon: '🏥',
        title: 'Digital OPD Reception & Thermal Queue',
        desc: 'Issue crisp 80mm thermal OPD tokens in under 2 seconds with doctor name, room number, and serial token. Waiting areas stay organized even during peak evening clinic hours.',
        pill: '✓ 1.5s Token Print • Zero Queue Confusion'
      },
      {
        icon: '📱',
        title: 'Patient QR Profile & Treatment History',
        desc: 'Assign every patient a permanent MR# and scannable QR code. Receptionists pull up previous visits, session notes, pending balances, and pharmacy purchases with one scan.',
        pill: '✓ Instant MR# Lookup • Longitudinal History'
      },
      {
        icon: '📋',
        title: 'Multi-Session Installment Ledgers',
        desc: 'Create packages for Laser Hair Removal, PRP, Dental Implants, or Ortho therapy. Accept advance deposits, mark sessions completed individually, and collect milestone dues cleanly.',
        pill: '✓ Session Counter • Clear Due Alerts'
      },
      {
        icon: '🩺',
        title: 'Automated Doctor Fee Commission Splits',
        desc: 'Configure per-doctor or per-procedure commission percentages. At shift closing, print a clear breakdown showing exactly what the clinic retains and what each specialist earned.',
        pill: '✓ Exact Payout Logs • Zero Manual Math'
      },
      {
        icon: '🔐',
        title: '4-Digit Owner PIN Anti-Fraud Controls',
        desc: 'Front-desk cashiers cannot delete paid invoices, apply unapproved discounts, or alter package totals without entering the clinic owner’s 4-digit PIN or receiving remote approval.',
        pill: '✓ PIN-Locked Discounts • Edit Audit Trail'
      },
      {
        icon: '💬',
        title: 'Branded WhatsApp Receipts & Daily Z-Report',
        desc: 'Dispatch digital invoices with clinic logo and branch address directly to patient WhatsApp. Close evening shifts with automated drawer reconciliation across Cash, Card, and Bank.',
        pill: '✓ Paperless WhatsApp Slips • Shift Drawer Lock'
      }
    ],
    rolesHeading: 'Role-Based Access Built for Clinical Accountability',
    rolesIntro: 'Every team member sees only what their counter or department requires—preventing accidental edits and protecting financial accuracy.',
    roles: [
      {
        badge: 'FRONT DESK / CASHIER',
        title: 'Fast Patient Billing & Session Check-In',
        points: [
          'Register new patients, issue OPD tokens, and bill treatments or skincare products in seconds.',
          'Mark package sessions complete with date/time stamps and accept remaining installment payments.',
          'Add new clinic treatment packages directly from POS when authorized, without touching owner settings.'
        ]
      },
      {
        badge: 'BRANCH ADMIN / MANAGER',
        title: 'Branch Oversight & Staff Work Audits',
        points: [
          'Filter patient ledgers by branch, specific calendar day, week, or month for accurate daily reconciliations.',
          'Inspect per-staff work & sales reports across Cash, Card, and Online Transfer drawers.',
          'Approve or review edited ledgers with full audit timestamps and reason tracking.'
        ]
      },
      {
        badge: 'CLINIC OWNER / DIRECTOR',
        title: 'Multi-Branch Control & Profit Clarity',
        points: [
          'Toggle seamlessly between individual branches (e.g., Main vs Zamzama) or view merged executive totals.',
          'Lock sensitive discount overrides and invoice voids behind your private 4-digit Owner PIN.',
          'Export complete sales journals, dues ledgers, and inventory valuations to Excel/CSV anytime.'
        ]
      }
    ],
    hardwareSpecs: [
      { label: 'Receipt & Token Printing', val: '80mm & 58mm ESC/POS Thermal Printers (USB / LAN / Bluetooth)' },
      { label: 'Offline Failover Mode', val: 'Local IndexedDB / SQLite buffer continues billing if fiber/PTCL drops' },
      { label: 'Barcode & QR Scanning', val: 'Standard 1D/2D USB & Wireless scanners for products and patient MR# cards' },
      { label: 'Multi-Device Ready', val: 'Windows Desktop App (.bat launcher), Chrome/Edge Web, Tablets & Mobile' }
    ],
    comparisonHeading: 'Paper Registers & Basic Software vs. DigitalSnove Clinic HMS',
    comparisonRows: [
      ['Multi-Session Dues Tracking', 'Manual notebooks; lost pages cause patient disputes', 'Exact session count, paid history & balance badge per branch'],
      ['Branch Data Separation', 'Mixed spreadsheets across clinics with manual filtering', 'Dedicated branch portals + instant merged owner view'],
      ['Staff Discount & Edit Control', 'Cashiers edit bills freely with zero audit history', '4-digit Owner PIN lock + mandatory edit reason & timestamp'],
      ['Doctor Commission Calculation', '2+ hours of nightly tallying on paper slips', 'Calculated automatically per invoice & Z-Report'],
      ['Internet Outage Continuity', 'Cloud-only apps freeze; billing halts completely', 'Offline failover saves receipts locally and syncs automatically']
    ],
    pricingHeading: 'Transparent Licensing for Single & Multi-Branch Clinics',
    pricingBullets: {
      monthly: [
        'Full OPD, Treatment Ledgers & Clinic POS',
        'Multi-Branch Ready (Isolated Staff Counters)',
        '100% Offline Failover + Auto Cloud Sync',
        'Owner PIN Discount Lock & Edit Audit Trail',
        'WhatsApp Digital Receipts & Z-Report Closing'
      ],
      yearly: [
        'Everything in Monthly Plan (2 Months FREE)',
        'Priority WhatsApp & Remote AnyDesk Onboarding',
        'Custom Clinic Logo, Address & Receipt Header Setup',
        'Free Import of Existing Patient & Treatment Lists',
        'Automated Nightly Cloud Database Backups'
      ],
      threeYear: [
        'Zero Monthly Subscription Bills for 36 Months',
        'Unlimited Staff Logins & Front-Desk Terminals',
        'Multi-Branch Executive Consolidation Included',
        'Dedicated Deployment Engineer & Staff Training',
        'Cryptographic Offline License Key + All Updates'
      ]
    },
    eeat: {
      badge: 'FIELD-TESTED CLINICAL ARCHITECTURE • LAST REVIEWED DEC 2026',
      title: 'Engineered With Real Clinic Administrators & Reception Teams',
      body: 'DigitalSnove Clinic HMS was refined directly alongside multi-branch dermatology, dental, and outpatient centers worldwide. Every control—from branch-scoped staff logins and cash drawer handovers to single-click treatment additions and calendar-day reporting—addresses real operational gaps observed at busy reception desks. You retain full ownership of your patient and financial records with one-click CSV/Excel exports anytime.'
    },
    faqs: [
      {
        q: 'Can we run multiple clinic branches under one account while keeping staff data separate?',
        a: 'Yes. You can create dedicated branches (for example Main Branch and Zamzama Branch). Staff assigned to a specific branch only see and bill patients for their own branch with that branch’s logo and location on receipts, while clinic admins can view each branch separately or merged.'
      },
      {
        q: 'What happens if our clinic internet goes down during peak OPD hours?',
        a: 'The POS and Windows Desktop setup cache active catalogs, patient records, and invoices locally in the browser/desktop database. Receptionists keep billing and printing thermal tokens smoothly, and queued records sync back to the cloud server once connectivity returns.'
      },
      {
        q: 'How does the multi-session treatment ledger prevent payment confusion?',
        a: 'When a patient enrolls in a multi-visit procedure (e.g., 5 sessions for Rs. 25,000), each visit records the date, session number, amount collected, payment method (Cash/Card/Bank), and updated balance due. Any authorized edit logs a visible audit badge.'
      },
      {
        q: 'Does it work with standard 80mm thermal printers and barcode scanners?',
        a: 'Yes. Any standard Windows-compatible 80mm or 58mm thermal receipt printer and plug-and-play USB barcode scanner works immediately without specialized hardware lock-in.'
      },
      {
        q: 'Can we import our existing patients and treatment price list before going live?',
        a: 'Yes. On Annual and 3-Year plans our onboarding team helps migrate your treatment catalog and opening inventory free of charge, or your admin can add treatments and packages directly inside the portal in minutes.'
      }
    ]
  },

  restaurants: {
    fileName: 'restaurants.html',
    canonicalSlug: 'restaurants',
    sectorKey: 'RESTAURANT',
    store: 'naveedresturent',
    batName: 'DigitalsNova-Restaurant-POS-Windows-Setup.bat',
    industryName: 'Restaurants, Cafes & Food Outlets',
    shortLabel: 'Restaurants & Cafes POS',
    appCategory: 'BusinessApplication, FoodEstablishment',
    pageTitle: 'Restaurant, Cafe & KOT POS Software | DigitalSnove',
    metaDesc: 'Cloud Restaurant & Cafe POS for dine-in, takeaway & delivery. Instant KOT/BOT kitchen printing, visual table floor plan T1–T12, and recipe stock control.',
    heroEyebrow: '🍽️ RESTAURANT, CAFE & CLOUD KITCHEN POS SUITE',
    heroH1: 'Restaurant & Cafe POS Engineered for Dinner Rush & Kitchen Speed',
    heroDesc: 'Built for desi karahi houses, fast-food chains, specialty cafes, and cloud kitchens. Fire thermal Kitchen Order Tickets (KOT/BOT) in under a second, track occupied dining tables visually, monitor waiter sales separately, and deduct raw kitchen ingredients per dish sold.',
    monthlyPriceNum: '6,999',
    annualPriceNum: '69,990',
    annualEquiv: '5,832',
    annualSave: '13,998',
    threeYearPriceNum: '199,000',
    threeYearSave: '52,964',
    accentColor: '#4F46E5',
    mockPreview: {
      badge: 'DINING FLOOR & KOT • LIVE',
      status: 'KITCHEN PRINTER READY',
      title: 'Table Floor & Kitchen Ticket Session',
      sub: 'Table T-04 • Dine-In (4 Guests) • Waiter: Ali',
      rows: [
        ['Running Order (KOT #892)', 'Chicken Karahi Full, 4x Garlic Naan, 2x Mint', '#4F46E5'],
        ['Kitchen Status', 'Fired to Grill Station • 08m elapsed', '#4F46E5'],
        ['Order Mode Split', 'Dine-In / Takeaway / Rider Dispatch', '#EEF2FF'],
        ['Running Table Bill', 'PKR 3,650 (Ready for Split or Checkout)', '#E2E8F0']
      ]
    },
    painSection: {
      eyebrow: 'SOLVING REAL KITCHEN & COUNTER BOTTLENECKS',
      heading: 'Eliminate Missed Orders, Kitchen Chaos & Raw Stock Leakage',
      intro: 'Friday night dining rushes expose every flaw in generic retail software or handwritten order pads. DigitalSnove aligns captains, kitchen cooks, cashiers, and owners on one live floor screen.',
      items: [
        {
          icon: '🔥',
          problem: 'Verbal Mix-Ups Between Waiters & Chefs',
          solution: 'Every order sends a clear thermal KOT/BOT directly to kitchen or bar printers showing table number, portion size (Half / Full), spice notes, and exact firing time—no illegible handwriting.'
        },
        {
          icon: '🥩',
          problem: 'Unknown Raw Ingredient Wastage & Theft',
          solution: 'Link menu items to raw kitchen recipes (e.g., 250g chicken + 40g cheese per burger). Each plate punched automatically deducts raw inventory grams so you catch shrinkage immediately.'
        },
        {
          icon: '🪑',
          problem: 'Unsettled Tables & Takeaway Queue Jams',
          solution: 'Visual floor tiles (T1 to T12, VIP Hall, Takeaway, Delivery) show vacant vs active vs billed tables at a glance, letting cashiers park running tables while clearing fast takeaway parcels.'
        }
      ]
    },
    featuresEyebrow: 'FOOD & HOSPITALITY WORKFLOW ENGINE',
    featuresHeading: 'Built for Fast Service Across Dine-In, Takeaway & Delivery',
    featuresIntro: 'From quick-service burger counters to multi-floor family dining restaurants, run every station cleanly from one cloud portal.',
    featuresList: [
      {
        icon: '🍳',
        title: 'Instant Thermal KOT & BOT Printing',
        desc: 'Separate food items for the kitchen and drinks/desserts for the beverage counter automatically. Support modifiers like Extra Cheese, Less Spicy, or No Onion directly on tickets.',
        pill: '✓ Sub-Second KOT • Chef Modification Notes'
      },
      {
        icon: '🪑',
        title: 'Visual Dining Room Table Floor Map',
        desc: 'Manage tables T1 through T12+, family halls, and outdoor seating on one clean grid. Add mid-meal courses (tea, naan, drinks) onto an already open table without starting a second bill.',
        pill: '✓ Live Table States • Add-On Courses'
      },
      {
        icon: '👔',
        title: 'Waiter Tagging & Server Sales Reports',
        desc: 'Assign each table order to its server or captain. At shift close, review itemized sales, order counts, and tip totals per waiter transparently.',
        pill: '✓ Server Accountability • Waiter Performance'
      },
      {
        icon: '🥩',
        title: 'Recipe-Level Ingredient Stock Deduction',
        desc: 'Define exact ingredient ratios for every dish or deal. Monitor flour, meat, oil, dairy, and packaging boxes automatically so morning kitchen prep never runs short.',
        pill: '✓ Auto Gram Deduction • Wastage Alerts'
      },
      {
        icon: '🛵',
        title: 'Unified Takeaway & Delivery Dispatch',
        desc: 'Capture caller phone number, delivery address, and assigned rider in seconds. Print rider dispatch slips showing exact Cash-on-Delivery due totals.',
        pill: '✓ Caller Lookup • Rider COD Tracking'
      },
      {
        icon: '📸',
        title: 'Visual Menu Photos, Portions & Deals',
        desc: 'Upload appetizing dish images and organize menus into BBQ, Karahi, Fast Food, Platter Deals, and Beverages with Half/Full/Family variants for faster cashier tapping.',
        pill: '✓ Visual Touch Tiles • Deal & Portion Variants'
      }
    ],
    rolesHeading: 'Structured Control for Floor, Kitchen & Management',
    rolesIntro: 'Keep counters fast while protecting cash drawers and kitchen inventory from unauthorized voids or freebies.',
    roles: [
      {
        badge: 'COUNTER CASHIER / ORDER TAKER',
        title: 'Zero-Friction Punching & Split Billing',
        points: [
          'Tap visual dish cards or deals, pick Dine-In Table vs Takeaway vs Delivery, and fire KOT instantly.',
          'Hold running dining tables open while processing takeaway walk-ins without losing active carts.',
          'Accept Cash, Card, or Online Bank / JazzCash / Easypaisa payments cleanly.'
        ]
      },
      {
        badge: 'KITCHEN & FLOOR SUPERVISOR',
        title: 'Live Ticket Flow & Recipe Accuracy',
        points: [
          'Every KOT prints timestamped with server name and special cooking notes to prevent remakes.',
          'Track top-selling vs slow-moving menu dishes by day, week, or month.',
          'Review daily kitchen raw material usage against vendor purchases.'
        ]
      },
      {
        badge: 'RESTAURANT OWNER',
        title: 'Theft-Proof Discounts & Daily Z-Report',
        points: [
          'Require 4-digit Owner PIN before any cashier can void a fired KOT or apply complimentary discounts.',
          'Check branch-wise and shift-wise Cash vs Card vs Rider settlements in 1 click.',
          'Download complete daily revenue and food-cost reports directly to Excel/CSV.'
        ]
      }
    ],
    hardwareSpecs: [
      { label: 'Counter & Kitchen Printers', val: '80mm ESC/POS Thermal Printers (Separate Counter Bill + Kitchen KOT)' },
      { label: 'Touch & Keyboard POS', val: 'Works on Touchscreens, Windows PCs, Tablets & Standard Keyboards' },
      { label: 'Offline Rush Protection', val: 'Orders, tables & KOT queues keep running even if Wi-Fi drops' },
      { label: 'Multi-Outlet Ready', val: 'Isolate menus, kitchen stock & cashiers cleanly across restaurant branches' }
    ],
    comparisonHeading: 'Handwritten Pads & Generic Retail POS vs. DigitalSnove Restaurant POS',
    comparisonRows: [
      ['Kitchen Order Routing', 'Waiters walk slips to kitchen; lost or misread orders', 'Instant timestamped KOT/BOT with table ID & spice notes'],
      ['Open Table Management', 'Customers wait for new bills when adding naan or drinks', 'Open table buffers let staff append courses seamlessly'],
      ['Kitchen Ingredient Control', 'Only end-of-month guesswork on meat/oil expenses', 'Automatic recipe deduction on every dish & combo sold'],
      ['Unauthorized Freebies / Voids', 'Dishes served or voided without owner visibility', 'PIN-locked voids + complete shift Z-Report discrepancy logs'],
      ['Delivery Rider Cash Control', 'Mixed paper slips at counter closing', 'Rider-tagged COD totals separated from dine-in drawer cash']
    ],
    pricingHeading: 'Predictable Pricing for Restaurants, Cafes & Food Chains',
    pricingBullets: {
      monthly: [
        'Unlimited Menu Items, Deals & Portions',
        'Visual Table Floor Plan + KOT/BOT Support',
        'Waiter Tracking & Recipe Stock Deduction',
        'Offline Queue Protection + Cloud Sync',
        'Owner PIN Void Lock & Shift Z-Reports'
      ],
      yearly: [
        'Everything in Monthly Plan (2 Months FREE)',
        'Complimentary Menu & Deal Photo Setup',
        'Custom Thermal Bill & KOT Layout Branding',
        'Priority Support (9AM – 11PM Daily)',
        'Automated Nightly Cloud Backups'
      ],
      threeYear: [
        'Zero Monthly Software Bills for 36 Months',
        'Multi-Terminal Cashier & Kitchen Support',
        'Multi-Branch Outlet Consolidation Ready',
        'Dedicated Onboarding & Staff Training Session',
        'Lifetime Cryptographic Offline License Key'
      ]
    },
    eeat: {
      badge: 'HOSPITALITY OPERATIONS ARCHITECTURE • REVIEWED DEC 2026',
      title: 'Tested Against Real Peak-Hour Kitchen & Dining Workflows',
      body: 'DigitalSnove Restaurant POS was designed around high-volume cafe, fast-food, and family dining workflows—where a single delayed KOT or missed table modifier frustrates both guests and chefs. With dual thermal printing, offline buffering, and PIN-protected voids, owners gain honest end-of-shift numbers without slowing down the counter.'
    },
    faqs: [
      {
        q: 'Can we manage Dine-In tables, Takeaway, and Delivery from the same screen?',
        a: 'Yes. Cashiers switch between Dine-In tables (T1–T12+), Takeaway parcel orders, and Delivery dispatch in one click without opening separate software windows.'
      },
      {
        q: 'Does it support separate printing for the customer bill and Kitchen Order Ticket (KOT)?',
        a: 'Yes. You can fire Kitchen Order Tickets with preparation notes directly when an order is placed, and print the itemized customer receipt with totals when the table settles.'
      },
      {
        q: 'Can we add Half, Full, or Family Pack portion pricing plus dish photos?',
        a: 'Yes. Store managers can create custom categories (BBQ, Karahi, Fast Food, Beverages), upload item photos, and configure multiple serving sizes or combo deals directly from the portal.'
      },
      {
        q: 'What if our internet disconnects during dinner rush?',
        a: 'Orders, running table carts, and receipts are stored locally in the offline buffer so billing never stops. Everything syncs cleanly to the cloud once internet reconnects.'
      },
      {
        q: 'How does the system prevent cashiers from deleting KOTs or pocketing cash?',
        a: 'Discounts, price overrides, and invoice voids can be locked behind a 4-digit Owner PIN. Every Z-Report compares opening drawer float, cash received, card sales, and bank transfers automatically.'
      }
    ]
  },

  pharmacy: {
    fileName: 'pharmacy.html',
    canonicalSlug: 'pharmacy',
    sectorKey: 'PHARMACY',
    store: 'pharmacy',
    batName: 'DigitalsNova-Pharmacy-POS-Windows-Setup.bat',
    industryName: 'Pharmacy & Medical Store',
    shortLabel: 'Pharmacy & Medical POS',
    appCategory: 'BusinessApplication, HealthCareApplication',
    pageTitle: 'Pharmacy & Medical Store POS Software | DigitalSnove',
    metaDesc: 'Cloud Pharmacy & Chemist POS software with 90-day batch expiry alerts, generic molecule search, strip/tablet billing, barcode checkout & supplier POs.',
    heroEyebrow: '💊 HIGH-VELOCITY PHARMACY & CHEMIST POS SUITE',
    heroH1: 'Pharmacy POS Built for Fast Barcode Dispensing & Zero Expiry Loss',
    heroDesc: 'Purpose-built for retail medical stores, hospital pharmacies, and chemist chains. Scan medicine barcodes in under 2 seconds, dispense whole boxes, blister strips, or loose tablets accurately, catch near-expiry batches 90 days early, and reconcile distributor credit ledgers effortlessly.',
    monthlyPriceNum: '5,999',
    annualPriceNum: '59,990',
    annualEquiv: '4,999',
    annualSave: '11,998',
    threeYearPriceNum: '169,000',
    threeYearSave: '46,964',
    accentColor: '#4F46E5',
    mockPreview: {
      badge: 'PHARMACY COUNTER • BARCODE READY',
      status: 'BATCH MONITOR ACTIVE',
      title: 'Dispensing & Batch Expiry Counter',
      sub: 'Counter #01 • 1.8s Laser Scanner Buffer',
      rows: [
        ['Augmentin 625mg (2 Strips)', 'Batch #AG-904 • Exp: Nov 2027 • PKR 770', '#4F46E5'],
        ['Panadol Extra (10 Loose Tabs)', 'Fractional Unit Deducted • PKR 55', '#4F46E5'],
        ['90-Day Expiry Alert Flag', '3 Batches Ready for Distributor Return', '#EEF2FF'],
        ['Shift Gross Margin', '18.6% Tracked • Z-Report Synced', '#E2E8F0']
      ]
    },
    painSection: {
      eyebrow: 'REAL CHEMIST & MEDICAL STORE CHALLENGES SOLVED',
      heading: 'Stop Losing Profit to Expired Stock & Loose Tablet Math Errors',
      intro: 'A busy chemist counter handles hundreds of small transactions daily—often splitting a 30-tablet box into strips or individual tablets. Without strict batch and fractional tracking, margins quietly evaporate.',
      items: [
        {
          icon: '⏳',
          problem: 'Silent Losses From Expired Medicines on Back Shelves',
          solution: 'Every batch purchase records expiry dates. DigitalSnove automatically highlights near-expiry stock at 90, 60, and 30 days so you sell oldest batches first (FEFO) or return items to distributors before they expire.'
        },
        {
          icon: '💊',
          problem: 'Inventory Mismatch From Selling Loose Tablets vs Full Boxes',
          solution: 'Configure pack-to-strip-to-tablet ratios once. Selling 1 strip or 4 loose tablets automatically deducts exact fractional units and calculates accurate per-tablet pricing with zero mental math.'
        },
        {
          icon: '🔬',
          problem: 'Slow Counter Queues Searching Alternative Brands',
          solution: 'Search instantly by brand name, generic salt/molecule (e.g., Amoxicillin, Paracetamol), strength, or barcode—helping counter staff suggest exact generic equivalents when a brand is out of stock.'
        }
      ]
    },
    featuresEyebrow: 'PHARMACY & INVENTORY PRECISION',
    featuresHeading: 'Every Tool Required to Run a Compliant, Profitable Pharmacy',
    featuresIntro: 'Speed up customer turnaround at rush hour while tightening supplier inward audits, controlled drug logging, and daily shift cash reconciliation.',
    featuresList: [
      {
        icon: '⚡',
        title: '1.8-Second Laser Barcode Scanning',
        desc: 'Plug in any 1D or 2D GS1 barcode scanner to identify medicine packs instantly, populate retail price, calculate customer change, and deduct batch inventory without typing.',
        pill: '✓ Instant Scanner Input • Queue Hold [F4]'
      },
      {
        icon: '🔬',
        title: 'Generic Molecule & Salt Lookup',
        desc: 'Locate medicines by trade name, active generic molecule, mg strength, or formulation (tablet, syrup, injection, drops) so staff never miss a sale due to brand unavailability.',
        pill: '✓ Salt-Wise Search • Smart Alternatives'
      },
      {
        icon: '⏳',
        title: '90 / 60 / 30-Day Batch Expiry Surveillance',
        desc: 'Visual early-warning badges flag short-expiry batches before they become dead stock. Export near-expiry vendor return lists in 1 click to reclaim credit from suppliers.',
        pill: '✓ Early Expiry Alerts • Return-Ready Lists'
      },
      {
        icon: '💊',
        title: 'Box, Strip & Loose Tablet Unit Dispenser',
        desc: 'Bill whole cartons, individual blister strips, or single tablets from the same SKU. Stock levels automatically recalculate fractional units accurately down to the last pill.',
        pill: '✓ Fractional Billing • Exact Profit Margins'
      },
      {
        icon: '🔒',
        title: 'Controlled Medicines & Narcotics Logbook',
        desc: 'Maintain clean audit records for Schedule G and prescription-only controlled drugs—capturing prescribing physician, patient details, and batch dispensed for DRAP readiness.',
        pill: '✓ Audit Logbook • Compliance Ready'
      },
      {
        icon: '📦',
        title: 'Distributor Purchase Orders & Margin Audits',
        desc: 'Record wholesale supplier invoices with trade price, bonus schemes (e.g., 10+1 free), and expiry dates. Track vendor credit balances and low-stock reorder thresholds automatically.',
        pill: '✓ Bonus Scheme Math • Reorder Alerts'
      }
    ],
    rolesHeading: 'Clear Counter Control for Pharmacists, Cashiers & Owners',
    rolesIntro: 'Balance counter dispensing speed with strict batch security and margin protection.',
    roles: [
      {
        badge: 'COUNTER DISPENSER / CASHIER',
        title: 'High-Speed Scanning & Fractional Sales',
        points: [
          'Scan barcodes or search by generic salt to dispense boxes, strips, or tablets rapidly.',
          'Hold a customer invoice while they fetch a prescription without clearing scanned items.',
          'Send instant itemized pharmacy receipts to customer WhatsApp or 80mm thermal paper.'
        ]
      },
      {
        badge: 'INVENTORY & PURCHASE MANAGER',
        title: 'Expiry Tracking & Distributor Inward',
        points: [
          'Enter distributor GRNs with purchase rate, retail MRP, bonus units, and batch expiry.',
          'Audit 30/60/90-day expiring medicines weekly to arrange timely distributor returns.',
          'Monitor minimum shelf thresholds so essential life-saving drugs stay in stock.'
        ]
      },
      {
        badge: 'PHARMACY OWNER',
        title: 'Profit Margins & PIN-Protected Pricing',
        points: [
          'Prevent unauthorized counter discounts or below-cost sales using 4-digit Owner PIN locks.',
          'Review gross profit margins, cash vs card collections, and branch performance daily.',
          'Export complete sales, stock valuation, and expiry reports to Excel/CSV anytime.'
        ]
      }
    ],
    hardwareSpecs: [
      { label: 'Barcode Compatibility', val: '1D & 2D GS1 Datamatrix USB & Wireless Laser Scanners' },
      { label: 'Thermal Receipts', val: '80mm / 58mm Thermal Printers with Batch & Expiry Optional Print' },
      { label: 'Zero-Downtime Counter', val: 'Offline IndexedDB/desktop storage keeps dispensing alive during net outages' },
      { label: 'Multi-Branch Control', val: 'Manage multiple chemist outlets under separate branch inventories & shifts' }
    ],
    comparisonHeading: 'Manual Registers & Outdated Billing Tools vs. DigitalSnove Pharmacy POS',
    comparisonRows: [
      ['Batch & Expiry Visibility', 'Discovered only when checking shelves manually', 'Automated 90 / 60 / 30-day alerts with batch breakdown'],
      ['Strip & Tablet Fractions', 'Manual calculator math causes stock drift', 'Automated fractional deduction & exact unit pricing'],
      ['Distributor Bonus Schemes', 'Hard to calculate true net margin on 10+1 deals', 'Inward purchase tracking captures exact unit cost & margin'],
      ['Cashier Discount Protection', 'Staff apply arbitrary discounts without alerts', '4-digit Owner PIN mandatory for overrides & returns'],
      ['Branch & Shift Audits', 'End-of-day drawer mismatches go unexplained', '1-Click Z-Report reconciles cash, card & online collections']
    ],
    pricingHeading: 'Affordable Plans for Independent & Chain Pharmacies',
    pricingBullets: {
      monthly: [
        'Unlimited Medicines, Batches & Generic Salts',
        'Box / Strip / Loose Tablet Unit Billing',
        '90 / 60 / 30-Day Expiry Alert Dashboard',
        'Offline Failover + Laser Barcode Ready',
        'Owner PIN Discount Lock & Z-Reports'
      ],
      yearly: [
        'Everything in Monthly Plan (2 Months FREE)',
        'Free Excel Medicine Catalog & Stock Import',
        'Custom Pharmacy Receipt Header & Branding',
        'Priority Support (9AM – 11PM Daily)',
        'Automated Nightly Cloud Database Backups'
      ],
      threeYear: [
        'Zero Monthly Software Bills for 36 Months',
        'Multi-Counter Pharmacy Terminal Support',
        'Multi-Branch Chemist Chain Consolidation',
        'Dedicated Setup & Pharmacist Staff Training',
        'Cryptographic Offline License Key Included'
      ]
    },
    eeat: {
      badge: 'PHARMACY INVENTORY & COMPLIANCE DESIGN • REVIEWED DEC 2026',
      title: 'Designed Around Real Chemist Counters & Wholesaler Workflows',
      body: 'From handling fractional strip splits at peak evening rush to reconciling 10+1 distributor bonus schemes and DRAP-conscious controlled drug logs, DigitalSnove Pharmacy POS focuses on practical operational accuracy. Every batch, sale, and cash shift stays auditable and exportable in standard CSV/Excel formats owned completely by your pharmacy.'
    },
    faqs: [
      {
        q: 'Can I sell full boxes, single strips, and loose tablets from the same medicine record?',
        a: 'Yes. Once you enter tablets per strip and strips per box, counter staff can bill by box, strip, or single tablet and inventory adjusts fractionally in real time.'
      },
      {
        q: 'How far in advance does the software warn us about expiring batches?',
        a: 'DigitalSnove highlights near-expiry batches with color-coded warnings at 90, 60, and 30 days before expiration so you can prioritize clearance or return stock to your pharmaceutical distributor.'
      },
      {
        q: 'Can we import our existing pharmacy medicine list from Excel?',
        a: 'Yes. You can import your product names, barcodes, prices, and opening stock quantities cleanly, and our Annual/3-Year onboarding team assists with migration at zero extra cost.'
      },
      {
        q: 'Will my counter keep working if the internet disconnects?',
        a: 'Yes. All active catalog items and checkout functions operate through the offline cache during outages and sync automatically back to the cloud once internet returns.'
      },
      {
        q: 'Can multiple cashiers use separate logins on different counters?',
        a: 'Yes. You can create scoped staff usernames per branch (e.g., cashier1.yourpharmacy), view individual staff sales reports by day or month, and lock discounts/refunds behind an Owner PIN.'
      }
    ]
  },

  retail: {
    fileName: 'retail.html',
    canonicalSlug: 'retail',
    sectorKey: 'RETAIL_MART',
    store: 'huzaifacondomstore',
    batName: 'DigitalsNova-Retail-POS-Windows-Setup.bat',
    industryName: 'Retail Mart / General Store',
    shortLabel: 'Retail Mart & Superstore',
    appCategory: 'BusinessApplication, ShoppingApplication',
    pageTitle: 'Retail Mart & Superstore POS Software | DigitalSnove',
    metaDesc: 'Cloud Retail & Superstore POS with fast laser barcode billing, Hold Bill queues, 1-click Z-Report drawer audits, loyalty points & WhatsApp receipts.',
    heroEyebrow: '🛒 RETAIL MART, SUPERSTORE & BOUTIQUE POS SUITE',
    heroH1: 'Retail & Superstore POS Engineered for Rapid Queues & Drawer Control',
    heroDesc: 'Built for supermarkets, kiryana marts, cosmetics shops, apparel boutiques, and wholesale traders. Scan barcodes at peak rush without lag, park waiting carts with [F4 Hold Bill], verify every rupee in your register with 1-click Z-Reports, and isolate multi-branch stores cleanly.',
    monthlyPriceNum: '4,999',
    annualPriceNum: '49,990',
    annualEquiv: '4,165',
    annualSave: '9,998',
    threeYearPriceNum: '139,000',
    threeYearSave: '40,964',
    accentColor: '#4F46E5',
    mockPreview: {
      badge: 'CHECKOUT LANE #01 • SUPERSTORE',
      status: 'BARCODE BUFFER ACTIVE',
      title: 'High-Speed Counter & Hold Bill Terminal',
      sub: 'Cashier: Salman • 1 Cart On Hold [F6]',
      rows: [
        ['Scanned Basket (4 Items)', '1.8s Avg Scan • Auto Tax & Change Math', '#4F46E5'],
        ['Parked Customer Cart', 'Hold Queue Ready • Zero Lost Scans', '#EEF2FF'],
        ['Drawer Opening Float', 'PKR 15,000 • Live Cash Synced', '#4F46E5'],
        ['Z-Report Discrepancy', 'PKR 0 Difference • PIN Protected', '#E2E8F0']
      ]
    },
    painSection: {
      eyebrow: 'RETAIL COUNTER PAIN POINTS ELIMINATED',
      heading: 'Move Lines Faster While Closing Cash & Stock Shrinkage Gaps',
      intro: 'In high-volume retail stores, slow software frustrates shoppers while loose cashier controls quietly eat into net profits. DigitalSnove speeds up checkout while locking down financial integrity.',
      items: [
        {
          icon: '⏸️',
          problem: 'Entire Checkout Lane Stalls When One Shopper Steps Back',
          solution: 'With 1-key Hold Cart [F6], cashiers park an incomplete basket in a buffer queue, serve the next shopper immediately, and restore the held basket in one click when the customer returns.'
        },
        {
          icon: '🧾',
          problem: 'Unexplained Register Cash Shortages & Silent Discounts',
          solution: 'Every shift tracks opening cash float, cash sales, card machine slips, bank transfers, and refunds. Unauthorized discounts and price edits are blocked unless the owner’s 4-digit PIN is entered.'
        },
        {
          icon: '📦',
          problem: 'Running Out of Fast-Moving Stock Without Warning',
          solution: 'Real-time SKU deduction updates live shelf counts on every scanned item, flagging low-stock products before weekends so purchasing managers reorder on time.'
        }
      ]
    },
    featuresEyebrow: 'HIGH-VOLUME RETAIL ARCHITECTURE',
    featuresHeading: 'Everything Your Cashiers, Stockroom & Owners Rely On',
    featuresIntro: 'Clean keyboard shortcuts, fast scanner response, and transparent multi-branch reporting without bloated ERP complexity.',
    featuresList: [
      {
        icon: '⚡',
        title: 'Sub-Second Barcode Scanner Checkout',
        desc: 'Reads UPC, EAN-13, and custom store SKU stickers instantaneously. Automatic tender cash & change calculation keeps rush-hour queues flowing smoothly.',
        pill: '✓ Laser Gun Ready • Auto Change Counter'
      },
      {
        icon: '⏸️',
        title: 'Multi-Customer Hold / Park Cart Buffer',
        desc: 'Park multiple active carts simultaneously when shoppers forget an item or check prices—zero voided receipts and zero delays for shoppers behind them.',
        pill: '✓ Instant Park & Resume • Zero Queue Stalls'
      },
      {
        icon: '🧾',
        title: 'Automated Shift Opening & Z-Report Closing',
        desc: 'Cashiers open shifts with an initial float and lock registers with 1-click Z-Reports reconciling drawer cash, card terminal batches, and online bank transfers.',
        pill: '✓ Exact Drawer Reconciliation • Audit Lock'
      },
      {
        icon: '📦',
        title: 'Live Shelf Stock & Reorder Threshold Alerts',
        desc: 'Monitor purchase cost, selling price, gross margin, and live stock count right on POS tiles. Spot shrinkage early and restock top sellers before shelves empty.',
        pill: '✓ Live Stock Count • Margin Visibility'
      },
      {
        icon: '🔐',
        title: 'Owner PIN Discount & Refund Locks',
        desc: 'Protect retail margins by locking arbitrary discounts, manual item price changes, and invoice returns behind a 4-digit Owner PIN or remote approval.',
        pill: '✓ Zero Unauthorized Discounts • Safe Voids'
      },
      {
        icon: '🎁',
        title: 'Customer Directory & WhatsApp E-Slips',
        desc: 'Save regular shoppers by phone number, inspect purchase history, and send clean branded digital receipts directly via WhatsApp or 80mm thermal paper.',
        pill: '✓ Repeat Buyer Tracking • Paperless Option'
      }
    ],
    rolesHeading: 'Built for Multi-Cashier Stores & Multi-Branch Retail Chains',
    rolesIntro: 'Every counter staff member operates under an individual login tied strictly to their assigned store branch.',
    roles: [
      {
        badge: 'CHECKOUT CASHIER',
        title: 'Keyboard-First Fast Billing',
        points: [
          'Scan barcodes rapidly, hold/park carts cleanly, and complete Cash, Card, or Bank split payments.',
          'View live remaining stock count on each item tile before billing.',
          'Open and close assigned register shifts with full accountability.'
        ]
      },
      {
        badge: 'STORE MANAGER',
        title: 'Stock Inward & Staff Sales Audits',
        points: [
          'Add products, print SKU labels, update supplier restocks, and audit daily staff work reports.',
          'Compare Cash vs Card vs Online Transfer collections by day, week, or custom month.',
          'Manage branch-specific inventory separately from other outlet locations.'
        ]
      },
      {
        badge: 'STORE OWNER',
        title: 'Margin Protection & Multi-Store View',
        points: [
          'Inspect one retail outlet or merge totals across all branches from one dashboard.',
          'Enforce 4-digit Owner PIN locks on discounts, returns, and price edits.',
          'Export full sales journals, supplier purchase logs, and SKU valuations to Excel/CSV.'
        ]
      }
    ],
    hardwareSpecs: [
      { label: 'Barcode Scanners', val: 'All USB, 2.4GHz Wireless & Omnidirectional Counter Scanners (EAN-13 / UPC / SKU)' },
      { label: 'Receipt Printers', val: '80mm & 58mm ESC/POS Thermal Printers + A4 Invoice Printing' },
      { label: 'Offline Failover Mode', val: 'Local cache ensures billing continues nonstop even without internet' },
      { label: 'Desktop & Multi-OS', val: 'Dedicated Windows PC App Setup (.bat), Chrome PWA, Tablets & Laptops' }
    ],
    comparisonHeading: 'Legacy Desktop Tools vs. DigitalSnove Cloud Retail POS',
    comparisonRows: [
      ['Queue Handling at Rush Hour', 'Slow screens; holding a cart cancels scanned items', '1-key Hold Cart [F6] keeps multiple queues moving'],
      ['Register Theft & Discount Control', 'Cashiers discount or delete items without trace', '4-digit Owner PIN mandatory + full audit log'],
      ['Multi-Branch Reporting', 'Manual USB backups merged at end of week', 'Real-time cloud sync with branch toggle & merged totals'],
      ['Data Loss Protection', 'Hard drive crash wipes years of customer & stock history', 'Encrypted cloud backup + local offline failover redundancy'],
      ['Vendor Lock-In', 'Proprietary databases impossible to export cleanly', '1-Click Excel/CSV exports for products, sales & audits']
    ],
    pricingHeading: 'Simple, Transparent Pricing for Retail Stores & Marts',
    pricingBullets: {
      monthly: [
        'Unlimited SKUs, Barcodes & Categories',
        'Hold Cart Buffer + High-Speed Scanner Input',
        'Multi-Cashier Shift & Z-Report Reconciliation',
        'Offline Failover + Auto Cloud Sync',
        'Owner PIN Discount & Void Protection'
      ],
      yearly: [
        'Everything in Monthly Plan (2 Months FREE)',
        'Free Excel Product & Barcode Catalog Import',
        'Custom Store Logo & Thermal Receipt Setup',
        'Priority WhatsApp & Remote Support (9AM–11PM)',
        'Automated Nightly Cloud Backups'
      ],
      threeYear: [
        'Zero Monthly Software Bills for 36 Months',
        'Multi-Counter Lane & Multi-Branch Ready',
        'Dedicated Setup & Cashier Training Session',
        'All Future Updates & Security Patches Free',
        'Cryptographic Offline License Key Included'
      ]
    },
    eeat: {
      badge: 'RETAIL COUNTER ENGINEERING • REVIEWED DEC 2026',
      title: 'Engineered for Speed, Cash Discipline & Clear Margin Visibility',
      body: 'DigitalSnove Retail POS focuses on what actually slows down store counters in practice: awkward mouse-heavy screens, unparkable customer baskets, and loose register accountability. Keyboard-ready checkout, offline resilience, and instant Z-Reports help store owners run disciplined, modern retail counters without expensive enterprise hardware.'
    },
    faqs: [
      {
        q: 'Does it work with my existing USB barcode scanner and 80mm thermal printer?',
        a: 'Yes. Any standard plug-and-play USB or wireless laser barcode scanner and Windows-compatible 80mm/58mm thermal receipt printer works right out of the box.'
      },
      {
        q: 'How do I prevent cashiers from giving unauthorized discounts or deleting bills?',
        a: 'You set a private 4-digit Owner PIN in Admin settings. Cashiers cannot apply unapproved discounts, modify item rates, or void completed bills without entering your PIN.'
      },
      {
        q: 'Can we run two branches (e.g., Main Store and Branch 2) with separate stock?',
        a: 'Yes. Each branch maintains isolated inventory, cash drawers, and branch-scoped staff accounts, while the owner can inspect branches individually or combined.'
      },
      {
        q: 'What happens if the store internet connection drops?',
        a: 'DigitalSnove’s offline failover stores products and new invoices locally so your checkout lanes keep scanning and printing receipts normally until internet returns.'
      },
      {
        q: 'Can we migrate our existing Excel item list into the POS?',
        a: 'Yes. You can upload your SKU list with purchase cost, sale price, and opening stock counts cleanly, and our Annual/3-Year team assists with initial import at no charge.'
      }
    ]
  }
};

function escJson(str) {
  return String(str || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function generateSectorPageHtml(data) {
  const unifiedGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': 'https://digitalsnova.com/#organization',
        name: 'DigitalSnove',
        alternateName: 'DigitalsNova',
        url: 'https://digitalsnova.com',
        logo: {
          '@type': 'ImageObject',
          '@id': 'https://digitalsnova.com/#logo',
          url: 'https://digitalsnova.com/assets/logo.png',
          contentUrl: 'https://digitalsnova.com/assets/logo.png',
          caption: 'DigitalSnove Official Emblem'
        },
        image: 'https://digitalsnova.com/assets/logo.png',
        email: 'info@digitalsnove.com',
        telephone: '+92-301-964-3900',
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-301-964-3900',
            email: 'info@digitalsnove.com',
            contactType: 'sales',
            availableLanguage: ['English', 'Urdu'],
            areaServed: ['PK', 'AE', 'GB', 'US']
          }
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://digitalsnova.com/#website',
        url: 'https://digitalsnova.com',
        name: 'DigitalSnove',
        publisher: { '@id': 'https://digitalsnova.com/#organization' },
        inLanguage: 'en'
      },
      {
        '@type': 'WebPage',
        '@id': `https://digitalsnova.com/${data.canonicalSlug}#webpage`,
        url: `https://digitalsnova.com/${data.canonicalSlug}`,
        name: data.pageTitle,
        description: data.metaDesc,
        isPartOf: { '@id': 'https://digitalsnova.com/#website' },
        about: { '@id': `https://digitalsnova.com/${data.canonicalSlug}#software` }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `https://digitalsnova.com/${data.canonicalSlug}#software`,
        name: `DigitalsNova ${data.shortLabel}`,
        operatingSystem: 'Web, Windows 10/11, macOS, Android, iOS',
        applicationCategory: data.appCategory,
        description: data.metaDesc,
        url: `https://digitalsnova.com/${data.canonicalSlug}`,
        publisher: { '@id': 'https://digitalsnova.com/#organization' },
        offers: [
          { '@type': 'Offer', name: 'Monthly Plan', priceCurrency: 'PKR', price: data.monthlyPriceNum.replace(/,/g, '') },
          { '@type': 'Offer', name: '1-Year Annual Pro', priceCurrency: 'PKR', price: data.annualPriceNum.replace(/,/g, '') },
          { '@type': 'Offer', name: '3-Year Enterprise License', priceCurrency: 'PKR', price: data.threeYearPriceNum.replace(/,/g, '') }
        ],
        featureList: data.featuresList.map(f => f.title)
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://digitalsnova.com/' },
          { '@type': 'ListItem', position: 2, name: 'POS Software', item: 'https://digitalsnova.com/cloud-pos-saas' },
          { '@type': 'ListItem', position: 3, name: data.shortLabel, item: `https://digitalsnova.com/${data.canonicalSlug}` }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faqs.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.pageTitle}</title>
  <meta name="description" content="${data.metaDesc}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="https://digitalsnova.com/${data.canonicalSlug}">
  <meta name="theme-color" content="#0F172A">

  <!-- Open Graph & Twitter -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="DigitalSnove">
  <meta property="og:url" content="https://digitalsnova.com/${data.canonicalSlug}">
  <meta property="og:title" content="${data.pageTitle}">
  <meta property="og:description" content="${data.metaDesc}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${data.pageTitle}">
  <meta name="twitter:description" content="${data.metaDesc}">

  <link rel="manifest" href="/manifest.json">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/svg+xml" href="/icon.svg">
  <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
  <link rel="apple-touch-icon" sizes="192x192" href="/icon-192.png">

  <!-- Unified Business & Software @graph JSON-LD -->
  <script type="application/ld+json">${JSON.stringify(unifiedGraph)}</script>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="css/style.css">

  <style>
    .sector-hero {
      padding: 136px 0 76px;
      background: radial-gradient(circle at 50% 15%, rgba(79, 70, 229, 0.14) 0%, rgba(3, 7, 24, 1) 70%);
      position: relative;
      overflow: hidden;
    }
    .hero-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 44px;
      align-items: center;
    }
    @media (max-width: 992px) {
      .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 36px;
      }
      .sector-hero { padding: 112px 0 56px; }
      .sector-hero .breadcrumb { justify-content: center !important; }
    }
    .sector-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px;
      border-radius: 9999px;
      background: rgba(79, 70, 229, 0.1);
      border: 1px solid rgba(79, 70, 229, 0.3);
      color: #4F46E5;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 18px;
    }
    .sector-title {
      font-size: clamp(28px, 4.4vw, 44px);
      line-height: 1.15;
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 18px;
      letter-spacing: -0.02em;
    }
    .sector-desc {
      font-size: 15.5px;
      line-height: 1.7;
      color: #94a3b8;
      margin-bottom: 28px;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 30px;
    }
    @media (max-width: 992px) {
      .hero-actions { justify-content: center; }
    }
    .btn-saas-primary {
      background: linear-gradient(135deg, #4F46E5 0%, #4F46E5 100%);
      color: #0F172A !important;
      padding: 13px 26px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 800;
      text-decoration: none;
      box-shadow: 0 10px 25px rgba(79, 70, 229, 0.3);
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      border: none;
    }
    .btn-saas-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 32px rgba(79, 70, 229, 0.48);
    }
    .btn-saas-secondary {
      background: rgba(15, 23, 42, 0.85);
      color: #ffffff !important;
      border: 1px solid rgba(79, 70, 229, 0.35);
      padding: 12px 20px;
      border-radius: 12px;
      font-size: 13.5px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .btn-saas-secondary:hover {
      background: rgba(79, 70, 229, 0.14);
      border-color: #4F46E5;
      color: #4F46E5 !important;
    }
    .btn-apk-install {
      background: #0F172A;
      background-color: #0F172A;
      color: #FFFFFF !important;
      font-weight: 800;
      font-size: 13.5px;
      padding: 13px 22px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid #0F172A;
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.16);
      transition: all 0.25s ease;
      cursor: pointer;
      text-decoration: none;
    }
    .btn-apk-install:hover {
      background: #4F46E5;
      background-color: #4F46E5;
      border-color: #4F46E5;
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(79, 70, 229, 0.28);
    }
    .hero-trust-list {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 12.5px;
      color: #E2E8F0;
      font-weight: 600;
    }
    @media (max-width: 992px) {
      .hero-trust-list { justify-content: center; }
    }
    .hero-trust-list span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #4F46E5;
    }

    .hero-mockup-card {
      background: #0F172A;
      border: 1px solid rgba(79, 70, 229, 0.35);
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.75), 0 0 30px rgba(79, 70, 229, 0.15);
      text-align: left;
    }
    .mockup-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      padding-bottom: 12px;
      margin-bottom: 16px;
      gap: 10px;
      flex-wrap: wrap;
    }
    .mockup-dots { display: flex; gap: 6px; }
    .mockup-dot { width: 10px; height: 10px; border-radius: 50%; }

    .section-wrap {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .section-heading-center {
      text-align: center;
      max-width: 780px;
      margin: 0 auto 44px;
      padding: 0 20px;
    }
    .section-heading-center h2 {
      font-size: clamp(24px, 3.8vw, 36px);
      font-weight: 900;
      color: #ffffff;
      margin: 0 0 12px;
      line-height: 1.2;
    }
    .section-heading-center p {
      color: #94a3b8;
      font-size: 15px;
      line-height: 1.65;
    }

    .features-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    @media (max-width: 992px) {
      .features-grid-3 { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 640px) {
      .features-grid-3 { grid-template-columns: 1fr; }
    }
    .feature-card-saas {
      background: #0F172A;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.25s ease, border-color 0.25s ease;
    }
    .feature-card-saas:hover {
      transform: translateY(-4px);
      border-color: rgba(79, 70, 229, 0.45);
    }
    .feature-pill-stat {
      font-size: 11px;
      font-weight: 800;
      color: #4F46E5;
      background: rgba(79, 70, 229, 0.1);
      padding: 6px 12px;
      border-radius: 9999px;
      width: fit-content;
    }

    .hardware-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 28px;
    }
    @media (max-width: 992px) {
      .hardware-grid-4 { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 560px) {
      .hardware-grid-4 { grid-template-columns: 1fr; }
    }
    .hardware-card {
      background: rgba(8, 18, 44, 0.85);
      border: 1px solid #0F172A;
      border-radius: 14px;
      padding: 18px;
    }

    .comparison-table-wrap {
      max-width: 1080px;
      margin: 0 auto;
      padding: 0 20px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    .comp-table {
      width: 100%;
      border-collapse: collapse;
      background: #0F172A;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      overflow: hidden;
      min-width: 600px;
    }
    .comp-table th, .comp-table td {
      padding: 15px 18px;
      text-align: left;
      font-size: 13px;
      border-bottom: 1px solid #0F172A;
    }
    .comp-table th {
      background: #0F172A;
      font-weight: 800;
      color: #fff;
    }
    .comp-table tr:last-child td { border-bottom: none; }

    .pricing-billing-toggle-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 28px auto 44px;
      padding: 6px;
      background: rgba(11, 23, 60, 0.9);
      border: 1px solid rgba(79, 70, 229, 0.35);
      border-radius: 9999px;
      width: fit-content;
      max-width: 95vw;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(79, 70, 229, 0.15);
      flex-wrap: wrap;
    }
    .billing-toggle-option {
      font-size: 13px;
      font-weight: 700;
      color: #94a3b8;
      background: none;
      border: none;
      cursor: pointer;
      padding: 9px 20px;
      border-radius: 9999px;
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .billing-toggle-option.active {
      background: linear-gradient(90deg, #4F46E5, #4F46E5);
      color: #0F172A;
      font-weight: 900;
      box-shadow: 0 0 18px rgba(79, 70, 229, 0.45);
    }
    .billing-discount-badge {
      background: #4F46E5;
      color: #ffffff;
      font-size: 10px;
      font-weight: 900;
      padding: 3px 8px;
      border-radius: 9999px;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .sector-pricing-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto 30px;
      padding: 0 20px;
      align-items: stretch;
    }
    @media (max-width: 992px) {
      .sector-pricing-grid-3 {
        grid-template-columns: 1fr;
        max-width: 520px;
      }
    }
    .sector-plan-card {
      background: #0F172A;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      padding: 34px 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .sector-plan-card:hover {
      transform: translateY(-6px);
      border-color: rgba(79, 70, 229, 0.4);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
    }
    .sector-plan-card.featured {
      background: linear-gradient(180deg, #0F172A 0%, #0F172A 100%);
      border: 2px solid #4F46E5;
      box-shadow: 0 0 35px rgba(79, 70, 229, 0.25);
    }
    .sector-plan-card.enterprise {
      background: linear-gradient(180deg, #0F172A 0%, #0F172A 100%);
      border: 2px solid #4F46E5;
      box-shadow: 0 0 35px rgba(79, 70, 229, 0.25);
    }
    .plan-badge-top {
      position: absolute;
      top: -14px;
      left: 50%;
      transform: translateX(-50%);
      padding: 5px 16px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      white-space: nowrap;
      max-width: 90%;
    }
    .plan-badge-cyan {
      background: linear-gradient(90deg, #4F46E5, #4F46E5);
      color: #0F172A;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.5);
    }
    .plan-badge-gold {
      background: linear-gradient(90deg, #4F46E5, #4338CA);
      color: #0F172A;
      box-shadow: 0 4px 15px rgba(79, 70, 229, 0.5);
    }

    .eeat-trust-box {
      max-width: 1080px;
      margin: 0 auto;
      background: linear-gradient(135deg, rgba(13, 30, 68, 0.85), rgba(8, 18, 44, 0.95));
      border: 1px solid rgba(79, 70, 229, 0.35);
      border-radius: 22px;
      padding: 32px;
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 28px;
      align-items: center;
    }
    @media (max-width: 820px) {
      .eeat-trust-box {
        grid-template-columns: 1fr;
        padding: 24px 20px;
      }
    }

    .other-software-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    @media (max-width: 992px) {
      .other-software-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 560px) {
      .other-software-grid { grid-template-columns: 1fr; }
    }
    .software-switch-card {
      background: #0F172A;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 20px;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      transition: all 0.25s ease;
    }
    .software-switch-card:hover {
      border-color: #4F46E5;
      transform: translateY(-3px);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.6), 0 0 18px rgba(79, 70, 229, 0.2);
    }
    .software-switch-card.current-suite {
      border-color: #4F46E5;
      background: linear-gradient(160deg, rgba(79, 70, 229, 0.12), #0F172A);
    }

    /* Modals */
    .saas-modal-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 99999;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .saas-modal-backdrop.open { display: flex; }
    .saas-modal-window {
      background: #0F172A;
      border: 1px solid rgba(79, 70, 229, 0.35);
      border-radius: 24px;
      max-width: 580px;
      width: 100%;
      padding: 32px;
      position: relative;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(79, 70, 229, 0.2);
      max-height: 90vh;
      overflow-y: auto;
    }
    .modal-close-btn {
      position: absolute;
      top: 14px;
      right: 14px;
      background: #F8FAFC;
      border: 1.5px solid #E2E8F0;
      color: #0F172A;
      font-size: 22px;
      font-weight: 800;
      line-height: 1;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 30;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.1);
      transition: all 0.2s;
    }
    .modal-close-btn:hover { background: #0F172A; border-color: #4F46E5; color: #FFFFFF; }
    @media (max-width: 768px) {
      .sector-desc { font-size: 14px; }
      .sector-plan-card { padding: 26px 20px; }
      .saas-modal-window { padding: 22px 18px; }
      .plan-badge-top { font-size: 9.5px; padding: 4px 12px; }
      .hero-actions button, .hero-actions a { width: 100%; justify-content: center; }
    }
  </style>
  <link rel="stylesheet" href="css/theme-hybrid.css">
  <link rel="stylesheet" href="css/nova-ai.css">
</head>

<body class="dark-theme" style="background: #0F172A; color: #f8fafc; font-family: 'Plus Jakarta Sans', sans-serif;">

  <!-- SITE HEADER / NAVBAR -->
  <header class="site-header">
    <div class="container nav-wrapper">
      <a href="index.html" class="brand-logo" aria-label="DigitalSnove Home">
        <div class="logo-badge"><img src="assets/logo.svg" alt="DigitalSnove Logo" width="40" height="40" class="ds-brand-emblem"></div>
        <div class="brand-text">
          <div class="brand-title">Digital<em class="brand-snove">Snove</em></div>
          <span>Think Digital. Go Global.</span>
        </div>
      </a>

      <!-- Desktop Navigation Links -->
      <nav class="main-nav" aria-label="Main Navigation">
        <a href="index.html" class="nav-link">Home</a>

        <div class="dropdown-parent">
          <a href="services.html" class="nav-link">Services &#9662;</a>
          <div class="dropdown-menu ds-services-mega">
            <div class="ds-mega-left">
              <div class="ds-srv-trigger active" data-srv="dm">
                <a href="service-digital-marketing.html" class="ds-srv-trigger-link">
                  <span class="icon-box">&#128227;</span>
                  <div class="ds-srv-trigger-text">
                    <strong>Digital Marketing</strong>
                    <small>SEO, PPC, Meta Ads, CRO &amp; GA4</small>
                  </div>
                </a>
                <button type="button" class="ds-srv-caret-btn" aria-label="Show Digital Marketing sub-services">&#9656;</button>
              </div>
              <div class="ds-srv-trigger" data-srv="web">
                <a href="service-web-development.html" class="ds-srv-trigger-link">
                  <span class="icon-box">&lt;/&gt;</span>
                  <div class="ds-srv-trigger-text">
                    <strong>Web Development</strong>
                    <small>Corporate, Portals, WP &amp; Speed</small>
                  </div>
                </a>
                <button type="button" class="ds-srv-caret-btn" aria-label="Show Web Development sub-services">&#9656;</button>
              </div>
              <div class="ds-srv-trigger" data-srv="design">
                <a href="service-graphic-design.html" class="ds-srv-trigger-link">
                  <span class="icon-box">&#9670;</span>
                  <div class="ds-srv-trigger-text">
                    <strong>Graphic Design &amp; Branding</strong>
                    <small>Logos, Creatives, Packaging &amp; Decks</small>
                  </div>
                </a>
                <button type="button" class="ds-srv-caret-btn" aria-label="Show Graphic Design &amp; Branding sub-services">&#9656;</button>
              </div>
              <div class="ds-srv-trigger" data-srv="ai">
                <a href="service-ai-automation.html" class="ds-srv-trigger-link">
                  <span class="icon-box">&#9881;</span>
                  <div class="ds-srv-trigger-text">
                    <strong>AI Consulting &amp; Automation</strong>
                    <small>Custom Workflows, AEO SEO &amp; APIs</small>
                  </div>
                </a>
                <button type="button" class="ds-srv-caret-btn" aria-label="Show AI Tools &amp; Automation sub-services">&#9656;</button>
              </div>
              <div class="ds-srv-trigger" data-srv="content">
                <a href="service-content-creation.html" class="ds-srv-trigger-link">
                  <span class="icon-box">&#9998;</span>
                  <div class="ds-srv-trigger-text">
                    <strong>Content Creation</strong>
                    <small>Website Copy, SEO, Email &amp; Video</small>
                  </div>
                </a>
                <button type="button" class="ds-srv-caret-btn" aria-label="Show Content Creation sub-services">&#9656;</button>
              </div>
              <div class="ds-srv-trigger" data-srv="ecom">
                <a href="service-ecommerce.html" class="ds-srv-trigger-link">
                  <span class="icon-box">&#128722;</span>
                  <div class="ds-srv-trigger-text">
                    <strong>E-Commerce Solutions</strong>
                    <small>Shopify, WooCommerce, CRO &amp; Global</small>
                  </div>
                </a>
                <button type="button" class="ds-srv-caret-btn" aria-label="Show E-Commerce Solutions sub-services">&#9656;</button>
              </div>
            </div>
            <div class="ds-mega-right">
              <div class="ds-sub-pane active" data-srv="dm">
                <div class="ds-sub-pane-head">
                  <div>
                    <h4>Digital Marketing</h4>
                    <p>SEO, PPC, Meta Ads, CRO &amp; GA4</p>
                  </div>
                  <a href="service-digital-marketing.html" class="ds-sub-overview-link">Overview &rarr;</a>
                </div>
                <div class="ds-sub-grid">
                  
                  <a href="service-seo.html" class="ds-sub-card">
                    <strong>SEO (Search Engine Optimization) <span>&rarr;</span></strong>
                    <small>Technical SEO, E-E-A-T &amp; organic growth</small>
                  </a>
                  <a href="service-google-ads.html" class="ds-sub-card">
                    <strong>PPC (Google Ads) <span>&rarr;</span></strong>
                    <small>High-intent Search &amp; PMax campaigns</small>
                  </a>
                  <a href="service-meta-ads.html" class="ds-sub-card">
                    <strong>Paid Social (Meta Ads) <span>&rarr;</span></strong>
                    <small>Bi-weekly creative testing &amp; Meta CAPI</small>
                  </a>
                  <a href="service-cro.html" class="ds-sub-card">
                    <strong>Conversion Optimization (CRO) <span>&rarr;</span></strong>
                    <small>Landing UX &amp; funnel drop-off fixes</small>
                  </a>
                  <a href="service-local-seo.html" class="ds-sub-card">
                    <strong>Local SEO &amp; Maps <span>&rarr;</span></strong>
                    <small>Multi-branch GBP &amp; city pages</small>
                  </a>
                  <a href="service-analytics-attribution.html" class="ds-sub-card">
                    <strong>Analytics &amp; Attribution <span>&rarr;</span></strong>
                    <small>GA4 events, GTM &amp; Looker tracking</small>
                  </a>
                </div>
              </div>
              <div class="ds-sub-pane" data-srv="web">
                <div class="ds-sub-pane-head">
                  <div>
                    <h4>Web Development</h4>
                    <p>Corporate, Portals, WP &amp; Speed</p>
                  </div>
                  <a href="service-web-development.html" class="ds-sub-overview-link">Overview &rarr;</a>
                </div>
                <div class="ds-sub-grid">
                  
                  <a href="service-corporate-websites.html" class="ds-sub-card">
                    <strong>Corporate Websites <span>&rarr;</span></strong>
                    <small>Credible B2B flagship builds</small>
                  </a>
                  <a href="service-landing-page-development.html" class="ds-sub-card">
                    <strong>Landing Page Development <span>&rarr;</span></strong>
                    <small>Campaign-matched high conversion flows</small>
                  </a>
                  <a href="service-wordpress-development.html" class="ds-sub-card">
                    <strong>WordPress &amp; Custom CMS <span>&rarr;</span></strong>
                    <small>Lightweight custom blocks, zero bloat</small>
                  </a>
                  <a href="service-web-applications.html" class="ds-sub-card">
                    <strong>Web Applications &amp; Portals <span>&rarr;</span></strong>
                    <small>Multi-tenant role dashboards &amp; APIs</small>
                  </a>
                  <a href="service-ui-ux-design.html" class="ds-sub-card">
                    <strong>Responsive Design &amp; UI/UX <span>&rarr;</span></strong>
                    <small>Accessible tokenized component systems</small>
                  </a>
                  <a href="service-website-maintenance.html" class="ds-sub-card">
                    <strong>Core Web Vitals &amp; Maintenance <span>&rarr;</span></strong>
                    <small>LCP/INP speed &amp; staged updates</small>
                  </a>
                </div>
              </div>
              <div class="ds-sub-pane" data-srv="design">
                <div class="ds-sub-pane-head">
                  <div>
                    <h4>Graphic Design &amp; Branding</h4>
                    <p>Logos, Creatives, Packaging &amp; Decks</p>
                  </div>
                  <a href="service-graphic-design.html" class="ds-sub-overview-link">Overview &rarr;</a>
                </div>
                <div class="ds-sub-grid">
                  
                  <a href="service-logo-design.html" class="ds-sub-card">
                    <strong>Logo &amp; Visual Identity <span>&rarr;</span></strong>
                    <small>Vector marks, color &amp; type guidelines</small>
                  </a>
                  <a href="service-social-media-design.html" class="ds-sub-card">
                    <strong>Social Media Design <span>&rarr;</span></strong>
                    <small>Branded feed, carousel &amp; Reel kits</small>
                  </a>
                  <a href="service-advertising-creatives.html" class="ds-sub-card">
                    <strong>Advertising Creatives <span>&rarr;</span></strong>
                    <small>Multi-angle static &amp; Meta/GDN banners</small>
                  </a>
                  <a href="service-packaging-design.html" class="ds-sub-card">
                    <strong>Packaging &amp; Label Design <span>&rarr;</span></strong>
                    <small>Dieline-accurate commercial box art</small>
                  </a>
                  <a href="service-print-design.html" class="ds-sub-card">
                    <strong>Print &amp; Collateral <span>&rarr;</span></strong>
                    <small>Brochures, stationery &amp; booth signage</small>
                  </a>
                  <a href="service-pitch-deck-design.html" class="ds-sub-card">
                    <strong>Pitch Deck &amp; Presentations <span>&rarr;</span></strong>
                    <small>Executive &amp; investor slide storytelling</small>
                  </a>
                </div>
              </div>
              <div class="ds-sub-pane" data-srv="ai">
                <div class="ds-sub-pane-head">
                  <div>
                    <h4>AI Tools &amp; Automation</h4>
                    <p>AI Bots, Workflows &amp; APIs</p>
                  </div>
                  <a href="service-ai-automation.html" class="ds-sub-overview-link">Overview &rarr;</a>
                </div>
                <div class="ds-sub-grid">
                  
                  <a href="service-ai-automation.html#service-scopes" class="ds-sub-card">
                    <strong>AI Customer &amp; Booking Bots <span>&rarr;</span></strong>
                    <small>24/7 WhatsApp &amp; site triage assistants</small>
                  </a>
                  <a href="service-ai-automation.html#service-scopes" class="ds-sub-card">
                    <strong>CRM &amp; Lead Routing Workflows <span>&rarr;</span></strong>
                    <small>Instant qualification &amp; calendar booking</small>
                  </a>
                  <a href="service-ai-automation.html#service-scopes" class="ds-sub-card">
                    <strong>Custom API &amp; Webhook Sync <span>&rarr;</span></strong>
                    <small>Connect ERP, POS, Slack &amp; billing tools</small>
                  </a>
                  <a href="service-ai-automation.html#service-portfolio" class="ds-sub-card">
                    <strong>Join Early Access Waitlist <span>&rarr;</span></strong>
                    <small>Reserve priority pilot onboarding slot</small>
                  </a>
                </div>
              </div>
              <div class="ds-sub-pane" data-srv="content">
                <div class="ds-sub-pane-head">
                  <div>
                    <h4>Content Creation</h4>
                    <p>Website Copy, SEO, Email &amp; Video</p>
                  </div>
                  <a href="service-content-creation.html" class="ds-sub-overview-link">Overview &rarr;</a>
                </div>
                <div class="ds-sub-grid">
                  
                  <a href="service-website-copywriting.html" class="ds-sub-card">
                    <strong>Website Copywriting <span>&rarr;</span></strong>
                    <small>Clear buyer-focused landing copy</small>
                  </a>
                  <a href="service-seo-content-writing.html" class="ds-sub-card">
                    <strong>SEO Articles &amp; Thought Leadership <span>&rarr;</span></strong>
                    <small>Researched E-E-A-T organic guides</small>
                  </a>
                  <a href="service-email-copywriting.html" class="ds-sub-card">
                    <strong>Email Marketing Sequences <span>&rarr;</span></strong>
                    <small>Welcome, trial &amp; cart recovery flows</small>
                  </a>
                  <a href="service-ad-copywriting.html" class="ds-sub-card">
                    <strong>Advertising Copywriting <span>&rarr;</span></strong>
                    <small>Google RSA &amp; Meta direct-response hooks</small>
                  </a>
                  <a href="service-video-scriptwriting.html" class="ds-sub-card">
                    <strong>Video &amp; Commercial Scripts <span>&rarr;</span></strong>
                    <small>3-second UGC &amp; explainer pacing scripts</small>
                  </a>
                  <a href="service-case-study-writing.html" class="ds-sub-card">
                    <strong>Case Studies &amp; Whitepapers <span>&rarr;</span></strong>
                    <small>Verified client proof &amp; architecture briefs</small>
                  </a>
                </div>
              </div>
              <div class="ds-sub-pane" data-srv="ecom">
                <div class="ds-sub-pane-head">
                  <div>
                    <h4>E-Commerce Solutions</h4>
                    <p>Shopify, WooCommerce, CRO &amp; Global</p>
                  </div>
                  <a href="service-ecommerce.html" class="ds-sub-overview-link">Overview &rarr;</a>
                </div>
                <div class="ds-sub-grid">
                  
                  <a href="service-shopify-development.html" class="ds-sub-card">
                    <strong>Shopify &amp; Shopify Plus <span>&rarr;</span></strong>
                    <small>Custom OS 2.0 themes &amp; PDP UX</small>
                  </a>
                  <a href="service-woocommerce-development.html" class="ds-sub-card">
                    <strong>WooCommerce &amp; Headless <span>&rarr;</span></strong>
                    <small>Fast stores without plugin bloat</small>
                  </a>
                  <a href="service-checkout-optimization.html" class="ds-sub-card">
                    <strong>Checkout Optimization <span>&rarr;</span></strong>
                    <small>Cart drawers &amp; lower abandonment</small>
                  </a>
                  <a href="service-mobile-commerce.html" class="ds-sub-card">
                    <strong>Mobile Commerce &amp; Speed <span>&rarr;</span></strong>
                    <small>Thumb-zone UI &amp; sub-2s 4G speed</small>
                  </a>
                  <a href="service-ecommerce-seo.html" class="ds-sub-card">
                    <strong>E-Commerce SEO &amp; Product Feeds <span>&rarr;</span></strong>
                    <small>Collection hierarchy &amp; Merchant feeds</small>
                  </a>
                  <a href="service-global-commerce.html" class="ds-sub-card">
                    <strong>Global Shipping &amp; Multi-Currency <span>&rarr;</span></strong>
                    <small>Shopify Markets &amp; cross-border UX</small>
                  </a>
                </div>
              </div>
            </div>
            <div class="dropdown-footer">
              <a href="services.html">View All 6 Services &amp; Sub-Categories &rarr;</a>
            </div>
          </div>
        </div>

        <!-- AI Tools Dropdown (Extensible Product Directory) -->
        <div class="dropdown-parent ds-ai-tools-parent">
          <a href="/nova-ai" class="nav-link" aria-haspopup="true" aria-expanded="false">AI Tools &#9662;</a>
          <div class="dropdown-menu dropdown-menu-ai-tools" role="menu">
            <div class="ds-ai-tools-head">
              <span>DigitalsNova AI Tools</span>
              <small>Commercial AI Products</small>
            </div>
            <div class="ds-ai-tools-products">
              <a href="/nova-ai" class="dropdown-item" data-ai-product="nova-ai">
                <span class="icon-box">&#129302;</span>
                <div class="dropdown-item-content">
                  <div class="dropdown-item-title">NOVA AI for Business</div>
                  <div class="dropdown-item-sub">Your 24/7 AI Sales Representative &amp; Customer Support Agent trained automatically on your website.</div>
                  <div class="dropdown-subtags">
                    <span class="dropdown-subtag" style="background:rgba(79,70,229,0.12);color:#4338CA;font-weight:700;">24/7 Sales &amp; Support</span>
                    <span class="dropdown-subtag">Auto Research</span>
                    <span class="dropdown-subtag">Animated Robot</span>
                  </div>
                </div>
              </a>
              <a href="/nova-ai/studio/" class="dropdown-item" data-ai-product="nova-ai-studio">
                <span class="icon-box">&#9889;</span>
                <div class="dropdown-item-content">
                  <div class="dropdown-item-title">NOVA AI Studio</div>
                  <div class="dropdown-item-sub">Enter your website URL, preview your branded AI robot, pick your platform &amp; go live.</div>
                  <div class="dropdown-subtags">
                    <span class="dropdown-subtag" style="background:rgba(79,70,229,0.12);color:#4338CA;font-weight:700;">Customer Portal</span>
                    <span class="dropdown-subtag">Create Assistant</span>
                    <span class="dropdown-subtag">Customer Login</span>
                  </div>
                </div>
              </a>
            </div>
            <div class="ds-ai-future-slot" aria-label="Upcoming AI tools roadmap note">
              <span>&#10024; Extensible AI Tools suite &mdash; future DigitalsNova commercial AI products will appear here automatically upon release.</span>
            </div>
            <div class="ds-ai-tools-quick">
              <a href="/nova-ai#nova-live-demo">Try Live Demo &rarr;</a>
              <a href="/nova-ai#saas-pricing">View Pricing &rarr;</a>
              <a href="/nova-ai/studio/">Create Your AI Assistant &rarr;</a>
              <a href="/nova-ai/studio/">Customer Login &rarr;</a>
            </div>
            <div class="dropdown-footer">
              <a href="/nova-ai">Explore NOVA AI for Business &rarr;</a>
              <a href="/service-ai-automation" style="color:#64748B;">Custom Agency AI Workflows &rarr;</a>
            </div>
          </div>
        </div>
        <div class="dropdown-parent">
          <a href="cloud-pos-saas.html" class="nav-link active" style="color: #4F46E5; font-weight: 700;">POS Software &#9662;</a>
          <div class="dropdown-menu dropdown-menu-software">
            <a href="clinics.html" class="dropdown-item" style="${data.sectorKey === 'CLINIC_HMS' ? 'border-color: #4F46E5; background: #0F172A;' : ''}">
              <span class="icon-box">&#127973;</span>
              <div class="dropdown-item-content">
                <div class="dropdown-item-title">Clinics &amp; Hospitals (HMS)</div>
                <div class="dropdown-item-sub">OPD Queue, QR EMR &amp; Session Ledgers</div>
                <div class="dropdown-subtags">
                  <span class="dropdown-subtag">HMS</span>
                  <span class="dropdown-subtag">EMR</span>
                  <span class="dropdown-subtag">Doctor Splits</span>
                </div>
              </div>
            </a>
            <a href="restaurants.html" class="dropdown-item" style="${data.sectorKey === 'RESTAURANT' ? 'border-color: #4F46E5; background: #0F172A;' : ''}">
              <span class="icon-box">&#127869;</span>
              <div class="dropdown-item-content">
                <div class="dropdown-item-title">Restaurants &amp; Cafes POS</div>
                <div class="dropdown-item-sub">KOT/BOT Kitchen Printing &amp; Tables</div>
                <div class="dropdown-subtags">
                  <span class="dropdown-subtag">KOT/BOT</span>
                  <span class="dropdown-subtag">Tables T1-T12</span>
                  <span class="dropdown-subtag">Recipes</span>
                </div>
              </div>
            </a>
            <a href="pharmacy.html" class="dropdown-item" style="${data.sectorKey === 'PHARMACY' ? 'border-color: #4F46E5; background: #0F172A;' : ''}">
              <span class="icon-box">&#128138;</span>
              <div class="dropdown-item-content">
                <div class="dropdown-item-title">Pharmacy &amp; Medical POS</div>
                <div class="dropdown-item-sub">Batch Expiry Alerts &amp; Strip Sales</div>
                <div class="dropdown-subtags">
                  <span class="dropdown-subtag">Expiry Alerts</span>
                  <span class="dropdown-subtag">Formulary</span>
                  <span class="dropdown-subtag">Barcode</span>
                </div>
              </div>
            </a>
            <a href="retail.html" class="dropdown-item" style="${data.sectorKey === 'RETAIL_MART' ? 'border-color: #4F46E5; background: #0F172A;' : ''}">
              <span class="icon-box">&#128722;</span>
              <div class="dropdown-item-content">
                <div class="dropdown-item-title">Retail Mart &amp; Superstore</div>
                <div class="dropdown-item-sub">1.8s Barcode Checkout &amp; Z-Reports</div>
                <div class="dropdown-subtags">
                  <span class="dropdown-subtag">Superstore</span>
                  <span class="dropdown-subtag">Hold Bill</span>
                  <span class="dropdown-subtag">Z-Reports</span>
                </div>
              </div>
            </a>
            <div class="dropdown-footer">
              <a href="cloud-pos-saas.html">Compare All 4 Software Plans &rarr;</a>
              <a href="/portal/" style="color: #4F46E5;">&#128274; Client Portal Login &rarr;</a>
            </div>
          </div>
        </div>

        <a href="#features" class="nav-link">Features</a>
        <a href="#pricing" class="nav-link">Pricing</a>
        <a href="#faq" class="nav-link">FAQ</a>
        <a href="contact.html" class="nav-link">Contact</a>
      </nav>

      <!-- Header Right Utilities & CTA -->
      <div style="display: flex; align-items: center; gap: 12px;">
        <div class="header-cta-group">
          <button class="btn-saas-secondary" onclick="openDownloadAppModal()" style="padding: 9px 15px; font-size: 13px;">
            <span>💻</span> Download for PC
          </button>
          <a href="/portal/?sector=${data.sectorKey}" class="btn-saas-login" style="padding: 9px 17px; font-size: 13px; background: #EEF2FF; border: 1px solid #E2E8F0; color: #4F46E5; border-radius: 9999px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; text-decoration: none;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
            Login
          </a>
          <button class="btn-saas-primary" onclick="openTrialModal('${data.industryName}', 'TRIAL_3_DAYS')" style="padding: 9px 18px; font-size: 13px;">
            Start Free Trial &rarr;
          </button>
        </div>
        <button class="mobile-toggle" aria-label="Toggle navigation menu">&#9776;</button>
      </div>
    </div>
  </header>

  <!-- Mobile Navigation Drawer -->
  <div class="mobile-overlay"></div>
  <aside class="mobile-nav-drawer" aria-label="Mobile Navigation Drawer">
    <div>
      <div class="drawer-header">
        <a href="index.html" class="brand-logo">
          <div class="logo-badge"><img src="assets/logo.svg" alt="DigitalSnove Logo" width="40" height="40" class="ds-brand-emblem"></div>
          <div class="brand-text"><div class="brand-title" style="font-size: 16px;">Digital<em class="brand-snove">Snove</em></div></div>
        </a>
        <button class="drawer-close-btn" aria-label="Close menu">&times;</button>
      </div>
      <nav class="drawer-nav">
        <a href="index.html">Home</a>
        <a href="cloud-pos-saas.html" class="active" style="color: #4F46E5;">POS Software (All 4 Suites)</a>
        <div class="drawer-sub-services">
          <a href="clinics.html" ${data.sectorKey === 'CLINIC_HMS' ? 'class="active" style="color: #4F46E5;font-weight:700;"' : ''}>&#127973; Clinics &amp; Hospitals (HMS)</a>
          <a href="restaurants.html" ${data.sectorKey === 'RESTAURANT' ? 'class="active" style="color: #4F46E5;font-weight:700;"' : ''}>&#127869; Restaurants &amp; Cafes POS</a>
          <a href="pharmacy.html" ${data.sectorKey === 'PHARMACY' ? 'class="active" style="color: #4F46E5;font-weight:700;"' : ''}>&#128138; Pharmacy &amp; Medical POS</a>
          <a href="retail.html" ${data.sectorKey === 'RETAIL_MART' ? 'class="active" style="color: #4F46E5;font-weight:700;"' : ''}>&#128722; Retail Mart &amp; Superstore</a>
        </div>
        <div class="drawer-srv-node drawer-ai-tools-node">
          <div class="drawer-srv-row">
            <a href="/nova-ai" style="color:#4F46E5;font-weight:800;">&#129302; AI Tools <span style="background:#EEF2FF;color:#4338CA;padding:2px 6px;border-radius:999px;font-size:10px;font-weight:800;">NOVA AI</span></a>
            <button type="button" class="drawer-srv-toggle" aria-expanded="false" aria-label="Toggle AI Tools menu">&#9662;</button>
          </div>
          <div class="drawer-srv-children">
            <a href="/nova-ai">&rarr; NOVA AI for Business</a>
            <a href="/nova-ai/studio/">&rarr; NOVA AI Studio</a>
            <a href="/nova-ai#nova-live-demo">&rarr; Interactive Robot Demo</a>
            <a href="/nova-ai#saas-pricing">&rarr; View Subscription Pricing</a>
          </div>
        </div>
        <a href="#features" onclick="closeSectorDrawer()">Features</a>
        <a href="#pricing" onclick="closeSectorDrawer()">Pricing</a>
        <a href="#faq" onclick="closeSectorDrawer()">FAQ</a>
        <a href="services.html">All Agency Services</a>
        <a href="about.html">About Us</a>
        <a href="contact.html">Contact Us</a>
      </nav>
    </div>
    <div style="padding: 20px 0; display: flex; flex-direction: column; gap: 10px;">
      <button class="btn-saas-secondary" onclick="closeSectorDrawer(); openDownloadAppModal();" style="width: 100%; justify-content: center; padding: 12px;">
        <span>💻</span> Download for PC
      </button>
      <a href="/portal/?sector=${data.sectorKey}" class="btn-saas-login" onclick="closeSectorDrawer()" style="width: 100%; justify-content: center; padding: 12px; background: #EEF2FF; border: 1px solid #E2E8F0; color: #4F46E5; border-radius: 10px; font-weight: 700; display: flex; align-items: center; gap: 8px; font-size: 14px; text-decoration: none; box-sizing: border-box;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
        Login to Portal
      </a>
      <button class="btn-saas-primary" onclick="closeSectorDrawer(); openTrialModal('${data.industryName}', 'TRIAL_3_DAYS');" style="width: 100%; justify-content: center;">
        Start 3-Day Free Trial &rarr;
      </button>
    </div>
  </aside>

  <!-- 1. SECTOR HERO SECTION -->
  <section class="sector-hero">
    <div class="hero-container">
      <div>
        <nav class="breadcrumb" style="justify-content: flex-start; margin-bottom: 14px;" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="cloud-pos-saas.html">POS Software</a>
          <span>/</span>
          <span style="color: #E2E8F0;">${data.shortLabel}</span>
        </nav>
        <div class="sector-badge">
          <span>${data.heroEyebrow}</span>
        </div>
        <h1 class="sector-title">${data.heroH1}</h1>
        <p class="sector-desc">${data.heroDesc}</p>

        <div class="hero-actions">
          <button class="btn-saas-primary" onclick="openTrialModal('${data.industryName}', 'TRIAL_3_DAYS')">
            Start 3-Day Free Trial &rarr;
          </button>
          <button class="btn-apk-install" id="btnInstallPwa" onclick="openDownloadAppModal()">
            💻 Download for Windows PC
          </button>
          <a href="#pricing" class="btn-saas-secondary" style="text-decoration: none;">
            View Plans (PKR ${data.monthlyPriceNum}/mo)
          </a>
        </div>

        <div class="hero-trust-list">
          <span>&#10003; Zero Setup Fee</span>
          <span>&#10003; Offline Failover Built-In</span>
          <span>&#10003; Free WhatsApp E-Slips</span>
          <span>&#10003; 80mm Thermal Ready</span>
        </div>
      </div>

      <!-- Domain-Specific Live Session Preview Card -->
      <div class="hero-mockup-card">
        <div class="mockup-header">
          <div class="mockup-dots">
            <div class="mockup-dot" style="background: #4F46E5;"></div>
            <div class="mockup-dot" style="background: #4F46E5;"></div>
            <div class="mockup-dot" style="background: #4F46E5;"></div>
          </div>
          <span style="font-family: monospace; font-size: 11px; color: #64748b;">${data.canonicalSlug}.digitalsnova.com • LIVE</span>
        </div>

        <div style="margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 10.5px; font-weight: 800; color: #EEF2FF; text-transform: uppercase;">${data.mockPreview.badge}</span>
            <span style="font-size: 10px; background: #EEF2FF; color: #4F46E5; padding: 2px 8px; border-radius: 9999px; font-weight: 800;">● ${data.mockPreview.status}</span>
          </div>
          <h3 style="color: #FFFFFF; font-size: 17px; font-weight: 800; margin: 0 0 4px;">${data.mockPreview.title}</h3>
          <p style="color: #94A3B8; font-size: 11.5px; margin: 0; font-family: monospace;">${data.mockPreview.sub}</p>
        </div>

        <div style="background: #0F172A; border-radius: 12px; padding: 14px; border: 1px solid rgba(255,255,255,0.14); margin-bottom: 14px; display: flex; flex-direction: column; gap: 9px;">
          ${data.mockPreview.rows.map(r => `
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; gap: 10px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
            <span style="color: #94A3B8;">${r[0]}</span>
            <strong style="color: ${r[2] === '#4F46E5' ? '#EEF2FF' : r[2]}; text-align: right;">${r[1]}</strong>
          </div>`).join('')}
        </div>

        <div style="background: #0F172A; border-radius: 10px; padding: 10px 14px; border: 1px solid rgba(255,255,255,0.14); margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 12px;">
          <span style="color: #E2E8F0;">Starting at <strong id="heroPriceMonthly" style="color: #FFFFFF;">PKR ${data.monthlyPriceNum} / mo</strong></span>
          <span style="color: #EEF2FF; font-weight: 700;" id="heroPriceYearly">Annual: PKR ${data.annualPriceNum} / yr</span>
          <span style="color: #EEF2FF; font-weight: 700; display:none;" id="heroPrice3Yr">3-Year: PKR ${data.threeYearPriceNum}</span>
        </div>

        <button class="btn-saas-primary" style="width: 100%; justify-content: center; font-size: 13px; padding: 12px;" onclick="openTrialModal('${data.industryName}', 'TRIAL_3_DAYS')">
          Try ${data.shortLabel} Free For 3 Days &rarr;
        </button>
      </div>
    </div>
  </section>

  <!-- 2. PRACTICAL INDUSTRY CHALLENGES & SOLUTIONS (E-E-A-T EXPERIENCE) -->
  <section class="ds-slate-section" style="padding: 80px 0;">
    <div class="section-heading-center">
      <span class="eyebrow">${data.painSection.eyebrow}</span>
      <h2>${data.painSection.heading}</h2>
      <p>${data.painSection.intro}</p>
    </div>

    <div class="features-grid-3">
      ${data.painSection.items.map(item => `
      <div class="feature-card-saas">
        <div>
          <div style="font-size: 28px; margin-bottom: 14px;">${item.icon}</div>
          <h3 style="font-size: 17px; font-weight: 800; margin-bottom: 10px;">${item.problem}</h3>
          <p style="font-size: 13px; line-height: 1.65; margin: 0;">${item.solution}</p>
        </div>
      </div>`).join('')}
    </div>
  </section>

  <!-- 3. CORE FEATURES ARCHITECTURE SECTION -->
  <section class="saas-features-section ds-light-section" id="features" style="padding: 85px 0;">
    <div class="section-heading-center">
      <span class="eyebrow">${data.featuresEyebrow}</span>
      <h2>${data.featuresHeading}</h2>
      <p>${data.featuresIntro}</p>
    </div>

    <div class="features-grid-3">
      ${data.featuresList.map(feat => `
      <div class="feature-card-saas">
        <div>
          <div style="font-size: 28px; margin-bottom: 14px;">${feat.icon}</div>
          <h3 style="color: #fff; font-size: 18px; font-weight: 800; margin-bottom: 10px;">${feat.title}</h3>
          <p style="color: #94a3b8; font-size: 13px; line-height: 1.65; margin-bottom: 18px;">${feat.desc}</p>
        </div>
        <div class="feature-pill-stat">
          <span>${feat.pill}</span>
        </div>
      </div>
      `).join('')}
    </div>
  </section>

  <!-- 4. ROLE-BASED WORKFLOWS & HARDWARE READINESS -->
  <section class="ds-slate-section" style="padding: 85px 0;">
    <div class="section-heading-center">
      <span class="eyebrow">TEAM ACCOUNTABILITY &amp; HARDWARE READY</span>
      <h2>${data.rolesHeading}</h2>
      <p>${data.rolesIntro}</p>
    </div>

    <div class="features-grid-3">
      ${data.roles.map(role => `
      <div class="feature-card-saas" style="background: #0F172A;">
        <div>
          <span style="display: inline-block; font-size: 10px; font-weight: 800; color: #4F46E5; background: #EEF2FF; border: 1px solid #E2E8F0; padding: 4px 10px; border-radius: 9999px; margin-bottom: 12px;">${role.badge}</span>
          <h3 style="color: #fff; font-size: 18px; font-weight: 800; margin-bottom: 14px;">${role.title}</h3>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; font-size: 13px; color: #E2E8F0; line-height: 1.55;">
            ${role.points.map(pt => `<li style="display: flex; align-items: flex-start; gap: 8px;"><span style="color: #4F46E5; font-weight: 900;">&#10003;</span><span>${pt}</span></li>`).join('')}
          </ul>
        </div>
      </div>`).join('')}
    </div>

    <div class="section-wrap" style="margin-top: 34px;">
      <div class="hardware-grid-4">
        ${data.hardwareSpecs.map(hw => `
        <div class="hardware-card">
          <div style="font-size: 11px; font-weight: 800; color: #4F46E5; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">${hw.label}</div>
          <div style="font-size: 13px; color: #e2e8f0; line-height: 1.5;">${hw.val}</div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- 5. HEAD-TO-HEAD COMPARISON TABLE -->
  <section class="ds-dark-section" style="padding: 80px 0;">
    <div class="section-heading-center">
      <span class="eyebrow">OPERATIONAL BENCHMARK</span>
      <h2>${data.comparisonHeading}</h2>
      <p>See the practical day-to-day difference when switching from manual books or disconnected legacy tools to cloud-first automation.</p>
    </div>

    <div class="comparison-table-wrap">
      <table class="comp-table">
        <thead>
          <tr>
            <th>Operational Area</th>
            <th>Paper / Legacy Desktop Software</th>
            <th style="color: #4F46E5;">DigitalsNova ${data.shortLabel}</th>
          </tr>
        </thead>
        <tbody>
          ${data.comparisonRows.map(row => `
          <tr>
            <td><strong style="color: #fff;">${row[0]}</strong></td>
            <td style="color: #EEF2FF;">&#10007; ${row[1]}</td>
            <td style="color: #4F46E5; font-weight: 700;">&#10003; ${row[2]}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </section>

  <!-- 6. 3-TIER TRANSPARENT PRICING SECTION -->
  <section class="saas-pricing-section ds-light-section" id="pricing" style="padding: 85px 0;">
    <div class="section-heading-center" style="margin-bottom: 24px;">
      <span class="eyebrow">TRANSPARENT COMMERCIAL LICENSING</span>
      <h2>${data.pricingHeading}</h2>
      <p>Zero hidden per-invoice fees. Every license includes 3-day free access, offline failover, WhatsApp slips, and automatic backups.</p>
    </div>

    <div class="pricing-billing-toggle-wrapper">
      <button type="button" class="billing-toggle-option active" id="btnOptMonthly" onclick="switchPricingCycle('MONTHLY')">
        Monthly Billing
      </button>
      <button type="button" class="billing-toggle-option" id="btnOptYearly" onclick="switchPricingCycle('YEARLY')">
        Annual / 1-Year
        <span class="billing-discount-badge">2 Months Free</span>
      </button>
      <button type="button" class="billing-toggle-option" id="btnOpt3Years" onclick="switchPricingCycle('3_YEARS')">
        3-Year Enterprise
        <span class="billing-discount-badge" style="background: #EEF2FF; color: #4F46E5; border: 1px solid #E2E8F0;">&#9733; Best Value</span>
      </button>
    </div>

    <div class="sector-pricing-grid-3">
      <!-- CARD 1: Monthly -->
      <div class="sector-plan-card" id="cardMonthly">
        <div>
          <span style="color: #94a3b8; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;">STANDARD MONTHLY</span>
          <h3 style="color: #fff; font-size: 21px; font-weight: 900; margin: 8px 0 12px;">Flexible Monthly Plan</h3>
          <p style="color: #94a3b8; font-size: 13px; line-height: 1.5; margin-bottom: 16px;">Full system access with month-to-month flexibility and zero long-term lock-in.</p>

          <div style="margin: 18px 0 16px;">
            <div style="display: flex; align-items: baseline; gap: 4px;">
              <span style="color: #64748b; font-size: 15px; font-weight: 800;">PKR</span>
              <span id="cardPriceMonthly" style="color: #fff; font-size: 36px; font-weight: 900; font-family: monospace;">${data.monthlyPriceNum}</span>
              <span style="color: #94a3b8; font-size: 13px;">/ month</span>
            </div>
            <div style="font-size: 11px; color: #4F46E5; font-weight: 700; margin-top: 4px;">Includes 3-Day Free Full Trial</div>
          </div>

          <ul style="list-style: none; padding: 0; margin: 20px 0; font-size: 13px; color: #E2E8F0;">
            ${data.pricingBullets.monthly.map(b => `<li style="margin-bottom: 10px;">&#10003; ${b}</li>`).join('')}
          </ul>
        </div>

        <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
          <button class="btn-saas-primary" style="width: 100%; justify-content: center; font-size: 14px; padding: 12px;" onclick="openTrialModal('${data.industryName}', 'MONTHLY')">
            Start Monthly Plan &rarr;
          </button>
          <button class="btn-apk-install" style="width: 100%; justify-content: center; font-size: 13px; padding: 10px;" onclick="openDownloadAppModal()">
            💻 Download for Windows PC
          </button>
        </div>
      </div>

      <!-- CARD 2: Annual Pro -->
      <div class="sector-plan-card featured" id="cardYearly">
        <div class="plan-badge-top plan-badge-cyan">&#9733; MOST POPULAR &bull; 2 MONTHS FREE</div>
        <div>
          <span style="color: #4F46E5; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em;">ANNUAL PRO (1-YEAR)</span>
          <h3 style="color: #fff; font-size: 21px; font-weight: 900; margin: 8px 0 12px;">1-Year Annual Pro</h3>
          <p style="color: #94a3b8; font-size: 13px; line-height: 1.5; margin-bottom: 16px;">Pay for 10 months and get <strong>2 full months free</strong> plus complimentary data setup.</p>

          <div style="margin: 18px 0 16px;">
            <div style="display: flex; align-items: baseline; gap: 4px;">
              <span style="color: #64748b; font-size: 15px; font-weight: 800;">PKR</span>
              <span id="cardPriceYearly" style="color: #4F46E5; font-size: 36px; font-weight: 900; font-family: monospace;">${data.annualPriceNum}</span>
              <span style="color: #94a3b8; font-size: 13px;">/ year</span>
            </div>
            <div id="cardAnnualMeta" style="font-size: 11px; color: #4F46E5; font-weight: 700; margin-top: 4px;">Equivalent to PKR ${data.annualEquiv}/mo &bull; Save PKR ${data.annualSave}</div>
          </div>

          <ul style="list-style: none; padding: 0; margin: 20px 0; font-size: 13px; color: #e2e8f0;">
            ${data.pricingBullets.yearly.map(b => `<li style="margin-bottom: 10px;">&#10003; ${b}</li>`).join('')}
          </ul>
        </div>

        <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
          <button class="btn-saas-primary" style="width: 100%; justify-content: center; font-size: 14px; padding: 12px;" onclick="openTrialModal('${data.industryName}', 'YEARLY')">
            Get 1-Year Annual Pro &rarr;
          </button>
          <button class="btn-apk-install" style="width: 100%; justify-content: center; font-size: 13px; padding: 10px;" onclick="openDownloadAppModal()">
            💻 Download for Windows PC
          </button>
        </div>
      </div>

      <!-- CARD 3: 3-Year Enterprise -->
      <div class="sector-plan-card enterprise" id="card3Years">
        <div class="plan-badge-top plan-badge-gold">&#128081; 36-MONTH LOCK &bull; MAX ROI</div>
        <div>
          <span style="color: #4F46E5; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em;">3-YEAR LONG TERM</span>
          <h3 style="color: #fff; font-size: 21px; font-weight: 900; margin: 8px 0 12px;">3-Year Enterprise License</h3>
          <p style="color: #94a3b8; font-size: 13px; line-height: 1.5; margin-bottom: 16px;">Lock your rate for 36 full months with zero monthly billing renewals and VIP onboarding.</p>

          <div style="margin: 18px 0 16px;">
            <div style="display: flex; align-items: baseline; gap: 4px;">
              <span style="color: #64748b; font-size: 15px; font-weight: 800;">PKR</span>
              <span id="cardPrice3Yr" style="color: #4F46E5; font-size: 36px; font-weight: 900; font-family: monospace;">${data.threeYearPriceNum}</span>
              <span style="color: #94a3b8; font-size: 13px;">locked / 3 yrs</span>
            </div>
            <div id="cardThreeYearMeta" style="font-size: 11px; color: #4F46E5; font-weight: 700; margin-top: 4px;">Save PKR ${data.threeYearSave} &bull; No Monthly Renewals</div>
          </div>

          <ul style="list-style: none; padding: 0; margin: 20px 0; font-size: 13px; color: #e2e8f0;">
            ${data.pricingBullets.threeYear.map(b => `<li style="margin-bottom: 10px;">&#10003; ${b}</li>`).join('')}
          </ul>
        </div>

        <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
          <button class="btn-saas-primary" style="width: 100%; justify-content: center; font-size: 14px; padding: 12px; background: linear-gradient(90deg, #4F46E5, #4338CA);" onclick="openTrialModal('${data.industryName}', '3_YEARS')">
            Get 3-Year Enterprise &rarr;
          </button>
          <button class="btn-apk-install" style="width: 100%; justify-content: center; font-size: 13px; padding: 10px;" onclick="openDownloadAppModal()">
            💻 Download for Windows PC
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. E-E-A-T EXPERTISE, SECURITY & TRUST SECTION -->
  <section class="ds-slate-section" style="padding: 70px 20px;">
    <div class="eeat-trust-box">
      <div>
        <span class="eyebrow" style="color: #4F46E5;">${data.eeat.badge}</span>
        <h2 style="font-size: clamp(22px, 3vw, 28px); font-weight: 900; color: #fff; margin: 4px 0 12px; line-height: 1.25;">${data.eeat.title}</h2>
        <p style="font-size: 14px; color: #E2E8F0; line-height: 1.7; margin-bottom: 18px;">${data.eeat.body}</p>
        <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 12px; color: #94a3b8;">
          <span>&#128274; Isolated Tenant Storage</span>
          <span>&#128202; 1-Click Excel / CSV Ownership</span>
          <span>&#9201; 99.9% Cloud Sync Uptime</span>
        </div>
      </div>
      <div style="background: #0F172A; border: 1px solid #E2E8F0; border-radius: 16px; padding: 22px;">
        <div style="font-size: 11px; font-weight: 800; color: #EEF2FF; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px;">LIVE DEPLOYMENT &amp; SUPPORT DESK</div>
        <p style="font-size: 13px; color: #E2E8F0; margin-bottom: 14px; line-height: 1.55;">
          Need help migrating your old system or setting up printers? Talk directly to our implementation team.
        </p>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          <a href="https://wa.me/923019643900?text=${encodeURIComponent('Hello DigitalSnove Team, I want a live demo for ' + data.shortLabel)}" target="_blank" rel="noopener" class="btn-saas-primary" style="justify-content: center; text-decoration: none; background: #4F46E5; color: #FFFFFF !important;">
            &#128172; WhatsApp Onboarding (+92 301 9643900)
          </a>
          <a href="contact.html" class="btn-saas-secondary" style="justify-content: center; text-decoration: none;">
            &#9993; Contact Engineering Desk
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. INDUSTRY FAQ ACCORDION (MATCHES FAQPAGE SCHEMA) -->
  <section id="faq" class="ds-light-section" style="padding: 75px 0;">
    <div class="section-heading-center">
      <span class="eyebrow">COMMON DEPLOYMENT QUESTIONS</span>
      <h2>Frequently Asked Questions About ${data.shortLabel}</h2>
      <p>Clear answers on offline continuity, hardware setup, branch isolation, and data ownership.</p>
    </div>

    <div class="section-wrap" style="max-width: 900px;">
      <div class="accordion-list">
        ${data.faqs.map((faq, idx) => `
        <div class="accordion-item ${idx === 0 ? 'open' : ''}">
          <button class="accordion-trigger" type="button">
            <span>${faq.q}</span>
            <div class="trigger-icon">+</div>
          </button>
          <div class="accordion-content">
            ${faq.a}
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- 9. OTHER 3 POS SOFTWARE SUITES SWITCHER -->
  <section class="ds-slate-section" style="padding: 70px 0;">
    <div style="text-align: center; max-width: 780px; margin: 0 auto 36px; padding: 0 20px;">
      <span class="eyebrow" style="color: #4F46E5;">COMPLETE POS SOFTWARE ECOSYSTEM</span>
      <h2 style="font-size: clamp(22px, 4vw, 30px); font-weight: 900; color: #fff; margin: 0 0 10px;">Explore All 4 Dedicated POS Software Suites</h2>
      <p style="color: #94a3b8; font-size: 14px;">Each industry vertical runs its own purpose-built workflows, hardware setup, and isolated database.</p>
    </div>
    <div class="other-software-grid">
      <a href="clinics.html" class="software-switch-card ${data.sectorKey === 'CLINIC_HMS' ? 'current-suite' : ''}">
        <div>
          <div style="font-size: 26px; margin-bottom: 8px;">&#127973;</div>
          <h4 style="color: #fff; font-size: 16px; font-weight: 800; margin: 0 0 6px;">Clinics &amp; Hospitals (HMS)</h4>
          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5;">OPD tokens, QR patient EMR, doctor splits &amp; treatment ledgers.</p>
        </div>
        <span style="color: #4F46E5; font-size: 12px; font-weight: 700;">${data.sectorKey === 'CLINIC_HMS' ? 'Currently Viewing' : 'Open Software Page →'}</span>
      </a>
      <a href="restaurants.html" class="software-switch-card ${data.sectorKey === 'RESTAURANT' ? 'current-suite' : ''}">
        <div>
          <div style="font-size: 26px; margin-bottom: 8px;">&#127869;</div>
          <h4 style="color: #fff; font-size: 16px; font-weight: 800; margin: 0 0 6px;">Restaurants &amp; Cafes POS</h4>
          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5;">Instant KOT/BOT kitchen printing, tables T1–T12 &amp; recipe inventory.</p>
        </div>
        <span style="color: #4F46E5; font-size: 12px; font-weight: 700;">${data.sectorKey === 'RESTAURANT' ? 'Currently Viewing' : 'Open Software Page →'}</span>
      </a>
      <a href="pharmacy.html" class="software-switch-card ${data.sectorKey === 'PHARMACY' ? 'current-suite' : ''}">
        <div>
          <div style="font-size: 26px; margin-bottom: 8px;">&#128138;</div>
          <h4 style="color: #fff; font-size: 16px; font-weight: 800; margin: 0 0 6px;">Pharmacy &amp; Medical POS</h4>
          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5;">90-day batch expiry alerts, drug formulary &amp; strip/tablet sales.</p>
        </div>
        <span style="color: #4F46E5; font-size: 12px; font-weight: 700;">${data.sectorKey === 'PHARMACY' ? 'Currently Viewing' : 'Open Software Page →'}</span>
      </a>
      <a href="retail.html" class="software-switch-card ${data.sectorKey === 'RETAIL_MART' ? 'current-suite' : ''}">
        <div>
          <div style="font-size: 26px; margin-bottom: 8px;">&#128722;</div>
          <h4 style="color: #fff; font-size: 16px; font-weight: 800; margin: 0 0 6px;">Retail Mart &amp; Superstore</h4>
          <p style="color: #94a3b8; font-size: 12px; line-height: 1.5;">1.8s barcode checkout, Hold Bill [F6] &amp; automated Z-Reports.</p>
        </div>
        <span style="color: #4F46E5; font-size: 12px; font-weight: 700;">${data.sectorKey === 'RETAIL_MART' ? 'Currently Viewing' : 'Open Software Page →'}</span>
      </a>
    </div>
  </section>

  <!-- SITE FOOTER -->
  <footer class="site-footer">
    <div class="container footer-grid-wrap">
      <div class="footer-col-brand">
        <a href="index.html" class="brand-logo">
          <div class="logo-badge"><img src="assets/logo.svg" alt="DigitalSnove Logo" width="40" height="40" class="ds-brand-emblem"></div>
          <div class="brand-text">
            <h2 style="font-size: 15px; margin: 0; color: #fff;">Digital<em class="brand-snove">Snove</em></h2>
            <span style="font-size: 8px;">Think Digital. Go Global.</span>
          </div>
        </a>
        <p style="font-size: 12px; color: #94a3b8; margin: 12px 0 16px; line-height: 1.6; max-width: 320px;">
          DigitalsNova Portal is a global Cloud POS Software &amp; Healthcare SaaS, engineered by DigitalSnove.
        </p>
        <div class="social-links" style="padding-left: 0; border-left: none;">
          <a href="https://facebook.com" target="_blank" rel="noopener">&#9670; Facebook</a>
          <a href="https://twitter.com" target="_blank" rel="noopener">&#9670; X</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener">&#9670; LinkedIn</a>
          <a href="https://instagram.com" target="_blank" rel="noopener">&#9670; Instagram</a>
        </div>
      </div>

      <div class="footer-col">
        <h4>POS Software</h4>
        <nav class="footer-nav-vertical">
          <a href="cloud-pos-saas.html" style="color: #4F46E5; font-weight: 700;">&#9889; Compare All 4 Software Plans</a>
          <a href="clinics.html">&bull; Clinics &amp; Hospital HMS</a>
          <a href="restaurants.html">&bull; Restaurants &amp; Cafes POS</a>
          <a href="pharmacy.html">&bull; Pharmacy &amp; Medical POS</a>
          <a href="retail.html">&bull; Retail Mart &amp; Superstore POS</a>
        </nav>
      </div>

      <div class="footer-col">
        <h4>Agency &amp; Contact</h4>
        <nav class="footer-nav-vertical">
          <a href="services.html">&bull; All Digital Agency Services</a>
          <a href="about.html">&bull; About DigitalSnove</a>
          <a href="contact.html">&bull; Contact Support (+92 301 9643900)</a>
          <a href="quote.html">&bull; Get a Custom Project Quote</a>
          <a href="/portal/">&bull; Client Portal Login</a>
        </nav>
      </div>
    </div>

    <div class="container footer-bottom-strip">
      <p>&copy; 2026 DigitalSnove. All Rights Reserved. Multi-Tenant POS Software &amp; Healthcare SaaS Architecture.</p>
      <div class="footer-legal-links">
        <a href="privacy-policy.html">Privacy Policy</a>
        <span>&bull;</span>
        <a href="terms-conditions.html">Terms of Service</a>
      </div>
    </div>
  </footer>

  <!-- MODAL 1: DOWNLOAD FOR WINDOWS PC -->
  <div class="saas-modal-backdrop" id="downloadAppModal">
    <div class="saas-modal-window" style="max-width: 540px;">
      <button type="button" class="modal-close-btn" onclick="closeDownloadAppModal()" aria-label="Close download modal" title="Close">&times;</button>

      <div style="text-align: center; margin-bottom: 20px;">
        <span class="billing-discount-badge" style="background: #EEF2FF; color: #4F46E5; border: 1px solid #E2E8F0; margin-bottom: 10px; display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 800; letter-spacing: 0.05em;">
          💻 OFFICIAL DESKTOP APP &bull; WINDOWS 10 / 11 READY
        </span>
        <h3 style="font-size: 22px; font-weight: 900; color: #0F172A; margin: 8px 0 6px;">
          Download ${data.industryName} for PC
        </h3>
        <p style="font-size: 13px; color: #475569; margin: 0; line-height: 1.5;">
          Standalone Desktop Launcher with Offline Local Failover, ESC/POS Thermal Receipt Printing &amp; Auto Cloud Sync.
        </p>
      </div>

      <div id="downloadStatusBanner" style="display: none; background: #EEF2FF; border: 1px solid #4F46E5; color: #0F172A; border-radius: 12px; padding: 12px 14px; font-size: 12px; line-height: 1.5; margin-bottom: 16px;"></div>

      <div style="background: #0F172A; border: 2px solid rgba(79, 70, 229, 0.5); border-radius: 16px; padding: 22px; text-align: center; margin-bottom: 18px; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.22);">
        <div style="font-size: 40px; margin-bottom: 8px; line-height: 1;">🖥️</div>
        <div style="color: #FFFFFF; font-size: 17px; font-weight: 800; margin-bottom: 4px;">
          ${data.batName.replace('-Windows-Setup.bat', '').replace(/-/g, ' ')}
        </div>
        <div style="color: #94A3B8; font-size: 12px; margin-bottom: 16px;">
          Windows Setup Launcher (.bat) &bull; Standalone Desktop App Mode
        </div>

        <a href="/downloads/${data.batName}" download="${data.batName}" onclick="handleWindowsBatDownload('${data.batName}')" style="display: inline-flex; align-items: center; justify-content: center; gap: 10px; width: 100%; padding: 15px 24px; background: #4F46E5; color: #FFFFFF; font-size: 15px; font-weight: 900; border-radius: 12px; text-decoration: none; box-shadow: 0 6px 18px rgba(79, 70, 229, 0.25); cursor: pointer;">
          <span>⬇️</span> Download for Windows PC (.bat)
        </a>
      </div>

      <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px 16px; margin-bottom: 16px;">
        <div style="font-size: 11px; font-weight: 800; color: #4F46E5; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 10px;">
          Simple 3-Step Setup Instructions:
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; font-size: 12px; color: #475569; text-align: left;">
          <div style="display: flex; align-items: flex-start; gap: 8px;">
            <span style="background: #4F46E5; color: #FFFFFF; font-weight: 800; border-radius: 50%; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0;">1</span>
            <span>Click <strong style="color: #0F172A;">Download for Windows PC</strong> above to save your setup file.</span>
          </div>
          <div style="display: flex; align-items: flex-start; gap: 8px;">
            <span style="background: #4F46E5; color: #FFFFFF; font-weight: 800; border-radius: 50%; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0;">2</span>
            <span>Open the downloaded <code style="background: #EEF2FF; color: #4F46E5; padding: 1px 5px; border-radius: 4px; font-weight: 700;">${data.batName}</code> from your Downloads folder.</span>
          </div>
          <div style="display: flex; align-items: flex-start; gap: 8px;">
            <span style="background: #4F46E5; color: #FFFFFF; font-weight: 800; border-radius: 50%; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0;">3</span>
            <span>A dedicated Desktop shortcut is created automatically and the standalone POS opens instantly!</span>
          </div>
        </div>
      </div>

      <div style="text-align: center; font-size: 12px; color: #64748B;">
        Don't want to install software?
        <a href="/portal/?sector=${data.sectorKey}&mode=register" style="color: #4F46E5; font-weight: 700; text-decoration: underline; margin-left: 4px;">
          Launch in Web Browser instead &rarr;
        </a>
      </div>
    </div>
  </div>

  <!-- MODAL 2: 3-DAY FREE TRIAL ONBOARDING MODAL -->
  <div class="saas-modal-backdrop" id="trialModal">
    <div class="saas-modal-window">
      <button type="button" class="modal-close-btn" onclick="closeTrialModal()" aria-label="Close trial modal" title="Close">&times;</button>

      <div id="modalFormView">
        <span id="modalPlanBadge" class="billing-discount-badge" style="background: #EEF2FF; color: #4F46E5; border: 1px solid #E2E8F0; margin-bottom: 8px; display: inline-block;">
          3-DAY FULL ENTERPRISE TRIAL ACTIVATION
        </span>
        <h3 style="font-size: 22px; font-weight: 900; color: #fff; margin: 8px 0 6px;">Launch Your ${data.industryName} Portal</h3>
        <p style="font-size: 13px; color: #94a3b8; margin-bottom: 20px;">
          Instantly provision your isolated cloud tenant and 16-character license key. No credit card required.
        </p>

        <div id="obErrorMsg" style="display: none; background: #FEF2F2; border: 1.5px solid #DC2626; color: #991B1B; font-size: 13px; font-weight: 700; padding: 12px 14px; border-radius: 10px; margin-bottom: 14px; text-align: center; line-height: 1.45;"></div>

        <form id="onboardingForm" onsubmit="handleOnboardingSubmit(event)">
          <div style="margin-bottom: 14px;">
            <label style="display: block; font-size: 12px; font-weight: 700; color: #E2E8F0; margin-bottom: 6px;">Full Name *</label>
            <input type="text" id="obName" style="width: 100%; padding: 12px 14px; background: #0F172A; border: 1px solid #E2E8F0; border-radius: 10px; color: #fff; font-size: 13px; outline: none; box-sizing: border-box;" placeholder="e.g. Dr. Salman / Muhammad Ali" required>
          </div>

          <div style="margin-bottom: 14px;">
            <label style="display: block; font-size: 12px; font-weight: 700; color: #E2E8F0; margin-bottom: 6px;">Store / Business Name *</label>
            <input type="text" id="obBusiness" style="width: 100%; padding: 12px 14px; background: #0F172A; border: 1px solid #E2E8F0; border-radius: 10px; color: #fff; font-size: 13px; outline: none; box-sizing: border-box;" placeholder="e.g. Apex Health & Care" required>
          </div>

          <div class="modal-form-grid-2" style="margin-bottom: 14px;">
            <div>
              <label style="display: block; font-size: 12px; font-weight: 700; color: #E2E8F0; margin-bottom: 6px;">WhatsApp Phone *</label>
              <input type="tel" id="obPhone" style="width: 100%; padding: 12px 14px; background: #0F172A; border: 1px solid #E2E8F0; border-radius: 10px; color: #fff; font-size: 13px; outline: none; box-sizing: border-box;" placeholder="0300 1234567" required>
            </div>
            <div>
              <label style="display: block; font-size: 12px; font-weight: 700; color: #E2E8F0; margin-bottom: 6px;">Industry Vertical *</label>
              <select id="obType" style="width: 100%; padding: 12px 14px; background: #0F172A; border: 1px solid #E2E8F0; border-radius: 10px; color: #fff; font-size: 13px; outline: none; box-sizing: border-box;">
                <option value="Clinic / Hospital"${data.industryName === 'Clinic / Hospital' ? ' selected' : ''}>Clinic &amp; Hospital (HMS)</option>
                <option value="Restaurants, Cafes & Food Outlets"${data.industryName === 'Restaurants, Cafes & Food Outlets' ? ' selected' : ''}>Restaurants, Cafes &amp; Food Outlets</option>
                <option value="Pharmacy & Medical Store"${data.industryName === 'Pharmacy & Medical Store' ? ' selected' : ''}>Pharmacy &amp; Medical Store</option>
                <option value="Retail Mart / General Store"${data.industryName === 'Retail Mart / General Store' ? ' selected' : ''}>Retail Mart &amp; General Store</option>
              </select>
            </div>
          </div>

          <div style="margin-bottom: 14px;">
            <label style="display: block; font-size: 12px; font-weight: 700; color: #E2E8F0; margin-bottom: 6px;">Work Email Address *</label>
            <input type="email" id="obEmail" style="width: 100%; padding: 12px 14px; background: #0F172A; border: 1px solid #E2E8F0; border-radius: 10px; color: #fff; font-size: 13px; outline: none; box-sizing: border-box;" placeholder="admin@mybusiness.com" required>
          </div>

          <div style="margin-bottom: 20px;">
            <label style="display: block; font-size: 12px; font-weight: 700; color: #E2E8F0; margin-bottom: 6px;">Create Master Admin Password *</label>
            <input type="password" id="obPass" style="width: 100%; padding: 12px 14px; background: #0F172A; border: 1px solid #E2E8F0; border-radius: 10px; color: #fff; font-size: 13px; outline: none; box-sizing: border-box;" placeholder="At least 6 characters" minlength="6" required>
          </div>

          <button type="submit" class="btn-saas-primary" style="width: 100%; justify-content: center; font-size: 15px; padding: 14px;" id="btnSubmitOnboarding">
            Activate Cloud Portal &amp; Generate License &rarr;
          </button>
        </form>
      </div>

      <!-- Success View -->
      <div id="modalSuccessView" style="display: none; text-align: center; padding: 20px 0;">
        <div style="font-size: 48px; margin-bottom: 16px;">🎉</div>
        <h3 style="color: #fff; font-size: 22px; font-weight: 900; margin-bottom: 8px;">Portal Successfully Provisioned!</h3>
        <p style="color: #94a3b8; font-size: 13px; margin-bottom: 20px;">Your 16-character license key has been generated and your isolated database is ready.</p>

        <div style="background: #0F172A; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; margin-bottom: 24px; text-align: left;">
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 4px;">License Key:</div>
          <div id="resLicense" style="font-family: monospace; font-size: 16px; font-weight: 900; color: #4F46E5; letter-spacing: 0.1em; margin-bottom: 12px;">DNOV-XXXX-XXXX-XXXX</div>
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 4px;">Portal Access URL:</div>
          <div id="resPortalUrl" style="font-family: monospace; font-size: 13px; color: #fff; word-break: break-all;">https://digitalsnova.com/portal/</div>
        </div>

        <a id="btnGoToStore" href="/portal/?sector=${data.sectorKey}" class="btn-saas-primary" style="width: 100%; justify-content: center; font-size: 15px; padding: 14px; text-decoration: none;">
          Launch Dedicated Store Portal &rarr;
        </a>
      </div>
    </div>
  </div>

  <!-- JAVASCRIPT LOGIC -->
  <script>
    try {
      localStorage.setItem('digitalsnova_active_sector', '${data.sectorKey}');
    } catch(e) {}

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then((reg) => {
          if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          reg.update().catch(() => {});
        }).catch(() => {});
      });
    }

    let deferredPwaInstallPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPwaInstallPrompt = e;
      window.deferredPwaPrompt = e;
      window._deferredPwaPrompt = e;
    });
    window.addEventListener('appinstalled', () => {
      deferredPwaInstallPrompt = null;
      showDownloadBanner('✅ Software installed! Launching standalone DigitalsNova Desktop App &amp; creating Desktop shortcut.');
    });

    function showDownloadBanner(htmlMsg) {
      const b = document.getElementById('downloadStatusBanner');
      if (b) {
        b.innerHTML = htmlMsg;
        b.style.display = 'block';
      }
    }

    function openDownloadAppModal() {
      const modal = document.getElementById('downloadAppModal');
      if (modal) modal.classList.add('open');
      const b = document.getElementById('downloadStatusBanner');
      if (b) b.style.display = 'none';
    }

    function closeDownloadAppModal() {
      const modal = document.getElementById('downloadAppModal');
      if (modal) modal.classList.remove('open');
    }

    function triggerPwaPrompt() {
      handleWindowsBatDownload('${data.batName}');
      window.location.href = '/downloads/${data.batName}';
    }

    function handleWindowsBatDownload(fileName) {
      trackDownload('WINDOWS_BAT');
      showDownloadBanner('⬇️ Downloading <strong>' + fileName + '</strong>! Click the downloaded file in Chrome Downloads to <strong>open the software automatically</strong> &amp; add a Desktop icon. (If Windows SmartScreen appears, click <em>More info &rarr; Run anyway</em>.)');
    }

    function trackDownload(type) {
      console.log('Downloading ' + type + ' for ${data.sectorKey}');
    }

    let liveSectorPricing = {
      pricingVersion: 2,
      retailMonthly: 4999, retailYearly: 49990, retailThreeYear: 139000,
      pharmacyMonthly: 5999, pharmacyYearly: 59990, pharmacyThreeYear: 169000,
      restaurantMonthly: 6999, restaurantYearly: 69990, restaurantThreeYear: 199000,
      clinicMonthly: 7999, clinicYearly: 79990, clinicThreeYear: 229000
    };

    function getSectorKeyPrefix(secCode) {
      if (secCode === 'RESTAURANT') return 'restaurant';
      if (secCode === 'PHARMACY') return 'pharmacy';
      if (secCode === 'CLINIC_HMS') return 'clinic';
      return 'retail';
    }

    function applyLivePricesToPage() {
      const prefix = getSectorKeyPrefix('${data.sectorKey}');
      const m = Number(liveSectorPricing[prefix + 'Monthly'] || 4999);
      const y = Number(liveSectorPricing[prefix + 'Yearly'] || m * 10);
      const y3 = Number(liveSectorPricing[prefix + 'ThreeYear'] || 139000);
      const eq = Math.floor(y / 12);
      const ySave = Math.max(0, m * 12 - y);
      const y3Save = Math.max(0, m * 36 - y3);

      const hm = document.getElementById('heroPriceMonthly');
      const hy = document.getElementById('heroPriceYearly');
      const h3 = document.getElementById('heroPrice3Yr');
      if (hm) hm.innerText = 'PKR ' + m.toLocaleString() + ' / mo';
      if (hy) hy.innerText = 'Annual: PKR ' + y.toLocaleString() + ' / yr';
      if (h3) h3.innerText = '3-Year: PKR ' + y3.toLocaleString();

      const cm = document.getElementById('cardPriceMonthly');
      const cy = document.getElementById('cardPriceYearly');
      const ca = document.getElementById('cardAnnualMeta');
      const c3 = document.getElementById('cardPrice3Yr');
      const c3m = document.getElementById('cardThreeYearMeta');
      if (cm) cm.innerText = m.toLocaleString();
      if (cy) cy.innerText = y.toLocaleString();
      if (ca) ca.innerHTML = 'Equivalent to PKR ' + eq.toLocaleString() + '/mo &bull; Save PKR ' + ySave.toLocaleString();
      if (c3) c3.innerText = y3.toLocaleString();
      if (c3m) c3m.innerHTML = 'Save PKR ' + y3Save.toLocaleString() + ' &bull; No Monthly Renewals';
    }

    async function syncSectorPagePricing() {
      try {
        const localRaw = localStorage.getItem('digitalsnova_global_pricing');
        if (localRaw) {
          const parsed = JSON.parse(localRaw);
          if (Number(parsed.pricingVersion) !== 2) {
            if (Number(parsed.yearlyFee) === 76790) parsed.yearlyFee = 79990;
            if (Number(parsed.clinicYearly) === 76790) parsed.clinicYearly = 79990;
            if (Number(parsed.retailThreeYear) === 129000) parsed.retailThreeYear = 139000;
            if (Number(parsed.pharmacyThreeYear) === 159000) parsed.pharmacyThreeYear = 169000;
            if (Number(parsed.restaurantThreeYear) === 189000) parsed.restaurantThreeYear = 199000;
          }
          parsed.pricingVersion = 2;
          liveSectorPricing = { ...liveSectorPricing, ...parsed };
        }
      } catch(e) {}
      try {
        const res = await fetch('/api/sync.php?action=get_pricing_plans');
        if (res.ok) {
          const d = await res.json();
          if (d && d.plans) {
            liveSectorPricing = { ...liveSectorPricing, ...d.plans };
            localStorage.setItem('digitalsnova_global_pricing', JSON.stringify(liveSectorPricing));
          }
        }
      } catch(e) {}
      applyLivePricesToPage();
    }

    window.addEventListener('DOMContentLoaded', syncSectorPagePricing);
    window.addEventListener('storage', (e) => {
      if (e.key === 'digitalsnova_global_pricing') syncSectorPagePricing();
    });

    let currentPricingCycle = 'MONTHLY';
    function switchPricingCycle(cycle) {
      currentPricingCycle = cycle || 'MONTHLY';
      document.querySelectorAll('.billing-toggle-option').forEach(b => b.classList.remove('active'));
      if (currentPricingCycle === 'MONTHLY') document.getElementById('btnOptMonthly')?.classList.add('active');
      else if (currentPricingCycle === 'YEARLY') document.getElementById('btnOptYearly')?.classList.add('active');
      else if (currentPricingCycle === '3_YEARS') document.getElementById('btnOpt3Years')?.classList.add('active');

      const mapCard = { MONTHLY: 'cardMonthly', YEARLY: 'cardYearly', '3_YEARS': 'card3Years' };
      ['cardMonthly', 'cardYearly', 'card3Years'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.outline = (id === mapCard[currentPricingCycle]) ? '2px solid #4F46E5' : 'none';
      });
    }

    function openTrialModal(industry = '${data.industryName}', cycle) {
      if (cycle) {
        currentPricingCycle = cycle;
      }
      const modal = document.getElementById('trialModal');
      if (modal) {
        modal.classList.add('open');
        modal.dataset.selectedBilling = currentPricingCycle || 'TRIAL_3_DAYS';
        document.getElementById('modalFormView').style.display = 'block';
        document.getElementById('modalSuccessView').style.display = 'none';
        const obErr = document.getElementById('obErrorMsg');
        if (obErr) { obErr.style.display = 'none'; obErr.innerText = ''; }
        const btn = document.getElementById('btnSubmitOnboarding');
        if (btn) { btn.disabled = false; btn.innerText = 'Activate Cloud Portal & Generate License →'; }
        const typeSelect = document.getElementById('obType');
        if (typeSelect && industry) typeSelect.value = industry;
        const badge = document.getElementById('modalPlanBadge');
        if (badge) {
          badge.innerText = currentPricingCycle === 'YEARLY'
            ? '1-YEAR ANNUAL PRO ACTIVATION (2 MONTHS FREE)'
            : currentPricingCycle === '3_YEARS'
            ? '3-YEAR ENTERPRISE LICENSE ACTIVATION'
            : currentPricingCycle === 'TRIAL_3_DAYS'
            ? '3-DAY FULL ENTERPRISE TRIAL ACTIVATION'
            : 'STANDARD MONTHLY PLAN + 3-DAY FREE TRIAL';
        }
      }
    }

    function closeTrialModal() {
      const modal = document.getElementById('trialModal');
      if (modal) modal.classList.remove('open');
    }

    function closeSectorDrawer() {
      const drawer = document.querySelector('.mobile-nav-drawer');
      const overlay = document.querySelector('.mobile-overlay');
      if (drawer) drawer.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.saas-modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDownloadAppModal();
        closeTrialModal();
        closeSectorDrawer();
      }
    });

    async function handleOnboardingSubmit(e) {
      e.preventDefault();
      const btn = document.getElementById('btnSubmitOnboarding');
      const obErr = document.getElementById('obErrorMsg');
      if (obErr) { obErr.style.display = 'none'; obErr.innerText = ''; }
      const showObErr = (msg) => {
        if (obErr) {
          obErr.innerText = msg;
          obErr.style.display = 'block';
        } else {
          alert(msg);
        }
        if (btn) {
          btn.disabled = false;
          btn.innerText = 'Activate Cloud Portal & Generate License →';
        }
      };

      btn.disabled = true;
      btn.innerText = 'Provisioning Cloud Store...';

      const name = document.getElementById('obName').value.trim();
      const business = document.getElementById('obBusiness').value.trim();
      const phone = document.getElementById('obPhone').value.trim();
      const type = document.getElementById('obType').value;
      const email = document.getElementById('obEmail').value.trim();
      const password = document.getElementById('obPass').value;

      const sub = business.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || ('store' + Math.floor(Math.random() * 8999 + 1000));
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      const cleanEmail = email.toLowerCase().trim();
      if (!name || !business || cleanPhone.length < 7 || !cleanEmail || password.length < 6) {
        showObErr('Please fill all required fields cleanly (valid WhatsApp phone & password of at least 6 characters).');
        return;
      }

      const key = 'DNOV-' + Math.floor(1000 + Math.random()*9000) + '-' + Math.floor(1000 + Math.random()*9000) + '-' + Math.floor(1000 + Math.random()*9000);

      let sectorCode = '${data.sectorKey}';
      const tLow = (type || '').toLowerCase();
      if (tLow.includes('restaurant') || tLow.includes('food') || tLow.includes('cafe')) sectorCode = 'RESTAURANT';
      else if (tLow.includes('pharmacy') || tLow.includes('medical')) sectorCode = 'PHARMACY';
      else if (tLow.includes('clinic') || tLow.includes('hospital')) sectorCode = 'CLINIC_HMS';
      else if (tLow.includes('retail') || tLow.includes('mart')) sectorCode = 'RETAIL_MART';

      const secKey = getSectorKeyPrefix(sectorCode);
      const secTitle = sectorCode === 'RESTAURANT' ? 'Restaurant & Cafe POS'
        : sectorCode === 'PHARMACY' ? 'Pharmacy & Medical POS'
        : sectorCode === 'CLINIC_HMS' ? 'Clinic & HMS Portal'
        : 'Retail Mart POS';

      const activeCycle = (currentPricingCycle || 'MONTHLY').toUpperCase();
      const cycleDays = activeCycle === 'TRIAL_3_DAYS' ? 3 : activeCycle === 'YEARLY' ? 365 : activeCycle === '3_YEARS' ? 1095 : 30;
      const feeNum = activeCycle === 'TRIAL_3_DAYS' ? 0
        : activeCycle === 'YEARLY' ? Number(liveSectorPricing[secKey + 'Yearly'] || 49990)
        : activeCycle === '3_YEARS' ? Number(liveSectorPricing[secKey + 'ThreeYear'] || 139000)
        : Number(liveSectorPricing[secKey + 'Monthly'] || 4999);
      const planName = secTitle + (activeCycle === 'YEARLY' ? ' (Annual)' : activeCycle === '3_YEARS' ? ' (3-Year Enterprise)' : activeCycle === 'TRIAL_3_DAYS' ? ' (3-Day Trial)' : ' (Monthly)');
      const expiryIso = new Date(Date.now() + cycleDays * 86400000).toISOString();
      const adminRole = sectorCode === 'CLINIC_HMS' ? 'CLINIC_ADMIN' : 'STORE_ADMIN';

      const newTenant = {
        id: 'tenant_' + sub,
        name: business,
        subdomain: sub,
        domain: 'digitalsnova.com/portal/?store=' + sub,
        businessType: type,
        business_type: type,
        vertical: sectorCode,
        sector: sectorCode,
        storeType: sectorCode,
        phone: phone,
        whatsappNumber: phone,
        whatsappAutoDispatch: true,
        email: email,
        planType: activeCycle,
        planName: planName,
        cycleDays: cycleDays,
        subscriptionExpiry: expiryIso,
        monthlyFee: feeNum,
        monthly_fee: feeNum,
        licenseKey: key,
        adminName: name,
        adminUsername: 'admin.' + sub,
        adminPassword: password,
        adminPin: '1234',
        enabledModules: {
          pos: true,
          inventory: true,
          patientsLedger: sectorCode === 'CLINIC_HMS',
          tableManagement: sectorCode === 'RESTAURANT',
          expiryBatch: sectorCode === 'PHARMACY'
        },
        createdAt: new Date().toISOString(),
        lastPaymentDate: new Date().toISOString(),
        subscription: {
          state: 'ACTIVE',
          billingCycleDay: 1,
          graceDaysRemaining: 3,
          totalDays: cycleDays,
          plan: activeCycle,
          planName: planName,
          monthlyFee: feeNum,
          validUntil: expiryIso
        },
        adminUser: {
          name: name,
          username: 'admin.' + sub,
          password: password,
          email: email,
          phone: phone,
          role: adminRole
        }
      };

      let srvTenant = null;
      let srvNovaToken = '';
      try {
        let res = await fetch('/api/sync.php?action=register_tenant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newTenant)
        });
        if (res.status === 404) {
          res = await fetch('./api/sync.php?action=register_tenant', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTenant)
          });
        }
        const srvData = await res.json().catch(() => null);
        if (!res.ok || !srvData || srvData.success === false) {
          showObErr((srvData && srvData.error) || 'Account registration rejected (HTTP ' + res.status + '). Please verify details.');
          return;
        }
        if (srvData.tenant) srvTenant = srvData.tenant;
        if (srvData.novaToken) srvNovaToken = srvData.novaToken;
      } catch(netErr) {
        console.warn('Offline fallback registration:', netErr);
        let existingLocal = [], deletedIds = [];
        try { existingLocal = JSON.parse(localStorage.getItem('digitalsnova_registered_tenants') || '[]'); } catch {}
        try { deletedIds = JSON.parse(localStorage.getItem('digitalsnova_deleted_tenant_ids') || '[]'); } catch {}
        existingLocal = existingLocal.filter(t => !deletedIds.includes(t.id) && !deletedIds.includes((t.subdomain || '').toLowerCase()));
        if (existingLocal.some(t => {
          const tP = (t.phone || '').replace(/[^0-9]/g, '');
          const tE = (t.email || t.adminUser?.email || '').trim().toLowerCase();
          const tS = (t.subdomain || '').toLowerCase();
          return (cleanPhone && tP && cleanPhone === tP) || (cleanEmail && tE && cleanEmail === tE) || (sub && tS && sub === tS);
        })) {
          showObErr('An offline local account with this email, phone, or store name already exists. Connect to the internet or sign in instead.');
          return;
        }
      }

      const finalTenant = srvTenant || newTenant;
      const finalSub = (finalTenant.subdomain || sub).toLowerCase();
      try {
        try {
          const dIds = JSON.parse(localStorage.getItem('digitalsnova_deleted_tenant_ids') || '[]');
          localStorage.setItem('digitalsnova_deleted_tenant_ids', JSON.stringify(dIds.filter(x => x !== finalTenant.id && String(x).toLowerCase() !== finalSub)));
        } catch(e) {}
        const stored = JSON.parse(localStorage.getItem('digitalsnova_registered_tenants') || '[]').filter(t => (t.subdomain || '').toLowerCase() !== finalSub && t.id !== finalTenant.id);
        stored.push(finalTenant);
        localStorage.setItem('digitalsnova_registered_tenants', JSON.stringify(stored));
        if (srvNovaToken) {
          localStorage.setItem('dn_nova_auth_token', srvNovaToken);
        }
        localStorage.setItem('digitalsnova_subdomain', finalSub);
        localStorage.setItem('digitalsnova_active_sector', sectorCode);
        localStorage.setItem('digitalsnova_auth_user', JSON.stringify({
          id: 'u_' + finalSub,
          tenantId: finalTenant.id,
          name: name,
          tenantName: business,
          username: (finalTenant.adminUsername || ('admin.' + finalSub)),
          role: adminRole,
          subdomain: finalSub,
          vertical: sectorCode,
          loggedInAt: Date.now(),
          tenantForceLogoutAt: Number(finalTenant.forceLogoutAt || 0)
        }));
      } catch(err) {}

      if (btn) {
        btn.disabled = false;
        btn.innerText = 'Activate Cloud Portal & Generate License →';
      }
      document.getElementById('modalFormView').style.display = 'none';
      document.getElementById('modalSuccessView').style.display = 'block';
      document.getElementById('resLicense').innerText = key;
      document.getElementById('resPortalUrl').innerText = 'https://digitalsnova.com/portal/?store=' + finalSub + '&sector=' + sectorCode;
      document.getElementById('btnGoToStore').href = '/portal/?store=' + encodeURIComponent(finalSub) + '&sector=' + encodeURIComponent(sectorCode);
    }
  </script>
  <script src="js/main.js"></script>
  <script defer src="js/nova-robot-3d.js"></script>
  <script defer src="js/nova-ai-widget.js"></script>
</body>
</html>`;
}

Object.keys(sectorsData).forEach(key => {
  const data = sectorsData[key];
  const html = generateSectorPageHtml(data);
  fs.writeFileSync(data.fileName, html, 'utf8');
  console.log(`✓ Successfully created ${data.fileName} (${html.length} bytes)`);
});

console.log('All 4 dedicated sector pages compiled cleanly!');
