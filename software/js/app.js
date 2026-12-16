// 1. Hero Slides Data (Bilingual: en & bn — easy to add 3, 4, 5+ slides)
const HERO_SLIDES_DATA = [
  {
    type: "welcome",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80",
    en: {
      badge: "WELCOME WITH A SMILE! AHSAN IT SOFTWARE ENGINEERING",
      title:
        "Welcome to Ahsan IT — Ready Scripts, Cloud SaaS & Custom Software Built to Scale",
      subtitle:
        "Planning your next digital product or upgrading your business operations? Step in with a smile—from ready-to-launch Laravel e-commerce scripts and cloud SaaS to custom web systems and performance engineering, we build practical solutions that work.",
      highlights: [
        "Ready Laravel + PHP scripts with fast deployment options",
        "Cloud SaaS platforms & tailored custom software engineering",
        "Direct, friendly consultation on WhatsApp whenever you need",
      ],
      buttons: [
        {
          label: "Explore Ready Scripts",
          href: "#scripts-section",
          className: "btn btn-brand btn-lg rounded-pill px-4 fw-bold shadow",
          icon: "fas fa-code",
          external: false,
        },
        {
          label: "Start a Friendly Chat on WhatsApp",
          waText:
            "Hello Ahsan IT! Great to connect with your team. I would like to discuss your Laravel scripts, SaaS, or custom software solutions.",
          className: "btn btn-outline-light btn-lg rounded-pill px-4 fw-bold",
          icon: "fab fa-whatsapp",
          external: true,
        },
      ],
    },
    bn: {
      badge: "হাসিমুখে স্বাগতম! Ahsan IT সফটওয়্যার ইঞ্জিনিয়ারিং",
      title:
        "Ahsan IT-তে স্বাগতম — রেডি স্ক্রিপ্ট, ক্লাউড SaaS ও কাস্টম সফটওয়্যারের নির্ভরযোগ্য ঠিকানা",
      subtitle:
        "নতুন ডিজিটাল প্রোডাক্ট শুরু করতে চান বা ব্যবসার অপারেশনকে আরও গতিশীল করতে খুঁজছেন সঠিক সিস্টেম? হাসিমুখে যুক্ত হোন—রেডি Laravel ই-কমার্স স্ক্রিপ্ট ও ক্লাউড SaaS থেকে শুরু করে কাস্টম ওয়েব সিস্টেম ও পারফরম্যান্স টিউনিং, সবকিছুতেই আমরা আছি আপনার পাশে।",
      highlights: [
        "দ্রুত চালুর উপযোগী রেডি Laravel ও PHP সলিউশন",
        "ক্লাউড SaaS প্ল্যাটফর্ম ও নিজস্ব ওয়ার্কফ্লো অনুযায়ী কাস্টম সফটওয়্যার",
        "হোয়াটসঅ্যাপে হাসিমুখে ও সরাসরি কনসালটেশন সুবিধা",
      ],
      buttons: [
        {
          label: "রেডি স্ক্রিপ্টস দেখুন",
          href: "#scripts-section",
          className: "btn btn-brand btn-lg rounded-pill px-4 fw-bold shadow",
          icon: "fas fa-code",
          external: false,
        },
        {
          label: "হোয়াটসঅ্যাপে কথা বলুন",
          waText:
            "আসসালামু আলাইকুম! আমি আপনাদের Ready Laravel স্ক্রিপ্ট, SaaS বা কাস্টম সফটওয়্যার Services সম্পর্কে জানতে চাচ্ছি।",
          className: "btn btn-outline-light btn-lg rounded-pill px-4 fw-bold",
          icon: "fab fa-whatsapp",
          external: true,
        },
      ],
    },
  },
  {
    type: "offer",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80",
    en: {
      badge: "LAUNCH YOUR E-COMMERCE BUSINESS IN 24 HOURS!",
      title: "Professional Business E-Commerce Website",
      subtitle:
        "Complete website setup without coding or technical headache—packed with fraud guard, order flow, and business-ready tools.",
      newPrice: "৳2000",
      offerNote: "LIMITED TIME OFFER — BOOK TODAY!",
      highlights: [
        "Ready Laravel E-Commerce Source Script",
        "Admin Panel, Order & Stock Management",
        "Fast Setup & Direct Support",
      ],
      buttons: [
        {
          label: "Claim This Offer Now",
          waText:
            "Hello! I am interested in the ৳2000 Professional Business E-Commerce Website offer.",
          className: "btn btn-brand btn-lg rounded-pill px-4 fw-bold shadow",
          icon: "fab fa-whatsapp",
          external: true,
        },
        {
          label: "Browse E-Commerce Demos",
          href: "#scripts-section",
          className: "btn btn-outline-light btn-lg rounded-pill px-4 fw-bold",
          icon: "fas fa-store",
          external: false,
        },
      ],
    },
    bn: {
      badge: "২৪ ঘণ্টায় শুরু করুন নিজের ই-কমার্স বিজনেস!",
      title: "প্রফেশনাল বিজনেস E-commerce ওয়েবসাইট",
      subtitle:
        "কোডিং বা টেকনিক্যাল ঝামেলা ছাড়াই আপনার জন্য কমপ্লিট ওয়েবসাইট সেটআপ—ফ্রড গার্ড, অর্ডার ও স্টক ম্যানেজমেন্টসহ রেডি ফিচারে।",
      newPrice: "৳2000",
      offerNote: "সীমিত সময়ের অফার — আজই বুকিং দিন!",
      highlights: [
        "প্রিমিয়াম রেডি Laravel ই-কমার্স স্ক্রিপ্ট",
        "অ্যাডমিন প্যানেল, অর্ডার ও স্টক কন্ট্রোল",
        "দ্রুত সেটআপ ও সরাসরি সাপোর্ট সুবিধা",
      ],
      buttons: [
        {
          label: "অফারটি নিতে আগ্রহী",
          waText:
            "আসসালামু আলাইকুম! প্রফেশনাল বিজনেস E-commerce ওয়েবসাইটের ৳2000 অফারটি সম্পর্কে বিস্তারিত জানতে আগ্রহী।",
          className: "btn btn-brand btn-lg rounded-pill px-4 fw-bold shadow",
          icon: "fab fa-whatsapp",
          external: true,
        },
        {
          label: "সব E-Commerce ডেমো দেখুন",
          href: "#scripts-section",
          className: "btn btn-outline-light btn-lg rounded-pill px-4 fw-bold",
          icon: "fas fa-store",
          external: false,
        },
      ],
    },
  },
];

