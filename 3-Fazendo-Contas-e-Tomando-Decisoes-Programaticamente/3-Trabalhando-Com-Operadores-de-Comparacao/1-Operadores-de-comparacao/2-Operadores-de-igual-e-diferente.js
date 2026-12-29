// Operadores de igual (=, ==, ===) e diferente (!==)

// '=' atribuição | '==' compara valor | '===' compara valor e tipo
let numero = "1";
console.log('"1" == 1  ->', numero == 1);   // true
console.log('"1" === 1 ->', numero === 1);  // false

// '!==' diferente (estrito)
let marca = "Apple";
let ehDiferenteDeSamsung = marca !== "Samsung";
console.log("É diferente de Samsung?", ehDiferenteDeSamsung); // true

// Exemplo 1: verificar se o CPF está bloqueado
let cpfBloqueado = "123.445.222-45";
let cpfUsuario = "222.111.222-09";
let ehCpfBloqueado = cpfUsuario === cpfBloqueado;
console.log("Usuário está barrado?", ehCpfBloqueado); // false

// Exemplo 2: apenas um CPF permitido
let cpfPermitido = "222.555.333-01";
let cpfVisitante = "222.555.333-02";
let ehBloqueado = cpfVisitante !== cpfPermitido;
console.log("É um usuário inválido?", ehBloqueado); // true
