# Do While

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Repetição (`for`, `while`, `do-while`)
- **Tópico:** 1 — Como funciona o For e o While
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 02:58

---

## Resumo

Apresentação do laço **`do-while`** (*"faça enquanto"*), cuja principal diferença em relação ao `while` é que a **verificação da condição acontece no final**.

## Conceitos Principais

- **Sintaxe:**
  ```js
  let contador = 0;

  do {
    console.log("Olá");
    contador++;
  } while (contador < 3);
  ```
- **Diferença fundamental (`while` vs `do-while`):**
  - `while`: verifica primeiro, depois executa.
  - `do-while`: **executa primeiro**, depois verifica.
- **Execução garantida:** mesmo que `contador` comece em `3` (condição `contador < 3` falsa), o bloco dentro do `do { ... }` é executado **pelo menos uma vez**.
- **Formas de incrementar:** `contador++`, `contador += 1` ou `contador = contador + 1` (todas evitam loop infinito).

> Código executável: `5-Do-While.js`
