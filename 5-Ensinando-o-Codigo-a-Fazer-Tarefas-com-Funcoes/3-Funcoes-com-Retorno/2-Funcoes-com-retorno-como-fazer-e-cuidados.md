# Funções com Retorno: como fazer e cuidados

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Retorno
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 09:16

---

## Resumo

Como usar a palavra-chave `return` para devolver o resultado de uma função, armazenar esse valor em uma variável e evitar erros comuns sobre múltiplos valores de retorno.

## Pontos Principais

- **Palavra-chave `return`:** devolve o resultado da função para quem a chamou (em vez de apenas imprimir com `console.log`).
- **Armazenando o retorno:** se ninguém guardar ou exibir o valor retornado, ele não aparece na tela; o mais comum e legível é salvar em uma variável (`let resultado = soma(5, 10)`).
- **Uso direto:** também é possível usar a chamada diretamente em uma expressão/log (`console.log("O resultado é " + soma(5, 10))`), mas guardar em variável costuma ficar mais claro.
- **Expressão no `return`:** é válido retornar uma variável, constante ou expressão direta (ex.: `return numA + numB`).
- **Cuidado — um valor por vez:** uma função retorna apenas **um** valor/estrutura por vez:
  - Em JavaScript, `return a, b` ignora o primeiro valor e retorna apenas o último.
  - É permitido retornar **um vetor** (ou matriz, ou objeto) contendo vários itens, pois ainda é uma única estrutura.

## Exemplo prático

```javascript
function soma(numA, numB) {
  let somatorio = numA + numB;
  return somatorio;
}

let resultado = soma(5, 10);
console.log("O resultado dessa função é " + resultado);
```
