/* Portfolio interactions — vanilla JS */
document.documentElement.classList.add('js');

// --- Mobile menu ---
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// --- Active nav link + reveal on scroll ---
const links = [...menu.querySelectorAll('a:not(.btn)')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.hash === '#' + en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && navObserver.observe(s));

const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
}, { threshold: .1 });
document.querySelectorAll('.card, .project, .steps li, .timeline li, .panel').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// --- Back to top ---
const top = document.querySelector('.top');
window.addEventListener('scroll', () => { top.hidden = window.scrollY < 600; }, { passive: true });
top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// --- Contact form: validate, then open the user's email app (no backend) ---
const form = document.getElementById('form');
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
  subject: v => v.trim().length >= 3 || 'Enter a subject.',
  message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
};
function check(field) {
  const result = rules[field.name](field.value);
  const wrap = field.closest('.field');
  wrap.classList.toggle('err', result !== true);
  wrap.querySelector('small').textContent = result === true ? '' : result;
  return result === true;
}
form.querySelectorAll('input,textarea').forEach(f => f.addEventListener('blur', () => check(f)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = [...form.querySelectorAll('input,textarea')];
  const valid = fields.map(check).every(Boolean);
  if (!valid) { fields.find(f => f.closest('.field').classList.contains('err')).focus(); return; }
  const d = Object.fromEntries(new FormData(form));
  const body = `${d.message}\n\n— ${d.name} (${d.email})`;
  window.location.href = `mailto:chandansah01376@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
});
