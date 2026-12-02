const menuButton = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const header = document.querySelector(".header");
const sections = document.querySelectorAll("section");
const progressBar = document.querySelector("#scroll-progress");
const themeToggle = document.querySelector("#theme-toggle");
const languageToggle = document.querySelector("#language-toggle");
const cursorGlow = document.querySelector(".cursor-glow");
const projectModal = document.querySelector("#project-details");
const projectModalCategory = document.querySelector("#project-modal-category");
const projectModalTitle = document.querySelector("#project-modal-title");
const projectModalDescription = document.querySelector("#project-modal-description");
const projectModalTools = document.querySelector("#project-modal-tools");
const projectModalClose = document.querySelector(".project-modal-close");
const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
const portfolioGrid = document.querySelector("#portfolio-grid");
let lastFocusedElement = null;
const siteSearch = document.querySelector("#site-search");
const searchInput = document.querySelector("#site-search-input");
const searchResults = document.querySelector("#search-results");

let currentLanguage = "id";

const sectionLabels = {
    id: {
        home: "Beranda",
        about: "Tentang Saya",
        education: "Pendidikan",
        services: "Keahlian",
        portfolio: "Proyek",
        "contact-information": "Informasi Kontak",
        contact: "Kontak"
    },
    en: {
        home: "Home",
        about: "About Me",
        education: "Education",
        services: "Skills",
        portfolio: "Projects",
        "contact-information": "Contact Information",
        contact: "Contact"
    }
};

const searchWebsite = () => {
    const query = searchInput.value.trim().toLowerCase();
    searchResults.replaceChildren();

    if (!query) {
        searchResults.classList.remove("show");
        return;
    }

    const matches = [...sections].filter((section) =>
        section.id &&
        section.textContent.toLowerCase().includes(query)
    );

    if (!matches.length) {
        const emptyResult = document.createElement("p");
        emptyResult.className = "search-empty";
        emptyResult.textContent = currentLanguage === "en" ? "No results found." : "Tidak ada hasil ditemukan.";
        searchResults.append(emptyResult);
    } else {
        matches.forEach((section) => {
            const result = document.createElement("a");
            const icon = document.createElement("i");
            const label = document.createElement("span");
            result.href = `#${section.id}`;
            result.setAttribute("role", "option");
            icon.className = "bx bx-right-arrow-alt";
            label.textContent = sectionLabels[currentLanguage][section.id] || section.id;
            result.append(icon, label);
            result.addEventListener("click", () => {
                searchResults.classList.remove("show");
                searchInput.value = "";
            });
            searchResults.append(result);
        });
    }

    searchResults.classList.add("show");
};

searchInput.addEventListener("input", searchWebsite);
siteSearch.addEventListener("submit", (event) => {
    event.preventDefault();
    searchWebsite();
});
document.addEventListener("click", (event) => {
    if (!siteSearch.contains(event.target)) searchResults.classList.remove("show");
});

const hideSearchOnScroll = () => {
    const isMobile = window.matchMedia("(max-width: 700px)").matches;
    siteSearch.classList.toggle("is-hidden", isMobile && window.scrollY > 20);
    searchResults.classList.remove("show");
};

window.addEventListener("scroll", hideSearchOnScroll, { passive: true });

