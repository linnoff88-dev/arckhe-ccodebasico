# 15 Dicas do Criador do CC

> TêÂ³pico 5509 êÂ· 4 mensagens êÂºteis de 12 totais

---

**ARCKHê** êÂ· 2026-05-04

paralelizêÂ¡vel.

ê°Å¸Å¡â¬ **Dica 12: `--bare` para acelerar a inicializaêÂ§êÂ£o do SDK em atêÂ© 10x**
Ao rodar `claude -p` ê¢â¬â ou os SDKs de TypeScript/Python ê¢â¬â o Claude procura arquivos locais `CLAUDE.md`, configuraêÂ§êÂµes e MCPs por padrêÂ£o. Para uso nêÂ£o interativo, quase nunca êÂ© isso que vocêÂª quer. Desative com `--bare` e passe explicitamente o que precisar via `--system-prompt`, `--mcp-config` etc. Boris diz que isso foi uma falha de design e que uma versêÂ£o futura deve inverter o padrêÂ£o.

ê°Å¸âÂ **Dica 13: `--add-dir` para trabalhar com vêÂ¡rios repositêÂ³rios**
Ao trabalhar em mêÂºltiplos repositêÂ³rios, Boris inicia o Claude em um deles e usa `--add-dir` ou `/add-dir` para dar acesso aos outros. Isso informa o Claude sobre o repositêÂ³rio e concede as permissêÂµes corretas, sem precisar ficar alternando entre sessêÂµes separadas.

ê°Å¸Â¤â **Dica 14: `--agent` para prompts de sistema e ferramentas personalizados**
Agentes personalizados sêÂ£o uma primitiva poderosa que a maioria das pessoas ignora. Coloque um arquivo `.md` em `.claude/agents` e depois rode `claude --agent=<nome-do-seu-agent>`. VocêÂª ganha controle total sobre o prompt de sistema e o conjunto de ferramentas daquela sessêÂ£o.

ê°Å¸Å½â¢ê¯Â¸Â **Dica 15: `****/voice****` para entrada por voz**
Boris faz a maior parte da programaêÂ§êÂ£o falando com o Claude, nêÂ£o digitando. Rode `/voice` no CLI e segure a barra de espaêÂ§o, toque no botêÂ£o de voz no Desktop ou habilite a ditado nas configuraêÂ§êÂµes do iOS.

---

**ARCKHê** êÂ· 2026-05-04

**15 recursos ocultos e pouco utilizados do Claude Code**


Boris Cherny êÂ© o cara que **criou o Claude Code**.

Ele acabou de publicar uma thread com seus recursos ocultos e subutilizados favoritos.

Preparei um TL;DR bem direto para vocêÂª.

Aqui vai cada dica ê°Å¸ââ¡

ê°Å¸âÂ± **Dica 1: Existe um app mobile**
Abra o app Claude no iOS ou Android e toque na aba **Code** êÂ  esquerda. VocêÂª pode rodar sessêÂµes completas do Claude Code pelo celular. A maioria das pessoas nem sabe que isso existe.

ê°Å¸ââ **Dica 2: Teletransporte entre dispositivos**
Use `claude --teleport` ou `/teleport` para retomar uma sessêÂ£o na nuvem na sua mêÂ¡quina local. Use `/remote-control` para controlar uma sessêÂ£o local pelo celular ou navegador. Boris deixa a opêÂ§êÂ£o **ê¢â¬ÅEnable Remote Control for all sessionsê¢â¬Â** ativada por padrêÂ£o no `/config`.

ê¢ÂÂ° **Dica 3: `****/loop****` e `****/schedule****`**
Dois dos recursos mais poderosos do Claude Code. VocêÂª pode agendar o Claude para rodar automaticamente em intervalos definidos por atêÂ© uma semana. Boris usa isso para acompanhar PRs, resolver automaticamente comentêÂ¡rios de code review e abrir PRs com feedbacks do Slack a cada 30 minutos. O truque êÂ© transformar seus melhores fluxos de trabalho em **skills** e depois colocêÂ¡-los em loop.

