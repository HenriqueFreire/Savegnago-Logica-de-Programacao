# Funções com parâmetros

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Parâmetros
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 06:32

---

## Resumo

Tratamento de parâmetros opcionais com valores padrão (*default*), passagem de diferentes tipos de dados e boa prática de posicionar parâmetros opcionais por último.

## Pontos Principais

- **Parâmetro ausente em JavaScript:** quando um argumento não é passado, o parâmetro recebe o valor especial `undefined` (em outras linguagens, isso pode impedir a execução).
- **Valor padrão (*default*):** pode-se definir um valor de fallback na própria assinatura com `=` (ex.: `nome = "Cliente"`). Se o chamador passar um valor, o valor passado prevalece.
- **Tipos variados:** funções aceitam textos (strings), números (usando ponto `.` para decimais, nunca vírgula `,`), booleanos, etc.
- **Boa prática:** sempre posicionar **parâmetros opcionais por último** na lista de parâmetros.

## Exemplo prático

```javascript
function torrar(pao, nome = "Cliente", valor = 99.90) {
  console.log("torrada feita com " + pao);
  console.log("ela é um pedido de " + nome);
  console.log("o valor total é " + valor);
}

torrar("pão integral", "Felipe", 10.90);
torrar("pão na chapa");
```
