# Remote Control

> TÃ³pico 3382 Â· 6 mensagens Ãºteis de 18 totais

---

**ARCKHÉ** Â· 2026-02-25

Para **desativar o Remote Control depois de conectado**, vocÃª tem algumas opÃ§Ãµes simples:

---

# âœ… 1ï¸âƒ£ Encerrar a sessÃ£o no terminal (forma principal)

No terminal onde o Claude Code estÃ¡ rodando:

### ðŸ‘‰ OpÃ§Ã£o A: Fechar a sessÃ£o

Pressione:

```Ctrl + C```

Isso encerra a sessÃ£o completamente â€” o remote morre junto.

---

### ðŸ‘‰ OpÃ§Ã£o B: Usar comando dentro da sessÃ£o

Se estiver dentro da interface do Claude Code, vocÃª pode tentar:

```/exit```

ou simplesmente fechar o processo.

---

# âœ… 2ï¸âƒ£ Fechar o terminal

Se vocÃª:

* Fechar o terminal
* Encerrar o processo do Claude
* Desligar o computador
* Perder conexÃ£o por ~10 minutos

ðŸ‘‰ A sessÃ£o remota serÃ¡ automaticamente desconectada.

---

# âœ… 3ï¸âƒ£ Encerrar pelo navegador/app

Na interface web ou no celular:

* Saia da sessÃ£o
* Ou feche a aba

âš ï¸ Isso sÃ³ desconecta o cliente remoto.
Se o terminal continuar rodando, a sessÃ£o ainda existe.

---

# ðŸ” Importante (seguranÃ§a)

Se vocÃª compartilhou o link ou QR code por engano:

ðŸ‘‰ **Encerre o processo no terminal imediatamente (Ctrl + C)**
Isso invalida a sessÃ£o.

---

# ðŸŽ¯ Resumo rÃ¡pido

Quer matar o Remote Control de vez?

âž¡ï¸ **Ctrl + C no terminal onde ele foi iniciado.**

Pronto.

---

**ARCKHÉ** Â· 2026-02-25

### ðŸ“Œ O que Ã© o *Remote Control*

*Remote Control* Ã© um recurso que permite **continuar uma sessÃ£o do Claude Code rodando localmente no seu computador a partir de outro dispositivo** (telefone, tablet ou navegador) â€” mantendo tudo sincronizado. Ele funciona pela **interface web do Claude ou app mÃ³vel**, mas a execuÃ§Ã£o do cÃ³digo continua acontecendo **na sua mÃ¡quina**. 

### ðŸ§  Principais ideias

**Como funciona**

* VocÃª inicia uma sessÃ£o com `claude remote-control` ou usando o comando interno `/remote-control` dentro de uma sessÃ£o existente no Claude Code CLI.
* O terminal mostra um **URL de sessÃ£o e um QR code** que permite conectar de outro dispositivo.
* Ao conectar, a sessÃ£o aparece na interface do **claude.ai/code** ou no **app do Claude (iOS/Android)** e vocÃª pode enviar mensagens, ver saÃ­das e interagir. 
**O que isso permite**

* Continuar tarefas iniciadas no computador no seu **celular ou outro dispositivo**. 
* A sessÃ£o fica **sincronizada** entre terminal e dispositivo remoto. ([Claude][1])
* Os processos continuam rodando **na sua mÃ¡quina**, usando seu ambiente local (filesystem, ferramentas, etc.). 

### âš™ï¸ Requisitos e condiÃ§Ãµes

* DisponÃ­vel como **prÃ©via de pesquisa** para planos **Pro e Max** (nÃ£o estÃ¡ disponÃ­vel em todos os planos). 
* Sua mÃ¡quina deve continuar conectada Ã  internet e o terminal com o Claude Code em execuÃ§Ã£o.

### ðŸ” SeguranÃ§a & ConexÃ£o

* A conexÃ£o remota Ã© feita **sem abrir portas no seu computador**; o terminal faz **requisiÃ§Ãµes HTTPS de saÃ­da** e a Anthropic gerencia o tÃºnel seguro entre o cliente remoto e sua sessÃ£o local. 

### ðŸ“Š DiferenÃ§a para Claude Code na web

* **Remote Control** mantÃ©m tudo rodando localmente no seu computador, com acesso remoto para interaÃ§Ã£o.
* **Claude Code on the web** roda na infraestrutura da Anthropic no cloud, nÃ£o na sua mÃ¡quina. 

Se vocÃª quiser, posso tambÃ©m te dar os **comandos exatos para comeÃ§ar uma sessÃ£o remota** ou explicar as **limitaÃ§Ãµes** desse recurso!

---

**ARCKHÉ** Â· 2026-02-25

claude remote-control

---

**ARCKHÉ** Â· 2026-02-25

https://venturebeat.com/orchestration/anthropic-just-released-a-mobile-version-of-claude-code-called-remote

---

**ARCKHÉ** Â· 2026-02-25

https://code.claude.com/docs/en/remote-control

---

**ARCKHÉ** Â· 2026-02-25

Remote Control CC