const projectDetails = {
    python: {
        id: {
            category: "PEMROGRAMAN TERSTRUKTUR",
            title: "Mempelajari dasar-dasar bahasa pemrograman Python",
            description: "Project ini berisi latihan untuk memahami dasar pemrograman Python, mulai dari variabel, tipe data, percabangan, perulangan, hingga pembuatan fungsi. Latihan disusun secara bertahap agar logika pemrograman dan pemecahan masalah menjadi lebih terstruktur.",
            tools: ["Python", "Logika pemrograman", "Problem solving"]
        },
        en: {
            category: "STRUCTURED PROGRAMMING",
            title: "Learning the fundamentals of Python",
            description: "This project contains exercises covering Python fundamentals, including variables, data types, conditionals, loops, and functions. The exercises are organized step by step to build structured programming logic and problem-solving skills.",
            tools: ["Python", "Programming logic", "Problem solving"]
        }
    },
    oop: {
        id: {
            category: "PEMBELAJARAN BERORIENTASI OBJEK",
            title: "Memahami konsep pemrograman berorientasi objek",
            description: "Project ini mengeksplorasi cara membangun program menggunakan class dan object. Di dalamnya terdapat penerapan encapsulation, inheritance, dan method agar kode lebih terorganisir, mudah dikembangkan, serta dapat digunakan kembali.",
            tools: ["Python", "Class & object", "OOP"]
        },
        en: {
            category: "OBJECT-ORIENTED PROGRAMMING",
            title: "Understanding object-oriented programming",
            description: "This project explores how to build programs using classes and objects. It demonstrates encapsulation, inheritance, and methods to make code more organized, maintainable, and reusable.",
            tools: ["Python", "Classes & objects", "OOP"]
        }
    },
    pplg: {
        id: {
            category: "PPLG",
            title: "Menanam tanaman untuk lingkungan yang lebih baik",
            description: "Project ini merupakan kegiatan kolaboratif dalam menerapkan kepedulian terhadap lingkungan. Prosesnya meliputi persiapan media tanam, penanaman, dan perawatan tanaman sebagai langkah sederhana untuk menciptakan lingkungan sekolah yang lebih hijau.",
            tools: ["Kerja sama", "Perawatan tanaman", "Peduli lingkungan"]
        },
        en: {
            category: "PPLG",
            title: "Planting for a greener environment",
            description: "This collaborative project puts environmental awareness into practice. It includes preparing the growing medium, planting, and caring for plants as a simple way to make the school environment greener.",
            tools: ["Teamwork", "Plant care", "Environmental awareness"]
        }
    }
};

let activeProject = null;
const originalTextNodes = new Map();
const originalAttributes = new Map();

