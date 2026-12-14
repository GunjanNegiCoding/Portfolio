// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav__links");

const setMenu = (open) => {
  navLinks.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", open);
};

navToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("is-open"));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Sticky nav border on scroll
const nav = document.getElementById("nav");
const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 8);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll reveal
const revealEls = document.querySelectorAll(
  ".section__head:not(.projects__head), .projects__head .eyebrow, .projects__intro, .project, .tool, .about__content, .contact__inner, .hero__text, .hero__photo"
);
revealEls.forEach((el) => el.classList.add("reveal"));

// Projects heading: its two lines reveal in sequence, once
const projectsTitle = document.querySelector(".projects .section__title");
projectsTitle.classList.add("title-reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
      if (entry.target === projectsTitle && entry.isIntersecting) observer.unobserve(projectsTitle);
    });
  },
  { threshold: 0, rootMargin: "0px 0px -20% 0px" }
);

revealEls.forEach((el) => observer.observe(el));
observer.observe(projectsTitle);
