(() => {
  "use strict";

  const config = window.WEDDING_CONFIG;
  if (!config) return;

  // ---------------------------------------------------------
  // Element References
  // ---------------------------------------------------------
  const coverScreen = document.getElementById("cover-screen");
  const openBtn = document.getElementById("open-invitation-btn");
  const mainInvitation = document.getElementById("main-invitation");

  const audioEl = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");

  const heroSlidesEl = document.getElementById("hero-slides");
  const heroVenueBtn = document.getElementById("hero-venue-btn");
  const heroScrollBtn = document.getElementById("hero-scroll-btn");
  const venueSection = document.getElementById("venue");

  const toastEl = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  let toastTimer = null;
  let slideTimer = null;
  let countdownTimer = null;
  let currentSlide = 0;

  // ---------------------------------------------------------
  // Helper: Escape HTML safely for config-driven templates
  // ---------------------------------------------------------
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ---------------------------------------------------------
  // Populate Page Content from config.js
  // ---------------------------------------------------------
  function hydrateFromConfig() {
    document.title = `${config.couple.first} & ${config.couple.second} — Wedding Invitation`;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && text !== undefined) el.textContent = text;
    };

    // Cover & Hero
    setText("cover-first", config.couple.first);
    setText("cover-second", config.couple.second);
    setText("hero-tagline", config.couple.heroTagline);
    setText("hero-first", config.couple.first);
    setText("hero-second", config.couple.second);
    setText("hero-date", config.couple.heroDate);
    setText("hero-hashtag", config.couple.hashtag);

    // Footer
    setText("footer-names", `${config.couple.first} & ${config.couple.second}`);
    setText("footer-hashtag", config.couple.hashtag);

    // Audio source & soft volume
    if (audioEl && config.audio) {
      const source = audioEl.querySelector("source");
      if (source && config.audio.src) {
        source.src = config.audio.src;
        audioEl.load();
      }
      audioEl.volume = typeof config.audio.volume === "number" ? config.audio.volume : 0.35;
    }

    // Venues
    const venueCardsEl = document.getElementById("venue-cards");
    if (venueCardsEl && Array.isArray(config.venues)) {
      venueCardsEl.innerHTML = config.venues
        .map(
          (v) => `
          <article class="card venue-card">
            <span class="eyebrow-badge">${escapeHtml(v.eyebrow)}</span>
            <h3 class="venue-card__title">${escapeHtml(v.title)}</h3>

            <div class="venue-details-box">
              <div class="detail-row">
                <span class="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                </span>
                <div>
                  <span class="detail-label">Date</span>
                  <p class="detail-value">${escapeHtml(v.date)}</p>
                </div>
              </div>

              <div class="detail-row">
                <span class="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </span>
                <div>
                  <span class="detail-label">Time</span>
                  <p class="detail-value detail-value--accent">${escapeHtml(v.time)}</p>
                </div>
              </div>

              <div class="detail-row">
                <span class="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </span>
                <div>
                  <span class="detail-label">Location</span>
                  <p class="detail-value">${escapeHtml(v.location)}</p>
                </div>
              </div>
            </div>

            <div class="venue-actions">
              <a
                class="btn btn--primary"
                href="${escapeHtml(v.mapsUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>OPEN IN GOOGLE MAPS</span>
              </a>
              <button
                type="button"
                class="btn btn--outline"
                data-copy="${escapeHtml(v.location)}"
                data-copy-label="Address copied!"
              >
                <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span class="btn__label">COPY ADDRESS</span>
              </button>
            </div>
          </article>
        `
        )
        .join("");
    }

    // RSVP List
    const rsvpListEl = document.getElementById("rsvp-list");
    if (rsvpListEl && Array.isArray(config.rsvp)) {
      rsvpListEl.innerHTML = config.rsvp
        .map(
          (person) => `
          <div class="rsvp-row">
            <span class="rsvp-name">${escapeHtml(person.name)}</span>
            <a class="rsvp-phone" href="tel:${escapeHtml(person.tel)}">${escapeHtml(person.displayPhone)}</a>
          </div>
        `
        )
        .join("");
    }

    // Schedule Timeline
    const timelineEl = document.getElementById("timeline-list");
    if (timelineEl && Array.isArray(config.schedule)) {
      timelineEl.innerHTML = config.schedule
        .map(
          (item) => `
          <li class="timeline-item">
            <span class="timeline-dot" aria-hidden="true"></span>
            <p class="timeline-time">${escapeHtml(item.time)}</p>
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            <p class="timeline-note">${escapeHtml(item.note)}</p>
          </li>
        `
        )
        .join("");
    }

    // Dress Code Swatches
    setText("dress-label", config.dressCode?.label);
    const swatchesEl = document.getElementById("dress-swatches");
    if (swatchesEl && Array.isArray(config.dressCode?.colors)) {
      swatchesEl.innerHTML = config.dressCode.colors
        .map(
          (c) => `
          <div class="swatch">
            <span
              class="swatch-dot${c.bordered ? " swatch-dot--bordered" : ""}"
              style="background-color: ${escapeHtml(c.hex)};"
            ></span>
            <span class="swatch-name">${escapeHtml(c.name)}</span>
          </div>
        `
        )
        .join("");
    }

    // Gift Box
    if (config.gift) {
      setText("gift-eyebrow", config.gift.eyebrow);
      setText("gift-bank", config.gift.bankName);
      setText("gift-account-name", config.gift.accountName);
      setText("gift-account-number", config.gift.accountNumber);

      const giftCopyBtn = document.getElementById("gift-copy-btn");
      if (giftCopyBtn) {
        giftCopyBtn.dataset.copy = config.gift.accountNumber;
        giftCopyBtn.setAttribute("aria-label", `Copy account number ${config.gift.accountNumber}`);
      }
    }
  }

  // ---------------------------------------------------------
  // Hero Slideshow (Auto-crossfades every 3 seconds)
  // ---------------------------------------------------------
  function initSlideshow() {
    if (!heroSlidesEl || !config.slideshow?.photos?.length) return;

    heroSlidesEl.innerHTML = config.slideshow.photos
      .map(
        (photo, idx) => `
        <img
          src="${escapeHtml(photo.src)}"
          alt="${escapeHtml(photo.alt || "Julius and Lucy")}"
          class="hero-slide${idx === 0 ? " is-active" : ""}"
          loading="${idx === 0 ? "eager" : "lazy"}"
          decoding="async"
        />
      `
      )
      .join("");

    const slides = heroSlidesEl.querySelectorAll(".hero-slide");
    if (slides.length <= 1) return;

    const intervalMs = config.slideshow.intervalMs || 3000;
    const startLoop = () => {
      if (slideTimer) clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        slides[currentSlide].classList.remove("is-active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("is-active");
      }, intervalMs);
    };

    startLoop();
  }

  // ---------------------------------------------------------
  // Background Audio Control
  // ---------------------------------------------------------
  function setMusicUiState(isPlaying) {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute(
      "aria-label",
      isPlaying ? "Pause background music" : "Play background music"
    );
  }

  async function playMusic() {
    if (!audioEl) return false;
    try {
      await audioEl.play();
      setMusicUiState(true);
      return true;
    } catch {
      // Happens when browser blocks playback or wedding-song.mp3 hasn't been added yet
      setMusicUiState(false);
      return false;
    }
  }

  function pauseMusic() {
    if (!audioEl) return;
    audioEl.pause();
    setMusicUiState(false);
  }

  if (audioEl) {
    audioEl.addEventListener("play", () => setMusicUiState(true));
    audioEl.addEventListener("pause", () => setMusicUiState(false));
    audioEl.addEventListener("ended", () => setMusicUiState(false));
    audioEl.addEventListener("error", () => setMusicUiState(false));
    const sourceEl = audioEl.querySelector("source");
    if (sourceEl) {
      sourceEl.addEventListener("error", () => setMusicUiState(false));
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", async () => {
      if (audioEl.paused) {
        const started = await playMusic();
        if (!started) {
          showToast(`Unable to play ${config.audio?.src || "audio"}`);
        }
      } else {
        pauseMusic();
      }
    });
  }

  // ---------------------------------------------------------
  // Cover / Splash Transition
  // ---------------------------------------------------------
  function openInvitation() {
    coverScreen.classList.add("is-hidden");
    coverScreen.setAttribute("aria-hidden", "true");
    mainInvitation.classList.add("is-visible");
    mainInvitation.setAttribute("aria-hidden", "false");
    document.body.classList.remove("is-locked");

    // Attempt to play background music on user gesture
    playMusic();

    // Ensure hero starts at the very top
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (openBtn) {
    openBtn.addEventListener("click", openInvitation);
  }

  // Smooth scroll triggers from hero action bar
  const scrollToVenue = () => {
    if (venueSection) {
      venueSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (heroVenueBtn) heroVenueBtn.addEventListener("click", scrollToVenue);
  if (heroScrollBtn) heroScrollBtn.addEventListener("click", scrollToVenue);

  // ---------------------------------------------------------
  // Toast & Clipboard Copy (with file:// fallback)
  // ---------------------------------------------------------
  function showToast(message) {
    if (!toastEl || !toastMessage) return;
    toastMessage.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.top = "-9999px";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    let success = false;
    try {
      success = document.execCommand("copy");
    } catch {
      success = false;
    }
    document.body.removeChild(temp);
    return success;
  }

  document.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-copy]");
    if (!btn) return;

    const value = btn.dataset.copy;
    const message = btn.dataset.copyLabel || "Copied!";
    const ok = await copyText(value);

    if (ok) {
      showToast(message);
      btn.classList.add("is-copied");

      const labelEl = btn.querySelector(".btn__label");
      const originalLabel = labelEl ? labelEl.textContent : null;
      if (labelEl) labelEl.textContent = "COPIED!";

      clearTimeout(btn._copyResetTimer);
      btn._copyResetTimer = setTimeout(() => {
        btn.classList.remove("is-copied");
        if (labelEl && originalLabel) labelEl.textContent = originalLabel;
      }, 2000);
    } else {
      showToast("Unable to copy automatically");
    }
  });

  // ---------------------------------------------------------
  // Live Countdown Timer
  // ---------------------------------------------------------
  function updateCountdownDigit(el, newValue) {
    if (!el) return;
    if (el.textContent !== newValue) {
      el.textContent = newValue;
      el.classList.remove("is-ticking");
      // Trigger reflow so the roll animation replays cleanly
      void el.offsetWidth;
      el.classList.add("is-ticking");
    }
  }

  function initCountdown() {
    const targetIso = config.countdown?.targetIso || "2027-03-29T10:00:00+01:00";
    const passedMessage = config.countdown?.passedMessage || "Happily Married!";
    const targetTime = new Date(targetIso).getTime();

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");
    const statusEl = document.getElementById("cd-status");

    const pad = (n) => String(n).padStart(2, "0");

    const tick = () => {
      const diff = targetTime - Date.now();

      if (Number.isNaN(targetTime) || diff <= 0) {
        if (daysEl) daysEl.textContent = "00";
        if (hoursEl) hoursEl.textContent = "00";
        if (minsEl) minsEl.textContent = "00";
        if (secsEl) secsEl.textContent = "00";
        if (statusEl) {
          statusEl.textContent = passedMessage;
          statusEl.hidden = false;
        }
        if (countdownTimer) clearInterval(countdownTimer);
        return;
      }

      if (statusEl) statusEl.hidden = true;

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const mins = Math.floor((totalSeconds % 3600) / 60);
      const secs = totalSeconds % 60;

      updateCountdownDigit(daysEl, pad(days));
      updateCountdownDigit(hoursEl, pad(hours));
      updateCountdownDigit(minsEl, pad(mins));
      updateCountdownDigit(secsEl, pad(secs));
    };

    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  // ---------------------------------------------------------
  // Scroll Reveal Observer
  // ---------------------------------------------------------
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // ---------------------------------------------------------
  // Boot
  // ---------------------------------------------------------
  hydrateFromConfig();
  initSlideshow();
  initCountdown();
  initScrollReveal();
})();
