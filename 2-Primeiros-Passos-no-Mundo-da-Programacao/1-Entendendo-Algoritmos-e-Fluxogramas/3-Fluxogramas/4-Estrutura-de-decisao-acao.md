# Estrutura de decisão-ação

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Entendendo Algoritmos e Fluxogramas
- **Tópico:** 3 — Fluxogramas
- **Duração:** 02:44

---

## Resumo

Aula que apresenta as formas padrão de **decisão** e **ação** em fluxogramas, continuando o desafio de construir um abrigo para os heróis.

## Formas Padrão Revisadas e Novas

- **Entrada de dados** (paralelogramo — lembrado pelo instrutor como um *"tecladinho"*): quando o usuário precisa digitar ou fornecer algum dado.
- **Estrutura de decisão** (**losango**): usada sempre que há uma pergunta/verificação com resposta **sim** ou **não**.
- **Estrutura de ação** (**retângulo / caixinha**): usada para representar as ações executadas em cada caminho.

## Exemplo no Desafio do Abrigo

Após pedir o nome do abrigo, o fluxo entra em uma decisão:

- **Pergunta (losango):** *Tem blocos o suficiente?*
  - **Não (ação):** colher mais blocos.
  - **Sim (ação):** parar de colher blocos.

```mermaid
flowchart TD
    A([Início]) --> B[/"Digite o nome do seu abrigo"/]
    B --> C{"Tem blocos o suficiente?"}
    C -->|Não| D[Colher mais blocos]
    C -->|Sim| E[Parar de colher blocos]
```
