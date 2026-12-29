# Estrutura de looping

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Entendendo Algoritmos e Fluxogramas
- **Tópico:** 3 — Fluxogramas
- **Duração:** 03:56

---

## Resumo

Aula que introduz o conceito de **looping** (repetição de um processo) em fluxogramas, continuando a construção do abrigo para os heróis.

## Pontos Principais

- **O que é looping:** uma estrutura usada quando o algoritmo precisa **repetir um processo** até que uma condição seja satisfeita.
- **Representação visual:** usa o mesmo formato da estrutura de decisão (**losango**), com uma seta que retorna a um ponto anterior do fluxo caso a condição exija repetir o processo.
- **Por que desenhar ajuda:** na cabeça o fluxo pode parecer simples, mas ao desenhar fica claro como um algoritmo ganha complexidade à medida que novas verificações surgem.

## Fluxo Atualizado do Abrigo

1. Pedir o **nome do abrigo** *(entrada de dados)*.
2. **Decisão:** *Tem blocos o suficiente?*
   - **Não:** colher mais blocos.
   - **Sim:** parar de colher blocos.
3. **Ação:** construir o abrigo.
4. **Looping / Decisão:** *Ainda tem blocos o suficiente?*
   - **Não:** volta ao trecho anterior para colher mais blocos e verificar novamente.
   - **Sim:** **finalizar a construção**.
5. **Fim.**

```mermaid
flowchart TD
    A([Início]) --> B[/"Digite o nome do seu abrigo"/]
    B --> C{"Tem blocos o suficiente?"}
    C -->|Não| D[Colher mais blocos]
    D --> C
    C -->|Sim| E[Parar de colher blocos]
    E --> F[Construir o abrigo]
    F --> G{"Ainda tem blocos o suficiente?"}
    G -->|Não| D
    G -->|Sim| H[Finalizar a construção]
    H --> I([Fim])
```
