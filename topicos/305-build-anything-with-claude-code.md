# Build Anything with Claude Code

> TÃ³pico 305 Â· 13 mensagens Ãºteis de 30 totais

---

**ARCKHÉ** Â· 2025-08-23

https://www.youtube.com/watch?v=hq8J-nj_Sr0

---

**ARCKHÉ** Â· 2025-08-23

## Melhores Mensagens 

### 1. Sobre os 4 Pilares (mentalidade certa)

* â€œEsses quatro pilares sÃ£o a diferenÃ§a entre alguÃ©m que falha e produz lixo com Claude Code e alguÃ©m que constrÃ³i 5x, 10x, 20x mais rÃ¡pido.â€
* â€œSe vocÃª nÃ£o tem clareza no que quer construir, o Claude nÃ£o vai adivinhar por vocÃª.â€

### 2. Sobre Contexto e PreparaÃ§Ã£o

* â€œO mais importante que vocÃª pode ter Ã© um arquivo principal em markdown que centralize o projeto. Ã‰ a memÃ³ria do time e do agente.â€
* â€œNÃ£o comece jÃ¡ escrevendo cÃ³digo. Planeje primeiro â€” o tempo gasto no inÃ­cio acelera tudo depois.â€
* â€œEscreva no cloud.md o que nunca deve ser feito, como â€˜nunca rodar npm run buildâ€™. Isso evita erros caros.â€

### 3. Sobre Prompt Engineering

* â€œTermine seus prompts com â€˜think hard, answer in shortâ€™. Isso muda o nÃ­vel de raciocÃ­nio do agente.â€
* â€œQuanto mais especÃ­fico o seu comando, mais prÃ³ximo de um engenheiro sÃªnior serÃ¡ a resposta.â€
* â€œUse hooks para nÃ£o repetir prompts. Dois segundos economizados aqui, vinte segundos ali, em meses viram horas de vantagem.â€

### 4. Sobre Debug e Aprendizado

* â€œO segredo nÃ£o Ã© resolver tudo de uma vez, mas isolar o problema passo a passo como um sÃªnior faria.â€
* â€œNÃ£o peÃ§a para consertar tudo. PeÃ§a para adicionar logs nos pontos crÃ­ticos e ver o que quebra.â€
* â€œSe vocÃª nÃ£o entender a lÃ³gica do bug, vocÃª nunca vai avanÃ§ar â€” AI nÃ£o substitui lÃ³gica.â€

### 5. Sobre Pesquisa e AtualizaÃ§Ã£o

* â€œClaude tem corte de conhecimento. Sempre use web search para confirmar bibliotecas e SDKs recentes.â€
* â€œNunca confie sÃ³ na resposta do modelo. Documente a correÃ§Ã£o e grave no projeto para nÃ£o errar de novo.â€

### 6. Sobre Mentalidade de Dev 10x

* â€œO verdadeiro segredo nÃ£o Ã© sÃ³ o setup do Claude, Ã© vocÃª melhorar junto dele. A cada bug, vocÃª aprende.â€
* â€œAI vai tornar pessoas inteligentes ainda mais inteligentes, e pessoas preguiÃ§osas ainda mais burras.â€
* â€œNÃ£o terceirize seu pensamento para a IA. VocÃª Ã© o dono do produto, nÃ£o o Claude.â€
* â€œO que te torna 10x dev Ã© compor: sua skill + o setup + clareza + prompts certos. Isso se acumula todo dia.â€

### 7. Sobre Trabalho em Equipe / Produtividade

* â€œQuando alguÃ©m do time encontra um prompt poderoso, transforma em hook e compartilha. Ã‰ assim que pequenos times vencem grandes empresas.â€
* â€œUm time AI-first pode competir de igual pra igual com qualquer gigante, porque trabalha mais rÃ¡pido e aprende em conjunto.â€

---

Resumindo: as **melhores mensagens** giram em torno de trÃªs eixos â€”

1. **Clareza e documentaÃ§Ã£o como base**
2. **Prompts inteligentes e hooks como vantagem prÃ¡tica**
3. **Mentalidade de aprendizado e disciplina como diferencial humano**

---

**ARCKHÉ** Â· 2025-08-23

**todos os prompts exatos** (ou estruturas de prompt) que o David citou ou demonstrou durante o vÃ­deo. Aqui estÃ¡ a lista organizada por contexto/pilar:

---

## Prompts de Setup e DefiniÃ§Ã£o de Projeto

1. **â€œread project descriptionâ€**
   â€“ Usado em plan mode para o Claude ler o arquivo markdown do projeto.

2. **â€œhelp me think through what the ideal tech stack should beâ€**
   â€“ Feito logo apÃ³s criar o `project_description.md`.

3. **â€œlooks good. Document this tech stack decision in the core MD fileâ€**
   â€“ Prompt para registrar decisÃµes no markdown.

---

## Prompts de Planejamento (Plan Mode / Opus)

