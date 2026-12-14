// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

const setMenu = (open) => {
  navLinks.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
};

navToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("is-open"));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    setMenu(false);
    navToggle.focus();
  }
});

// Mark the nav link of the section in the middle of the screen
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = navLinks.querySelector(`.nav__link[href="#${entry.target.id}"]`);
      if (!link) return;
      if (entry.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);
document.querySelectorAll("main > section").forEach((section) => sectionObserver.observe(section));

// Scroll reveal — each element plays once, then stays put
const revealEls = document.querySelectorAll(
  ".hero__text, .hero__photo, .projects .eyebrow, .projects__intro, .project, .approach__head, .principle, .journey__head, .journey__cards, .panel, .contact__head, .contact__links"
);
revealEls.forEach((el) => el.classList.add("reveal"));

// Projects heading: its two sentences reveal in sequence
const projectsTitle = document.querySelector(".projects .section__title");
projectsTitle.classList.add("title-reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -10% 0px" }
);
[...revealEls, projectsTitle].forEach((el) => revealObserver.observe(el));
