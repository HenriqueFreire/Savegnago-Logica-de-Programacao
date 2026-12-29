# Cuidados com FOR

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Repetição (`for`, `while`, `do-while`)
- **Tópico:** 1 — Como funciona o For e o While
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 05:25

---

## Resumo

Exemplo prático de um personagem em um jogo recuperando **`pontosDeVida`** ao tomar poções mágicas (máximo de **10** pontos), destacando o erro mais comum de quem está começando: errar a contagem por começar o iterador em **`0`**.

## Pontos Principais

- **Operador composto `+=`:** `pontosDeVida += 1` é a forma resumida de `pontosDeVida = pontosDeVida + 1`.
- **Atenção ao zero (`i = 0`):**
  - Se você usa `for (let i = 0; i < 11; i++)`, a volta `i = 0` **também conta** — o laço executa **11 vezes**, resultando em `11` pontos de vida em vez de `10`!
  - Para executar exatamente **10 vezes**:
    - Começando em `0`: use `i < 10` (`0` até `9`).
    - Ou começando em `1`: use `i <= 10` (`1` até `10`).
- **Boas práticas:** sempre confira se o bloco interno está rodando exatamente a quantidade de vezes esperada.

> Código executável: `3-Cuidados-com-FOR.js`
