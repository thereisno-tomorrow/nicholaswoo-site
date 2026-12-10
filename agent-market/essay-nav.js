const picker = document.querySelector('.essay-nav-picker');
const summary = picker.querySelector('summary');

function closeOutside(event) {
  if (picker.open && !picker.contains(event.target)) picker.open = false;
}
document.addEventListener('pointerdown', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !picker.open) return;
  picker.open = false;
  summary.focus({ preventScroll: true });
});


const appendix = document.querySelector('.essay-appendix');
if (appendix) {
  const disclosure = appendix.querySelector('details');

  function revealAppendixTarget(hash) {
    if (disclosure.open || !hash) return;
    let target;
    try {
      target = document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return;
    }
    if (!target || !appendix.contains(target)) return;
    disclosure.open = true;
    return target;
  }

  function revealCurrentTarget() {
    revealAppendixTarget(window.location.hash)?.scrollIntoView();
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    if (link) revealAppendixTarget(link.hash);
  });
  window.addEventListener('hashchange', revealCurrentTarget);
  revealCurrentTarget();
}


// 9 December: the series picker, grouped by part and numbered (1.1, 1.3.2...), each heading clipped to two lines.
const list = picker.querySelector('.essay-nav-list');
if (list) {
  let group = null;
  for (const item of [...list.children]) {
    const link = item.querySelector('a');
    if (!link) continue;
    const path = new URL(link.href, location.href).pathname;
    const part = path.match(/\/series\/part-(\d+)-/);
    const essay = path.match(/\/series\/(\d+)-(\d+)(?:-(\d+))?-/);
    const name = part ? 'Part ' + part[1] : essay ? 'Part ' + essay[1] : 'Lead essay';
    const number = part ? part[1] + '.0' : essay ? [essay[1], essay[2], essay[3]].filter(Boolean).join('.') : '';
    if (name !== group) {
      group = name;
      const heading = document.createElement('li');
      heading.className = 'essay-nav-group meta';
      heading.setAttribute('aria-hidden', 'true');
      heading.textContent = name;
      item.before(heading);
    }
    const title = link.textContent;
    link.title = title;
    link.textContent = '';
    if (number) {
      const label = document.createElement('span');
      label.className = 'essay-nav-number meta';
      label.textContent = number;
      link.append(label);
    }
    const text = document.createElement('span');
    text.className = 'essay-nav-title';
    text.textContent = title;
    link.append(text);
  }
}
