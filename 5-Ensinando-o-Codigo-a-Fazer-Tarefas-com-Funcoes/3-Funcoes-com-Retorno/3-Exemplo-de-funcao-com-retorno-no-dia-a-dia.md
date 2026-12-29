# Exemplo de função com retorno no dia a dia

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Retorno
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 09:17

---

## Resumo

Construção de uma função prática que combina **parâmetros** e **retorno**: `getFirstName`, que extrai apenas o primeiro nome de um nome completo usando `split`.

## Pontos Principais

- **Uso de inglês:** nomes de funções e variáveis em inglês seguem a convenção de projetos colaborativos/multinacionais.
- **Função nativa `split`:** divide uma string em um **vetor** toda vez que encontra o caractere separador informado (ex.: espaço `" "` ou traço `"-"`).
- **Índice `0`:** todo vetor começa na posição `0`, então `split(...)[0]` retorna a primeira parte (primeiro nome).
- **Separador dinâmico e padrão:** o caractere de corte pode ser passado como segundo parâmetro (`splitChar`) e até receber um valor padrão (`" "`).
- **Reutilização de variável:** ao atualizar uma variável já declarada, não se repete `let` (apenas na criação).

## Exemplo prático

```javascript
function getFirstName(name, splitChar = " ") {
  let firstName = name.split(splitChar)[0];
  return firstName;
}

let userName = getFirstName("Carlos-Almeida-Juanito-Gargalo", "-");
console.log("Seja bem-vindo " + userName);

userName = getFirstName("Felipe Silva Han Solo", " ");
console.log("Seja bem-vindo " + userName);
```
