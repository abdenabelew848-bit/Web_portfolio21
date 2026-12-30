// Show or hide the menu on small screens
const button = document.getElementById('menu-btn');
const menu = document.querySelector('nav');

button.addEventListener('click', function () {
  menu.classList.toggle('open');
});
