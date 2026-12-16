// One song on a plain black page: the clause being sung sits in the middle,
// each word lights as it is sung, and key phrases arrive in flat red on cue.
// No picture. A title card starts the song.
const sound = document.querySelector('#soundtrack');
const soundButton = document.querySelector('.soundtrack-toggle');
const soundLabel = soundButton.querySelector('span');
const seek = document.querySelector('.seek');
const timeNow = document.querySelector('.time-now');
let seeking = false;
const soundError = document.querySelector('.sound-error');
const titleCard = document.querySelector('.title-card');
const panel = document.querySelector('.verse');
const panelSection = panel.querySelector('.verse-section');
const panelLine = panel.querySelector('.verse-line');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const song = JSON.parse(document.querySelector('#song-data').textContent);
const blocks = song.clauses;
const lead = .15;
const leaveMs = 90;

let frame = 0;
let shownBlock = -2;
let cues = [];
let swapTimer = 0;

// A clause arrives just before it is sung and stays through short pauses; in a
// long instrumental gap the page is empty.
function blockAt(time) {
  const index = blocks.findLastIndex(block => block.start - lead <= time);
  if (index < 0) return -1;
  if (time > blocks[index].end + 1.6) return -1;
  return index;
}

function fill(index) {
  const block = blocks[index];
  // The section name shows only on the first clause of each section.
  panelSection.textContent = block.head ? block.section : '';
  const nodes = [];
  cues = [];
  let k = 0;
  while (k < block.words.length) {
    const span = block.marks.find(m => m[0] === k);
    const el = document.createElement(span ? 'mark' : 'span');
    const [from, to] = span ? span : [k, k + 1];
    el.textContent = block.words.slice(from, to).map(w => w[0]).join(' ');
    if (span) el.dataset.kind = span[2];
    cues.push([block.words[from][1], el]);
    if (nodes.length) nodes.push(document.createTextNode(' '));
    nodes.push(el);
    k = to;
  }
  panelLine.replaceChildren(...nodes);
  // A solo piece (one word or syllable) arrives fully lit, not grey first.
  if (block.solo) {
    for (const el of nodes) if (el.nodeType === 1) el.setAttribute('data-sung', '');
    cues = [];
  }
  panel.toggleAttribute('data-solo', !!block.solo);
  panel.toggleAttribute('data-focus', block.marks.length > 0);
  panel.removeAttribute('data-leaving');
  panel.removeAttribute('data-active');
  void panel.offsetWidth;
  panel.setAttribute('data-active', '');
}

function showBlock(index) {
  if (index === shownBlock) return;
  const wasShowing = shownBlock >= 0 && panel.hasAttribute('data-active');
  shownBlock = index;
  clearTimeout(swapTimer);
  if (reducedMotion.matches || !wasShowing) {
    if (index < 0) panel.removeAttribute('data-active');
    else fill(index);
    return;
  }
  panel.setAttribute('data-leaving', '');
  swapTimer = setTimeout(() => {
    if (shownBlock < 0) {
      panel.removeAttribute('data-active');
      panel.removeAttribute('data-leaving');
    } else fill(shownBlock);
  }, leaveMs);
}

function lightWords(time) {
  for (const [t, el] of cues) {
    const sung = t - .06 <= time;
    if (sung !== el.hasAttribute('data-sung')) el.toggleAttribute('data-sung', sung);
  }
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function schedule() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
}

function draw() {
  frame = 0;
  const time = sound.currentTime;
  timeNow.textContent = formatTime(time);
  if (!seeking) seek.value = time;
  seek.style.setProperty('--done', `${(100 * time / song.duration).toFixed(2)}%`);
  const index = sound.paused && !time ? -1 : blockAt(time);
  showBlock(index);
  if (index >= 0 && index === shownBlock && !panel.hasAttribute('data-leaving')) lightWords(time);
  if (!sound.paused) schedule();
}

function updateSound() {
  const active = !sound.paused && !sound.ended && !sound.error;
  soundButton.toggleAttribute('data-playing', active);
  soundLabel.textContent = active ? 'Pause' : 'Play';
  soundButton.setAttribute('aria-label', active ? `Pause ${song.title}` : `Play ${song.title}`);
  schedule();
}

async function play() {
  soundError.textContent = '';
  try {
    await sound.play();
  } catch (error) {
    if (error.name !== 'AbortError') soundError.textContent = 'The song could not play. Try again.';
  }
}

function begin() {
  document.body.dataset.started = '';
  play();
}

titleCard.addEventListener('click', begin);
soundButton.hidden = false;
soundButton.addEventListener('click', () => {
  if (!('started' in document.body.dataset)) return begin();
  sound.paused ? play() : sound.pause();
});
sound.addEventListener('error', () => {
  soundError.textContent = 'The song could not load. Check your connection and try again.';
});
for (const event of ['play', 'playing', 'pause', 'ended', 'waiting', 'seeked', 'error', 'timeupdate']) {
  sound.addEventListener(event, updateSound);
}

document.addEventListener('keydown', event => {
  if (event.target.closest('button, a, summary, input:not(.seek)')) return;
  if (event.target.matches('.seek') && event.key !== ' ') return;
  if (event.key === ' ') {
    event.preventDefault();
    soundButton.click();
  } else if (event.key === 'f' || event.key === 'F') {
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    // Line by line: jump to the next or previous clause.
    const now = sound.currentTime;
    const i = blocks.findLastIndex(block => block.start - lead <= now);
    const to = event.key === 'ArrowRight' ? blocks[i + 1] : blocks[Math.max(0, now - (blocks[i]?.start ?? 0) > 1 ? i : i - 1)];
    if (to) sound.currentTime = to.start - lead + .01;
    if (!('started' in document.body.dataset)) begin();
    schedule();
  }
});

// The time bar: drag or click to move through the song.
seek.addEventListener('input', () => {
  seeking = true;
  sound.currentTime = Number(seek.value);
  timeNow.textContent = formatTime(sound.currentTime);
  seek.style.setProperty('--done', `${(100 * seek.value / song.duration).toFixed(2)}%`);
  schedule();
});
seek.addEventListener('change', () => {
  seeking = false;
  if (!('started' in document.body.dataset)) begin();
});

document.addEventListener('visibilitychange', schedule);
schedule();
