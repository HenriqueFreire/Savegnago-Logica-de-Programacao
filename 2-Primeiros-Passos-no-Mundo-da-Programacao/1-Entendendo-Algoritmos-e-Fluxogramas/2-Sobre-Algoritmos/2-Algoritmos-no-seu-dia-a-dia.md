# Algoritmos no seu dia a dia

- **Módulo:** 2 — Introdução à Lógica de Programação
- **Curso:** Entendendo Algoritmos e Fluxogramas
- **Tópico:** 2 — Sobre Algoritmos
- **Duração:** 06:43 *(player: 04:30)*

---

## Resumo

Exercício de fixação mostrando exemplos cotidianos (assar pão, estudar programação e carregar o celular) para reforçar o conceito de **algoritmo** como uma ordem lógica e específica de ações para resolver um problema.

## Exemplos Apresentados

### 1. Assar um pão (diagrama lógico com decisão)
1. Abrir o forno.
2. Verificar: *o forno está aceso?*
   - **Não:** acender o fogo.
   - **Sim:** colocar mais lenha para manter o fogo.
3. Colocar o pão para assar.
4. Fim.

```mermaid
flowchart TD
    A([Início]) --> B[Abrir o forno]
    B --> C{"O forno está aceso?"}
    C -->|Não| D[Acender o fogo]
    C -->|Sim| E[Colocar mais lenha]
    D --> F[Colocar o pão para assar]
    E --> F
    F --> G([Fim])
```

### 2. Aprender programação
1. Sentar na frente do computador ou celular.
2. Dar play na aula.
3. Anotar os conhecimentos.

```mermaid
flowchart TD
    A([Início]) --> B[Sentar na frente do computador ou celular]
    B --> C[Dar play na aula]
    C --> D[Anotar os conhecimentos]
    D --> E([Fim])
```

### 3. Fazer uma ligação com o celular descarregado (0%)
1. Pegar o carregador.
2. Colocar o carregador na tomada.
3. Esperar o celular carregar.
4. Ligar o celular.
5. Fazer a ligação.

```mermaid
flowchart TD
    A([Início]) --> B[Pegar o carregador]
    B --> C[Colocar o carregador na tomada]
    C --> D[Esperar o celular carregar]
    D --> E[Ligar o celular]
    E --> F[Fazer a ligação]
    F --> G([Fim])
```

## Pontos Principais

- **Ordem importa:** não faz sentido inverter os passos (ex.: colocar o pão antes de abrir o forno, ou fazer a ligação antes de carregar o celular).
- **Decisões fazem parte do algoritmo:** em muitos casos é preciso fazer uma pergunta (condição) e seguir um caminho diferente dependendo da resposta.
- **Conexão com código:** na programação o raciocínio é idêntico — identificar o problema e definir a sequência exata de ações para resolvê-lo.