// 2. Bilingual Core Services Modal Content (Placed right below slider data)
const SERVICE_MODAL_CONTENT = {
  en: {
    appdev: {
      title: "Mobile App Development — Built for Speed & Daily Reliability",
      intro:
        "We engineer smooth, responsive mobile applications connected to structured backend APIs so your users enjoy fast screens, clean navigation, and dependable data sync.",
      trustNote:
        "Every app release includes structured API validation, secure session handling, and practical UI flow testing before handover.",
      steps: [
        "1. Business Flow & Screen Architecture",
        "2. Secure API & Token Authentication",
        "3. Real-Time Updates & Error Resilience",
        "4. Build Optimization & Launch Readiness",
      ],
    },
    dbopt: {
      title: "Database Optimization — Fast Queries Even as Data Grows",
      intro:
        "As orders, users, and records grow, unoptimized queries slow down operations. We inspect slow queries, design proper indexes, and tune data access so your system stays responsive.",
      trustNote:
        "We apply safe, structured database improvements with careful backup and verification steps so live business data remains protected.",
      steps: [
        "1. Slow Query & Execution Plan Audit",
        "2. Composite Indexing & Schema Tuning",
        "3. Query Reduction & Caching Layer",
        "4. Load & Speed Benchmark Verification",
      ],
    },
    perftuning: {
      title: "Performance Tuning — Crisp Response & Lower Server Strain",
      intro:
        "We identify where time and server resources are spent across backend code, asset delivery, and background tasks—delivering noticeably faster pages and smoother interactions.",
      trustNote:
        "Focused on real-world speed improvements, clean code structure, and predictable stability under traffic.",
      steps: [
        "1. Bottleneck & Latency Profiling",
        "2. Asset, Media & Payload Optimization",
        "3. Background Jobs & Queue Handling",
        "4. Post-Tuning Speed Comparison",
      ],
    },
    saas: {
      title: "Cloud SaaS Subscriptions — Focus on Business, Not Server Setup",
      intro:
        "Our cloud SaaS platforms are built to give shop owners, print centers, and businesses an organized daily workspace with ready-to-use workflows and consistent updates.",
      trustNote:
        "Designed for practical everyday operation with clear monthly/yearly renewal options and responsive WhatsApp & hotline support.",
      steps: [
        "1. Instant Workspace & Role Setup",
        "2. Organized Daily Operations & Reports",
        "3. Routine Cloud Maintenance & Backups",
        "4. Direct Support via WhatsApp & Phone",
      ],
    },
    scripts: {
      title: "Ready Laravel Scripts — Clean Foundation You Can Own & Scale",
      intro:
        "Our Laravel + PHP scripts give businesses a strong head start with proven modules, clear structure, and practical features ready for real-world commerce and management.",
      trustNote:
        "Transparent pricing: Script license is ৳2,000, and optional guided cPanel/VPS installation is ৳2,000 with clear communication at every step.",
      steps: [
        "1. Modular Laravel + PHP Codebase",
        "2. Ready Commerce & Workflow Features",
        "3. Guided cPanel/VPS Setup Option (৳2,000)",
        "4. Clear Handover & Operational Guidance",
      ],
    },
    custom: {
      title: "Custom Software & Web Systems — Engineered Around Your Rules",
      intro:
        "When off-the-shelf software does not match how your business operates, we build custom web systems tailored to your exact approval flows, roles, and reporting needs.",
      trustNote:
        "Built with maintainable architecture, clear milestone updates, and long-term scalability in mind.",
      steps: [
        "1. Requirement & Workflow Discovery",
        "2. Database & System Blueprint",
        "3. Milestone Development & Review",
        "4. Deployment & Long-Term Support",
      ],
    },
  },
  bn: {
    appdev: {
      title:
        "মোবাইল অ্যাপ ডেভেলপমেন্ট — দ্রুত ও নির্ভরযোগ্য ব্যবহারের নিশ্চয়তা",
      intro:
        "আমরা এমন মোবাইল অ্যাপ তৈরি করি যা ব্যাকএন্ড API-এর সাথে নির্বিঘ্নে কাজ করে—যাতে ইউজাররা দ্রুত রেসপন্স, পরিচ্ছন্ন ইন্টারফেস এবং সঠিক ডেটা সিঙ্ক পান।",
      trustNote:
        "প্রতিটি ডেলিভারিতে সিকিউর অথেনটিকেশন, ইনপুট ভ্যালিডেশন এবং প্র্যাকটিক্যাল ফ্লো টেস্টিং নিশ্চিত করা হয়, যাতে লাইভ ব্যবহারে কোনো বিঘ্ন না ঘটে।",
      steps: [
        "১. বিজনেস ফ্লো ও স্ক্রিন আর্কিটেকচার",
        "২. সিকিউর API ও টোকেন অথেনটিকেশন",
        "৩. রিয়েল-টাইম আপডেট ও এরর হ্যান্ডলিং",
        "৪. পারফরম্যান্স যাচাই ও রিলিজ প্রস্তুতি",
      ],
    },
    dbopt: {
      title: "ডেটাবেজ অপটিমাইজেশন — বিশাল ডেটাতেও দ্রুত কোয়েরি ও স্থিতিশীলতা",
      intro:
        "ব্যবসার ডেটা ও অর্ডার বাড়ার সাথে সাথে সিস্টেম স্লো হওয়া বড় চ্যালেঞ্জ। আমরা স্লো কোয়েরি বিশ্লেষণ, সঠিক ইনডেক্সিং ও স্ট্রাকচার টিউনিংয়ের মাধ্যমে সিস্টেমের গতি ফিরিয়ে আনি।",
      trustNote:
        "আপনার লাইভ ডেটার নিরাপত্তা ও নির্ভুলতা বজায় রেখে ধাপে ধাপে অপটিমাইজেশন ও স্পিড যাচাই করা হয়।",
      steps: [
        "১. স্লো কোয়েরি ও পারফরম্যান্স অডিট",
        "২. সঠিক ইনডেক্সিং ও স্কিমা টিউনিং",
        "৩. কোয়েরি কমিয়ে ক্যাশিং উন্নতকরণ",
        "৪. লাইভ স্পিড ও লোড ভেরিফিকেশন",
      ],
    },
    perftuning: {
      title: "পারফরম্যান্স টিউনিং — দ্রুত লোডিং ও সাশ্রয়ী সার্ভার ব্যবহার",
      intro:
        "অ্যাপ্লিকেশন লজিক, অ্যাসেট লোডিং এবং ব্যাকগ্রাউন্ড প্রসেস বিশ্লেষণ করে আমরা সিস্টেমের রেসপন্স টাইম উন্নত করি—যাতে ভিজিটর ও টিম মেম্বাররা দ্রুত কাজ করতে পারেন।",
      trustNote:
        "ক্লিন ইঞ্জিনিয়ারিংয়ের মাধ্যমে আমরা সিস্টেমকে হালকা, দ্রুত এবং দীর্ঘমেয়াদে নির্ভরযোগ্য করে তুলি।",
      steps: [
        "১. বটলনেক ও রেসপন্স টাইম বিশ্লেষণ",
        "২. অ্যাসেট, মিডিয়া ও পে-লোড অপটিমাইজেশন",
        "৩. কিউ ও ব্যাকগ্রাউন্ড টাস্ক সাজানো",
        "৪. অপটিমাইজেশন পরবর্তী গতি যাচাই",
      ],
    },
    saas: {
      title:
        "ক্লাউড SaaS সাবস্ক্রিপশন — সার্ভার ঝামেলা ছাড়াই পূর্ণাঙ্গ ব্যবস্থাপনা",
      intro:
        "দোকান, প্রিন্ট সেন্টার ও বিভিন্ন ব্যবসার দৈনন্দিন অর্ডার, হিসাব ও অপারেশন সহজ করতে আমাদের ক্লাউড SaaS সিস্টেমগুলো তৈরি—যাতে আপনি ব্যবসায় পূর্ণ মনোযোগ দিতে পারেন।",
      trustNote:
        "নিয়মিত আপডেট, ব্যাকআপ সুবিধা এবং হোয়াটসঅ্যাপ ও হটলাইনে সরাসরি সাপোর্টের মাধ্যমে আমরা আপনার পাশে থাকি।",
      steps: [
        "১. দ্রুত অ্যাকাউন্ট ও রোল সেটআপ",
        "২. সহজ দৈনিক অপারেশন ও রিপোর্টিং",
        "৩. নিয়মিত ক্লাউড রক্ষণাবেক্ষণ ও ব্যাকআপ",
        "৪. হোয়াটসঅ্যাপ ও ফোনে সরাসরি সাপোর্ট",
      ],
    },
    scripts: {
      title:
        "রেডি Laravel স্ক্রিপ্টস — শক্তিশালী ভিত্তি ও দ্রুত শুরু করার সুযোগ",
      intro:
        "আমাদের Laravel + PHP স্ক্রিপ্টগুলো এমনভাবে সাজানো যাতে নতুন বা চলমান ব্যবসা দ্রুত একটি গোছানো সিস্টেম নিয়ে কাজ শুরু করতে পারে।",
      trustNote:
        "স্বচ্ছ প্রাইসিং: স্ক্রিপ্ট লাইসেন্স ৳2,000 এবং ঐচ্ছিক cPanel/VPS ইনস্টলেশন ৳2,000—প্রতিটি ধাপে পরিষ্কার গাইডলাইনসহ।",
      steps: [
        "১. গোছানো Laravel + PHP কোডবেজ",
        "২. প্রয়োজনীয় কমার্স ও ম্যানেজমেন্ট ফিচার",
        "৩. cPanel/VPS সেটআপ সুবিধা (৳2,000)",
        "৪. হ্যান্ডওভার ও ব্যবহার নির্দেশিকা",
      ],
    },
    custom: {
      title: "কাস্টম সফটওয়্যার ও ওয়েব সিস্টেম — আপনার ব্যবসার নিয়মে তৈরি",
      intro:
        "আপনার প্রতিষ্ঠানের নিজস্ব ওয়ার্কফ্লো, ইউজার রোল ও রিপোর্টিং অনুযায়ী আমরা শুরু থেকে কাস্টম ওয়েব সিস্টেম তৈরি করি, যাতে সফটওয়্যার আপনার কাজের সাথে মানিয়ে চলে।",
      trustNote:
        "স্কেলেবল আর্কিটেকচার, পরিষ্কার মাইলস্টোন আপডেট এবং নির্ভরযোগ্য সাপোর্ট আমাদের কাজের মূল অঙ্গীকার।",
      steps: [
        "১. রিকোয়ারমেন্ট ও ওয়ার্কফ্লো বিশ্লেষণ",
        "২. ডেটাবেজ ও সিস্টেম ব্লুপ্রিন্ট",
        "৩. ধাপে ধাপে ডেভেলপমেন্ট ও রিভিউ",
        "৪. ডিপ্লয়মেন্ট ও পরবর্তী সাপোর্ট",
      ],
    },
  },
};

