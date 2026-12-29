// Operador lógico OR (||) — basta UMA condição ser true

let tempo = "sol";
let item = "guarda-chuva";
let podeSair = (tempo !== "chuva") || (item === "guarda-chuva");
console.log("Sol + guarda-chuva:", podeSair); // true

tempo = "chuva";
item = "guarda-chuva";
podeSair = (tempo !== "chuva") || (item === "guarda-chuva");
console.log("Chuva + guarda-chuva:", podeSair); // true

tempo = "chuva";
item = "pá";
podeSair = (tempo !== "chuva") || (item === "guarda-chuva");
console.log("Chuva + pá:", podeSair); // false
