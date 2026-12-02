/**
 * Wedding Invitation App — Ankur & Riya (Bilingual: English & Hindi)
 * Zero-dependency mobile-first interactions & gentle scroll animations
 */
(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG || {};
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

  const UI_STRINGS = {
    en: {
      docTitle: "Ankur & Riya — Wedding Invitation | 11th Dec 2026",
      scrollEyebrow: "Wedding Invitation",
      scrollConj: "&",
      dateLabel: "Auspicious Date",
      tapDateHint: "Tap to add this date to your calendar",
      venueLabel: "Venue",
      addToGcal: "Add to Google Calendar",
      reroll: "Roll scroll closed",
      promptRolled: "Tap the monogram seal to unroll the scroll",
      promptUnrolled: "With joyful hearts, we await your presence",
      celHeading: "The Celebrations",
      celSubtitle: "Swipe sideways · Tap any card for full screen",
      tapFullCard: "Tap for full card",
      tapFullCardAria: "Tap to open full screen.",
      modalDate: "Date",
      modalTime: "Time",
      modalVenue: "Venue",
      modalPrev: "← Previous",
      modalDirections: "Directions ↗",
      modalNext: "Next →",
      preHeading: "Sweet Memories",
      preSubtitle: "Swipe across moments · Tap a frame to view full screen",
      photoTapAria: "Tap to view full screen",
      photoPrev: "← Prev",
      photoNext: "Next →",
      namePlaceholder: "Your name",
      msgPlaceholder: "Write a message for the couple",
      sendWishes: "Send wishes",
      errName: "Please enter your name.",
      errMsg: "Please write a message for Ankur & Riya.",
      waPrefix: "Wedding Wishes for Ankur & Riya:",
      waFeedback: (name) => `Opening WhatsApp to send your wishes, ${name}!`,
      venueEyebrow: "THE VENUE",
      openMaps: "Open in Google Maps",
      copyAddress: "Copy venue address",
      copiedAddress: "Address copied ✓"
    },
    hi: {
      docTitle: "अंकुर एवं रिया — शुभ विवाह निमंत्रण | 11 दिसम्बर 2026",
      scrollEyebrow: "शुभ विवाह निमंत्रण",
      scrollConj: "एवं",
      dateLabel: "शुभ विवाह तिथि",
      tapDateHint: "कैलेंडर में यह तिथि जोड़ने हेतु टैप करें",
      venueLabel: "विवाह स्थल",
      addToGcal: "गूगल कैलेंडर में जोड़ें",
      reroll: "निमंत्रण पत्र बंद करें",
      promptRolled: "निमंत्रण पत्र खोलने हेतु मोहर पर स्पर्श करें",
      promptUnrolled: "स्नेहिल हृदय से हम आपकी उपस्थिति की प्रतीक्षा में हैं",
      celHeading: "मांगलिक कार्यक्रम",
      celSubtitle: "बाएँ-दाएँ स्वाइप करें · पूर्ण विवरण हेतु कार्ड पर टैप करें",
      tapFullCard: "पूरा कार्ड देखें",
      tapFullCardAria: "पूरा कार्ड देखने हेतु टैप करें।",
      modalDate: "दिनांक",
      modalTime: "समय",
      modalVenue: "स्थान",
      modalPrev: "← पिछला",
      modalDirections: "दिशा-निर्देश ↗",
      modalNext: "अगला →",
      preHeading: "मधुर यादें",
      preSubtitle: "मधुर पलों को स्वाइप करें · बड़ा देखने हेतु टैप करें",
      photoTapAria: "बड़ा देखने हेतु टैप करें",
      photoPrev: "← पिछला",
      photoNext: "अगला →",
      namePlaceholder: "आपका नाम",
      msgPlaceholder: "वर-वधू के लिए अपना शुभकामना संदेश लिखें",
      sendWishes: "शुभकामनाएँ भेजें",
      errName: "कृपया अपना नाम लिखें।",
      errMsg: "कृपया अंकुर और रिया के लिए संदेश लिखें।",
      waPrefix: "अंकुर एवं रिया के लिए वैवाहिक शुभकामनाएँ:",
      waFeedback: (name) => `${name}, आपकी शुभकामनाएँ भेजने हेतु व्हाट्सऐप खुल रहा है!`,
      venueEyebrow: "विवाह स्थल",
      openMaps: "गूगल मैप्स में खोलें",
      copyAddress: "पता कॉपी करें",
      copiedAddress: "पता कॉपी हो गया ✓"
    }
  };

  let currentLang = "en";
  try {
    if (localStorage.getItem("ankur_riya_lang") === "hi") {
      currentLang = "hi";
    }
  } catch (_) {
    currentLang = "en";
  }

  function t(obj, key) {
    if (!obj) return "";
    if (currentLang === "hi" && obj[`${key}Hi`] !== undefined && obj[`${key}Hi`] !== "") {
      return obj[`${key}Hi`];
    }
    return obj[key] ?? "";
  }

  function ui() {
    return UI_STRINGS[currentLang] || UI_STRINGS.en;
  }

  // Active gallery items (starts from config; updated if user previews local files)
  let galleryItems = Array.isArray(cfg.preWeddingPhotos)
    ? cfg.preWeddingPhotos.map((item, idx) => ({
        src: item.src,
        caption: item.caption || `Moment ${ROMAN[idx] || idx + 1}`,
        captionHi: item.captionHi || `पल ${ROMAN[idx] || idx + 1}`,
        subtitle: item.subtitle || "Ankur & Riya",
        subtitleHi: item.subtitleHi || "अंकुर और रिया",
        loadedUrl: null
      }))
    : [];

  let activeEventIndex = 0;
  let activePhotoIndex = 0;
  let shlokaInitialized = false;
  let venueImageProbed = false;

  function buildIntertwinedMonogramSVG(first, second, variantClass) {
    const f = escapeHtml(first || "A");
    const s = escapeHtml(second || "R");
    return `
      <svg class="intertwined-monogram ${variantClass || ""}" viewBox="0 0 92 73" aria-label="${f} ${s}">
        <text x="6" y="54" font-family="'Times New Roman', Times, Georgia, serif" font-size="64" font-weight="400" fill="#2e3c1f">${f}</text>
        <text x="41" y="63" font-family="'Times New Roman', Times, Georgia, serif" font-size="64" font-weight="400" fill="#2e3c1f">${s}</text>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     0. TOP-RIGHT LANGUAGE SWITCHER INSIDE EVERY CARD (ENGLISH / हिन्दी)
     -------------------------------------------------------------------------- */
  function buildLangSwitcherMarkup() {
    const isHi = currentLang === "hi";
    return `
      <button type="button" class="lang-switcher__btn ${!isHi ? "is-active" : ""}" data-lang="en" aria-pressed="${!isHi}">
        <span class="lang-switcher__label">English</span>
      </button>
      <button type="button" class="lang-switcher__btn ${isHi ? "is-active" : ""}" data-lang="hi" aria-pressed="${isHi}">
        <span class="lang-switcher__label">हिन्दी</span>
      </button>
    `;
  }

  function setupLanguageSwitcher() {
    // Ensure every .invitation-card and .fullscreen-card has a switcher inside its top-right corner
    const cardContainers = document.querySelectorAll(
      ".invitation-card, .fullscreen-card"
    );
    cardContainers.forEach((card) => {
      if (!card.querySelector(".lang-switcher")) {
        const div = document.createElement("div");
        div.className = "lang-switcher";
        div.setAttribute("role", "group");
        div.setAttribute("aria-label", "Language Selection / भाषा चुनें");
        div.innerHTML = buildLangSwitcherMarkup();
        card.insertBefore(div, card.firstChild);
      }
      if (!card.querySelector(".card-watermark")) {
        const wm = document.createElement("div");
        wm.className = "card-watermark";
        wm.setAttribute("aria-label", "made by @Jagrat 7869400469");
        wm.innerHTML = `<span>made by @Jagrat</span><span>7869400469</span>`;
        card.appendChild(wm);
      }
    });

    document.querySelectorAll(".lang-switcher [data-lang]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const nextLang = btn.getAttribute("data-lang") === "hi" ? "hi" : "en";
        if (nextLang === currentLang) return;
        applyLanguage(nextLang);
      });
    });
  }

  function syncLanguageSwitcherUI() {
    document.documentElement.lang = currentLang;
    document.title = ui().docTitle;

    document.querySelectorAll(".lang-switcher [data-lang]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    try {
      localStorage.setItem("ankur_riya_lang", currentLang);
    } catch (_) {
      // Ignore storage restrictions
    }

    syncLanguageSwitcherUI();
    hydrateContent();
    renderCelebrationsCards();
    renderGallery();
    renderWishesList();

    // Refresh open modals immediately if currently open
    const celModal = document.getElementById("celebration-modal");
    if (celModal && !celModal.hidden) {
      openCelebrationModal(activeEventIndex);
    }
    const phoModal = document.getElementById("photo-modal");
    if (phoModal && !phoModal.hidden) {
      openPhotoModal(activePhotoIndex);
    }
  }

  /* --------------------------------------------------------------------------
     1. POPULATE STATIC & CONFIGURABLE TEXT (ENGLISH & HINDI)
     -------------------------------------------------------------------------- */
  function hydrateContent() {
    const L = ui();

    // Section 1: Ganesh Card & Word-by-Word Shloka
    if (cfg.ganeshCard) {
      setText("ganesh-mantra", cfg.ganeshCard.mantra);
      setText("shloka-translation", t(cfg.ganeshCard, "translation"));
      if (!shlokaInitialized) {
        renderShlokaWords(cfg.ganeshCard.shlokaLines || []);
        shlokaInitialized = true;
      }
    } else if (!shlokaInitialized) {
      assignExistingShlokaDelays();
      shlokaInitialized = true;
    }

    // Section 2: Rolled Scroll
    if (cfg.monogram) {
      const f = cfg.monogram.firstInitial || "A";
      const s = cfg.monogram.secondInitial || "R";
      const monoEl = document.getElementById("scroll-monogram");
      if (monoEl && !monoEl.dataset.hydrated) {
        monoEl.innerHTML = buildIntertwinedMonogramSVG(
          f,
          s,
          "intertwined-monogram--seal"
        );
        monoEl.dataset.hydrated = "true";
      }
      const unrolledEl = document.getElementById("unrolled-monogram");
      if (unrolledEl && !unrolledEl.dataset.hydrated) {
        unrolledEl.innerHTML = buildIntertwinedMonogramSVG(
          f,
          s,
          "intertwined-monogram--crest"
        );
        unrolledEl.dataset.hydrated = "true";
      }
      setText("colophon-monogram", cfg.monogram.display || "AR");
    }

    setText("scroll-eyebrow-text", L.scrollEyebrow);
    setText("scroll-conjunction", L.scrollConj);
    setText("scroll-date-label", L.dateLabel);
    setText("scroll-date-hint", L.tapDateHint);
    setText("scroll-gcal-text", L.addToGcal);
    setText("scroll-venue-label", L.venueLabel);
    setText("scroll-reroll-btn", L.reroll);

    const scrollEl = document.getElementById("royal-scroll");
    const isUnrolled = scrollEl && scrollEl.getAttribute("data-unrolled") === "true";
    setText("scroll-prompt", isUnrolled ? L.promptUnrolled : L.promptRolled);

    if (cfg.couple) {
      setText("scroll-groom", t(cfg.couple, "groom"));
      setText("scroll-bride", t(cfg.couple, "bride"));
      setText("families-groom", t(cfg.couple, "groom"));
      setText("families-bride", t(cfg.couple, "bride"));
    }

    if (cfg.wedding) {
      setText("scroll-date", t(cfg.wedding, "dateDisplay"));
      setText("scroll-venue", t(cfg.wedding, "venueFull"));
      setText("families-short-date", cfg.wedding.shortDate);
      setText("families-city", t(cfg.wedding, "venueCity"));

      setText("venue-eyebrow-text", L.venueEyebrow);
      setText("venue-name", t(cfg.wedding, "venueName"));
      setText("venue-address", t(cfg.wedding, "venueAddressLine1"));
      setText("venue-city", t(cfg.wedding, "venueCity"));
      setText("venue-note", t(cfg.wedding, "venueNote"));
      setText("venue-maps-text", L.openMaps);
      setText("copy-address-btn", L.copyAddress);

      const mapsBtn = document.getElementById("venue-maps-btn");
      const modalMapsBtn = document.getElementById("modal-maps-link");
      if (mapsBtn && cfg.wedding.googleMapsUrl) {
        mapsBtn.href = cfg.wedding.googleMapsUrl;
      }
      if (modalMapsBtn && cfg.wedding.googleMapsUrl) {
        modalMapsBtn.href = cfg.wedding.googleMapsUrl;
      }

      // Optional custom venue image if uploaded later
      if (!venueImageProbed && cfg.wedding.venueImage) {
        venueImageProbed = true;
        tryLoadImage(cfg.wedding.venueImage, (validSrc) => {
          const img = document.getElementById("venue-custom-img");
          const wrap = document.getElementById("venue-visual");
          if (img) {
            img.src = validSrc;
            img.hidden = false;
          }
          if (wrap) {
            wrap.hidden = false;
          }
        });
      }
    }

    // Section 3: With the Blessings of
    if (cfg.blessings) {
      setText("blessings-heading", t(cfg.blessings, "heading"));
      setText("blessings-closing", t(cfg.blessings, "closingNote"));
      const listEl = document.getElementById("blessings-list");
      const eldersArr =
        currentLang === "hi" && Array.isArray(cfg.blessings.eldersHi) && cfg.blessings.eldersHi.length
          ? cfg.blessings.eldersHi
          : cfg.blessings.elders || [];
      if (listEl && eldersArr.length) {
        listEl.innerHTML = eldersArr
          .map((name, i) => {
            const sep =
              i < eldersArr.length - 1
                ? `<span class="elder-ornament" aria-hidden="true">✦</span>`
                : "";
            return `<p class="elder-name">${escapeHtml(name)}</p>${sep}`;
          })
          .join("");
      }
    }

    // Section 4: The Families
    if (cfg.families) {
      setText("families-eyebrow", t(cfg.families, "eyebrow"));
      setText("families-groom-parents", t(cfg.families, "groomParents"));
      setText("families-together-text", t(cfg.families, "togetherWith") || (currentLang === "hi" ? "एवं" : "together with"));
      setText("families-bride-parents", t(cfg.families, "brideParents"));
      setText("families-invite-line", t(cfg.families, "invitationLine"));
      setText("families-conjunction", t(cfg.families, "conjunction") || (currentLang === "hi" ? "संग" : "&"));
      setText("families-subnote", t(cfg.families, "subNote"));
    }
    setText("families-gcal-text", L.addToGcal);

    // Section 5 & Modal static UI labels
    setText("celebrations-heading", L.celHeading);
    setText("celebrations-subtitle", L.celSubtitle);
    setText("modal-date-label", L.modalDate);
    setText("modal-time-label", L.modalTime);
    setText("modal-venue-label", L.modalVenue);
    setText("modal-prev-text", L.modalPrev);
    setText("modal-maps-text", L.modalDirections);
    setText("modal-next-text", L.modalNext);

    // Section 6 & Photo Modal static UI labels
    setText("prewedding-heading", L.preHeading);
    setText("prewedding-subtitle", L.preSubtitle);
    setText("photo-prev-text", L.photoPrev);
    setText("photo-next-text", L.photoNext);

    // Section 7: Send Your Wishes
    if (cfg.wishes) {
      setText("wishes-eyebrow", t(cfg.wishes, "eyebrow"));
      setText("wishes-heading", t(cfg.wishes, "heading"));
    }
    const nameInput = document.getElementById("wish-sender-name");
    const msgInput = document.getElementById("wish-message");
    if (nameInput) nameInput.placeholder = L.namePlaceholder;
    if (msgInput) msgInput.placeholder = L.msgPlaceholder;
    setText("wish-send-text", L.sendWishes);
  }

  function renderShlokaWords(lines) {
    const container = document.getElementById("shloka-container");
    if (!container || !lines.length) return;

    let wordCounter = 0;
    container.innerHTML = lines
      .map((line) => {
        const words = line.trim().split(/\s+/);
        const spans = words
          .map((word) => {
            const delay = 180 + wordCounter * 95;
            wordCounter += 1;
            return `<span class="shloka-word" style="--word-delay: ${delay}ms">${escapeHtml(word)}</span>`;
          })
          .join(" ");
        return `<p class="shloka-line">${spans}</p>`;
      })
      .join("");
  }

  function assignExistingShlokaDelays() {
    const words = document.querySelectorAll("#shloka-container .shloka-word");
    words.forEach((wordEl, idx) => {
      wordEl.style.setProperty("--word-delay", `${420 + idx * 165}ms`);
    });
  }

  /* --------------------------------------------------------------------------
     2. ROLLED PAPER SCROLL INTERACTION + 7-SECOND ROSE & LOTUS PETAL SHOWER
     -------------------------------------------------------------------------- */
  let petalAnimId = null;

  function startPetalShower(durationMs = 7000) {
    const canvas = document.getElementById("petals-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (petalAnimId) {
      cancelAnimationFrame(petalAnimId);
      petalAnimId = null;
    }

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function syncSize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    syncSize();

    const PETAL_STYLES = [
      // Velvet Crimson Rose Petal
      { kind: "rose", c1: "#b52139", c2: "#e04f67", vein: "rgba(255, 220, 226, 0.35)" },
      // Blush Garden Rose Petal
      { kind: "rose", c1: "#e3728b", c2: "#fad0d9", vein: "rgba(255, 248, 250, 0.45)" },
      // Sacred Pink & Gold Lotus Petal
      { kind: "lotus", c1: "#d94f7e", c2: "#fde2eb", tip: "#e5bc5c" }
    ];

    const petals = [];

    function makePetal(initialBurst) {
      const style = PETAL_STYLES[Math.floor(Math.random() * PETAL_STYLES.length)];
      const size = style.kind === "lotus"
        ? 11 + Math.random() * 8
        : 10 + Math.random() * 8;
      return {
        style,
        size,
        x: Math.random() * vw,
        // Initial burst starts right at the top of the screen (0..28px) for instant visual effect
        y: initialBurst ? -14 + Math.random() * 42 : -22 - Math.random() * 24,
        vy: 88 + Math.random() * 58, // px / sec — drifts gracefully across phone screen
        swayAmp: 18 + Math.random() * 26,
        swaySpeed: 1.2 + Math.random() * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 1.7,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 1.4 + Math.random() * 1.8,
        alpha: 0.86 + Math.random() * 0.14
      };
    }

    // Immediate burst at t = 0ms across the top of the screen
    for (let i = 0; i < 18; i++) {
      petals.push(makePetal(true));
    }

    const startTime = performance.now();
    let lastTime = startTime;
    let spawnAccumulator = 0;
    const spawnStopMs = 4300; // Stop spawning at 4.3s so petals drift cleanly for ~7s total

    function drawPetal(p, globalFade) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const flipScale = 0.42 + 0.58 * Math.abs(Math.cos(p.tilt));
      ctx.scale(flipScale, 1);
      ctx.globalAlpha = p.alpha * globalFade;

      const s = p.size;
      const grad = ctx.createLinearGradient(0, -s, 0, s);
      grad.addColorStop(0, p.style.c1);
      grad.addColorStop(1, p.style.c2);
      ctx.fillStyle = grad;

      ctx.beginPath();
      if (p.style.kind === "lotus") {
        // Pointed sacred lotus petal silhouette
        ctx.moveTo(0, -s * 1.18);
        ctx.bezierCurveTo(s * 0.78, -s * 0.45, s * 0.72, s * 0.65, 0, s * 1.05);
        ctx.bezierCurveTo(-s * 0.72, s * 0.65, -s * 0.78, -s * 0.45, 0, -s * 1.18);
        ctx.closePath();
        ctx.fill();

        // Warm golden lotus tip accent
        ctx.fillStyle = p.style.tip;
        ctx.globalAlpha = p.alpha * globalFade * 0.55;
        ctx.beginPath();
        ctx.arc(0, -s * 0.85, s * 0.22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Cupped velvet rose petal silhouette with subtle top cleft
        ctx.moveTo(0, -s * 0.72);
        ctx.bezierCurveTo(s * 0.55, -s * 1.05, s * 1.08, -s * 0.25, s * 0.68, s * 0.62);
        ctx.bezierCurveTo(s * 0.32, s * 1.04, -s * 0.32, s * 1.04, -s * 0.68, s * 0.62);
        ctx.bezierCurveTo(-s * 1.08, -s * 0.25, -s * 0.55, -s * 1.05, 0, -s * 0.72);
        ctx.closePath();
        ctx.fill();

        // Delicate petal sheen line
        ctx.strokeStyle = p.style.vein;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.45);
        ctx.quadraticCurveTo(s * 0.12, s * 0.15, 0, s * 0.68);
        ctx.stroke();
      }

      ctx.restore();
    }

    function tick(now) {
      const elapsed = now - startTime;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, vw, vh);

      if (elapsed < spawnStopMs) {
        spawnAccumulator += dt * 11; // ~11 new petals per second
        while (spawnAccumulator >= 1) {
          petals.push(makePetal(false));
          spawnAccumulator -= 1;
        }
      }

      // Smooth fade-out during the final ~1.2s of the 7s shower
      const fadeStart = durationMs - 1200;
      const globalFade = elapsed <= fadeStart
        ? 1
        : Math.max(0, 1 - (elapsed - fadeStart) / 1200);

      let visibleCount = 0;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.swayPhase += p.swaySpeed * dt;
        p.x += Math.sin(p.swayPhase) * p.swayAmp * dt;
        p.rot += p.rotSpeed * dt;
        p.tilt += p.tiltSpeed * dt;

        if (p.y < vh + 36 && globalFade > 0.01) {
          drawPetal(p, globalFade);
          visibleCount += 1;
        }
      }

      if (elapsed < durationMs && (visibleCount > 0 || elapsed < spawnStopMs)) {
        petalAnimId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        petalAnimId = null;
      }
    }

    // Render first frame synchronously so petals appear at 0ms when tapped
    tick(startTime);
  }

  function buildGoogleCalendarUrl() {
    const cal = (cfg.wedding && cfg.wedding.calendar) || {};
    const title = cal.title || "Wedding of Ankur & Riya";
    const start = cal.startLocal || "20261211T190000";
    const end = cal.endLocal || "20261211T233000";
    const ctz = cal.timeZone || "Asia/Kolkata";
    const location =
      cal.location ||
      (cfg.wedding && cfg.wedding.venueFull) ||
      "Lal Haveli, Near I.T.O. Office, Patan Road, Jabalpur (M.P.)";
    const details =
      cal.details ||
      "Wedding Celebrations of Ankur & Riya — 11th Dec 2026, 7:00 PM Onwards at Lal Haveli, Jabalpur (M.P.)";

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${start}/${end}`,
      ctz,
      location,
      details
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function setupCalendarButtons() {
    const gcalUrl = buildGoogleCalendarUrl();

    const pairs = [
      {
        btnId: "scroll-date-btn",
        hintId: "scroll-date-hint",
        wrapId: "scroll-gcal-wrap",
        linkId: "scroll-gcal-link"
      },
      {
        btnId: "families-date-btn",
        hintId: "",
        wrapId: "families-gcal-wrap",
        linkId: "families-gcal-link"
      }
    ];

    pairs.forEach(({ btnId, hintId, wrapId, linkId }) => {
      const btn = document.getElementById(btnId);
      const hintBtn = hintId ? document.getElementById(hintId) : null;
      const wrap = document.getElementById(wrapId);
      const link = document.getElementById(linkId);
      if (link) link.href = gcalUrl;
      if (!btn || !wrap) return;

      const toggleCalendarReveal = () => {
        const isOpen = wrap.getAttribute("data-open") === "true";
        const nextOpen = !isOpen;
        wrap.setAttribute("data-open", nextOpen ? "true" : "false");
        btn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
      };

      btn.addEventListener("click", toggleCalendarReveal);
      if (hintBtn) {
        hintBtn.addEventListener("click", toggleCalendarReveal);
      }
    });
  }

  function setupScrollUnroll() {
    const scrollEl = document.getElementById("royal-scroll");
    const triggerBtn = document.getElementById("scroll-trigger");
    const rerollBtn = document.getElementById("scroll-reroll-btn");
    const promptEl = document.getElementById("scroll-prompt");
    if (!scrollEl || !triggerBtn) return;

    function setUnrolled(unrolled) {
      scrollEl.setAttribute("data-unrolled", unrolled ? "true" : "false");
      triggerBtn.setAttribute("aria-expanded", unrolled ? "true" : "false");
      if (promptEl) {
        promptEl.textContent = unrolled
          ? ui().promptUnrolled
          : ui().promptRolled;
      }
      if (!unrolled) {
        const gcalWrap = document.getElementById("scroll-gcal-wrap");
        const dateBtn = document.getElementById("scroll-date-btn");
        if (gcalWrap) gcalWrap.setAttribute("data-open", "false");
        if (dateBtn) dateBtn.setAttribute("aria-expanded", "false");
      }
    }

    triggerBtn.addEventListener("click", () => {
      startPetalShower(7000);
      setUnrolled(true);
    });
    if (rerollBtn) {
      rerollBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setUnrolled(false);
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. CELEBRATIONS SWIPE CAROUSEL + FULL-SCREEN MODAL
     -------------------------------------------------------------------------- */
  function renderCelebrationsCards() {
    const events = cfg.celebrations || [];
    const track = document.getElementById("celebrations-track");
    const dotsWrap = document.getElementById("celebrations-dots");
    if (!track || !events.length) return;

    const prevScrollLeft = track.scrollLeft;
    const L = ui();

    track.innerHTML = events
      .map((ev, idx) => {
        const title = t(ev, "title");
        const date = t(ev, "date");
        const time = t(ev, "time");
        const venue = t(ev, "venue");
        return `
        <article
          class="event-mini-card"
          tabindex="0"
          role="button"
          aria-label="${escapeHtml(title)} — ${escapeHtml(date)}, ${escapeHtml(time)} · ${escapeHtml(venue)}. ${escapeHtml(L.tapFullCardAria)}"
          data-event-idx="${idx}"
        >
          <div class="event-mini-card__art" id="event-card-art-${idx}">
            ${
              ev.loadedImage
                ? `<img class="event-photo-art" src="${escapeHtml(ev.loadedImage)}" alt="${escapeHtml(title)}" />`
                : ev.artImage
                  ? `<img class="event-watercolor-art" src="${escapeHtml(ev.artImage)}" alt="${escapeHtml(title)}" />`
                  : `<svg aria-hidden="true"><use href="#${escapeHtml(ev.svgSymbol || "illus-chauki")}" /></svg>`
            }
          </div>
          <h3 class="event-mini-card__title">${escapeHtml(title)}</h3>
          <div class="event-mini-card__meta">
            <p class="event-mini-card__date">${escapeHtml(date)}</p>
            <p class="event-mini-card__time">${escapeHtml(time)}</p>
            <p class="event-mini-card__venue">${escapeHtml(venue)}</p>
          </div>
          <span class="event-mini-card__cta"><span>${escapeHtml(L.tapFullCard)}</span></span>
        </article>
      `;
      })
      .join("");

    // Check if user later uploaded custom event photos in images/events/
    events.forEach((ev, idx) => {
      if (!ev.loadedImage && ev.image) {
        tryLoadImage(ev.image, (validSrc) => {
          ev.loadedImage = validSrc;
          const artHolder = document.getElementById(`event-card-art-${idx}`);
          if (artHolder) {
            artHolder.innerHTML = `<img class="event-photo-art" src="${escapeHtml(validSrc)}" alt="${escapeHtml(t(ev, "title"))}" />`;
          }
        });
      }
    });

    // Attach tap / keyboard handlers to open full screen
    track.querySelectorAll(".event-mini-card").forEach((card) => {
      const idx = Number(card.getAttribute("data-event-idx")) || 0;
      card.addEventListener("click", () => openCelebrationModal(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCelebrationModal(idx);
        }
      });
    });

    bindCarouselDots(track, dotsWrap, ".event-mini-card");
    if (prevScrollLeft > 0) {
      track.scrollLeft = prevScrollLeft;
    }
  }

  function setupCelebrations() {
    const events = cfg.celebrations || [];
    if (!events.length) return;
    renderCelebrationsCards();
    setupCelebrationModalControls(events);
  }

  function openCelebrationModal(index) {
    const events = cfg.celebrations || [];
    if (!events.length) return;

    activeEventIndex = (index + events.length) % events.length;
    const ev = events[activeEventIndex];
    const modal = document.getElementById("celebration-modal");
    if (!modal) return;

    const title = t(ev, "title");
    const subtitle = t(ev, "subtitle");
    const desc = t(ev, "description");
    const date = t(ev, "date");
    const dayLabel = t(ev, "dayLabel");
    const time = t(ev, "time");
    const venueDetail = t(ev, "venueDetail") || t(ev, "venue");

    setText("modal-event-title", title);
    setText("modal-event-subtitle", subtitle);
    setText("modal-event-desc", desc);
    setText("modal-event-date", dayLabel ? `${date}, ${dayLabel}` : date);
    setText("modal-event-time", time);
    setText("modal-event-venue", venueDetail);

    const artStage = document.getElementById("modal-event-art");
    if (artStage) {
      if (ev.loadedImage) {
        artStage.innerHTML = `<img class="event-photo-art" src="${escapeHtml(ev.loadedImage)}" alt="${escapeHtml(title)}" />`;
      } else if (ev.artImage) {
        artStage.innerHTML = `<img class="event-watercolor-art" src="${escapeHtml(ev.artImage)}" alt="${escapeHtml(title)}" />`;
      } else {
        artStage.innerHTML = `<svg aria-hidden="true"><use href="#${escapeHtml(ev.svgSymbol || "illus-chauki")}" /></svg>`;
      }
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeCelebrationModal() {
    const modal = document.getElementById("celebration-modal");
    if (modal) modal.hidden = true;
    syncBodyModalLock();
  }

  function setupCelebrationModalControls(events) {
    const closeBtn = document.getElementById("modal-close-btn");
    const prevBtn = document.getElementById("modal-prev-btn");
    const nextBtn = document.getElementById("modal-next-btn");
    const backdrop = document.querySelector("[data-close-modal]");

    if (closeBtn) closeBtn.addEventListener("click", closeCelebrationModal);
    if (backdrop) backdrop.addEventListener("click", closeCelebrationModal);
    if (prevBtn) {
      prevBtn.addEventListener("click", () =>
        openCelebrationModal(activeEventIndex - 1)
      );
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () =>
        openCelebrationModal(activeEventIndex + 1)
      );
    }

    // Swipe left/right inside full-screen modal
    const modalCard = document.querySelector("#celebration-modal .fullscreen-card");
    if (modalCard && events.length > 1) {
      attachHorizontalSwipe(
        modalCard,
        () => openCelebrationModal(activeEventIndex + 1),
        () => openCelebrationModal(activeEventIndex - 1)
      );
    }
  }

  /* --------------------------------------------------------------------------
     4. PRE-WEDDING SHOOT GALLERY + PLACEHOLDERS + LIGHTBOX
     -------------------------------------------------------------------------- */
  function renderGallery() {
    const track = document.getElementById("prewedding-track");
    const dotsWrap = document.getElementById("prewedding-dots");
    if (!track) return;

    const prevScrollLeft = track.scrollLeft;
    const firstInit = (cfg.monogram && cfg.monogram.firstInitial) || "A";
    const secondInit = (cfg.monogram && cfg.monogram.secondInitial) || "R";
    const L = ui();

    track.innerHTML = galleryItems
      .map((item, idx) => {
        const imgSrc = item.loadedUrl || item.src;
        return `
        <figure
          class="photo-frame-card"
          tabindex="0"
          role="button"
          aria-label="Ankur & Riya — Photo ${idx + 1}. ${escapeHtml(L.photoTapAria)}"
          data-photo-idx="${idx}"
        >
          <div class="photo-frame-card__viewport" id="photo-viewport-${idx}">
            ${
              imgSrc
                ? `<img class="photo-frame-card__img" src="${escapeHtml(imgSrc)}" alt="Ankur &amp; Riya — Photo ${idx + 1}" loading="lazy" />`
                : buildEditorialPlaceholderSVG(idx, firstInit, secondInit)
            }
          </div>
        </figure>
      `;
      })
      .join("");

    track.querySelectorAll(".photo-frame-card").forEach((frame) => {
      const idx = Number(frame.getAttribute("data-photo-idx")) || 0;
      frame.addEventListener("click", () => openPhotoModal(idx));
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPhotoModal(idx);
        }
      });
    });

    bindCarouselDots(track, dotsWrap, ".photo-frame-card");
    if (prevScrollLeft > 0) {
      track.scrollLeft = prevScrollLeft;
    }
  }

  function buildEditorialPlaceholderSVG(_idx, a, b) {
    return `
      <div class="photo-placeholder-art">
        <div class="placeholder-monogram-circle">
          ${buildIntertwinedMonogramSVG(a, b, "intertwined-monogram--placeholder")}
        </div>
      </div>
    `;
  }

  function setupPhotoUploadAndLightbox() {
    const uploadInput = document.getElementById("photo-upload-input");
    if (uploadInput) {
      uploadInput.addEventListener("change", (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        galleryItems = files.map((file, i) => ({
          src: "",
          loadedUrl: URL.createObjectURL(file),
          caption: `Moment ${ROMAN[i] || i + 1}`,
          captionHi: `पल ${ROMAN[i] || i + 1}`,
          subtitle: "Ankur & Riya",
          subtitleHi: "अंकुर और रिया"
        }));

        renderGallery();
      });
    }

    const closeBtn = document.getElementById("photo-close-btn");
    const prevBtn = document.getElementById("photo-prev-btn");
    const nextBtn = document.getElementById("photo-next-btn");
    const backdrop = document.querySelector("[data-close-photo]");

    if (closeBtn) closeBtn.addEventListener("click", closePhotoModal);
    if (backdrop) backdrop.addEventListener("click", closePhotoModal);
    if (prevBtn) {
      prevBtn.addEventListener("click", () => openPhotoModal(activePhotoIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => openPhotoModal(activePhotoIndex + 1));
    }

    const photoCard = document.querySelector("#photo-modal .fullscreen-card");
    if (photoCard) {
      attachHorizontalSwipe(
        photoCard,
        () => openPhotoModal(activePhotoIndex + 1),
        () => openPhotoModal(activePhotoIndex - 1)
      );
    }
  }

  function openPhotoModal(index) {
    if (!galleryItems.length) return;
    activePhotoIndex = (index + galleryItems.length) % galleryItems.length;

    const item = galleryItems[activePhotoIndex];
    const modal = document.getElementById("photo-modal");
    const stage = document.getElementById("lightbox-stage");
    if (!modal || !stage) return;

    const firstInit = (cfg.monogram && cfg.monogram.firstInitial) || "A";
    const secondInit = (cfg.monogram && cfg.monogram.secondInitial) || "R";
    const imgSrc = item.loadedUrl || item.src;

    stage.innerHTML = imgSrc
      ? `<img src="${escapeHtml(imgSrc)}" alt="Ankur &amp; Riya — Photo ${activePhotoIndex + 1}" />`
      : buildEditorialPlaceholderSVG(activePhotoIndex, firstInit, secondInit);

    setText(
      "lightbox-counter",
      `${activePhotoIndex + 1} / ${galleryItems.length}`
    );

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closePhotoModal() {
    const modal = document.getElementById("photo-modal");
    if (modal) modal.hidden = true;
    syncBodyModalLock();
  }

  /* --------------------------------------------------------------------------
     5. SEND YOUR WISHES GUESTBOOK
     -------------------------------------------------------------------------- */
  function getCombinedWishes() {
    const defaults = (cfg.wishes && Array.isArray(cfg.wishes.initialWishes))
      ? cfg.wishes.initialWishes
      : [
          {
            name: "MEHAK",
            nameHi: "महक",
            message:
              "Wishing you both a lifetime of laughter, adventure and love. See you at the mandap!",
            messageHi:
              "आप दोनों को जीवन भर की खुशियाँ, हँसी और असीम प्रेम की मंगलकामनाएँ। मंडप में मिलते हैं!"
          },
          {
            name: "VARUN",
            nameHi: "वरुण",
            message:
              "So happy for you two. Save us a spot on the dance floor at the Sangeet!",
            messageHi:
              "आप दोनों के लिए बेहद खुशी है! संगीत में डांस फ्लोर पर हमारे लिए जगह ज़रूर रखना!"
          }
        ];

    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem("ankur_riya_wishes") || "[]");
      if (!Array.isArray(custom)) custom = [];
    } catch (_) {
      custom = [];
    }
    return [...custom, ...defaults];
  }

  function renderWishesList() {
    const listEl = document.getElementById("wishes-list");
    if (!listEl) return;

    const allWishes = getCombinedWishes();
    listEl.innerHTML = allWishes
      .map((w) => {
        const msg = t(w, "message");
        const rawAuthor = t(w, "name");
        const author =
          currentLang === "hi" ? String(rawAuthor || "") : String(rawAuthor || "").toUpperCase();
        return `
        <blockquote class="wish-card">
          <p class="wish-card__quote">“${escapeHtml(msg)}”</p>
          <cite class="wish-card__author">${escapeHtml(author)}</cite>
        </blockquote>
      `;
      })
      .join("");
  }

  function setupWishesForm() {
    renderWishesList();

    const form = document.getElementById("wishes-form");
    const feedback = document.getElementById("wishes-feedback");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const L = ui();
      const nameInput = document.getElementById("wish-sender-name");
      const msgInput = document.getElementById("wish-message");

      const senderName = (nameInput ? nameInput.value : "").trim();
      const wishMessage = (msgInput ? msgInput.value : "").trim();

      if (!senderName) {
        if (feedback) feedback.textContent = L.errName;
        if (nameInput) nameInput.focus();
        return;
      }
      if (!wishMessage) {
        if (feedback) feedback.textContent = L.errMsg;
        if (msgInput) msgInput.focus();
        return;
      }

      try {
        const stored = JSON.parse(localStorage.getItem("ankur_riya_wishes") || "[]");
        const next = Array.isArray(stored) ? stored : [];
        next.unshift({
          name: senderName,
          message: wishMessage,
          submittedAt: new Date().toISOString()
        });
        localStorage.setItem("ankur_riya_wishes", JSON.stringify(next));
      } catch (_) {
        // Ignore storage restrictions
      }

      renderWishesList();
      form.reset();

      // Open WhatsApp with the message ready to send to +91 7000143746
      const rawPhone =
        (cfg.wishes && cfg.wishes.whatsappNumber) || "917000143746";
      const waPhone = String(rawPhone).replace(/\D/g, "") || "917000143746";
      const waText = `${L.waPrefix}\n\n“${wishMessage}”\n— ${senderName}`;
      const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(waText)}`;

      const waLink = document.createElement("a");
      waLink.href = waUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      document.body.appendChild(waLink);
      waLink.click();
      waLink.remove();

      if (feedback) {
        feedback.textContent = L.waFeedback(senderName);
        setTimeout(() => {
          feedback.textContent = "";
        }, 3500);
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. VENUE ADDRESS COPY HELPER
     -------------------------------------------------------------------------- */
  function setupVenueCopy() {
    const copyBtn = document.getElementById("copy-address-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      const fullAddress =
        (cfg.wedding && t(cfg.wedding, "venueFull")) ||
        "LAL HAVELI NEAR I.T.O. OFFICE PATAN ROAD, JABALPUR (M.P.)";
      try {
        await navigator.clipboard.writeText(fullAddress);
        copyBtn.textContent = ui().copiedAddress;
        setTimeout(() => {
          copyBtn.textContent = ui().copyAddress;
        }, 2200);
      } catch (_) {
        copyBtn.textContent = fullAddress;
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. GENTLE SCROLL-INTO-VIEW ANIMATIONS
     -------------------------------------------------------------------------- */
  function setupScrollAnimations() {
    const cards = document.querySelectorAll(".invitation-card");

    // Assign gentle stagger delays to inner `.anim-item` elements inside each card
    cards.forEach((card) => {
      const items = card.querySelectorAll(".anim-item");
      items.forEach((el, idx) => {
        el.style.setProperty("--stagger", `${90 + idx * 85}ms`);
      });
    });

    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        root: null,
        threshold: 0.2
      }
    );

    cards.forEach((card) => observer.observe(card));
  }

  /* --------------------------------------------------------------------------
     8. CAROUSEL DOTS, KEYBOARD ESC & TOUCH HELPERS
     -------------------------------------------------------------------------- */
  function bindCarouselDots(track, dotsWrap, cardSelector) {
    if (!track || !dotsWrap) return;
    const slides = Array.from(track.querySelectorAll(cardSelector));
    if (!slides.length) return;

    dotsWrap.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" class="carousel-dot ${i === 0 ? "is-active" : ""}" aria-label="Go to slide ${i + 1}" data-slide="${i}"></button>`
      )
      .join("");

    const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        const target = slides[i];
        if (!target) return;
        const left =
          target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
        track.scrollTo({ left, behavior: "smooth" });
      });
    });

    if (!track.dataset.scrollDotBound) {
      track.dataset.scrollDotBound = "true";
      let ticking = false;
      track.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const liveSlides = Array.from(track.querySelectorAll(cardSelector));
            const liveDots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));
            const trackCenter = track.scrollLeft + track.clientWidth / 2;
            let closestIdx = 0;
            let minDelta = Infinity;
            liveSlides.forEach((slide, idx) => {
              const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
              const delta = Math.abs(trackCenter - slideCenter);
              if (delta < minDelta) {
                minDelta = delta;
                closestIdx = idx;
              }
            });
            liveDots.forEach((d, i) => d.classList.toggle("is-active", i === closestIdx));
            ticking = false;
          });
        },
        { passive: true }
      );
    }
  }

  function attachHorizontalSwipe(element, onNext, onPrev) {
    let startX = 0;
    let startY = 0;

    element.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );

    element.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) onNext();
          else onPrev();
        }
      },
      { passive: true }
    );
  }

  function setupGlobalEscapeKey() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCelebrationModal();
        closePhotoModal();
      }
    });
  }

  function syncBodyModalLock() {
    const celModal = document.getElementById("celebration-modal");
    const phoModal = document.getElementById("photo-modal");
    const anyOpen =
      (celModal && !celModal.hidden) || (phoModal && !phoModal.hidden);
    document.body.classList.toggle("modal-open", Boolean(anyOpen));
  }

  function tryLoadImage(src, onSuccess) {
    const probe = new Image();
    probe.onload = () => onSuccess(src);
    probe.onerror = () => {};
    probe.src = src;
  }

  function setText(id, value) {
    if (value === undefined || value === null) return;
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
     9. SOOTHING BACKGROUND DEVOTIONAL AUDIO (WARM EQ + GENTLE FADE)
     -------------------------------------------------------------------------- */
  function buildMusicToggleIcons() {
    return `
      <svg class="music-icon music-icon--on" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9.5 4.5L5.8 7.5H3.2V12.5H5.8L9.5 15.5V4.5Z" />
        <path class="sound-wave sound-wave--1" d="M12.6 7.4C13.6 8.4 13.6 11.6 12.6 12.6" />
        <path class="sound-wave sound-wave--2" d="M15 5.3C16.9 7.3 16.9 12.7 15 14.7" />
      </svg>
      <svg class="music-icon music-icon--off" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9.5 4.5L5.8 7.5H3.2V12.5H5.8L9.5 15.5V4.5Z" />
        <line x1="13" y1="7.5" x2="17" y2="12.5" />
        <line x1="17" y1="7.5" x2="13" y2="12.5" />
      </svg>
    `;
  }

  function setupBackgroundMusic() {
    const audio = document.getElementById("bg-music");
    if (!audio) return;

    // Mount synchronized top-left music toggle inside every .invitation-card
    document.querySelectorAll(".invitation-card").forEach((card) => {
      if (!card.querySelector(".music-toggle-btn")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "music-toggle-btn";
        btn.setAttribute("aria-label", "Toggle background music");
        btn.setAttribute("aria-pressed", "false");
        btn.innerHTML = buildMusicToggleIcons();
        card.insertBefore(btn, card.firstChild);
      }
    });

    // Sweet, soothing background volume (neither loud nor faint)
    const SOOTHING_VOLUME = 0.34;
    let userMuted = false;
    let fadeRaf = null;
    let audioCtx = null;
    let webAudioWired = false;

    audio.volume = 0.02;

    function ensureWarmAudioGraph() {
      if (webAudioWired || window.location.protocol === "file:") return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      try {
        audioCtx = new AudioCtx();
        const source = audioCtx.createMediaElementSource(audio);

        // Subtle warm body (+1.5 dB below 280 Hz) & silky treble softening (-3.5 dB above 3.8 kHz)
        const warmLow = audioCtx.createBiquadFilter();
        warmLow.type = "lowshelf";
        warmLow.frequency.value = 280;
        warmLow.gain.value = 1.5;

        const softHigh = audioCtx.createBiquadFilter();
        softHigh.type = "highshelf";
        softHigh.frequency.value = 3800;
        softHigh.gain.value = -3.5;

        source.connect(warmLow);
        warmLow.connect(softHigh);
        softHigh.connect(audioCtx.destination);
        webAudioWired = true;
      } catch (_) {
        webAudioWired = true;
      }
    }

    function syncMusicButtons(playing) {
      document.querySelectorAll(".music-toggle-btn").forEach((btn) => {
        btn.classList.toggle("is-playing", playing);
        btn.setAttribute("aria-pressed", playing ? "true" : "false");
        btn.setAttribute(
          "aria-label",
          playing ? "Mute background music" : "Play background music"
        );
      });
    }

    function rampVolume(targetVol, durationMs, onDone) {
      if (fadeRaf) {
        cancelAnimationFrame(fadeRaf);
        fadeRaf = null;
      }
      const startVol = audio.volume;
      const startTime = performance.now();

      function step(now) {
        const tNorm = Math.min(1, (now - startTime) / Math.max(1, durationMs));
        // Smooth cosine ease
        const eased = 0.5 * (1 - Math.cos(Math.PI * tNorm));
        audio.volume = Math.max(
          0,
          Math.min(1, startVol + (targetVol - startVol) * eased)
        );
        if (tNorm < 1) {
          fadeRaf = requestAnimationFrame(step);
        } else {
          fadeRaf = null;
          if (onDone) onDone();
        }
      }
      fadeRaf = requestAnimationFrame(step);
    }

    function startSoothingPlayback() {
      if (userMuted) return;
      ensureWarmAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      if (!audio.paused) {
        syncMusicButtons(true);
        return;
      }
      audio.volume = 0.02;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            syncMusicButtons(true);
            rampVolume(SOOTHING_VOLUME, 2200);
            removeUnlockListeners();
          })
          .catch(() => {
            syncMusicButtons(false);
          });
      }
    }

    function pauseSoothingPlayback() {
      rampVolume(0.0, 360, () => {
        audio.pause();
        syncMusicButtons(false);
      });
    }

    // Toggle button handler on every card
    document.querySelectorAll(".music-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!audio.paused) {
          userMuted = true;
          removeUnlockListeners();
          pauseSoothingPlayback();
        } else {
          userMuted = false;
          startSoothingPlayback();
        }
      });
    });

    // Unlock & gently fade in on first guest touch/scroll/click if autoplay was deferred
    const unlockEvents = ["pointerdown", "touchstart", "click", "keydown"];
    function onFirstGesture(e) {
      if (e.target && e.target.closest && e.target.closest(".music-toggle-btn")) {
        return;
      }
      startSoothingPlayback();
    }
    function removeUnlockListeners() {
      unlockEvents.forEach((evName) =>
        document.removeEventListener(evName, onFirstGesture, true)
      );
      window.removeEventListener("scroll", onFirstScroll, { passive: true });
    }
    function onFirstScroll() {
      startSoothingPlayback();
    }

    unlockEvents.forEach((evName) =>
      document.addEventListener(evName, onFirstGesture, { capture: true, passive: true })
    );
    window.addEventListener("scroll", onFirstScroll, { passive: true });

    // Pause cleanly when phone locks or switches back to WhatsApp; resume softly on return
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (!audio.paused) {
          audio.pause();
          syncMusicButtons(false);
        }
      } else if (!userMuted) {
        startSoothingPlayback();
      }
    });

    audio.addEventListener("play", () => syncMusicButtons(true));
    audio.addEventListener("pause", () => syncMusicButtons(false));

    // Attempt immediate gentle start on load
    startSoothingPlayback();
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    setupLanguageSwitcher();
    syncLanguageSwitcherUI();
    hydrateContent();
    setupCalendarButtons();
    setupScrollUnroll();
    setupCelebrations();
    renderGallery();
    setupPhotoUploadAndLightbox();
    setupWishesForm();
    setupVenueCopy();
    setupGlobalEscapeKey();
    setupScrollAnimations();
    setupBackgroundMusic();
  });
})();
