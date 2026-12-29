# Cuidados na hora de trabalhar com funções

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** O Que São Funções e Como Criar
- **Instrutor:** Felipe Aguiar (DIO)

---

## Resumo

Boas práticas e cuidados essenciais ao nomear, estruturar e organizar funções em código.

## Pontos Principais

- **Não começar com números:** nomes como `123enviar` causam erro de sintaxe; comece sempre com letras.
- **Sem espaços, use `camelCase`:** prefira nomes compostos como `enviarEmail` em vez de espaços.
- **Nomes como ações (verbos):** evite nomes vagos como `bancoDeDados`; deixe claro o que a função faz (ex.: `salvarNoBancoDeDados`, `getData`, `checkValues`, `sendToDatabase`).
- **Uma responsabilidade por função:** cada função deve executar apenas uma coisa (independentemente de quantas linhas precise), facilitando a manutenção e evitando que um único erro quebre várias partes diferentes.
- **Função principal (`main`):** padrão comum para orquestrar/chamar várias funções em sequência (ex.: `mainSaveData` chamando `getData()`, `checkValues()` e `sendToDatabase()`).
- **Indentação:** a cada nova chave `{` aberta (função, `if`, etc.), adicione um nível de indentação (`Tab`) para deixar visualmente claro o que pertence a cada escopo.
- **Funções vs. métodos:** em orientação a objetos, funções ligadas a uma classe/objeto são chamadas de **métodos** — são o mesmo conceito, apenas mudando o contexto e a nomenclatura.

## Exemplo de organização com `main`

```javascript
function main() {
  getData();
  checkValues();
  sendToDatabase();
}

function getData() {
  console.log("pegando dados do usuário");
}

function checkValues() {
  console.log("validando dados");
}

function sendToDatabase() {
  console.log("cadastrando dados");
}

main();
```
