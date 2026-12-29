# Vantagens de se utilizar vetores

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Criando e Manipulando Vetores e Matrizes
- **Tópico:** 1 — Caixas e Armários
- **Duração:** 06:24 *(player: 06:23)*

---

## Resumo

Aula que mostra as vantagens de usar **vetores (arrays)** em vez de várias variáveis soltas e apresenta exemplos de **métodos** (`pop()` e `shift()`) para manipular a coleção — além de incentivar consultar a **documentação oficial** em vez de decorar comandos.

## Métodos Apresentados (JavaScript)

| Método | O que faz |
|---|---|
| `array.pop()` | Remove o **último** elemento do vetor |
| `array.shift()` | Remove o **primeiro** elemento do vetor |

```javascript
let pokemon = ["Pikachu", "Charmander", "Bulbasaur"];

pokemon.shift(); // remove "Pikachu" (primeiro)
pokemon.pop();   // remove "Bulbasaur" (último)

console.log(pokemon); // ["Charmander"]
```

## Vantagens dos Vetores

- **Organização:** evita declarar dezenas ou centenas de variáveis para dados parecidos.
- **Acesso por posição:** permite buscar qualquer item diretamente pelo índice (começando em `0`).
- **Métodos prontos:** funções embutidas permitem adicionar, remover e transformar itens da coleção facilmente.
- **Não decore comandos:** pesquise a documentação oficial (ex.: *"JavaScript array documentation"*).
- **Ordem importa:** não é possível chamar `pokemon.shift()` antes de declarar `pokemon` (gera erro).
