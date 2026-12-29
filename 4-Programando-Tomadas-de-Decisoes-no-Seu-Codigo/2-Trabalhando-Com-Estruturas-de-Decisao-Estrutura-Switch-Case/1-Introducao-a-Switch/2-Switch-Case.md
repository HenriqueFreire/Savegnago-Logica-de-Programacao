# Switch - Case

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Decisão (Estrutura Switch Case)
- **Tópico:** 1 — Introdução a Switch
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 04:19

---

## Resumo

Construção prática de uma estrutura **`switch / case`** em JavaScript usando uma variável `fruta` para decidir entre preparar suco ou vitamina.

## Conceitos Principais

- **Sintaxe:**
  ```js
  switch (variavel) {
    case "valor1":
      // ação
    case "valor2":
      // ação
  }
  ```
- **Escopo do `switch`:** delimitado pelas chaves `{}` após `switch (variavel)`.
- **Dois pontos `:` obrigatórios:** cada `case` termina com `:`.
- **Comportamento sem `break` (*fall-through*):** ao encontrar o `case` correspondente (ex.: `"banana"`), o `switch` **executa todos os blocos abaixo dele** até o final (por isso imprimiu tanto `"Vitamina de banana"` quanto `"Suco de maçã"`). Para parar a execução após o bloco desejado, usa-se `break`.

> Código executável: `2-Switch-Case.js`