$(document).ready(function () {
  const isSubPage =
    window.location.pathname.includes("/scripts/") ||
    window.location.pathname.includes("/subscriptions/");
  const pathPrefix = isSubPage ? "../" : "";

  let currentTheme = localStorage.getItem("ahsan_theme") || "dark";
  let currentLang = localStorage.getItem("ahsan_lang") || "en";
  $("html").attr("data-theme", currentTheme).attr("lang", currentLang);

  if (!$("#backToTopFloating").length) {
    $("body").append(`
      <button type="button" id="backToTopFloating" class="btn btn-brand rounded-circle shadow-lg" title="Back to Top" aria-label="Back to Top">
        <i class="fas fa-arrow-up"></i>
      </button>
    `);
  }

  let heroSwiperInstance = null;

  function renderHeroSlides() {
    const wrapper = $("#heroSlidesWrapper");
    if (!wrapper.length) return;
    wrapper.empty();

    const activeLangPack = (slide) =>
      slide[currentLang] || slide.en || slide.bn || slide;

    HERO_SLIDES_DATA.forEach((slide, idx) => {
      const content = activeLangPack(slide);
      const slideAttr =
        idx === 0
          ? `style="background-image: url('${slide.image}');"`
          : `data-bg="${slide.image}"`;

      const priceHtml =
        content.newPrice || content.oldPrice
          ? `
            <div class="d-flex flex-wrap align-items-baseline gap-3 mb-3">
              ${
                content.oldPrice
                  ? `<span class="fs-4 text-decoration-line-through opacity-75">${content.oldPrice}</span>`
                  : ""
              }
              ${
                content.newPrice
                  ? `<span class="display-5 fw-bold text-warning">${content.newPrice}</span>`
                  : ""
              }
              ${
                content.offerNote
                  ? `<span class="badge bg-danger px-3 py-2 rounded-pill fs-6">${content.offerNote}</span>`
                  : ""
              }
            </div>
          `
          : "";

      const highlightsHtml =
        Array.isArray(content.highlights) && content.highlights.length
          ? `
            <ul class="list-unstyled d-grid gap-2 mb-4">
              ${content.highlights
                .map(
                  (pt) => `
                <li class="d-flex align-items-center gap-2 fw-semibold">
                  <i class="fas fa-check-circle text-warning"></i>
                  <span>${pt}</span>
                </li>
              `,
                )
                .join("")}
            </ul>
          `
          : "";

      const buttonsList =
        Array.isArray(content.buttons) && content.buttons.length
          ? content.buttons
          : content.waText
            ? [
                {
                  label:
                    currentLang === "bn"
                      ? "ফ্রি কনসালটেশন — WhatsApp করুন"
                      : "Free Consultation — WhatsApp Us",
                  waText: content.waText,
                  className: "btn btn-brand btn-lg rounded-pill px-5 fw-bold",
                  icon: "fab fa-whatsapp",
                  external: true,
                },
              ]
            : [];

      const buttonsHtml = buttonsList
        .map((btn) => {
          const url = btn.waText ? getWhatsAppUrl(btn.waText) : btn.href || "#";
          const targetAttrs =
            btn.external || btn.waText ? `target="_blank" rel="noopener"` : "";
          const iconHtml = btn.icon ? `<i class="${btn.icon} me-2"></i>` : "";
          return `
            <a href="${url}" ${targetAttrs} class="${btn.className || "btn btn-brand btn-lg rounded-pill px-4 fw-bold"}">
              ${iconHtml}${btn.label}
            </a>
          `;
        })
        .join("");

      wrapper.append(`
        <div class="swiper-slide full-hero-slide" ${slideAttr}>
          <div class="full-hero-overlay"></div>
          <div class="container position-relative z-2 text-white py-5">
            <span class="badge bg-brand px-3 py-2 rounded-pill mb-3 fs-6 shadow-sm">${content.badge}</span>
            <h1 class="display-4 fw-bold mb-3" style="max-width: 860px;">${content.title}</h1>
            <p class="lead mb-4 opacity-90" style="max-width: 740px;">${content.subtitle}</p>
            ${priceHtml}
            ${highlightsHtml}
            <div class="d-flex flex-wrap gap-3">
              ${buttonsHtml}
            </div>
          </div>
        </div>
      `);
    });

    if (heroSwiperInstance) {
      heroSwiperInstance.update();
    }
    if (typeof AOS !== "undefined") {
      AOS.refresh();
    }
  }

  function fixRelativePathsAndConfig() {
    $(".nav-home-link").attr("href", `${pathPrefix}index.html`);
    $(".nav-sec-link").each(function () {
      const sec = $(this).data("section");
      if (sec) $(this).attr("href", `${pathPrefix}index.html${sec}`);
    });

    $(".site-company-name").text(SITE_CONFIG.companyName);
    $(".site-logo-img").attr("src", SITE_CONFIG.logoUrl);
    $(".site-whatsapp-num").text(SITE_CONFIG.whatsappDisplay);
    $(".site-secondary-phone").text(SITE_CONFIG.secondaryPhone);
    $(".site-email").text(SITE_CONFIG.email);
    $(".site-address").text(SITE_CONFIG.address);
    $(".site-map-link").attr("href", SITE_CONFIG.mapShareLink);
    $(".site-map-iframe").attr("src", SITE_CONFIG.mapEmbedUrl);

    const directionUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      SITE_CONFIG.address,
    )}`;
    $(".site-get-direction-btn").attr("href", directionUrl);

    $(".site-wa-link").attr(
      "href",
      getWhatsAppUrl("Hello! I want to talk with an employee of AHSAN IT."),
    );

    $(".site-founder-name").text(SITE_CONFIG.founder.name);
    $(".site-founder-r1").text(SITE_CONFIG.founder.roleLine1);
    $(".site-founder-r2").text(SITE_CONFIG.founder.roleLine2);
    $(".site-founder-r3").text(SITE_CONFIG.founder.roleLine3);

    $(".site-fb").attr("href", SITE_CONFIG.socials.facebook);
    $(".site-li").attr("href", SITE_CONFIG.socials.linkedin);
    $(".site-gh").attr("href", SITE_CONFIG.socials.github);

    $("#saasWhatsAppTrialBtn").attr(
      "href",
      getWhatsAppUrl(
        "I want to start a trial/subscription for Print-Order & Shop POS SaaS.",
      ),
    );
  }

  function updateThemeUI(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    localStorage.setItem("ahsan_theme", currentTheme);
    $("html").attr("data-theme", currentTheme);

    const iconClass =
      currentTheme === "dark"
        ? "fas fa-sun text-warning"
        : "fas fa-moon text-brand";
    $("#themeIcon").attr("class", iconClass);
    $(".theme-icon-el").attr("class", `${iconClass} theme-icon-el me-1`);
  }

  function applyLanguage(lang) {
    currentLang = lang === "bn" ? "bn" : "en";
    localStorage.setItem("ahsan_lang", currentLang);
    $("html").attr("lang", currentLang);

    const label = currentLang === "en" ? "বাংলা" : "English";
    $("#langLabel").text(label);
    $(".lang-label-text").text(label);

    const dict =
      typeof translations !== "undefined" && translations[currentLang]
        ? translations[currentLang]
        : null;
    if (!dict) return;

    $("[data-i18n]").each(function () {
      const k = $(this).attr("data-i18n");
      if (dict[k]) $(this).text(dict[k]);
    });

    $("[data-i18n-placeholder]").each(function () {
      const k = $(this).attr("data-i18n-placeholder");
      if (dict[k]) $(this).attr("placeholder", dict[k]);
    });

    renderHeroSlides();
  }

  function setupDynamicProjectLinksAndTotal() {
    const scope = $(".project-pricing-scope");
    if (scope.length) {
      const projName = scope.data("project-name") || "Laravel Script";
      const scriptPrice = parseInt(scope.data("script-price"), 10) || 2000;
      const installPrice = parseInt(scope.data("install-price"), 10) || 2000;

      $(".calc-script-price").text(`৳${scriptPrice.toLocaleString()}`);
      $(".calc-install-price").text(`৳${installPrice.toLocaleString()}`);

      function recalculate() {
        const withInstall = $(".include-install-check").is(":checked");
        const total = scriptPrice + (withInstall ? installPrice : 0);
        $(".calc-total-amount").text(`৳${total.toLocaleString()}`);

        const orderMsg =
          `Project: ${projName}\n` +
          `Script Price: ৳${scriptPrice}\n` +
          `cPanel/VPS Installation: ${
            withInstall ? "Yes (৳" + installPrice + ")" : "No (৳0)"
          }\n` +
          `Total: ৳${total}`;
        $(".dynamic-wa-order-btn").attr("href", getWhatsAppUrl(orderMsg));
      }

      $(".include-install-check").off("change").on("change", recalculate);
      recalculate();
    }

    const rootDemoScope = $("[data-demo-url-1]").first();
    if (rootDemoScope.length) {
      const d1 = rootDemoScope.attr("data-demo-url-1");
      const d2 = rootDemoScope.attr("data-demo-url-2");
      if (d1) $(".dynamic-demo-1").attr("href", d1);
      if (d2) {
        $(".dynamic-demo-2").attr("href", d2);
        const cleanD2 = d2.replace(/\/+$/, "");
        $(".dynamic-demo-2-admin").attr("href", `${cleanD2}/admin`);
      }
    }
  }

  function initHomeInteractions() {
    if (typeof AOS !== "undefined") AOS.init({ duration: 600, once: true });

    if ($(".full-hero-slider").length && typeof Swiper !== "undefined") {
      new Swiper(".full-hero-slider", {
        loop: true,
        autoplay: { delay: 4500, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        on: {
          slideChangeTransitionStart: function () {
            const activeSlide = $(this.slides[this.activeIndex]);
            const lazyBg = activeSlide.data("bg");
            if (lazyBg && !activeSlide.attr("style")) {
              activeSlide.css("background-image", `url('${lazyBg}')`);
            }
          },
        },
      });
    }

    if ($(".aboutSwiper").length && typeof Swiper !== "undefined") {
      new Swiper(".aboutSwiper", {
        loop: true,
        autoplay: { delay: 3200 },
        pagination: { el: ".swiper-pagination", clickable: true },
      });
    }

    if ($(".clientStorySwiper").length && typeof Swiper !== "undefined") {
      new Swiper(".clientStorySwiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        },
      });
    }

    function checkEmptyStates() {
      const visibleScripts = $(".script-item:visible").length;
      $("#scriptsNotFound").toggleClass("d-none", visibleScripts > 0);

      const visibleSubs = $(".sub-item:visible").length;
      $("#subsNotFound").toggleClass("d-none", visibleSubs > 0);
    }

    $("#globalSearch, #scriptSearchInput").on("keyup", function () {
      const q = $(this).val().toLowerCase().trim();
      $(".script-item").each(function () {
        $(this).toggle($(this).text().toLowerCase().includes(q));
      });
      checkEmptyStates();
    });

    $("#globalSearch, #subSearchInput").on("keyup", function () {
      const q = $(this).val().toLowerCase().trim();
      $(".sub-item").each(function () {
        $(this).toggle($(this).text().toLowerCase().includes(q));
      });
      checkEmptyStates();
    });

    $(document).on(
      "click",
      "#scriptFilters button, .reset-script-filter",
      function () {
        const f = $(this).hasClass("reset-script-filter")
          ? "all"
          : $(this).data("filter");
        $("#scriptFilters button")
          .removeClass("btn-brand active")
          .addClass("btn-outline-brand");
        $(`#scriptFilters button[data-filter="${f}"]`)
          .addClass("btn-brand active")
          .removeClass("btn-outline-brand");
        $(".script-item").each(function () {
          $(this).toggle(f === "all" || $(this).data("category") === f);
        });
        checkEmptyStates();
      },
    );

    $(document).on(
      "click",
      "#subFilters button, .reset-sub-filter",
      function () {
        const f = $(this).hasClass("reset-sub-filter")
          ? "all"
          : $(this).data("filter");
        $("#subFilters button")
          .removeClass("btn-brand active")
          .addClass("btn-outline-brand");
        $(`#subFilters button[data-filter="${f}"]`)
          .addClass("btn-brand active")
          .removeClass("btn-outline-brand");
        $(".sub-item").each(function () {
          $(this).toggle(f === "all" || $(this).data("category") === f);
        });
        checkEmptyStates();
      },
    );

    $(document).on("click", ".open-case-modal", function () {
      const client = $(this).data("client");
      $("#mCaseClient").text(client);
      $("#mCaseImg").attr("src", $(this).data("img"));
      $("#mCaseProblem").text($(this).data("problem"));
      $("#mCaseSolution").text($(this).data("solution"));
      $("#mCaseResult").text($(this).data("result"));
      $("#mCaseWhatsAppBtn").attr(
        "href",
        getWhatsAppUrl(
          `I saw the case study for ${client} and want to discuss a similar solution via WhatsApp.`,
        ),
      );
      new bootstrap.Modal("#caseStudyModal").show();
    });

    // Core Services Process Modal Click Handler
    $(document).on("click", ".open-process-modal", function () {
      const key = $(this).data("key");
      const langPack =
        SERVICE_MODAL_CONTENT[currentLang] || SERVICE_MODAL_CONTENT.en;
      const item = langPack[key];
      if (!item) return;

      $("#mProcTitle").text(item.title);
      $("#mProcIntro").html(`
        <p class="lead mb-2">${item.intro}</p>
        <p class="small text-brand fw-semibold mb-0"><i class="fas fa-shield-check me-1"></i> ${item.trustNote}</p>
      `);
      $("#mProcSteps").html(
        item.steps
          .map(
            (s) => `
              <div class="col-md-6">
                <div class="p-3 rounded-3 liquid-glass h-100 fw-semibold small">${s}</div>
              </div>
            `,
          )
          .join(""),
      );
      $("#mProcWhatsAppBtn").attr(
        "href",
        getWhatsAppUrl(`I want to discuss ${item.title} via WhatsApp.`),
      );
      new bootstrap.Modal("#processModal").show();
    });
  }

  const sections = [
    { id: "#include-header", file: "components/header.html" },
    { id: "#include-hero", file: "components/hero-stats.html" },
    { id: "#include-about", file: "components/about-tech.html" },
    { id: "#include-services", file: "components/services.html" },
    { id: "#include-marketplace", file: "components/marketplace.html" },
    { id: "#include-clients", file: "components/clients-stories.html" },
    { id: "#include-footer", file: "components/contact-footer.html" },
    { id: "#include-modals", file: "components/modals.html" },
  ];

  if ($("#include-footer").length && $("#include-contact").length) {
    $("#include-contact").remove();
  }

  const activeTargets = sections.filter((s) => $(s.id).length > 0);
  if (activeTargets.length === 0) {
    fixRelativePathsAndConfig();
    updateThemeUI(currentTheme);
    applyLanguage(currentLang);
    setupDynamicProjectLinksAndTotal();
  } else {
    let loaded = 0;
    activeTargets.forEach((s) => {
      $(s.id).load(`${pathPrefix}${s.file}`, function () {
        loaded++;
        if (loaded === activeTargets.length) {
          renderHeroSlides();
          fixRelativePathsAndConfig();
          updateThemeUI(currentTheme);
          applyLanguage(currentLang);
          setupDynamicProjectLinksAndTotal();
          initHomeInteractions();
        }
      });
    });
  }

  $(document).on("click", "#themeToggle, .theme-toggle-btn", function () {
    updateThemeUI(currentTheme === "dark" ? "light" : "dark");
  });

  $(document).on("click", "#langToggle, .lang-toggle-btn", function () {
    applyLanguage(currentLang === "en" ? "bn" : "en");
  });

  $(window).on("scroll", function () {
    $("#backToTopFloating").toggleClass("show", $(this).scrollTop() > 240);
  });

  $(document).on("click", "#backToTopFloating", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $(document).on("click", ".switch-media-tab", function () {
    const tab = $(this).data("tab");
    $(".switch-media-tab")
      .removeClass("btn-brand")
      .addClass("btn-outline-brand");
    $(this).removeClass("btn-outline-brand").addClass("btn-brand");
    $("#mediaImagesTab").toggleClass("d-none", tab !== "images");
    $("#mediaVideosTab").toggleClass("d-none", tab !== "videos");
  });

  $(document).on("click", ".copy-cred", function () {
    const val = $(this).data("copy");
    if (navigator.clipboard && val) {
      navigator.clipboard.writeText(val);
      const btn = $(this);
      btn.html('<i class="fas fa-check"></i>');
      setTimeout(() => btn.html('<i class="fas fa-copy"></i>'), 1500);
    }
  });

  $(document).on(
    "submit",
    "#whatsappInquiryForm, .footer-query-form",
    function (e) {
      e.preventDefault();
      const form = $(this);
      const name = (form.find("#inqName, .fq-name").val() || "").trim();
      const phone = (form.find("#inqPhone, .fq-phone").val() || "").trim();
      const service = form.find("#inqService").val() || "General Inquiry";
      const msg = (form.find("#inqMsg, .fq-msg").val() || "").trim();

      const text =
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Service: ${service}\n` +
        `Message: ${msg}`;
      window.open(getWhatsAppUrl(text), "_blank", "noopener");
    },
  );
});
