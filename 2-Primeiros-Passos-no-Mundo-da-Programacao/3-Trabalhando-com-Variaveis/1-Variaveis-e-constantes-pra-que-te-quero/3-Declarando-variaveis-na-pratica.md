# Declarando variáveis na prática

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 1 — Variáveis e constantes pra que te quero
- **Duração:** 08:53 *(player: 08:52)*

---

## Resumo

Aula prática em JavaScript (no **PlayCode**) simulando a tela inicial do **Pokémon GO** para mostrar como exibir mensagens no console, declarar variáveis com `let`, atribuir valores com `=` e concatenar texto com `+`.

## Exemplo da Aula (JavaScript)

```javascript
// Saída
console.log("Digite o nome do seu jogador");

// Declaração de variável e atribuição de valor
let nickname = "Felipinho Mestre dos Pokémons";

// Concatenando texto fixo com o valor da variável
console.log("Bem vindo " + nickname);
```

## Conceitos Apresentados

- **`console.log(...)`:** exibe uma mensagem de saída no console (`console` = objeto; `log` = ação/método; texto fixo entre **aspas duplas** `""`).
- **`let`:** palavra-chave usada em JavaScript para declarar uma variável (reservar espaço na memória).
- **Nome da variável (`nickname`):** funciona como a etiqueta de identificação do pote (ex.: *"açúcar"*, *"café"*), usada para referenciar o valor em outros trechos do código.
- **Sinal `=` (atribuição):** guarda o valor da direita dentro da variável à esquerda.
- **Concatenação (`+`):** junta uma parte fixa de texto (`"Bem vindo "`) com o valor variável (`nickname`). Se o valor de `nickname` mudar (ex.: para `"João Mestre dos Pokémons"` ou `"Maria Mestra do Pikachu"`), a saída muda automaticamente.
