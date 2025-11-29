const botaoNavegacao = document.querySelector(".navegacao-botao");
const links = document.querySelector(".navegacao-links");

botaoNavegacao.addEventListener("click", function () {
    links.classList.toggle("mostrar-links");
});