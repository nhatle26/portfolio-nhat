(function () {
  "use strict";

  /* Dossier Folder Tabs (Bio / Technical / Soft) */
  const skillToggle = document.getElementById("skillToggle");
  const tabBio = document.getElementById("tab-bio");
  const tabTechnical = document.getElementById("tab-technical");
  const tabSoft = document.getElementById("tab-soft");
  const panelBio = document.getElementById("panel-bio");
  const panelTechnical = document.getElementById("panel-technical");
  const panelSoft = document.getElementById("panel-soft");

  const sheetTitle = document.querySelector(".sheet-title");
  const sheetCode = document.getElementById("dossierSheetCode");
  const sheetTools = document.querySelector(".sheet-tools");
  const dossierTags = document.querySelector(".dossier-tags");

  const TAB_META = {
    bio: { titleKey: "about.title", code: "SHEET 01 — BIOGRAPHY" },
    technical: { titleKey: "skills.sheet_title", code: "SHEET 02 — SKILLS" },
    soft: { titleKey: "skills.soft_sheet_title", code: "SHEET 03 — SOFT SKILLS" },
  };

  function syncSheetHeading(panel) {
    const meta = TAB_META[panel] || TAB_META.bio;
    if (sheetCode) sheetCode.textContent = meta.code;
    if (sheetTitle) {
      sheetTitle.setAttribute("data-i18n", meta.titleKey);
      if (typeof PortfolioI18n !== "undefined" && PortfolioI18n.t) {
        sheetTitle.textContent = PortfolioI18n.t(meta.titleKey);
      }
    }
  }

  function activateSkillTab(panel) {
    if (!skillToggle || !tabTechnical || !tabSoft || !panelTechnical || !panelSoft) return;
    const active = TAB_META[panel] ? panel : "bio";
    skillToggle.dataset.active = active;

    [
      [tabBio, panelBio, "bio"],
      [tabTechnical, panelTechnical, "technical"],
      [tabSoft, panelSoft, "soft"],
    ].forEach(([tab, pnl, key]) => {
      const on = key === active;
      if (tab) {
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
      }
      if (pnl) pnl.hidden = !on;
    });

    if (sheetTools) sheetTools.hidden = active !== "technical";
    if (dossierTags) dossierTags.hidden = active === "soft";
    syncSheetHeading(active);
  }

  document.querySelectorAll(".skill-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-panel");
      if (p && TAB_META[p]) activateSkillTab(p);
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
