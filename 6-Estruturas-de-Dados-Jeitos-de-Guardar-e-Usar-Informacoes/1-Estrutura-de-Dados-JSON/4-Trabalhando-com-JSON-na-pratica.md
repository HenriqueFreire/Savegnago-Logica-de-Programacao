# Trabalhando com JSON na prática

- **Módulo:** 7 — Estruturas de Dados e Objetos
- **Curso:** Estrutura de Dados JSON
- **Instrutor:** Felipe Aguiar (DIO)

---

## Resumo

Refatoração do exemplo de nota fiscal (`invoice`) agrupando todas as informações em um único objeto JSON (com chave e valor), incluindo propriedades aninhadas para os produtos.

## Pontos Principais

- **Sintaxe:** objeto delimitado por chaves `{}`, com pares `chave: valor` separados por vírgula.
- **Acesso com ponto (`.`):** ex.: `invoice.name`, `invoice.age`, `invoice.products`.
- **Passagem simplificada:** a função passa a receber apenas um único parâmetro (`generateInvoice(invoice)`).
- **Facilidade de evolução:** adicionar um novo campo (como `taxes: 98.9`) não exige alterar a assinatura da função.
- **Interpolação de strings:** uso de template literals (`` `...${invoice.name}...` ``) para exibir os campos de forma legível.
