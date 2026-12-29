# Entendendo Strings, Numbers e Booleans

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 2 — Tipos de variáveis
- **Duração:** 10:09 *(player: 10:08)*

---

## Resumo

Aula prática modelando um **Pokémon** (Pikachu) em JavaScript para apresentar os três tipos primitivos mais comuns: **String**, **Number** e **Boolean**.

## Exemplo da Aula (JavaScript)

```javascript
// Declaração das variáveis representando um Pokémon
let nomePokemon = "Pikachu";   // string
let pokemonSexo = "M";         // string
let nivelPokemon = 20;         // number
let pontosDeVidaPokemon = 45;  // number
let selecionavel = true;       // boolean
```

## Os 3 Tipos Primitivos Principais

| Tipo | O que armazena | Como escrever em JS | Exemplos |
|---|---|---|---|
| **String** | Textos | Entre aspas duplas `""` (ou simples `''`) | `"Pikachu"`, `"M"`, `"F"` |
| **Number** | Números | Sem aspas | `20`, `45` |
| **Boolean** | Valores lógicos (ligado/desligado) | `true` ou `false` | `true` (selecionável), `false` (desativado) |

## Pontos Principais

- **Analogia do boolean:** funciona como um interruptor de luz — só aceita dois estados: `true` (ligado/ativo) ou `false` (desligado/inativo).
- **Manter consistência de tipo:** se uma variável guarda número (`nivelPokemon`), o ideal é alterá-la apenas para outro número.
- **JavaScript não exige declarar o tipo:** diferente de linguagens fortemente tipadas, o JavaScript infere o tipo a partir do valor atribuído.