const englishCopy = [
    [".navbar a", ["Home", "About", "Education", "Skills", "Projects", "Certificates", "Contact"]],
    [".available", "Open to new opportunities"],
    [".hero .eyebrow", "PPLG STUDENT · WEB DEVELOPER"],
    [".hero h1", "Creating digital experiences that feel "],
    [".hero h1 span", "meaningful."],
    [".hero-description", "I am a student at SMK Krian 1, majoring in Software Engineering (RPL), with an interest in web development, interface design, and digital technology."],
    [".hero-actions .btn", ["View Projects ", "Contact Me", "Explore My Skills "]],
    [".stat-item p", ["Core technologies", "Practice projects", "Commitment to learning", "Always improving"]],
    [".experience-badge > span", "Student"],
    [".about-content > .eyebrow", "ABOUT ME"],
    [".about-content h2", "Get to know me "],
    [".about-content h2 span", "better."],
    [".about-content > p", "I am a student interested in technology, programming, website design, and UI/UX."],
    [".profile-block p", [
        "I am a Software and Game Development student building my journey in digital technology. I enjoy turning ideas into websites that are polished, easy to use, and purposeful. To me, web development is not just about writing code; it is also about understanding user needs, shaping solutions, and creating a comfortable experience on every device.",
        "I enjoy learning by doing, from creating interfaces and structuring pages to improving responsiveness and refining details that make a product feel more professional. I welcome feedback and regularly review my work so it can continue to improve.",
        "I believe strong skills grow from curiosity, consistency, and a willingness to keep trying. Every mistake is part of learning, as long as I understand what caused it and work to do better next time.",
        "When working on a project, I aim to balance functionality, visual design, and user experience. I want to create work that is not only attractive, but also structured, responsive, maintainable, and genuinely helpful to its users."
    ]],
    [".identity-item > div > span", ["Full Name", "Status", "School", "Major", "Location", "Skills"]],
    [".identity-item > div > strong", ["Alief Azfar Pratama", "Student", "SMK Krian 1", "Software and Game Development", "Sidoarjo, East Java", "HTML, CSS, JavaScript"]],
    [".skills > h3", "Skills & Technical Competencies"],
    [".tools h3", "Tools"],
    [".text-link", "Let's work together "],
    [".education > .section-heading .eyebrow", "EDUCATION & QUALIFICATIONS"],
    [".education > .section-heading h2", "My education "],
    [".education > .section-heading h2 span", "background."],
    [".education-content > p", [
        "I completed junior high school, building a foundation in academics, discipline, and curiosity. I also took part in a robotics project and gradually learned more about robotics.",
        "SMK Krian 1 offers a vocational program where I am developing technical and professional skills through digital technology, algorithms, and programming."
    ]],
    [".education-subtitle", "Relevant coursework"],
    [".coursework-list li span", ["Object-Oriented Programming (OOP)", "Web & Mobile Development", "User Experience Design (UI/UX)"]],
    [".education-status", ["Graduated", "Currently studying"]],
    [".services > .section-heading .eyebrow", "WHAT I DO"],
    [".services > .section-heading h2", "Skills I "],
    [".services > .section-heading h2 span", "offer."],
    [".service-card p", [
        "Building modern, responsive websites that work well across devices.",
        "Designing attractive interfaces with intuitive user experiences.",
        "Making websites comfortable to use on both desktop and mobile."
    ]],
    [".service-card .card-link", "Learn more "],
    [".portfolio-heading .eyebrow", "PORTFOLIO"],
    [".portfolio-heading h2", "A few of my "],
    [".portfolio-heading h2 span", "latest projects."],
    [".heading-description", "A collection of projects I have created while learning and developing my skills."],
    [".project-overlay > span", ["STRUCTURED PROGRAMMING", "OBJECT-ORIENTED PROGRAMMING", "PPLG"]],
    [".project-overlay h3", ["Learning the fundamentals of Python", "Understanding object-oriented programming", "Planting for a greener environment"]],
    [".project-filter", ["All", "Programming", "Environment"]],
    [".certificates > .section-heading .eyebrow", "CERTIFICATES"],
    [".certificates > .section-heading h2", "Certificates "],
    [".certificates > .section-heading h2 span", "I have earned."],
    [".certificates .heading-description", "Add certificate photos to the available slots."],
    [".certificate-image-placeholder span", ["Certificate Photo 1", "Certificate Photo 2", "Certificate Photo 3"]],
    [".contact-information .eyebrow", "CONTACT INFORMATION"],
    ["#contact-information-title", "Let's stay "],
    ["#contact-information-title span", "connected."],
    [".contact-information-item small", ["Email", "Location", "Response time"]],
    [".contact-information-item strong", ["aliefazfar773@email.com", "Sidoarjo, East Java", "Within 24 hours"]],
    [".contact > .section-heading .eyebrow", "GET IN TOUCH"],
    [".contact > .section-heading h2", "Let's start "],
    [".contact > .section-heading h2 span", "working together."],
    [".input-group label", ["Full Name", "Email", "Phone Number", "Subject", "Message"]],
    ['label[for="message"]', "Message"],
    [".contact-form .btn", "Send Message "],
    [".footer-brand p", "© 2026 Alief Azfar Pratama. Made with passion."],
    [".footer-navigation h3", "Navigation"],
    [".footer-navigation nav a", ["Home", "About", "Education", "Skills", "Projects", "Certificates", "Contact"]],
    [".footer-socials h3", "Socials"]
];

const englishAttributes = [
    ["#site-search", "aria-label", "Website search"],
    [".project-filters", "aria-label", "Filter projects"],
    ['label[for="site-search-input"]', "textContent", "Search this website"],
    ["#site-search-input", "placeholder", "Search the website..."],
    ['#site-search button[type="submit"]', "aria-label", "Search"],
    ["#search-results", "aria-label", "Search results"],
    ["#menu-icon", "aria-label", navbar.classList.contains("active") ? "Close menu" : "Open menu"],
    ['.hero-image img', "alt", "Portrait of Alief Azfar Pratama"],
    ['.about-image img', "alt", "Portrait of Alief Azfar Pratama"],
    [".project-detail-trigger", "aria-label", "View project details"],
    [".project-modal-close", "aria-label", "Close project details"],
    [".back-top", "aria-label", "Back to top"],
    ["#name", "placeholder", "Enter your name"],
    ["#email", "placeholder", "name@email.com"],
    ["#phone", "placeholder", "+62 812 3456 7890"],
    ["#subject", "placeholder", "What is this about?"],
    ["#message", "placeholder", "Write your message..."],
    ["#contact-status", "textContent", "Your email app will open so you can send your message."],
];

