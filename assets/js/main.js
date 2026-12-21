(function () {
  "use strict";

  const FORM_EMAIL = "leminhnhat1326@gmail.com";
  const FORMSUBMIT_AJAX = "https://formsubmit.co/ajax/" + encodeURIComponent(FORM_EMAIL);

  function tr(key, fallback) {
    if (typeof PortfolioI18n !== "undefined" && PortfolioI18n.t) {
      const s = PortfolioI18n.t(key);
      if (s && s !== key) return s;
    }
    return fallback !== undefined ? fallback : key;
  }

  document.documentElement.style.colorScheme = "dark";

  if (typeof PortfolioI18n !== "undefined") {
    PortfolioI18n.initLocale();
  }

  const langSwitchInput = document.getElementById("langSwitchInput");
  const langSwitchCodes = document.querySelectorAll(".lang-switch-code[data-lang]");

  if (langSwitchInput && typeof PortfolioI18n !== "undefined") {
    langSwitchInput.addEventListener("change", () => {
      PortfolioI18n.apply(langSwitchInput.checked ? "vi" : "en");
    });

    langSwitchCodes.forEach((el) => {
      el.addEventListener("click", () => {
        const l = el.getAttribute("data-lang");
        if (l === "en" || l === "vi") {
          PortfolioI18n.apply(l);
        }
      });
    });
  }

  /* Mobile nav */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  const siteHeader = document.getElementById("siteHeader");

  function setNavOpen(open) {
    if (!siteNav || !navToggle) return;
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", tr(open ? "nav.menu.close" : "nav.menu.open"));
    if (siteHeader) siteHeader.classList.toggle("nav-open", open);
    document.body.classList.toggle("nav-open", open);
    const icon = navToggle.querySelector("i");
    if (icon) {
      icon.className = open ? "ph ph-x" : "ph ph-list";
    }
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      setNavOpen(!siteNav.classList.contains("is-open"));
    });
    siteNav.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", () => setNavOpen(false));
    });
    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 560) setNavOpen(false);
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNavOpen(false);
  });
 
  const btnCv = document.getElementById("btnCv");
  if (btnCv) {
    btnCv.addEventListener("click", (e) => {
      e.preventDefault(); // Ngăn chặn hành vi mặc định của nút nếu có
      const cvPath = "assets/cv/CV_FullStack_LeMinhNhat.pdf"; // Đường dẫn tương đối đến file CV
      const link = document.createElement('a');
      link.href = cvPath;
      link.download = 'LeMinhNhat_CV.pdf'; // Tên file sẽ được tải về
      document.body.appendChild(link); // Thêm link vào body để có thể click
      link.click(); // Kích hoạt sự kiện click để tải file
      document.body.removeChild(link); // Xóa link tạm thời sau khi tải
    });
  }

  function escapeHtml(str) {
    if (str == null) return "";
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  /* Contact form — FormSubmit AJAX → email */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const formSubmitBtn = document.getElementById("formSubmitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (formStatus) formStatus.textContent = "";
      const name = document.getElementById("name")?.value?.trim();
      const email = document.getElementById("email")?.value?.trim();
      const message = document.getElementById("message")?.value?.trim();
      if (!name || !email || !message) return;

      const submitSpan = formSubmitBtn?.querySelector("span[data-i18n]");
      const prevBtnText = submitSpan ? submitSpan.textContent : "";
      if (submitSpan) submitSpan.textContent = tr("form.sending");
      if (formSubmitBtn) formSubmitBtn.disabled = true;

      try {
        const res = await fetch(FORMSUBMIT_AJAX, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
            _subject: "Portfolio — tin từ " + name,
            _template: "table",
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false) {
          throw new Error("submit");
        }
        if (formStatus) {
          formStatus.textContent = tr("form.success");
          formStatus.className = "form-status form-status--ok";
        }
        contactForm.reset();
      } catch {
        if (formStatus) {
          formStatus.textContent = tr("form.error");
          formStatus.className = "form-status form-status--err";
        }
      } finally {
        if (formSubmitBtn) formSubmitBtn.disabled = false;
        if (submitSpan) submitSpan.textContent = prevBtnText || tr("form.submit");
      }
    });
  }

  document.addEventListener("localechange", () => {
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }
  });

  const navLinks = document.querySelectorAll(".main-nav a[href^='#']");
  const sections = document.querySelectorAll("section[id]");

  navLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  function setActiveNav() {
    const scrollY = window.scrollY;
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        current = section.getAttribute("id") || "";
      }
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${current}`) {
        link.classList.add("is-active");
      } else {
        link.classList.remove("is-active");
      }
    });
  }

  const revealEls = document.querySelectorAll(".section-reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();

  function markFallback(img, containerSelector) {
    const wrap = img.closest(containerSelector);
    if (!wrap) return;
    
    // Kiểm tra nếu ảnh đã lỗi trước khi script này kịp chạy
    if (img.complete && (img.naturalWidth === 0 || img.naturalHeight === 0)) {
      wrap.classList.add("is-fallback");
    }

    img.addEventListener("error", () => {
      wrap.classList.add("is-fallback");
    });
  }

  document.querySelectorAll(".hero-photo img").forEach((img) => markFallback(img, ".hero-photo"));

  /* Typewriter effect */
  const typewriterElement = document.getElementById("typewriter");
  if (typewriterElement) {
    let index = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeWriter() {
      const text = tr("hero.role", "Fullstack Developer");
      if (!isDeleting && index <= text.length) {
        typewriterElement.textContent = text.substring(0, index);
        index++;
        typingSpeed = 100;
        if (index > text.length) {
          isDeleting = true;
          typingSpeed = 2000; // Pause at the end
        }
      } else if (isDeleting && index >= 0) {
        typewriterElement.textContent = text.substring(0, index);
        index--;
        typingSpeed = 50;
        if (index < 0) {
          isDeleting = false;
          typingSpeed = 500; // Pause before typing again
        }
      }
      setTimeout(typeWriter, typingSpeed);
    }
    setTimeout(typeWriter, 1000);
  }

  /* Particle Cursor Trail */
  const canvas = document.getElementById('cursorTrail');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: mouse.x,
          y: mouse.y,
          size: Math.random() * 4 + 1,
          speedX: Math.random() * 2 - 1,
          speedY: Math.random() * 2 - 1,
          life: 1
        });
      }
    });

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        ctx.fillStyle = `rgba(255, 122, 26, ${p.life * 0.85})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;
        p.size *= 0.95;
        p.life -= 0.02;

        if (p.life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* Scroll Progress Bar */
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* Mouse-tracking Card Spotlight */
  document.addEventListener(
    "mousemove",
    (e) => {
      const card = e.target.closest(".spotlight-card, .repo-card, .cert-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );

  /* Dossier Folder Tabs (Bio / Technical / Soft) */
  const skillToggle = document.getElementById("skillToggle");
  if (skillToggle) {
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

    const activateSkillTab = (panel) => {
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
      const meta = TAB_META[active];
      if (sheetCode) sheetCode.textContent = meta.code;
      if (sheetTitle) {
        sheetTitle.setAttribute("data-i18n", meta.titleKey);
        sheetTitle.textContent = tr(meta.titleKey);
      }
    };

    skillToggle.querySelectorAll(".skill-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.getAttribute("data-panel");
        if (p && TAB_META[p]) activateSkillTab(p);
      });
    });
  }

  /* 1:1 CreativeFiles Interactive Folder Archive */
  const cfArchive = document.getElementById("cfArchive");
  if (cfArchive) {
    const cfTabs = cfArchive.querySelectorAll(".cf-af[data-cf-index]");
    const cfStage = document.getElementById("cfStage");
    const cfImg = document.getElementById("cfStageImg");
    const cfImgBack = document.getElementById("cfStageImgBack");
    const cfFlipScene = document.getElementById("cfFlipScene");
    const cfFlipBadge = document.getElementById("cfFlipBadge");
    const cfFlipLabel = document.getElementById("cfFlipLabel");
    const cfCap = document.getElementById("cfStageCap");
    const cfNum = document.getElementById("cfStageNum");
    const cfTag = document.getElementById("cfStageTag");
    const cfTitle = document.getElementById("cfStageTitle");
    const cfDesc = document.getElementById("cfStageDesc");
    const cfRole = document.getElementById("cfStageRole");
    const cfStack = document.getElementById("cfStageStack");
    const cfYear = document.getElementById("cfStageYear");
    const cfActions = document.getElementById("cfStageActions");

    const CF_PROJECTS = [
      {
        num: "Nº 01 / 04",
        tagKey: "projects.kpi.tag",
        titleKey: "projects.kpi.title",
        descKey: "projects.kpi.desc",
        roleKey: "projects.role.intern",
        stack: "Next.js · FastAPI · PostgreSQL",
        year: "2026",
        img: "assets/images/project-kpi.svg",
        cap: "FIG. 01 — PROJECT & KPI",
        links: [{ href: "https://github.com/markeeai-dev/pm-new", labelKey: "projects.kpi.gh", ghost: false }],
      },
      {
        num: "Nº 02 / 04",
        tagKey: "projects.eventify.tag",
        titleKey: "projects.eventify.title",
        descKey: "projects.eventify.desc",
        roleKey: "projects.role.lead",
        stack: "React · Laravel · Blade",
        year: "2026",
        img: "assets/images/project-eventify.svg",
        cap: "FIG. 02 — EVENTIFY PLATFORM",
        links: [
          { href: "https://github.com/tienlac8805/fe_event_management_system/tree/dev", labelKey: "projects.eventify.fe", ghost: false },
          { href: "https://github.com/tienlac8805/be_event_management_system/tree/dev", labelKey: "projects.eventify.be", ghost: true },
        ],
      },
      {
        num: "Nº 03 / 04",
        tagKey: "projects.foodhub.tag",
        titleKey: "projects.foodhub.title",
        descKey: "repo.desc.FoodHUB",
        roleKey: "projects.role.fullstack",
        stack: "Laravel 10 · Tailwind · MySQL",
        year: "2025",
        img: "assets/images/project-foodhub.jpg",
        cap: "FIG. 03 — FOODHUB",
        links: [{ href: "https://github.com/nhatle26/FoodHUB", labelKey: "projects.kpi.gh", ghost: false }],
      },
      {
        num: "Nº 04 / 04",
        tagKey: "projects.chess3d.tag",
        titleKey: "projects.chess3d.title",
        descKey: "projects.chess3d.desc",
        roleKey: "projects.role.fullstack",
        stack: "Next.js · Three.js · FastAPI",
        year: "2026",
        img: "assets/images/project-chess3d-3d.jpg",
        imgBack: "assets/images/project-chess3d-2d.jpg",
        cap: "FIG. 04 — CHESS3D-ENGINE (3D)",
        capBack: "FIG. 04 — CHESS3D-ENGINE (2D)",
        links: [
          { href: "https://github.com/nhatle26/chess3d-engine", labelKey: "projects.kpi.gh", ghost: false },
          { href: "https://chess3d-engine.vercel.app/", labelKey: "projects.chess3d.live", ghost: true },
        ],
      },
    ];

    let activeIndex = 0;
    let isPhotoFlipped = false;
    let flapTimer = null;

    const updateFlipUi = (item) => {
      const hasFlip = Boolean(item && item.imgBack);
      if (cfFlipScene) {
        cfFlipScene.classList.toggle("is-flippable", hasFlip);
        cfFlipScene.classList.toggle("is-flipped", hasFlip && isPhotoFlipped);
      }
      if (cfFlipBadge) {
        cfFlipBadge.hidden = !hasFlip;
        cfFlipBadge.setAttribute("aria-pressed", String(hasFlip && isPhotoFlipped));
      }
      if (cfFlipLabel && hasFlip) {
        const isVi = (document.documentElement.lang || "en").startsWith("vi");
        cfFlipLabel.textContent = isPhotoFlipped
          ? isVi
            ? "2D · Bấm lật 3D"
            : "2D · Click to flip 3D"
          : isVi
            ? "3D · Bấm lật 2D"
            : "3D · Click to flip 2D";
      }
      if (cfCap && item) {
        cfCap.textContent = hasFlip && isPhotoFlipped && item.capBack ? item.capBack : item.cap;
      }
    };

    const renderCfProject = (idx, animate) => {
      const item = CF_PROJECTS[idx];
      if (!item) return;
      activeIndex = idx;

      isPhotoFlipped = false;

      cfTabs.forEach((tab) => {
        const isOn = Number(tab.dataset.cfIndex) === idx;
        tab.classList.toggle("is-on", isOn);
        tab.setAttribute("aria-selected", String(isOn));
      });

      const applyContent = () => {
        if (cfImg) {
          cfImg.src = item.img;
          cfImg.alt = `${tr(item.titleKey)} preview`;
        }
        if (cfImgBack && item.imgBack) {
          cfImgBack.src = item.imgBack;
          cfImgBack.alt = `${tr(item.titleKey)} 2D preview`;
        }
        updateFlipUi(item);
        if (cfNum) cfNum.textContent = item.num;
        if (cfTag) {
          cfTag.setAttribute("data-i18n", item.tagKey);
          cfTag.textContent = tr(item.tagKey);
        }
        if (cfTitle) {
          cfTitle.setAttribute("data-i18n", item.titleKey);
          cfTitle.textContent = tr(item.titleKey);
        }
        if (cfDesc) {
          cfDesc.setAttribute("data-i18n", item.descKey);
          cfDesc.textContent = tr(item.descKey);
        }
        if (cfRole) {
          cfRole.setAttribute("data-i18n", item.roleKey);
          cfRole.textContent = tr(item.roleKey);
        }
        if (cfStack) cfStack.textContent = item.stack;
        if (cfYear) cfYear.textContent = item.year;
        if (cfActions) {
          cfActions.innerHTML = item.links
            .map(
              (link) =>
                `<a href="${escapeHtml(link.href)}" class="cf-stage-btn${link.ghost ? " cf-stage-btn--ghost" : ""}" target="_blank" rel="noopener noreferrer"><span data-i18n="${escapeHtml(link.labelKey)}">${escapeHtml(tr(link.labelKey))}</span> <span aria-hidden="true">→</span></a>`
            )
            .join("");
        }
      };

      if (animate && cfStage) {
        clearTimeout(flapTimer);
        cfStage.classList.add("is-flipping");
        flapTimer = setTimeout(() => {
          applyContent();
          cfStage.classList.remove("is-flipping");
        }, 180);
      } else {
        applyContent();
      }
    };

    renderCfProject(0, false);

    cfTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.dataset.cfIndex);
        if (idx !== activeIndex) renderCfProject(idx, true);
      });
    });

    if (cfFlipScene) {
      cfFlipScene.addEventListener("click", () => {
        const item = CF_PROJECTS[activeIndex];
        if (!item || !item.imgBack) return;
        isPhotoFlipped = !isPhotoFlipped;
        updateFlipUi(item);
      });
    }

    document.addEventListener("localechange", () => {
      renderCfProject(activeIndex, false);
    });
  }

  /* Animated Stat Counters */
  document.querySelectorAll(".stat-num[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (!Number.isFinite(target) || target <= 0) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = `${target}${suffix}`;
        clearInterval(timer);
      } else {
        el.textContent = `${current}${suffix}`;
      }
    }, 35);
  });

})();
