// A diferença entre constante (const) e variável (let)

const notificacao = "Pokemon Go diz: ";

console.log(notificacao + "tem um novo pokemon na região");
console.log(notificacao + "você foi derrotado por um líder");

// Tentando reatribuir uma constante -> gera TypeError
try {
  // @ts-ignore (apenas para demonstração em runtime)
  notificacao = "Digimon Go diz: ";
} catch (erro) {
  console.log("Erro ao alterar const:", erro.name, "-", erro.message);
}

// Quando o valor precisa mudar, use let
let notificacaoMutavel = "Pokemon Go diz: ";
console.log(notificacaoMutavel + "tem um novo pokemon na região");

notificacaoMutavel = "Digimon Go diz: ";
console.log(notificacaoMutavel + "o jogo mudou de nome!");
