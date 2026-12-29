# Operador OR (`||`)

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores Lógicos
- **Tópico:** 1 — Operadores lógicos
- **Duração:** 05:51 *(player: 05:50)*

---

## Resumo

Aula prática sobre o operador lógico **OR (`||`)**, representado por dois *pipes* (`|`): ele retorna `true` quando **pelo menos uma** das condições for verdadeira.

## Tabela-Verdade do `||`

| Condição A | Condição B | `A \|\| B` |
|---|---|---|
| `true` | `true` | **`true`** |
| `true` | `false` | **`true`** |
| `false` | `true` | **`true`** |
| `false` | `false` | `false` |

## Exemplo da Aula (JavaScript)

Regra: o personagem pode sair de casa se **não estiver chovendo** (`tempo !== "chuva"`) **OU** se tiver um **guarda-chuva** (`item === "guarda-chuva"`).

```javascript
let tempo = "chuva";
let item = "guarda-chuva";
let podeSair = (tempo !== "chuva") || (item === "guarda-chuva");
console.log("Nosso personagem pode sair?", podeSair); // true
```

## Pontos Principais

- **Regra do `||`:** só retorna `false` se **todas** as condições forem `false`.
- **Curto-circuito:** se a primeira condição já for `true`, o resultado final já é `true` sem precisar avaliar o restante.
