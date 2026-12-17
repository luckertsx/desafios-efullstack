const coracao = document.querySelectorAll(".coracao");
coracao.forEach(function (botao) {
  botao.addEventListener("click", function () {
    if (botao.textContent === "💜") {
      botao.textContent = "❤️";
    } else {
      botao.textContent = "💜";
    }
  });
});
