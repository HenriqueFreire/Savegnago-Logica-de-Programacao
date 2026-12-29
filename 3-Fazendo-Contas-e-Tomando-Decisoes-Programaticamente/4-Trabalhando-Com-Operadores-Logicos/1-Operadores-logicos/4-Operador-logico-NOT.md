# Operador lógico NOT (`!`)

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores Lógicos
- **Tópico:** 1 — Operadores lógicos
- **Duração:** 05:01

---

## Resumo

Aula prática sobre o operador lógico **NOT (`!`)**, usado para **negar uma afirmação** ou **inverter a polaridade** de um valor booleano (`true` ↔ `false`).

## Tabela-Verdade do `!`

| Valor | `!Valor` | `!!Valor` |
|---|---|---|
| `true` | `false` | `true` |
| `false` | `true` | `false` |

## Exemplos da Aula (JavaScript)

```javascript
let tempo = "chuva";
let resultado = tempo !== "chuva";
console.log(resultado);   // false
console.log(!resultado);  // true (inverte a polaridade)
console.log(!!resultado); // false (dupla negação)

let horario = 8;
let combinada = !((tempo !== "chuva") && (horario > 6));
console.log(combinada);   // true
```

## Pontos Principais

- **Negar comparações:** trocar `===` por `!==` faz a pergunta inversa (*"é diferente de?"*).
- **Inverter polaridade (`!`):** útil para alternar estados (ex.: botão ligado ↔ desligado) sem precisar de várias verificações.
- **Uso em conjunto:** `!` pode ser combinado com `&&` e `||`, usando parênteses `()` para deixar claro qual expressão está sendo negada.
