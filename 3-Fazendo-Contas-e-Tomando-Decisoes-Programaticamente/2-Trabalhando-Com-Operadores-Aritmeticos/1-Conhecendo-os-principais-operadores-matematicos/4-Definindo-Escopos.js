// Definindo Escopos — precedência com parênteses

// Multiplicação tem prioridade sobre a soma
let resultado = 2 * 5 + 5;
console.log("2 * 5 + 5 =", resultado); // 15

// Parênteses definem o escopo que será resolvido primeiro
resultado = 2 * (5 + 5);
console.log("2 * (5 + 5) =", resultado); // 20

// Escopos aninhados: resolvidos de dentro para fora
resultado = 2 * ((5 + 5) - 10);
console.log("2 * ((5 + 5) - 10) =", resultado); // 0
