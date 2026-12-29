# Entendendo os conceitos de Input, process e output

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Estrutura de um Software e Seu Ambiente de Desenvolvimento
- **Tópico:** 1 — Input - Process - Output
- **Instrutor:** Felipão (DIO)
- **Duração:** 04:36 *(player: 12:08)*

---

## Resumo

Aula que apresenta os três pilares presentes em qualquer aplicação ou software: **Input** (entrada), **Process** (processamento) e **Output** (saída).

## Os 3 Pilares de Toda Aplicação

| Etapa | Significado | Papel |
|---|---|---|
| **Input** (Entrada) | Interação do usuário | Ação ou dado enviado pelo usuário para iniciar algo |
| **Process** (Processamento) | Verificações e regras | Execução da lógica necessária para atender ao pedido |
| **Output** (Saída) | Retorno ao usuário | Mensagem ou atualização visual mostrando o resultado |

```mermaid
flowchart LR
    A[/"Input (Entrada)"/] --> B["Process (Processamento)"]
    B --> C[/"Output (Saída)"/]
```

## Exemplos da Aula

### 1. Pedir comida (app *iLanches*)
- **Input:** procurar e enviar o pedido.
- **Process:** verificar se o pagamento foi aprovado, verificar se o restaurante está aberto e começar a preparar o pedido.
- **Output:** exibir *"Seu pedido está sendo levado até você"*.

### 2. Cancelar pedido (app *iLanches*)
- **Input:** clicar em solicitar cancelamento.
- **Process:** verificar se o pedido está atrasado, se precisa pagar multa e gerar o cancelamento.
- **Output:** exibir mensagem *"Cancelado"*.

### 3. Bloco de Notas do celular
- **Criar nota:** clicar em *nova nota* (**Input**) → gerar nova nota na coleção (**Process**) → exibir a nota pronta para edição (**Output**).
- **Digitar texto:** cada letra digitada (**Input**) → capturar e processar (**Process**) → aparecer na tela (**Output**).

## Ponto-Chave

- Um software nada mais é do que um **conjunto de algoritmos**, e cada ação dentro dele segue o ciclo **Input → Process → Output** várias vezes.
