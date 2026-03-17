const root = document.documentElement;
const header = document.querySelector("header");
const body = document.body;

let ticking = false;

function syncHeaderOffset() {
  if (!header) {
    return;
  }

  root.style.setProperty("--header-offset", `${header.offsetHeight}px`);
}

function syncDockState() {
  const dockThreshold = Math.min(window.innerHeight * 0.28, 280);
  const revealRange = dockThreshold + Math.min(window.innerHeight * 0.18, 120);
  const revealProgress = Math.min(window.scrollY / revealRange, 1);

  root.style.setProperty("--image-reveal", revealProgress.toFixed(3));

  const shouldDock = window.innerWidth > 900 && window.scrollY > dockThreshold;

  body.classList.toggle("is-scrolled", shouldDock);
}

function syncLayout() {
  syncHeaderOffset();
  syncDockState();
}

function onScroll() {
  if (ticking) {
    return;
  }

  ticking = true;

  window.requestAnimationFrame(() => {
    syncDockState();
    ticking = false;
  });
}

syncLayout();
window.addEventListener("DOMContentLoaded", syncLayout);
window.addEventListener("load", syncLayout);
window.addEventListener("resize", syncLayout);
window.addEventListener("scroll", onScroll, { passive: true });
