for (const box of document.querySelectorAll('.take.copy')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector('.copy-text').textContent.trim());
      button.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(box.querySelector('.copy-text'));
      button.textContent = 'Selected';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
  box.firstElementChild.after(button);
}
