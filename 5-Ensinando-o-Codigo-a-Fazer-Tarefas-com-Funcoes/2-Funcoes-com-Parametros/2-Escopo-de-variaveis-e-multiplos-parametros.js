// Escopo local de variáveis e múltiplos parâmetros (a ordem importa)

function torrar(pao, nome) {
  console.log("torrada feita com " + pao);
  console.log("ela é um pedido de " + nome);
}

torrar("pão de forma", "Felipe");
torrar("pão integral", "Janaína");

// As variáveis `pao` e `nome` só existem dentro das chaves {} da função torrar.
// Descomentar a linha abaixo causaria ReferenceError:
// console.log(pao);
