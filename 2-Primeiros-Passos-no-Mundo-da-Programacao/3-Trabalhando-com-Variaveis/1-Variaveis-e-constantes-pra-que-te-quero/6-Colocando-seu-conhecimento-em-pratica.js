// Colocando seu conhecimento em prática — Potes da cozinha da vovó

const mensagemDaVovo = "Na cozinha da vovó hoje tem: ";

let poteCafe = "Café Pilão";
let poteAcucar = "Açúcar cristal";
let poteBiscoito = "Biscoito Maizena";

console.log(
  mensagemDaVovo +
  poteCafe + " - " +
  poteAcucar + " - " +
  poteBiscoito
);

// Alterando apenas o conteúdo de um pote (reatribuição sem let)
poteCafe = "Café 3 Corações";

console.log(
  mensagemDaVovo +
  poteCafe + " - " +
  poteAcucar + " - " +
  poteBiscoito
);
