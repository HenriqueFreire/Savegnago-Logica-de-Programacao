// Trabalhando com Matrizes (vetores bidimensionais: [linha][coluna])

let timePokemon = [
  ["Pikachu", "M", 1],
  ["Charmander", "F", 3]
];

// Linha inteira
console.log("Linha 0:", timePokemon[0]);
console.log("Linha 1:", timePokemon[1]);

// Elementos específicos: matriz[linha][coluna]
console.log(
  "O Pokémon " + timePokemon[1][0] +
  " é do sexo " + timePokemon[1][1] +
  " e está no nível " + timePokemon[1][2]
);

console.log(
  `O Pokémon ${timePokemon[0][0]} é do sexo ${timePokemon[0][1]} e está no nível ${timePokemon[0][2]}`
);
