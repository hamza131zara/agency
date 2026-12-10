(() => {
  "use strict";
  const DATA_URL = "/assets/data/page-experience.json";
  const main = document.querySelector("main[data-page-kind]");
  if (!main) return;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const localHref = value => {
    if (typeof value !== "string" || value.length > 240) return "#contact";
    try {
      const url = new URL(value, window.location.origin);
      return url.origin === window.location.origin && /^https?:$/.test(url.protocol)
        ? url.pathname + url.search + url.hash : "#contact";
    } catch { return "#contact"; }
  };
  const safeHttpsAsset = value => {
    if (typeof value !== "string" || value.length > 2048) return "";
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch { return ""; }
  };
  const textNode = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value || "";
    return node;
  };
  const addPageMedia = (host, content) => {
    const fallback = document.createElement("div");
    fallback.className = "sdc-page-hero-fallback";
    fallback.setAttribute("aria-hidden", "true");
    const logo = document.createElement("img");
    logo.src = "/assets/brand/sdc-logo.webp";
    logo.alt = "";
    logo.width = 512;
    logo.height = 578;
    fallback.appendChild(logo);
    host.appendChild(fallback);

    const imageUrl = typeof content.heroImageUrl === "string" ? content.heroImageUrl.trim() : "";
    const videoUrl = typeof content.heroVideoUrl === "string" ? content.heroVideoUrl.trim() : "";
    const safe = value => {
      try {
        const url = new URL(value, window.location.origin);
        const localAsset = url.origin === window.location.origin && url.pathname.startsWith("/assets/");
        const remoteAsset = url.protocol === "https:" && !url.username && !url.password;
        return localAsset || remoteAsset ? url.href : "";
      } catch { return ""; }
    };
    if (safe(imageUrl)) {
      const image = document.createElement("img");
      image.className = "sdc-page-hero-image";
      image.src = safe(imageUrl);
      image.alt = content.heroAlt || "";
      image.loading = "eager";
      image.decoding = "async";
      if (imageUrl.startsWith("/assets/images/sdc-photo-atlas")) {
        const atlasIndex = Math.max(0, Math.min(9, Number(content.heroImageIndex) || 0));
        image.style.width = "200%";
        image.style.height = "500%";
        image.style.maxWidth = "none";
        image.style.right = "auto";
        image.style.bottom = "auto";
        image.style.objectFit = "fill";
        image.style.transform = "translate(" + (atlasIndex % 2 ? "-50%" : "0") + ",-" + (Math.floor(atlasIndex / 2) * 20) + "%)";
      }
      image.addEventListener("load", () => image.classList.add("is-ready"), { once: true });
      host.appendChild(image);
      if (content.heroImageNote) {
        const note = document.createElement("small");
        note.className = "sdc-page-hero-image-note";
        note.textContent = String(content.heroImageNote).slice(0, 90);
        host.appendChild(note);
      }
      if (safe(videoUrl) && !reduceMotion) {
        const video = document.createElement("video");
        video.className = "sdc-page-hero-video";
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.src = safe(videoUrl);
        video.addEventListener("canplay", () => {
          const play = video.play();
          if (play && typeof play.then === "function") {
            play.then(() => {
              video.classList.add("is-ready");
              image.classList.add("is-replaced");
            }).catch(() => undefined);
          }
        }, { once: true });
        host.appendChild(video);
      }
    }
  };

  const buildPageHero = (kind, page) => {
    const hero = document.createElement("section");
    hero.className = "sdc-managed-page-hero";
    hero.setAttribute("aria-labelledby", "sdc-managed-page-title");
    addPageMedia(hero, page);

    const scrim = document.createElement("div");
    scrim.className = "sdc-page-hero-scrim";
    scrim.setAttribute("aria-hidden", "true");
    const content = document.createElement("div");
    content.className = "sdc-page-hero-content";
    const eyebrow = textNode("p", "sdc-page-hero-eyebrow", kind === "project" ? ((page.title || "PROJECT") + " / " + (page.eyebrow || "PROJECT RECORD")) : (page.eyebrow || "SDC / SERVICES"));
    const title = textNode("h1", "", page.heading || page.title);
    title.id = "sdc-managed-page-title";
    const lead = textNode("p", "sdc-page-hero-lead", page.lead || page.description);
    const actions = document.createElement("div");
    actions.className = "sdc-page-hero-actions";
    const primary = document.createElement("a");
    primary.className = "sdc-page-hero-primary";
    primary.href = kind === "project" ? "#project-details" : localHref(page.primaryHref || "../contact.html?service=" + encodeURIComponent(({ "Software & Web": "Software & website development", "AI & Data": "AI, LLM & intelligent automation", "Design & Content": "Graphic design & creative services", "Growth & Ads": "Digital marketing & growth", "E-commerce & VA": "E-commerce & marketplace operations", "Blockchain & Web3": "Blockchain & Web3" }[page.category] || page.title)));
    primary.textContent = kind === "project" ? "Explore project details" : "Discuss this service";
    const secondary = document.createElement("a");
    secondary.className = "sdc-page-hero-secondary";
    secondary.href = kind === "project" ? "../contact.html" : "../brief-builder.html";
    secondary.textContent = kind === "project" ? "Discuss a similar project" : "Build a project brief";
    actions.append(primary, secondary);
    const breadcrumb = document.createElement("nav");
    breadcrumb.className = "breadcrumb sdc-page-breadcrumb";
    breadcrumb.setAttribute("aria-label", "Breadcrumb");
    const home = document.createElement("a");
    home.href = "../index.html";
    home.textContent = "Home";
    const dividerOne = document.createElement("span");
    dividerOne.textContent = "/";
    const parent = document.createElement("a");
    parent.href = kind === "project" ? "../work.html" : "../services.html";
    parent.textContent = kind === "project" ? "Work" : "Services";
    const dividerTwo = document.createElement("span");
    dividerTwo.textContent = "/";
    const current = document.createElement("span");
    current.setAttribute("aria-current", "page");
    current.textContent = page.title || page.heading || "Overview";
    breadcrumb.append(home, dividerOne, parent, dividerTwo, current);
    content.append(breadcrumb, eyebrow, title, lead, actions);
    hero.append(scrim, content);
    return hero;
  };

  const buildResponsivePreviews = project => {
    const entries = ["desktop", "tablet", "mobile"].filter(device => {
      const value = project.responsivePreviews?.[device];
      return Boolean(safeHttpsAsset(value));
    });
    if (!entries.length) return null;
    const section = document.createElement("section");
    section.className = "sdc-responsive-previews";
    section.id = "responsive-previews";
    section.append(textNode("p", "sdc-page-section-kicker", "RESPONSIVE PRODUCT PREVIEW"));
    section.append(textNode("h2", "", "Designed for every screen."));
    const grid = document.createElement("div");
    grid.className = "sdc-responsive-preview-grid";
    entries.forEach(device => {
      const figure = document.createElement("figure");
      figure.className = "sdc-responsive-preview sdc-responsive-preview-" + device;
      const image = document.createElement("img");
      image.src = safeHttpsAsset(project.responsivePreviews[device]);
      image.alt = project.previewAlt?.[device] || project.title + " " + device + " interface";
      image.loading = "lazy";
      image.decoding = "async";
      const caption = textNode("figcaption", "", device.charAt(0).toUpperCase() + device.slice(1) + " view");
      figure.append(image, caption);
      grid.appendChild(figure);
    });
    section.appendChild(grid);
    return section;
  };

  const buildTechnologyCarousel = project => {
    const technologies = Array.isArray(project.technologies)
      ? project.technologies.filter(value => typeof value === "string" && value.trim()).slice(0, 18)
      : [];
    if (!technologies.length) return null;
    const section = document.createElement("section");
    section.className = "sdc-tech-carousel";
    section.setAttribute("aria-label", "Verified technology signals");
    section.append(textNode("p", "sdc-page-section-kicker", "DRIVEN BY THE PROJECT'S TECHNOLOGY"));
    section.append(textNode("h2", "", "Technologies behind this project"));
    const rowOne = document.createElement("div");
    rowOne.className = "sdc-tech-track sdc-tech-track-forward";
    const rowTwo = document.createElement("div");
    rowTwo.className = "sdc-tech-track sdc-tech-track-reverse";
    [rowOne, rowTwo].forEach((track, rowIndex) => {
      const values = rowIndex === 0 ? technologies : technologies.slice().reverse();
      const repeated = values.concat(values, values);
      repeated.forEach((name, index) => {
        const card = document.createElement("div");
        card.className = "sdc-tech-card";
        card.setAttribute("aria-hidden", String(index >= values.length));
        const mark = textNode("strong", "sdc-tech-mark", name.split(/[ .-]/).map(part => part[0]).join("").slice(0, 3).toUpperCase());
        const label = textNode("span", "", name);
        card.append(mark, label);
        track.appendChild(card);
      });
    });
    section.append(rowOne, rowTwo);
    return section;
  };

  const renderManagedServiceContent = (mainNode, page) => {
    const root = mainNode.querySelector(".sdc-managed-service-content");
    if (!root) return;
    const overview = root.querySelector(".sdc-managed-service-overview");
    if (overview) {
      const title = overview.querySelector("h2");
      const paragraph = overview.querySelector("p:not(.eyebrow)");
      setManagedText(title, (page.title || "Service") + " — scope and delivery.");
      setManagedText(paragraph, page.description || page.lead || "");
    }
    const list = root.querySelector(".sdc-managed-service-panel ul");
    if (list && Array.isArray(page.deliverables)) {
      list.replaceChildren();
      page.deliverables.forEach(value => {
        const item = document.createElement("li");
        item.textContent = value;
        list.appendChild(item);
      });
    }
    const related = root.querySelector(".sdc-managed-related ul");
    if (related && Array.isArray(page.related)) {
      related.replaceChildren();
      page.related.forEach(slug => {
        const target = window.sdcPageExperienceData?.servicePages?.find(entry => entry.slug === slug);
        if (!target) return;
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = target.slug + ".html";
        link.textContent = target.title + "";
        item.appendChild(link);
        related.appendChild(item);
      });
    }
    const faq = mainNode.querySelector(".sdc-managed-service-faq");
    if (faq && Array.isArray(page.questions)) {
      faq.querySelectorAll("details").forEach(node => node.remove());
      page.questions.forEach(([question, answer]) => {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = question;
        const marker = document.createElement("span");
        marker.setAttribute("aria-hidden", "true");
        marker.textContent = "+";
        summary.appendChild(marker);
        const response = document.createElement("p");
        response.textContent = answer;
        details.append(summary, response);
        faq.appendChild(details);
      });
    }
  };

  const setManagedText = (node, value) => {
    if (node && typeof value === "string") node.textContent = value;
  };

  const renderServiceDirectory = data => {
    const host = document.querySelector("[data-service-directory]");
    if (!host || !Array.isArray(data.servicePages)) return;
    const visiblePages = data.servicePages.filter(page => page.visibleInDirectory !== false);
    const groups = ["All services", ...new Set(visiblePages.map(page => page.category).filter(value => typeof value === "string" && value.trim()))];
    host.replaceChildren();
    const heading = document.createElement("div");
    heading.className = "sdc-service-directory-heading";
    heading.append(textNode("p", "eyebrow", "02 / SERVICE SUB-CATEGORIES"));
    heading.append(textNode("h2", "", "Find the discipline that fits the work."));
    heading.append(textNode("p", "", "Browse focused service pages by category. Each page explains the scope, deliverables and next step."));
    const filters = document.createElement("div");
    filters.className = "sdc-service-filters";
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", "Filter services by category");
    const grid = document.createElement("div");
    grid.className = "sdc-service-directory-grid";
    const cards = visiblePages.map(page => {
      const card = document.createElement("a");
      card.className = "sdc-service-directory-card";
      card.href = "/services/" + page.slug + ".html";
      card.dataset.serviceCategory = page.category;
      card.append(textNode("small", "", page.category.toUpperCase()));
      card.append(textNode("h3", "", page.title));
      card.append(textNode("p", "", page.lead || page.description));
      card.append(textNode("span", "", "Explore service"));
      grid.appendChild(card);
      return card;
    });
    const applyFilter = selected => {
      cards.forEach(card => {
        card.hidden = selected !== "All services" && card.dataset.serviceCategory !== selected;
      });
      filters.querySelectorAll("button").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
      });
    };
    groups.forEach(group => {
      const exists = group === "All services" || visiblePages.some(page => page.category === group);
      if (!exists) return;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = group;
      button.dataset.filter = group;
      button.setAttribute("aria-pressed", String(group === "All services"));
      button.addEventListener("click", () => applyFilter(group));
      filters.appendChild(button);
    });
    host.append(heading, filters, grid);
  };

  fetch(DATA_URL, { cache: "no-cache", credentials: "same-origin" })
    .then(response => {
      if (!response.ok) throw new Error("Page content registry is unavailable.");
      return response.json();
    })
    .then(data => {
      const kind = main.dataset.pageKind;
      const slug = main.dataset.pageSlug;
      if (kind === "service-index") {
        const page = data.serviceIndex;
        if (page) {
          const hero = buildPageHero("service", page);
          hero.classList.add("sdc-service-index-hero");
          main.prepend(hero);
          main.querySelector(".subpage-hero")?.remove();
        }
        renderServiceDirectory(data);
        return;
      }
      const page = kind === "project"
        ? data.projects?.find(item => item.slug === slug)
        : data.servicePages?.find(item => item.slug === slug);
      if (!page) return;
      window.sdcPageExperienceData = data;
      main.prepend(buildPageHero(kind, page));
      if (kind === "service") renderManagedServiceContent(main, page);
      const oldHero = main.querySelector(".service-detail-hero, .subpage-hero");
      if (oldHero) oldHero.remove();
      main.querySelector("h1.sdc-page-static-title")?.remove();

      if (kind === "project") {
        const previews = buildResponsivePreviews(page);
        if (previews) {
          const target = main.querySelector(".case-study-grid, .project-evidence-panel, .project-detail-body");
          if (target) target.before(previews);
          else main.appendChild(previews);
        }
        const technologies = buildTechnologyCarousel(page);
        if (technologies) {
          const callout = main.querySelector(".callout-band");
          if (callout) callout.before(technologies);
          else main.appendChild(technologies);
        }
      }
    })
    .catch(() => {
      // Existing page headings and content remain readable if the page-content registry is unavailable.
    });
})();
