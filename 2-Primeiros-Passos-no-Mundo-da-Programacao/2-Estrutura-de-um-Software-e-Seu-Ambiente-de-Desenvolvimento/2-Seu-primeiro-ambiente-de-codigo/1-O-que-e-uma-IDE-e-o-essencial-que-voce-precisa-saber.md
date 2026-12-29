# O que é uma IDE e o essencial que você precisa saber

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Estrutura de um Software e Seu Ambiente de Desenvolvimento
- **Tópico:** 2 — Seu primeiro ambiente de código
- **Duração:** 05:22 *(player: 16:59)*

---

## Resumo

Aula que apresenta o conceito de **IDE** (*Integrated Development Environment*) e mostra as **três áreas essenciais** presentes em praticamente qualquer editor/IDE, usando o **PlayCode** (`playcode.io/javascript`) como ambiente online sem necessidade de instalação.

## O que é uma IDE

- **IDE** (*Integrated Development Environment* / Ambiente de Desenvolvimento Integrado): ferramenta que facilita escrever, organizar e executar código, com apoios visuais, autocompletar (*IntelliSense*), **debug** (encontrar erros) e suporte a plugins/extensões.
- **Simples ≠ fácil:** o conceito de algoritmo é simples de entender, mas aplicá-lo no dia a dia envolve complexidade — por isso a prática é o que gera evolução.
- **Não decore comandos:** o mais importante é saber *o que* você quer fazer e pesquisar *como* traduzir isso para a linguagem.

## As 3 Áreas Essenciais de Qualquer IDE

1. **Explorer (esquerda):** lista as pastas (como `src`, de *source*) e arquivos do projeto, identificados pela extensão:
   - `.js` — JavaScript
   - `.cs` — C#
   - `.java` — Java
   - `.py` — Python
2. **Editor de código (centro):** área principal onde o código é escrito.
3. **Console / Terminal (inferior):** onde são exibidas as saídas da execução do programa.

```mermaid
flowchart LR
    E["Explorer (pastas e arquivos)"] --> C["Editor de Código"]
    C --> T["Console / Terminal (saída)"]
```

## Ferramentas Citadas

- **PlayCode** (`playcode.io/javascript`): IDE online usada nas aulas (roda no navegador, inclusive pelo celular, sem precisar instalar nada; executa por padrão `script.js`).
- **VS Code:** editor genérico, gratuito e customizável para várias linguagens.
- **Eclipse:** muito utilizado pela comunidade Java.
- **JetBrains / PyCharm:** IDEs conhecidas (PyCharm voltada para Python).

> Todas seguem basicamente o mesmo layout: **Explorer + Editor de código + Console/Terminal**.
