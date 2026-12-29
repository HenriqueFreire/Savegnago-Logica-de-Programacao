# Colocando seu conhecimento em prática

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 1 — Variáveis e constantes pra que te quero
- **Duração:** 08:59 *(player: 08:58)*

---

## Resumo

Exercício prático em JavaScript usando a analogia dos **potes da cozinha da vovó** para reforçar a diferença entre `let` e `const`, **reatribuição de variáveis** e o padrão de nomenclatura **camelCase**.

## Código da Aula (JavaScript)

```javascript
const mensagemDaVovo = "Na cozinha da vovó hoje tem: ";

let poteCafe = "Café Pilão";
let poteAcucar = "Açúcar cristal";
let poteBiscoito = "Biscoito Maizena";

console.log(
  mensagemDaVovo +
  poteCafe + " - " +
  poteAcucar + " - " +
  poteBiscoito
);

// Alterando o valor de uma variável (sem usar "let" novamente)
poteCafe = "Café 3 Corações";

console.log(
  mensagemDaVovo +
  poteCafe + " - " +
  poteAcucar + " - " +
  poteBiscoito
);
```

## Pontos Principais

- **Padrão `camelCase`:** como nomes de variáveis não podem ter espaços (e deve-se evitar acentos e números), junta-se as palavras começando em minúscula e colocando a primeira letra de cada palavra seguinte em maiúscula (ex.: `poteCafe`, `poteAcucar`, `poteBiscoito`, `mensagemDaVovo`).
- **Declarar × Reatribuir:**
  - Use `let` **apenas na hora de criar** a variável na memória.
  - Para trocar o valor depois, chame apenas o nome da variável (`poteCafe = "Café 3 Corações"`).
- **Onde usar `const`:** no texto fixo que se repete (`mensagemDaVovo`), evitando duplicação e garantindo que não seja alterado.
- **Onde usar `let`:** nos valores que podem mudar com o tempo (o conteúdo dos potes).
