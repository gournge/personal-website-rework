(() => {
  const button = document.querySelector('#hand-overlay-toggle');
  const image = document.querySelector('#hand-sample');
  if (!button || !image) return;
  const preload = new Image();
  preload.src = 'assets/hands-source.png';
  button.addEventListener('click', () => {
    const show = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(show));
    button.textContent = show ? 'Hide joint annotations' : 'Show joint annotations';
    image.src = show ? 'assets/hands-annotated.png' : 'assets/hands-source.png';
    image.alt = show ? 'Real hand photograph with 21 ground-truth joints rendered by the project’s draw_hand function' : 'Original dataset hand photograph without annotations';
  });
})();
