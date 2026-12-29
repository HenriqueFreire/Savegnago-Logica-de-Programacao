# A Linguagem é Só Um Detalhe... Como Resolver Desafios de Código

- **Módulo:** 6 — Refinando Sua Técnica com Desafios de Código Básicos em Lógica
- **Curso:** Desafios de Código: Aperfeiçoe Sua Lógica e Pensamento Computacional
- **Instrutor:** Venilton Falvo Jr. (DIO)

---

## Resumo

Resolução prática de um mesmo desafio (cálculo de salário líquido com imposto progressivo de 5%, 10% e 15% + benefícios) em **5 linguagens diferentes** — **Java, C#, JavaScript, Python e Kotlin** — demonstrando que a lógica permanece igual e apenas a sintaxe muda.

## Pontos Principais

- **Estrutura de todo algoritmo:** **Entrada → Processamento → Saída**.
- **Testes abertos vs. fechados:** nos desafios da DIO existem testes visíveis e testes ocultos, evitando soluções enviesadas apenas pelos exemplos.
- **Botões da plataforma:**
  - **Executar Testes (azul):** valida sem consumir corações — use enquanto desenvolve e depura.
  - **Entregar Desafio (verde):** submete a solução final (erros consomem corações, que se recuperam com o tempo).
  - **Restart Code:** restaura o template original caso necessário.
- **Blocos `TODO`:** indicam exatamente a parte do template que deve ser implementada.
- **Refatoração:** encadear `if / else if / else` evita testes desnecessários e melhora legibilidade e desempenho.
- **Comparativo entre linguagens:**
  - **Java:** fortemente tipado, `Scanner` (`nextFloat()`), `System.out.println` e `String.format("%.2f")`, chaves na mesma linha.
  - **C#:** muito próximo ao Java, `Console.ReadLine()`, `Console.WriteLine()`, `ToString("0.00")`, convenção de chaves na linha seguinte.
  - **JavaScript:** mais conciso e tipagem dinâmica (`const`/`let`), funções da plataforma `gets()` e `print()`, exemplo estruturado com função `calcularImposto` (paradigma funcional).
  - **Python:** sem chaves nem ponto e vírgula, escopo por **indentação**, `elif` e operador lógico `and`, `input()` e `print()`.
  - **Kotlin:** exemplo com `object ReceitaFederal` (paradigma orientado a objetos) e estrutura `when`, operador lógico `&&`.
- **Leitura de erros:** interpretar *stack traces* e mensagens de sintaxe ajuda a corrigir falhas e pesquisar melhor.
