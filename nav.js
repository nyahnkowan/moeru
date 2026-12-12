(() => {
  const side = document.querySelector('.side');
  const btn = side && side.querySelector('.nav-toggle');
  if (!btn) return;
  const set = open => {
    side.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close menu' : 'Menu';
  };
  side.classList.add('nav-ready');
  btn.addEventListener('click', () => set(!side.classList.contains('nav-open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('nav-open')) { set(false); btn.focus(); } });
})();
