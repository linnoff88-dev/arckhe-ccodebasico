# /buddy e os Tamagochis

> TÃ³pico 4478 Â· 2 mensagens Ãºteis de 13 totais

---

**ARCKHÉ** Â· 2026-04-02

## ðŸš€ Como tirar proveito do `/buddy`

Pense nele como um **modo â€œtrabalhar juntoâ€**, nÃ£o sÃ³ â€œexecutarâ€.

### 1. Use como pair programming de verdade

Em vez de dar comandos secos, faÃ§a coisas como:

* â€œbuddy, vamos refatorar esse cÃ³digo?â€
* â€œbuddy, qual a melhor forma de estruturar isso?â€
* â€œbuddy, explica antes de mudarâ€

ðŸ‘‰ Isso forÃ§a o Claude a:

* Raciocinar com vocÃª
* NÃ£o sair executando direto
* Te ensinar no processo

---

### 2. PeÃ§a planos antes de executar

Exemplo:

* â€œbuddy, me mostra o plano antes de rodarâ€
* â€œbuddy, quais sÃ£o os riscos disso?â€

ðŸ‘‰ Isso evita cagadas (principalmente com arquivos e git)

---

### 3. Use para debugging guiado

* â€œbuddy, vamos debuggar isso juntosâ€
* â€œbuddy, o que vocÃª acha que estÃ¡ errado?â€

ðŸ‘‰ Ele comeÃ§a a investigar contigo, nÃ£o sÃ³ dar resposta final

---

### 4. Combine com tarefas maiores

Funciona muito bem para:

* RefatoraÃ§Ã£o grande
* Arquitetura de projeto
* MigraÃ§Ã£o (ex: JS â†’ TS)
* Setup de ambiente

---

## ðŸ§¸ Sobre â€œtamagotchisâ€ no Claude Code

Esse termo nÃ£o Ã© oficial da Anthropic â€” normalmente a galera usa isso pra se referir a:

ðŸ‘‰ **personas / modos de comportamento do agente**

No caso do Claude Code, isso inclui:

* `/buddy` (colaborativo)
* modo padrÃ£o (mais executor)
* possivelmente outros modos dependendo da versÃ£o/CLI

---

## ðŸ”„ Como â€œmudar os tamagotchisâ€

Depende da versÃ£o do Claude Code, mas geralmente:

### âœ”ï¸ VocÃª troca via comandos

Exemplo:

* `/buddy` â†’ ativa modo colaborativo
* sair dele â†’ volta ao modo normal

Em algumas versÃµes:

* `/mode`
* `/persona`
* `/reset`

---

## ðŸ§© Como acessar â€œoutrosâ€

Hoje, oficialmente, o principal Ã©:

* `/buddy`

Outros â€œmodosâ€ podem aparecer como:

* flags na CLI
* configuraÃ§Ãµes no config
* atualizaÃ§Ãµes do cc

ðŸ‘‰ NÃ£o existe ainda (oficialmente) um sistema tipo â€œescolher personagemâ€ completo

---

## âš ï¸ Dica importante

Se vocÃª quer â€œsimular outros tamagotchisâ€, dÃ¡ pra fazer assim:

Exemplo:

* â€œbuddy, aja como um arquiteto sÃªniorâ€
* â€œbuddy, seja crÃ­tico e questione tudoâ€
* â€œbuddy, sÃ³ sugira, nÃ£o execute nadaâ€

ðŸ‘‰ Isso muda MUITO o comportamento

---

## âš¡ ResumÃ£o

* `/buddy` = modo colaborativo (pair programming)
* Melhor uso = pedir plano, discutir, iterar
* â€œTamagotchisâ€ = basicamente modos/personas
* Troca = via comandos tipo `/buddy` ou reset
* DÃ¡ pra customizar comportamento via prompt

---

**ARCKHÉ** Â· 2026-04-02

O `/buddy` no **Claude Code (cc)** da Anthropic Ã© basicamente um **modo de colaboraÃ§Ã£o assistida** â€” como se vocÃª tivesse um â€œpar-programadorâ€ ativo dentro do terminal.

### ðŸ’¡ PropÃ³sito principal

O `/buddy` serve para:

* **Guiar vocÃª passo a passo** em tarefas de cÃ³digo
* **Explicar decisÃµes enquanto trabalha**
* **Sugerir melhorias em tempo real**
* **Ajudar a depurar (debug) de forma interativa**

---

### ðŸ§  Como ele funciona na prÃ¡tica

Quando vocÃª ativa o `/buddy`, o Claude deixa de ser sÃ³ reativo e passa a agir mais como:

> â€œum colega de equipe que pensa junto com vocÃªâ€

Ele pode:

* Fazer perguntas antes de executar algo
* Explicar o que vai fazer e por quÃª
* Propor alternativas (â€œquer fazer assim ou assado?â€)
* Ajudar a evitar erros antes de rodar comandos perigosos

---

### ðŸ†š DiferenÃ§a para o modo normal

* **Modo normal:** vocÃª pede â†’ ele executa/responde
* **/buddy****:** ele colabora â†’ discute â†’ sugere â†’ executa com vocÃª

Ã‰ mais **interativo e pedagÃ³gico**, menos â€œautomÃ¡ticoâ€.

---

### ðŸ§‘â€ðŸ’» Quando usar

Use `/buddy` quando:

* EstÃ¡ aprendendo algo novo
* Quer entender melhor o cÃ³digo (nÃ£o sÃ³ gerar)
* EstÃ¡ fazendo refatoraÃ§Ã£o ou arquitetura
* Quer mais seguranÃ§a antes de rodar comandos

Evite se:

* SÃ³ quer executar algo rÃ¡pido e direto

---

### âš¡ Resumindo

O `/buddy` transforma o Claude Code em um **pair programmer ativo**, focado em **colaboraÃ§Ã£o, explicaÃ§Ã£o e decisÃµes conscientes**, em vez de sÃ³ execuÃ§Ã£o.