4. **â€œHelp me design the ideal codebase structure for this project. Again, it should be a quick and dirty prototype, aka a simple MVP. Take a deep breath and make sure to ultra think about this like a world-class engineer would.â€**

5. **â€œlooks good, however make it even simplerâ€**
   â€“ Refinando a estrutura proposta.

6. **â€œKeep it simpleâ€** (via hook `-d`).

---

## Prompts de DocumentaÃ§Ã£o / Context Engineering

7. **â€œAbove are the official Anthropic docs. Are we following these docs properly or are we using the Vercel AI SDK?â€**

8. **â€œYour task is to deeply investigate our code, figure out whether we are following the docs properly. Answer in short â€“ dash uâ€**
   â€“ VerificaÃ§Ã£o crÃ­tica com ultra think.

9. **â€œWrap the tech stack inside XML tagsâ€**
   â€“ Usado para estruturar contexto no arquivo markdown.

---

## Prompts de Debug / Erros

10. **â€œDo not do anything else. Just fix this.â€**
    â€“ Para corrigir settings.json.

11. **â€œExplain this errorâ€** (ou â€œexplain what is going onâ€) â†’ atalho com `-e`.

12. **â€œTake a deep breath and investigate why we are not making the API chat request. What is the next small step we should take to get closer to solving this?â€**

13. **â€œAdd three or four concise debug log statements with colorful emojis at the startâ€**

14. **â€œWhen I send a prompt, the AI does not respond. Investigate why this is happening and suggest debug points.â€**

15. **â€œInvestigate why the text isnâ€™t being displayed in the message bubbles properly and think hard about how a senior developer would fix it. The fewer lines of code the better.â€**

---

## Prompts de Pesquisa e ValidaÃ§Ã£o

16. **â€œBe detailed and thorough, tell me everything I need to know about getting AI chat completions with the Anthropic API.â€**

17. **â€œGive me the latest documentation for \[package/library] and how to integrate into a full-stack AI web app in JS/TS.â€**

18. **â€œAre we following the official documentation or not? Are there any serious issues or is it basically correct? We should not overthink this.â€**

19. **â€œWhat is the official API name of Claude for set in the Anthropic API when using it via Vercel AI SDK?â€**

20. **â€œTell me everything I need to know about V5 of the Vercel AI SDK. List the main differences.â€**

---

## Prompts de OrganizaÃ§Ã£o / Workflow

21. **â€œCreate a new ****/docs**** folder and start by creating one file named ****vercel-sdk.md****. Put important documentation here.â€**

22. **â€œCreate a new ****cloud.md**** file in the root folder.â€**
    â€“ System prompt global.

23. **â€œNever ever run npm run build unless the user asks you.â€**
    â€“ InstruÃ§Ã£o fixa no `cloud.md`.

24. **â€œYour task is to help me connect our project locally to a new GitHub repo. Tell me step by step how to do this.â€**

25. **â€œCreate a new sub-agent specialized in web research that always checks 10+ sources.â€**

---

## Prompts FilosÃ³ficos / EstratÃ©gicos

26. **â€œWhat is part of the scope? What is a V1 feature? What is a V2 feature?â€**
    â€“ Usado como reflexÃ£o dentro de deep research.

27. **â€œEssential CRM features â€” give me a detailed spec.â€**

---

Ou seja, ele nÃ£o sÃ³ mostrou prompts exatos, mas tambÃ©m padrÃµes recorrentes: **â€œThink hardâ€, â€œUltra thinkâ€, â€œAnswer in shortâ€, â€œTake a deep breathâ€, â€œDo not do anything elseâ€**.

---

---

**ARCKHÉ** Â· 2025-08-23

## Hacks de Setup e ConfiguraÃ§Ã£o

* **`claude update`** â†’ rodar toda manhÃ£ no terminal para garantir a Ãºltima versÃ£o.
* **`command + escape`** â†’ abrir Claude Code instantÃ¢neo.
* **`shift + tab`** â†’ alternar rapidamente entre modos (default, auto accept, plan).
* **`****/model****`** â†’ define modelo automÃ¡tico: Opus no plan mode, Sonnet no auto accept.
* **`****/status**** line`** â†’ personalizar status (modelo usado, branch, tempo, gastos).
* Criar **`cloud.md`** no root â†’ funciona como system prompt global do projeto.
* Criar **nested ****cloud.md** em pastas especÃ­ficas (ex.: API, components) para controlar comportamento por contexto.

---

## Hacks de Hooks (atalhos personalizados)

* **`-d`** â†’ adiciona â€œthink hard, answer short, keep it simpleâ€.
* **`-u`** â†’ ultra think, mÃ¡ximo de raciocÃ­nio.
* **`-e`** â†’ explicar traÃ§os de erro (error traces).
* **`----` + `-e`** â†’ explicar logs complexos de erro.
* **Prompt â€œNever run npm run build unless I say soâ€** no `cloud.md` â†’ evita bugs sÃ©rios.

