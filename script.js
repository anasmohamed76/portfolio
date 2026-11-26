// 1) Dark mode toggle (remembers the choice)
const themeBtn = document.getElementById('theme-toggle');
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.setAttribute('aria-pressed', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
themeBtn.addEventListener('click', () => setTheme(!document.body.classList.contains('dark')));

// 2) Mobile menu
const menuBtn = document.getElementById('menu-toggle');
const nav = document.querySelector('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});

// 3) Project filter
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  cards.forEach(c => c.classList.toggle('hidden', btn.dataset.filter !== 'all' && c.dataset.type !== btn.dataset.filter));
}));

// 4) Contact form validation
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input, textarea').forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', bad);
    f.setAttribute('aria-invalid', bad);
    if (bad) ok = false;
  });
  status.textContent = ok ? 'Thanks! Your message is ready to send.' : 'Please fill in every field with a valid email.';
  if (ok) form.reset();
});
