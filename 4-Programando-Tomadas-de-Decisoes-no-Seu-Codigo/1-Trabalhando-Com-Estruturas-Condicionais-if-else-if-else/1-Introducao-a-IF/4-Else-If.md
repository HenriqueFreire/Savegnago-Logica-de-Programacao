# Else If

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas Condicionais (`if`, `else if`, `else`)
- **Tópico:** 1 — Introdução a IF
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 07:36

---

## Resumo

Uso do **`else if`** para encadear múltiplas perguntas (condicionais encadeadas) entre um `if` e um `else`, permitindo testar diferentes cenários em sequência.

## Conceitos Principais

- **Papel de cada bloco:**
  - `if`: primeira pergunta/condição.
  - `else if`: segunda (ou próxima) pergunta caso a anterior seja falsa.
  - `else`: bloco padrão executado quando **nenhuma** das condições anteriores é atendida.
- **Sintaxe:**
  ```js
  if (condicao1) {
    // bloco 1
  } else if (condicao2) {
    // bloco 2
  } else {
    // bloco padrão
  }
  ```
- **Comparação estrita (`===`) vs frouxa (`==`):**
  - `nivelDeFome === 1` compara **valor e tipo (formato)**. Se `nivelDeFome` for `"1"` (texto), a comparação retorna `false` e o fluxo cai no `else`.
  - `nivelDeFome == 1` compara apenas o **valor** (retornaria `true` para `"1"`).
  - Em JavaScript, a forma mais segura é usar **`===`** para evitar comparações inesperadas.
- **Portabilidade:** `if`, `else if` e `else` existem em diversas linguagens de programação com pequenas variações de sintaxe.

## Exemplo Prático

Nível de fome (`nivelDeFome`):
- `1` → `"Pouca fome"`
- `2` → `"Muita fome"`
- qualquer outro valor (ex.: `10` ou `"1"` com `===`) → `"Você comeria mais que o pica-pau"`

> Código executável: `4-Else-If.js`