---

## Hacks de Contexto e Prompting

* **`****/clear****`** â†’ reseta histÃ³rico (quando muda de assunto/projeto).
* **`****/compact****`** â†’ resume histÃ³rico mantendo contexto relevante (evita context rot).
* **Autocompact automÃ¡tico** â†’ Claude Code faz quando atinge limite de tokens.
* **Tagging de arquivos** (ex.: `read project_description.md`) â†’ IA sempre entende o escopo.
* **XML tags** para tech stack, features, docs â†’ melhora interpretaÃ§Ã£o da IA.
* **Documentar versÃµes** (ex.: V4 vs V5 SDK) no `project_description.md` â†’ evita repetir erros.

---

## Hacks de DepuraÃ§Ã£o

* **Debug logs com emojis** â†’ facilita encontrar pontos crÃ­ticos no console.
* **Usar `console.log` estratÃ©gicos** em 3â€“4 pontos chave â†’ isola bugs sem tentar corrigir de uma vez.
* **Playwright MCP** â†’ IA interage sozinha com o front-end (testa botÃµes, inputs, UI).
* **Usar mÃºltiplos Claude Codes em paralelo** â†’ um debugando front-end, outro arrumando UI, outro pesquisando docs.
* **Trocar de modelo (Gemini, GPT, Claude)** em bugs difÃ­ceis â†’ â€œnova perspectivaâ€ resolve mais rÃ¡pido.
* **Sempre testar com `****/compact****` antes de abrir nova instÃ¢ncia** (se ainda for mesmo tema).
* **Usar `npm list`** + perplexity para verificar versÃµes corretas de pacotes.

---

## Hacks de Produtividade

* **Transformar prompts repetidos em hooks ou comandos** (economia de tempo que acumula).
* **Criar comandos customizados** (ex.: `/file review`, `/create PR`, `/push to GitHub`).
* **Sub-agents especializados** (ex.: Web Research Validator) â†’ delegar pesquisas sem poluir agente principal.
* **Usar Perplexity integrado** para sempre ter documentaÃ§Ã£o mais recente (resolver problema do knowledge cutoff).
* **Anotar tudo em markdown** (`docs/`) â†’ cada pesquisa relevante vira arquivo taggeÃ¡vel.
* **Diferenciar features de V1 e V2** â†’ evita over-engineering em MVP.
* **Pergunta-chave**: â€œAre there any serious issues or is it basically correct?â€ â†’ filtra problemas reais dos triviais.

---

Resumindo: os hacks sÃ£o uma mistura de **atalhos tÃ©cnicos (hooks, comandos, compact)** + **gestÃ£o de contexto (arquivos markdown, XML tags)** + **estratÃ©gia de desenvolvimento (debug passo a passo, documentar tudo, nÃ£o vibe coding)**.

---

---

**ARCKHÉ** Â· 2025-08-23

**todos os prompts citados no vÃ­deo** e em qual **pilar** eles se encaixam, porque no conteÃºdo o David vai jogando vÃ¡rios comandos e atalhos prÃ¡ticos.

---

## Pilar 1 â€“ Setup (hooks, comandos, sub-agents)

**Prompts e comandos usados:**

* `claude update` â†’ atualizar para a Ãºltima versÃ£o.
* `command + escape` â†’ abrir Claude Code rÃ¡pido.
* `/model opus plan mode` â†’ usar Opus sÃ³ no modo de planejamento.
* `/status line` â†’ mostrar modelo, branch, gasto, etc.
* Hooks criados:

  * `-d` â†’ â€œthink hard, answer short, keep it simpleâ€
  * `-u` â†’ â€œultra think, use mÃ¡ximo de raciocÃ­nioâ€
  * `-e` â†’ â€œexplain error tracesâ€
* `close others` â†’ fechar sessÃµes antigas.
* Criar **cloud.md** â†’ arquivo central de sistema (regras do projeto).

---

## Pilar 2 â€“ Clareza da Ideia

**Prompts usados:**

* â€œread project\_description.mdâ€ â†’ sempre referenciar o arquivo central.
* â€œDocument this tech stack decision in core.mdâ€
* â€œHelp me design the ideal codebase structure. Quick MVP, ultra think, worldclass engineer.â€
* â€œLooks good, make it even simpler -dâ€
* â€œTake a deep breath and ultra think like a worldclass engineer would.â€
* â€œAre there any serious issues? Think hard, answer short.â€

---

## Pilar 3 â€“ Skill (desenvolvimento tÃ©cnico)

**Prompts usados:**

* â€œFix this settings.json error. Do not do anything else.â€
* â€œInvestigate the codebase and think step by step like a senior developer.â€
* â€œRun npm list (safe) and explain what this means.â€
* â€œAdd 3 debug log statements with emojis to see exactly where it breaks.â€
* â€œWhat is the next step to test this app? Simple and safe.â€
* â€œRevert the changes after npm run build.â€
* â€œStep by step, do not over-engineer.â€

