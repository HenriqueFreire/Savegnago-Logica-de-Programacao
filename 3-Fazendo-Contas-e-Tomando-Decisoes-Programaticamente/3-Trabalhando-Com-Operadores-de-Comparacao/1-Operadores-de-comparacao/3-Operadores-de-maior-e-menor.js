// Operadores de maior (>), maior ou igual (>=), menor (<), menor ou igual (<=)

let idadeMinima = 18;
let idadeUsuario = 18;

console.log("18 > 18  ->", idadeUsuario > idadeMinima);  // false
console.log("18 >= 18 ->", idadeUsuario >= idadeMinima); // true

let idadeDeCorte = 50;
let idade = 50;

console.log("50 < 50  ->", idadeDeCorte < idade);  // false
console.log("50 <= 50 ->", idadeDeCorte <= idade); // true

// Cuidado com case sensitivity (maiúsculas vs minúsculas)
console.log('"felipe" === "Felipe" ->', "felipe" === "Felipe"); // false
console.log('"Felipe" === "Felipe" ->', "Felipe" === "Felipe"); // true
