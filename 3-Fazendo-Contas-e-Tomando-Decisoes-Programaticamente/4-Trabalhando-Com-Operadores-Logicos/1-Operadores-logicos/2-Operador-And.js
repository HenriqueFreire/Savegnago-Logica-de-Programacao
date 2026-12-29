// Operador lógico AND (&&) — todas as condições precisam ser true

// Exemplo 1: viagem
let idade = 18;
let vistoVerificado = true;
let podeViajar = (idade >= 18) && (vistoVerificado === true);
console.log("Pode viajar (18, visto true):", podeViajar); // true

idade = 17;
podeViajar = (idade >= 18) && (vistoVerificado === true);
console.log("Pode viajar (17, visto true):", podeViajar); // false

// Exemplo 2: condição de vitória no jogo
let moedasColetadas = 100;
let item = "estrela";
let venceu = (moedasColetadas >= 100) && (item === "estrela");
console.log("Venceu (100 moedas, estrela):", venceu); // true

moedasColetadas = 99;
venceu = (moedasColetadas >= 100) && (item === "estrela");
console.log("Venceu (99 moedas, estrela):", venceu); // false

// Atenção: case sensitive
item = "Estrela";
moedasColetadas = 100;
venceu = (moedasColetadas >= 100) && (item === "estrela");
console.log('Venceu (100 moedas, "Estrela"):', venceu); // false
