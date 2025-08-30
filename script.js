const tabuleiro = document.getElementById("tabuleiro");
const statusEl = document.getElementById("status");
const btnReiniciar = document.getElementById("reiniciar");

let jogadorX = true;
let jogo = Array(9).fill(null);

// cria casas
for (let i = 0; i < 9; i++) {
  const casa = document.createElement("div");
  casa.classList.add("casa");
  casa.dataset.index = i;
  casa.addEventListener("click", jogar);
  tabuleiro.appendChild(casa);
}

function jogar(e) {
  const casa = e.target;
  const index = casa.dataset.index;

  if (jogo[index] !== null) return; // já ocupada

  jogo[index] = jogadorX ? "X" : "O";

  const img = document.createElement("img");
  img.src = jogadorX ? "x.png" : "o.png"; // imagens na mesma pasta
  casa.appendChild(img);

  if (checarVitoria()) {
    statusEl.textContent = `Jogador ${jogadorX ? "X" : "O"} venceu!`;
    bloquearTabuleiro();
    return;
  }

  if (!jogo.includes(null)) {
    statusEl.textContent = "Deu velha! Empate.";
    return;
  }

  jogadorX = !jogadorX;
  statusEl.textContent = `Vez do jogador ${jogadorX ? "X" : "O"}`;
}

function checarVitoria() {
  const vitorias = [
    [0,1,2], [3,4,5], [6,7,8], // linhas
    [0,3,6], [1,4,7], [2,5,8], // colunas
    [0,4,8], [2,4,6]           // diagonais
  ];
  return vitorias.some(comb => {
    const [a,b,c] = comb;
    return jogo[a] && jogo[a] === jogo[b] && jogo[a] === jogo[c];
  });
}

function bloquearTabuleiro() {
  document.querySelectorAll(".casa").forEach(casa => {
    casa.removeEventListener("click", jogar);
  });
}

btnReiniciar.addEventListener("click", () => {
  jogo = Array(9).fill(null);
  jogadorX = true;
  statusEl.textContent = "Vez do jogador X";
  tabuleiro.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const casa = document.createElement("div");
    casa.classList.add("casa");
    casa.dataset.index = i;
    casa.addEventListener("click", jogar);
    tabuleiro.appendChild(casa);
  }
});
