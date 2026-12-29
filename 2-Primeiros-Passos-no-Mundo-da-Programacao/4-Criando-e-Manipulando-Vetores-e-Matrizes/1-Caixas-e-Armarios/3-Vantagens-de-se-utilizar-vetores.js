// Vantagens de se utilizar vetores — Métodos pop() e shift()

let pokemon = ["Pikachu", "Charmander", "Bulbasaur"];
console.log("Inicial:", pokemon);

// shift() remove o PRIMEIRO elemento e o retorna
const primeiroRemovido = pokemon.shift();
console.log("Removido com shift():", primeiroRemovido);
console.log("Após shift():", pokemon);

// pop() remove o ÚLTIMO elemento e o retorna
const ultimoRemovido = pokemon.pop();
console.log("Removido com pop():", ultimoRemovido);
console.log("Após pop():", pokemon);
