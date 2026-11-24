# 15 Dicas do Criador do CC

> TÃ³pico 5509 Â· 4 mensagens Ãºteis de 12 totais

---

**ARCKHÉ** Â· 2026-05-04

paralelizÃ¡vel.

ðŸš€ **Dica 12: `--bare` para acelerar a inicializaÃ§Ã£o do SDK em atÃ© 10x**
Ao rodar `claude -p` â€” ou os SDKs de TypeScript/Python â€” o Claude procura arquivos locais `CLAUDE.md`, configuraÃ§Ãµes e MCPs por padrÃ£o. Para uso nÃ£o interativo, quase nunca Ã© isso que vocÃª quer. Desative com `--bare` e passe explicitamente o que precisar via `--system-prompt`, `--mcp-config` etc. Boris diz que isso foi uma falha de design e que uma versÃ£o futura deve inverter o padrÃ£o.

ðŸ“ **Dica 13: `--add-dir` para trabalhar com vÃ¡rios repositÃ³rios**
Ao trabalhar em mÃºltiplos repositÃ³rios, Boris inicia o Claude em um deles e usa `--add-dir` ou `/add-dir` para dar acesso aos outros. Isso informa o Claude sobre o repositÃ³rio e concede as permissÃµes corretas, sem precisar ficar alternando entre sessÃµes separadas.

ðŸ¤– **Dica 14: `--agent` para prompts de sistema e ferramentas personalizados**
Agentes personalizados sÃ£o uma primitiva poderosa que a maioria das pessoas ignora. Coloque um arquivo `.md` em `.claude/agents` e depois rode `claude --agent=<nome-do-seu-agent>`. VocÃª ganha controle total sobre o prompt de sistema e o conjunto de ferramentas daquela sessÃ£o.

ðŸŽ™ï¸ **Dica 15: `****/voice****` para entrada por voz**
Boris faz a maior parte da programaÃ§Ã£o falando com o Claude, nÃ£o digitando. Rode `/voice` no CLI e segure a barra de espaÃ§o, toque no botÃ£o de voz no Desktop ou habilite a ditado nas configuraÃ§Ãµes do iOS.

---

**ARCKHÉ** Â· 2026-05-04

**15 recursos ocultos e pouco utilizados do Claude Code**


Boris Cherny Ã© o cara que **criou o Claude Code**.

Ele acabou de publicar uma thread com seus recursos ocultos e subutilizados favoritos.

Preparei um TL;DR bem direto para vocÃª.

Aqui vai cada dica ðŸ‘‡

ðŸ“± **Dica 1: Existe um app mobile**
Abra o app Claude no iOS ou Android e toque na aba **Code** Ã  esquerda. VocÃª pode rodar sessÃµes completas do Claude Code pelo celular. A maioria das pessoas nem sabe que isso existe.

ðŸ”„ **Dica 2: Teletransporte entre dispositivos**
Use `claude --teleport` ou `/teleport` para retomar uma sessÃ£o na nuvem na sua mÃ¡quina local. Use `/remote-control` para controlar uma sessÃ£o local pelo celular ou navegador. Boris deixa a opÃ§Ã£o **â€œEnable Remote Control for all sessionsâ€** ativada por padrÃ£o no `/config`.

â° **Dica 3: `****/loop****` e `****/schedule****`**
Dois dos recursos mais poderosos do Claude Code. VocÃª pode agendar o Claude para rodar automaticamente em intervalos definidos por atÃ© uma semana. Boris usa isso para acompanhar PRs, resolver automaticamente comentÃ¡rios de code review e abrir PRs com feedbacks do Slack a cada 30 minutos. O truque Ã© transformar seus melhores fluxos de trabalho em **skills** e depois colocÃ¡-los em loop.

