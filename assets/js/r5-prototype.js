(() => {
  "use strict";
  document.documentElement.classList.add("r5-js");
  const menuToggle = document.querySelector(".r5-menu-toggle");
  const primaryNav = document.querySelector("#r5-primary-nav");

  function closeMenu(returnFocus) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
    if (returnFocus) menuToggle.focus();
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      primaryNav.classList.toggle("is-open", !isOpen);
      if (!isOpen) primaryNav.querySelector("a")?.focus();
    });
    primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMenu(false)));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu(true);
    });
    document.addEventListener("click", event => {
      if (menuToggle.getAttribute("aria-expanded") === "true" && !primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu(false);
    });
  }

  const filterButtons = Array.from(document.querySelectorAll("[data-work-filter]"));
  const workCards = Array.from(document.querySelectorAll("[data-work-card]"));
  const resultCount = document.querySelector("#r5-work-result-count");
  function applyWorkFilter(filter) {
    let visibleCount = 0;
    workCards.forEach(card => {
      const visible = filter === "all" || card.dataset.workState === filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    filterButtons.forEach(button => {
      const active = button.dataset.workFilter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (resultCount) resultCount.textContent = filter === "all"
      ? "Showing all " + visibleCount + " project records."
      : "Showing " + visibleCount + " of " + workCards.length + " project records.";
  }
  filterButtons.forEach(button => button.addEventListener("click", () => applyWorkFilter(button.dataset.workFilter || "all")));

  const dialog = document.querySelector("#r5-project-dialog");
  const dialogClose = document.querySelector("#r5-dialog-close");
  const dialogTitle = document.querySelector("#r5-dialog-title");
  const dialogStatus = document.querySelector("#r5-dialog-status");
  const dialogSummary = document.querySelector("#r5-dialog-summary");
  const dialogBoundary = document.querySelector("#r5-dialog-boundary");
  const dialogDetailLink = document.querySelector("#r5-dialog-detail-link");
  let activePreviewTrigger = null;
  function closeProjectDialog() { if (dialog && dialog.open) dialog.close(); }

  document.querySelectorAll("[data-preview-trigger]").forEach(trigger => {
    trigger.addEventListener("click", () => {
      if (!dialog || typeof dialog.showModal !== "function") return;
      activePreviewTrigger = trigger;
      if (dialogTitle) dialogTitle.textContent = trigger.dataset.title || "Project preview";
      if (dialogStatus) dialogStatus.textContent = trigger.dataset.status || "Status not supplied";
      if (dialogSummary) dialogSummary.textContent = trigger.dataset.summary || "No summary is available.";
      if (dialogBoundary) dialogBoundary.textContent = trigger.dataset.boundary || "No further evidence note is available.";
      if (dialogDetailLink) dialogDetailLink.href = trigger.dataset.detailHref || "work.html";
      dialog.showModal();
      dialogClose?.focus();
    });
  });
  dialogClose?.addEventListener("click", closeProjectDialog);
  dialog?.addEventListener("click", event => { if (event.target === dialog) closeProjectDialog(); });
  dialog?.addEventListener("close", () => {
    if (activePreviewTrigger && activePreviewTrigger.isConnected) activePreviewTrigger.focus();
    activePreviewTrigger = null;
  });

  const year = document.querySelector("#r5-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealNodes = document.querySelectorAll(".r5-section-heading,.r5-service-card,.r5-work-card,.r5-product-status,.r5-approach-list article,.r5-contact-inner");
    if (revealNodes.length) {
      document.documentElement.classList.add("r5-motion-ready");
      revealNodes.forEach(node => node.setAttribute("data-reveal", ""));
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      revealNodes.forEach(node => observer.observe(node));
    }
  }
})();