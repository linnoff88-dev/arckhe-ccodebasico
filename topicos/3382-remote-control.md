# Remote Control

> TêÂ³pico 3382 êÂ· 6 mensagens êÂºteis de 18 totais

---

**ARCKHê** êÂ· 2026-02-25

Para **desativar o Remote Control depois de conectado**, vocêÂª tem algumas opêÂ§êÂµes simples:

---

# ê¢Åâ¦ 1ê¯Â¸Âê¢ÆÂ£ Encerrar a sessêÂ£o no terminal (forma principal)

No terminal onde o Claude Code estêÂ¡ rodando:

### ê°Å¸ââ° OpêÂ§êÂ£o A: Fechar a sessêÂ£o

Pressione:

```Ctrl + C```

Isso encerra a sessêÂ£o completamente ê¢â¬â o remote morre junto.

---

### ê°Å¸ââ° OpêÂ§êÂ£o B: Usar comando dentro da sessêÂ£o

Se estiver dentro da interface do Claude Code, vocêÂª pode tentar:

```/exit```

ou simplesmente fechar o processo.

---

# ê¢Åâ¦ 2ê¯Â¸Âê¢ÆÂ£ Fechar o terminal

Se vocêÂª:

* Fechar o terminal
* Encerrar o processo do Claude
* Desligar o computador
* Perder conexêÂ£o por ~10 minutos

ê°Å¸ââ° A sessêÂ£o remota serêÂ¡ automaticamente desconectada.

---

# ê¢Åâ¦ 3ê¯Â¸Âê¢ÆÂ£ Encerrar pelo navegador/app

Na interface web ou no celular:

* Saia da sessêÂ£o
* Ou feche a aba

ê¢Å¡Â ê¯Â¸Â Isso sêÂ³ desconecta o cliente remoto.
Se o terminal continuar rodando, a sessêÂ£o ainda existe.

---

# ê°Å¸âÂ Importante (seguranêÂ§a)

Se vocêÂª compartilhou o link ou QR code por engano:

ê°Å¸ââ° **Encerre o processo no terminal imediatamente (Ctrl + C)**
Isso invalida a sessêÂ£o.

---

# ê°Å¸Å½Â¯ Resumo rêÂ¡pido

Quer matar o Remote Control de vez?

ê¢Å¾Â¡ê¯Â¸Â **Ctrl + C no terminal onde ele foi iniciado.**

Pronto.

---

**ARCKHê** êÂ· 2026-02-25

### ê°Å¸âÅ O que êÂ© o *Remote Control*

*Remote Control* êÂ© um recurso que permite **continuar uma sessêÂ£o do Claude Code rodando localmente no seu computador a partir de outro dispositivo** (telefone, tablet ou navegador) ê¢â¬â mantendo tudo sincronizado. Ele funciona pela **interface web do Claude ou app mêÂ³vel**, mas a execuêÂ§êÂ£o do cêÂ³digo continua acontecendo **na sua mêÂ¡quina**. 

### ê°Å¸Â§Â  Principais ideias

**Como funciona**

* VocêÂª inicia uma sessêÂ£o com `claude remote-control` ou usando o comando interno `/remote-control` dentro de uma sessêÂ£o existente no Claude Code CLI.
* O terminal mostra um **URL de sessêÂ£o e um QR code** que permite conectar de outro dispositivo.
* Ao conectar, a sessêÂ£o aparece na interface do **claude.ai/code** ou no **app do Claude (iOS/Android)** e vocêÂª pode enviar mensagens, ver saêÂ­das e interagir. 
**O que isso permite**

* Continuar tarefas iniciadas no computador no seu **celular ou outro dispositivo**. 
* A sessêÂ£o fica **sincronizada** entre terminal e dispositivo remoto. ([Claude][1])
* Os processos continuam rodando **na sua mêÂ¡quina**, usando seu ambiente local (filesystem, ferramentas, etc.). 

### ê¢Å¡â¢ê¯Â¸Â Requisitos e condiêÂ§êÂµes

* DisponêÂ­vel como **prêÂ©via de pesquisa** para planos **Pro e Max** (nêÂ£o estêÂ¡ disponêÂ­vel em todos os planos). 
* Sua mêÂ¡quina deve continuar conectada êÂ  internet e o terminal com o Claude Code em execuêÂ§êÂ£o.

### ê°Å¸âÂ SeguranêÂ§a & ConexêÂ£o

* A conexêÂ£o remota êÂ© feita **sem abrir portas no seu computador**; o terminal faz **requisiêÂ§êÂµes HTTPS de saêÂ­da** e a Anthropic gerencia o têÂºnel seguro entre o cliente remoto e sua sessêÂ£o local. 

### ê°Å¸âÅ  DiferenêÂ§a para Claude Code na web

* **Remote Control** mantêÂ©m tudo rodando localmente no seu computador, com acesso remoto para interaêÂ§êÂ£o.
* **Claude Code on the web** roda na infraestrutura da Anthropic no cloud, nêÂ£o na sua mêÂ¡quina. 

Se vocêÂª quiser, posso tambêÂ©m te dar os **comandos exatos para comeêÂ§ar uma sessêÂ£o remota** ou explicar as **limitaêÂ§êÂµes** desse recurso!

---

**ARCKHê** êÂ· 2026-02-25

claude remote-control

---

**ARCKHê** êÂ· 2026-02-25

https://venturebeat.com/orchestration/anthropic-just-released-a-mobile-version-of-claude-code-called-remote

---

**ARCKHê** êÂ· 2026-02-25

https://code.claude.com/docs/en/remote-control

---

**ARCKHê** êÂ· 2026-02-25

Remote Control CC
