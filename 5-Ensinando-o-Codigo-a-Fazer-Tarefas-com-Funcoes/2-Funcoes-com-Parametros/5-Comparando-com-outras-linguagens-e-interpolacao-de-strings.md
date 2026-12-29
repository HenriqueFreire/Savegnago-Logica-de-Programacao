# Comparando com outras linguagens e interpolação de strings

- **Módulo:** 5 — Trabalhando com Funções
- **Curso:** Funções com Parâmetros
- **Instrutor:** Felipe Aguiar (DIO)
- **Duração:** 11:01

---

## Resumo

Boas práticas para funções com muitos parâmetros, comparação de sobrecarga entre linguagens, exemplo prático de geração de string de conexão de banco de dados e uso de **interpolação de strings**.

## Pontos Principais

- **Excesso de parâmetros:** se uma função recebe parâmetros demais (ex.: 5 a 8), avalie quebrá-la em funções menores e mais claras.
- **Nomes claros:** nomeie os parâmetros de forma explícita para indicar o que representam.
- **Convenção do inglês:** em projetos profissionais/multinacionais, é comum nomear funções e variáveis em inglês.
- **Sobrecarga de métodos/funções (Java e C#):** em linguagens como Java e C#, é possível declarar a mesma função com quantidades diferentes de parâmetros para lidar com opcionais; em JavaScript isso é resolvido com valores padrão.
- **Python e Ruby:** usam `def` (sem chaves `{}`), exibindo saída com `print` (Python) e `puts` (Ruby).
- **Interpolação de strings (mais limpa que concatenação com `+`):**
  - **JavaScript:** template strings com **crase** `` `...${variavel}...` ``.
  - **C#:** string com `$` na frente e variáveis entre chaves `{variavel}`.
  - **Python:** *f-string* com `f` na frente e `{variavel}`.
  - **Ruby:** `#{variavel}`.

## Exemplo prático (JavaScript)

```javascript
function createStringConnection(databaseName, user, pass) {
  console.log(`connect: DBCONNECT;user=${user};pass=${pass};initial_database=${databaseName}`);
}

createStringConnection("db_products", "Felipe", "9876");
```
