const still = matchMedia('(prefers-reduced-motion:reduce)');
const ease = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, clamp = t => Math.max(0, Math.min(1, t));
const seeded = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const shuffled = (n, rnd) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const GROUPS = [
  { g: 'company', n: 58, kept: 58, row: 0, col: 0, cols: 40 },
  { g: 'ceo', n: 146, kept: 75, row: 1, col: 0, cols: 25 },
  { g: 'cto', n: 78, kept: 24, row: 1, col: 27, cols: 13 },
  { g: 'mentions', n: 87, kept: 37, row: 2, col: 0, cols: 40 },
  { g: 'rivals', n: 33, kept: 33, row: 3, col: 0, cols: 40 },
  { g: 'wider', n: 283, kept: 231, row: 4, col: 0, cols: 40 },
];
const BANDS = [2, 6, 3, 1, 8], COLS = 40, TOTAL = 1024, REPLIES = 110, PAIRED = ['ceo', 'cto', 'mentions'];   // rows of squares in each band; about three quarters of the CEO's 146 were replies
const COUNTS = { ceo: '75 of 146', cto: '24 of 78', mentions: '37 of 87' };

class Field {
  constructor(stage) {
    this.stage = stage; this.canvas = stage.querySelector('canvas'); this.ctx = this.canvas.getContext('2d');
    this.names = Object.fromEntries([...stage.querySelectorAll('.names span')].map(el => [el.dataset.g, el]));
    this.rows = [...stage.querySelectorAll('.args .name')];
    const rnd = seeded(1024), grid = shuffled(TOTAL, rnd);
    this.dots = [];
    for (const group of GROUPS) {
      const place = shuffled(group.n, rnd);   // where each post sits in its block before the cut
      const rank = Array.from({ length: group.kept }, (_, k) => k).sort((a, b) => place[a] - place[b]);   // and after: the kept ones close up, in the same order
      const after = []; rank.forEach((k, r) => { after[k] = r; });
      const reply = shuffled(group.n, rnd);   // which of them are replies
      for (let k = 0; k < group.n; k++) this.dots.push({ group, k, place: place[k], after: after[k], kept: k < group.kept, hollow: group.g === 'ceo' && (k === 0 || reply[k] < REPLIES - 1), u: rnd(), v: rnd(), lag: rnd() * .3 });
    }
    this.one = this.dots.find(d => d.group.g === 'ceo' && d.k === 0);   // the one-word reply
    while (this.dots.length < TOTAL) this.dots.push({ group: null, u: rnd(), v: rnd(), lag: rnd() * .3 });
    this.dots.forEach((d, i) => { d.cell = grid[i]; d.now = null; });
    this.name = null; this.t = 1; this.frame = 0;
    new ResizeObserver(() => this.size()).observe(this.canvas);
    document.fonts.ready.then(() => this.size());
  }
  size() {
    const box = this.canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (!box.width || !box.height) return;
    this.W = box.width; this.H = box.height; this.canvas.width = Math.round(this.W * d); this.canvas.height = Math.round(this.H * d); this.ctx.setTransform(d, 0, 0, d, 0, 0);
    if (this.name) this.go(this.name, true);
  }
  aim(name) {
    const { W, H } = this, tag = parseFloat(getComputedStyle(this.stage.querySelector('.names')).fontSize) * 1.5;
    const gap = .7, rows = BANDS.reduce((a, b) => a + b, 0) + gap * (BANDS.length - 1);
    const cell = Math.min(W / COLS, (H - tag * BANDS.length) / rows), side = cell * .7;
    const top = []; BANDS.reduce((y, n, i) => { top[i] = y + tag; return y + tag + (n + gap) * cell; }, 0);
    const whole = Math.min(W, H) / 32; this.foot = name === 'all' ? whole * 31.7 : name === 'rows' ? H : tag * BANDS.length + rows * cell;   // where the drawing ends
    const x0 = -.15 * whole, y0 = -.15 * whole;
    const spot = (d, n) => ({ x: (d.group.col + n % d.group.cols + .35) * cell, y: top[d.group.row] + (Math.floor(n / d.group.cols) + .5) * cell });
    const box = this.canvas.getBoundingClientRect(), bars = this.rows.map(r => r.getBoundingClientRect());
    const out = this.dots.map(d => {
      const all = { x: x0 + (d.cell % 32 + .5) * whole, y: y0 + (Math.floor(d.cell / 32) + .5) * whole, s: whole * .7, a: 1, h: 0, g: 0 };
      if (name === 'all') return all;
      if (!d.group) return { ...all, y: all.y + whole * 3, a: 0 };   // off-topic: it drops away
      const was = { ...spot(d, d.place), s: side, a: 1, h: 0, g: 0 };
      if (name === 'groups') return was;
      if (name === 'replies') return { ...was, h: d.hollow ? 1 : 0, g: d.group.g === 'ceo' ? 0 : 1 };
      if (name === 'before') return { ...was, h: d.hollow ? 1 : 0, g: PAIRED.includes(d.group.g) ? 0 : 1 };
      if (!d.kept) return { ...was, a: 0 };
      const kept = { ...spot(d, d.after), s: side, a: 1, h: 0, g: 0 };
      if (name === 'paired') return kept;
      if (d.group.g !== 'wider' || !bars.length) return { ...kept, a: 0 };
      const bar = bars[d.after % 7], pad = side;
      return { x: bar.left - box.left + pad + d.u * (bar.width - 2 * pad), y: bar.top - box.top + pad + d.v * Math.max(0, bar.height - 2 * pad), s: side * .8, a: 1, h: 0, g: 0 };
    });
    const named = ['groups', 'replies', 'before', 'paired'].includes(name);
    for (const group of GROUPS) {
      const el = this.names[group.g]; if (!el) continue;
      el.style.left = group.col * cell + 'px'; el.style.top = top[group.row] - tag + 'px';
      el.classList.toggle('is-on', named);
      el.classList.toggle('is-dim', name === 'replies' ? group.g !== 'ceo' : name === 'before' && !PAIRED.includes(group.g));
      el.lastElementChild.textContent = name === 'paired' && COUNTS[group.g] ? COUNTS[group.g] : '';
    }
    return out;
  }
  go(name, snap) {
    if (!this.W) { this.name = name; return; }
    if (name === this.name && !snap) return;
    const to = this.aim(name); if (name !== this.name) this.was = this.name; this.stage.dataset.layout = this.name = name;
    this.dots.forEach((d, i) => { d.from = d.now || to[i]; d.to = to[i]; });
    this.start = performance.now(); this.t = snap || still.matches ? 1 : 0;
    cancelAnimationFrame(this.frame); this.tick();
  }
  tick() {
    const long = 850; if (this.t < 1) this.t = clamp((performance.now() - this.start) / long);
    this.draw(); if (this.t < 1) this.frame = requestAnimationFrame(() => this.tick());
  }
  draw() {
    const { ctx, W, H } = this; ctx.clearRect(0, 0, W, H);
    for (const d of this.dots) {
      const t = this.t >= 1 ? 1 : ease(clamp((this.t - d.lag) / (1 - .3))), f = d.from, o = d.to;
      const p = d.now = { x: mix(f.x, o.x, t), y: mix(f.y, o.y, t), s: mix(f.s, o.s, t), a: mix(f.a, o.a, t), h: mix(f.h, o.h, t), g: mix(f.g, o.g, t) };
      if (p.a < .02) continue;
      const v = Math.round(mix(13, 201, p.g)), s = p.s, x = p.x - s / 2, y = p.y - s / 2;
      ctx.globalAlpha = p.a; ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(x, y, s, s);
      if (p.h > .02) { const w = Math.max(1.25, s * .2); ctx.globalAlpha = p.a * p.h; ctx.fillStyle = '#fff'; ctx.fillRect(x + w, y + w, s - 2 * w, s - 2 * w); }
    }
    const ring = this.name === 'replies' ? this.t : this.was === 'replies' ? 1 - this.t : 0, p = this.one.now;
    if (ring > .02 && p) { const r = p.s * .5 + Math.max(3, p.s * .45); ctx.globalAlpha = ring; ctx.strokeStyle = 'rgb(13,13,13)'; ctx.lineWidth = Math.max(1.5, p.s * .16); ctx.strokeRect(p.x - r, p.y - r, 2 * r, 2 * r); }
    ctx.globalAlpha = 1;
  }
}

