import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

const TAU = Math.PI * 2;
const LAP = 24;                 // seconds for one lap: the pace of the film Nic approved. At 15 the walk looks hurried.
const R = 1.3;                  // ring radius, in figure heights
const ORDER = ['strategist', 'storyteller', 'researcher'];   // the order the roles come to the front
const INK = 0x161616, BONE = 0xefede8, GREY = 0x96989b, RED = 0xd92314;

const smooth = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const wrap = a => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const mod = (a, n) => ((a % n) + n) % n;
const ease = (dt, rate) => 1 - Math.exp(-dt * rate);

const STRIDE = .3312;           // ground one walk cycle (two steps) covers. A cycle is one second of the clip
let files = null;               // one download and one reading of the three files, shared by both scenes
const load = () => files ||= Promise.all(ORDER.map(k => new GLTFLoader().loadAsync(`/home-assets/agents/${k}.glb`)));

function real(gltf) {           // a separate copy each time, sharing the same shapes and pictures
  const root = clone(gltf.scene), mixer = new THREE.AnimationMixer(root);
  root.traverse(m => { if (m.isMesh) { m.castShadow = !m.material.transparent; m.receiveShadow = true; m.frustumCulled = false; } });
  const act = name => { const c = THREE.AnimationClip.findByName(gltf.animations, name); return c ? mixer.clipAction(c).play() : null; };
  const walk = act('walk'), stand = act('stand');
  const fig = {
    root, head: root.getObjectByName('Head'), headY: .7, top: 1, stride: STRIDE,
    pose(phase, amp = 1, t = 0) {
      if (!stand) amp = 1;
      walk.time = mod(phase / TAU, walk.getClip().duration); walk.weight = amp;
      if (stand) { stand.time = mod(t, stand.getClip().duration); stand.weight = 1 - amp; }
      mixer.update(0);                                         // the clips are placed by hand, so no time passes here
    },
  };
  fig.pose(0); root.updateMatrixWorld(true);
  if (fig.head) fig.headY = fig.head.getWorldPosition(new THREE.Vector3()).y;
  fig.top = gltf.top ??= topOf(root);
  return fig;
}

function topOf(root) {
  let top = 0; const p = new THREE.Vector3();
  root.traverse(m => {
    if (!m.isMesh) return;
    for (let i = 0, n = m.geometry.attributes.position.count; i < n; i += 2) {
      const y = m.getVertexPosition(i, p).applyMatrix4(m.matrixWorld).y;
      if (y > top) top = y;
    }
  });
  return top || 1;
}

async function figures() {
  try {
    const got = await load();
    if (!got.every(g => THREE.AnimationClip.findByName(g.animations, 'walk'))) throw new Error('no walk clip');
    return kind => real(got[ORDER.indexOf(kind)]);
  } catch (e) { return standIn; }
}

