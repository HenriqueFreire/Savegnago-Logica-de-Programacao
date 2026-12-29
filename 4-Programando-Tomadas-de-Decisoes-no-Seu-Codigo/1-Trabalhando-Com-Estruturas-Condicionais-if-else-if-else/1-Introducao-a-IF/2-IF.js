// Estrutura condicional IF

// Exemplo 1: variável booleana
let ehLigado = false;

if (ehLigado) {
  console.log("Executou comando");
}

// Exemplo 1b: expressão condicional que retorna true
if (1 == 1) {
  console.log("Executou comando (expressão verdadeira)");
}

// Exemplo 2: compra no mercado
let possuiOvos = true;
let itensComprados = "";

if (possuiOvos) {
  itensComprados = "Leite";
}

// Fora do escopo do IF: executa sempre
console.log("Item comprado: " + itensComprados);
