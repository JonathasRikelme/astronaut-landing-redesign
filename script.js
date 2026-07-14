// animação simples ao clicar no botão
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Redirecionando para compra...");
  });
});