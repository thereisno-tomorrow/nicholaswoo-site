const root = document.getElementById('build'), canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
const steps = [...root.querySelectorAll('.steps li')], num = document.getElementById('board-n'), what = document.getElementById('board-what'), note = document.getElementById('board-note'), real = document.getElementById('one-claim'), wall = document.getElementById('wall'), blocks = [...root.querySelectorAll('[data-at]')], culprit = document.getElementById('culprit'), judge = document.getElementById('judge');
const FACTS = 6814, CLAIMS = 402, ARGS = 48, still = matchMedia('(prefers-reduced-motion:reduce)');
let INK, FLAW; const inks = () => { const css = getComputedStyle(document.documentElement); INK = css.getPropertyValue('--ink').trim(); FLAW = css.getPropertyValue('--flaw').trim(); }; inks();
const HIT = new Set([2, 9, 13, 20, 23, 28, 35, 38, 45]);   // nine arguments: where the bad claim began, and the eight it was copied into
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const ease = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, clamp = t => Math.max(0, Math.min(1, t));

root.classList.add('is-live'); root.parentElement.classList.add('has-rail');
const words = steps.map(s => { const d = document.createElement('div'); d.className = 'words'; d.append(...s.childNodes); s.append(d); return d; });
const tags = steps.map(s => s.querySelector('.label').textContent), now = document.getElementById('now'), chapters = [...document.querySelectorAll('.chapters a')];
const board = root.querySelector('.board'), stage = root.querySelector('.stage'), results = document.getElementById('does-it-work'), resultsTag = results.parentElement.querySelector('.label').textContent;
const isPhone = () => innerWidth <= 704;
const COUNTS = [[16, 149, 223, 77, 34, 940, 128, 54], [39, 290, 58, 10, 148, 40, 82, 31], [29, 370, 105, 18, 290, 75, 202, 78], [15, 314, 44, 24, 112, 42, 269, 32], [13, 118, 33, 8, 192, 31, 50, 24], [16, 96, 87, 16, 12, 33, 44, 34], [5, 7, 0, 9, 4, 8, 122, 34], [9, 30, 67, 5, 15, 19, 27, 51], [79, 173, 167, 136, 21, 78, 335, 52], [81, 25, 33, 14, 3, 34, 3, 23]];
const WHO = ['Companies|buying agents', 'Agent|companies', 'Owners of the|record systems', 'AI labs,|big clouds', 'Tools and|security', 'Service|firms', 'Regulators,|standards', 'Investors,|analysts', 'Earlier|markets', 'Market as|a whole'];
const SHORT = ['Buyers', 'Agent firms', 'Record systems', 'AI labs, clouds', 'Tools, security', 'Service firms', 'Regulators', 'Investors', 'Past markets', 'Whole market'];   // one line each, where the rows are too low for two
const WHAT = ['Who|they are', 'Offers,|prices', 'Money', 'Who|decides', 'What|agents|can do', 'Results', 'Contracts,|law', 'Plans,|views'];
const cells = COUNTS.flatMap((row, r) => row.flatMap((n, c) => Array(n).fill({ r, c })));
const facts = Array.from({ length: FACTS }, (_, i) => ({ cell: cells[i], u: rnd(), v: rnd(), lag: rnd() * .45, claim: Math.floor(i * CLAIMS / FACTS) }));
const first = new Map(); facts.forEach((f, i) => { if (!first.has(f.claim)) first.set(f.claim, i); f.k = i - first.get(f.claim); });
facts.map((f, i) => [f.cell.c * FACTS + i, f]).sort((a, b) => a[0] - b[0]).forEach(([, f], n) => { f.foot = Math.floor(n * 7 / FACTS); f.spot = n % 16; });
const ROWS = [[0, 4], [1, 3], [2, 2]];
const SLOT = ROWS.flatMap(([r, n]) => Array.from({ length: n }, (_, c) => ({ r, off: c - (n - 1) / 2 })));
const claims = Array.from({ length: CLAIMS }, (_, c) => { const s = Math.floor(c / ARGS); return { arg: c % ARGS, slot: SLOT[s], bad: s === 1 && HIT.has(c % ARGS), lag: rnd() * .35 }; });
let W, H, grid, stack, table;

