(function () {
  if (typeof SCRIPT_CONFIG === "undefined") return;

  const cfg = SCRIPT_CONFIG;
  const imgExt = cfg.imageExt || "webp";
  const imgFolder = cfg.imageFolder || `images/${cfg.projectSlug || "ecom1"}`;
  const imgPath = (n) => `${imgFolder}/${n}.${imgExt}`;

  const allGalleryImages = [];
  function registerImage(src, title, caption) {
    const idx = allGalleryImages.length;
    allGalleryImages.push({ src, title, caption });
    return idx;
  }

  function hydratePageData() {
    const scope = document.querySelector(".project-pricing-scope");
    if (scope) {
      scope.setAttribute("data-project-name", cfg.heroTitle);
      scope.setAttribute("data-script-price", String(cfg.scriptPrice || 2000));
      scope.setAttribute(
        "data-install-price",
        String(cfg.installPrice || 2000),
      );
    }

    document.title = `${cfg.heroTitle} | AHSAN IT`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && typeof val !== "undefined") el.textContent = val;
    };

    const setHref = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.href = val;
    };

    setText("cfgBadge", cfg.badgeText);
    setText("cfgSaleTag", cfg.saleTag);
    setText("cfgHeroTitle", cfg.heroTitle);
    setText("cfgHeroSubtitle", cfg.heroSubtitle);
    setText("cfgCredNote", cfg.credentialNote);
    setText("cfgDescHeading", cfg.descHeading);
    setText("cfgDescSubheading", cfg.descSubheading);
    setText("cfgFullDescription", cfg.fullDescription);
    setText("cfgGalleryBadge", cfg.galleryBadge);
    setText("cfgOldPrice", cfg.oldPrice);
    setText("cfgLastUpdate", cfg.lastUpdate);

    setHref("cfgHeroLive1Btn", cfg.liveUrl1);
    setHref("cfgHeroLive2Btn", cfg.liveUrl2);
    setHref("cfgHeroAdmin1Btn", cfg.adminUrl1);
    setHref("cfgHeroAdmin2Btn", cfg.adminUrl2);

    setHref("cfgSideLive1Btn", cfg.liveUrl1);
    setHref("cfgSideLive2Btn", cfg.liveUrl2);
    setHref("cfgSideAdmin1Btn", cfg.adminUrl1);
    setHref("cfgSideAdmin2Btn", cfg.adminUrl2);

    // Hero Image
    const heroImgEl = document.getElementById("cfgHeroImg");
    if (heroImgEl && cfg.heroImageNum) {
      const heroSrc = imgPath(cfg.heroImageNum);
      const heroIdx = registerImage(
        heroSrc,
        `${cfg.heroTitle} — Hero Preview`,
        cfg.heroSubtitle || "",
      );
      heroImgEl.src = heroSrc;
      heroImgEl.dataset.imgIndex = String(heroIdx);
    }

    // Main Snapshot
    const mainImgEl = document.getElementById("cfgMainSnapshotImg");
    const mainBoxEl = document.getElementById("cfgMainSnapshotBox");
    if (mainImgEl && cfg.mainSnapshot) {
      const mainSrc = imgPath(cfg.mainSnapshot.num);
      const mainIdx = registerImage(
        mainSrc,
        cfg.mainSnapshot.label,
        `${cfg.heroTitle} — ${cfg.mainSnapshot.alt || cfg.mainSnapshot.label}`,
      );
      mainImgEl.src = mainSrc;
      mainImgEl.alt = cfg.mainSnapshot.alt || cfg.mainSnapshot.label;
      if (mainBoxEl) mainBoxEl.dataset.imgIndex = String(mainIdx);
      setText("cfgMainSnapshotLabel", cfg.mainSnapshot.label);
    }

    // Credentials (User + Admin)
    const credGrid = document.getElementById("cfgCredentialsGrid");
    if (credGrid && Array.isArray(cfg.credentials)) {
      credGrid.innerHTML = cfg.credentials
        .map(
          (c) => `
          <div class="col-md-6">
            <div class="p-3 rounded-3 theme-box-soft h-100">
              <div class="fw-bold text-brand small mb-2">${c.role}</div>
              <div class="d-flex justify-content-between align-items-center small mb-2">
                <span><strong>${c.emailLabel}:</strong> <span class="text-secondary">${c.emailValue}</span></span>
                <button type="button" class="btn btn-sm btn-outline-brand py-0 px-2 copy-cred" data-copy="${c.emailValue}" title="Copy Email">
                  <i class="fas fa-copy"></i>
                </button>
              </div>
              <div class="d-flex justify-content-between align-items-center small">
                <span><strong>${c.passLabel}:</strong> <span class="text-secondary">${c.passValue}</span></span>
                <button type="button" class="btn btn-sm btn-outline-brand py-0 px-2 copy-cred" data-copy="${c.passValue}" title="Copy Password">
                  <i class="fas fa-copy"></i>
                </button>
              </div>
            </div>
          </div>
        `,
        )
        .join("");
    }

    // Features
    const featGrid = document.getElementById("cfgFeaturesGrid");
    if (featGrid && Array.isArray(cfg.features)) {
      featGrid.innerHTML = cfg.features
        .map(
          (f) => `
          <div class="col-sm-6">
            <div class="d-flex align-items-center gap-2 py-2 border-bottom theme-border">
              <i class="fa-solid fa-circle-check text-brand small"></i>
              <span class="fw-semibold small">${f}</span>
            </div>
          </div>
        `,
        )
        .join("");
    }

    // Sub Snapshots
    const subGrid = document.getElementById("cfgSubSnapshotsGrid");
    if (subGrid && Array.isArray(cfg.subSnapshots)) {
      subGrid.innerHTML = cfg.subSnapshots
        .map((s) => {
          const src = imgPath(s.num);
          const idx = registerImage(
            src,
            s.alt,
            `${cfg.heroTitle} — Screen ${s.num}`,
          );
          return `
            <div class="col-6">
              <div class="position-relative rounded-3 overflow-hidden border theme-border media-clickable open-full-image"
                   data-img-index="${idx}" style="aspect-ratio: 16/10;">
                <img src="${src}" alt="${s.alt}" class="w-100 h-100 tour-thumb">
                ${s.overlayText ? `<div class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 fw-bold small text-white">${s.overlayText}</div>` : ""}
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Extra Snapshots
    const extraGrid = document.getElementById("cfgExtraSnapshotsGrid");
    if (extraGrid && Array.isArray(cfg.extraSnapshots)) {
      extraGrid.innerHTML = cfg.extraSnapshots
        .map((num) => {
          const src = imgPath(num);
          const title = `${cfg.heroTitle} — Screen ${num}`;
          const idx = registerImage(
            src,
            title,
            `Preview #${num} of ${cfg.heroTitle}`,
          );
          return `
            <div class="col-4 col-sm-2">
              <div class="rounded-3 overflow-hidden border theme-border media-clickable open-full-image"
                   data-img-index="${idx}" style="aspect-ratio: 16/10;">
                <img src="${src}" alt="${title}" class="w-100 h-100 tour-thumb">
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Videos Gallery
    const vidGrid = document.getElementById("cfgVideosGrid");
    if (vidGrid && Array.isArray(cfg.videos)) {
      vidGrid.innerHTML = cfg.videos
        .map(
          (v, vIdx) => `
          <div class="col-md-6">
            <div class="p-3 rounded-3 theme-box-soft h-100 d-flex flex-column justify-content-between">
              <div>
                <div class="ratio ratio-16x9 rounded-3 overflow-hidden mb-3 border theme-border media-clickable open-full-video"
                     data-video-index="${vIdx}">
                  <iframe src="${v.embedUrl}" title="${v.title}" allowfullscreen loading="lazy" style="border: 0; pointer-events: none;"></iframe>
                </div>
                <h6 class="fw-bold mb-1">${v.title}</h6>
                <p class="small text-secondary mb-3">${v.note}</p>
              </div>
              <div class="d-flex flex-wrap gap-2">
                <button type="button" class="btn btn-brand btn-sm rounded-pill px-3 fw-bold open-full-video" data-video-index="${vIdx}">
                  <i class="fas fa-expand me-1"></i> Full Screen Video
                </button>
                <a href="${v.watchUrl}" target="_blank" rel="noopener" class="btn btn-outline-brand btn-sm rounded-pill px-3">
                  <i class="fab fa-youtube me-1"></i> YouTube
                </a>
              </div>
            </div>
          </div>
        `,
        )
        .join("");
    }

    // Deliverables
    const delivList = document.getElementById("cfgDeliverablesList");
    if (delivList && Array.isArray(cfg.deliverables)) {
      delivList.innerHTML = cfg.deliverables
        .map(
          (d) =>
            `<li><i class="fa fa-check-circle text-brand me-2"></i>${d}</li>`,
        )
        .join("");
    }

    // Technical Stack
    const techGrid = document.getElementById("cfgTechStackGrid");
    if (techGrid && Array.isArray(cfg.techStack)) {
      techGrid.innerHTML = cfg.techStack
        .map(
          (t) =>
            `<span class="badge rounded-pill px-3 py-2 tech-pill-badge">${t}</span>`,
        )
        .join("");
    }

    // Inside js/ecom.js -> inside hydratePageData() at the end of the function:
    function injectMessengerButton() {
      const waBtn = document.getElementById("cfgBuyWhatsAppBtn");
      if (!waBtn || !waBtn.parentNode) return;
      if (document.getElementById("cfgBuyMessengerBtn")) return;

      const messengerUrl = cfg.messengerUrl || "https://m.me/ahsanitltd";
      const msgBtn = document.createElement("a");
      msgBtn.id = "cfgBuyMessengerBtn";
      msgBtn.href = messengerUrl;
      msgBtn.target = "_blank";
      msgBtn.rel = "noopener";
      msgBtn.className = "btn btn-outline-brand rounded-pill py-2 fw-bold";
      msgBtn.innerHTML = `<i class="fab fa-facebook-messenger me-2"></i> Chat on Messenger`;

      waBtn.insertAdjacentElement("afterend", msgBtn);
    }

    injectMessengerButton();
  }

  function initFullscreenMediaModal() {
    const modalEl = document.getElementById("fullMediaModal");
    if (!modalEl || typeof bootstrap === "undefined" || !bootstrap.Modal)
      return;

    const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const stageEl = document.getElementById("fullMediaStage");
    const badgeEl = document.getElementById("fullMediaBadge");
    const titleEl = document.getElementById("fullMediaTitle");
    const captionEl = document.getElementById("fullMediaCaption");
    const extLinkEl = document.getElementById("fullMediaExternalLink");
    const prevBtn = document.getElementById("prevFullImageBtn");
    const nextBtn = document.getElementById("nextFullImageBtn");

    let currentImageIndex = 0;

    function showFullImageAt(index) {
      if (!allGalleryImages.length) return;
      currentImageIndex =
        (index + allGalleryImages.length) % allGalleryImages.length;
      const item = allGalleryImages[currentImageIndex];

      if (badgeEl)
        badgeEl.textContent = `IMAGE ${currentImageIndex + 1} / ${allGalleryImages.length}`;
      if (titleEl) titleEl.textContent = item.title;
      if (captionEl) captionEl.textContent = item.caption;
      if (stageEl)
        stageEl.innerHTML = `<img src="${item.src}" alt="${item.title}">`;

      if (extLinkEl) {
        extLinkEl.href = item.src;
        extLinkEl.classList.remove("d-none");
      }
      if (prevBtn) prevBtn.style.visibility = "visible";
      if (nextBtn) nextBtn.style.visibility = "visible";
      bsModal.show();
    }

    function showFullVideoAt(vIndex) {
      const vid = Array.isArray(cfg.videos) ? cfg.videos[vIndex] : null;
      if (!vid) return;

      if (badgeEl) badgeEl.textContent = "FULLSCREEN VIDEO";
      if (titleEl) titleEl.textContent = vid.title;
      if (captionEl) captionEl.textContent = vid.note;
      if (stageEl) {
        stageEl.innerHTML = `<iframe src="${vid.embedUrl}" title="${vid.title}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
      }

      if (extLinkEl) {
        extLinkEl.href = vid.watchUrl;
        extLinkEl.classList.remove("d-none");
      }
      if (prevBtn) prevBtn.style.visibility = "hidden";
      if (nextBtn) nextBtn.style.visibility = "hidden";
      bsModal.show();
    }

    document.addEventListener("click", function (e) {
      const imgTrigger = e.target.closest(".open-full-image");
      if (imgTrigger) {
        e.preventDefault();
        const idx = parseInt(imgTrigger.dataset.imgIndex || "0", 10);
        showFullImageAt(idx);
        return;
      }

      const vidTrigger = e.target.closest(".open-full-video");
      if (vidTrigger) {
        e.preventDefault();
        const vIdx = parseInt(vidTrigger.dataset.videoIndex || "0", 10);
        showFullVideoAt(vIdx);
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showFullImageAt(currentImageIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showFullImageAt(currentImageIndex + 1);
      });
    }

    modalEl.addEventListener("hidden.bs.modal", function () {
      if (stageEl) stageEl.innerHTML = "";
      if (prevBtn) prevBtn.style.visibility = "hidden";
      if (nextBtn) nextBtn.style.visibility = "hidden";
    });
  }

  hydratePageData();
  window.addEventListener("DOMContentLoaded", initFullscreenMediaModal);
})();

// Hiding language toggle buttons (if any) to prevent users from switching languages on the e-commerce page.

(() => {
  const hideLang = () =>
    document
      .querySelectorAll(
        "#langToggle, .lang-toggle-btn, [data-toggle='lang'], [data-action='toggle-lang']",
      )
      .forEach((el) => {
        el.style.setProperty("display", "none", "important");
      });

  hideLang();
  new MutationObserver(hideLang).observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
