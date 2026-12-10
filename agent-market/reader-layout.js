const root = document.documentElement;
const masthead = document.querySelector('.masthead');
const contents = document.querySelector('.lead-contents');
const summary = contents.querySelector('summary');
const widthSelect = document.querySelector('.lead-width-select');
const contentsLinks = [...contents.querySelectorAll('a[href^="#"]')];
const article = document.querySelector('.plain-grid .article');

function setWidth(width) {
  widthSelect.value = width;
  if (!widthSelect.value) widthSelect.value = 'article';
  root.dataset.readingWidth = widthSelect.value;
}

function readingLine() {
  return masthead.getBoundingClientRect().bottom + 32;
}

function syncWidthFromLocation() {
  setWidth(new URLSearchParams(location.search).get('width') ?? 'article');
}

syncWidthFromLocation();
window.addEventListener('popstate', syncWidthFromLocation);
widthSelect.hidden = false;

widthSelect.addEventListener('change', () => {
  const line = readingLine();
  const anchor = window.scrollY > 0 && [...article.querySelectorAll('h1,h2,h3,h4,p,li,summary,pre,table')]
    .find(node => node.getBoundingClientRect().bottom > line);
  const before = anchor && anchor.getBoundingClientRect();

  const width = widthSelect.value;
  setWidth(width);
  if (anchor) {
    const after = anchor.getBoundingClientRect();
    // Preserve the visible part of a paragraph when the new width rewraps it.
    const fraction = Math.max(0, (line - before.top) / before.height);
    const shift = after.top - before.top + fraction * (after.height - before.height);
    window.scrollBy(0, shift);
  }

  const url = new URL(location.href);
  if (width === 'article') url.searchParams.delete('width');
  else url.searchParams.set('width', width);
  history.replaceState(history.state, '', url);
});

contents.addEventListener('toggle', () => {
  if (!contents.open) return;
  const line = readingLine();
  const active = contentsLinks.findLast(link => {
    const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return section && section.getBoundingClientRect().top <= line;
  });
  for (const link of contentsLinks) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
});

contents.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  contents.open = false;
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (target) requestAnimationFrame(() => {
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });
});

function closeOutside(event) {
  if (contents.open && !contents.contains(event.target)) contents.open = false;
}

document.addEventListener('pointerdown', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (!contents.open || event.key !== 'Escape') return;
  contents.open = false;
  summary.focus({ preventScroll: true });
});