const matt = (color, roughness = .8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
function standIn(kind) {
  const look = {
    strategist: { shell: INK, suit: INK, trim: BONE },
    storyteller: { shell: BONE, suit: BONE, trim: INK },
    researcher: { shell: GREY, suit: 0xdcdcda, trim: INK },
  }[kind];
  const M = { shell: matt(look.shell, .62), suit: matt(look.suit, .9), trim: matt(look.trim, .7), visor: matt(0x08080a, .12, .2), red: matt(RED, .55) };
  const root = new THREE.Group();
  const g = new THREE.Group(); root.add(g);
  const add = (parent, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };

  const legs = [-1, 1].map(s => {
    const hip = new THREE.Group(); hip.position.set(s * .085, .3, 0); g.add(hip);
    add(hip, new THREE.CapsuleGeometry(.064, .13, 6, 16), M.suit, 0, -.13, 0);
    add(hip, new THREE.SphereGeometry(.085, 20, 14), M.trim, 0, -.255, .035).scale.set(.92, .52, 1.4);
    return hip;
  });
  const body = new THREE.Group(); body.position.y = .3; g.add(body);
  add(body, new THREE.CapsuleGeometry(.152, .13, 8, 24), M.suit, 0, .2, 0).scale.set(1, 1, .86);
  const arms = [-1, 1].map(s => {
    const shoulder = new THREE.Group(); shoulder.position.set(s * .19, .4, 0); shoulder.rotation.z = s * .17; body.add(shoulder);
    add(shoulder, new THREE.CapsuleGeometry(.047, .13, 6, 14), M.suit, 0, -.1, 0);
    add(shoulder, new THREE.SphereGeometry(.053, 16, 12), M.trim, 0, -.215, 0);
    return shoulder;
  });
  const head = new THREE.Group(); head.name = 'Head'; head.position.y = .47; body.add(head);
  const skull = add(head, new THREE.SphereGeometry(.27, 48, 32), M.shell, 0, .2, 0); skull.scale.set(1, .93, .97);
  const slot = kind === 'researcher' ? [1.9, .42, 1.02] : [1.5, .16, .56];      // how wide and tall the faceless visor is
  const visor = add(head, new THREE.SphereGeometry(.2745, 40, 20, Math.PI / 2 - slot[0] / 2, slot[0], Math.PI / 2 - slot[1], slot[2]), M.visor, 0, .2, 0);
  visor.scale.copy(skull.scale); visor.castShadow = false;

  let tail = null;
  if (kind === 'strategist') {                                 // a chess crown
    add(head, new THREE.TorusGeometry(.15, .022, 10, 40), M.trim, 0, .405, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * TAU + Math.PI / 2;
      const tip = add(head, new THREE.ConeGeometry(.036, .12, 14), M.trim, Math.cos(a) * .15, .465, Math.sin(a) * .15);
      tip.rotation.set(Math.sin(a) * .28, 0, -Math.cos(a) * .28);
      add(head, new THREE.SphereGeometry(.021, 12, 10), i === 0 ? M.red : M.trim, Math.cos(a) * .167, .533, Math.sin(a) * .167);
    }
  } else if (kind === 'storyteller') {                         // headphones and a long scarf
    for (const s of [-1, 1]) add(head, new THREE.CylinderGeometry(.092, .092, .06, 28), M.trim, s * .272, .19, 0).rotation.z = Math.PI / 2;
    add(head, new THREE.TorusGeometry(.276, .02, 10, 40, Math.PI), M.trim, 0, .2, 0);
    add(body, new THREE.TorusGeometry(.142, .047, 12, 32), M.red, 0, .392, 0).rotation.x = Math.PI / 2;
    tail = new THREE.Group(); tail.position.set(-.09, .38, -.13); body.add(tail);
    add(tail, new THREE.BoxGeometry(.085, .34, .022), M.red, 0, -.17, 0);
  } else {                                                     // an astronaut's visor and a lamp
    add(head, new THREE.CylinderGeometry(.012, .012, .16, 10), M.trim, .2, .47, -.02);
    const lamp = add(head, new THREE.SphereGeometry(.034, 16, 12), new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: 2.4, roughness: .4 }), .2, .56, -.02);
    lamp.castShadow = false;
    add(head, new THREE.TorusGeometry(.262, .018, 10, 40), M.trim, 0, .2, 0).rotation.set(Math.PI / 2, 0, 0);
  }

  g.scale.setScalar(1 / 1.225);                                // the mould stands 1 unit tall
  const SWING = .58, LEG = .3 / 1.225;
  return {
    root, head, headY: (.3 + .47 + .2) / 1.225, top: 1.08,
    stride: 4 * LEG * Math.sin(SWING),                         // ground covered in one walk cycle
    pose(phase, amp = 1) {                                     // amp 1 is a full walking step, 0 is standing still
      const a = Math.sin(phase) * amp;
      legs[0].rotation.x = a * SWING; legs[1].rotation.x = -a * SWING;
      arms[0].rotation.x = -a * .5; arms[1].rotation.x = a * .5;
      body.position.y = .3 + Math.abs(Math.cos(phase)) * .016 * amp;
      body.rotation.y = a * .07; body.rotation.z = Math.cos(phase) * .022 * amp;
      if (tail) tail.rotation.set(-.1 - .45 * amp + Math.sin(phase * 2 + .8) * .1 * amp, 0, Math.sin(phase + .5) * .12 * amp);
    },
  };
}

