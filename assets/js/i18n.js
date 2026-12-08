(function (global) {
  "use strict";

  const LOCALE_KEY = "portfolio-locale";

  const MESSAGES = {
    vi: {
      "nav.about": "Giới thiệu",
      "nav.skills": "Kỹ năng",
      "nav.projects": "Dự án",
      "nav.certificates": "Chứng chỉ",
      "nav.contact": "Liên hệ",
      "lang.name_en": "English",
      "lang.name_vi": "Tiếng Việt",
      "lang.dropdown_aria": "Chọn ngôn ngữ",
      "nav.menu.open": "Mở menu",
      "nav.menu.close": "Đóng menu",

      "hero.kicker": "Hello, world",
      "hero.h1": "Xin chào, tôi là",
      "hero.role": "Fullstack Developer Intern · PNV",
      "hero.desc":
        "Sinh viên CNTT tại Passerelles Numériques Vietnam, thích biến ý tưởng thành ứng dụng web thực tế. Luôn tò mò với công nghệ mới và sẵn sàng học hỏi từ đồng đội cùng các dự án thực tế.",
      "hero.cv": "Tải CV",
      "hero.cv_alert": "Cảm ơn bạn đã quan tâm! CV sẽ được gửi khi có liên kết tải — tạm thời liên hệ qua email hoặc form bên dưới.",
      "hero.projects": "Xem dự án",
      "hero.scroll": "Cuộn xuống",
      "hero.id_aria": "Thẻ ID — kéo để lắc, nhấn để lật mặt sau",
      "hero.id_hint": "Kéo thẻ để lắc · Nhấn để lật",
      "badge.front": "Frontend & Backend",
      "badge.student": "Sinh viên IT",
      "stats.tech": "Công nghệ",
      "stats.projects": "Dự án GitHub",
      "stats.certs": "Chứng chỉ Google AI",
      "stats.role": "Sẵn sàng thực tập",

      "journey.title": "Kinh nghiệm & Học vấn",
      "journey.exp.badge": "Kinh nghiệm",
      "journey.edu.badge": "Học vấn",
      "journey.exp.title": "Thực tập sinh Fullstack — GetCloudGate (Security Zone)",
      "journey.exp.desc": "Phát triển hệ thống Project & KPI Management bằng Next.js, React, TypeScript, FastAPI, PostgreSQL và Docker Compose.",
      "journey.vti.title": "Chương trình Java Web Full-stack — VTI Academy",
      "journey.vti.desc": "Học Java Core, Spring Boot, REST APIs, MySQL, ReactJS, Git, Agile/Scrum và ứng dụng AI hỗ trợ lập trình.",
      "journey.pnv.title": "Cao đẳng Kỹ thuật Phần mềm — Passerelles Numériques Vietnam",
      "journey.pnv.desc": "Đào tạo lập trình toàn thời gian tại Đà Nẵng, rèn luyện kỹ năng làm việc nhóm và dự án web thực tế.",

      "about.tag": "01",
      "about.title": "Về tôi",
      "about.lead": "Hành trình trở thành Fullstack Developer",
      "about.p1":
        "Tôi là sinh viên năm 2 tại Passerelles Numériques Vietnam (PNV). Với niềm đam mê mãnh liệt trong việc xây dựng ứng dụng web, tôi luôn nỗ lực kết hợp giữa thẩm mỹ giao diện và sự tối ưu ở hệ thống máy chủ. Mục tiêu của tôi là tạo ra những sản phẩm công nghệ mang lại giá trị thực cho người dùng.",
      "about.li1": "Frontend: Next.js, React, TypeScript, JavaScript, HTML5 & CSS3.",
      "about.li2": "Backend & Database: Python (FastAPI), Node.js, PHP (Laravel), Java, PostgreSQL & MySQL.",
      "about.li3": "Công cụ & Quy trình: Docker Compose, Git, GitHub, Jira và Agile/Scrum.",

      "info.location": "Vị trí",
      "info.email": "Email",
      "info.phone": "Điện thoại",
      "info.org": "Tổ chức",
      "info.status": "Trạng thái",
      "info.availability": "Sẵn sàng",

      "skills.tag": "02",
      "skills.title": "Kỹ năng",
      "skills.lead": "Chuyển tab bên phải hồ sơ để xem kỹ năng kỹ thuật và kỹ năng mềm.",
      "skills.sheet_title": "Công nghệ & Kỹ năng cốt lõi",
      "skills.pola_caption": "Đà Nẵng, Việt Nam · 2026",
      "skills.pola_note": "← đây là mình\nlập trình & xây dựng web",
      "skills.tab.tech": "Kỹ thuật",
      "skills.tab.soft": "Kỹ năng mềm",
      "skills.aria": "Phân loại kỹ năng",

      "soft.comm": "Giao tiếp",
      "soft.team": "Làm nhóm",
      "soft.problem": "Giải quyết vấn đề",
      "soft.time": "Quản lý thời gian",
      "soft.adapt": "Thích nghi",
      "soft.critical": "Tư duy phản biện",
      "soft.creative": "Sáng tạo",
      "soft.lead": "Lãnh đạo",

      "projects.tag": "03",
      "projects.title": "Dự án",
      "projects.lead":
        "Trên là vài dự án mình muốn làm nổi bật; phía dưới là thêm các project khác trên GitHub.",
      "projects.github_source_note":
        "Mô tả và phần ngôn ngữ trên thẻ theo thông tin từng repository trên GitHub.",
      "projects.featured.tag": "Nổi bật",
      "projects.featured.title": "Portfolio — trang này",
      "projects.featured.desc":
        "Trang portfolio một trang: responsive, song ngữ Việt/Anh, chuyển động nhẹ và con trỏ tùy chỉnh. Danh sách dự án bên dưới cập nhật theo GitHub của mình.",
      "projects.featured.gh": "GitHub của tôi",
      "projects.featured.contact": "Liên hệ",

      "projects.pinned.title": "Dự án đang ghim",
      "projects.pinned.sub":
        "Các dự án trọng tâm được ghim lên đầu; tự động đồng bộ từ GitHub mỗi 1–2 giờ.",
      "projects.pinned.tag": "Đã ghim",

      "repo.desc.library-management-system":
        "Hệ thống quản lý thư viện theo kiến trúc MVC với PHP, HTML, CSS, JavaScript và MySQL; hỗ trợ quản lý sách, mượn/trả và CRUD.",
      "repo.desc.FoodHUB":
        "Website đặt đồ ăn đa cửa hàng (Admin, Vendor, Customer) xây dựng bằng Laravel 10, Blade, TailwindCSS, MySQL và Laravel Breeze.",
      "repo.desc.Project-BasicWebsite":
        "Website nền tảng giao diện tĩnh và tương tác cơ bản với HTML5, CSS3 và JavaScript thuần.",
      "repo.desc.PHP-project":
        "Ứng dụng web PHP xử lý form, xác thực dữ liệu và thao tác CRUD với cơ sở dữ liệu MySQL.",
      "repo.desc.ShoppingApp":
        "Ứng dụng mua sắm di động đa nền tảng phát triển bằng TypeScript và React Native.",
      "repo.desc.portfolio-nhat":
        "Trang portfolio cá nhân song ngữ Việt/Anh, responsive, tích hợp tự động cập nhật dữ liệu dự án từ GitHub.",

      "projects.api.title": "Các repo khác trên GitHub",
      "projects.api.sub": "Các repository công khai khác trên tài khoản của mình.",

      "certs.tag": "04",
      "certs.title": "Chứng chỉ",
      "certs.lead": "Các chứng chỉ chuyên môn và chương trình đào tạo đã hoàn thành.",
      "certs.badge": "Đã hoàn thành",
      "certs.c1.title": "Google AI Professional Certificate",
      "certs.c1.issuer": "Google · Coursera",
      "certs.c1.desc":
        "Chứng chỉ chuyên sâu về ứng dụng AI vào quy trình phát triển phần mềm, tối ưu năng suất và giải quyết bài toán thực tế.",
      "certs.c2.title": "Google AI Essentials",
      "certs.c2.issuer": "Google · Coursera",
      "certs.c2.desc":
        "Nền tảng kiến thức về trí tuệ nhân tạo, kỹ thuật viết prompt hiệu quả và ứng dụng AI có trách nhiệm trong công việc.",

      "contact.tag": "05",
      "contact.title": "Liên hệ",
      "contact.lead":
        "Cứ nhắn qua form hoặc các kênh bên cạnh — mình sẽ phản hồi qua email.",

      "form.name": "Họ tên",
      "form.email": "Email",
      "form.message": "Nội dung",
      "form.submit": "Gửi tin nhắn",
      "form.ph.name": "Nguyễn Văn A",
      "form.ph.email": "ban@example.com",
      "form.ph.msg": "Nội dung tin nhắn...",
      "form.sending": "Đang gửi…",
      "form.success": "Đã gửi! Mình sẽ phản hồi sớm nhất có thể.",
      "form.error": "Gửi không thành công. Thử lại hoặc gửi email trực tiếp.",

      "footer.text": "© 2026 Le Minh Nhat · HTML, CSS & JS",

      "github.loading": "Đang tải danh sách repo…",
      "github.loading_pinned": "Đang tải các repo đã ghim…",
      "github.empty": "Không còn repo công khai khác để hiển thị (hoặc đều đã nằm trong phần ghim).",
      "github.no_desc": "Chưa có mô tả trên GitHub.",
      "github.open_profile": "Xem profile GitHub",
      "github.open_btn": "Mở trên GitHub",
      "github.repos_count": "repos",
      "github.error": "Không tải được dữ liệu từ GitHub.",
      "github.error_repos": "Bạn vẫn có thể xem repo tại:",
      "github.langs": "Ngôn ngữ (theo GitHub)",
    },
    en: {
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.certificates": "Certificates",
      "nav.contact": "Contact",
      "lang.name_en": "English",
      "lang.name_vi": "Tiếng Việt",
      "lang.dropdown_aria": "Choose language",
      "nav.menu.open": "Open menu",
      "nav.menu.close": "Close menu",

      "hero.kicker": "Hello, world",
      "hero.h1": "Hi, I'm",
      "hero.role": "Fullstack Developer Intern",
      "hero.desc":
        "IT student at Passerelles Numériques Vietnam who enjoys turning ideas into real web applications. Curious about new technologies and always ready to learn from teammates and real projects.",
      "hero.cv": "Download CV",
      "hero.cv_alert":
        "Thanks for your interest! A CV link can be added later — for now, reach out via email or the contact form below.",
      "hero.projects": "View projects",
      "hero.scroll": "Scroll",
      "hero.id_aria": "Developer ID card — drag to swing, click to flip",
      "hero.id_hint": "Drag to swing · Click to flip",
      "badge.front": "Frontend & Backend",
      "badge.student": "IT Student",
      "stats.tech": "Tech Stack",
      "stats.projects": "GitHub Projects",
      "stats.certs": "Google AI Certs",
      "stats.role": "Intern Ready",

      "journey.title": "Experience & Education",
      "journey.exp.badge": "Experience",
      "journey.edu.badge": "Education",
      "journey.exp.title": "Fullstack Developer Intern — GetCloudGate (Security Zone)",
      "journey.exp.desc": "Built Project & KPI Management System using Next.js, React, TypeScript, FastAPI, PostgreSQL, and Docker Compose.",
      "journey.vti.title": "Java Web Full-stack Developer Program — VTI Academy",
      "journey.vti.desc": "Learning Java Core, Spring Boot, REST APIs, MySQL, ReactJS, Git, and Agile/Scrum with AI-assisted workflows.",
      "journey.pnv.title": "Diploma in Software Engineering — Passerelles Numériques Vietnam",
      "journey.pnv.desc": "Da Nang College — Full-time software engineering training, teamwork, and real-world web projects.",

      "about.tag": "01",
      "about.title": "About me",
      "about.lead": "My Journey to becoming a Fullstack Developer",
      "about.p1":
        "I am a 2nd-year student at Passerelles Numériques Vietnam (PNV). Driven by a passion for building web applications, I strive to bridge the gap between intuitive UI and robust server-side logic. My goal is to develop technology solutions that provide real value to users.",
      "about.li1": "Frontend: Next.js, React, TypeScript, JavaScript, HTML5, and CSS3.",
      "about.li2": "Backend & Database: Python (FastAPI), Node.js, PHP (Laravel), Java, PostgreSQL, and MySQL.",
      "about.li3": "Tools & Workflow: Docker Compose, Git, GitHub, Jira, and Agile/Scrum.",

      "info.location": "Location",
      "info.email": "Email",
      "info.phone": "Phone",
      "info.org": "Organization",
      "info.status": "Status",
      "info.availability": "Availability",

      "skills.tag": "02",
      "skills.title": "Skills",
      "skills.lead": "Switch folder tabs on the right to view technical and soft skills.",
      "skills.sheet_title": "Core Technologies & Skills",
      "skills.pola_caption": "Da Nang, Vietnam · 2026",
      "skills.pola_note": "← that's me\nbuilding web apps",
      "skills.tab.tech": "Technical",
      "skills.tab.soft": "Soft skills",
      "skills.aria": "Skill category",

      "soft.comm": "Communication",
      "soft.team": "Teamwork",
      "soft.problem": "Problem-solving",
      "soft.time": "Time management",
      "soft.adapt": "Adaptability",
      "soft.critical": "Critical thinking",
      "soft.creative": "Creativity",
      "soft.lead": "Leadership",

      "projects.tag": "03",
      "projects.title": "Projects",
      "projects.lead":
        "A few projects I want to highlight first; below that, more of my work on GitHub.",
      "projects.github_source_note":
        "Descriptions and language labels on each card follow that repository on GitHub.",
      "projects.featured.tag": "Featured",
      "projects.featured.title": "Portfolio — this site",
      "projects.featured.desc":
        "A one-page portfolio: responsive, English and Vietnamese, subtle motion, and a custom cursor. The project list below stays in step with my GitHub.",
      "projects.featured.gh": "My GitHub",
      "projects.featured.contact": "Contact",

      "projects.pinned.title": "Pinned projects",
      "projects.pinned.sub":
        "Highlighted projects pinned at the top; automatically synced from GitHub every 1–2 hours.",
      "projects.pinned.tag": "Pinned",

      "repo.desc.library-management-system":
        "Library management web app with a clear MVC structure using PHP, HTML, CSS, JavaScript, and MySQL for book catalog and borrow/return CRUD.",
      "repo.desc.FoodHUB":
        "Multi-vendor food ordering website built with Laravel 10, Blade, TailwindCSS, and MySQL featuring Admin, Vendor, and Customer roles via Laravel Breeze.",
      "repo.desc.Project-BasicWebsite":
        "Foundational responsive website and interactive UI components built with HTML5, CSS3, and vanilla JavaScript.",
      "repo.desc.PHP-project":
        "Dynamic PHP web application handling forms, validation, and MySQL database CRUD operations.",
      "repo.desc.ShoppingApp":
        "Cross-platform mobile shopping application built with TypeScript and React Native.",
      "repo.desc.portfolio-nhat":
        "Bilingual one-page personal portfolio with responsive layout and automated GitHub project synchronization.",

      "projects.api.title": "Other public repos",
      "projects.api.sub": "Other public repositories on my account.",

      "certs.tag": "04",
      "certs.title": "Certificates",
      "certs.lead": "Professional certifications and completed training programs.",
      "certs.badge": "Certified",
      "certs.c1.title": "Google AI Professional Certificate",
      "certs.c1.issuer": "Google · Coursera",
      "certs.c1.desc":
        "Professional certification covering practical AI workflows, developer productivity, and real-world problem solving.",
      "certs.c2.title": "Google AI Essentials",
      "certs.c2.issuer": "Google · Coursera",
      "certs.c2.desc":
        "Foundational training in generative AI, effective prompting techniques, and responsible AI usage in daily work.",

      "contact.tag": "05",
      "contact.title": "Contact",
      "contact.lead":
        "Use the form or the links beside it — I’ll reply by email.",

      "form.name": "Name",
      "form.email": "Email",
      "form.message": "Message",
      "form.submit": "Send message",
      "form.ph.name": "John Doe",
      "form.ph.email": "you@example.com",
      "form.ph.msg": "Your message...",
      "form.sending": "Sending…",
      "form.success": "Sent! I’ll get back to you as soon as I can.",
      "form.error": "Something went wrong. Try again or email me directly.",

      "footer.text": "© 2026 Le Minh Nhat · HTML, CSS & JS",

      "github.loading": "Loading repositories…",
      "github.loading_pinned": "Loading pinned repositories…",
      "github.empty": "No other public repos to list (or they’re all shown as pinned).",
      "github.no_desc": "No description on GitHub yet.",
      "github.open_profile": "Open GitHub profile",
      "github.open_btn": "Open on GitHub",
      "github.repos_count": "repos",
      "github.error": "Could not load data from GitHub.",
      "github.error_repos": "You can still browse repositories at:",
      "github.langs": "Languages (from GitHub)",
    },
  };

  function getStoredLocale() {
    try {
      return localStorage.getItem(LOCALE_KEY);
    } catch {
      return null;
    }
  }

  function setStoredLocale(lang) {
    try {
      localStorage.setItem(LOCALE_KEY, lang);
    } catch {
      /* ignore */
    }
  }

  function t(key) {
    const lang = document.documentElement.getAttribute("lang") || "en";
    const table = MESSAGES[lang] || MESSAGES.en;
    return table[key] !== undefined ? table[key] : MESSAGES.en[key] || MESSAGES.vi[key] || key;
  }

  function syncLangDropdown(activeLang) {
    const wrap = document.getElementById("langDropdown");
    const trigger = document.getElementById("langDropdownTrigger");
    const panel = document.getElementById("langDropdownPanel");
    const flagEl = document.getElementById("langCurrentFlag");
    const labelEl = document.getElementById("langCurrentLabel");
    const table = MESSAGES[activeLang] || MESSAGES.en;

    if (flagEl) flagEl.textContent = activeLang === "vi" ? "🇻🇳" : "🇬🇧";
    if (labelEl) {
      labelEl.textContent =
        activeLang === "vi" ? table["lang.name_vi"] : table["lang.name_en"];
    }

    document.querySelectorAll(".lang-dropdown-item").forEach(function (btn) {
      const d = btn.getAttribute("data-lang");
      btn.classList.toggle("is-active", d === activeLang);
    });

    if (wrap) wrap.classList.remove("is-open");
    if (panel) {
      panel.hidden = true;
    }
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    }
  }

  function apply(lang) {
    if (lang !== "vi" && lang !== "en") lang = "en";
    document.documentElement.setAttribute("lang", lang);
    setStoredLocale(lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (!key || !MESSAGES[lang][key]) return;
      el.textContent = MESSAGES[lang][key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key || !MESSAGES[lang][key]) return;
      el.setAttribute("placeholder", MESSAGES[lang][key]);
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (!key || !MESSAGES[lang][key]) return;
      el.innerHTML = MESSAGES[lang][key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (!key || !MESSAGES[lang][key]) return;
      el.setAttribute("aria-label", MESSAGES[lang][key]);
    });

    document.dispatchEvent(new CustomEvent("localechange", { detail: { lang: lang } }));

    syncLangDropdown(lang);
  }

  function initLocale() {
    const stored = getStoredLocale();
    apply(stored === "en" || stored === "vi" ? stored : "en");
  }

  global.PortfolioI18n = {
    MESSAGES: MESSAGES,
    t: t,
    apply: apply,
    initLocale: initLocale,
    LOCALE_KEY: LOCALE_KEY,
  };
})(window);
