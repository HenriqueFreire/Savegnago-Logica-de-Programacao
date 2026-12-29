# Escopo de variáveis e múltiplos parâmetros

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Parâmetros
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 06:29

---

## Resumo

Explicação sobre o escopo das variáveis declaradas dentro de funções (ou como parâmetros), diferença entre `let` e `var`, e como passar múltiplos parâmetros respeitando a ordem.

## Pontos Principais

- **Escopo local:** parâmetros e variáveis declaradas com `let` dentro de uma função só existem dentro das chaves `{}` dela. Tentar acessá-las fora gera erro de variável não definida (`is not defined`).
- **Escopo global (`var`):** diferente de `let`, o `var` pode vazar para fora do escopo e ficar visível globalmente — prática **não recomendada**, pois pode causar efeitos colaterais e bugs difíceis de rastrear.
- **Múltiplos parâmetros:** separados por vírgula na declaração e na chamada (ex.: `function torrar(pao, nome)`).
- **Ordem importa:** os valores passados na chamada são associados aos parâmetros exatamente na mesma ordem definida na assinatura da função.

## Exemplo prático

```javascript
function torrar(pao, nome) {
  console.log("torrada feita com " + pao);
  console.log("ela é um pedido de " + nome);
}

torrar("pão de forma", "Felipe");
torrar("pão integral", "Janaína");
```