const setTranslatedText = (element, text) => {
    let original = originalTextNodes.get(element);

    if (!original) {
        const node = [...element.childNodes].find(
            (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
        );
        original = { node, value: node ? node.textContent : element.textContent };
        originalTextNodes.set(element, original);
    }

    if (original.node) {
        original.node.textContent = text;
    } else {
        element.textContent = text;
    }
};

const setTranslatedAttribute = (element, attribute, value) => {
    let attributes = originalAttributes.get(element);
    if (!attributes) {
        attributes = new Map();
        originalAttributes.set(element, attributes);
    }
    if (!attributes.has(attribute)) {
        attributes.set(attribute, element.getAttribute(attribute));
    }

    if (attribute === "textContent") {
        setTranslatedText(element, value);
    } else {
        element.setAttribute(attribute, value);
    }
};

const applyLanguage = (language) => {
    currentLanguage = language;
    const isEnglish = language === "en";

    if (isEnglish) {
        englishCopy.forEach(([selector, translations]) => {
            const values = Array.isArray(translations) ? translations : [translations];
            document.querySelectorAll(selector).forEach((element, index) => {
                if (values[index] !== undefined) setTranslatedText(element, values[index]);
            });
        });
        englishAttributes.forEach(([selector, attribute, value]) => {
            const element = document.querySelector(selector);
            if (element) setTranslatedAttribute(element, attribute, value);
        });
    } else {
        originalTextNodes.forEach(({ node, value }, element) => {
            if (node) {
                node.textContent = value;
            } else {
                element.textContent = value;
            }
        });
        originalAttributes.forEach((attributes, element) => {
            attributes.forEach((value, attribute) => {
                if (value === null) {
                    element.removeAttribute(attribute);
                } else {
                    element.setAttribute(attribute, value);
                }
            });
        });
    }

    document.documentElement.lang = language;
    document.title = isEnglish ? "Alief Azfar Pratama | Portfolio" : "Alief Azfar Pratama | Portofolio";
    document.querySelector('meta[name="description"]').content = isEnglish
        ? "Portfolio of Alief Azfar Pratama, a PPLG student interested in web development and UI/UX."
        : "Portofolio Alief Azfar Pratama, pelajar PPLG yang tertarik pada pengembangan web dan UI/UX.";
    languageToggle.textContent = isEnglish ? "ID" : "EN";
    languageToggle.setAttribute("aria-label", isEnglish ? "Ganti ke Bahasa Indonesia" : "Switch to English");
    languageToggle.setAttribute("aria-pressed", String(isEnglish));
    updateThemeControl();
    menuButton.setAttribute("aria-label", navbar.classList.contains("active")
        ? (isEnglish ? "Close menu" : "Tutup menu")
        : (isEnglish ? "Open menu" : "Buka menu"));

    if (activeProject && projectModal?.classList.contains("show")) {
        showProjectDetails(activeProject);
    }
    if (searchInput.value.trim()) searchWebsite();
};

const showProjectDetails = (projectKey) => {
    const detail = projectDetails[projectKey]?.[currentLanguage];
    if (!detail) return;

    projectModalCategory.textContent = detail.category;
    projectModalTitle.textContent = detail.title;
    projectModalDescription.textContent = detail.description;
    projectModalTools.replaceChildren(
        ...detail.tools.map((tool) => {
            const item = document.createElement("span");
            item.textContent = tool;
            return item;
        })
    );
};

projectFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
        const category = filter.dataset.projectFilter;
        const showAll = category === "all";

        projectCards.forEach((card) => {
            card.hidden = !showAll && card.dataset.projectCategory !== category;
        });
        portfolioGrid.classList.toggle("is-filtered", !showAll);

        projectFilters.forEach((button) => {
            const isActive = button === filter;
            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    });
});

languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "id" ? "en" : "id");
});

const openProjectModal = (event) => {
    event.preventDefault();
    activeProject = event.currentTarget.dataset.project;
    if (!projectDetails[activeProject] || !projectModal || !projectModalClose) return;

    lastFocusedElement = event.currentTarget;
    showProjectDetails(activeProject);
    projectModal.classList.add("show");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    projectModalClose.focus();
};

