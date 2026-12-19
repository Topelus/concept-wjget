/**
 * Animations au défilement du concept WJGET, sans bibliothèque (≈ 2 Ko).
 * Actives seulement si <html> porte .js-motion (posée dans le <head> sauf « mouvement réduit » ou Save-Data).
 * - apparition des cellules (fondu + montée de 16 px, en cascade dans chaque module) ;
 * - jauges qui se remplissent et chiffres des relevés qui défilent jusqu'à leur valeur ;
 * - parallaxe légère des photos [data-parallax] ;
 * - [data-scrub] : la variable --p suit la traversée de l'écran (scène jour → nuit) ;
 * - barre de progression de lecture sous l'en-tête (--sp).
 */
const root = document.documentElement;
(window as unknown as { __motion: boolean }).__motion = true;

if (root.classList.contains('js-motion')) {
  const SKIP = '.hero__photo, .ph__title, .ph__photo, h1';

  // 1. Cibles d'apparition
  const targets = new Set<HTMLElement>();
  document.querySelectorAll<HTMLElement>('main .sec-head > *, main .module > *, main .ac-list > *, main .news > *, main .legend > *, main .pl-steps > *, main .fo-steps > *, main .ab-tl > *, main .ab-goals > *, [data-reveal], .ft .module > *').forEach((el) => {
    if (el.matches(SKIP) || el.closest('.hero__photo, .ph__title')) return;
    targets.add(el);
  });
  targets.forEach((el) => {
    const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
    el.style.setProperty('--i', String(Math.min(sibs.indexOf(el), 7)));
    el.classList.add('rv');
  });
  document.querySelectorAll<HTMLElement>('.gauge, [data-scrub], .net').forEach((el) => targets.add(el));

  // 2. Chiffres qui défilent (« 3 000 », « 20,000 », « 70 »)
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const counters = new WeakMap<Element, () => void>();
  document.querySelectorAll<HTMLElement>('.readout__value').forEach((el) => {
    const node = el.firstChild;
    if (!node || node.nodeType !== 3) return;
    const raw = (node.textContent || '').trim();
    if (!/^\d{1,3}([\s\u00a0\u202f,]\d{3})*$/.test(raw)) return;
    const target = parseInt(raw.replace(/\D/g, ''), 10);
    if (target < 5) return;
    const sep = (raw.match(/[\s\u00a0\u202f,]/) || [''])[0];
    const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    node.textContent = fmt(0);
    counters.set(el.closest('.readout') || el, () => {
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100);
        node.textContent = fmt(Math.round(target * ease(k)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      el.querySelectorAll('.readout').forEach((r) => { counters.get(r)?.(); counters.delete(r); });
      counters.get(el)?.(); counters.delete(el);
      if (!el.hasAttribute('data-scrub')) io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  targets.forEach((el) => io.observe(el));

  // 3. Défilement : parallaxe, scrub, progression
  const par = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  const scrub = Array.from(document.querySelectorAll<HTMLElement>('[data-scrub]'));
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const max = root.scrollHeight - vh;
    root.style.setProperty('--sp', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    par.forEach((el) => {
      const box = (el.parentElement || el).getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) return;
      const f = parseFloat(el.dataset.parallax || '0.1');
      const y = (box.top + box.height / 2 - vh / 2) * -f;
      const s = el.dataset.scale || '1';
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${s})`;
    });
    scrub.forEach((el) => {
      const r = el.getBoundingClientRect();
      let p: number;
      if (el.dataset.scrub === 'pin') {
        const child = el.firstElementChild as HTMLElement | null;
        const start = 110;
        p = (start - r.top) / Math.max(1, r.height - (child ? child.offsetHeight : 0) - 40);
      } else {
        p = (vh * 0.8 - r.top) / (vh * 0.45 + r.height);
      }
      el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}
