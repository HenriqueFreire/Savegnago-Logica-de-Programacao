// Funções com retorno: devolvendo um valor para ser reutilizado fora da função

function soma(numA, numB) {
  let somatorio = numA + numB;
  return somatorio;
}

let resultado = soma(5, 10);
console.log("O resultado dessa função é " + resultado);

// É válido retornar uma única estrutura (ex.: um vetor com vários valores)
function criarLista() {
  return [10, 20, 30];
}

console.log("Vetor retornado:", criarLista());
