# Evite gambiarras

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Parâmetros
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 02:05

---

## Resumo

Explicação de por que não se deve colocar parâmetros opcionais no meio de parâmetros obrigatórios e como evitar o uso desnecessário de `undefined` na chamada.

## Pontos Principais

- **O problema:** se um parâmetro opcional estiver entre dois obrigatórios, o chamador é obrigado a passar `undefined` explicitamente para acionar o valor padrão.
- **Consequência:** o código fica mais burocrático, confuso e difícil de ler.
- **Boa prática:** mova todos os parâmetros opcionais (com valor padrão) para o **final** da assinatura da função, permitindo omiti-los naturalmente na chamada.

## Comparação

```javascript
// Evite (opcional no meio exige passar undefined)
torrar("pão na chapa", undefined, "Felipe");

// Prefira (opcional por último)
function torrar(pao, nome, valor = 99.90) {
  console.log(pao, nome, valor);
}

torrar("pão na chapa", "Felipe");
```
