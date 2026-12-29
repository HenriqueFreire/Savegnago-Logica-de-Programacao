# Estrutura do nosso programa

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 1 — Variáveis e constantes pra que te quero
- **Duração:** 03:33 *(player: 03:32)*

---

## Resumo

Aula que analisa a estrutura do programa anterior em JavaScript, apresentando **comentários de linha** (`//`) e reforçando o conceito de **concatenação** ao reutilizar uma variável em várias mensagens.

## Exemplo da Aula (JavaScript)

```javascript
// saída
console.log("Digite o nome do seu jogador");

// declara uma variável
let nickname = "Maria Mestra do Pikachu";

// concatenando uma mensagem fixa + uma variável
console.log("Bem vindo " + nickname);
console.log(nickname + " entrou no servidor");
```

## Conceitos Apresentados

- **Comentários (`//`):** anotações em cinza destinadas a quem programa — são **ignoradas** pelo computador na execução.
- **Concatenação (`+`):** ato de unir duas partes (ex.: uma mensagem fixa com o valor de uma variável). A variável pode vir **depois** (`"Bem vindo " + nickname`) ou **antes** (`nickname + " entrou no servidor"`).
- **Reuso da variável:** uma vez declarada (`let nickname`), a mesma informação pode ser usada em quantas mensagens ou partes do programa forem necessárias.
