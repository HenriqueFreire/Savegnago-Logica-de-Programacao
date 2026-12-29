# While

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Repetição (`for`, `while`, `do-while`)
- **Tópico:** 1 — Como funciona o For e o While
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 03:20

---

## Resumo

Apresentação do laço **`while`** (*"enquanto"*), alternativa mais simples visualmente ao `for` que recebe apenas a **condição** nos parênteses.

## Conceitos Principais

- **Sintaxe:**
  ```js
  let i = 0;

  while (i < 3) {
    console.log("Olá");
    i++;
  }
  ```
- **Perigo do Loop Infinito:** se você esquecer de incrementar a variável contadora (`i++`), a condição continuará verdadeira para sempre e o programa nunca sai do laço.
- **Verificação no início:** o `while` testa a condição **antes** de executar o bloco. Se `i` já começar com `3` (e a regra for `i < 3`), o bloco **não executa nenhuma vez**.
- **Portabilidade:** presente em Java, .NET/C#, Python, JavaScript e muitas outras linguagens.

> Código executável: `4-While.js`
