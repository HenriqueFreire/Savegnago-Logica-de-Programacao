# A base sobre algoritmos

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Entendendo Algoritmos e Fluxogramas
- **Tópico:** 2 — Sobre Algoritmos
- **Duração:** 04:46 *(player: 04:45)*

---

## Resumo

Aula que apresenta o conceito de **algoritmo** de forma simples e visual, usando um exemplo de jogo medieval para mostrar que um algoritmo é apenas uma **sequência lógica de instruções** para resolver um problema específico.

## Pontos Principais

- **Definição:** um algoritmo é o **passo a passo lógico** (sequência de instruções/comandos) executado com foco em resolver um problema específico.
- **Exemplo do jogo medieval:**
  - **Problema:** avançar na fase sem levar dano do inimigo e sem cair no buraco.
  - **Sequência correta:**
    1. Andar para a direita.
    2. Atacar o inimigo.
    3. Pular o buraco.

```mermaid
flowchart TD
    A([Início]) --> B[Andar para a direita]
    B --> C[Atacar o inimigo]
    C --> D[Pular o buraco]
    D --> E([Fim])
```

- **A ordem importa:** trocar a ordem dos passos (por exemplo, pular antes de andar para a direita) **não resolve** o problema — em algoritmos, a ordem dos fatores altera o resultado.
- **Por que muita gente trava no editor de código:** abrir o editor sem antes saber *qual problema* está tentando resolver.
- **Ordem certa para começar:**
  1. Entender claramente **qual é o problema**.
  2. Desenhar a **sequência lógica** de comandos que faz sentido para resolvê-lo.
