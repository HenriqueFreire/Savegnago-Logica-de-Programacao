# Operador AND (`&&`)

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores Lógicos
- **Tópico:** 1 — Operadores lógicos
- **Duração:** 07:40 *(player: 07:39)*

---

## Resumo

Aula prática sobre o operador lógico **AND (`&&`)**: ele só retorna `true` quando **todas** as condições verificadas são verdadeiras.

## Tabela-Verdade do `&&`

| Condição A | Condição B | `A && B` |
|---|---|---|
| `true` | `true` | **`true`** |
| `true` | `false` | `false` |
| `false` | `true` | `false` |
| `false` | `false` | `false` |

## Exemplos da Aula (JavaScript)

### 1. Viagem (`idade >= 18` e `vistoVerificado === true`)
```javascript
let idade = 18;
let vistoVerificado = true;
let resultado = (idade >= 18) && (vistoVerificado === true);
console.log(resultado); // true
```

### 2. Condição de vitória no jogo (`moedas >= 100` e `item === "estrela"`)
```javascript
let moedasColetadas = 100;
let item = "estrela";
let resultado = (moedasColetadas >= 100) && (item === "estrela");
console.log(resultado); // true
```

## Pontos Principais

- **Regra do `&&`:** se **pelo menos uma** condição for `false`, o resultado inteiro é `false`.
- **Cuidado com *case sensitivity*:** `"Estrela" === "estrela"` é `false` (maiúscula ≠ minúscula).
- **Use `>=` quando fizer sentido:** `moedasColetadas >= 100` aceita 100 ou mais moedas.
