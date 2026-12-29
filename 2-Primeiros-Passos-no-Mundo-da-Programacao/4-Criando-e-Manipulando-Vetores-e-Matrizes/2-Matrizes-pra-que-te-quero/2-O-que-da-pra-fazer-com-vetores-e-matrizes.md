# O que dá pra fazer com vetores e matrizes

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Criando e Manipulando Vetores e Matrizes
- **Tópico:** 2 — Matrizes pra que te quero
- **Duração:** 03:26 *(player: 05:34)*

---

## Resumo

Aula que explica a diferença entre **métodos** (ações, caixinha roxa na IDE) e **propriedades** (características, caixinha azul na IDE) ao trabalhar com vetores e matrizes — destacando a propriedade `.length`.

## Métodos × Propriedades

| Elemento | Ícone na IDE | O que é | Exemplo em JS |
|---|---|---|---|
| **Método** | Caixinha roxa | Uma **ação** executada sobre o vetor/matriz | `.pop()`, `.shift()` |
| **Propriedade** | Caixinha azul | Uma **característica** (fato) sobre o vetor/matriz | `.length` |

## Exemplo com `.length` (JavaScript)

```javascript
let nomesPokemon = ["Pikachu", "Charmander", "Bulbasaur"];
let timePokemon = [
  ["Pikachu", "M", 1],
  ["Charmander", "F", 3]
];

console.log(nomesPokemon.length); // 3 (posições 0, 1 e 2)
console.log(timePokemon.length);  // 2 (linhas 0 e 1)
```

## Pontos Principais

- O conceito de **métodos** e **propriedades** se repete em qualquer IDE (como PlayCode e VS Code) e em outras linguagens.
- **Não se prenda a decorar tudo:** pesquise os principais métodos e propriedades de vetores/matrizes na linguagem que estiver estudando.
