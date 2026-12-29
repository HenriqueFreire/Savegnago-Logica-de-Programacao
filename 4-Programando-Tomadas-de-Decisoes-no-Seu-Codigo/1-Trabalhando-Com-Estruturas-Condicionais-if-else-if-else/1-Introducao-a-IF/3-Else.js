// Estrutura condicional IF / ELSE

let possuiOvos = false;
let itensComprados = "";

if (possuiOvos) {
  itensComprados = "Leite";
} else {
  console.log("Passou na seção de congelados");
  itensComprados = "Lasanha congelada";
}

// Fora do escopo do IF/ELSE: executa sempre
console.log("Item comprado: " + itensComprados);
