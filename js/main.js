/* ==========================================================================
   Moaz Adam Portfolio — Vanilla ES6+ Controller
   Theme, EN/AR i18n (LTR/RTL), Navigation, Filters, Preview Switcher, Toast
   ========================================================================== */

(() => {
  'use strict';

  const EMAIL_ADDRESS = 'moaasadam3@gmail.com';
  const STORAGE_THEME = 'ma_theme';
  const STORAGE_LANG = 'ma_lang';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js-ready');

  const TRANSLATIONS = {
    en: {
      pageTitle: 'Moaz Adam — Full-Stack Web Developer | Next.js, TypeScript, PostgreSQL & Python',
      skipToContent: 'Skip to main content',
      brandName: 'Moaz Adam',
      navAriaLabel: 'Primary navigation',
      navAbout: 'About',
      navServices: 'Services',
      navProjects: 'Projects',
      navStack: 'Stack',
      navContact: 'Contact',
      heroRole: 'Full-Stack Web Developer',
      heroName: 'Moaz Adam',
      heroFocusPrefix: 'Focus:',
      heroRotatorPhrases: [
        'Enterprise Systems & PostgreSQL RLS',
        'Bilingual AR / EN Storefronts',
        'Booking Engines & 2FA Security',
        'Technical SEO & GEO Optimization'
      ],
      heroLead:
        'I build fast, secure, and production-ready web applications with Next.js, TypeScript, JavaScript, HTML, CSS, PostgreSQL, and Python — from bilingual AR/EN storefronts and technical SEO/GEO to enterprise management platforms.',
      heroCtaProjects: 'View Projects',
      heroCtaWhatsapp: 'WhatsApp Me',
      blueprintLabel: 'ARCHITECTURE · STACK',
      bpFrontendTitle: 'Bilingual UI',
      bpFrontendDesc: 'Next.js · React · TypeScript · RTL/LTR',
      bpDataTitle: 'Data & Security',
      bpDataDesc: 'PostgreSQL FORCE RLS · Prisma · 2FA',
      bpSeoTitle: 'SEO & GEO',
      bpSeoDesc: 'JSON-LD · hreflang · llms.txt · WebP',
      bpQaTitle: 'Workers & QA',
      bpQaDesc: 'pg-boss · Vitest · Playwright · Docker',

      aboutEyebrow: 'About',
      aboutTitle: 'Engineering web products from database schema to pixel-accurate UI.',
      aboutP1:
        "I'm Moaz Adam, a Full-Stack Web Developer focused on building reliable, maintainable, and production-ready web applications. My work spans clean static experiences in semantic HTML5, CSS3, and Vanilla ES6+ JavaScript as well as full-stack TypeScript platforms powered by Next.js, PostgreSQL, Prisma, and Python.",
      aboutP2:
        'Whether architecting a multi-module enterprise system with PostgreSQL Row-Level Security and background workers or crafting a high-converting bilingual storefront with Technical SEO and GEO, I prioritize security, clarity, and measurable engineering rigor.',
      pillar1Title: 'Bilingual RTL / LTR Craft',
      pillar1Desc: 'Seamless Arabic and English experiences with logical CSS layouts, deterministic URLs, and paired typography.',
      pillar2Title: 'Database-Level Security',
      pillar2Desc: 'PostgreSQL FORCE RLS, TOTP & Email OTP 2FA, Google OAuth 2.0, field-level encryption, and rate limiting.',
      pillar3Title: 'Technical SEO & GEO',
      pillar3Desc: 'Schema.org JSON-LD graphs, canonical/hreflang routing, dynamic sitemaps, robots.txt, and llms.txt.',
      pillar4Title: 'Automated Testing & Ops',
      pillar4Desc: 'Unit, integration, and E2E test suites with Vitest and Playwright alongside background workers and CI/CD.',

      servicesEyebrow: 'What I Build',
      servicesTitle: 'End-to-end capabilities built for real-world production.',
      srv1Title: 'Enterprise & Management Systems',
      srv1Desc:
        'End-to-end business platforms covering clients, contracts, HR, assets, compliance, tasks, and invoicing — backed by PostgreSQL Row-Level Security (FORCE RLS), pg-boss background workers, and PDF/Excel reporting.',
      srv2Title: 'E-Commerce & Booking Platforms',
      srv2Desc:
        'Full-stack online storefronts and real-time appointment scheduling engines featuring transactional double-booking prevention, geofenced delivery validation, and 2FA-secured admin dashboards.',
      srv3Title: 'Technical SEO & GEO (AI-Search)',
      srv3Desc:
        'Deterministic bilingual URL routing, hreflang and canonical tags, JSON-LD (Schema.org) structured data, dynamic sitemap.xml, robots.txt, llms.txt, and WebP media optimization.',
      srv4Title: 'Bilingual (AR / EN) & RTL / LTR',
      srv4Desc:
        'Seamless multi-language interfaces crafted with Next.js App Router, next-intl, React, and Tailwind CSS v4 — or pure logical CSS for zero-dependency static builds.',
      srv5Title: 'Security, Auth & Quality Assurance',
      srv5Desc:
        'Google OAuth, Better Auth, TOTP & Email OTP 2FA, field-level encryption, rate limiting, and automated unit, integration, and E2E testing with Vitest and Playwright.',

      projectsEyebrow: 'Featured Projects',
      projectsTitle: 'Selected production systems & web platforms.',
      filterAriaLabel: 'Filter projects by category',
      filterAll: 'All (4)',
      filterEnterprise: 'Enterprise',
      filterCommerce: 'E-Commerce & Booking',
      filterLanding: 'Landing & SEO',
      viewDashboard: 'Dashboard',
      viewInvoices: 'Invoices',
      viewStorefront: 'Storefront',
      viewAdmin: 'Admin',
      viewPortal: 'Patient Portal',
      viewBooking: 'Slot Booking',
      viewHero: 'Hero & KPIs',
      viewUnits: 'Units Showcase',
      liveDemo: 'Live Demo',
      githubRepo: 'GitHub',

      p1Category: 'Enterprise Management · AR / EN',
      p1Title: 'Nezam — نظام',
      p1Desc:
        'A bilingual enterprise Client, Contract, HR, Asset/Unit, Request, Task, Compliance, and Invoice Management System engineered for strict multi-role isolation and automated background operations.',
      p1Feat1: 'PostgreSQL 17 FORCE RLS isolation with transaction-local session context and append-only audit logs.',
      p1Feat2: 'Better Auth with mandatory TOTP 2FA for privileged roles, AES-256-GCM field encryption, and blind indexes.',
      p1Feat3: 'pg-boss worker queues for alerts, SMTP mail, Playwright PDF exports, and ExcelJS reporting.',
      p1Feat4: 'Verified by Vitest RLS/business-rule suites and Playwright E2E journeys across 4 viewports.',

      p2Category: 'E-Commerce & SEO/GEO · AR / EN',
      p2Title: 'Rawnaq — رَونق',
      p2Desc:
        'A bilingual full-stack e-commerce platform combining Google-authenticated customer order management, geofenced checkout, a 2FA Email OTP admin portal, and comprehensive Technical SEO & GEO.',
      p2Feat1: 'Google Auth (OAuth 2.0) customer sign-in with account-linked orders, editing, and cancellation.',
      p2Feat2: 'Admin portal protected by bcryptjs + HMAC-signed 2FA Email OTP and independent AR/EN switcher.',
      p2Feat3: 'Geofenced delivery validation, Cloudinary StorageAdapter, and multi-size/swatch catalog filtering.',
      p2Feat4: 'Deterministic bilingual routing, hreflang/canonical, JSON-LD schemas, dynamic sitemap.xml, and /llms.txt.',

      p3Category: 'Healthcare Booking · AR / EN',
      p3Title: 'Shifaa Medical Center — مركز شفاء الطبي',
      p3Desc:
        'A bilingual medical clinic appointment booking and reception management system engineered around a real-time slot engine, transactional double-booking prevention, and a 2FA-secured staff portal.',
      p3Feat1: 'Real-time time-slot engine respecting active shift hours, slot durations, and blocked dates.',
      p3Feat2: 'Database-level double-booking prevention via transactional activeSlotKey unique lock.',
      p3Feat3: 'Google-authenticated patient portal for booking, rescheduling, and cancelling visits.',
      p3Feat4: 'Reception & admin dashboard with 2FA Email OTP, walk-in booking, and Vitest test coverage.',

      p4Category: 'Static Web & SEO/GEO · Zero-Dependency',
      p4Title: 'Adam Estates',
      p4Desc:
        'A zero-dependency luxury real estate landing page crafted with pure semantic HTML5, CSS3, and modular ES6+ Vanilla JavaScript — engineered for instant static deployment and high-converting lead capture.',
      p4Feat1: 'Interactive unit showcase with category filter tabs, accessible detail modal, and direct plan linking.',
      p4Feat2: 'Real-time installment calculator (price, down payment, duration, monthly/quarterly toggle) synced to booking.',
      p4Feat3: 'Single-page SEO & GEO with JSON-LD @graph, image sitemap.xml, robots.txt, and llms.txt.',
      p4Feat4: 'WebP <picture> optimization, IntersectionObserver counters, and client-side mobile validation.',

      stackEyebrow: 'Tech Stack',
      stackTitle: 'Tools & technologies I ship with.',
      stackGroup1: 'Frontend & UI',
      stackGroup2: 'Backend, Database & Storage',
      stackGroup3: 'Testing, DevOps & Deployment',

      contactEyebrow: 'Get in Touch',
      contactTitle: 'Looking to collaborate on a project or build a custom web application?',
      contactDesc: 'Reach out directly via WhatsApp, Email, or inspect my repositories on GitHub.',
      contactWhatsappLabel: 'WhatsApp',
      contactEmailLabel: 'Email',
      contactGithubLabel: 'GitHub',
      copyEmail: 'Copy',
      toastCopied: 'Email copied to clipboard',
      toastCopyError: 'Could not copy email automatically',
      lightboxOpen: 'Enlarge project screenshot',
      lightboxClose: 'Close image preview',
      footerCopy: '© 2026 Moaz Adam. All rights reserved.',
      backToTop: 'Back to top',

      heroFact1: '4 featured projects',
      heroFact2: 'AR / EN · RTL-ready',
      heroFact3: 'PostgreSQL Row-Level Security',
      rotatorToggleLabel: 'Pause rotating focus text',
      themeToggleLabel: 'Toggle dark mode',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      mobileNavLabel: 'Mobile navigation',
      brandHomeLabel: 'Moaz Adam — Home'
    },
    ar: {
      pageTitle: 'معاذ آدم — مطور ويب متكامل | Next.js, TypeScript, PostgreSQL & Python',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      brandName: 'معاذ آدم',
      navAriaLabel: 'التنقل الرئيسي',
      navAbout: 'نبذة عني',
      navServices: 'ما أبنيه',
      navProjects: 'المشاريع',
      navStack: 'التقنيات',
      navContact: 'تواصل معي',
      heroRole: 'مطور ويب متكامل (Full-Stack)',
      heroName: 'معاذ آدم',
      heroFocusPrefix: 'التخصص:',
      heroRotatorPhrases: [
        'أنظمة المؤسسات و PostgreSQL RLS',
        'متاجر إلكترونية ثنائية اللغة AR / EN',
        'محركات الحجز والحماية الثنائية 2FA',
        'تحسين محركات البحث والذكاء الاصطناعي SEO & GEO'
      ],
      heroLead:
        'أبني تطبيقات ويب سريعة وآمنة وجاهزة للإنتاج باستخدام Next.js و TypeScript و JavaScript و HTML و CSS و PostgreSQL و Python — من المتاجر ثنائية اللغة وتحسين محركات البحث، إلى أنظمة إدارة المؤسسات.',
      heroCtaProjects: 'استعرض المشاريع',
      heroCtaWhatsapp: 'تواصل عبر واتساب',
      blueprintLabel: 'البنية الهندسية · التقنيات',
      bpFrontendTitle: 'واجهات ثنائية اللغة',
      bpFrontendDesc: 'Next.js · React · TypeScript · RTL/LTR',
      bpDataTitle: 'البيانات والأمان',
      bpDataDesc: 'PostgreSQL FORCE RLS · Prisma · 2FA',
      bpSeoTitle: 'الـ SEO والـ GEO',
      bpSeoDesc: 'JSON-LD · hreflang · llms.txt · WebP',
      bpQaTitle: 'المهام والاختبارات',
      bpQaDesc: 'pg-boss · Vitest · Playwright · Docker',

      aboutEyebrow: 'نبذة عني',
      aboutTitle: 'هندسة منتجات الويب من تصميم قاعدة البيانات حتى دقة الواجهة.',
      aboutP1:
        'أنا معاذ آدم، مطور ويب متكامل أركز على بناء تطبيقات موثوقة، قابلة للصيانة، وجاهزة للإنتاج. يمتد عملي من المواقع السريعة الخالية من التبعيات باستخدام HTML5 و CSS3 و Vanilla ES6+ JavaScript، إلى المنصات المتكاملة بـ Next.js و TypeScript و PostgreSQL و Prisma و Python.',
      aboutP2:
        'سواء في بناء نظام مؤسسي متعدد الوحدات مع عزل البيانات على مستوى قاعدة البيانات (RLS)، أو متجر إلكتروني ثنائي اللغة مهيأ لمحركات البحث والذكاء الاصطناعي، أضع الأمان ووضوح الكود وجودة الاختبارات في المقدمة.',
      pillar1Title: 'إتقان الواجهات العربية والإنجليزية',
      pillar1Desc: 'تجارب سلسة في اتجاهي RTL و LTR باستخدام الخصائص المنطقية في CSS والروابط الدقيقة والخطوط المتناسقة.',
      pillar2Title: 'أمان على مستوى قاعدة البيانات',
      pillar2Desc: 'تطبيق PostgreSQL FORCE RLS والمصادقة الثنائية TOTP و Email OTP و Google OAuth وتشفير الحقول.',
      pillar3Title: 'تحسين محركات البحث والذكاء الاصطناعي',
      pillar3Desc: 'هيكلة Schema.org JSON-LD وتوجيه hreflang و canonical وخرائط المواقع وملفات robots.txt و llms.txt.',
      pillar4Title: 'الاختبارات الآلية والتشغيل',
      pillar4Desc: 'اختبارات الوحدة والتكامل والـ E2E باستخدام Vitest و Playwright مع مهام الخلفية و CI/CD.',

      servicesEyebrow: 'ما أبنيه',
      servicesTitle: 'قدرات تطوير متكاملة لبيئات الإنتاج الفعلية.',
      srv1Title: 'أنظمة المؤسسات والإدارة',
      srv1Desc:
        'منصات أعمال متكاملة تشمل العملاء والعقود والموارد البشرية والأصول والامتثال والمهام والفواتير — مدعومة بعزل PostgreSQL FORCE RLS، ومهام الخلفية pg-boss، وتصدير تقارير PDF و Excel.',
      srv2Title: 'منصات التجارة الإلكترونية والحجوزات',
      srv2Desc:
        'متاجر إلكترونية متكاملة ومحركات حجز مواعيد لحظية تمنع الحجز المزدوج على مستوى قاعدة البيانات، مع تحديد نطاقات التوصيل ولوحات تحكم محمية بالمصادقة الثنائية 2FA.',
      srv3Title: 'الـ SEO التقني والـ GEO (البحث بالذكاء الاصطناعي)',
      srv3Desc:
        'توجيه لغوي منظم للروابط، وسوم hreflang و canonical، بيانات منظمة JSON-LD، خرائط مواقع ديناميكية sitemap.xml، ملفات robots.txt و llms.txt، وضغط الصور بصيغة WebP.',
      srv4Title: 'تجارب ثنائية اللغة (AR / EN) و (RTL / LTR)',
      srv4Desc:
        'واجهات متعددة اللغات مصممة بدقة باستخدام Next.js App Router و next-intl و React و Tailwind CSS v4 — أو بـ CSS المنطقي للمشاريع الثابتة السريعة.',
      srv5Title: 'الأمان والمصادقة وضمان الجودة',
      srv5Desc:
        'تسجيل الدخول عبر Google OAuth و Better Auth، التحقق الثنائي TOTP و Email OTP، تشفير الحقول الحساسة، تحديد معدل الطلبات، واختبارات آلية بـ Vitest و Playwright.',

      projectsEyebrow: 'أبرز المشاريع',
      projectsTitle: 'مختارات من الأنظمة الإنتاجية ومنصات الويب.',
      filterAriaLabel: 'تصفية المشاريع حسب الفئة',
      filterAll: 'الكل (4)',
      filterEnterprise: 'أنظمة المؤسسات',
      filterCommerce: 'المتاجر والحجوزات',
      filterLanding: 'صفحات الهبوط والـ SEO',
      viewDashboard: 'لوحة التحكم',
      viewInvoices: 'الفواتير',
      viewStorefront: 'المتجر',
      viewAdmin: 'الإدارة',
      viewPortal: 'بوابة المريض',
      viewBooking: 'حجز المواعيد',
      viewHero: 'الواجهة الرئيسية',
      viewUnits: 'معرض الوحدات',
      liveDemo: 'معاينة حية',
      githubRepo: 'GitHub',

      p1Category: 'إدارة المؤسسات · عربي / إنجليزي',
      p1Title: 'Nezam — نظام',
      p1Desc:
        'نظام مؤسسي ثنائي اللغة لإدارة العملاء والعقود والموارد البشرية والأصول والطلبات والمهام والامتثال والفواتير، مبني بعزل صارم للصلاحيات ومهام خلفية مؤتمتة.',
      p1Feat1: 'عزل PostgreSQL 17 FORCE RLS عبر سياق الجلسة وسجلات تدقيق غير قابلة للتعديل.',
      p1Feat2: 'مصادقة Better Auth مع إلزام TOTP 2FA للأدوار الإدارية وتشفير AES-256-GCM للحقول.',
      p1Feat3: 'طوابير مهام pg-boss للتنبيهات والبريد وتصدير PDF عبر Playwright وتقارير ExcelJS.',
      p1Feat4: 'مختبر باختبارات Vitest لقواعد العمل و RLS، واختبارات Playwright E2E عبر 4 مقاسات شاشة.',

      p2Category: 'متجر إلكتروني و SEO/GEO · عربي / إنجليزي',
      p2Title: 'Rawnaq — رَونق',
      p2Desc:
        'منصة تجارة إلكترونية متكاملة ثنائية اللغة تجمع بين تسجيل دخول العملاء بـ Google، والتحقق من نطاق التوصيل، ولوحة تحكم محمية بـ 2FA Email OTP، وبنية SEO & GEO متقدمة.',
      p2Feat1: 'تسجيل دخول Google OAuth 2.0 لربط الطلبات بحساب العميل مع إمكانية التعديل أو الإلغاء.',
      p2Feat2: 'لوحة إدارة محمية بـ bcryptjs ورمز تحقق ثنائي موقع بـ HMAC ومبدّل لغة مستقل.',
      p2Feat3: 'التحقق الجغرافي من مناطق التوصيل، تخزين Cloudinary، وتصفية ذكية للمقاسات والألوان.',
      p2Feat4: 'روابط لغوية قياسية، بيانات JSON-LD، خريطة موقع ديناميكية sitemap.xml وملف /llms.txt.',

      p3Category: 'حجز عيادات طبية · عربي / إنجليزي',
      p3Title: 'مركز شفاء الطبي — Shifaa Medical Center',
      p3Desc:
        'نظام متكامل لحجز المواعيد وإدارة الاستقبال في العيادات الطبية، يعتمد على محرك مواعيد لحظي يمنع تعارض الحجوزات على مستوى قاعدة البيانات وبوابة إدارة محمية.',
      p3Feat1: 'محرك مواعيد لحظي يحترم ساعات عمل كل طبيب، مدة الكشف، وأيام الإجازات المحجوبة.',
      p3Feat2: 'منع الحجز المزدوج على مستوى قاعدة البيانات عبر قفل فريد activeSlotKey داخل المعاملة.',
      p3Feat3: 'بوابة مرضى بحساب Google لحجز المواعيد أو إعادة جدولتها أو إلغائها مباشرة.',
      p3Feat4: 'لوحة استقبال وإدارة محمية بـ 2FA Email OTP مع تسجيل الحجز الهاتفي واختبارات Vitest.',

      p4Category: 'موقع ثابت و SEO/GEO · بدون تبعيات',
      p4Title: 'Adam Estates',
      p4Desc:
        'صفحة هبوط عقارية فاخرة خالية من أي مكتبات خارجية، مبنية بـ HTML5 الدلالي و CSS3 و Vanilla ES6+ JavaScript لتعمل بسرعة فائقة وتدعم النشر الثابت الفوري.',
      p4Feat1: 'معرض وحدات تفاعلي بتبويبات تصفية، نافذة تفاصيل متاحة، وربط مباشر بحاسبة الأقساط.',
      p4Feat2: 'حاسبة أقساط لحظية (السعر، المقدم، المدة، شهري/ربع سنوي) مربوطة بنموذج الحجز.',
      p4Feat3: 'تحسين SEO & GEO متكامل عبر JSON-LD @graph و sitemap.xml و robots.txt و llms.txt.',
      p4Feat4: 'تحسين صور WebP عبر <picture>، عدادات IntersectionObserver، والتحقق من رقم الهاتف.',

      stackEyebrow: 'التقنيات',
      stackTitle: 'الأدوات والتقنيات التي أعمل بها.',
      stackGroup1: 'الواجهات الأمامية',
      stackGroup2: 'الخلفية وقواعد البيانات والتخزين',
      stackGroup3: 'الاختبارات والـ DevOps والنشر',

      contactEyebrow: 'تواصل معي',
      contactTitle: 'هل تبحث عن مطور لبناء مشروعك أو تطبيق ويب مخصص؟',
      contactDesc: 'تواصل معي مباشرة عبر واتساب أو البريد الإلكتروني، أو تصفح مشاريعي على GitHub.',
      contactWhatsappLabel: 'واتساب',
      contactEmailLabel: 'البريد الإلكتروني',
      contactGithubLabel: 'GitHub',
      copyEmail: 'نسخ',
      toastCopied: 'تم نسخ البريد الإلكتروني',
      toastCopyError: 'تعذر النسخ التلقائي للبريد',
      lightboxOpen: 'تكبير لقطة شاشة المشروع',
      lightboxClose: 'إغلاق معاينة الصورة',
      footerCopy: '© 2026 معاذ آدم. جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',

      heroFact1: '4 مشاريع مميزة',
      heroFact2: 'عربي / إنجليزي · جاهز لـ RTL',
      heroFact3: 'أمان على مستوى الصفوف في PostgreSQL',
      rotatorToggleLabel: 'إيقاف تبديل نص التخصص مؤقتًا',
      themeToggleLabel: 'تبديل الوضع الداكن',
      menuOpenLabel: 'فتح قائمة التنقل',
      menuCloseLabel: 'إغلاق قائمة التنقل',
      mobileNavLabel: 'التنقل في الجوال',
      brandHomeLabel: 'معاذ آدم — الرئيسية'
    }
  };

  /* ------------------------------------------------------------------------
     State & Elements
  ------------------------------------------------------------------------ */
  let currentLang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  let rotatorIndex = 0;
  let rotatorTimer = null;
  let toastTimer = null;

  const progressBar = document.getElementById('scroll-progress-bar');
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const langToggleLabel = document.getElementById('lang-toggle-label');
  const rotatorText = document.getElementById('hero-rotator-text');

  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-drawer__link');

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  /* ------------------------------------------------------------------------
     Theme Management
  ------------------------------------------------------------------------ */
  /* Crossfade whole-page state changes via the View Transitions API when available */
  function withTransition(update) {
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
      document.startViewTransition(update);
    } else {
      update();
    }
  }

  function syncThemeUI(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  syncThemeUI(document.documentElement.getAttribute('data-theme') || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      withTransition(() => syncThemeUI(next));
      try {
        localStorage.setItem(STORAGE_THEME, next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     Language (EN / AR) & RTL Management
  ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.title = dict.pageTitle;

    if (langToggleLabel) {
      langToggleLabel.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    }
    if (langToggle) {
      langToggle.setAttribute(
        'aria-label',
        currentLang === 'ar' ? 'EN — Switch language to English' : 'AR — تبديل اللغة إلى العربية'
      );
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key && dict[key]) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    if (rotatorText && Array.isArray(dict.heroRotatorPhrases)) {
      rotatorText.textContent = dict.heroRotatorPhrases[rotatorIndex % dict.heroRotatorPhrases.length];
    }

    // Button label widths change with language → re-measure sliding thumbs
    if (typeof layoutSwitchers === 'function') layoutSwitchers();
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'en' ? 'ar' : 'en';
      withTransition(() => applyLanguage(nextLang));
      try {
        localStorage.setItem(STORAGE_LANG, nextLang);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     Hero Capability Rotator
  ------------------------------------------------------------------------ */
  // WCAG 2.2.2: auto-updating text must be pausable. The toggle sits beside the text,
  // and the rotation never starts at all when the user prefers reduced motion.
  let rotatorPaused = false;
  const rotatorToggle = document.getElementById('rotator-toggle');

  if (rotatorToggle) {
    if (prefersReducedMotion) {
      rotatorToggle.hidden = true;
    } else {
      rotatorToggle.addEventListener('click', () => {
        rotatorPaused = !rotatorPaused;
        rotatorToggle.setAttribute('aria-pressed', String(rotatorPaused));
      });
    }
  }

  function startRotator() {
    if (!rotatorText || prefersReducedMotion) return;
    if (rotatorTimer) clearInterval(rotatorTimer);
    rotatorTimer = setInterval(() => {
      if (rotatorPaused || document.hidden) return;
      const phrases = TRANSLATIONS[currentLang].heroRotatorPhrases;
      rotatorText.classList.add('is-fading');
      setTimeout(() => {
        rotatorIndex = (rotatorIndex + 1) % phrases.length;
        rotatorText.textContent = phrases[rotatorIndex];
        rotatorText.classList.remove('is-fading');
      }, 220);
    }, 3400);
  }

  startRotator();

  /* ------------------------------------------------------------------------
     Scroll Progress Bar (GPU-friendly scaleX)
  ------------------------------------------------------------------------ */
  let scrollTicking = false;
  const siteHeader = document.getElementById('site-header');
  function updateScrollProgress() {
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    // Header glass firms up once content scrolls beneath it
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollProgress);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollProgress();

  /* ------------------------------------------------------------------------
     Scroll Reveal & Active Navigation Highlighting
  ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');

  // Stagger siblings that share a parent (cards in a grid) so groups cascade in
  const staggerCount = new Map();
  revealItems.forEach((item) => {
    const parent = item.parentElement;
    const i = staggerCount.get(parent) || 0;
    staggerCount.set(parent, i + 1);
    item.style.setProperty('--d', `${Math.min(i, 5) * 80}ms`);
  });

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const navLinks = document.querySelectorAll('.site-nav__link');
  const observedSections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && navLinks.length && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Accessible Mobile Drawer
  ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (menuClose) menuClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (menuClose) menuClose.addEventListener('click', closeDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileDrawer && !mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!mobileDrawer || mobileDrawer.hidden) return;

    if (e.key === 'Escape') {
      closeDrawer();
      return;
    }

    // Keep Tab focus inside the modal drawer
    if (e.key === 'Tab') {
      const focusable = mobileDrawer.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !mobileDrawer.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !mobileDrawer.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Project Category Filter & Per-Card Preview Switcher
  ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  function setPressed(buttons, active) {
    buttons.forEach((b) => {
      const on = b === active;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      setPressed(filterButtons, btn);
      let shown = 0;
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.add('is-visible'); // already on-screen: never leave a card un-revealed
          if (!prefersReducedMotion && card.animate) {
            card.animate(
              [
                { opacity: 0, transform: 'translateY(18px) scale(0.985)' },
                { opacity: 1, transform: 'none' }
              ],
              { duration: 560, delay: shown * 90, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
            );
          }
          shown += 1;
        }
      });
    });
  });

  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const project = btn.getAttribute('data-project');
      const view = btn.getAttribute('data-view');
      if (!project || !view) return;

      setPressed(document.querySelectorAll(`.view-btn[data-project="${project}"]`), btn);

      const primary = document.querySelector(`[data-preview="${project}-primary"]`);
      const secondary = document.querySelector(`[data-preview="${project}-secondary"]`);
      if (primary) primary.classList.toggle('is-active', view === 'primary');
      if (secondary) secondary.classList.toggle('is-active', view === 'secondary');

      layoutSwitchers();
    });
  });

  /* ------------------------------------------------------------------------
     Project Image Lightbox (projects images only)
  ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('project-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close');
  let lightboxOpener = null;

  function openLightbox(viewport) {
    if (!lightbox || !lightboxImg || !lightboxCloseBtn) return;
    const activeImg = viewport.querySelector('.project-preview.is-active img');
    if (!activeImg) return;

    const src = activeImg.currentSrc || activeImg.src;
    if (!src) return;

    const card = viewport.closest('.project-card');
    const title = card ? card.querySelector('.project-card__title')?.textContent.trim() : '';
    const activeView = card ? card.querySelector('.view-btn.is-active')?.textContent.trim() : '';
    const caption = title && activeView ? `${title} — ${activeView}` : activeImg.alt || '';

    lightboxOpener = viewport;
    lightboxImg.src = src;
    lightboxImg.alt = activeImg.alt || caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => lightboxCloseBtn.focus());
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.removeAttribute('src');
    if (lightboxOpener) {
      lightboxOpener.focus();
      lightboxOpener = null;
    }
  }

  document.querySelectorAll('.browser-frame__viewport').forEach((viewport) => {
    viewport.addEventListener('click', () => openLightbox(viewport));
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(viewport);
      }
    });
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'Tab' && lightboxCloseBtn) {
        e.preventDefault();
        lightboxCloseBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Segmented switcher — sliding thumb follows the active button
     (physical left offset, so it is correct in both LTR and RTL)
  ------------------------------------------------------------------------ */
  function layoutSwitchers() {
    document.querySelectorAll('.view-switcher').forEach((sw) => {
      const active = sw.querySelector('.view-btn.is-active');
      if (!active || !active.offsetWidth) return;
      sw.style.setProperty('--thumb-x', `${active.offsetLeft}px`);
      sw.style.setProperty('--thumb-w', `${active.offsetWidth}px`);
      sw.classList.add('has-thumb');
    });
  }

  layoutSwitchers();
  window.addEventListener('resize', layoutSwitchers, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutSwitchers);
  if ('ResizeObserver' in window) {
    const switcherObserver = new ResizeObserver(layoutSwitchers);
    document.querySelectorAll('.view-switcher').forEach((sw) => switcherObserver.observe(sw));
  }

  /* ------------------------------------------------------------------------
     Pointer-reactive surfaces (fine pointers only, never under reduced motion)
     • spotlight: radial light follows the cursor on cards
     • tilt: hero card + project frames lean subtly toward the cursor
  ------------------------------------------------------------------------ */
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer && !prefersReducedMotion) {
    const SPOT_SELECTOR =
      '.hero-blueprint, .about-profile-card, .pillar-card, .service-card, .project-card, .stack-group, .blueprint-node';

    document.addEventListener(
      'pointermove',
      (e) => {
        const target = e.target instanceof Element ? e.target : null;
        if (!target) return;
        // Update the card and any nested spotlight surface (e.g. node inside the hero card)
        let el = target.closest(SPOT_SELECTOR);
        while (el) {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${e.clientX - r.left}px`);
          el.style.setProperty('--my', `${e.clientY - r.top}px`);
          el = el.parentElement ? el.parentElement.closest(SPOT_SELECTOR) : null;
        }
      },
      { passive: true }
    );

    function bindTilt(el, maxX, maxY) {
      let frame = 0;
      el.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          el.classList.add('is-tilting');
          el.style.setProperty('--ry', `${(px * maxY).toFixed(2)}deg`);
          el.style.setProperty('--rx', `${(-py * maxX).toFixed(2)}deg`);
        });
      });
      el.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    }

    const blueprint = document.querySelector('.hero-blueprint');
    if (blueprint) bindTilt(blueprint, 5, 7);
    document.querySelectorAll('.browser-frame').forEach((frame) => bindTilt(frame, 2.5, 3.5));
  }

  /* ------------------------------------------------------------------------
     Back to Top
  ------------------------------------------------------------------------ */
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email & Toast Notification
  ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = EMAIL_ADDRESS;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showToast(TRANSLATIONS[currentLang].toastCopied);
      } catch (err) {
        showToast(TRANSLATIONS[currentLang].toastCopyError);
      }
    });
  }
})();
