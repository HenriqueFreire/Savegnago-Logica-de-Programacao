# FOR

- **Módulo:** 4 — Dominando Estruturas de Controle
- **Curso:** Trabalhando Com Estruturas de Repetição (`for`, `while`, `do-while`)
- **Tópico:** 1 — Como funciona o For e o While
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 03:52

---

## Resumo

Construção do primeiro laço de repetição em JavaScript com **`for`**, ideal quando se sabe quantas vezes (ou com qual contador) uma ação precisa ser repetida.

## Estrutura do `for`

```js
for (let contador = 0; contador < 4; contador++) {
  // bloco executado enquanto a condição for verdadeira
}
```

As 3 partes dentro dos parênteses (separadas por `;`):
1. **Inicialização:** declara a variável contadora (ex.: `let contador = 0`). É muito comum ver o nome curto **`i`** (de *iterador*), embora nomes descritivos sejam recomendados.
2. **Condição de continuação/parada:** define até quando o laço roda (ex.: `contador < 4`), evitando loop infinito.
3. **Incremento:** atualiza o contador ao final de cada volta (ex.: `contador++`, somando `+1`).

## Comportamento

No exemplo `contador = 0; contador < 4; contador++`, o bloco é executado **4 vezes** (`0`, `1`, `2` e `3`). Quando `contador` chega a `4`, a condição falha e o laço encerra.

> Código executável: `2-FOR.js`
