// Laço de repetição DO-WHILE ("faça enquanto")

let contador = 0;

do {
  console.log("Olá");
  contador++;
} while (contador < 3);

// Particularidade: mesmo começando com condição falsa, executa 1 vez
let outroContador = 3;

do {
  console.log("Executou pelo menos uma vez!");
  outroContador++;
} while (outroContador < 3);
