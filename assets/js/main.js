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

  const langDropdown = document.getElementById("langDropdown");
  const langDropdownTrigger = document.getElementById("langDropdownTrigger");
  const langDropdownPanel = document.getElementById("langDropdownPanel");
  const langDropdownItems = document.querySelectorAll(".lang-dropdown-item");

  function setLangDropdownOpen(open) {
    if (!langDropdown || !langDropdownTrigger || !langDropdownPanel) return;
    langDropdown.classList.toggle("is-open", open);
    langDropdownPanel.hidden = !open;
    langDropdownTrigger.setAttribute("aria-expanded", String(open));
  }

  if (langDropdownTrigger && langDropdownPanel && typeof PortfolioI18n !== "undefined") {
    langDropdownTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const next = !langDropdown.classList.contains("is-open");
      setLangDropdownOpen(next);
    });

    langDropdownItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        const l = btn.getAttribute("data-lang");
        if (l === "en" || l === "vi") {
          PortfolioI18n.apply(l);
        }
      });
    });

    document.addEventListener("click", () => setLangDropdownOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setLangDropdownOpen(false);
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