function stage(canvas, shadow = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }                                   // no 3D here: the page stays as the stylesheet lays it out
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;                           // PCFShadowMap, the default, is the soft one since r182
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .5;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4cc, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.3);
  key.position.set(-2.6, 5.2, 3.4); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .02;
  Object.assign(key.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: .5, far: 16, ...shadow });
  key.shadow.camera.updateProjectionMatrix();
  scene.add(key);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.ShadowMaterial({ opacity: .2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  return { renderer, scene };
}

function cast(el, agents, scene, renderer, cam, frame) {
  figures().then(async make => {
    for (const a of agents) { a.fig = make(a.kind); a.root.add(a.fig.root); }
    frame();
    try { await renderer.compileAsync(scene, cam); } catch (e) { /* it compiles on the first frame instead */ }
    el.classList.add('is-live');
  });
}

function turnHead(a, target, dt, v) {
  if (!a.fig.head) return;
  v.copy(target); a.root.worldToLocal(v);
  let yaw = Math.atan2(v.x, v.z), pitch = Math.atan2(v.y - a.fig.headY, Math.hypot(v.x, v.z));
  if (Math.abs(yaw) > 2.3) { yaw = 0; pitch = 0; }             // it's behind them: face forward
  yaw = clamp(yaw, -1.15, 1.15); pitch = clamp(pitch, -.3, .42);
  const k = ease(dt, 6);
  a.yaw += (yaw - a.yaw) * k; a.pitch += (pitch - a.pitch) * k;
  a.fig.head.rotation.set(-a.pitch, a.yaw, 0);
}

export function mount(el) {
  const labels = ORDER.map(k => el.querySelector(`[data-agent="${k}"]`));
  const canvas = document.createElement('canvas');
  canvas.className = 'ring-canvas'; canvas.setAttribute('aria-hidden', 'true');
  el.prepend(canvas);
  const st = stage(canvas);
  if (!st) { canvas.remove(); return null; }
  const { renderer, scene } = st;

  const agents = ORDER.map((kind, i) => {
    const root = new THREE.Group(); scene.add(root);
    const on = document.createElement('span');
    on.className = 'on'; on.setAttribute('aria-hidden', 'true'); on.textContent = labels[i].textContent; labels[i].append(on);
    return { kind, root, fig: null, offset: -i * TAU / 3, label: labels[i], yaw: 0, pitch: 0, w: 0, h: 0, pin: 0, c: 0 };
  });
  let lead = agents[0];
  lead.label.classList.add('is-front');
  labels[0].parentNode.classList.add('is-tracked');

  const cam = new THREE.PerspectiveCamera(21, 1, .1, 60);
  let W = 0, H = 0, left = 0, dpr = 1, stem = 18;
  const LIFT = 7, EDGE = 4;      // px: the gap between a figure's top and its stem, and between a placard and the canvas's edge
  function frame() {
    const cs = getComputedStyle(el), num = (k, d) => { const v = parseFloat(cs.getPropertyValue(k)); return Number.isFinite(v) ? v : d; };
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return;
    left = canvas.offsetLeft; dpr = devicePixelRatio || 1; stem = num('--stem', 18);
    for (const a of agents) {
      a.w = a.label.offsetWidth; a.h = a.label.offsetHeight;
      a.label.style.setProperty('--sx', (a.pin = Math.round(a.w / 2)) + 'px');
    }
    const tallest = Math.max(...agents.map(a => a.fig ? a.fig.top : 1.08));
    const above = LIFT + stem + Math.max(...agents.map(a => a.h)) + 2;   // what a placard and its stem need over a figure
    renderer.setSize(W, H, false);
    cam.aspect = W / H;
    const pitch = num('--ring-pitch', 15) * Math.PI / 180;
    const half = Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect);
    const floor = num('--ring-floor', 14);                     // the least room under the front agent's feet
    const py = (x, y, z) => (1 - (new THREE.Vector3(x, y, z).project(cam).y + 1) / 2) * H;
    let D = Math.max((R + .72) / Math.tan(half) + R * .3, 5.2);  // far enough that the ring and the scarf trailing off it fit the width
    let y0 = 0, span = 0;
    const room = H - floor - above;
    for (let i = 0; i < 5; i++) {                              // and far enough that the farthest figure and its placard clear the top
      cam.position.set(0, .5 + D * Math.sin(pitch), D * Math.cos(pitch));
      cam.lookAt(0, .5, 0);
      cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
      y0 = py(0, 0, R);                                        // where the front agent's feet land, before any shift
      span = y0 - py(0, tallest, -R);
      if (span <= room || room < 60) break;
      D *= span / room * 1.01;
    }
    const spare = Math.max(0, room - span);                    // the picture, placards and all, sits just below the middle of the height
    cam.setViewOffset(W, H, 0, y0 - (H - floor - spare * .42), W, H);
    cam.updateProjectionMatrix();
  }
  new ResizeObserver(frame).observe(el);
  frame();
  document.fonts?.ready.then(frame);                          // the placards' widths change when the page's font arrives
  cast(el, agents, scene, renderer, cam, frame);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const BASE = TAU / LAP;
  let phi = 0, vel = still.matches ? 0 : BASE, goal = null, hold = 0, drag = null, moved = 0;
  const pointer = { x: 0, y: 0, at: -1e9 };
  el.addEventListener('pointerdown', e => {
    if (e.button) return;
    drag = { x: e.clientX, t: performance.now() }; moved = 0; goal = null;
    el.classList.add('is-held');
  });
  addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width * 2 - 1; pointer.y = -((e.clientY - r.top) / r.height * 2 - 1); pointer.at = performance.now();
    if (!drag) return;
    const dx = e.clientX - drag.x, now = performance.now(), dt = Math.max(8, now - drag.t) / 1000;
    const dphi = dx / (W * .3);
    phi += dphi; vel = dphi / dt; moved += Math.abs(dx);
    drag.x = e.clientX; drag.t = now;
  });
  const release = () => { if (drag) { drag = null; el.classList.remove('is-held'); vel = Math.max(-9, Math.min(9, vel)); } };
  addEventListener('pointerup', release); addEventListener('pointercancel', release);
  agents.forEach(a => a.label.addEventListener('click', () => {
    if (moved > 6) return;
    goal = phi + wrap(-a.offset - phi); hold = 2.6;             // the shortest way round to the front
  }));

  const v = new THREE.Vector3(), target = new THREE.Vector3(), ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.2);
  let last = performance.now(), seen = true, walked = 0, gait = still.matches ? 0 : 1;
  new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(el);

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!seen || document.hidden || !W) return;
    const before = phi;
    if (drag) { /* the hand is moving it */ }
    else if (goal !== null) {
      phi += (goal - phi) * ease(dt, 5.5);
      if (Math.abs(goal - phi) < .002) { phi = goal; goal = null; vel = 0; }
    } else if (hold > 0) { hold -= dt; }
    else {
      const cruise = still.matches ? 0 : BASE;
      vel += (cruise - vel) * ease(dt, 1.6);
      phi += vel * dt;
    }
    const ground = Math.abs(phi - before) * R;
    walked += Math.min(ground, dt * .6);
    if (dt > 0) gait += (clamp(ground / dt / .1, 0, 1) - gait) * ease(dt, 7);

    if (now - pointer.at < 2500) { ray.setFromCamera(pointer, cam); if (!ray.ray.intersectPlane(plane, target)) target.copy(cam.position); }
    else target.copy(cam.position);

    for (const a of agents) {
      const th = phi + a.offset;
      a.root.position.set(R * Math.sin(th), 0, R * Math.cos(th));
      a.root.rotation.y = th + Math.PI / 2;                    // facing the way it walks
      if (a.fig) {
        a.fig.pose(walked / a.fig.stride * TAU + a.offset * 2, gait, still.matches ? 0 : now / 1000 + a.offset);
        a.root.updateMatrixWorld(true);
        turnHead(a, target, dt, v);
      }

      a.c = Math.cos(th);
      v.set(a.root.position.x, a.fig ? a.fig.top : 1.08, a.root.position.z).project(cam);
      const x = (v.x + 1) / 2 * W + left, y = (1 - (v.y + 1) / 2) * H - LIFT - stem;   // where the stem meets the placard
      const lo = left + EDGE, hi = left + W - EDGE - a.w;
      const free = Math.round((x - a.pin) * dpr) / dpr;
      const tx = hi > lo ? clamp(free, lo, hi) : free;         // at a narrow screen's edge the placard stops and its stem slides along it
      const pin = clamp(Math.round(x - tx), 3, a.w - 3);
      if (pin !== a.pin) a.label.style.setProperty('--sx', (a.pin = pin) + 'px');
      a.label.style.transform = `translate(${tx}px,${Math.round((y - a.h) * dpr) / dpr}px)`;
    }
    let best = lead;                                           // the one in front is the one in ink
    for (const a of agents) if (a.c > best.c + .03) best = a;
    if (best !== lead) { lead.label.classList.remove('is-front'); (lead = best).label.classList.add('is-front'); }
    renderer.render(scene, cam);
  }
  requestAnimationFrame(tick);
  return { frame };
}