const closeProjectModal = () => {
    if (!projectModal || !projectModal.classList.contains("show")) return;
    projectModal.classList.remove("show");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastFocusedElement?.focus();
    activeProject = null;
};

document.querySelectorAll(".project-detail-trigger").forEach((trigger) => {
    trigger.addEventListener("click", openProjectModal);
});

projectModalClose?.addEventListener("click", closeProjectModal);
projectModal?.addEventListener("click", (event) => {
    if (event.target === projectModal) closeProjectModal();
});
document.addEventListener("keydown", (event) => {
    if (!projectModal?.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeProjectModal();
        return;
    }

    if (event.key === "Tab") {
        event.preventDefault();
        projectModalClose.focus();
    }
});

menuButton.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen
        ? (currentLanguage === "en" ? "Close menu" : "Tutup menu")
        : (currentLanguage === "en" ? "Open menu" : "Buka menu"));

    const icon = menuButton.querySelector("i");
    icon.classList.toggle("bx-menu");
    icon.classList.toggle("bx-x");
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", currentLanguage === "en" ? "Open menu" : "Buka menu");

        const icon = menuButton.querySelector("i");
        icon.classList.add("bx-menu");
        icon.classList.remove("bx-x");
    });
});

const updateScrollState = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);

    const pageHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const progress = pageHeight ? (window.scrollY / pageHeight) * 100 : 0;

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    let currentSection = "";

    sections.forEach((section) => {
        if (section.id && window.scrollY >= section.offsetTop - 180) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
};

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const updateThemeControl = () => {
    const isLight = document.body.classList.contains("light-theme");
    const icon = themeToggle.querySelector("i");
    icon.classList.toggle("bx-sun", !isLight);
    icon.classList.toggle("bx-moon", isLight);
    themeToggle.setAttribute(
        "aria-label",
        currentLanguage === "en"
            ? (isLight ? "Enable dark theme" : "Enable light theme")
            : (isLight ? "Aktifkan tema gelap" : "Aktifkan tema terang")
    );
    themeToggle.setAttribute("aria-pressed", String(isLight));
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        isLight ? "#f4f8fc" : "#061426"
    );
};

updateThemeControl();
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    updateThemeControl();
});

/* Cursor glow */
document.addEventListener("mousemove", (event) => {
    if (cursorGlow) {
        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;
    }
});

/* Efek sparkle setiap klik */
document.addEventListener("click", (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || event.detail === 0) return;

    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement("span");
        sparkle.className = "sparkle";

        sparkle.style.left = `${event.clientX}px`;
        sparkle.style.top = `${event.clientY}px`;
        sparkle.style.setProperty("--x", `${Math.random() * 120 - 60}px`);
        sparkle.style.setProperty("--y", `${Math.random() * 120 - 60}px`);

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 700);
    }
});

const contactForm = document.querySelector(".contact-form");
const contactStatus = document.querySelector("#contact-status");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = String(formData.get("subject") || (currentLanguage === "en" ? "Message from website" : "Pesan dari website"));
    const body = [
        `${currentLanguage === "en" ? "Name" : "Nama"}: ${formData.get("name")}`,
        `Email: ${formData.get("email")}`,
        `${currentLanguage === "en" ? "Phone" : "Telepon"}: ${formData.get("phone") || "-"}`,
        "",
        String(formData.get("message"))
    ].join("\n");
    const mailto = `mailto:aliefazfar773@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    contactStatus.textContent = currentLanguage === "en"
        ? "Your email app will open so you can send your message."
        : "Aplikasi email akan dibuka untuk mengirim pesan Anda.";
    window.location.href = mailto;
});

if (typeof ScrollReveal !== "undefined") {
    ScrollReveal({
        distance: "40px",
        duration: 1000,
        delay: 100,
        reset: false
    });

    ScrollReveal().reveal(
        ".stats, .about-content, .about-image, .section-heading, .service-card, .project-card, .contact-form",
        {
            origin: "bottom",
            interval: 100
        }
    );
}