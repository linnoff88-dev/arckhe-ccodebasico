# AGENT VIEW - GestÃ£o de Terminais

> TÃ³pico 5683 Â· 3 mensagens Ãºteis de 13 totais

---

**ARCKHÉ** Â· 2026-05-12

No **Agent View**, vocÃª tem dois grupos de comandos: os **comandos de shell** para gerenciar sessÃµes e os **atalhos dentro da tela**.

## Comandos no shell

```claude agents```

Abre o Agent View.  

```claude --bg "sua tarefa aqui"```

Cria uma sessÃ£o em background direto do terminal.  

```claude attach <id>```

Entra/anexa em uma sessÃ£o especÃ­fica.

```claude logs <id>```

Mostra a saÃ­da recente da sessÃ£o.

```claude stop <id>```

Para uma sessÃ£o. TambÃ©m aceita `claude kill`.

```claude respawn <id>```

Reinicia uma sessÃ£o parada mantendo a conversa.

```claude respawn --all```

Reinicia todas as sessÃµes paradas.

```claude rm <id>```

Remove a sessÃ£o da lista. ([Claude][1])

## Comandos dentro de uma sessÃ£o Claude Code

```/bg```

ou

```/background```

Manda a sessÃ£o atual para o background e faz ela aparecer no Agent View.

TambÃ©m pode mandar uma Ãºltima instruÃ§Ã£o antes de backgroundar:

```/bg run the tests and fix any failures```

([Claude][1])

## Atalhos dentro do Agent View

| Atalho                    | AÃ§Ã£o                                                                              |
| ------------------------- | --------------------------------------------------------------------------------- |
| `â†‘` / `â†“`                 | navegar entre sessÃµes                                                             |
| `Enter`                   | anexar na sessÃ£o selecionada ou disparar uma nova tarefa se houver texto no input |
| `Space`                   | abrir/fechar preview da sessÃ£o                                                    |
| `Shift + Enter`           | disparar uma nova sessÃ£o e jÃ¡ anexar nela                                         |
| `â†’`                       | anexar na sessÃ£o selecionada                                                      |
| `Alt + 1` atÃ© `Alt + 9`   | anexar direto na NÂª sessÃ£o do grupo                                               |
| `Tab`                     | navegar por subagents ou aplicar sugestÃ£o                                         |
| `Ctrl + S`                | alternar agrupamento por status ou diretÃ³rio                                      |
| `Ctrl + T`                | fixar/desfixar sessÃ£o                                                             |
| `Ctrl + R`                | renomear sessÃ£o                                                                   |
| `Ctrl + G`                | abrir o prompt no editor `$EDITOR`                                                |
| `Ctrl + X`                | parar sessÃ£o; apertar de novo em atÃ© 2s deleta                                    |
| `Shift + â†‘` / `Shift + â†“` | reordenar sessÃ£o                                                                  |
| `Esc`                     | fechar preview, limpar input ou sair                                              |
| `Ctrl + C`                | limpar input; apertar duas vezes sai                                              |
| `?`                       | mostrar todos os atalhos                                                          |

([Claude][1])

## Filtros no input do Agent View

VocÃª tambÃ©m pode digitar filtros no campo de input:

```a:<nome>```

Mostra sessÃµes rodando com aquele agent.

```s:<estado>```

Filtra por estado, por exemplo:

```s:blocked```

Mostra sessÃµes que precisam de input.

```#<nÃºmero>```

ou uma URL de PR para encontrar a sessÃ£o trabalhando naquele pull request.

---

**ARCKHÉ** Â· 2026-05-12

Para ativar o **Agent View** no Claude Code, faÃ§a assim:

1. **Atualize o Claude Code** e confira se estÃ¡ na versÃ£o exigida:

```claude --version```

O Agent View exige **Claude Code v2.1.139 ou superior**. 

2. **Abra o Agent View pelo terminal:**

```claude agents```

Isso abre a tela central onde aparecem as sessÃµes em background. Se estiver vazio, Ã© normal: ele sÃ³ mostra sessÃµes depois que vocÃª cria ou envia alguma para background. 

3. **Crie uma nova sessÃ£o direto no Agent View:**

Dentro da tela do `claude agents`, digite uma tarefa no campo de input e pressione `Enter`.

Exemplo:

```investigue os testes quebrando e proponha correÃ§Ãµes```

4. **Ou envie uma sessÃ£o atual para o Agent View:**

Dentro de uma sessÃ£o normal do Claude Code, rode:

```/bg```

ou:

```/bg rode os testes e corrija as falhas```

TambÃ©m dÃ¡ para iniciar direto do shell:

```claude --bg "investigue o teste instÃ¡vel"```

Depois disso, a sessÃ£o aparece no `claude agents`. 

Atalhos principais dentro do Agent View:

```â†‘ / â†“       navegar entre sessÃµes
Space       ver preview ou responder
Enter / â†’   entrar na sessÃ£o
â†           voltar para a lista
Esc         sair do Agent View
?           ver todos os atalhos```

ObservaÃ§Ã£o importante: se o Agent View nÃ£o abrir, pode ser por versÃ£o antiga ou porque ele foi desativado na configuraÃ§Ã£o com `disableAgentView` ou pela variÃ¡vel `CLAUDE_CODE_DISABLE_AGENT_VIEW`.  

[1]: https://code.claude.com/docs/en/agent-view "Manage multiple agents with agent view - Claude Code Docs"

---

**ARCKHÉ** Â· 2026-05-12

https://chatgpt.com/c/6a0288db-bdd0-832a-b94e-9b61fb262296
