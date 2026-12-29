# Como abrir portas especificas do seu armário

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Criando e Manipulando Vetores e Matrizes
- **Tópico:** 1 — Caixas e Armários
- **Duração:** 03:44 *(player: 03:43)*

---

## Resumo

Aula que mostra como acessar um item específico dentro de um **vetor (array)** usando **índices**, destacando que na programação a contagem começa no **`0`**.

## Código da Aula (JavaScript)

```javascript
let pokemon = ["Pikachu", "Charmander", "Bulbasaur"];

console.log(pokemon[0]); // "Pikachu"
console.log(pokemon[1]); // "Charmander"
console.log(pokemon[2]); // "Bulbasaur"
```

## Pontos Principais

- **Índice começa em `0`:** em quase todas as linguagens de programação, a primeira posição de um vetor é `0`, não `1`.
  - `0` → `"Pikachu"`
  - `1` → `"Charmander"`
  - `2` → `"Bulbasaur"`
- **Acesso por colchetes:** `nomeDoVetor[indice]`.
- **Funções/métodos do vetor (`pokemon.`):** ao digitar ponto (`.`) após o nome do vetor, a IDE mostra as ações/funções disponíveis para manipular a coleção (o nome exato dos métodos pode variar entre linguagens, mas o conceito é o mesmo).
