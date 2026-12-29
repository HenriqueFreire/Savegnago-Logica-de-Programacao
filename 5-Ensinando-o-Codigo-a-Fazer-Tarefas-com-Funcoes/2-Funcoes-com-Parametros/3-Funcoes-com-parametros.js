// Parâmetros opcionais com valor padrão (sempre por último) e tipos variados

function torrar(pao, nome = "Cliente", valor = 99.9) {
  console.log("torrada feita com " + pao);
  console.log("ela é um pedido de " + nome);
  console.log("o valor total é " + valor);
  console.log("---");
}

torrar("pão integral", "Felipe", 10.9);
torrar("pão na chapa", "Anitta");
torrar("pão de forma");