---

## Pilar 4 â€“ Prompting e Context Engineering

**Prompts usados:**

* â€œThink hard, answer shortâ€ â†’ forÃ§a respostas concisas.
* â€œUltra thinkâ€ (hook `-u`) â†’ IA gasta mais esforÃ§o de raciocÃ­nio.
* â€œDash dâ€ (`-d`) â†’ append automÃ¡tico: think hard + answer short + simple.
* â€œExplain this errorâ€ (`-e`) â†’ prompt otimizado para logs.
* â€œCompact conversation but keep only UI changesâ€ â†’ resumo de contexto.
* â€œAbove are the docs, are we following them properly?â€
* â€œAre there any serious problems or is it basically correct? Think hard, answer short.â€
* â€œImplement fix like a 10x engineer, fewer lines of code the better.â€
* â€œRead V5.md and propose a minimal fix.â€
* â€œYour task is to deeply investigate docs and check if weâ€™re following properly.â€
* â€œCreate a new command /file review to check this path.â€
* â€œAdd essential CRM features into project\_description.md.â€

---

Ou seja:

* **Pilar 1** = comandos de setup, atalhos e hooks.
* **Pilar 2** = prompts de clareza e documentaÃ§Ã£o do projeto.
* **Pilar 3** = prompts para depuraÃ§Ã£o e desenvolvimento tÃ©cnico.
* **Pilar 4** = prompts de raciocÃ­nio profundo, compactaÃ§Ã£o e contexto.

---

**ARCKHÉ** Â· 2025-08-23

## Pilar 4 â€“ Prompting e Context Engineering

### 1. Ideia e Conceito

* **Prompting** Ã© a arte de guiar a IA com instruÃ§Ãµes claras, detalhadas e bem estruturadas.
* **Context Engineering** Ã© organizar os arquivos, descriÃ§Ãµes e instruÃ§Ãµes para que a IA tenha sempre o contexto correto.
* Juntos, eles definem se vocÃª terÃ¡ um **cÃ³digo lixo cheio de erros** ou um **projeto funcional e otimizado**.
* Aqui, a regra Ã©: **quanto melhor vocÃª alimenta a IA, melhor ela devolve.**

---

### 2. Passo a Passo de Prompting e Context Engineering

1. **Crie um arquivo central de contexto**

   * Exemplo: `project_description.md`
   * Ali vocÃª escreve a ideia do projeto, requisitos, features, stack escolhida.
   * Sempre que pedir algo Ã  IA, **referencie esse arquivo**.

2. **Descreva o projeto como um engenheiro faria**

   * Use linguagem clara:

     * â€œO projeto Ã© um CRM simplesâ€
     * â€œUsar Next.js, Tailwind, SQLiteâ€
     * â€œPrecisa ter chat + gestÃ£o de contatosâ€

3. **Use modos diferentes conforme a fase**

   * **Plan Mode** â†’ pensar antes de codar (melhor para arquitetura).
   * **Auto Accept Mode** â†’ executar rÃ¡pido sem confirmar cada passo.
   * **Default Mode** â†’ intermediÃ¡rio, bom para ajustes.

4. **Estruture prompts em etapas**

   * Evite pedir tudo de uma vez.
   * Exemplo:

     * Passo 1: â€œDesenhe a estrutura de pastasâ€
     * Passo 2: â€œImplemente apenas a tela inicialâ€
     * Passo 3: â€œConecte o banco de dadosâ€

5. **Compacte e limpe o contexto**

   * Use `/compact` para resumir a conversa quando fica longa.
   * Use `/clear` para recomeÃ§ar quando mudar radicalmente de tÃ³pico.

6. **Documente cada decisÃ£o tÃ©cnica**

   * Stack escolhida, versÃ£o de pacotes, soluÃ§Ãµes de bug â†’ registre no `project_description.md`.
   * Assim a IA e vocÃª tÃªm uma memÃ³ria consistente.

---

### 3. Hacks de Prompting e Context Engineering

* **Finalize prompts com gatilhos de raciocÃ­nio**

  * Exemplo: â€œthink hard, answer in shortâ€ â†’ forÃ§a respostas mais precisas.
  * â€œultra thinkâ€ â†’ IA usa mais tempo e esforÃ§o para raciocinar.

* **Use Hooks personalizados**

  * Crie atalhos como `-d` = â€œthink hard, answer short, keep it simpleâ€.
  * Isso economiza dezenas de segundos em cada prompt.

* **Use XML tags para organizar info**

  * Exemplo no `project_description.md`:

    ```    <tech_stack>
      Next.js, Tailwind, SQLite, Anthropic API
    </tech_stack>
    <features>
      Chat, gestÃ£o de contatos, leads e tarefas
    </features>
    ```
  * Isso ajuda a IA a interpretar melhor.

