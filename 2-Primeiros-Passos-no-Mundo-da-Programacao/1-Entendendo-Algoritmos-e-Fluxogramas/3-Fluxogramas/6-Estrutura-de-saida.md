# Estrutura de saída

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Entendendo Algoritmos e Fluxogramas
- **Tópico:** 3 — Fluxogramas
- **Duração:** 02:17

---

## Resumo

Aula que apresenta o bloco de **saída de dados** e consolida os principais blocos usados em fluxogramas, finalizando o exemplo do abrigo com uma mensagem exibida na tela.

## Bloco de Saída

- **Função:** exibir uma informação ou mensagem ao usuário (ex.: *"Abrigo finalizado"*).
- **Representação visual:** forma que lembra um **monitorzinho** (display).

## Resumo dos Blocos Mais Comuns

| Bloco | Papel | Referência visual citada |
|---|---|---|
| **Início / Fim** | Marca onde o fluxo começa e termina | Elipse (bordas arredondadas) |
| **Entrada de dados** | Recebe dados digitados/informados pelo usuário | *"Tecladinho"* (paralelogramo) |
| **Decisão / Looping** | Pergunta sim/não ou repetição de processo | Losango |
| **Ação** | Executa uma tarefa | Retângulo |
| **Saída de dados** | Exibe uma mensagem/resultado na tela | *"Monitorzinho"* |

- Esses blocos podem aparecer **mais de uma vez e em qualquer ordem**, conforme o problema a ser resolvido.

## Fluxograma Completo do Abrigo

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
    H --> I[/"Abrigo finalizado"/]
    I --> J([Fim])
```
