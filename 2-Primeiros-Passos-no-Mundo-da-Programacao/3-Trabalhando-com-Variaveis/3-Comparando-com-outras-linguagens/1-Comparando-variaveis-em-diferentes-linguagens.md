# Comparando variáveis em diferentes linguagens

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Trabalhando com Variáveis
- **Tópico:** 3 — Comparando com outras linguagens
- **Instrutor:** Felipe Aguiar (Felipão)
- **Duração:** 09:09 *(player: 09:08)*

---

## Resumo

Aula que usa o **ChatGPT como ferramenta de estudo** para converter os exemplos de JavaScript em **Java**, **Python** e **C# (.NET)**, provando que a lógica de variáveis e saída de dados é a mesma — muda apenas a **sintaxe**.

## Comparativo: Saída e Variável

### JavaScript
```javascript
console.log("Digite o nome do seu jogador");
let nickname = "Maria Mestra do Pikachu";
console.log("Bem vinda " + nickname);
console.log(nickname + " entrou no servidor");
```

### Java
```java
System.out.println("Digite o nome do seu jogador");
String nickname = "Maria Mestra do Pikachu";
System.out.println("Bem vinda " + nickname);
System.out.println(nickname + " entrou no servidor");
```

### Python
```python
print("Digite o nome do seu jogador")
nickname = "Maria Mestra do Pikachu"
print("Bem vinda " + nickname)
print(nickname + " entrou no servidor")
```

### C# (.NET)
```csharp
Console.WriteLine("Digite o nome do seu jogador");
string nickname = "Maria Mestra do Pikachu";
Console.WriteLine("Bem vinda " + nickname);
Console.WriteLine(nickname + " entrou no servidor");
```

## Comparativo Rápido dos Tipos (Exemplo do Pokémon)

| Conceito | JavaScript | Python | Java | C# |
|---|---|---|---|---|
| **Saída no console** | `console.log()` | `print()` | `System.out.println()` | `Console.WriteLine()` |
| **Texto** | `let` (inferido) | sem tipo | `String` | `string` |
| **Inteiro** | `let` (inferido) | sem tipo | `int` | `int` |
| **Booleano** | `let` (inferido) | sem tipo | `boolean` | `bool` |
| **Ponto e vírgula `;`** | Opcional | Não usa | Obrigatório | Obrigatório |

## Ponto-Chave

- **Aprender lógica = nunca partir do zero:** trocar de linguagem é apenas traduzir conceitos que você já conhece para outra sintaxe (como pedir "batata frita" ou "celular" em outro idioma).
- **IA como acelerador de estudo:** pedir para converter um exemplo conhecido para outra linguagem é uma forma rápida de enxergar semelhanças e perder o medo de novas stacks.