* **Divida V1 e V2 do projeto**

  * Sempre pergunte: â€œIsso Ã© essencial para o MVP (V1) ou pode ficar para a V2?â€
  * Evita sobrecarga de features inÃºteis.

* **Sempre valide com documentaÃ§Ã£o externa**

  * Combine Claude Code com **Perplexity** ou docs oficiais.
  * A IA pode estar desatualizada, entÃ£o sempre cheque pacotes e SDKs.

* **Crie sub-agents**

  * Sub-agente para pesquisa, outro para testes, outro para refatoraÃ§Ã£o.
  * Isso evita poluir o agente principal.

* **Reutilize prompts vencedores**

  * Toda vez que um prompt gera resultado excelente, salve em um `prompts.md`.
  * Crie uma â€œbiblioteca de promptsâ€ para acelerar prÃ³ximos projetos.

---

**ARCKHÉ** Â· 2025-08-23

## Pilar 3 â€“ Habilidade TÃ©cnica

### 1. Ideia e Conceito

* Claude Code **nÃ£o substitui seu entendimento tÃ©cnico**: ele acelera, mas nÃ£o inventa fundamentos para vocÃª.
* Quanto mais vocÃª entende de **lÃ³gica, APIs, frameworks e boas prÃ¡ticas**, mais a IA consegue trabalhar como um â€œmultiplicadorâ€ do seu conhecimento.
* Ã‰ o que diferencia quem produz â€œslopâ€ (cÃ³digo ruim) de quem constrÃ³i **projetos funcionais e escalÃ¡veis**.
* **A IA potencializa sua skill, nÃ£o cria ela do zero.**

---

### 2. Passo a Passo para Desenvolver Habilidade TÃ©cnica

1. **Dominar o bÃ¡sico da lÃ³gica de programaÃ§Ã£o**

   * VariÃ¡veis, loops, funÃ§Ãµes, condicionais.
   * Isso ajuda a entender o que a IA estÃ¡ gerando.

2. **Aprender um framework base**

   * Exemplo: Next.js para web, React Native para mobile, FastAPI ou Express para backend.
   * A IA pode guiar, mas vocÃª precisa saber â€œonde as peÃ§as se encaixamâ€.

3. **Entender bancos de dados**

   * DiferenÃ§a entre SQL (SQLite, Postgres) e NoSQL (MongoDB).
   * Como criar tabelas simples e relacionamentos.

4. **Estudar APIs**

   * Como enviar e receber dados (REST, GraphQL).
   * Como usar chaves de autenticaÃ§Ã£o (API keys).

5. **Aprender debugging bÃ¡sico**

   * Ler mensagens de erro no terminal e console.
   * Saber quando usar `console.log`, breakpoints e logs para entender o fluxo.

6. **Praticar microprojetos rÃ¡pidos**

   * Criar uma calculadora, um CRUD simples, um to-do list.
   * Isso prepara vocÃª para usar Claude Code em projetos maiores.

7. **Complementar com IA**

   * Use a IA como tutor: â€œexplique este erro passo a passoâ€.
   * Isso acelera o aprendizado tÃ©cnico e fixa os conceitos.

---

### 3. Hacks para Acelerar sua Skill TÃ©cnica

* **Aprenda â€œenquanto constrÃ³iâ€**

  * NÃ£o espere dominar tudo antes de comeÃ§ar.
  * Use Claude Code para gerar e pergunte: â€œExplique o que vocÃª fez aqui em linguagem simplesâ€.

* **Use sempre a tÃ©cnica de debug em etapas**

  * Se der erro, nunca peÃ§a â€œcorrija tudoâ€.
  * Pergunte: â€œO que estÃ¡ acontecendo nesta linha? Qual o prÃ³ximo pequeno passo para corrigir?â€.

* **PeÃ§a comparaÃ§Ãµes de soluÃ§Ãµes**

  * Exemplo: â€œQual a diferenÃ§a entre usar SQLite e Postgres neste projeto?â€.
  * Isso acelera sua visÃ£o crÃ­tica como dev.

* **Construa documentaÃ§Ã£o pessoal**

  * Crie um arquivo `knowledge.md` no projeto.
  * Ali vocÃª registra aprendizados, trechos de cÃ³digo Ãºteis, melhores prÃ¡ticas.
  * Esse arquivo tambÃ©m serve como contexto para Claude Code.

* **Use Vercel, Supabase e serviÃ§os gerenciados**

  * Eles eliminam parte da dificuldade inicial (deploy, DB, autenticaÃ§Ã£o).
  * Assim vocÃª foca em aprender lÃ³gica e fluxo antes da infraestrutura pesada.

* **Pratique versionamento no GitHub desde cedo**

  * Mesmo sem experiÃªncia, suba seus projetos no GitHub.
  * AlÃ©m de backup, forÃ§a vocÃª a organizar melhor o cÃ³digo.

---

**ARCKHÉ** Â· 2025-08-23

## Pilar 2 â€“ Clareza da Ideia

