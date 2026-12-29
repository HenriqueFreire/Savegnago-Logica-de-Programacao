# Operadores matemáticos

- **Módulo:** 3 — Explorando Operadores
- **Curso:** Trabalhando Com Operadores Aritméticos
- **Tópico:** 1 — Conhecendo os principais operadores matemáticos
- **Instrutor:** Felipão (DIO)
- **Duração:** 21:29 *(player: 21:28)*

---

## Resumo

Aula prática em JavaScript apresentando os **operadores aritméticos** (`+`, `-`, `*`, `/`, `%`) e reforçando um conceito essencial: o código é executado de forma **sequencial** (linha por linha).

## Os Operadores Aritméticos

| Operador | Operação | Exemplo | Resultado |
|---|---|---|---|
| `+` | Adição | `30 + 6` | `36` |
| `-` | Subtração | `30 - 6` | `24` |
| `*` | Multiplicação | `4 * 12` | `48` |
| `/` | Divisão | `50 / 2` | `25` |
| `%` | Módulo (resto da divisão) | `10 % 3` | `1` |

## Pontos Principais

- **Execução sequencial:** qualquer alteração em uma variável só é refletida **a partir daquela linha** — exibir o valor antes de somar mostra o valor antigo.
- **Reatribuição sem `let`:** use `let` apenas na primeira vez que a variável é declarada.
- **Recalcular após mudar operandos:** mudar `multiplicando` depois de já ter calculado `produto` **não atualiza `produto` automaticamente** — é preciso recalcular a expressão.
- **Módulo (`%`):** retorna apenas o **resto** da divisão inteira (ex.: `10 % 3` dá `1`, pois `10 / 3` divide em 3 partes iguais de 3 e sobra 1).
