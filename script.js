(() => {
  document.getElementById('yr').textContent = new Date().getFullYear();

  const menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

  const hero = document.querySelector('.hero'), slides = [...hero.querySelectorAll('.slide')], pause = hero.querySelector('[data-pause]');
  let at = 0, held = false, paused = false;
  const go = n => { slides[at].classList.remove('on'); at = (n + slides.length) % slides.length; slides[at].classList.add('on'); };
  const setPaused = p => { paused = p; hero.classList.toggle('paused', p); pause.setAttribute('aria-label', p ? 'Play slides' : 'Pause slides'); };
  hero.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { go(at + Number(b.dataset.go)); setPaused(true); }));
  pause.addEventListener('click', () => setPaused(!paused));
  hero.addEventListener('mouseenter', () => { held = true; });
  hero.addEventListener('mouseleave', () => { held = false; });
  hero.addEventListener('focusin', () => { held = true; });
  hero.addEventListener('focusout', () => { held = false; });
  setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);
  setInterval(() => { if (!paused && !held && !document.hidden) go(at + 1); }, 7000);
})();
