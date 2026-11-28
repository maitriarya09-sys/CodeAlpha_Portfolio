const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('nav');
menuButton.addEventListener('click', () => {
  navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', navigation.classList.contains('open'));
});
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navigation.classList.remove('open'));
});
document.getElementById('year').textContent = new Date().getFullYear();
