# O que são fluxogramas

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Entendendo Algoritmos e Fluxogramas
- **Tópico:** 3 — Fluxogramas
- **Duração:** 03:51 *(player: 03:50)*

---

## Resumo

Aula que introduz os **fluxogramas** como a representação visual de um algoritmo — uma forma de tirar o pensamento lógico da cabeça e organizá-lo em passos antes de escrever qualquer código.

## Pontos Principais

- **Definição:** um fluxograma é a **representação visual** de uma sequência de ações lógicas (um algoritmo), permitindo que qualquer pessoa (ou você mesmo) entenda o fluxo e depois programe em qualquer linguagem.
- **Exemplo citado:** diagnóstico de uma lâmpada que não funciona (verificar se está plugada, se o bulbo queimou, ou comprar uma nova lâmpada).

```mermaid
flowchart TD
    A([Lâmpada não funciona]) --> B{"Está plugada?"}
    B -->|Não| C[Plugar a lâmpada]
    B -->|Sim| D{"O bulbo queimou?"}
    D -->|Sim| E[Trocar o bulbo]
    D -->|Não| F[Comprar nova lâmpada]
```

- **Desafio do tópico:** desenhar um fluxograma para resolver o problema de **criar um abrigo** para os heróis se protegerem à noite (referência a Minecraft).
- **Por que usar fluxogramas:** travar ao abrir o editor de código geralmente não é incapacidade de escrever código, mas falta de prática em **organizar o pensamento lógico** — desenhar fluxogramas é o melhor exercício para destravar.
