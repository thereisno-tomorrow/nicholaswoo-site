const ring = document.getElementById('ring'), company = document.getElementById('company');
const load = () => import('/home-assets/ring.js');
const idle = window.requestIdleCallback || (f => setTimeout(f, 60));

if (ring) idle(() => load().then(m => m.mount(ring)).catch(() => {}));

if (company) {
  const io = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    io.disconnect();
    load().then(m => m.mountCompany(company)).catch(() => {});
  }, { rootMargin: '900px 0px' });
  io.observe(company);
}
