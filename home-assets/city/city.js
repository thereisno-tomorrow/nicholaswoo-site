const view = document.querySelector('.city-view'), net = navigator.connection || {};
const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:56rem)');
let video, button, held = false, seen = false;

const allowed = () => wide.matches && !calm.matches;
const sync = () => {
  if (!video) return;
  button.hidden = !allowed() || !video.classList.contains('is-on');
  if (!allowed()) video.classList.remove('is-on');
  if (allowed() && seen && !held) video.play().then(() => { video.classList.add('is-on'); button.hidden = false; }).catch(() => {});
  else video.pause();
};
const start = () => {
  video = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, disablePictureInPicture: true, src: '/home-assets/city/city.mp4' });
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  button = Object.assign(document.createElement('button'), { type: 'button', className: 'city-pause', hidden: true });
  button.setAttribute('aria-label', 'Pause the moving picture');
  button.addEventListener('click', () => {
    held = !held;
    button.classList.toggle('is-paused', held);
    button.setAttribute('aria-label', held ? 'Play the moving picture' : 'Pause the moving picture');
    sync();
  });
  view.append(video);
  view.parentElement.append(button);
};

if (view && !net.saveData && !/2g|3g/.test(net.effectiveType || '')) {
  const near = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting) || !allowed()) return;
    near.disconnect();
    start();
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: .15 }).observe(view);
  }, { rootMargin: '400px 0px' });
  const watch = () => { if (!video) { near.unobserve(view); near.observe(view); } sync(); };
  near.observe(view);
  calm.addEventListener('change', watch);
  wide.addEventListener('change', watch);
}
