# Else

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas Condicionais (`if`, `else if`, `else`)
- **Tópico:** 1 — Introdução a IF
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 03:45

---

## Resumo

Apresentação da cláusula **`else`** (*"senão"*), usada em conjunto com o `if` para definir um bloco alternativo de código que será executado quando a condição do `if` for **falsa (`false`)**.

## Conceitos Principais

- **Sintaxe:**
  ```js
  if (condicao) {
    // executa se condicao for true
  } else {
    // executa se condicao for false
  }
  ```
- **Sempre ligado a um `if`:** o `else` acompanha um `if` e só é executado quando o `if` não é atendido.
- **Uso opcional:** nem todo `if` precisa de um `else` — ele é usado quando há uma ação alternativa desejada.
- **Exclusividade:** quando a condição é `true`, o bloco do `if` roda e o `else` é ignorado completamente.
- **Fora do escopo:** comandos após o `if`/`else` são executados sempre, independentemente do caminho escolhido.

## Exemplo Prático

No exemplo do mercado: se `possuiOvos` for `true`, compra `"Leite"`; senão (`else`), exibe `"Passou na seção de congelados"` e atribui `"Lasanha congelada"` a `itensComprados`.

> Código executável: `3-Else.js`
