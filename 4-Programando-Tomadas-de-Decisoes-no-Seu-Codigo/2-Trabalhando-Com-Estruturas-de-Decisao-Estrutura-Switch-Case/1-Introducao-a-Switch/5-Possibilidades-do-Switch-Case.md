# Possibilidades do Switch Case

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Decisão (Estrutura Switch Case)
- **Tópico:** 1 — Introdução a Switch
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 04:36

---

## Resumo

Exploração de recursos adicionais do `switch case`: agrupar vários `case` para o mesmo bloco de ação, executar múltiplas instruções dentro de um caso e usar diferentes tipos de valores (como números).

## Pontos Principais

- **Múltiplos `case` no mesmo bloco:** basta empilhar os rótulos (`case "banana":` e `case "morango":`) antes das instruções e do `break`. Combinado com concatenação (`"Vitamina de " + fruta`), a saída fica dinâmica.
- **Várias ações por `case`:** dentro de um caso é possível ter múltiplos `console.log`, atribuições de variáveis, chamadas de funções ou até blocos `if/else`.
- **Uso com números:** basta declarar os valores sem aspas (ex.: `case 1:`).
- **Quando preferir `if`:** para verificações booleanas simples (`true`/`false`), um `if` costuma ser mais adequado que `switch`.

> Código executável: `5-Possibilidades-do-Switch-Case.js`