### 1. Ideia e Conceito

* O Claude Code sÃ³ funciona bem se **vocÃª souber exatamente o que quer construir**.
* Quanto mais vago o objetivo, mais o resultado serÃ¡ â€œslopâ€ (cÃ³digo bagunÃ§ado, incompleto).
* Clareza significa transformar sua visÃ£o em algo **documentado, objetivo e fÃ¡cil de referenciar**.
* A regra Ã©: **quanto mais claro no inÃ­cio, menos retrabalho no final**.

---

### 2. Passo a Passo para Clareza da Ideia

1. **Definir o objetivo do projeto**

   * Pergunte-se: o que estou construindo? (ex.: CRM simples, app de agendamento, dashboard).

2. **Registrar no arquivo `project_description.md`**

   * Escreva uma descriÃ§Ã£o curta e direta.
   * Adicione objetivos principais e â€œpor queâ€ o projeto existe.

3. **Listar funcionalidades essenciais**

   * Exemplo de CRM:

     * Criar e gerenciar contatos.
     * Gerenciar tarefas/leads.
     * Ter integraÃ§Ã£o com um chatbot.

4. **Separar MVP de V2**

   * MVP (mÃ­nimo produto viÃ¡vel): sÃ³ o essencial para rodar.
   * V2: recursos extras que podem esperar.
   * Isso evita escopo infinito.

5. **Definir stack inicial**

   * Linguagem, framework, banco de dados, IA usada.
   * Exemplo: Next.js + Tailwind + SQLite + Anthropic API.

6. **Adicionar ao arquivo central (****cloud.md**** ou project\_description.md)**

   * Colocar o escopo, features do MVP, stack e prazos.
   * Isso serve como **guia para a IA e para vocÃª mesmo**.

---

### 3. Hacks de Clareza da Ideia

* **Usar prompts curtos e objetivos no inÃ­cio**

  * Exemplo: â€œBuild a quick MVP. Think hard, answer in short.â€
  * Evita que a IA se perca em detalhes irrelevantes.

* **Documentar tudo em Markdown**

  * Use tags XML ou headers claros (`<stack>...</stack>`, `## MVP Features`).
  * Assim o Claude ou outro LLM â€œentendeâ€ melhor o contexto quando vocÃª referencia.

* **Perguntar sempre: V1 ou V2?**

  * Cada vez que pensar em adicionar algo, classifique: Ã© essencial para V1? Se nÃ£o, vira backlog.

* **Contexto rÃ¡pido com Cursor/Claude Code**

  * Sempre inicie com: â€œRead project\_description.md and tell me if weâ€™re aligned.â€
  * Isso forÃ§a a IA a respeitar seu documento central.

* **Deep research para validar ideia**

  * Use Perplexity ou web search antes de comeÃ§ar.
  * Pesquise: â€œEssential features of \[tipo do app]â€ e adicione no arquivo.
  * Assim vocÃª evita esquecer algo bÃ¡sico do setor.

---

**ARCKHÉ** Â· 2025-08-23

## Pilar 1 â€“ Setup do Claude Code

### 1. Ideia e Conceito

O setup Ã© o **alicerce**.
Ã‰ o que separa quem usa Claude Code de forma casual de quem consegue produzir em nÃ­vel 10x.
Ele consiste em **estruturar o ambiente** para:

* Ganhar velocidade.
* Evitar erros repetitivos.
* Garantir consistÃªncia nos projetos.
* Transformar prompts em **ferramentas reutilizÃ¡veis**.

Em resumo: **quanto mais otimizado seu setup, mais produtivo e confiÃ¡vel serÃ¡ seu fluxo**.

---

### 2. Passo a Passo do Setup

1. **Instalar Claude Code** no terminal.

   * Comando inicial para instalar globalmente.
   * Verificar atualizaÃ§Ã£o com `claude update` diariamente.

2. **Criar o Claude Folder** no root do projeto.

   * Estrutura com:

     * `hooks/` â†’ atalhos de prompts frequentes.
     * `commands/` â†’ fluxos repetitivos (ex.: /push GitHub, /create PR).
     * `sub-agents/` â†’ agentes especializados (ex.: pesquisador web, revisor de cÃ³digo).

3. **Configurar o arquivo ****cloud.md**.

   * Arquivo central com instruÃ§Ãµes que orientam o Claude Code sempre que abrir o projeto.
   * Inclui regras como: â€œNunca rode npm run build sem permissÃ£o do usuÃ¡rioâ€.

4. **Criar o arquivo project\_description.md**.

   * Descreve a ideia do projeto.
   * Inclui stack escolhida, funcionalidades principais, prazos e recursos.
   * Serve como â€œponto de verdadeâ€ para humanos e IA.

5. **Personalizar ambiente**.

   * Configurar status line (modelo ativo, branch git, tempo, etc.).
   * Definir permissÃµes no `settings.json` (o que pode rodar sem perguntar).
   * Organizar /docs para armazenar documentos, versÃµes de pacotes e notas tÃ©cnicas.

