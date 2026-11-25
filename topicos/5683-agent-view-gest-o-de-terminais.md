# AGENT VIEW - GestêÂ£o de Terminais

> TêÂ³pico 5683 êÂ· 3 mensagens êÂºteis de 13 totais

---

**ARCKHê** êÂ· 2026-05-12

No **Agent View**, vocêÂª tem dois grupos de comandos: os **comandos de shell** para gerenciar sessêÂµes e os **atalhos dentro da tela**.

## Comandos no shell

```claude agents```

Abre o Agent View.  

```claude --bg "sua tarefa aqui"```

Cria uma sessêÂ£o em background direto do terminal.  

```claude attach <id>```

Entra/anexa em uma sessêÂ£o especêÂ­fica.

```claude logs <id>```

Mostra a saêÂ­da recente da sessêÂ£o.

```claude stop <id>```

Para uma sessêÂ£o. TambêÂ©m aceita `claude kill`.

```claude respawn <id>```

Reinicia uma sessêÂ£o parada mantendo a conversa.

```claude respawn --all```

Reinicia todas as sessêÂµes paradas.

```claude rm <id>```

Remove a sessêÂ£o da lista. ([Claude][1])

## Comandos dentro de uma sessêÂ£o Claude Code

```/bg```

ou

```/background```

Manda a sessêÂ£o atual para o background e faz ela aparecer no Agent View.

TambêÂ©m pode mandar uma êÂºltima instruêÂ§êÂ£o antes de backgroundar:

```/bg run the tests and fix any failures```

([Claude][1])

## Atalhos dentro do Agent View

| Atalho                    | AêÂ§êÂ£o                                                                              |
| ------------------------- | --------------------------------------------------------------------------------- |
| `ê¢â â` / `ê¢â â`                 | navegar entre sessêÂµes                                                             |
| `Enter`                   | anexar na sessêÂ£o selecionada ou disparar uma nova tarefa se houver texto no input |
| `Space`                   | abrir/fechar preview da sessêÂ£o                                                    |
| `Shift + Enter`           | disparar uma nova sessêÂ£o e jêÂ¡ anexar nela                                         |
| `ê¢â â`                       | anexar na sessêÂ£o selecionada                                                      |
| `Alt + 1` atêÂ© `Alt + 9`   | anexar direto na NêÂª sessêÂ£o do grupo                                               |
| `Tab`                     | navegar por subagents ou aplicar sugestêÂ£o                                         |
| `Ctrl + S`                | alternar agrupamento por status ou diretêÂ³rio                                      |
| `Ctrl + T`                | fixar/desfixar sessêÂ£o                                                             |
| `Ctrl + R`                | renomear sessêÂ£o                                                                   |
| `Ctrl + G`                | abrir o prompt no editor `$EDITOR`                                                |
| `Ctrl + X`                | parar sessêÂ£o; apertar de novo em atêÂ© 2s deleta                                    |
| `Shift + ê¢â â` / `Shift + ê¢â â` | reordenar sessêÂ£o                                                                  |
| `Esc`                     | fechar preview, limpar input ou sair                                              |
| `Ctrl + C`                | limpar input; apertar duas vezes sai                                              |
| `?`                       | mostrar todos os atalhos                                                          |

([Claude][1])

## Filtros no input do Agent View

VocêÂª tambêÂ©m pode digitar filtros no campo de input:

```a:<nome>```

Mostra sessêÂµes rodando com aquele agent.

```s:<estado>```

Filtra por estado, por exemplo:

```s:blocked```

Mostra sessêÂµes que precisam de input.

```#<nêÂºmero>```

ou uma URL de PR para encontrar a sessêÂ£o trabalhando naquele pull request.

---

**ARCKHê** êÂ· 2026-05-12

Para ativar o **Agent View** no Claude Code, faêÂ§a assim:

1. **Atualize o Claude Code** e confira se estêÂ¡ na versêÂ£o exigida:

```claude --version```

O Agent View exige **Claude Code v2.1.139 ou superior**. 

2. **Abra o Agent View pelo terminal:**

```claude agents```

Isso abre a tela central onde aparecem as sessêÂµes em background. Se estiver vazio, êÂ© normal: ele sêÂ³ mostra sessêÂµes depois que vocêÂª cria ou envia alguma para background. 

3. **Crie uma nova sessêÂ£o direto no Agent View:**

Dentro da tela do `claude agents`, digite uma tarefa no campo de input e pressione `Enter`.

Exemplo:

```investigue os testes quebrando e proponha correêÂ§êÂµes```

4. **Ou envie uma sessêÂ£o atual para o Agent View:**

Dentro de uma sessêÂ£o normal do Claude Code, rode:

```/bg```

ou:

```/bg rode os testes e corrija as falhas```

TambêÂ©m dêÂ¡ para iniciar direto do shell:

```claude --bg "investigue o teste instêÂ¡vel"```

Depois disso, a sessêÂ£o aparece no `claude agents`. 

Atalhos principais dentro do Agent View:

```ê¢â â / ê¢â â       navegar entre sessêÂµes
Space       ver preview ou responder
Enter / ê¢â â   entrar na sessêÂ£o
ê¢â Â           voltar para a lista
Esc         sair do Agent View
?           ver todos os atalhos```

ObservaêÂ§êÂ£o importante: se o Agent View nêÂ£o abrir, pode ser por versêÂ£o antiga ou porque ele foi desativado na configuraêÂ§êÂ£o com `disableAgentView` ou pela variêÂ¡vel `CLAUDE_CODE_DISABLE_AGENT_VIEW`.  

[1]: https://code.claude.com/docs/en/agent-view "Manage multiple agents with agent view - Claude Code Docs"

---

**ARCKHê** êÂ· 2026-05-12

https://chatgpt.com/c/6a0288db-bdd0-832a-b94e-9b61fb262296
