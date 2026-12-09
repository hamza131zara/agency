(() => {
  "use strict";

  const CONFIG_URL = "/assets/data/home-content.json";
  const carousel = document.querySelector("[data-home-carousel]");
  const stage = document.querySelector("#sh-carousel-stage");
  const dotList = document.querySelector("#sh-carousel-dots");
  const pauseButton = document.querySelector("#sh-carousel-pause");
  const previousButton = document.querySelector("#sh-carousel-previous");
  const nextButton = document.querySelector("#sh-carousel-next");
  const portfolioGrid = document.querySelector("#sh-portfolio-grid");
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  let activeSlide = 0;
  let slides = [];
  let dots = [];
  let timer = 0;
  let userPaused = false;
  let focusPaused = false;

  const text = (node, value, fallback = "") => {
    if (node) node.textContent = typeof value === "string" ? value : fallback;
  };

  function safePublicUrl(value) {
    if (typeof value !== "string" || value.length > 2048) return null;
    try {
      const url = new URL(value, window.location.origin);
      if (url.protocol !== "https:" && url.origin !== window.location.origin) return null;
      if (url.username || url.password) return null;
      if (url.protocol === "http:" && url.origin !== window.location.origin) return null;
      return url;
    } catch {
      return null;
    }
  }

  function resolveEmbedUrl(raw) {
    const url = safePublicUrl(raw);
    if (!url) return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?rel=0&playsinline=1" : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      const id = url.searchParams.get("v") || (["embed", "shorts", "live"].includes(parts[0]) ? parts[1] : "");
      return id ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?rel=0&playsinline=1" : null;
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean).find(part => /^\d{5,15}$/.test(part));
      return id ? "https://player.vimeo.com/video/" + id + "?dnt=1" : null;
    }
    if (host === "drive.google.com") {
      const match = url.pathname.match(/\/file\/d\/([A-Za-z0-9_-]{10,})/);
      return match ? "https://drive.google.com/file/d/" + match[1] + "/preview" : null;
    }
    return null;
  }

  function makeArt(preset = "systems") {
    const wrapper = document.createElement("div");
    wrapper.className = "sh-media-placeholder sh-art-" + (["systems", "intelligence", "commerce"].includes(preset) ? preset : "systems");
    wrapper.setAttribute("role", "img");
    wrapper.setAttribute("aria-label", "Abstract studio illustration. This is not a product screenshot.");
    const grid = document.createElement("span");
    grid.className = "sh-media-grid";
    const orbit = document.createElement("span");
    orbit.className = "sh-media-orbit";
    const core = document.createElement("div");
    core.className = "sh-media-center";
    const logo = document.createElement("img");
    logo.src = "/assets/brand/sdc-logo.webp";
    logo.alt = "";
    logo.width = 512;
    logo.height = 578;
    const label = document.createElement("strong");
    label.textContent = preset === "intelligence" ? "INTELLIGENT SYSTEMS" : preset === "commerce" ? "COMMERCE / GROWTH" : "SOFTWARE / DIGITAL";
    core.append(logo, label);
    const chips = [
      ["sh-media-chip sh-media-chip-a", preset === "intelligence" ? "MODEL / KNOWLEDGE" : preset === "commerce" ? "PRODUCT / CATALOGUE" : "WEB / MOBILE"],
      ["sh-media-chip sh-media-chip-b", preset === "intelligence" ? "AGENTS / CHATBOTS" : preset === "commerce" ? "SEARCH / CAMPAIGNS" : "DESIGN / CONTENT"],
      ["sh-media-chip sh-media-chip-c", preset === "intelligence" ? "ANNOTATE / EVALUATE" : preset === "commerce" ? "STORE / OPERATIONS" : "PLATFORMS / APIs"]
    ];
    wrapper.append(grid, orbit, core);
    chips.forEach(([className, value]) => {
      const chip = document.createElement("span");
      chip.className = className;
      chip.textContent = value;
      wrapper.appendChild(chip);
    });
    return wrapper;
  }

  function makeMedia(media, preset, fallbackAlt) {
    const type = media && typeof media.type === "string" ? media.type : "art";
    const rawUrl = media && typeof media.url === "string" ? media.url.trim() : "";
    const alt = media && typeof media.alt === "string" ? media.alt.slice(0, 240) : fallbackAlt;
    if (!rawUrl || type === "art") return makeArt(preset);

    const resolved = safePublicUrl(rawUrl);
    if (!resolved) return makeArt(preset);
    const url = resolved.href;
    const isDirectVideo = /\.(mp4|webm|ogg)(?:$|[?#])/i.test(resolved.pathname + resolved.search);
    const embed = resolveEmbedUrl(url);

    if (type === "embed" || (!isDirectVideo && embed)) {
      if (!embed) return makeArt(preset);
      const frame = document.createElement("iframe");
      frame.src = embed;
      frame.title = alt || "Embedded media";
      frame.loading = "lazy";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      return frame;
    }

    if (type === "video") {
      if (!isDirectVideo) return makeArt(preset);
      const video = document.createElement("video");
      video.src = url;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.controls = true;
      video.setAttribute("aria-label", alt || "Hero video");
      if (media.poster && safePublicUrl(media.poster)) video.poster = safePublicUrl(media.poster).href;
      if (!reduceMotion) {
        video.autoplay = true;
        video.addEventListener("canplay", () => { video.play().catch(() => undefined); }, { once: true });
      }
      return video;
    }

    if (type === "image") {
      const image = document.createElement("img");
      image.src = url;
      image.alt = alt || "SDC studio visual";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => image.replaceWith(makeArt(preset)), { once: true });
      return image;
    }

    return makeArt(preset);
  }

  function buildSlide(slide, index) {
    const article = document.createElement("article");
    article.className = "sh-home-slide" + (index === 0 ? " is-active" : "");
    article.dataset.homeSlide = "";
    article.setAttribute("aria-roledescription", "slide");
    article.setAttribute("aria-label", (index + 1) + " of " + slides.length);
    const media = document.createElement("div");
    media.className = "sh-slide-media";
    media.appendChild(makeMedia(slide.media, slide.artPreset, slide.caption || "SDC studio media"));
    const caption = document.createElement("div");
    caption.className = "sh-slide-caption";
    const eyebrow = document.createElement("small");
    eyebrow.textContent = slide.eyebrow || "SDC / STUDIO";
    const heading = document.createElement("h2");
    heading.textContent = slide.caption || "Digital studio";
    const description = document.createElement("p");
    description.textContent = slide.description || "";
    caption.append(eyebrow, heading, description);
    article.append(media, caption);
    return article;
  }

  function setActiveSlide(index, announce = false) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, i) => {
      dot.setAttribute("aria-current", String(i === activeSlide));
      dot.setAttribute("aria-label", "Show slide " + (i + 1));
    });
    text(document.querySelector("#sh-carousel-count"),
      String(activeSlide + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0"));
    if (announce) {
      const live = document.querySelector("#sh-carousel-status");
      text(live, "Showing slide " + (activeSlide + 1) + " of " + slides.length + ": " + (slides[activeSlide].querySelector("h2")?.textContent || ""));
    }
  }

  function stopTimer() {
    if (timer) window.clearInterval(timer);
    timer = 0;
  }

  function updatePauseLabel() {
    if (!pauseButton) return;
    const paused = userPaused || focusPaused || reduceMotion;
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", paused ? "Resume carousel autoplay" : "Pause carousel autoplay");
    pauseButton.title = paused ? "Resume autoplay" : "Pause autoplay";
    pauseButton.disabled = reduceMotion;
  }

  function startTimer() {
    stopTimer();
    updatePauseLabel();
    if (reduceMotion || userPaused || focusPaused || slides.length < 2) return;
    timer = window.setInterval(() => {
      if (!document.hidden) setActiveSlide(activeSlide + 1);
    }, 7000);
  }

  function initControls() {
    if (!carousel || !stage || !dotList) return;
    dotList.replaceChildren();
    dots = slides.map((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sh-carousel-dot";
      dot.addEventListener("click", () => {
        setActiveSlide(index, true);
        startTimer();
      });
      dotList.appendChild(dot);
      return dot;
    });
    previousButton?.addEventListener("click", () => { setActiveSlide(activeSlide - 1, true); startTimer(); });
    nextButton?.addEventListener("click", () => { setActiveSlide(activeSlide + 1, true); startTimer(); });
    pauseButton?.addEventListener("click", () => {
      userPaused = !userPaused;
      startTimer();
    });
    carousel.addEventListener("pointerenter", () => { focusPaused = true; startTimer(); });
    carousel.addEventListener("pointerleave", () => { focusPaused = false; startTimer(); });
    carousel.addEventListener("focusin", () => { focusPaused = true; startTimer(); });
    carousel.addEventListener("focusout", event => {
      if (!carousel.contains(event.relatedTarget)) { focusPaused = false; startTimer(); }
    });
    document.addEventListener("visibilitychange", startTimer);
    setActiveSlide(0);
    startTimer();
  }

  function safeWorkHref(value) {
    if (typeof value !== "string" || value.length > 160) return null;
    return /^(?:work|products)\/[a-z0-9-]+\.html$/i.test(value) ? value : null;
  }

  function renderPortfolio(items) {
    if (!portfolioGrid || !Array.isArray(items) || !items.length) return;
    const valid = items.slice(0, 12).filter(item =>
      item && typeof item.name === "string" && typeof item.summary === "string" && safeWorkHref(item.href)
    );
    if (!valid.length) return;
    portfolioGrid.replaceChildren();
    valid.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "sh-project-card";
      const top = document.createElement("div");
      top.className = "sh-project-top";
      const category = document.createElement("small");
      category.textContent = String(item.category || "SELECTED WORK").slice(0, 90);
      const status = document.createElement("span");
      const tone = ["owner", "development", "pending"].includes(item.statusTone) ? item.statusTone : "pending";
      status.className = "sh-project-status sh-project-status--" + tone;
      status.textContent = String(item.status || "Status not supplied").slice(0, 80);
      top.append(category, status);
      const heading = document.createElement("h3");
      heading.className = "sh-project-name";
      heading.textContent = String(item.name).slice(0, 80);
      const summary = document.createElement("p");
      summary.className = "sh-project-summary";
      summary.textContent = item.summary.slice(0, 420);
      const evidence = document.createElement("p");
      evidence.className = "sh-project-evidence";
      evidence.textContent = typeof item.evidence === "string" ? item.evidence.slice(0, 420) : "";
      const link = document.createElement("a");
      link.className = "sh-project-link";
      link.href = safeWorkHref(item.href);
      link.textContent = "Read project notes";
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.appendChild(arrow);
      card.append(top, heading, summary, evidence, link);
      portfolioGrid.appendChild(card);
    });
  }

  async function loadContent() {
    try {
      const response = await fetch(CONFIG_URL, { cache: "no-store", credentials: "same-origin" });
      if (!response.ok) throw new Error("Homepage content is unavailable");
      const config = await response.json();
      const incoming = Array.isArray(config.heroSlides) ? config.heroSlides.slice(0, 6) : [];
      if (incoming.length && stage) {
        stage.replaceChildren();
        slides = incoming.map(buildSlide);
        slides.forEach(slide => stage.appendChild(slide));
        initControls();
      }
      renderPortfolio(config.portfolio);
    } catch {
      // The static HTML fallback remains fully usable if the content file cannot load.
    }
  }

  if (carousel && stage) {
    slides = Array.from(stage.querySelectorAll("[data-home-slide]"));
    initControls();
    void loadContent();
  } else {
    void loadContent();
  }
})();