function size() {
  const box = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
  W = box.width; H = box.height; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  const cols = Math.ceil(Math.sqrt(CLAIMS * W / H)), rows = Math.ceil(CLAIMS / cols);
  const pitch = Math.min(W / cols, H / rows);
  grid = { cols, pitch, b: pitch * .66, x: (W - pitch * cols) / 2, y: (H - pitch * rows) / 2 };
  const small = W < 460, font = small ? 11 : 13, left = small ? 78 : 108, turned = small || (W - left) / WHAT.length < 66, top = small ? 72 : turned ? 84 : 56;   // turned: the headings run upwards
  table = { small, font, left, top, turned, cw: (W - left) / WHAT.length, ch: (H - top) / WHO.length };
  const said = culprit.lastElementChild, room = Math.min(H * (small ? .66 : .68), H - said.offsetTop - said.offsetHeight - 6), ac = W / room > 1.05 ? 8 : 6, ar = ARGS / ac, cw = W / ac, ch = room / ar, b = Math.min(cw * .84 / 4, ch * .72 / 3);
  stack = { ac, cw, ch, b, y: H - room };   // the bad claim, in words, sits above them
  level(); draw(); lift(Math.round(progress()));
}
function top(i) {
  const row = n => wall.querySelector(n).offsetTop;
  return [() => 0, () => { const { b, ys } = frame(); return ys[0] - b * .8; }, () => real.firstElementChild.offsetTop, () => real.firstElementChild.offsetTop, () => grid.y,
    () => row('.bigger') - 16, () => row('.bigger'), () => row('.top'), () => culprit.firstElementChild.offsetTop, () => judge.firstElementChild.offsetTop][i]();
}
let hold = [], line = [], need = [], after = [], start = 0;
function level() {
  if (isPhone() || !table) return;
  const pinned = parseFloat(getComputedStyle(board).top), bar = document.querySelector('.pin'), clear = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight + 28 - pinned;   // nothing holds where the bar fades it out
  steps.forEach((s, i) => {
    const at = Math.max(clear, stage.offsetTop + top(i) - .188 * parseFloat(getComputedStyle(s.querySelector('.say')).fontSize));
    need[i] = words[i].offsetHeight; line[i] = pinned + at; hold[i] = Math.min(line[i], innerHeight - need[i] - 24);
    if (!i) { start = at; s.style.setProperty('--start', at + 'px'); }
    after[i] = i < steps.length - 1 ? innerHeight * .2 : Math.max(0, board.offsetHeight - at - need[i]); s.style.setProperty('--after', after[i] + 'px');
    s.style.setProperty('--at', hold[i] + 'px'); s.style.setProperty('--need', need[i] + 'px');
  });
}
const arrives = i => steps[i].getBoundingClientRect().top + scrollY + (i ? 0 : start) - line[i];
const leaves = i => steps[i].getBoundingClientRect().bottom + scrollY - after[i] - need[i] - hold[i];
function progress() {   // 0 to 9: which step is level with the picture, and how far towards the next; each picture holds until its text has been read
  if (!isPhone()) {
    if (!line.length) return 0;
    for (let i = 0; i < steps.length - 1; i++) { const to = arrives(i + 1); if (scrollY < to) { const from = Math.min(leaves(i), to - 1); return i + clamp(((scrollY - from) / (to - from) - .2) / .7); } }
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
let told = '';
function tell(i) {
  words.forEach((w, k) => w.classList.toggle('is-now', k === i));
  const done = results.getBoundingClientRect().top < innerHeight * .55, tag = done ? resultsTag : tags[i], on = done ? chapters.length - 1 : +steps[i].dataset.ch;
  if (told === on + tag) return; told = on + tag; now.textContent = tag;
  chapters.forEach((c, k) => { c.classList.toggle('on', k === on); k === on ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'); });
}
function draw() {
  if (!table) return;   // not measured yet
  let p = progress(); if (still.matches) p = Math.round(p);
  ctx.clearRect(0, 0, W, H);
  if (p > .3 && p < 1.3) whole(clamp((p - .5) / .5), 1 - clamp((p - 1) / .25), p >= .6, clamp((p - .4) / .2));
  if (p < .6) gather(clamp((p - .06) / .54));
  const loose = p < 1 ? 0 : clamp((p - 3.2) / .15);   // the matrix comes back to be gathered into claims
  const seen = p < 2 ? clamp((p - 1.35) / .3) : 1 - clamp((p - 3.02) / .18);
  real.style.opacity = seen; real.style.visibility = seen ? 'visible' : 'hidden'; real.classList.toggle('is-attacked', p >= 2.5);
  const pack = clamp((p - 3.25) / .55), solid = clamp((p - 3.82) / .18), join = p > 7 ? 1 : 0, spread = ease(clamp((p - 7.7) / .3)), dot = table.small ? 1.4 : 2;
  const up = p < 7 ? clamp((p - 4.2) / .08) : 1 - clamp((p - 7.03) / .12);
  wall.style.opacity = up; wall.style.visibility = up ? 'visible' : 'hidden'; blocks.forEach(b => { const gone = p >= (b.dataset.off || 99); b.classList.toggle('is-gone', gone); b.classList.toggle('is-set', !gone && p >= b.dataset.at); });
  const show = (el, a) => { el.style.opacity = a; el.style.visibility = a ? 'visible' : 'hidden'; };
  show(culprit, p < 8 ? clamp((p - 7.15) / .05) : 1 - clamp((p - 8.05) / .15)); show(judge, clamp((p - 8.22) / .05));
  const shown = p < 7 ? solid * (1 - clamp((p - 4) / .25)) : clamp((p - 7.5) / .15) * (1 - clamp((p - 8.05) / .15));   // the claims step back while the one argument goes up, then return as stacks
  const place = claims.map((c, i) => {
    const t = ease(clamp((join - c.lag) / .65)), b = mix(grid.b, stack.b * .9, t);
    const gx = grid.x + (i % grid.cols + .5) * grid.pitch, gy = grid.y + (Math.floor(i / grid.cols) + .5) * grid.pitch;
    const sx = (c.arg % stack.ac + .5) * stack.cw + c.slot.off * stack.b, sy = stack.y + (Math.floor(c.arg / stack.ac) + .86) * stack.ch - (c.slot.r + .5) * stack.b;
    return { x: mix(gx, sx, t), y: mix(gy, sy, t), b };
  });
  if (solid < 1 && loose) {
    ctx.globalAlpha = loose; ctx.fillStyle = INK;
    for (const f of facts) {
      const t = ease(clamp((pack - f.lag) / .55)), c = place[f.claim], q = c.b / 4.25;
      const tx = c.x - c.b / 2 + (f.k % 4 + .56) * q, ty = c.y - c.b / 2 + (Math.floor(f.k / 4) % 4 + .56) * q;
      const s = mix(dot, q * .56, t), { left, top, cw, ch } = table;
      const mx = left + (f.cell.c + .09 + f.u * .82) * cw, my = top + (f.cell.r + .09 + f.v * .82) * ch;
      ctx.fillRect(mix(mx, tx, t) - s / 2, mix(my, ty, t) - s / 2, s, s);
    }
  }
  ctx.globalAlpha = 1;
  if (p < .25) labels(1 - clamp(p / .25));
  if (shown) claims.forEach((c, i) => {
    const { x, y, b } = place[i], hit = HIT.has(c.arg);
    ctx.globalAlpha = shown * (hit ? 1 : mix(1, .14, spread)); ctx.fillStyle = INK; ctx.fillRect(x - b / 2, y - b / 2, b, b);
    if (c.bad && spread) { ctx.globalAlpha = spread; ctx.fillStyle = FLAW; ctx.fillRect(x - b / 2, y - b / 2, b, b); }
  });
  ctx.globalAlpha = 1;
  const i = Math.round(p), s = steps[i].dataset, low = p > 3.05 && p < 3.5 ? 4 : i;   // the caption drops before the facts come back, so they never cross it
  if (what.textContent !== s.what) { num.textContent = s.n; what.textContent = s.what; note.classList.toggle('is-off', p >= .5); }
  if (low !== lifted) lift(low);
  tell(i);
}
let lifted = -1;
function lift(i) {
  lifted = i;
  const scene = { 2: real, 3: real, 5: wall, 6: wall, 7: wall, 9: judge }[i], cap = what.parentElement;
  if (!scene || innerWidth <= 704) { cap.style.translate = ''; return; }
  const parts = [...scene.children].filter(e => !(i === 2 && e.matches('.against')));
  cap.style.translate = `0 ${Math.min(0, Math.max(...parts.map(e => e.offsetTop + e.offsetHeight)) + 8 - scene.offsetHeight)}px`;
}
const TIERS = ['The|conclusion', 'Bigger|arguments', 'Small claims,|attacked', 'Checked|facts'], BROKE = 4, UNDER = [0, 0, 1, 1, null, 2, 2];
function frame() {
  const { left } = table, cw = (W - left) / 7, b = Math.min(cw * .62, H * .1);
  return { b, ys: [.1, .36, .63, .88].map(f => f * H), x: i => left + (i + .5) * cw };
}
function gather(m) {
  const { left, top, cw, ch, small } = table, { b, ys, x } = frame(), q = b / 4, dot = small ? 1.4 : 2;
  ctx.globalAlpha = 1; ctx.fillStyle = INK;
  for (const f of facts) {
    const t = ease(clamp((m - f.lag) / .55)), s = mix(dot, q * .5, t);
    const mx = left + (f.cell.c + .09 + f.u * .82) * cw, my = top + (f.cell.r + .09 + f.v * .82) * ch;
    const tx = x(f.foot) - b / 2 + (f.spot % 4 + .5) * q, ty = ys[3] - b / 2 + (Math.floor(f.spot / 4) + .5) * q;
    ctx.fillRect(mix(mx, tx, t) - s / 2, mix(my, ty, t) - s / 2, s, s);
  }
}
function whole(t, alpha, landed, named) {   // landed: the facts have arrived, so the squares are drawn here from now on
  const { small, font } = table, line = font * 1.1, { b, ys, x } = frame();
  const up = [x(.5), x(2.5), x(5.5)], top = x(3);
  const show = r => alpha * ease(clamp((t - (3 - r) * .2) / .3));   // the bottom row first
  const box = (cx, cy, s, a) => { ctx.globalAlpha = a; ctx.fillStyle = INK; ctx.fillRect(cx - s / 2, cy - s / 2, s, s); };
  const link = (x1, y1, x2, y2, a) => { ctx.globalAlpha = a; ctx.strokeStyle = INK; ctx.lineWidth = small ? 1.5 : 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
  ctx.font = `600 ${font}px ${getComputedStyle(canvas).fontFamily}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  TIERS.forEach((text, r) => { ctx.globalAlpha = r === 3 ? alpha * named : show(r); ctx.fillStyle = INK; text.split('|').forEach((s, i) => ctx.fillText(s, 0, ys[r] + (i - .5) * line)); });
  up.forEach(u => link(u, ys[1], top, ys[0], show(0)));
  UNDER.forEach((u, i) => { link(x(i), ys[3] - b * .6, x(i), ys[2] + b / 2, show(2)); if (u !== null) link(x(i), ys[2], up[u], ys[1], show(1)); });
  UNDER.forEach((u, i) => {
    const q = b / 4; ctx.globalAlpha = landed ? alpha : 0; ctx.fillStyle = INK;
    for (let k = 0; k < 16; k++) ctx.fillRect(x(i) - b / 2 + (k % 4 + .25) * q, ys[3] - b / 2 + (Math.floor(k / 4) + .25) * q, q * .5, q * .5);
    if (i !== BROKE) return box(x(i), ys[2], b, show(2));
    const l = Math.max(2, b * .07), h = b / 2 - l / 2, a = show(2), cx = x(i), cy = ys[2];   // the one the rival broke, marked as in the results
    ctx.globalAlpha = a; ctx.strokeStyle = FLAW; ctx.lineWidth = l; ctx.strokeRect(cx - h, cy - h, 2 * h, 2 * h);
    ctx.beginPath(); ctx.moveTo(cx - h, cy - h); ctx.lineTo(cx + h, cy + h); ctx.stroke();
  });
  up.forEach(u => box(u, ys[1], b * 1.25, show(1))); box(top, ys[0], b * 1.6, show(0));
  ctx.globalAlpha = 1;
}
function labels(alpha) {
  const { turned, font, left, top, cw, ch } = table, line = font * 1.1;
  ctx.globalAlpha = alpha; ctx.fillStyle = INK; ctx.font = `600 ${font}px ${getComputedStyle(canvas).fontFamily}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const lines = (text, x, y) => { const t = text.split('|'); t.forEach((s, i) => ctx.fillText(s, x, y + (i - (t.length - 1) / 2) * line)); };
  (ch < line * 2 ? SHORT : WHO).forEach((t, r) => lines(t, 0, top + (r + .5) * ch));
  WHAT.forEach((t, c) => {
    if (turned) { ctx.save(); ctx.translate(left + (c + .5) * cw, top - 4); ctx.rotate(-Math.PI / 2); lines(t.replace('What|agents|can do', 'What agents|can do'), 0, 0); ctx.restore(); }
    else { const n = t.split('|').length; lines(t, left + (c + .09) * cw, top - 6 - n * line / 2); }
  });
  ctx.globalAlpha = 1;
}
let due = 0; const ask = () => { due ||= requestAnimationFrame(() => { due = 0; draw(); }); };
addEventListener('scroll', ask, { passive: true }); new ResizeObserver(size).observe(canvas); addEventListener('resize', () => { level(); ask(); }); document.fonts.ready.then(() => { level(); ask(); });
new MutationObserver(() => { inks(); ask(); }).observe(document.documentElement, { attributeFilter: ['data-theme'] });   // the dark switch
const pic = document.getElementById('open-pic');
new IntersectionObserver(([e]) => pic.classList.toggle('play', e.isIntersecting), { threshold: .5 }).observe(pic);
function jump(id) {
  const i = steps.findIndex(s => s.id === id); if (i < 0) return false;
  let to = arrives(i) + 1;
  if (isPhone()) {
    const pin = document.querySelector('.pin'), r = steps[i].getBoundingClientRect(), clear = parseFloat(getComputedStyle(pin).top) + pin.offsetHeight;
    to = scrollY + (i ? Math.min(r.top + r.height / 2 - innerHeight * .8, words[i].getBoundingClientRect().top - clear - board.offsetHeight - 24) : root.getBoundingClientRect().top - clear);
  }
  scrollTo({ top: to, behavior: 'instant' }); draw();
  const h = steps[i].querySelector('.say'); h.tabIndex = -1; h.focus({ preventScroll: true });
  return true;
}
chapters.forEach(a => a.addEventListener('click', e => { if (jump(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
if (location.hash) document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => jump(location.hash.slice(1)) || document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))));   // the second frame: the page has measured itself by then
