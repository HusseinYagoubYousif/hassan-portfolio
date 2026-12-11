const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}
