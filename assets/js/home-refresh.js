(() => {
  "use strict";

  const DATA_URL = "/assets/data/home-content.json";
  const hero = document.querySelector("[data-campaign-hero]");
  const image = document.querySelector("#sdc-campaign-image");
  const video = document.querySelector("#sdc-campaign-video");
  const canvas = document.querySelector("#sdc-mesh-canvas");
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
  let meshFrame = 0;
  let meshVisible = true;
  let meshSize = { width: 0, height: 0 };
  let meshAngle = 0;
  let meshPoints = [];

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
    video.removeAttribute("src");
    video.load();
  }

  function showCampaignMedia(media) {
    if (!image || !video) return;
    clearCampaignVideo();
    const posterUrl = safeMediaUrl(media?.imageUrl || media?.posterUrl || "");
    const videoUrl = safeMediaUrl(media?.videoUrl || "");
    image.classList.remove("is-ready");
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

  function fibonacciPoints(count) {
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = goldenAngle * i;
      points.push({ x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius });
    }
    return points;
  }

  const meshLinks = [];
  function prepareMeshLinks() {
    meshLinks.length = 0;
    for (let i = 0; i < meshPoints.length; i += 1) {
      for (let j = i + 1; j < meshPoints.length; j += 1) {
        const a = meshPoints[i], b = meshPoints[j];
        const dot = a.x * b.x + a.y * b.y + a.z * b.z;
        if (dot > 0.79) meshLinks.push([i, j, dot]);
      }
    }
  }

  function resizeMesh() {
    if (!canvas) return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    meshSize = { width: bounds.width, height: bounds.height, dpr };
    canvas.width = Math.round(bounds.width * dpr);
    canvas.height = Math.round(bounds.height * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderMesh(0, true);
  }

  function renderMesh(time, staticFrame = false) {
    if (!canvas || !meshSize.width || !meshSize.height) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = meshSize;
    ctx.clearRect(0, 0, width, height);
    if (!staticFrame) meshAngle += 0.0016;
    const centerX = width * 0.53;
    const centerY = height * 0.51;
    const radius = Math.min(width * 0.37, height * 0.44);
    const tilt = -0.22;
    const sinA = Math.sin(meshAngle), cosA = Math.cos(meshAngle);
    const sinT = Math.sin(tilt), cosT = Math.cos(tilt);
    const projected = meshPoints.map(point => {
      const x = point.x * cosA - point.z * sinA;
      const z0 = point.x * sinA + point.z * cosA;
      const y = point.y * cosT - z0 * sinT;
      const z = point.y * sinT + z0 * cosT;
      const perspective = 1.45 / (1.45 - z * 0.38);
      return {
        x: centerX + x * radius * perspective,
        y: centerY + y * radius * perspective,
        z,
        scale: perspective
      };
    });

    ctx.lineWidth = 0.72;
    for (const [a, b, strength] of meshLinks) {
      const p = projected[a], q = projected[b];
      const depth = (p.z + q.z + 2) / 4;
      if (depth < 0.1) continue;
      ctx.strokeStyle = "rgba(233,238,245," + (0.10 + depth * 0.22) + ")";
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }

    projected.forEach((point, index) => {
      const depth = (point.z + 1) / 2;
      const size = 1 + depth * 2.0;
      ctx.beginPath();
      ctx.fillStyle = index % 13 === 0 ? "rgba(251,188,4," + (0.35 + depth * 0.55) + ")" : "rgba(245,247,250," + (0.2 + depth * 0.65) + ")";
      ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!staticFrame && meshVisible && !prefersReducedMotion) {
      meshFrame = window.requestAnimationFrame(renderMesh);
    }
  }

  function startMesh() {
    if (!canvas || meshFrame || prefersReducedMotion || !meshVisible) return;
    meshFrame = window.requestAnimationFrame(renderMesh);
  }

  function stopMesh() {
    if (meshFrame) window.cancelAnimationFrame(meshFrame);
    meshFrame = 0;
  }

  if (canvas) {
    meshPoints = fibonacciPoints(112);
    prepareMeshLinks();
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(resizeMesh);
      observer.observe(canvas);
    } else {
      window.addEventListener("resize", resizeMesh, { passive: true });
    }
    resizeMesh();
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        meshVisible = Boolean(entries[0]?.isIntersecting);
        if (meshVisible) startMesh();
        else stopMesh();
      }, { threshold: 0.01 });
      observer.observe(canvas);
    } else {
      startMesh();
    }
    if (prefersReducedMotion) renderMesh(0, true);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopCampaignTimer();
      clearCampaignVideo();
      stopMesh();
    } else {
      if (campaigns.length) showCampaign(activeIndex, false);
      else startCampaignTimer();
      if (meshVisible) startMesh();
    }
  });

  hero?.addEventListener("pointerenter", stopCampaignTimer);
  hero?.addEventListener("pointerleave", startCampaignTimer);
  hero?.addEventListener("focusin", stopCampaignTimer);
  hero?.addEventListener("focusout", event => {
    if (!hero.contains(event.relatedTarget)) startCampaignTimer();
  });

  void loadContent();
})();