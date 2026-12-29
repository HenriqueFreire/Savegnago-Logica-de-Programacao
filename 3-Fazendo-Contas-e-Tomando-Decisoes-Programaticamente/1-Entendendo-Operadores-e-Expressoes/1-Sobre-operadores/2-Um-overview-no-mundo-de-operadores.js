// Overview rápido dos 5 grupos de operadores em JavaScript

// 1. Aritméticos
console.log("Soma:", 5 + 2, "| Resto (módulo):", 5 % 2);

// 2. Relacionais
let idade = 18;
console.log("É maior ou igual a 18?", idade >= 18);

// 3. Lógicos
let temAutorizacao = false;
console.log("Pode entrar (idade >= 18 && autorizado)?", idade >= 18 && temAutorizacao);
console.log("Negação (!temAutorizacao):", !temAutorizacao);

// 4. Atribuição
let pontos = 10;
pontos += 2; // equivalente a: pontos = pontos + 2
console.log("Pontos após += 2:", pontos);

// 5. Incremento / Decremento
pontos++;
console.log("Pontos após ++:", pontos);
pontos--;
console.log("Pontos após --:", pontos);
