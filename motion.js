gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true }); // Safari's address bar must not restart the layout
const mm = gsap.matchMedia();
const fmt = (n, dec, pre) => pre + n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

// Everything is readable without motion; animation only runs for people who allow it.
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // The opening is deliberately still. Everything below it eases in, the same on phones and desktop.
  const rise = (els, trigger, stagger = 0) => gsap.from(els, {
    y: 36, opacity: 0, duration: 1.1, ease: 'power3.out', stagger, scrollTrigger: { trigger, start: 'clamp(top 90%)' }
  });
  gsap.utils.toArray('main h2, footer h2, .origin p, .season p:last-child, .wins figcaption, .wins > p')
    .forEach(el => rise(el, el));
  gsap.utils.toArray('.family li, .day li, .nfr li, .offer .text li').forEach(li => rise(li, li));
  gsap.utils.toArray('.backers p').forEach(p => rise(p.children, p, .08));

  // Photos settle into place, then drift with the scroll
  gsap.utils.toArray('.crop').forEach(c => {
    const img = c.querySelector('img');
    gsap.from(c, { opacity: 0, y: 48, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 92%' } });
    if (!c.matches('.still')) gsap.fromTo(img, { scale: 1.12, yPercent: -4 }, { scale: 1.12, yPercent: 4, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Tags land on his gear one at a time
  if (document.querySelector('.rider')) gsap.from('.rider li', { opacity: 0, x: 24, duration: .8, ease: 'power3.out', stagger: .15, scrollTrigger: { trigger: '.rider', start: 'top 55%' } });

  // Numbers run up
  gsap.utils.toArray('[data-to]').forEach(el => {
    const to = +el.dataset.to, dec = (el.dataset.to.split('.')[1] || '').length, pre = el.dataset.pre || '', o = { v: to * .6 };
    gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v, dec, pre); }, scrollTrigger: { trigger: el, start: 'top 95%' } });
  });
}, document.body);
document.fonts.ready.then(() => ScrollTrigger.refresh());
