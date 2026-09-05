const header = document.getElementById("header");
const progressBar = document.getElementById("scrollProgress");
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("primaryNav");
const themeToggle = document.getElementById("themeToggle");
const toTop = document.getElementById("toTop");
const navLinks = [...nav.querySelectorAll("a")];
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const storedTheme = localStorage.getItem("theme");
if (storedTheme) {
    applyTheme(storedTheme);
} else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    applyTheme("light");
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = themeToggle.querySelector("i");
    icon.className = theme === "light" ? "fas fa-sun" : "fas fa-moon";
}

themeToggle.addEventListener("click", () => {
    const next =
        document.documentElement.getAttribute("data-theme") === "light"
            ? "dark"
            : "light";
    applyTheme(next);
    localStorage.setItem("theme", next);
});

function closeMenu() {
    nav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
}

navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

function onScroll() {
    const scrolled = window.scrollY;
    header.classList.toggle("scrolled", scrolled > 20);
    toTop.classList.toggle("show", scrolled > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = docHeight > 0 ? `${(scrolled / docHeight) * 100}%` : "0";
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const spy = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) =>
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`)
            );
        });
    },
    { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => spy.observe(section));

const revealer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
            if (entry.target.classList.contains("about-grid")) runCounters();
            if (entry.target.classList.contains("skills-grid")) fillSkills();
        });
    },
    { threshold: 0.2 }
);
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

function runCounters() {
    document.querySelectorAll(".stat-num").forEach((el) => {
        const target = Number(el.dataset.count);
        const start = performance.now();
        const duration = 1400;

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target).toString();
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

function fillSkills() {
    document.querySelectorAll(".skill-fill").forEach((el) => {
        el.style.width = `${el.dataset.level}%`;
    });
}

const roles = [
    "teach.",
    "tell stories.",
    "spark curiosity.",
    "make learning stick.",
];
const typedText = document.getElementById("typedText");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
    const current = roles[roleIndex];
    typedText.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {
        charIndex += 1;
        setTimeout(typeLoop, 90);
    } else if (deleting && charIndex > 0) {
        charIndex -= 1;
        setTimeout(typeLoop, 45);
    } else {
        if (!deleting) {
            deleting = true;
            setTimeout(typeLoop, 1600);
        } else {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeLoop, 240);
        }
    }
}
typeLoop();

const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
const emptyState = document.getElementById("projectsEmpty");

filters.forEach((button) => {
    button.addEventListener("click", () => {
        filters.forEach((f) => {
            f.classList.remove("is-active");
            f.setAttribute("aria-selected", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-selected", "true");

        const filter = button.dataset.filter;
        let visible = 0;

        projectCards.forEach((card) => {
            const match = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hide", !match);
            if (match) visible += 1;
        });

        emptyState.hidden = visible !== 0;
    });
});

const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

const validators = {
    name: (value) => (value.trim().length >= 2 ? "" : "Please enter your name."),
    email: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
            ? ""
            : "Please enter a valid email address.",
    message: (value) =>
        value.trim().length >= 10 ? "" : "Tell me a little more (10+ characters).",
};

function validateField(input) {
    const message = validators[input.name](input.value);
    const field = input.closest(".field");
    field.querySelector(".error").textContent = message;
    field.classList.toggle("invalid", Boolean(message));
    return !message;
}

form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("invalid")) {
            validateField(input);
        }
    });
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputs = [...form.querySelectorAll("input, textarea")];
    const valid = inputs.map(validateField).every(Boolean);

    if (!valid) {
        formNote.textContent = "Please fix the highlighted fields.";
        formNote.style.color = "#ff8787";
        return;
    }

    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    window.location.href = `mailto:rahafnk11@gmail.com?subject=${subject}&body=${body}`;
    formNote.textContent = "Opening your email app — thanks for reaching out!";
    formNote.style.color = "var(--secondary)";
    form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
