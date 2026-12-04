(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-animation]').forEach(figure => {
    const stage = figure.querySelector('.stage');
    const button = figure.querySelector('.animation-toggle');
    const status = figure.querySelector('.animation-status');
    const placeholder = figure.querySelector('.placeholder');
    let image = null, userStopped = false;
    const stop = (message = 'Animation stopped. Select play to restart.') => {
      if (image) { image.remove(); image = null; }
      placeholder.hidden = false;
      status.textContent = message;
      button.textContent = 'Play';
      button.setAttribute('aria-label', 'Play ' + figure.querySelector('.caption-row strong').textContent);
    };
    const play = () => {
      if (image) return;
      const next = document.createElement('img');
      image = next;
      next.alt = figure.dataset.alt;
      next.decoding = 'async';
      next.referrerPolicy = 'no-referrer';
      next.addEventListener('load', () => { if (image === next) { placeholder.hidden = true; next.hidden = false; } });
      next.addEventListener('error', () => { if (image === next) stop('Unable to load animation. Use the original GIF link below.'); });
      next.hidden = true;
      stage.appendChild(next);
      status.textContent = 'Loading animation…';
      next.src = figure.dataset.src;
      button.textContent = 'Stop';
      button.setAttribute('aria-label', 'Stop ' + figure.querySelector('.caption-row strong').textContent);
    };
    button.hidden = false;
    button.addEventListener('click', () => { if (image) { userStopped = true; stop(); } else { userStopped = false; play(); } });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          if (!reduced.matches && !userStopped) play();
        }
      }, { rootMargin: '100px' });
      observer.observe(figure);
    } else if (!reduced.matches && figure.classList.contains('vortex')) play();
    const onMotion = () => { if (reduced.matches && image) stop('Motion preference enabled. Select play to view.'); };
    if (reduced.addEventListener) reduced.addEventListener('change', onMotion);
  });
})();
