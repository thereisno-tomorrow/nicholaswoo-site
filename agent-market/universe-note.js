// "New to the Gilgamesh universe?": the note opens on hover with CSS; this makes it open on tap and click, and close on a click elsewhere or Escape.
for (const note of document.querySelectorAll('.universe-note')) {
  const button = note.querySelector('.universe-note__button');
  const set = (open) => { note.classList.toggle('is-open', open); button.setAttribute('aria-expanded', String(open)); };
  button.addEventListener('click', (event) => { event.preventDefault(); set(!note.classList.contains('is-open')); });
  document.addEventListener('click', (event) => { if (!note.contains(event.target)) set(false); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') set(false); });
}
