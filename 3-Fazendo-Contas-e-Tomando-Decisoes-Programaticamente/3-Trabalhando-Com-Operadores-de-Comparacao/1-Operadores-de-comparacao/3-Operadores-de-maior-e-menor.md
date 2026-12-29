# Operadores de maior e menor

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores de Comparação
- **Tópico:** 1 — Operadores de comparação
- **Duração:** 08:23

---

## Resumo

Aula prática sobre **`>`**, **`>=`**, **`<`** e **`<=`**, além do cuidado com **case sensitivity** ao comparar strings.

## Operadores

| Operador | Significado | Exemplo | Resultado |
|---|---|---|---|
| `>` | Maior que | `18 > 18` | `false` |
| `>=` | Maior ou igual | `18 >= 18` | `true` |
| `<` | Menor que | `50 < 55` | `true` |
| `<=` | Menor ou igual | `50 <= 50` | `true` |

## Exemplo da Aula (JavaScript)

```javascript
let idadeMinima = 18;
let idadeUsuario = 18;
console.log(idadeUsuario > idadeMinima);   // false
console.log(idadeUsuario >= idadeMinima);  // true

let idadeDeCorte = 50;
let idade = 50;
console.log(idadeDeCorte < idade);         // false
console.log(idadeDeCorte <= idade);        // true
```

## Atenção: *Case Sensitive*

A maioria das linguagens diferencia **maiúsculas de minúsculas**:

```javascript
console.log("felipe" === "Felipe"); // false
console.log("Felipe" === "Felipe"); // true
```

> Nota: `===` (igualdade estrita) é específico de JavaScript/TypeScript; em linguagens tipadas como C# ou Java, `==` cumpre esse papel para tipos primitivos.
