// Cuidados com FOR: contando a partir do 0

let pontosDeVida = 0;

// i começa em 0 e vai até 9 (i < 10) -> exatamente 10 iterações
for (let i = 0; i < 10; i++) {
  pontosDeVida += 1;
  console.log("Tomou poção mágica " + i);
}

console.log(pontosDeVida + " pontos de vida totais");
