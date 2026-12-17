(() => {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

  /* Header state */
  const header = $('#siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile nav */
  const nav = $('#mainNav');
  const navToggle = $('#navToggle');
  if (nav && navToggle) {
    const closeNav = () => { nav.classList.remove('open'); navToggle.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); };
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
    $$('a', nav).forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !navToggle.contains(e.target)) closeNav();
    });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });
  }

  /* Scroll reveal */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* Screenshot tabs */
  const tabs = $$('.show-tab');
  const shotImage = $('#shotImage');
  const shotTitle = $('#shotTitle');
  const shotDesc = $('#shotDesc');
  const shotCount = $('#shotCount');
  let shotIndex = 0;
  const showShot = (index, scroll = false) => {
    if (!tabs.length) return;
    shotIndex = (index + tabs.length) % tabs.length;
    const tab = tabs[shotIndex];
    tabs.forEach((t, i) => {
      const active = i === shotIndex;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    shotImage.classList.add('switching');
    const src = tab.dataset.shot;
    const preload = new Image();
    preload.onload = () => {
      shotImage.src = src;
      shotImage.alt = tab.dataset.title || '';
      shotImage.classList.remove('switching');
    };
    preload.src = src;
    shotTitle.textContent = tab.dataset.title || '';
    shotDesc.textContent = tab.dataset.desc || '';
    shotCount.textContent = `${String(shotIndex + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
    if (scroll && window.innerWidth < 860) tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showShot(i));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); showShot(i + 1, true); tabs[shotIndex].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); showShot(i - 1, true); tabs[shotIndex].focus(); }
    });
  });
  $('#shotPrev')?.addEventListener('click', () => showShot(shotIndex - 1));
  $('#shotNext')?.addEventListener('click', () => showShot(shotIndex + 1));

  /* Copy buttons */
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.closest('.code-block')?.querySelector('code');
      if (!code) return;
      const text = code.innerText.trim();
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        const old = btn.textContent;
        btn.textContent = 'Скопировано'; btn.classList.add('done');
        setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1600);
      } catch (e) {
        btn.textContent = 'Выделите вручную';
      }
    });
  });

  /* Photo lightbox */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const closeLightbox = () => { if (lightbox) { lightbox.hidden = true; lightboxImg.src = ''; document.body.style.overflow = ''; } };
  $$('.ph').forEach((ph) => {
    ph.addEventListener('click', () => {
      const img = ph.querySelector('img');
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  $('#lightboxClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
})();
