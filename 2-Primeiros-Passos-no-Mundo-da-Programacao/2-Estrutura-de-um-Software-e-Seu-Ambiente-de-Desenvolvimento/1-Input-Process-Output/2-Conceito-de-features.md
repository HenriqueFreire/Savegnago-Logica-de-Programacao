# Conceito de features

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Estrutura de um Software e Seu Ambiente de Desenvolvimento
- **Tópico:** 1 — Input - Process - Output
- **Duração:** 05:04 *(player: 12:06)*

---

## Resumo

Aula que mostra como um aplicativo é composto por várias funcionalidades (**features**), e como cada feature corresponde a um algoritmo próprio dividido em **Input**, **Process** e **Output**.

## Visão Macro: App de Viagens

```mermaid
flowchart LR
    subgraph F1["Feature: Cadastrar Usuário"]
        I1["Input: clicar cadastrar + nome, CPF, cartão"] --> P1["Process: validar CPF e cartão"] --> O1["Output: usuário cadastrado"]
    end
    subgraph F2["Feature: Solicitar Veículo"]
        I2["Input: clicar nova viagem + partida/destino"] --> P2["Process: buscar e acionar motorista próximo + GPS"] --> O2["Output: notificação + estimativa de chegada"]
    end
    subgraph F3["Feature: Cadastrar Motorista"]
        I3["Input: solicitar cadastro + placa, nome, CPF"] --> P3["Process: validar CPF e placa"] --> O3["Output: cadastro concluído + atualização visual"]
    end
```

## Detalhamento das Features

| Feature | Input | Process | Output |
|---|---|---|---|
| **Cadastrar usuário** | Clicar em *cadastrar novo usuário*; digitar nome, CPF e cartão de crédito | Verificar irregularidades no CPF; validar cartão (ex.: cobrança e estorno de R$ 1) | Mensagem *"Usuário cadastrado com sucesso"* |
| **Solicitar veículo** | Clicar em *solicitar nova viagem*; informar ponto de partida e destino | Encontrar e acionar o motorista mais próximo; enviar localização do passageiro ao GPS | Notificação *"Seu motorista está indo até você"* + atualização visual da tela com estimativa de chegada |
| **Cadastrar motorista** | Clicar em *solicitar novo cadastro*; informar placa do carro, nome e CPF | Verificar irregularidades no CPF e na placa do carro | Mensagem *"Motorista cadastrado com sucesso"* + mudança visual (ex.: tema escuro no app) |

## Pontos Principais

- **Feature = funcionalidade:** cada ação possível para o usuário em uma aplicação é uma *feature*, e cada *feature* precisa de um **algoritmo** próprio com **Input → Process → Output**.
- **Output não é só texto:** pode ser qualquer retorno visual (ex.: estimativa no mapa ou mudança na cor de fundo da interface).
- **Linguagem é só o meio:** depois de planejar as features e seus algoritmos, dar vida a elas em Java, JavaScript ou outra linguagem é apenas escolher a sintaxe para comunicar esse fluxo ao computador.
