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
  const portfolioProgress = document.querySelector("#sh-project-progress");
  const aboutSection = document.querySelector(".sh-about-section");
  const serviceGrid = document.querySelector("[data-home-services-grid]");
  const capabilityRibbon = document.querySelector(".sh-capability-ribbon");
  const capabilityTrack = document.querySelector("[data-capability-track]");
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

  function setPhotoBackground(node, source, fallback) {
    if (!node) return;
    const fallbackUrl = safeMediaUrl(fallback || "");
    const photoUrl = safeMediaUrl(source || "");
    const apply = url => {
      if (!url) return;
      node.style.backgroundImage = "url(" + JSON.stringify(url) + ")";
      node.style.backgroundSize = "cover";
      node.style.backgroundPosition = "center";
      node.style.backgroundRepeat = "no-repeat";
    };

    // Keep an immediate local visual in place while the remote photograph loads.
    apply(fallbackUrl || photoUrl);
    if (!photoUrl || photoUrl === fallbackUrl) return;

    const probe = new Image();
    probe.decoding = "async";
    probe.onload = () => apply(photoUrl);
    probe.onerror = () => {};
    probe.src = photoUrl;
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
      if (Number.isInteger(media?.imageIndex)) {
        const atlasIndex = Math.max(0, Math.min(9, Number(media.imageIndex)));
        image.style.width = "200%";
        image.style.height = "500%";
        image.style.maxWidth = "none";
        image.style.right = "auto";
        image.style.bottom = "auto";
        image.style.objectFit = "fill";
        image.style.transform = "translate(" + (atlasIndex % 2 ? "-50%" : "0") + ",-" + (Math.floor(atlasIndex / 2) * 20) + "%)";
      } else {
        image.style.width = "100%";
        image.style.height = "100%";
        image.style.maxWidth = "100%";
        image.style.right = "0";
        image.style.bottom = "0";
        image.style.objectFit = "cover";
        image.style.transform = "none";
      }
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

  function renderAboutSection(config) {
    if (!aboutSection || !config || typeof config !== "object") return;
    if (config.enabled === false) {
      aboutSection.hidden = true;
      return;
    }
    aboutSection.hidden = false;

    const eyebrow = aboutSection.querySelector("[data-home-about-eyebrow]");
    if (eyebrow && typeof config.eyebrow === "string") {
      const parts = config.eyebrow.split("/");
      const number = document.createElement("span");
      number.textContent = (parts.shift() || "00").trim();
      eyebrow.replaceChildren(number, document.createTextNode(" " + parts.join("/").trim()));
    }

    const title = aboutSection.querySelector("[data-home-about-heading]");
    const highlight = aboutSection.querySelector("[data-home-about-highlight]");
    if (title && typeof config.heading === "string") {
      if (highlight) {
        highlight.textContent = typeof config.highlight === "string" ? config.highlight : "";
        title.replaceChildren(document.createTextNode(config.heading.trim() + " "), highlight);
      } else {
        setText(title, config.heading);
      }
    }
    setText(aboutSection.querySelector("[data-home-about-lead]"), config.lead);
    setText(aboutSection.querySelector("[data-home-about-body]"), config.body);
    setText(aboutSection.querySelector("[data-home-about-gallery-note]"), config.galleryNote);
    if (Array.isArray(config.galleryImages)) {
      aboutSection.querySelectorAll(".sh-about-photo").forEach((tile, index) => {
        const photo = config.galleryImages[index];
        const url = safeMediaUrl(typeof photo === "string" ? photo : photo?.url || "");
        if (url) {
          tile.style.backgroundImage = "url(" + JSON.stringify(url) + ")";
          tile.style.backgroundSize = "cover";
          tile.style.backgroundPosition = "center";
          if (typeof photo?.alt === "string") tile.setAttribute("aria-label", photo.alt.slice(0, 180));
        }
      });
    }

    const principles = aboutSection.querySelector("[data-home-about-principles]");
    if (principles && Array.isArray(config.principles)) {
      const fragment = document.createDocumentFragment();
      config.principles.slice(0, 5).forEach((item, index) => {
        if (!item || typeof item.title !== "string" || typeof item.description !== "string") return;
        const row = document.createElement("div");
        const number = document.createElement("span");
        number.textContent = String(item.number || String(index + 1).padStart(2, "0")).slice(0, 4);
        const copy = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = item.title.slice(0, 100);
        const description = document.createElement("small");
        description.textContent = item.description.slice(0, 220);
        copy.append(title, description);
        row.append(number, copy);
        fragment.appendChild(row);
      });
      principles.replaceChildren(fragment);
    }

    const cta = aboutSection.querySelector("[data-home-about-cta]");
    if (cta) {
      const label = typeof config.ctaLabel === "string" ? config.ctaLabel.trim().slice(0, 64) : "";
      if (label) {
        cta.hidden = false;
        cta.textContent = label;
        cta.href = safeInternalHref(config.ctaHref || "approach.html");
      } else {
        cta.hidden = true;
      }
    }
  }

  function renderServicesSection(config) {
    const section = document.querySelector(".sh-home-services");
    if (!section || !config || typeof config !== "object") return;
    if (config.enabled === false) {
      section.hidden = true;
      return;
    }
    section.hidden = false;

    const eyebrow = section.querySelector("[data-home-services-eyebrow]");
    if (eyebrow && typeof config.eyebrow === "string") {
      const parts = config.eyebrow.split("/");
      const number = document.createElement("span");
      number.textContent = (parts.shift() || "01").trim();
      eyebrow.replaceChildren(number, document.createTextNode(" " + parts.join("/").trim()));
    }

    const title = section.querySelector("[data-home-services-heading]");
    const highlight = section.querySelector("[data-home-services-highlight]");
    if (title && typeof config.heading === "string") {
      if (highlight) {
        highlight.textContent = typeof config.highlight === "string" ? config.highlight : "";
        title.replaceChildren(document.createTextNode(config.heading.trim() + " "), document.createElement("br"), highlight);
      } else {
        setText(title, config.heading);
      }
    }
    setText(section.querySelector("[data-home-services-intro]"), config.intro);
  }

  function renderServiceCards(items) {
    if (!serviceGrid || !Array.isArray(items)) return;
    const fragment = document.createDocumentFragment();

    items.slice(0, 12).forEach(item => {
      if (!item || item.enabled === false || typeof item.title !== "string" ||
          typeof item.description !== "string" || !item.title.trim()) return;

      const card = document.createElement("a");
      card.className = "sh-service-card";
      card.href = safeInternalHref(item.href || "services.html");

      const serviceArtwork = {
        software: "/assets/images/services/software.svg",
        ai: "/assets/images/services/ai.svg",
        blockchain: "/assets/images/services/blockchain.svg",
        design: "/assets/images/services/design.svg",
        growth: "/assets/images/services/growth.svg",
        commerce: "/assets/images/services/ecommerce.svg"
      };
      const image = document.createElement("span");
      image.className = "sh-service-card-image";
      image.setAttribute("aria-hidden", "true");
      setPhotoBackground(image, item.imageUrl || "", serviceArtwork[item.id] || serviceArtwork.software);
      card.appendChild(image);

      const eyebrow = document.createElement("small");
      eyebrow.textContent = String(item.eyebrow || "SDC SERVICE").slice(0, 80);

      const copy = document.createElement("div");
      copy.className = "sh-service-card-copy";
      const title = document.createElement("h3");
      title.textContent = item.title.slice(0, 120);
      const description = document.createElement("p");
      description.textContent = item.description.slice(0, 300);
      const detail = document.createElement("span");
      detail.className = "sh-service-detail";
      detail.textContent = String(item.detail || "Explore service").slice(0, 80);
      copy.append(title, description, detail);
      card.append(eyebrow, copy);
      fragment.appendChild(card);
    });

    serviceGrid.replaceChildren(fragment);
  }

  function renderCapabilityRibbon(config) {
    if (!capabilityRibbon || !capabilityTrack || !config || typeof config !== "object") return;
    if (config.enabled === false) {
      capabilityRibbon.hidden = true;
      return;
    }
    const items = Array.isArray(config.items)
      ? config.items.filter(item => item && typeof item.label === "string" && item.label.trim()).slice(0, 16)
      : [];
    if (!items.length) {
      capabilityRibbon.hidden = true;
      return;
    }
    capabilityRibbon.hidden = false;

    const duration = Number(config.durationSeconds);
    const safeDuration = Number.isFinite(duration) ? Math.min(120, Math.max(20, duration)) : 44;
    capabilityTrack.style.setProperty("--sh-ribbon-duration", safeDuration + "s");

    const createGroup = (decorative = false) => {
      const group = document.createElement("div");
      group.className = "sh-capability-ribbon-group";
      if (decorative) group.setAttribute("aria-hidden", "true");
      items.forEach(item => {
        const text = document.createElement("span");
        if (typeof item.value === "string" && item.value.trim()) {
          const value = document.createElement("strong");
          value.textContent = item.value.slice(0, 8);
          text.append(value, document.createTextNode(" "));
        }
        text.appendChild(document.createTextNode(item.label.slice(0, 110)));
        group.appendChild(text);

        const flower = document.createElement("i");
        flower.setAttribute("aria-hidden", "true");
        flower.textContent = "✳";
        group.appendChild(flower);
      });
      return group;
    };

    capabilityTrack.replaceChildren(createGroup(false), createGroup(true));
  }

  function renderHomepageSections(config) {
    renderAboutSection(config?.about);
    renderServicesSection(config?.servicesSection);
    renderServiceCards(config?.serviceCards);
    renderCapabilityRibbon(config?.capabilityRibbon);
  }

  function renderPortfolio(items) {
    if (!portfolioGrid || !portfolioProgress || !Array.isArray(items) || !items.length) return;
    const valid = items.slice(0, 5).filter(item =>
      item && typeof item.name === "string" &&
      typeof item.summary === "string" &&
      /^(?:work|products)\/[a-z0-9-]+\.html$/i.test(item.href || "")
    );
    if (!valid.length) return;

    const fragment = document.createDocumentFragment();
    const projectArtwork = {
      strideto: "/assets/images/portfolio/strideto.svg",
      regexlab: "/assets/images/portfolio/regexlab.svg",
      jotjson: "/assets/images/portfolio/jotjson.svg",
      "siteintel-pulse": "/assets/images/portfolio/siteintel.svg",
      "free-ai-mixer": "/assets/images/portfolio/freeaimixer.svg"
    };
    const progressFragment = document.createDocumentFragment();

    valid.forEach((item, index) => {
      const slug = String(item.id || item.name).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
      const fallbackArtwork = projectArtwork[slug] || projectArtwork.strideto;
      const artwork = safeMediaUrl(item.visualUrl || "");
      const stage = document.createElement("section");
      stage.className = "sh-project-stage";
      stage.id = "project-slide-" + slug;
      stage.dataset.projectSlide = slug;
      stage.dataset.projectIndex = String(index);
      stage.style.setProperty("--project-art", 'url("' + fallbackArtwork + '")');
      if (artwork && artwork !== fallbackArtwork) {
        const stagePhoto = new Image();
        stagePhoto.decoding = "async";
        stagePhoto.onload = () => stage.style.setProperty("--project-art", 'url("' + artwork + '")');
        stagePhoto.onerror = () => {};
        stagePhoto.src = artwork;
      }
      stage.setAttribute("aria-label", item.name + " project feature");

      const panel = document.createElement("article");
      panel.className = "sh-project-panel sh-project-card";

      const copy = document.createElement("div");
      copy.className = "sh-project-copy";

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

      const technologies = document.createElement("div");
      technologies.className = "sh-project-tech";
      const tags = Array.isArray(item.technologies)
        ? item.technologies.filter(tag => typeof tag === "string" && tag.trim()).slice(0, 8)
        : [];
      tags.forEach(tag => {
        const chip = document.createElement("span");
        chip.textContent = tag.slice(0, 36);
        technologies.appendChild(chip);
      });

      const link = document.createElement("a");
      link.className = "sh-project-link";
      link.href = item.href;
      link.textContent = "View project details";

      copy.append(top, title, summary);
      if (evidence.textContent) copy.appendChild(evidence);
      if (tags.length) copy.appendChild(technologies);
      copy.appendChild(link);

      const visual = document.createElement("div");
      visual.className = "sh-project-visual";
      const art = document.createElement("div");
      art.className = "sh-project-visual-image";
      art.setAttribute("role", "img");
      art.setAttribute("aria-label", String(item.visualAlt || ("Representative stock imagery illustrating " + String(item.name).slice(0, 80) + "; not a product screenshot")).slice(0, 220));
      setPhotoBackground(art, artwork, fallbackArtwork);
      visual.appendChild(art);

      panel.append(copy, visual);

      const count = document.createElement("span");
      count.className = "sh-project-count";
      count.textContent = String(index + 1).padStart(2, "0") + " / " + String(valid.length).padStart(2, "0");
      stage.append(count, panel);
      fragment.appendChild(stage);

      const progressButton = document.createElement("button");
      progressButton.type = "button";
      progressButton.dataset.projectTarget = slug;
      progressButton.dataset.projectIndex = String(index);
      const number = String(index + 1).padStart(2, "0");
      progressButton.textContent = number;
      progressButton.setAttribute("aria-label", number + " " + String(item.name).slice(0, 80));
      progressButton.setAttribute("aria-controls", stage.id);
      progressButton.setAttribute("aria-current", index === 0 ? "true" : "false");
      progressFragment.appendChild(progressButton);
    });

    portfolioGrid.replaceChildren(fragment);
    portfolioProgress.replaceChildren(progressFragment);

    const stages = Array.from(portfolioGrid.querySelectorAll("[data-project-slide]"));
    const allButtons = Array.from(portfolioProgress.querySelectorAll("[data-project-target]"));
    const setActive = slug => {
      stages.forEach(stage => stage.classList.toggle("is-active", stage.dataset.projectSlide === slug));
      allButtons.forEach(button => {
        button.setAttribute("aria-current", button.dataset.projectTarget === slug ? "true" : "false");
      });
    };

    allButtons.forEach(button => {
      button.addEventListener("click", () => {
        const target = portfolioGrid.querySelector("#project-slide-" + button.dataset.projectTarget);
        if (!target) return;
        portfolioGrid.scrollTo({
          top: target.offsetTop,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
        setActive(button.dataset.projectTarget);
      });
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.dataset.projectSlide);
      }, {
        root: portfolioGrid,
        threshold: [0.35, 0.55, 0.75],
        rootMargin: "-5% 0px -5% 0px"
      });
      stages.forEach(stage => observer.observe(stage));
    }

    if (stages[0]) setActive(stages[0].dataset.projectSlide);
  }

  async function loadContent() {
    try {
      const response = await fetch(DATA_URL, { cache: "no-store", credentials: "same-origin" });
      if (!response.ok) throw new Error("Homepage content could not be loaded.");
      const config = await response.json();
      renderHomepageSections(config);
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