class Tale {
  constructor(el) {
    this.el = el; this.board = el.querySelector('.board'); this.steps = [...el.querySelectorAll('.steps > li')];
    this.parts = [...this.board.querySelectorAll('[data-on]')].map(part => { const [a, b] = part.dataset.on.split('-').map(Number); return { part, a, b: b ?? Infinity }; });
    this.n = this.board.querySelector('figcaption .n'); this.what = this.board.querySelector('figcaption .what');
    const field = this.board.querySelector('.field'); this.field = field && new Field(field);
    this.at = -1; this.seen = null; el.classList.add('is-live');
  }
  step() {
    const box = this.board.getBoundingClientRect(); let i = 0;
    if (isPhone()) { const line = box.bottom + (innerHeight - box.bottom) * .6; this.steps.forEach((s, k) => { if (s.querySelector('.say').getBoundingClientRect().top < line) i = k; }); return i; }
    const gone = this.gone(); this.from?.forEach((f, k) => { if (gone >= f) i = k; });
    return i;
  }
  gone() { return parseFloat(getComputedStyle(this.board).top) - this.el.getBoundingClientRect().top; }
  show(i) {
    this.board.dataset.step = i;
    for (const { part, a, b } of this.parts) part.classList.toggle('is-on', i >= a && i <= b);
  }
  measure() {
    const stage = this.board.querySelector('.stage'), frame = stage.getBoundingClientRect(); this.top = []; this.up = [];
    this.board.classList.add('is-measuring');
    this.steps.forEach((s, i) => {
      let top = 0, foot = frame.height; const name = s.dataset.field;
      if (name) {
        if (name === 'rows') top = stage.querySelector('.args ol').offsetTop;
        else if (this.field.W) { this.field.aim(name); foot = this.field.foot; }
      } else {
        this.show(i);
        const seen = [...stage.querySelectorAll('.scene *')].filter(e => !e.matches('.plane, .track') && !e.closest('svg, [data-on]:not(.is-on)') && getComputedStyle(e).visibility !== 'hidden').map(e => e.getBoundingClientRect()).filter(r => r.width && r.height);
        top = Math.min(...seen.map(r => r.top)) - frame.top; foot = Math.max(...seen.map(r => r.bottom)) - frame.top;
      }
      this.top[i] = Math.max(0, top); this.up[i] = Math.max(0, frame.height - foot);
    });
    if (this.field?.W && this.field.name) this.field.aim(this.field.name);   // measuring moved the blocks' names: put back the ones on show
    if (this.at >= 0) { this.show(this.at); this.board.style.setProperty('--up', this.up[this.at] + 'px'); }
    this.board.offsetHeight; this.board.classList.remove('is-measuring');
  }
  update() {
    const i = this.step(), seen = !this.el.dataset.before || this.board.getBoundingClientRect().top < innerHeight * .45;   // a picture that opens on a change waits to be looked at
    if (i === this.at && seen === this.seen) return;
    this.at = i; this.seen = seen;
    const d = this.steps[i].dataset; this.show(i); this.board.style.setProperty('--up', (this.up?.[i] || 0) + 'px');
    if (this.n) this.n.textContent = d.n || ''; this.what.textContent = d.what || '';
    if (this.field) { this.field.go(seen ? d.field : this.el.dataset.before); }
  }
}

