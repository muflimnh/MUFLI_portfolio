/* Add real contact details and project URLs here when you are ready. */
const portfolioDetails = {
  contact: {
    email: "muflimubaris@gmail.com",
    phone: "0750954272",
    linkedin: "https://www.linkedin.com/in/mubaris-mufli-muhammath-007327363/",
    github: "https://github.com/muflimnh",
    location: "Colombo, Sri Lanka",
  },
  projectUrls: {
    colomboHomes: "https://www.thecolombohomes.lk",
    inbox: "https://www.inview.lk",
  },
};

const contactItems = [
  { key: "email", label: "EMAIL", placeholder: "Add your email" },
  { key: "phone", label: "PHONE", placeholder: "Add your phone" },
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
    const value = portfolioDetails.contact[key].trim();
    const safeLink = key === "email" && value.includes("@")
      ? `mailto:${value}`
      : key === "phone" && value
        ? `tel:${value.replace(/[^\d+]/g, "")}`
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
        itemValue.rel = "noreferrer";
        itemValue.append(" ↗");
      }
    }
    cell.append(itemLabel, itemValue);
    container.append(cell);
  });
}

function attachProjectCards() {
  document.querySelectorAll(".project-card").forEach((card) => {
    const toggle = () => {
      const isOpen = card.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".project-card[aria-expanded='true']").forEach((openCard) => {
        openCard.setAttribute("aria-expanded", "false");
      });
      card.setAttribute("aria-expanded", String(!isOpen));
    };
    card.setAttribute("aria-expanded", "false");
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });

  document.querySelectorAll("[data-project-url]").forEach((node) => {
    const url = safeUrl(portfolioDetails.projectUrls[node.dataset.projectUrl]);
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Open project ↗";
    link.addEventListener("click", (event) => event.stopPropagation());
    node.replaceWith(link);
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

  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function attachScrollReveals() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = document.querySelectorAll(".section-heading, .about-layout, .skills-title-row, .skill-group, .skills-footer, .projects-title-row, .project-card, .journey-section > h2, .journey-card, .contact-layout");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
    return;
  }
  revealTargets.forEach((target, index) => {
    target.classList.add("reveal");
    target.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
  });
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -55px 0px", threshold: 0.08 });
  revealTargets.forEach((target) => observer.observe(target));
}

renderContactDetails();
attachProjectCards();
attachNavigation();
attachScrollReveals();
