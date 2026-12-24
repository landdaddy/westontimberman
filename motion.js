gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();
const fmt = (n, dec, pre) => pre + n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

// Everything is readable without motion; animation only runs for people who allow it.
mm.add({ ok: '(prefers-reduced-motion: no-preference)', phone: '(max-width: 820px)' }, ctx => {
  const { ok, phone } = ctx.conditions;
  if (!ok) return;
  const letters = gsap.utils.toArray('.word span');

  // Load: name punches up out of the dirt behind the horse
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.shot', { scale: 1.22, duration: 2 }, 0)
    .from(letters, { yPercent: 130, opacity: 0, duration: 1.3, stagger: { each: .05, from: 'center' } }, .15)
    .from('.who', { y: 30, opacity: 0, duration: 1 }, .9);

  // Scroll: eight seconds, then the score
  const clock = document.getElementById('clock');
  const t = { v: 0 };
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.ride', start: 'top top', end: () => '+=' + innerHeight * 2.4, pin: '.stage', scrub: .6, invalidateOnRefresh: true }
  });
  tl.to('.clock', { opacity: 1, duration: .3 }, 0)
    .to('.who, .stage small', { opacity: 0, duration: .6 }, 0)
    .to(t, { v: 8, duration: 8, onUpdate: () => { clock.textContent = t.v.toFixed(2); } }, 0)
    // the horse bucks: every jump is one hard drop and one rise
    .to('.shot', { keyframes: [
      { rotation: -2.2, yPercent: -2.5, scale: 1.05 }, { rotation: 1.6, yPercent: 1.5, scale: 1.09 },
      { rotation: -2.8, yPercent: -3, scale: 1.13 }, { rotation: 2, yPercent: 1.5, scale: 1.17 },
      { rotation: -2.4, yPercent: -2.5, scale: 1.2 }, { rotation: 0, yPercent: 0, scale: 1.22 }
    ].map(k => ({ ...k, duration: 8 / 6, ease: 'sine.inOut' })) }, 0);
  letters.forEach((el, i) => {
    const d = i - 4;
    tl.to(el, { xPercent: d * 26, yPercent: -150 - Math.abs(d) * 14, rotation: d * 5, duration: 4.2, ease: 'power2.in' }, 1.2 + Math.abs(d) * .22);
  });
  tl.fromTo('.score', { opacity: 0, scale: 1.9 }, { opacity: 1, scale: 1, duration: .9, ease: 'power4.in' }, 7.3)
    // lights out: desktop slides the horse clear of the number, phones only dim the arena
    .to('.back img', phone ? { filter: 'brightness(.42)', duration: .9 } : { opacity: 0, duration: .7 }, 7.1)
    .to('.front img', { xPercent: phone ? 0 : 13, duration: 1.3, ease: 'power3.inOut' }, 7)
    .fromTo('.result', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6 }, 8.3)
    .to({}, { duration: 1.6 });

  // Headlines wipe up
  gsap.utils.toArray('main h2, footer h2').forEach(h => gsap.from(h, {
    clipPath: 'inset(0 0 100% 0)', yPercent: 60, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' }
  }));

  // Photos open like a gate, then drift
  gsap.utils.toArray('.crop').forEach((c, i) => {
    const img = c.querySelector('img');
    gsap.from(c, { clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: c, start: 'top 80%' } });
    gsap.fromTo(img, { scale: 1.14, yPercent: -4 }, { scale: 1.14, yPercent: 4, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  gsap.utils.toArray('.family ul, .nfr ul').forEach(ul => gsap.from(ul.children, {
    x: 60, opacity: 0, duration: .9, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: ul, start: 'top 85%' }
  }));

  // Numbers run up
  gsap.utils.toArray('[data-to]').forEach(el => {
    const to = +el.dataset.to, dec = (el.dataset.to.split('.')[1] || '').length, pre = el.dataset.pre || '', o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = fmt(o.v, dec, pre); }, scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
}, document.body);
document.fonts.ready.then(() => ScrollTrigger.refresh());
