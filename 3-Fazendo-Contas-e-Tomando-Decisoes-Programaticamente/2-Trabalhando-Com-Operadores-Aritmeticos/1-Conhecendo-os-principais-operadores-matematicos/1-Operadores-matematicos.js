// Operadores matemáticos em JavaScript (execução sequencial)

// Adição
let idade = 30;
console.log("Idade inicial:", idade);

idade = 30 + 6;
console.log("Após soma (30 + 6):", idade);

// Subtração
idade = idade - 6;
console.log("Após subtração:", idade);

// Multiplicação (e por que precisamos recalcular ao mudar um operando)
let multiplicador = 4;
let multiplicando = 12;
let produto = multiplicador * multiplicando;
console.log("Produto (4 * 12):", produto);

multiplicador = 8;
// "produto" ainda vale 48 até recalcularmos:
console.log("Produto antes de recalcular:", produto);

produto = multiplicador * multiplicando;
console.log("Produto recalculado (8 * 12):", produto);

// Divisão
let notaDoMercado = 50;
let pessoasParaDividir = 2;
console.log("Operação de divisão:", notaDoMercado / pessoasParaDividir);

// Módulo (resto da divisão)
let calculo = 10 % 3;
console.log("Operação de módulo (10 % 3):", calculo);
