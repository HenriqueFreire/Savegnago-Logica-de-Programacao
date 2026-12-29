# Transferindo Dados com JSON

- **Módulo:** 7 — Estruturas de Dados e Objetos
- **Curso:** Estrutura de Dados JSON
- **Instrutor:** Felipe Aguiar (DIO)

---

## Resumo

Demonstração do problema **sem JSON**: ao transferir dados de um usuário e seu carrinho de compras para uma função (`generateInvoice`), várias variáveis e vetores soltos precisam ser passados manualmente na ordem exata.

## Pontos Principais

- Sem agrupamento, cada dado exige uma variável própria (`name`, `age`, `products`, `productsValues`).
- A função precisa receber **todos** os parâmetros individualmente e na mesma ordem.
- Quanto mais campos surgem, maior o risco de esquecer um parâmetro ou dificultar a manutenção.
