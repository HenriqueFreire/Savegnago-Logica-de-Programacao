# Por que utilizar JSON

- **Módulo:** 7 — Estruturas de Dados e Objetos
- **Curso:** Estrutura de Dados JSON
- **Instrutor:** Felipe Aguiar (DIO)

---

## Resumo

Como percorrer listas dentro de um objeto JSON usando `for...in` e desestruturação de vetores, além de explicar o papel do JSON como formato universal de comunicação em **APIs REST**.

## Pontos Principais

- **Agrupar por contexto:** não se deve colocar *todas* as variáveis do sistema em um único JSON — agrupe apenas dados que pertencem ao mesmo contexto.
- **Percorrendo com `for...in`:** percorre automaticamente todos os itens/chaves de um objeto ou lista, sem precisar definir contador inicial ou final manualmente.
- **Desestruturação:** `let [productName, productPrice] = invoice.products[index]` extrai os valores de cada sub-array para variáveis legíveis.
- **Formato universal para APIs:** sistemas escritos em linguagens diferentes (Java, Python, JavaScript, etc.) trocam dados facilmente usando JSON (como um "controle remoto universal").
- **Outros formatos mencionados:** XML (mais antigo) e GraphQL (consultas mais específicas sobre dados JSON).
