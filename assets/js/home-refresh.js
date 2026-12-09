(() => {
  "use strict";

  const DATA_URL = "/assets/data/home-content.json";
  const hero = document.querySelector("[data-campaign-hero]");
  const image = document.querySelector("#sdc-campaign-image");
  const video = document.querySelector("#sdc-campaign-video");
  const pagination = document.querySelector("#sdc-campaign-pagination");
  const eyebrow = document.querySelector("#sdc-campaign-eyebrow");
  const heading = document.querySelector("#sdc-campaign-heading");
  const subheading = document.querySelector("#sdc-campaign-subheading");
  const description = document.querySelector("#sdc-campaign-description");
  const primary = document.querySelector("#sdc-campaign-primary");
  const secondary = document.querySelector("#sdc-campaign-secondary");
  const status = document.querySelector("#sdc-campaign-status");
  const portfolioGrid = document.querySelector("#sh-portfolio-grid");
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  let campaigns = [];
  let dots = [];
  let activeIndex = 0;
  let campaignTimer = 0;
  let campaignDelay = 8500;
  let videoReadyHandler = null;
  let videoErrorHandler = null;

  function safeMediaUrl(value) {
    if (typeof value !== "string" || value.length > 2048) return "";
    try {
      const url = new URL(value, window.location.origin);
      if (url.username || url.password) return "";
      if (url.protocol === "https:" || url.origin === window.location.origin) return url.href;
      return "";
    } catch {
      return "";
    }
  }

  function safeInternalHref(value) {
    if (typeof value !== "string" || value.length > 240) return "#contact";
    try {
      const url = new URL(value, window.location.origin);
      if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return "#contact";
      return value.replace(/^\.\//, "");
    } catch {
      return "#contact";
    }
  }

  function setText(node, value, fallback = "") {
    if (node) node.textContent = typeof value === "string" ? value : fallback;
  }

  function setCampaignLink(node, config, fallbackLabel, fallbackHref) {
    if (!node) return;
    if (!config || typeof config !== "object") {
      node.hidden = true;
      return;
    }
    const label = typeof config.label === "string" ? config.label.trim().slice(0, 72) : "";
    if (!label) {
      node.hidden = true;
      return;
    }
    node.hidden = false;
    const existingArrow = node.querySelector("[aria-hidden='true']");
    node.textContent = label;
    if (existingArrow) node.appendChild(existingArrow);
    node.href = safeInternalHref(config.href || fallbackHref);
    node.setAttribute("aria-label", label);
  }

  function clearCampaignVideo() {
    if (!video) return;
    if (videoReadyHandler) video.removeEventListener("canplay", videoReadyHandler);
    if (videoErrorHandler) video.removeEventListener("error", videoErrorHandler);
    videoReadyHandler = null;
    videoErrorHandler = null;
    video.pause();
    video.classList.remove("is-ready");
    image?.classList.remove("is-video-replaced");
    video.removeAttribute("src");
    video.load();
  }

  function showCampaignMedia(media) {
    if (!image || !video) return;
    clearCampaignVideo();
    const posterUrl = safeMediaUrl(media?.imageUrl || media?.posterUrl || "");
    const videoUrl = safeMediaUrl(media?.videoUrl || "");
    image.classList.remove("is-ready", "is-video-replaced");
    image.removeAttribute("src");
    image.alt = "";
    image.hidden = !posterUrl;
    if (posterUrl) {
      image.src = posterUrl;
      image.alt = typeof media?.alt === "string" ? media.alt.slice(0, 240) : "";
      image.fetchPriority = "high";
      image.onload = () => image.classList.add("is-ready");
      image.onerror = () => image.classList.remove("is-ready");
    }

    if (!videoUrl || !/^https:\/\//i.test(videoUrl)) return;
    videoReadyHandler = () => {
      if (prefersReducedMotion) return;
      const playback = video.play();
      if (playback && typeof playback.then === "function") {
        playback.then(() => {
          video.classList.add("is-ready");
          image.classList.add("is-video-replaced");
        }).catch(() => {
          video.classList.remove("is-ready");
          image.classList.remove("is-video-replaced");
        });
      } else {
        video.classList.add("is-ready");
        image.classList.add("is-video-replaced");
      }
    };
    videoErrorHandler = () => {
      video.classList.remove("is-ready");
      image.classList.remove("is-video-replaced");
    };
    video.addEventListener("canplay", videoReadyHandler, { once: true });
    video.addEventListener("error", videoErrorHandler, { once: true });
    video.src = videoUrl;
    video.preload = "auto";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.load();
  }

  function buildPagination() {
    if (!pagination) return;
    pagination.replaceChildren();
    dots = campaigns.map((campaign, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sdc-campaign-dot";
      button.setAttribute("aria-label", "Show " + (campaign.eyebrow || "campaign " + (index + 1)));
      button.addEventListener("click", () => showCampaign(index, true));
      pagination.appendChild(button);
      return button;
    });
  }

  function updateDots() {
    dots.forEach((dot, index) => {
      const active = index === activeIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", String(active));
    });
  }

  function stopCampaignTimer() {
    if (campaignTimer) window.clearInterval(campaignTimer);
    campaignTimer = 0;
  }

  function startCampaignTimer() {
    stopCampaignTimer();
    if (prefersReducedMotion || document.hidden || campaigns.length < 2) return;
    campaignTimer = window.setInterval(() => {
      if (!hero?.matches(":hover") && !hero?.contains(document.activeElement)) {
        showCampaign(activeIndex + 1, false);
      }
    }, campaignDelay);
  }

  function showCampaign(index, announce) {
    if (!campaigns.length) return;
    activeIndex = (index + campaigns.length) % campaigns.length;
    const campaign = campaigns[activeIndex];
    setText(eyebrow, campaign.eyebrow);
    setText(heading, campaign.heading);
    setText(subheading, campaign.subheading);
    setText(description, campaign.description);
    setCampaignLink(primary, campaign.primaryCta, "Explore services", "services.html");
    setCampaignLink(secondary, campaign.secondaryCta, "Discuss a project", "contact.html");
    showCampaignMedia(campaign.media || {});
    updateDots();
    if (announce) setText(status, "Showing " + (activeIndex + 1) + " of " + campaigns.length + ": " + campaign.heading);
    startCampaignTimer();
  }

  function initCampaigns(config) {
    const source = Array.isArray(config?.campaigns) ? config.campaigns : [];
    campaigns = source.filter(item =>
      item && item.enabled !== false &&
      typeof item.heading === "string" && item.heading.trim() &&
      typeof item.description === "string"
    ).slice(0, 8);
    const delay = Number(config?.campaignSettings?.autoplayMs);
    if (Number.isSafeInteger(delay)) campaignDelay = Math.min(15000, Math.max(5000, delay));
    if (!campaigns.length) return;
    buildPagination();
    showCampaign(0, false);
    if (config?.campaignSettings?.showPagination === false && pagination) pagination.hidden = true;
  }

  function renderPortfolio(items) {
    if (!portfolioGrid || !Array.isArray(items) || !items.length) return;
    const valid = items.slice(0, 12).filter(item =>
      item && typeof item.name === "string" &&
      typeof item.summary === "string" &&
      /^(?:work|products)\/[a-z0-9-]+\.html$/i.test(item.href || "")
    );
    if (!valid.length) return;
    portfolioGrid.replaceChildren();
    valid.forEach(item => {
      const card = document.createElement("article");
      card.className = "sh-project-card";

      const top = document.createElement("div");
      top.className = "sh-project-top";
      const category = document.createElement("small");
      category.textContent = String(item.category || "Selected work").slice(0, 90);
      const statusBadge = document.createElement("span");
      const tone = ["owner", "development", "pending"].includes(item.statusTone) ? item.statusTone : "pending";
      statusBadge.className = "sh-project-status sh-project-status--" + tone;
      statusBadge.textContent = String(item.status || "Status not supplied").slice(0, 80);
      top.append(category, statusBadge);

      const title = document.createElement("h3");
      title.className = "sh-project-name";
      title.textContent = String(item.name).slice(0, 80);
      const summary = document.createElement("p");
      summary.className = "sh-project-summary";
      summary.textContent = item.summary.slice(0, 420);
      const evidence = document.createElement("p");
      evidence.className = "sh-project-evidence";
      evidence.textContent = typeof item.evidence === "string" ? item.evidence.slice(0, 420) : "";

      const link = document.createElement("a");
      link.className = "sh-project-link";
      link.href = item.href;
      link.textContent = "Read project notes ↗";
      card.append(top, title, summary, evidence, link);
      portfolioGrid.appendChild(card);
    });
  }

  async function loadContent() {
    try {
      const response = await fetch(DATA_URL, { cache: "no-store", credentials: "same-origin" });
      if (!response.ok) throw new Error("Homepage content could not be loaded.");
      const config = await response.json();
      initCampaigns(config);
      renderPortfolio(config.portfolio);
    } catch {
      // The useful in-markup campaign remains available if the JSON source is unavailable.
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopCampaignTimer();
      clearCampaignVideo();
    } else {
      if (campaigns.length) showCampaign(activeIndex, false);
      else startCampaignTimer();
    }
  });

  hero?.addEventListener("pointerenter", stopCampaignTimer);
  hero?.addEventListener("pointerleave", startCampaignTimer);
  hero?.addEventListener("focusin", stopCampaignTimer);
  hero?.addEventListener("focusout", event => {
    if (!hero.contains(event.relatedTarget)) startCampaignTimer();
  });


  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-counter-target]"));
    if (!counters.length) return;
    const animate = node => {
      if (node.dataset.counterDone === "true") return;
      node.dataset.counterDone = "true";
      const target = Number(node.dataset.counterTarget);
      if (!Number.isFinite(target) || target < 0) return;
      if (prefersReducedMotion) {
        node.textContent = String(target);
        return;
      }
      const duration = 1150;
      const start = performance.now();
      const tick = now => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      node.textContent = "0";
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.55 });
      counters.forEach(node => observer.observe(node));
    } else {
      counters.forEach(animate);
    }
  }

  void loadContent();
  initCounters();
})();