---

### 3. Hacks de Setup (truques que dÃ£o vantagem)

* **Atalhos de prompting com hooks**

  * `-d` â†’ adiciona automaticamente: *think hard, answer in short, keep it simple*.
  * `-e` â†’ explica erros e mostra plano de correÃ§Ã£o.
  * `-u` â†’ ultra think (mÃ¡ximo esforÃ§o de raciocÃ­nio).

* **Compactar contexto sempre que mudar de foco**

  * `/compact` â†’ resume conversa, mantÃ©m sÃ³ o necessÃ¡rio.
  * Evita â€œcontext rotâ€ (respostas confusas por excesso de histÃ³rico).

* **Automatizar setup entre projetos**

  * Manter um Claude Folder â€œprincipalâ€ otimizado.
  * Copiar para cada novo projeto (ganho de consistÃªncia e velocidade).

* **Personalizar status line**

  * Mostrar modelo usado, branch git e gasto de crÃ©ditos.
  * DÃ¡ clareza sobre o que estÃ¡ rodando a cada momento.

* **Integrar web search com Perplexity**

  * Quando faltar doc atualizada, combine Claude Code + Perplexity.
  * Cole os resultados no `/docs` e marque com XML tags para reuso.

---

**ARCKHÉ** Â· 2025-08-23

**passo a passo prÃ¡tico** que vocÃª pode seguir para aplicar o mÃ©todo  no seu uso do **Claude Code**.

---

## Passo a passo para construir qualquer coisa com Claude Code

### 1. Preparar o ambiente

1. Instale o Claude Code no terminal (`claude` ou comando de setup).
2. Configure seu **Claude folder** com:

   * Hooks (atalhos de prompts).
   * Comandos (tarefas repetitivas como /create PR, /push GitHub).
   * Sub-agentes (pesquisa web, revisÃ£o de cÃ³digo, debugging).
3. Crie um arquivo **cloud.md** no projeto (serve como â€œsistema baseâ€ com instruÃ§Ãµes e contexto).

---

### 2. Definir a ideia

1. Abra um **arquivo central Markdown** chamado `project_description.md`.
2. Escreva nele:

   * Objetivo do projeto (ex.: â€œCRM simples com IA integradaâ€).
   * Principais funcionalidades (V1: essenciais, V2: futuras).
   * Stack tecnolÃ³gica escolhida.
   * Recursos disponÃ­veis (tempo, equipe, APIs).

---

### 3. Escolher stack e arquitetura

1. Use o **plan mode** (`Shift + Tab`) para discutir com o Claude Code:

   * Qual stack usar.
   * Qual estrutura de pastas e mÃ³dulos.
2. Documente as decisÃµes no `project_description.md`.
3. Se necessÃ¡rio, pesquise em **Perplexity** e adicione os docs ao arquivo.

---

### 4. Configurar fluxo de prompts

1. Use **atalhos de prompting**:

   * `think hard answer in short` â†’ raciocÃ­nio profundo e resposta curta.
   * `-d` â†’ aplica prompt padrÃ£o de pensar + responder curto.
   * `-e` â†’ explicar erros (debugging).
   * `-u` â†’ ultra think (mÃ¡ximo esforÃ§o de raciocÃ­nio).
2. Crie hooks para evitar repetir comandos.

---

### 5. Desenvolvimento iterativo

1. Comece sempre pelo **planejamento** (plan mode).
2. SÃ³ depois mude para **execuÃ§Ã£o rÃ¡pida** (auto accept).
3. Teste partes pequenas, nÃ£o peÃ§a cÃ³digo gigante de uma vez.
4. Sempre documente cada decisÃ£o em Markdown (stack, versÃ£o de pacotes, erros corrigidos).

---

### 6. Debugging eficiente

1. Adicione **logs estratÃ©gicos** em pontos crÃ­ticos.
2. Use **Playwright MCP** para testes automÃ¡ticos de frontend.
3. Se o Claude Code travar, use:

   * `/clear` â†’ limpa contexto.
   * `/compact` â†’ resume histÃ³rico.
4. Quando errar, faÃ§a debugging **passo a passo**, nunca peÃ§a soluÃ§Ã£o Ãºnica.

---

### 7. DocumentaÃ§Ã£o contÃ­nua

1. Crie pasta `/docs` no projeto.
2. Salve nela:

   * Docs de bibliotecas usadas (copiados do Perplexity).
   * VersÃµes de pacotes instalados.
   * DiferenÃ§as entre versÃµes (ex.: V4 â†’ V5 SDK).
3. Atualize sempre que resolver erros ou migrar dependÃªncias.

---

### 8. IntegraÃ§Ã£o e versionamento

1. Configure **.gitignore** para nÃ£o subir chaves ou `.env`.
2. Suba o projeto no **GitHub** desde o inÃ­cio.
3. Use comandos rÃ¡pidos (/push GitHub, /create PR) para manter controle de versÃ£o.

