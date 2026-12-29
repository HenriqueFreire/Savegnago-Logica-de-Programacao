# Operadores de igual e diferente

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores de Comparação
- **Tópico:** 1 — Operadores de comparação
- **Duração:** 12:31

---

## Resumo

Aula prática em JavaScript explicando a diferença entre **`=`**, **`==`**, **`===`** e **`!==`**, além de mostrar como guardar o resultado booleano de uma comparação em uma variável.

## Tabela de Operadores

| Operador | Significado | Exemplo | Resultado |
|---|---|---|---|
| `=` | Atribuição (guarda valor na variável) | `let numero = "1"` | — |
| `==` | Igualdade solta (compara **valor**) | `"1" == 1` | `true` |
| `===` | Igualdade estrita (compara **valor e tipo**) | `"1" === 1` | `false` |
| `!==` | Diferença estrita (valor **ou** tipo diferente) | `"Apple" !== "Samsung"` | `true` |

## Exemplo da Aula (JavaScript)

```javascript
let numero = "1";
console.log(numero == 1);   // true  (só valor)
console.log(numero === 1);  // false (valor e tipo)

let marca = "Apple";
let resultado = marca !== "Samsung";
console.log(resultado);     // true (variável booleana)
```

## Exemplos Práticos (CPF no embarque)

- **CPF bloqueado (`===`):** compara se o CPF do usuário é exatamente igual ao bloqueado (`ehCpfBloqueado`).
- **CPF permitido (`!==`):** verifica se o CPF do usuário é diferente do único permitido (`ehBloqueado`).

## Pontos Principais

- **Prefira `===` e `!==` em JavaScript:** mais seguros, pois também comparam o **tipo** do dado.
- **Resultado booleano:** toda comparação retorna `true` ou `false`, podendo ser guardada em uma variável para uso posterior (ex.: em condicionais `if/else`).
