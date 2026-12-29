# Calcular e atribuir

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores Aritméticos
- **Tópico:** 1 — Conhecendo os principais operadores matemáticos
- **Duração:** 03:51 *(player: 03:50)*

---

## Resumo

Aula sobre **operadores de atribuição compostos** (`+=`, `-=`, `*=`, `/=`, `%=`): atalhos para fazer um cálculo com o valor atual da variável e atribuir o resultado a ela mesma.

## Equivalências

| Forma abreviada | Forma completa |
|---|---|
| `preco += 5` | `preco = preco + 5` |
| `preco -= 5` | `preco = preco - 5` |
| `preco *= 2` | `preco = preco * 2` |
| `preco /= 2` | `preco = preco / 2` |
| `preco %= 3` | `preco = preco % 3` |

## Exemplo da Aula (JavaScript)

```javascript
let preco = 10;

preco += 4;  // 14
preco += 5;  // 19
preco -= 5;  // 14
```

## Pontos Principais

- **Atalho prático:** evita repetir o nome da variável dos dois lados da expressão.
- **Vantagem sobre `++` / `--`:** incremento e decremento mudam o valor só de `1` em `1`; os operadores compostos aceitam **qualquer valor**.
- **Ordem de execução:** primeiro o cálculo é feito com o valor atual da variável, depois o resultado é atribuído de volta.