export function mountCompany(el) {
  const canvas = document.createElement('canvas');
  canvas.className = 'company-canvas'; canvas.setAttribute('aria-hidden', 'true');
  el.append(canvas);
  const st = stage(canvas, { right: 9 });
  if (!st) { canvas.remove(); return null; }
  const { renderer, scene } = st;

  const MARKS = [['storyteller', -.68, -.2, 1.05], ['strategist', 0, .24, 1.3], ['researcher', .68, -.2, 1.55]];
  const FAR = 1.55, PACE = .46;                                // the longest walk, and ground covered a second: a brisk walk
  const agents = MARKS.map(([kind, x, z, go], i) => {
    const root = new THREE.Group(); scene.add(root);
    return { kind, root, fig: null, x, z, go, i, yaw: 0, pitch: 0, at: null, walked: 0, gait: 0, dir: -1, heading: -Math.PI / 2 };
  });

  const cam = new THREE.PerspectiveCamera(21, 1, .1, 60);
  let W = 0, H = 0;
  function frame() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return;
    const colW = el.clientWidth, bleed = W - colW;             // the canvas runs past the column to the screen's right edge
    renderer.setSize(W, H, false);
    cam.aspect = W / H;
    const pitch = 9 * Math.PI / 180;
    const scale = Math.min(colW * .8 / 2.05, H * .76);         // px per figure height: the group is about 2.05 wide and 1 tall
    const D = (H / 2) / (scale * Math.tan(cam.fov * Math.PI / 360));
    cam.position.set(0, .5 + D * Math.sin(pitch), D * Math.cos(pitch));
    cam.lookAt(0, .5, 0);
    cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    const y0 = (1 - (new THREE.Vector3(0, 0, .42).project(cam).y + 1) / 2) * H;   // the front one's toes, not its heels
    cam.setViewOffset(W, H, bleed / 2, y0 - (H - 4), W, H);    // centres the group on the column and stands it on the bottom edge
    cam.updateProjectionMatrix();
  }
  new ResizeObserver(frame).observe(el);
  frame();
  cast(el, agents, scene, renderer, cam, frame);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const section = el.closest('section') || el;
  const pointer = { x: 0, y: 0, at: -1e9 };
  addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width * 2 - 1; pointer.y = -((e.clientY - r.top) / r.height * 2 - 1); pointer.at = performance.now();
  });
  const v = new THREE.Vector3(), target = new THREE.Vector3(), ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.2);
  let last = performance.now(), seen = false, shown = still.matches ? 1 : 0;
  new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { rootMargin: '200px 0px' }).observe(el);

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!seen || document.hidden || !W) return;
    const r = section.getBoundingClientRect();
    const p = still.matches ? 1 : clamp((innerHeight - r.top) / Math.min(r.height + 30, innerHeight * .9), 0, 1);
    if (agents[0].fig) shown += clamp(p - shown, -dt * PACE / FAR, dt * PACE / FAR);   // toward where the scroll says, at walking pace

    if (now - pointer.at < 2500) { ray.setFromCamera(pointer, cam); if (!ray.ray.intersectPlane(plane, target)) target.copy(cam.position); }
    else target.copy(cam.position);

    for (const a of agents) {
      const q = clamp(shown * FAR / a.go, 0, 1);               // this one's own progress
      const x = a.x + a.go * (1 - q), dx = a.at === null ? 0 : x - a.at;
      a.at = x; a.walked += Math.abs(dx);
      const moving = dt > 0 && Math.abs(dx) / dt > .05;
      if (moving) a.dir = dx < 0 ? -1 : 1;
      const want = q >= 1 ? 0 : a.dir * Math.PI / 2;           // walking: face the way it goes. In place: face the reader
      a.heading += (want - a.heading) * ease(dt, 6);
      a.gait += ((moving ? 1 : 0) - a.gait) * ease(dt, 9);
      a.root.position.set(x, 0, a.z);
      a.root.rotation.y = a.heading;
      if (a.fig) {
        a.fig.pose(a.walked / a.fig.stride * TAU + a.i * 1.7, a.gait, still.matches ? 0 : now / 1000 + a.i * 1.3);
        a.root.updateMatrixWorld(true);
        turnHead(a, target, dt, v);
      }
    }
    renderer.render(scene, cam);
  }
  requestAnimationFrame(tick);
  return { frame };
}