const isPhone = () => innerWidth <= 704;
const tales = [...document.querySelectorAll('.nd .tale')].map(el => new Tale(el));
const steps = tales.flatMap(t => t.steps.map((s, k) => ({ t, k, s, last: k === t.steps.length - 1 })));
steps.forEach((x, i) => {
  x.words = document.createElement('div'); x.words.className = 'words'; x.words.append(...x.s.childNodes); x.s.append(x.words);
  x.say = x.s.querySelector('.say'); x.label = x.s.querySelector('.label')?.textContent || steps[i - 1].label;
});
const chapters = [...document.querySelectorAll('.chapters a')], now = document.getElementById('tale-now'), pin = document.querySelector('.pin');
document.querySelector('.story').classList.add('has-rail');
function update() {
  tales.forEach(t => t.update());
  const t = tales.filter((t, i) => !i || t.el.getBoundingClientRect().top < innerHeight * .6).pop(), x = steps.find(x => x.t === t && x.k === t.at);
  steps.forEach(y => y.words.classList.toggle('is-now', y === x));
  if (now.textContent !== x.label) now.textContent = x.label;
  chapters.forEach((c, k) => { const on = k === +x.s.dataset.ch; c.classList.toggle('on', on); on ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'); });
}
function level() {
  if (isPhone()) return;
  for (const t of tales) {
    t.measure(); const own = steps.filter(x => x.t === t), pinned = parseFloat(getComputedStyle(t.board).top), put = (x, name, v) => x.s.style.setProperty(name, v + 'px');
    for (const x of own) {
      x.at = t.board.querySelector('.stage').offsetTop + t.top[x.k] - .188 * parseFloat(getComputedStyle(x.say).fontSize);
      x.need = x.words.offsetHeight; x.hold = Math.min(x.at, innerHeight - x.need - 24 - pinned); x.after = x.last ? Math.max(0, t.board.offsetHeight - x.at - x.need) : innerHeight * .2;
      if (!x.k) put(x, '--start', x.at);
      put(x, '--at', pinned + x.hold); put(x, '--need', x.need); put(x, '--after', x.after);
    }
    const top = t.el.getBoundingClientRect().top;
    for (const x of own) { const r = x.s.getBoundingClientRect(); x.arrives = x.k ? r.top - top - x.at : 0; x.leaves = r.bottom - top - x.after - x.need - x.hold; }
    t.from = own.map((x, k) => k ? mix(Math.min(own[k - 1].leaves, x.arrives - 1), x.arrives, .55) : 0);
  }
}
const named = id => steps.find(x => x.s.id === id);
function jump(x, focus = true) {
  if (!x) return false;
  const clear = parseFloat(getComputedStyle(pin).top) + pin.offsetHeight;
  const to = !isPhone() ? Math.max(x.arrives - x.t.gone() + 1, x === steps[0] ? x.t.el.getBoundingClientRect().top - clear : -Infinity)
    : x.k ? x.say.getBoundingClientRect().top - clear - x.t.board.offsetHeight - 24 : x.t.el.getBoundingClientRect().top - clear;
  scrollTo({ top: scrollY + to, behavior: 'instant' });
  update(); if (focus) { x.say.tabIndex = -1; x.say.focus({ preventScroll: true }); }
  return true;
}
chapters.forEach(a => a.addEventListener('click', e => { if (jump(named(a.hash.slice(1)))) { e.preventDefault(); history.replaceState(null, '', a.hash); } }));
let due = 0; const ask = () => { due ||= requestAnimationFrame(() => { due = 0; update(); }); };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => { level(); ask(); });
document.querySelectorAll('.nd details').forEach(d => d.addEventListener('toggle', () => {
  const x = steps.find(x => x.s.contains(d)), was = x.t.at; level(); update();
  if (!isPhone() && was === x.k && x.t.at !== x.k) jump(x, false);   // closing a long one must not skip the reader ahead
}));
level(); update();
document.fonts.ready.then(() => { level(); ask(); if (location.hash) jump(named(location.hash.slice(1))); });
