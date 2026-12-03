let felicidade = 0;

const botaoLanche = document.getElementById("btn-lanche");
const botaoBrincar = document.getElementById("btn-brincar");
const botaoRecomecar = document.getElementById("btn-recomecar");
const textoContador = document.getElementById("contador");
const textoMensagem = document.getElementById("mensagem");

function atualizarJogo(pontos) {
  felicidade += pontos;
  textoContador.textContent = "Felicidade: " + felicidade;

  if (felicidade >= 5) {
    textoMensagem.textContent = "🎉 Seu bichinho está feliz!";
    botaoLanche.disabled = true;
    botaoBrincar.disabled = true;
  }
}

botaoLanche.addEventListener("click", function () {
  atualizarJogo(1);
});

botaoBrincar.addEventListener("click", function () {
  atualizarJogo(2);
});

botaoRecomecar.addEventListener("click", function () {
  felicidade = 0;
  textoContador.textContent = "Felicidade: 0";
  textoMensagem.textContent = "";
  botaoLanche.disabled = false;
  botaoBrincar.disabled = false;
});
