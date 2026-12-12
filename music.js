(() => {
  const a = document.getElementById('bgm'), b = document.getElementById('music-btn'), v = document.getElementById('music-vol');
  if (!a || !b || !v) return;
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, x) => { try { localStorage.setItem(k, x); } catch {} };
  const label = on => { b.textContent = on ? 'Pause music' : 'Play music'; b.setAttribute('aria-pressed', on); };
  a.volume = parseFloat(get('music-vol') ?? v.value); v.value = a.volume;
  const saved = parseFloat(get('music-time'));
  a.addEventListener('loadedmetadata', () => { if (saved > 0 && saved < a.duration) a.currentTime = saved; }, { once: true });
  a.addEventListener('play', () => label(true));
  a.addEventListener('pause', () => label(false));
  a.addEventListener('error', () => { b.textContent = 'No music file yet'; b.disabled = true; });
  b.addEventListener('click', () => {
    if (a.paused) { set('music-on', '1'); a.play().catch(() => label(false)); }
    else { set('music-on', '0'); a.pause(); }
  });
  v.addEventListener('input', () => { a.volume = v.value; set('music-vol', v.value); });
  window.addEventListener('pagehide', () => set('music-time', a.currentTime));
  /* keep playing between pages: browsers may block this until you click once */
  if (get('music-on') === '1') { a.preload = 'auto'; a.play().catch(() => label(false)); }
})();
