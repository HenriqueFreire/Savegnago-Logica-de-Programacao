# IF

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas Condicionais (`if`, `else if`, `else`)
- **Tópico:** 1 — Introdução a IF
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 08:23

---

## Resumo

Demonstração prática da estrutura **`if`** em JavaScript: como avaliar uma variável booleana ou uma expressão condicional dentro de parênteses `()` e executar um bloco de comandos dentro de chaves `{}` apenas quando o resultado for `true`.

## Conceitos Principais

- **Sintaxe:**
  ```js
  if (condicao) {
    // comandos executados apenas se condicao for true
  }
  ```
- **O que vai nos parênteses:** pode ser uma **variável booleana** (`true`/`false`) ou uma **expressão** que resulte em `true` ou `false` (ex.: `1 == 1`).
- **Escopo do `if`:** apenas os comandos dentro das chaves `{}` dependem da condição. Comandos fora das chaves são executados **independentemente** do resultado do `if`.
- **Múltiplos comandos:** dentro do bloco podem existir vários comandos (como atribuir valor a uma variável ou exibir mensagens).
- **Atenção à grafia:** nomes de variáveis devem ser idênticos (caso contrário ocorre erro na execução).
- **Curiosidade:** o motor que executa o JavaScript no exemplo é o **Node.js** (que permite rodar JS fora do navegador).

## Exemplos Práticos

1. **Botão ligado/desligado (`ehLigado`):** só executa `console.log("Executou comando")` quando `ehLigado` é `true` (ou quando a expressão retorna `true`).
2. **Compra no mercado (`possuiOvos`):** começa com `itensComprados = ""` (vazio). Só atribui `"Leite"` se `possuiOvos` for `true`. O `console.log` final está fora do escopo e sempre é executado.

> Código executável: `2-IF.js`
