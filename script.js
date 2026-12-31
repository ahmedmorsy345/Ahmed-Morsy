const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const links = [...navigation.querySelectorAll('a'), document.querySelector('.contact-link')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});

const header = document.querySelector('header');
function updateNavigation() {
  const cutoff = header.offsetHeight + Math.min(160, window.innerHeight / 4);
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const visible = atBottom && location.hash !== '#education'
    ? sections.at(-1)
    : sections.filter(section => section.getBoundingClientRect().top <= cutoff).pop();
  links.forEach(link => {
    if (link.hash === '#' + visible?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('hashchange', updateNavigation);
window.addEventListener('resize', () => {
  if (window.innerWidth > 840) setMenu(false);
  updateNavigation();
});
updateNavigation();

const projects = [...document.querySelectorAll('[data-site]')];
const map = document.querySelector('.map');
const caption = map.querySelector('figcaption span');
projects.forEach(project => {
  project.addEventListener('click', () => {
    projects.forEach(item => item.setAttribute('aria-pressed', String(item === project)));
    map.dataset.active = project.dataset.site;
    caption.textContent = project.querySelector('strong').textContent;
    if (window.innerWidth <= 840 && map.getBoundingClientRect().bottom > window.innerHeight) {
      map.scrollIntoView({ block: 'nearest' });
    }
  });
});

const disciplines = [...document.querySelectorAll('.disciplines details')];
const photographs = document.querySelectorAll('.gallery figure');
disciplines.forEach((entry, index) => {
  entry.addEventListener('toggle', () => {
    if (!entry.open) return;
    disciplines.forEach(item => { if (item !== entry) item.open = false; });
    photographs.forEach((photo, i) => { photo.hidden = i !== index; });
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
