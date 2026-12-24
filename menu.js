const bar = document.getElementById('bar');
const burger = document.getElementById('burger');
function setMenu(open) {
  bar.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
document.getElementById('menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
addEventListener('resize', () => { if (innerWidth > 820) setMenu(false); });
// clear over the opening; after it, solid enough to read, and tucked away while scrolling down on phones
const ride = document.getElementById('ride');
let last = scrollY;
const onScroll = () => {
  const past = ride.getBoundingClientRect().bottom < 60;
  bar.classList.toggle('scrolled', past);
  if (Math.abs(scrollY - last) > 6) { bar.classList.toggle('away', past && scrollY > last); last = scrollY; }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
