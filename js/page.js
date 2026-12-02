// Small script for the ENG 313 pages. They don't have the hero, projects or
// chat widget, so main.js would throw errors there. This just handles the
// mobile menu and the light/dark toggle (same localStorage key as main.js).

const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
  if (themeIcon) themeIcon.textContent = '☀';
}
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    if (themeIcon) themeIcon.textContent = isLight ? '☀' : '☾';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}