ê¢Å¡â¢ê¯Â¸Â **Dica 4: Hooks**
Rode lêÂ³gica determinêÂ­stica em qualquer ponto do ciclo de vida do agente. Carregue contexto no inêÂ­cio da sessêÂ£o (`SessionStart`), registre cada comando bash que o Claude executa (`PreToolUse`), envie solicitaêÂ§êÂµes de permissêÂ£o para o WhatsApp para aprovaêÂ§êÂ£o remota (`PermissionRequest`) ou incentive o Claude a continuar quando ele parar (`Stop`). A maioria das pessoas nunca mexeu em hooks. êâ° ali que estêÂ¡ a verdadeira alavancagem.

ê°Å¸âÂ¥ê¯Â¸Â **Dica 5: Cowork Dispatch**
Boris usa o Dispatch todos os dias quando nêÂ£o estêÂ¡ no computador. êâ° um controle remoto seguro para o app Claude Desktop: ele acompanha Slack e e-mail, gerencia arquivos e faz coisas no laptop enquanto Boris estêÂ¡ longe. Usa todos os seus MCPs, seu navegador, tudo.

ê°Å¸ÅÂ **Dica 6: A extensêÂ£o do Chrome para frontend**
A dica mais importante para usar o Claude Code êÂ© dar ao Claude uma forma de verificar o prêÂ³prio resultado. Boris usa a extensêÂ£o do Chrome sempre que trabalha com cêÂ³digo web. Pense como se fosse qualquer outro engenheiro: se vocêÂª nêÂ£o der um navegador para ele, o resultado visual provavelmente nêÂ£o vai ficar bom. DêÂª um navegador ao Claude e ele vai iterar atêÂ© ficar bom. Na experiêÂªncia dele, funciona com mais confiabilidade do que MCPs parecidos.

ê°Å¸âÂ¥ê¯Â¸Â **Dica 7: Deixe o app Desktop rodar e testar seu servidor web**
O app Desktop jêÂ¡ vem com a capacidade de fazer o Claude subir automaticamente seu servidor web e testêÂ¡-lo em um navegador embutido. DêÂ¡ para replicar isso no CLI ou no VSCode usando a extensêÂ£o do Chrome, mas no app Desktop isso jêÂ¡ vem pronto.

ê°Å¸ÅÂ¿ **Dica 8: FaêÂ§a um fork da sua sessêÂ£o**
HêÂ¡ duas formas de criar um fork de uma sessêÂ£o existente: execute `/branch` dentro da sessêÂ£o ou, pelo CLI, rode `claude --resume <session-id> --fork-session`. êÅ¡til quando vocêÂª quer explorar uma direêÂ§êÂ£o diferente sem perder o ponto em que estava.

ê°Å¸âÂ¬ **Dica 9: `****/btw****` para perguntas paralelas**
FaêÂ§a uma pergunta rêÂ¡pida ao Claude no meio de uma tarefa sem quebrar o fluxo. Boris usa isso o tempo todo. êâ° uma interaêÂ§êÂ£o de turno êÂºnico, sem chamadas de ferramentas, mas o Claude tem todo o contexto do que estêÂ¡ fazendo, entêÂ£o a resposta continua bem fundamentada.

ê°Å¸ÅÂ¿ **Dica 10: Git worktrees**
O Claude Code tem suporte nativo profundo a worktrees. Rode `claude -w` para iniciar uma sessêÂ£o em um novo worktree, ou marque a opêÂ§êÂ£o de worktree no app Desktop. Boris mantêÂ©m dezenas de Claudes rodando em paralelo o tempo todo ê¢â¬â êÂ© assim que ele faz isso. UsuêÂ¡rios de sistemas de controle de versêÂ£o que nêÂ£o sejam Git podem usar o hook `WorktreeCreate` para adicionar lêÂ³gica personalizada.

ê°Å¸âÂ¦ **Dica 11: `****/batch****` para changesets enormes**
O `/batch` entrevista vocêÂª e depois distribui o trabalho para quantos agentes em worktrees forem necessêÂ¡rios ê¢â¬â dezenas, centenas ou atêÂ© milhares. Boris usa isso para grandes migraêÂ§êÂµes de cêÂ³digo e qualquer tipo de trabalho

---

**ARCKHê** êÂ· 2026-05-04

15 Dicas do Criador do CC

---

**ARCKHê** êÂ· 2026-05-04

https://chatgpt.com/c/69f90c55-c130-8328-a371-d1b379472346
