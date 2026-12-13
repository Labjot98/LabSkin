document.addEventListener('DOMContentLoaded', () => {
  const page = document.querySelector('.legal-page');
  if (!page) return;
  const links = [...page.querySelectorAll('.legal-toc a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const header = document.querySelector('.header');
  let pending = false;
  function update() {
    const offset = (header?.getBoundingClientRect().height || 88) + 24;
    page.style.setProperty('--legal-offset', `${offset}px`);
    let active = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= offset + 8) active = i;
    });
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pending = false;
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  links.forEach(link => link.addEventListener('click', event => {
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }));
  update();
});
