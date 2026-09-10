const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const header = document.querySelector('.site-header');
const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 12);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = ['trabalho', 'projetos', 'formacao'].map(id => document.getElementById(id)).filter(Boolean);
const markActiveSection = () => {
  let current = '';
  for (const section of sections) {
    const bounds = section.getBoundingClientRect();
    if (bounds.top <= 200 && bounds.bottom > 200) current = section.id;
  }
  for (const link of navLinks) {
    if (link.getAttribute('href') === `#${current}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
};
let scheduled = false;
window.addEventListener('scroll', () => {
  if (scheduled) return;
  scheduled = true;
  window.requestAnimationFrame(() => { markActiveSection(); scheduled = false; });
}, { passive: true });
markActiveSection();

// Preserve direct links to project descriptions without requiring JavaScript for normal use.
const expandLinkedProject = () => {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
};
window.addEventListener('hashchange', expandLinkedProject);
expandLinkedProject();