âš™ï¸ **Dica 4: Hooks**
Rode lÃ³gica determinÃ­stica em qualquer ponto do ciclo de vida do agente. Carregue contexto no inÃ­cio da sessÃ£o (`SessionStart`), registre cada comando bash que o Claude executa (`PreToolUse`), envie solicitaÃ§Ãµes de permissÃ£o para o WhatsApp para aprovaÃ§Ã£o remota (`PermissionRequest`) ou incentive o Claude a continuar quando ele parar (`Stop`). A maioria das pessoas nunca mexeu em hooks. Ã‰ ali que estÃ¡ a verdadeira alavancagem.

ðŸ–¥ï¸ **Dica 5: Cowork Dispatch**
Boris usa o Dispatch todos os dias quando nÃ£o estÃ¡ no computador. Ã‰ um controle remoto seguro para o app Claude Desktop: ele acompanha Slack e e-mail, gerencia arquivos e faz coisas no laptop enquanto Boris estÃ¡ longe. Usa todos os seus MCPs, seu navegador, tudo.

ðŸŒ **Dica 6: A extensÃ£o do Chrome para frontend**
A dica mais importante para usar o Claude Code Ã© dar ao Claude uma forma de verificar o prÃ³prio resultado. Boris usa a extensÃ£o do Chrome sempre que trabalha com cÃ³digo web. Pense como se fosse qualquer outro engenheiro: se vocÃª nÃ£o der um navegador para ele, o resultado visual provavelmente nÃ£o vai ficar bom. DÃª um navegador ao Claude e ele vai iterar atÃ© ficar bom. Na experiÃªncia dele, funciona com mais confiabilidade do que MCPs parecidos.

ðŸ–¥ï¸ **Dica 7: Deixe o app Desktop rodar e testar seu servidor web**
O app Desktop jÃ¡ vem com a capacidade de fazer o Claude subir automaticamente seu servidor web e testÃ¡-lo em um navegador embutido. DÃ¡ para replicar isso no CLI ou no VSCode usando a extensÃ£o do Chrome, mas no app Desktop isso jÃ¡ vem pronto.

ðŸŒ¿ **Dica 8: FaÃ§a um fork da sua sessÃ£o**
HÃ¡ duas formas de criar um fork de uma sessÃ£o existente: execute `/branch` dentro da sessÃ£o ou, pelo CLI, rode `claude --resume <session-id> --fork-session`. Ãštil quando vocÃª quer explorar uma direÃ§Ã£o diferente sem perder o ponto em que estava.

ðŸ’¬ **Dica 9: `****/btw****` para perguntas paralelas**
FaÃ§a uma pergunta rÃ¡pida ao Claude no meio de uma tarefa sem quebrar o fluxo. Boris usa isso o tempo todo. Ã‰ uma interaÃ§Ã£o de turno Ãºnico, sem chamadas de ferramentas, mas o Claude tem todo o contexto do que estÃ¡ fazendo, entÃ£o a resposta continua bem fundamentada.

ðŸŒ¿ **Dica 10: Git worktrees**
O Claude Code tem suporte nativo profundo a worktrees. Rode `claude -w` para iniciar uma sessÃ£o em um novo worktree, ou marque a opÃ§Ã£o de worktree no app Desktop. Boris mantÃ©m dezenas de Claudes rodando em paralelo o tempo todo â€” Ã© assim que ele faz isso. UsuÃ¡rios de sistemas de controle de versÃ£o que nÃ£o sejam Git podem usar o hook `WorktreeCreate` para adicionar lÃ³gica personalizada.

ðŸ“¦ **Dica 11: `****/batch****` para changesets enormes**
O `/batch` entrevista vocÃª e depois distribui o trabalho para quantos agentes em worktrees forem necessÃ¡rios â€” dezenas, centenas ou atÃ© milhares. Boris usa isso para grandes migraÃ§Ãµes de cÃ³digo e qualquer tipo de trabalho

---

**ARCKHÉ** Â· 2026-05-04

15 Dicas do Criador do CC

---

**ARCKHÉ** Â· 2026-05-04

https://chatgpt.com/c/69f90c55-c130-8328-a371-d1b379472346
