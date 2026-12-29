# Break

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Decisão (Estrutura Switch Case)
- **Tópico:** 1 — Introdução a Switch
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 01:58

---

## Resumo

Uso da palavra-chave **`break`** para interromper a execução do `switch` assim que o `case` correspondente é concluído, evitando que os casos seguintes sejam executados indevidamente.

## Conceitos Principais

- **O problema sem `break`:** quando `fruta = "banana"`, o código executa o `case "banana"` e continua executando o `case "maçã"`.
- **O papel do `break`:** fecha o bloco do `case` e **sai imediatamente do `switch`**.
- **Resultado esperado:** com `break` ao final de cada caso, apenas `"Vitamina de banana"` é exibido.

> Código executável: `3-Break.js`
