gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true }); // Safari's address bar must not restart the layout
const mm = gsap.matchMedia();
const fmt = (n, dec, pre) => pre + n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

// Everything is readable without motion; animation only runs for people who allow it.
mm.add({ ok: '(prefers-reduced-motion: no-preference)', phone: '(max-width: 820px)' }, ctx => {
  const { ok, phone } = ctx.conditions;
  if (!ok) return;

  // The opening is deliberately still.
  // Headlines wipe up. Phones never hide text behind an animation.
  if (!phone) gsap.utils.toArray('main h2, footer h2').forEach(h => gsap.from(h, {
    clipPath: 'inset(0 0 100% 0)', yPercent: 60, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 96%' }
  }));

  // Photos open like a gate, then drift
  gsap.utils.toArray('.crop').forEach((c, i) => {
    const img = c.querySelector('img');
    if (!phone) gsap.from(c, { clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: c, start: 'top 80%' } });
    if (!c.matches('.still')) gsap.fromTo(img, { scale: 1.14, yPercent: -4 }, { scale: 1.14, yPercent: 4, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  if (!phone) gsap.utils.toArray('.family ul, .nfr ul').forEach(ul => gsap.from(ul.children, {
    x: 60, opacity: 0, duration: .9, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: ul, start: 'top 95%' }
  }));

  // Numbers run up (phones show the real figure straight away)
  if (!phone) gsap.utils.toArray('[data-to]').forEach(el => {
    const to = +el.dataset.to, dec = (el.dataset.to.split('.')[1] || '').length, pre = el.dataset.pre || '', o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = fmt(o.v, dec, pre); }, scrollTrigger: { trigger: el, start: 'top bottom' } });
  });
}, document.body);
document.fonts.ready.then(() => ScrollTrigger.refresh());
