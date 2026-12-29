// Operadores lógicos — visão geral (analogia da viagem)

let maiorDeIdade = true;
let vistoVerificado = false;
let acompanhadoPelosPais = true;

// AND (&&): ambas as condições precisam ser verdadeiras
let podeViajarAnd = maiorDeIdade && vistoVerificado;
console.log("AND (maior de idade && visto):", podeViajarAnd); // false

// OR (||): pelo menos uma condição precisa ser verdadeira
let podeViajarOr = vistoVerificado || acompanhadoPelosPais;
console.log("OR (visto || acompanhado):", podeViajarOr); // true

// NOT (!): inverte o valor lógico
let menorDeIdade = !maiorDeIdade;
console.log("NOT (!maiorDeIdade):", menorDeIdade); // false
