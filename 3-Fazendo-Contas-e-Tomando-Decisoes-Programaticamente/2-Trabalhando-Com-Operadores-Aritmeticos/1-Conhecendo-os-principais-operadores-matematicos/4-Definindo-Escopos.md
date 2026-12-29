# Definindo Escopos

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores Aritméticos
- **Tópico:** 1 — Conhecendo os principais operadores matemáticos
- **Duração:** 02:40 *(player: 02:39)*

---

## Resumo

Aula sobre como usar **parênteses `()`** para definir a **precedência** (ordem de execução) em expressões aritméticas, criando um **escopo** para cada bloco de cálculo.

## Precedência na Matemática

- **Multiplicação e divisão** têm prioridade sobre **soma e subtração**.
- **Parênteses** forçam uma operação a ser resolvida primeiro, alterando o resultado.

## Exemplo da Aula (JavaScript)

```javascript
let resultado = 2 * 5 + 5;
console.log(resultado); // 15 (primeiro 2 * 5 = 10, depois + 5)

resultado = 2 * (5 + 5);
console.log(resultado); // 20 (primeiro 5 + 5 = 10, depois * 2)

resultado = 2 * ((5 + 5) - 10);
console.log(resultado); // 0 (10 - 10 = 0, depois * 2)
```

## Pontos Principais

- **O que é escopo (neste contexto):** o bloco delimitado por parênteses que é resolvido **antes** do restante da expressão.
- **Parênteses aninhados:** são resolvidos de dentro para fora.
- **Erro comum:** muitos cálculos saem errados por não delimitar o escopo corretamente.
- **Palavra importante:** o termo **escopo** voltará a aparecer em outros contextos ao longo da jornada de programação.
