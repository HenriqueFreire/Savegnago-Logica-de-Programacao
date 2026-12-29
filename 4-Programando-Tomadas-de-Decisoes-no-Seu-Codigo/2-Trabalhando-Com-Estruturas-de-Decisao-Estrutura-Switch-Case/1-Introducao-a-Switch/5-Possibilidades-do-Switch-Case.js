// Possibilidades do Switch Case

// 1. Múltiplos cases para o mesmo bloco + saída dinâmica
let fruta = "morango";

switch (fruta) {
  case "laranja":
    console.log("Suco de laranja");
    console.log("Segunda mensagem");
    break;

  case "banana":
  case "morango":
    console.log("Vitamina de " + fruta);
    break;

  case "maçã":
    console.log("Suco de maçã");
    break;

  default:
    console.log("Suco genérico");
}

// 2. Switch Case com números (sem aspas)
let opcao = 1;

switch (opcao) {
  case 1:
    console.log("Opção 1: Suco de laranja");
    break;
  case 2:
    console.log("Opção 2: Vitamina");
    break;
  default:
    console.log("Opção padrão: Suco genérico");
}
