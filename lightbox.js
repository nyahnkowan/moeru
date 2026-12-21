(() => {
  if (!window.HTMLDialogElement) return;
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Full picture. Click or press Escape to close.');
  const big = document.createElement('img');
  box.append(big);
  document.body.append(box);
  box.addEventListener('click', () => box.close());
  document.querySelectorAll('.gallery img').forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    const open = () => { big.src = img.src; big.alt = img.alt; box.showModal(); };
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
})();
