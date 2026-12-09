const portfolioDetails = {
  contact: {
    email: "muflimubaris@gmail.com",
    linkedin: "https://www.linkedin.com/in/mubaris-mufli-muhammath-007327363/",
    github: "https://github.com/muflimnh",
    location: "Colombo, Sri Lanka",
  },
};

const contactItems = [
  { key: "email", label: "EMAIL", placeholder: "Add your email" },
  { key: "linkedin", label: "LINKEDIN", placeholder: "Add your profile link" },
  { key: "github", label: "GITHUB", placeholder: "Add your profile link" },
  { key: "location", label: "LOCATION", placeholder: "Add your location" },
];

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function renderContactDetails() {
  const container = document.querySelector("#contact-details");
  if (!container) return;

  contactItems.forEach(({ key, label, placeholder }) => {
    const value = portfolioDetails.contact[key]?.trim() ?? "";
    const safeLink = key === "email" && value.includes("@")
      ? `mailto:${value}`
      : ["linkedin", "github"].includes(key)
        ? safeUrl(value)
        : "";

    const cell = document.createElement("div");
    cell.className = "contact-item";

    const itemLabel = document.createElement("span");
    itemLabel.className = "contact-item-label";
    itemLabel.textContent = label;

    const itemValue = document.createElement(safeLink ? "a" : "span");
    itemValue.className = value ? "contact-item-value" : "contact-item-value is-placeholder";
    itemValue.textContent = value || placeholder;

    if (safeLink) {
      itemValue.href = safeLink;
      if (safeLink.startsWith("http")) {
        itemValue.target = "_blank";
        itemValue.rel = "noopener noreferrer";
        itemValue.append(" ↗");
      }
    }

    cell.append(itemLabel, itemValue);
    container.append(cell);
  });
}

function attachNavigation() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!button || !nav) return;

  const setOpen = (isOpen) => {
    button.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
  };

  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function attachScrollReveals() {
  const targets = document.querySelectorAll(
    ".section-heading, .about-layout, .skills-title-row, .skill-group, .skills-footer, .projects-title-row, .project-card, .journey-section > h2, .journey-card, .contact-layout",
  );
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  targets.forEach((target, index) => {
    target.classList.add("reveal");
    target.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -55px 0px", threshold: 0.08 });

  targets.forEach((target) => observer.observe(target));
}

renderContactDetails();
attachNavigation();
attachScrollReveals();
