# Exercício de fixação

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 2 — Tipos de variáveis
- **Duração:** 10:15 *(player: 10:14)*

---

## Resumo

Exercício prático registrando os dados da **vovó Josicleide** em JavaScript para fixar quando usar **`string`**, **`number`** e **`boolean`** — incluindo a regra de ouro para **telefone** e **CPF**.

## Código da Aula (JavaScript)

```javascript
// Cadastro fictício da vovó
let nomePessoa = "Josicleide do Pythinho";     // string
let idade = 115;                                // number
let numeroTelefone = "(11) 98471-3388";         // string
let cpf = "000.000.000-00";                     // string (exemplo ilustrativo)
let endereco = "Rua dos Limoeiros, 75";         // string
let recebePensao = true;                        // boolean
```

## Regra Prática: `number` × `string`

- **Use `number`** quando você vai fazer **operações matemáticas ou comparações numéricas** (ex.: `idade` — somar, subtrair, verificar se é maior que 50).
- **Use `string`** para valores formados por dígitos com os quais você **não fará cálculos** (ex.: **telefone** e **CPF**), o que também permite guardar formatação como parênteses, pontos e traços.

## Boas Práticas Revisadas

- Não usar **acentos** nem **espaços** em nomes de variáveis (`endereco`, `recebePensao`).
- Não **começar** nomes de variáveis com números (gera erro).
- Não misturar tipos ao reatribuir valores (se nasceu `number`, manter `number`).
- Use `let` apenas na declaração inicial.

## Desafio Proposto

- Escolha um objeto próximo de você (ex.: seu celular) e represente suas características em variáveis usando os tipos adequados (`string`, `number`, `boolean`).
