(function (global) {
  "use strict";

  const LOCALE_KEY = "portfolio-locale";

  const MESSAGES = {
    vi: {
      "nav.about": "Hồ sơ",
      "nav.skills": "Kỹ năng",
      "nav.projects": "Dự án",
      "nav.journey": "Hành trình",
      "nav.certificates": "Chứng chỉ",
      "nav.contact": "Liên hệ",
      "lang.name_en": "English",
      "lang.name_vi": "Tiếng Việt",
      "lang.dropdown_aria": "Chọn ngôn ngữ",
      "nav.menu.open": "Mở menu",
      "nav.menu.close": "Đóng menu",

      "hero.kicker": "FILE 001 / DANH TÍNH — LẬP TRÌNH VIÊN FULLSTACK",
      "hero.h1": "XIN CHÀO, TÔI LÀ",
      "hero.role": "Fullstack Developer Intern · PNV",
      "hero.desc":
        "Sinh viên năm 3 ngành Kỹ thuật phần mềm tại Passerelles Numériques Vietnam. Mình làm Fullstack từ giao diện đến cơ sở dữ liệu, gồm kỳ thực tập với Next.js, FastAPI, PostgreSQL và Docker Compose.",
      "hero.cv": "Tải CV",
      "hero.cv_alert": "Cảm ơn bạn đã quan tâm! CV sẽ được gửi khi có liên kết tải — tạm thời liên hệ qua email hoặc form bên dưới.",
      "hero.projects": "Xem dự án",
      "hero.scroll": "Cuộn xuống",
      "hero.id_aria": "Thẻ ID — kéo để lắc, nhấn để lật mặt sau",
      "hero.id_hint": "Kéo thẻ để lắc · Nhấn để lật",
      "badge.front": "Fullstack Developer",
      "badge.student": "Sinh viên IT",
      "stats.projects": "Dự án web",
      "stats.intern": "Thực tập Fullstack",
      "stats.team": "Thành viên đã dẫn dắt",
      "stats.certs": "Chứng chỉ Google AI",

      "journey.kick": "FILE 004 / KINH NGHIỆM & CHỨNG CHỈ",
      "journey.h2": "MỖI CHẶNG ĐƯỜNG<br>ĐỀU CÓ <em>câu chuyện.</em>",
      "journey.lead": "Kinh nghiệm thực tập, đào tạo kỹ thuật phần mềm và các chứng chỉ Google AI.",
      "journey.title": "Kinh nghiệm & Học vấn",
      "journey.exp.badge": "Kinh nghiệm",
      "journey.edu.badge": "Học vấn",
      "journey.exp.title": "Thực tập sinh Fullstack — GetCloudGate (Security Zone)",
      "journey.exp.desc":
        "Hệ thống Project & KPI Management: xây tab Overview trên trang chi tiết dự án bằng Next.js, React và TypeScript; viết logic tính KPI và dashboard cá nhân cho từng thành viên; kết nối FastAPI với PostgreSQL; sửa lỗi. Môi trường chạy bằng Docker Compose.",
      "journey.vti.title": "Chương trình Java Web Full-stack — VTI Academy",
      "journey.vti.desc": "Học Java Core, Spring Boot, REST APIs, MySQL, ReactJS, Git, Agile/Scrum và ứng dụng AI hỗ trợ lập trình.",
      "journey.pnv.title": "Cao đẳng Kỹ thuật Phần mềm — Passerelles Numériques Vietnam",
      "journey.pnv.desc": "Đào tạo lập trình toàn thời gian tại Đà Nẵng, rèn luyện kỹ năng làm việc nhóm và dự án web thực tế.",

      "about.tag": "01",
      "about.kick": "FILE 002 / GIỚI THIỆU — HỒ SƠ CÁ NHÂN",
      "about.h2": "CON NGƯỜI<br><em>phía sau</em> DÒNG CODE.",
      "about.title": "Lê Minh Nhật",
      "dossier.tab.bio": "Tiểu sử",
      "about.lead": "Fullstack từ giao diện đến cơ sở dữ liệu",
      "about.p1":
        "Tôi là sinh viên năm 3 ngành Kỹ thuật phần mềm tại Passerelles Numériques Vietnam (09/2024 – 10/2027), tập trung phát triển sản phẩm web hoàn chỉnh từ giao diện người dùng đến kiến trúc API và cơ sở dữ liệu.",
      "about.li1": "Đào tạo: Cao đẳng Kỹ thuật phần mềm tại PNV và chương trình Java Web Full-stack tại VTI Academy.",
      "about.li2": "Thực tập thực tế: Đã tham gia kỳ thực tập Fullstack tại GetCloudGate (06–08/2026), trực tiếp xây dựng dashboard và API.",
      "about.li3": "Làm việc nhóm: Từng làm nhóm trưởng team 4 người, quen quy trình Agile/Scrum, quản lý task và review code.",

      "info.location": "Vị trí",
      "info.email": "Email",
      "info.phone": "Điện thoại",
      "info.org": "Tổ chức",
      "info.status": "Trạng thái",
      "info.availability": "Sẵn sàng",
      "about.li3_status": "Sẵn sàng thực tập",

      "skills.tag": "02",
      "skills.title": "Kỹ năng",
      "skills.lead": "Chuyển tab bên phải hồ sơ để xem kỹ năng kỹ thuật và kỹ năng mềm.",
      "skills.sheet_title": "Công nghệ & Kỹ năng cốt lõi",
      "skills.soft_sheet_title": "Kỹ năng mềm & Làm việc nhóm",
      "skills.pola_caption": "Đà Nẵng, Việt Nam · 2026",
      "skills.pola_note": "← đây là mình\nlập trình & xây dựng web",
      "skills.tab.tech": "Kỹ thuật",
      "skills.tab.soft": "Kỹ năng mềm",
      "skills.grp.backend": "Backend & Cơ sở dữ liệu",
      "skills.grp.tools": "Công cụ & Quy trình",
      "skills.grp.learning": "Đang học / Cơ bản",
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
      "projects.kick": "FILE 003 / DỰ ÁN NỔI BẬT",
      "projects.h2": "KHO LƯU TRỮ<br><em>dự án.</em>",
      "projects.title": "Dự án",
      "projects.lead":
        "04 hồ sơ dự án — rút từng folder để xem ảnh, chi tiết và mã nguồn GitHub.",
      "projects.github_source_note":
        "Mô tả và phần ngôn ngữ trên thẻ theo thông tin từng repository trên GitHub.",
      "projects.kpi.tag": "Thực tập Fullstack",
      "projects.kpi.brief": "Quản lý dự án, tính KPI & dashboard thành viên tại GetCloudGate.",
      "projects.kpi.title": "Project & KPI Management System",
      "projects.kpi.desc":
        "Kỳ thực tập Fullstack tại GetCloudGate (Security Zone), 06–08/2026. Mình xây tab Overview trên trang chi tiết dự án (Next.js, React, TypeScript), viết logic tính KPI, làm dashboard cá nhân cho từng thành viên, kết nối FastAPI với PostgreSQL và sửa lỗi. Hệ thống chạy bằng Docker Compose.",
      "projects.kpi.gh": "Xem trên GitHub",
      "projects.eventify.tag": "Dự án nhóm",
      "projects.eventify.brief": "Nền tảng tổ chức sự kiện, phân quyền, đánh giá & thông báo.",
      "projects.eventify.title": "Eventify Platform",
      "projects.eventify.desc":
        "Nhóm 4 người, mình là nhóm trưởng, làm theo Agile/Scrum với Jira và pull request trên GitHub. React và Laravel (Blade): đăng nhập Google kèm phân quyền, trạng thái sự kiện (Draft, Published, Cancelled), đánh giá bằng bình luận và số sao, cùng thông báo trạng thái đăng ký.",
      "projects.eventify.fe": "Frontend trên GitHub",
      "projects.eventify.be": "Backend trên GitHub",
      "projects.foodhub.tag": "Web Laravel",
      "projects.foodhub.brief": "Website đặt món đa cửa hàng với 3 vai trò Admin, Vendor & Customer.",
      "projects.foodhub.title": "FoodHUB",
      "projects.chess3d.tag": "Cờ vua 3D & AI",
      "projects.chess3d.brief": "Cờ vua 2D/3D tích hợp Stockfish 17, Minimax AI & phân tích ván đấu.",
      "projects.chess3d.title": "Chess3D Engine",
      "projects.chess3d.desc":
        "Nền tảng cờ vua 2D/3D (Next.js, TypeScript, react-three-fiber) kết hợp FastAPI và PostgreSQL. Tích hợp Stockfish 17, Minimax tự cài đặt (Alpha-Beta pruning), xác thực Argon2 + JWT, lưu ván đấu, xem lại nước đi, xuất PGN và phân tích Stockfish Game Review.",
      "projects.chess3d.live": "Xem bản Demo",
      "projects.meta.role": "Vai trò",
      "projects.meta.stack": "Công nghệ",
      "projects.meta.year": "Năm",
      "projects.role.intern": "Thực tập sinh Fullstack",
      "projects.role.lead": "Nhóm trưởng (4 người)",
      "projects.role.fullstack": "Lập trình Fullstack",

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
      "contact.kick": "FILE 005 / LIÊN HỆ",
      "contact.h2": "BẠN ĐANG CÓ<br>Ý TƯỞNG?",
      "contact.scr": "Cùng biến nó thành hiện thực.",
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

      "footer.tag": "Thực tập sinh Fullstack — Đà Nẵng, Việt Nam",
      "footer.socials": "MẠNG XÃ HỘI",
      "footer.nav": "ĐIỀU HƯỚNG",
      "footer.tag": "Fullstack Developer Intern — Da Nang, Vietnam",
      "footer.socials": "SOCIALS",
      "footer.nav": "NAVIGATION",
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
      "nav.journey": "Journey",
      "nav.certificates": "Certificates",
      "nav.contact": "Contact",
      "lang.name_en": "English",
      "lang.name_vi": "Tiếng Việt",
      "lang.dropdown_aria": "Choose language",
      "nav.menu.open": "Open menu",
      "nav.menu.close": "Close menu",

      "hero.kicker": "FILE 001 / IDENTITY — FULLSTACK DEVELOPER",
      "hero.h1": "HELLO, I'M",
      "hero.role": "Fullstack Developer Intern",
      "hero.desc":
        "Third-year software engineering student at Passerelles Numériques Vietnam. I build Fullstack, from interface to database, including an internship with Next.js, FastAPI, PostgreSQL, and Docker Compose.",
      "hero.cv": "Download CV",
      "hero.cv_alert":
        "Thanks for your interest! A CV link can be added later — for now, reach out via email or the contact form below.",
      "hero.projects": "View projects",
      "hero.scroll": "Scroll",
      "hero.id_aria": "Developer ID card — drag to swing, click to flip",
      "hero.id_hint": "Drag to swing · Click to flip",
      "badge.front": "Fullstack Developer",
      "badge.student": "IT Student",
      "stats.projects": "Web projects",
      "stats.intern": "Fullstack internship",
      "stats.team": "Team members led",
      "stats.certs": "Google AI Certs",

      "journey.kick": "FILE 004 / EXPERIENCE & CREDENTIALS",
      "journey.h2": "EVERY STEP<br>HAS A <em>story.</em>",
      "journey.lead": "Internship experience, software engineering education, and Google AI certifications.",
      "journey.title": "Experience & Education",
      "journey.exp.badge": "Experience",
      "journey.edu.badge": "Education",
      "journey.exp.title": "Fullstack Developer Intern — GetCloudGate (Security Zone)",
      "journey.exp.desc":
        "Project & KPI Management System: built the Overview tab of the project detail page with Next.js, React, and TypeScript; wrote KPI calculation logic and a personal dashboard per member; connected FastAPI with PostgreSQL; and fixed bugs. The environment runs with Docker Compose.",
      "journey.vti.title": "Java Web Full-stack Developer Program — VTI Academy",
      "journey.vti.desc": "Learning Java Core, Spring Boot, REST APIs, MySQL, ReactJS, Git, and Agile/Scrum with AI-assisted workflows.",
      "journey.pnv.title": "Diploma in Software Engineering — Passerelles Numériques Vietnam",
      "journey.pnv.desc": "Da Nang College — Full-time software engineering training, teamwork, and real-world web projects.",

      "about.tag": "01",
      "about.kick": "FILE 002 / ABOUT — PERSONAL DOSSIER",
      "about.h2": "THE PERSON<br><em>behind</em> THE WORK.",
      "about.title": "Le Minh Nhat",
      "dossier.tab.bio": "Biography",
      "about.lead": "Fullstack from interface to database",
      "about.p1":
        "I am a third-year Software Engineering student at Passerelles Numériques Vietnam (Sep 2024 – Oct 2027), focused on building complete web products from user interface to API architecture and databases.",
      "about.li1": "Education: Software Engineering Diploma at PNV and Java Web Full-stack program at VTI Academy.",
      "about.li2": "Industry experience: Completed a Fullstack internship at GetCloudGate (Jun–Aug 2026), shipping dashboards and backend APIs.",
      "about.li3": "Teamwork: Led a 4-member project team with Agile/Scrum workflows, sprint planning, and code reviews.",

      "info.location": "Location",
      "info.email": "Email",
      "info.phone": "Phone",
      "info.org": "Organization",
      "info.status": "Status",
      "info.availability": "Availability",
      "about.li3_status": "Ready for Internship",

      "skills.tag": "02",
      "skills.title": "Skills",
      "skills.lead": "Switch folder tabs on the right to view technical and soft skills.",
      "skills.sheet_title": "Core Technologies & Skills",
      "skills.soft_sheet_title": "Soft Skills & Collaboration",
      "skills.pola_caption": "Da Nang, Vietnam · 2026",
      "skills.pola_note": "← that's me\nbuilding web apps",
      "skills.tab.tech": "Technical",
      "skills.tab.soft": "Soft skills",
      "skills.grp.backend": "Backend & Database",
      "skills.grp.tools": "Tools & Workflow",
      "skills.grp.learning": "Learning / Basic",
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
      "projects.kick": "FILE 003 / SELECTED WORKS",
      "projects.h2": "THE PROJECT<br><em>archive.</em>",
      "projects.title": "Projects",
      "projects.lead":
        "04 project files — select a folder to inspect details and GitHub repositories.",
      "projects.github_source_note":
        "Descriptions and language labels on each card follow that repository on GitHub.",
      "projects.kpi.tag": "Fullstack internship",
      "projects.kpi.brief": "Project tracking, KPI calculation & member dashboards at GetCloudGate.",
      "projects.kpi.title": "Project & KPI Management System",
      "projects.kpi.desc":
        "Fullstack internship at GetCloudGate (Security Zone), Jun–Aug 2026. I built the Overview tab of the project detail page (Next.js, React, TypeScript), wrote KPI calculation logic, built a personal dashboard per member, connected FastAPI with PostgreSQL, and fixed bugs. The system runs with Docker Compose.",
      "projects.kpi.gh": "View on GitHub",
      "projects.eventify.tag": "Team project",
      "projects.eventify.brief": "Event management platform with Google auth, reviews & notifications.",
      "projects.eventify.title": "Eventify Platform",
      "projects.eventify.desc":
        "Team of 4; I was the team leader, working with Agile/Scrum, Jira, and GitHub pull requests. React and Laravel (Blade): Google login with roles, event status (Draft, Published, Cancelled), a review system with comments and star ratings, and registration status notifications.",
      "projects.eventify.fe": "Frontend on GitHub",
      "projects.eventify.be": "Backend on GitHub",
      "projects.foodhub.tag": "Laravel Web App",
      "projects.foodhub.brief": "Multi-vendor food ordering website with Admin, Vendor & Customer roles.",
      "projects.foodhub.title": "FoodHUB",
      "projects.chess3d.tag": "3D Chess & AI",
      "projects.chess3d.brief": "2D/3D chess app with Stockfish 17, Minimax AI & Game Review.",
      "projects.chess3d.title": "Chess3D Engine",
      "projects.chess3d.desc":
        "2D/3D chess web app (Next.js, TypeScript, react-three-fiber) powered by FastAPI and PostgreSQL. Features Stockfish 17, custom Minimax (Alpha-Beta pruning) AI, Argon2 + JWT auth, game history & move replay, PGN export, and Stockfish Game Review.",
      "projects.chess3d.live": "Live Demo",
      "projects.meta.role": "Role",
      "projects.meta.stack": "Stack",
      "projects.meta.year": "Year",
      "projects.role.intern": "Fullstack Intern",
      "projects.role.lead": "Team Leader (4)",
      "projects.role.fullstack": "Fullstack Developer",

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
      "contact.kick": "FILE 005 / CONTACT",
      "contact.h2": "YOU’VE GOT<br>AN IDEA?",
      "contact.scr": "Let’s make it real.",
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

      "footer.tag": "Thực tập sinh Fullstack — Đà Nẵng, Việt Nam",
      "footer.socials": "MẠNG XÃ HỘI",
      "footer.nav": "ĐIỀU HƯỚNG",
      "footer.tag": "Fullstack Developer Intern — Da Nang, Vietnam",
      "footer.socials": "SOCIALS",
      "footer.nav": "NAVIGATION",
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

  function syncLangSwitch(activeLang) {
    const input = document.getElementById("langSwitchInput");
    if (input) {
      input.checked = activeLang === "vi";
    }
    document.querySelectorAll(".lang-switch-code").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-lang") === activeLang);
    });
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

    syncLangSwitch(lang);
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
