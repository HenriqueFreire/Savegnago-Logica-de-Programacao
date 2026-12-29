# Trabalhando com Matrizes

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Criando e Manipulando Vetores e Matrizes
- **Tópico:** 2 — Matrizes pra que te quero
- **Duração:** 03:47 *(player: 11:04)*

---

## Resumo

Aula que introduz **matrizes** (vetores bidimensionais — linhas e colunas) para organizar múltiplos registros com informações relacionadas em JavaScript.

## Código da Aula (JavaScript)

```javascript
let timePokemon = [
  ["Pikachu", "M", 1],
  ["Charmander", "F", 3]
];

console.log(
  "O Pokémon " + timePokemon[1][0] +
  " é do sexo " + timePokemon[1][1] +
  " e está no nível " + timePokemon[1][2]
);
```

## Mapeamento de Linhas e Colunas (índice começa em `0`)

| | Coluna `0` (nome) | Coluna `1` (sexo) | Coluna `2` (nível) |
|---|---|---|---|
| **Linha `0`** | `"Pikachu"` | `"M"` | `1` |
| **Linha `1`** | `"Charmander"` | `"F"` | `3` |

- Acesso: **`matriz[linha][coluna]`**.
- Ex.: `timePokemon[1][0]` → `"Charmander"`, `timePokemon[1][1]` → `"F"`, `timePokemon[1][2]` → `3`.

## Quando usar cada estrutura

| Estrutura | Analogia | Quando usar |
|---|---|---|
| **Variável** | Caixa | Uma informação simples e única (nome, CPF, idade) |
| **Vetor (Array)** | Armário em linha | Coleção de informações **do mesmo tipo** |
| **Matriz** | Armário em linhas e colunas | Coleção organizada em tabela (cada coluna com um tipo de dado consistente) |