---

### 9. EvoluÃ§Ã£o constante

1. Revise diariamente seu setup (`claude update`).
2. Sempre transforme tarefas repetitivas em **hooks, comandos ou sub-agentes**.
3. Compartilhe setup com sua equipe (cada um ganha produtividade).

---

**ARCKHÉ** Â· 2025-08-23

Aqui estÃ¡ o resumo estruturado  **Build Anything with Claude Code, Hereâ€™s How**:

---

## 1. Ideia central

O vÃ­deo mostra como usar o **Claude Code (CL Code)** para construir praticamente qualquer coisa: aplicativos mÃ³veis, agentes de IA, sites ou atÃ© animaÃ§Ãµes 3D. O criador, **David Andre**, compartilha sua experiÃªncia de mais de 300 horas de uso, destacando que o segredo estÃ¡ em quatro pilares.

---

## 2. Os quatro pilares do sucesso com Claude Code

1. **Setup personalizado**

   * ConfiguraÃ§Ã£o de hooks, comandos, prompts, sub-agentes.
   * Torna o Claude Code mais rÃ¡pido, confiÃ¡vel e eficiente.

2. **Clareza de ideia**

   * Definir claramente o que se deseja construir.
   * Exemplo: um CRM simples com IA integrada.

3. **Habilidade tÃ©cnica**

   * Conhecimento em ciÃªncia da computaÃ§Ã£o e boas prÃ¡ticas de desenvolvimento.
   * NÃ£o dÃ¡ para pular o desenvolvimento de skill â€” isso compÃµe a velocidade e qualidade.

4. **Context engineering e prompting**

   * Saber guiar a IA com prompts claros, curtos e objetivos.
   * Usar truques como â€œthink hard, answer in shortâ€ para melhorar raciocÃ­nio.

---

## 3. Fluxo de trabalho recomendado

* Criar um **arquivo central em Markdown** (project\_description.md) com descriÃ§Ã£o do projeto, stack e objetivos.
* Definir stack tecnolÃ³gica adequada ao propÃ³sito (exemplo do vÃ­deo: Next.js, Tailwind, SQLite, Anthropic API via Vercel SDK).
* Usar **plan mode** para estruturar decisÃµes (arquitetura, organizaÃ§Ã£o de cÃ³digo) antes de comeÃ§ar a codar.
* Alternar entre **plan mode** (precisÃ£o e raciocÃ­nio profundo) e **auto accept mode** (execuÃ§Ã£o rÃ¡pida).

---

## 4. Ferramentas e tÃ©cnicas mostradas

* **Hooks personalizados**: atalhos para prompts recorrentes (ex.: â€œ-dâ€ = pensar profundamente e responder curto).
* **Comandos**: automatizam aÃ§Ãµes repetitivas (/create PR, /file review, /push GitHub).
* **Sub-agentes**: delegam tarefas especializadas (ex.: pesquisa de documentaÃ§Ã£o atualizada).
* **CompactaÃ§Ã£o de contexto (****/compact****)**: resume conversas longas e evita â€œcontext rotâ€.
* **IntegraÃ§Ã£o com Perplexity**: essencial para buscar documentaÃ§Ã£o atualizada (jÃ¡ que LLMs tÃªm corte de conhecimento).
* **Playwright MCP**: usado para testes automatizados e debugging de frontend.

---

## 5. Principais aprendizados prÃ¡ticos

* **NÃ£o agir como â€œvibe coderâ€** (sair pedindo cÃ³digo direto). Primeiro planeje arquitetura, stack e features.
* **Documente tudo em Markdown**: decisÃµes, versÃµes de pacotes, estrutura do cÃ³digo. Isso cria memÃ³ria Ãºtil para IA e humanos.
* **Comece simples (MVP)**: diferencie features de **V1 (essenciais)** e **V2 (avanÃ§adas)**.
* **Debug passo a passo**: em vez de pedir soluÃ§Ã£o Ãºnica, adicionar logs estratÃ©gicos e isolar problemas.
* **EvoluÃ§Ã£o contÃ­nua**: setup de Claude Code, hooks e comandos deve ser melhorado semanalmente.

---

## 6. ConclusÃ£o do vÃ­deo

Claude Code permite construir sistemas complexos rapidamente, mas o diferencial estÃ¡ no **setup bem feito + clareza do projeto + habilidades tÃ©cnicas + prompting eficaz**.
Combinado a ferramentas externas como **Perplexity** e boas prÃ¡ticas de documentaÃ§Ã£o, qualquer pessoa pode evoluir como desenvolvedor e atÃ© competir com times maiores.

---

**ARCKHÉ** Â· 2025-08-23

**Build Anything with Claude Code**

---

**ARCKHÉ** Â· 2025-08-23

https://chatgpt.com/c/68a935fd-56d8-8320-8ff1-e21b9103f0a8
