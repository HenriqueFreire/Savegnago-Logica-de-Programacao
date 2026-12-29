// Evite colocar parâmetros opcionais no meio (exige passar undefined)

// Exemplo do que evitar:
function torrarRuim(pao, valor = 99.9, nome) {
  console.log("Ruim:", pao, "|", nome, "|", valor);
}
torrarRuim("pão na chapa", undefined, "Felipe");

// Boa prática: parâmetros opcionais por último
function torrarBom(pao, nome, valor = 99.9) {
  console.log("Bom:", pao, "|", nome, "|", valor);
}
torrarBom("pão na chapa", "Felipe");
