const rail = document.querySelector(".reader-rail");
const masthead = document.querySelector(".masthead");
const fill = rail.querySelector(".reader-rail__fill");
const links = [...rail.querySelectorAll("a[href^='#']")];
const targets = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))));
let activeIndex = 0;
let frame = 0;

function updateRail() {
  frame = 0;
  const y = window.scrollY;
  const readingLine = masthead.getBoundingClientRect().bottom + 32;
  const end = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const starts = targets.map((target, index) => index === 0 ? 0 :
    Math.min(end, Math.max(0, y + target.getBoundingClientRect().top - readingLine)));
  const current = Math.max(0, starts.findLastIndex(start => start <= y + 1));
  const next = starts[current + 1];
  const distance = (next ?? end) - starts[current];
  const fraction = distance > 0 ? Math.min(1, Math.max(0, (y - starts[current]) / distance)) : 1;
  // Each heading owns a marker. Fill the gap in proportion to reading within that section.
  const progress = (current + fraction * (next === undefined ? .5 : 1)) / (links.length - .5);
  fill.style.transform = `scaleY(${progress})`;

  if (current !== activeIndex) {
    links[activeIndex].removeAttribute("aria-current");
    links[current].setAttribute("aria-current", "location");
    activeIndex = current;
  }
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateRail);
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("hashchange", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.querySelector(".plain-grid"));
document.fonts.ready.then(scheduleUpdate);
updateRail();

rail.addEventListener("pointerenter", () => delete rail.dataset.dismissed);
rail.addEventListener("focusin", () => delete rail.dataset.dismissed);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && (rail.matches(":hover") || rail.contains(document.activeElement))) {
    rail.dataset.dismissed = "";
  }
});

rail.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = targets[links.indexOf(link)];
  requestAnimationFrame(() => {
    if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    scheduleUpdate();
  });
});
