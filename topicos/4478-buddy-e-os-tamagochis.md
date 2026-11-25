# /buddy e os Tamagochis

> TêÂ³pico 4478 êÂ· 2 mensagens êÂºteis de 13 totais

---

**ARCKHê** êÂ· 2026-04-02

## ê°Å¸Å¡â¬ Como tirar proveito do `/buddy`

Pense nele como um **modo ê¢â¬Åtrabalhar juntoê¢â¬Â**, nêÂ£o sêÂ³ ê¢â¬Åexecutarê¢â¬Â.

### 1. Use como pair programming de verdade

Em vez de dar comandos secos, faêÂ§a coisas como:

* ê¢â¬Åbuddy, vamos refatorar esse cêÂ³digo?ê¢â¬Â
* ê¢â¬Åbuddy, qual a melhor forma de estruturar isso?ê¢â¬Â
* ê¢â¬Åbuddy, explica antes de mudarê¢â¬Â

ê°Å¸ââ° Isso forêÂ§a o Claude a:

* Raciocinar com vocêÂª
* NêÂ£o sair executando direto
* Te ensinar no processo

---

### 2. PeêÂ§a planos antes de executar

Exemplo:

* ê¢â¬Åbuddy, me mostra o plano antes de rodarê¢â¬Â
* ê¢â¬Åbuddy, quais sêÂ£o os riscos disso?ê¢â¬Â

ê°Å¸ââ° Isso evita cagadas (principalmente com arquivos e git)

---

### 3. Use para debugging guiado

* ê¢â¬Åbuddy, vamos debuggar isso juntosê¢â¬Â
* ê¢â¬Åbuddy, o que vocêÂª acha que estêÂ¡ errado?ê¢â¬Â

ê°Å¸ââ° Ele comeêÂ§a a investigar contigo, nêÂ£o sêÂ³ dar resposta final

---

### 4. Combine com tarefas maiores

Funciona muito bem para:

* RefatoraêÂ§êÂ£o grande
* Arquitetura de projeto
* MigraêÂ§êÂ£o (ex: JS ê¢â â TS)
* Setup de ambiente

---

## ê°Å¸Â§Â¸ Sobre ê¢â¬Åtamagotchisê¢â¬Â no Claude Code

Esse termo nêÂ£o êÂ© oficial da Anthropic ê¢â¬â normalmente a galera usa isso pra se referir a:

ê°Å¸ââ° **personas / modos de comportamento do agente**

No caso do Claude Code, isso inclui:

* `/buddy` (colaborativo)
* modo padrêÂ£o (mais executor)
* possivelmente outros modos dependendo da versêÂ£o/CLI

---

## ê°Å¸ââ Como ê¢â¬Åmudar os tamagotchisê¢â¬Â

Depende da versêÂ£o do Claude Code, mas geralmente:

### ê¢Åâê¯Â¸Â VocêÂª troca via comandos

Exemplo:

* `/buddy` ê¢â â ativa modo colaborativo
* sair dele ê¢â â volta ao modo normal

Em algumas versêÂµes:

* `/mode`
* `/persona`
* `/reset`

---

## ê°Å¸Â§Â© Como acessar ê¢â¬Åoutrosê¢â¬Â

Hoje, oficialmente, o principal êÂ©:

* `/buddy`

Outros ê¢â¬Åmodosê¢â¬Â podem aparecer como:

* flags na CLI
* configuraêÂ§êÂµes no config
* atualizaêÂ§êÂµes do cc

ê°Å¸ââ° NêÂ£o existe ainda (oficialmente) um sistema tipo ê¢â¬Åescolher personagemê¢â¬Â completo

---

## ê¢Å¡Â ê¯Â¸Â Dica importante

Se vocêÂª quer ê¢â¬Åsimular outros tamagotchisê¢â¬Â, dêÂ¡ pra fazer assim:

Exemplo:

* ê¢â¬Åbuddy, aja como um arquiteto sêÂªniorê¢â¬Â
* ê¢â¬Åbuddy, seja crêÂ­tico e questione tudoê¢â¬Â
* ê¢â¬Åbuddy, sêÂ³ sugira, nêÂ£o execute nadaê¢â¬Â

ê°Å¸ââ° Isso muda MUITO o comportamento

---

## ê¢Å¡Â¡ ResumêÂ£o

* `/buddy` = modo colaborativo (pair programming)
* Melhor uso = pedir plano, discutir, iterar
* ê¢â¬ÅTamagotchisê¢â¬Â = basicamente modos/personas
* Troca = via comandos tipo `/buddy` ou reset
* DêÂ¡ pra customizar comportamento via prompt

---

**ARCKHê** êÂ· 2026-04-02

O `/buddy` no **Claude Code (cc)** da Anthropic êÂ© basicamente um **modo de colaboraêÂ§êÂ£o assistida** ê¢â¬â como se vocêÂª tivesse um ê¢â¬Åpar-programadorê¢â¬Â ativo dentro do terminal.

### ê°Å¸âÂ¡ PropêÂ³sito principal

O `/buddy` serve para:

* **Guiar vocêÂª passo a passo** em tarefas de cêÂ³digo
* **Explicar decisêÂµes enquanto trabalha**
* **Sugerir melhorias em tempo real**
* **Ajudar a depurar (debug) de forma interativa**

---

### ê°Å¸Â§Â  Como ele funciona na prêÂ¡tica

Quando vocêÂª ativa o `/buddy`, o Claude deixa de ser sêÂ³ reativo e passa a agir mais como:

> ê¢â¬Åum colega de equipe que pensa junto com vocêÂªê¢â¬Â

Ele pode:

* Fazer perguntas antes de executar algo
* Explicar o que vai fazer e por quêÂª
* Propor alternativas (ê¢â¬Åquer fazer assim ou assado?ê¢â¬Â)
* Ajudar a evitar erros antes de rodar comandos perigosos

---

### ê°Å¸â Å¡ DiferenêÂ§a para o modo normal

* **Modo normal:** vocêÂª pede ê¢â â ele executa/responde
* **/buddy****:** ele colabora ê¢â â discute ê¢â â sugere ê¢â â executa com vocêÂª

êâ° mais **interativo e pedagêÂ³gico**, menos ê¢â¬ÅautomêÂ¡ticoê¢â¬Â.

---

### ê°Å¸Â§âê¢â¬Âê°Å¸âÂ» Quando usar

Use `/buddy` quando:

* EstêÂ¡ aprendendo algo novo
* Quer entender melhor o cêÂ³digo (nêÂ£o sêÂ³ gerar)
* EstêÂ¡ fazendo refatoraêÂ§êÂ£o ou arquitetura
* Quer mais seguranêÂ§a antes de rodar comandos

Evite se:

* SêÂ³ quer executar algo rêÂ¡pido e direto

---

### ê¢Å¡Â¡ Resumindo

O `/buddy` transforma o Claude Code em um **pair programmer ativo**, focado em **colaboraêÂ§êÂ£o, explicaêÂ§êÂ£o e decisêÂµes conscientes**, em vez de sêÂ³ execuêÂ§êÂ£o.
