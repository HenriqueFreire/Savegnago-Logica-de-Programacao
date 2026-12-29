# Comparando vetores entre linguagens

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Criando e Manipulando Vetores e Matrizes
- **Tópico:** 1 — Caixas e Armários
- **Duração:** 07:07 *(player: 07:06)*

---

## Resumo

Comparação da mesma coleção de Pokémons (e remoção do primeiro e último itens) em **JavaScript**, **C#**, **Java**, **Python**, **Ruby** e **Swift**, reforçando a boa prática de manter **dados do mesmo tipo** dentro de um vetor.

## Comparativo Rápido

| Linguagem | Declaração | Remover primeiro | Remover último |
|---|---|---|---|
| **JavaScript** | `let nomesPokemon = ["Pikachu", "Charmander", "Bulbasaur"]` | `.shift()` | `.pop()` |
| **Python** | `pokemon = ["Pikachu", "Charmander", "Bulbasaur"]` | `.pop(0)` | `.pop()` |
| **Ruby** | `pokemon = ["Pikachu", "Charmander", "Bulbasaur"]` | `.shift` | `.pop` |
| **C#** | `List<string> pokemon = new List<string> { ... }` | `.RemoveAt(0)` | `.RemoveAt(pokemon.Count - 1)` |
| **Java** | `List<String> pokemon = new ArrayList<>()` + `.add(...)` | `.remove(0)` | `.remove(pokemon.size() - 1)` |
| **Swift** | `var pokemon = ["Pikachu", "Charmander", "Bulbasaur"]` | `.removeFirst()` | `.removeLast()` |

## Boa Prática Principal

- **Guarde dados do mesmo tipo no vetor:** mesmo que o JavaScript permita misturar tipos (`["Pikachu", 1, "Bulbasaur"]`), isso é má prática — dificulta o tratamento depois e pode gerar erros.
- **Analogia da despensa:** em um armário de mantimentos, você guarda arroz, feijão e café — não produto de limpeza ou documentos.
- **Dê nomes claros:** prefira `nomesPokemon` em vez de nomes genéricos.
