const reveals = document.querySelectorAll(".reveal");
const root = document.documentElement;
const body = document.body;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.35,
    rootMargin: "0px",
  }
);

reveals.forEach((element) => revealObserver.observe(element));

const updateScrollDrift = () => {
  if (!prefersReducedMotion.matches) {
    const drift = Math.min(window.scrollY * 0.035, 24);
    root.style.setProperty("--hero-drift", `${drift}px`);
  }
  body.classList.toggle("is-reading", window.scrollY > window.innerHeight * 0.78);
  ticking = false;
};

const requestScrollDrift = () => {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateScrollDrift);
};

updateScrollDrift();
window.addEventListener("scroll", requestScrollDrift, { passive: true });
