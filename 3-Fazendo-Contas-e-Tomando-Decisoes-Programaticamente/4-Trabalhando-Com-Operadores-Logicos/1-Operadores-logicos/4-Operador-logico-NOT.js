// Operador lógico NOT (!) — nega / inverte o valor booleano

let tempo = "chuva";
let resultado = tempo === "chuva";
console.log("tempo === 'chuva':", resultado);  // true
console.log("!resultado:", !resultado);        // false
console.log("!!resultado:", !!resultado);      // true (dupla negação)

// Combinando NOT (!) com AND (&&) e comparação (!==)
let horario = 8;
let expressao = (tempo !== "chuva") && (horario > 6);
console.log("expressao (sem !):", expressao);   // false
console.log("!expressao (com !):", !expressao); // true

// Alternando estado de um botão (ligado <-> desligado)
let botaoLigado = true;
botaoLigado = !botaoLigado;
console.log("Botão após alternar:", botaoLigado); // false
