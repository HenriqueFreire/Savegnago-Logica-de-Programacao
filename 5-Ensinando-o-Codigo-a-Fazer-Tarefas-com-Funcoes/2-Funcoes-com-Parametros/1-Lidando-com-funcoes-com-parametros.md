# Lidando com funções com parâmetros

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Parâmetros
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 07:18

---

## Resumo

Como enviar valores variáveis (parâmetros) para dentro de uma função para que a mesma função produza resultados diferentes conforme a entrada recebida.

## Pontos Principais

- **Analogia da torradeira:** a ação é sempre *torrar*, mas o pão de entrada pode variar (pão de forma, pão integral, pão defumado).
- **Declaração de parâmetro:** o nome da variável é colocado entre os parênteses da função (`function torrar(pao)`), sem `let` ou `const`.
- **Chamada com argumento:** ao invocar a função, o valor passado entre parênteses é atribuído ao parâmetro interno (ex.: `torrar("pão de forma")`).
- **Quando usar parâmetros:** quando queremos reutilizar a mesma lógica/ação com entradas e resultados variados.

## Exemplo prático

```javascript
function torrar(pao) {
  console.log("torrada feita com " + pao);
}

torrar("pão de forma");
torrar("pão integral");
```
