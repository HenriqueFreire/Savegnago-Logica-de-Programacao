# Guardando coisas em armários ao invés de caixas

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Criando e Manipulando Vetores e Matrizes
- **Tópico:** 1 — Caixas e Armários
- **Instrutor:** Felipão (DIO)
- **Duração:** 04:23 *(player: 04:22)*

---

## Resumo

Aula que introduz o conceito de **vetor (array)** como uma **coleção** de valores dentro de uma única variável — usando a analogia de trocar várias **caixinhas** soltas por um **armário** com várias portas.

## O Problema das Várias Variáveis

Para guardar 3 Pokémons sem vetor, precisaríamos de 3 variáveis diferentes:

```javascript
let pokemon1 = "Pikachu";
let pokemon2 = "Charmander";
let pokemon3 = "Bulbasaur";
```

Se precisarmos guardar 150 Pokémons, o código viraria uma bagunça difícil de manter.

## Solução: Vetor (Array)

Em JavaScript, agrupamos os valores entre **colchetes `[]`**, separados por **vírgula**:

```javascript
let pokemon = ["Pikachu", "Charmander", "Bulbasaur"];
console.log(pokemon);
```

## Pontos Principais

- **Palavra-chave:** **coleção**.
- **Analogia:**
  - **Variável simples** = uma caixa (guarda um único valor).
  - **Vetor / Array** = um armário com várias portas (guarda uma coleção de valores em um único lugar).
- Na próxima aula veremos como acessar um item específico dentro desse "armário".
