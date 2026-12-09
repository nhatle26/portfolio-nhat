(function () {
  "use strict";

  /* Dossier Folder Tabs */
  const skillToggle = document.getElementById("skillToggle");
  const tabTechnical = document.getElementById("tab-technical");
  const tabSoft = document.getElementById("tab-soft");
  const panelTechnical = document.getElementById("panel-technical");
  const panelSoft = document.getElementById("panel-soft");

  const sheetTitle = document.querySelector(".sheet-title");
  const sheetTools = document.querySelector(".sheet-tools");
  const dossierTags = document.querySelector(".dossier-tags");

  function syncSheetHeading(isTech) {
    if (!sheetTitle) return;
    const key = isTech ? "skills.sheet_title" : "skills.soft_sheet_title";
    sheetTitle.setAttribute("data-i18n", key);
    if (typeof PortfolioI18n !== "undefined" && PortfolioI18n.t) {
      sheetTitle.textContent = PortfolioI18n.t(key);
    }
  }

  function activateSkillTab(panel) {
    if (!skillToggle || !tabTechnical || !tabSoft || !panelTechnical || !panelSoft) return;
    const isTech = panel === "technical";
    skillToggle.dataset.active = isTech ? "technical" : "soft";
    tabTechnical.classList.toggle("is-active", isTech);
    tabSoft.classList.toggle("is-active", !isTech);
    tabTechnical.setAttribute("aria-selected", String(isTech));
    tabSoft.setAttribute("aria-selected", String(!isTech));
    panelTechnical.hidden = !isTech;
    panelSoft.hidden = isTech;
    if (sheetTools) sheetTools.hidden = !isTech;
    if (dossierTags) dossierTags.hidden = !isTech;
    syncSheetHeading(isTech);
  }

  document.querySelectorAll(".skill-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-panel");
      if (p === "technical" || p === "soft") activateSkillTab(p);
    });
  });

  /* Shuffle soft skills once per page load, then mirror the order for a seamless loop. */
  document.querySelectorAll(".skill-marquee-track").forEach((track) => {
    const groups = track.querySelectorAll(".skill-marquee-group");
    const primaryGroup = groups[0];
    if (!primaryGroup) return;

    const skills = Array.from(primaryGroup.children);
    for (let i = skills.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [skills[i], skills[j]] = [skills[j], skills[i]];
    }
    skills.forEach((skill) => primaryGroup.appendChild(skill));

    const duplicateGroup = groups[1];
    if (duplicateGroup) {
      duplicateGroup.replaceChildren(...skills.map((skill) => skill.cloneNode(true)));
    }
  });
  /* Seamless Infinite Right-to-Left Marquee */
  const marqueeTracks = Array.from(document.querySelectorAll(".skill-marquee-track")).map((track) => {
    const firstGroup = track.querySelector(".skill-marquee-group");
    return {
      el: track,
      group: firstGroup,
      container: track.closest(".skill-marquee"),
      offset: 0,
      speed: track.classList.contains("skill-marquee-track--slow") ? 30 : 40,
      paused: false,
    };
  });

  marqueeTracks.forEach((item) => {
    if (!item.container) return;
    item.container.addEventListener("mouseenter", () => {
      item.paused = true;
    });
    item.container.addEventListener("mouseleave", () => {
      item.paused = false;
    });
  });

  if (marqueeTracks.length > 0) {
    let lastTime = performance.now();
    const tickMarquee = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      marqueeTracks.forEach((item) => {
        if (item.paused) return;
        const wrapWidth = item.group ? item.group.offsetWidth : item.el.scrollWidth / 2;
        if (wrapWidth <= 0) return;

        item.offset += item.speed * dt;
        if (item.offset >= wrapWidth) {
          item.offset -= wrapWidth;
        }
        item.el.style.transform = `translate3d(${-item.offset.toFixed(2)}px, 0, 0)`;
      });

      requestAnimationFrame(tickMarquee);
    };
    requestAnimationFrame(tickMarquee);
  }
})();
