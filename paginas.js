const botaoMenu = document.querySelector('.menu-botao');
const menuPrincipal = document.getElementById('menu');

botaoMenu.addEventListener('click', () => {
  const aberto = menuPrincipal.classList.toggle('menu--aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
});
