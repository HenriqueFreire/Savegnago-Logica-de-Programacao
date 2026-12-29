# Criando sua primeira função

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** O Que São Funções e Como Criar
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 06:02

---

## Resumo

Demonstração prática de como declarar, chamar e compor funções em JavaScript (no exemplo, usando o editor online da W3Schools).

## Pontos Principais

- **Declaração:** usa-se a palavra-chave `function`, o nome da função, parênteses `()` e chaves `{}` definindo o **escopo** da função.
- **Declarar não executa:** assim como uma torradeira não se liga sozinha, apenas declarar a função não executa nada.
- **Chamada (invocação):** para executar o bloco de código, basta chamar o nome da função com parênteses: `torrar()`.
- **Reaproveitamento:** uma função declarada uma única vez pode ser chamada diversas vezes em diferentes pontos do código.
- **Nomenclatura em `camelCase`:** não usar espaços; a primeira letra de cada nova palavra fica em maiúsculo (ex.: `injetarPao`).
- **Função chamando função:** é muito comum uma função invocar outra dentro do seu próprio escopo para automatizar uma sequência de ações.

## Exemplo prático

```javascript
function torrar() {
  console.log("torrando pão");
  injetarPao();
}

function injetarPao() {
  console.log("preparando para injetar pão");
  console.log("finalizado");
}

torrar();
```
