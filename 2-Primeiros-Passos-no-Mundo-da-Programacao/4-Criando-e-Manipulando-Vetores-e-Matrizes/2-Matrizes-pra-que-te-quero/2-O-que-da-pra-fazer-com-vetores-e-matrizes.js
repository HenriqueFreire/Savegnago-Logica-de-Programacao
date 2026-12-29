// O que dá pra fazer com vetores e matrizes — Propriedades (.length) vs Métodos

let nomesPokemon = ["Pikachu", "Charmander", "Bulbasaur"];
let timePokemon = [
  ["Pikachu", "M", 1],
  ["Charmander", "F", 3]
];

// Propriedade (.length) -> característica (quantidade de itens/linhas)
console.log("Qtd. em nomesPokemon:", nomesPokemon.length); // 3
console.log("Linhas em timePokemon:", timePokemon.length);  // 2
console.log("Colunas da linha 0:", timePokemon[0].length);  // 3

// Método -> ação (ex.: .pop(), .shift())
const ultimo = nomesPokemon.pop();
console.log("Removido com pop():", ultimo, "| Novo tamanho:", nomesPokemon.length);
