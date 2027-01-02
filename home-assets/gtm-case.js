const root = document.getElementById('tale'), steps = [...root.querySelectorAll('.steps > li')];
const scenes = [...root.querySelectorAll('.scene')].map(el => { const [a, b] = el.dataset.steps.split('-').map(Number); return { el, a, b }; });
const num = document.getElementById('tale-n'), what = document.getElementById('tale-what'), note = document.getElementById('tale-note');
const chapters = [...document.querySelectorAll('.chapters a')], still = matchMedia('(prefers-reduced-motion:reduce)');
const clamp = t => Math.max(0, Math.min(1, t));
root.classList.add('is-live'); root.parentElement.classList.add('has-rail');

const words = steps.map(s => { const d = document.createElement('div'); d.className = 'words'; d.append(...s.childNodes); s.append(d); return d; });
const now = document.getElementById('tale-now'), labels = []; steps.forEach((s, i) => labels.push(s.querySelector('.label')?.textContent || labels[i - 1]));
const board = root.querySelector('.board'), stage = root.querySelector('.stage'), isPhone = () => innerWidth <= 704;
let hold = [], line = [], need = [], after = [], start = 0;
function level() {
  if (isPhone()) return;
  const pinned = parseFloat(getComputedStyle(board).top);
  steps.forEach((s, i) => {
    const scene = scenes.find(x => i >= x.a && i <= x.b), y = +scene.el.dataset.top.split(',')[i - scene.a];
    const at = stage.offsetTop + y * stage.offsetWidth / 400 - .188 * parseFloat(getComputedStyle(s.querySelector('.say')).fontSize);
    need[i] = words[i].offsetHeight; line[i] = pinned + at; hold[i] = Math.min(line[i], innerHeight - need[i] - 24);
    if (!i) { start = at; s.style.setProperty('--start', at + 'px'); }
    after[i] = i < steps.length - 1 ? innerHeight * .2 : Math.max(0, board.offsetHeight - at - need[i]); s.style.setProperty('--after', after[i] + 'px');
    s.style.setProperty('--at', hold[i] + 'px'); s.style.setProperty('--need', need[i] + 'px');
  });
}
const arrives = i => steps[i].getBoundingClientRect().top + scrollY + (i ? 0 : start) - line[i];
const leaves = i => steps[i].getBoundingClientRect().bottom + scrollY - after[i] - need[i] - hold[i];

function progress() {
  if (!isPhone()) {
    for (let i = 0; i < steps.length - 1; i++) { const to = arrives(i + 1); if (scrollY < to) { const from = Math.min(leaves(i), to - 1); return i + clamp(((scrollY - from) / (to - from) - .3) / .5); } }
    return steps.length - 1;
  }
  const mid = innerHeight * .8, at = steps.map(s => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
  if (mid <= at[0]) return 0;
  for (let i = 0; i < steps.length - 1; i++) if (mid < at[i + 1]) {
    const d = at[i + 1] - at[i], t = (mid - at[i]) / d, read = (words[i].lastElementChild.getBoundingClientRect().bottom - at[i]) / d;
    const from = Math.min(.55, Math.max(.22, read)); return i + clamp((t - from) / (.8 - from));
  }
  return steps.length - 1;
}
let last = -1;
function draw() {
  let p = progress(); const i = Math.round(p); if (still.matches) p = i;
  for (const s of scenes) {
    const on = p >= s.a - .5 && p < s.b + .5;
    s.el.classList.toggle('is-on', on);
    s.el.dataset.local = Math.max(0, Math.min(s.b - s.a, i - s.a));
  }
  if (i === last) return; last = i;
  const d = steps[i].dataset;
  words.forEach((w, k) => w.classList.toggle('is-now', k === i)); now.textContent = labels[i]; num.textContent = d.n || ''; what.textContent = d.what; note.textContent = d.note || '';
  chapters.forEach((c, k) => { const on = k === +d.ch; c.classList.toggle('on', on); on ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'); });
}
let due = 0; const ask = () => { due ||= requestAnimationFrame(() => { due = 0; draw(); }); };
addEventListener('resize', level);
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
root.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { level(); ask(); }));
document.fonts.ready.then(() => { level(); ask(); }); level(); draw();

const pic = document.getElementById('open-pic');
new IntersectionObserver(([e]) => pic.classList.toggle('play', e.isIntersecting), { threshold: .5 }).observe(pic);

function jump(id) {
  const i = steps.findIndex(s => s.id === id); if (i < 0) return false;
  let to = arrives(i) + 1;
  if (isPhone()) {
    const pin = document.querySelector('.pin'), r = steps[i].getBoundingClientRect(), clear = parseFloat(getComputedStyle(pin).top) + pin.offsetHeight;
    to = scrollY + (i ? Math.min(r.top + r.height / 2 - innerHeight * .8, words[i].getBoundingClientRect().top - clear - board.offsetHeight - 24) : root.getBoundingClientRect().top - clear);
  }
  scrollTo({ top: to, behavior: 'instant' });
  draw();
  const h = steps[i].querySelector('.say'); h.tabIndex = -1; h.focus({ preventScroll: true });
  return true;
}
chapters.forEach(a => a.addEventListener('click', e => { if (jump(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
if (location.hash) document.fonts.ready.then(() => jump(location.hash.slice(1)));
