# A diferença de constante e variáveis

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 1 — Variáveis e constantes pra que te quero
- **Duração:** 07:41 *(player: 07:40)*

---

## Resumo

Aula que mostra a diferença prática entre **constantes (`const`)** e **variáveis (`let`)** em JavaScript, usando notificações repetitivas do Pokémon GO.

## Exemplo da Aula (JavaScript)

```javascript
const notificacao = "Pokemon Go diz: ";

// saída
console.log(notificacao + "tem um novo pokemon na região");
console.log(notificacao + "você foi derrotado por um líder");
```

Se tentarmos reatribuir um valor a uma constante:

```javascript
notificacao = "Digimon Go diz: "; // Erro: notificacao is a constant
```

Se fosse declarada com `let`, a reatribuição funcionaria normalmente:

```javascript
let notificacao = "Pokemon Go diz: ";
notificacao = "Digimon Go diz: "; // permitido
console.log(notificacao + "tem um novo pokemon na região");
```

## Comparativo: `const` × `let`

| Característica | `const` (Constante) | `let` (Variável) |
|---|---|---|
| **Pode reatribuir valor?** | **Não** | **Sim** |
| **Quando usar?** | Valores fixos e repetitivos (ex.: prefixo de mensagem, URL base, número fixo) | Valores que precisam **mudar** ao longo do programa |

## Boas Práticas de Nomenclatura

- Evite **acentos** e caracteres especiais em nomes de variáveis/constantes (dentro das aspas duplas de um texto, pode usar normalmente).
- Evite nomes que **comecem com números**.
- Use nomes descritivos que indiquem o que está guardado (evite nomes genéricos como `abc` ou `123`).
