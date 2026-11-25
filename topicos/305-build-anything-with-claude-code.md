# Build Anything with Claude Code

> TêÂ³pico 305 êÂ· 13 mensagens êÂºteis de 30 totais

---

**ARCKHê** êÂ· 2025-08-23

https://www.youtube.com/watch?v=hq8J-nj_Sr0

---

**ARCKHê** êÂ· 2025-08-23

## Melhores Mensagens 

### 1. Sobre os 4 Pilares (mentalidade certa)

* ê¢â¬ÅEsses quatro pilares sêÂ£o a diferenêÂ§a entre alguêÂ©m que falha e produz lixo com Claude Code e alguêÂ©m que constrêÂ³i 5x, 10x, 20x mais rêÂ¡pido.ê¢â¬Â
* ê¢â¬ÅSe vocêÂª nêÂ£o tem clareza no que quer construir, o Claude nêÂ£o vai adivinhar por vocêÂª.ê¢â¬Â

### 2. Sobre Contexto e PreparaêÂ§êÂ£o

* ê¢â¬ÅO mais importante que vocêÂª pode ter êÂ© um arquivo principal em markdown que centralize o projeto. êâ° a memêÂ³ria do time e do agente.ê¢â¬Â
* ê¢â¬ÅNêÂ£o comece jêÂ¡ escrevendo cêÂ³digo. Planeje primeiro ê¢â¬â o tempo gasto no inêÂ­cio acelera tudo depois.ê¢â¬Â
* ê¢â¬ÅEscreva no cloud.md o que nunca deve ser feito, como ê¢â¬Ënunca rodar npm run buildê¢â¬â¢. Isso evita erros caros.ê¢â¬Â

### 3. Sobre Prompt Engineering

* ê¢â¬ÅTermine seus prompts com ê¢â¬Ëthink hard, answer in shortê¢â¬â¢. Isso muda o nêÂ­vel de raciocêÂ­nio do agente.ê¢â¬Â
* ê¢â¬ÅQuanto mais especêÂ­fico o seu comando, mais prêÂ³ximo de um engenheiro sêÂªnior serêÂ¡ a resposta.ê¢â¬Â
* ê¢â¬ÅUse hooks para nêÂ£o repetir prompts. Dois segundos economizados aqui, vinte segundos ali, em meses viram horas de vantagem.ê¢â¬Â

### 4. Sobre Debug e Aprendizado

* ê¢â¬ÅO segredo nêÂ£o êÂ© resolver tudo de uma vez, mas isolar o problema passo a passo como um sêÂªnior faria.ê¢â¬Â
* ê¢â¬ÅNêÂ£o peêÂ§a para consertar tudo. PeêÂ§a para adicionar logs nos pontos crêÂ­ticos e ver o que quebra.ê¢â¬Â
* ê¢â¬ÅSe vocêÂª nêÂ£o entender a lêÂ³gica do bug, vocêÂª nunca vai avanêÂ§ar ê¢â¬â AI nêÂ£o substitui lêÂ³gica.ê¢â¬Â

### 5. Sobre Pesquisa e AtualizaêÂ§êÂ£o

* ê¢â¬ÅClaude tem corte de conhecimento. Sempre use web search para confirmar bibliotecas e SDKs recentes.ê¢â¬Â
* ê¢â¬ÅNunca confie sêÂ³ na resposta do modelo. Documente a correêÂ§êÂ£o e grave no projeto para nêÂ£o errar de novo.ê¢â¬Â

### 6. Sobre Mentalidade de Dev 10x

* ê¢â¬ÅO verdadeiro segredo nêÂ£o êÂ© sêÂ³ o setup do Claude, êÂ© vocêÂª melhorar junto dele. A cada bug, vocêÂª aprende.ê¢â¬Â
* ê¢â¬ÅAI vai tornar pessoas inteligentes ainda mais inteligentes, e pessoas preguiêÂ§osas ainda mais burras.ê¢â¬Â
* ê¢â¬ÅNêÂ£o terceirize seu pensamento para a IA. VocêÂª êÂ© o dono do produto, nêÂ£o o Claude.ê¢â¬Â
* ê¢â¬ÅO que te torna 10x dev êÂ© compor: sua skill + o setup + clareza + prompts certos. Isso se acumula todo dia.ê¢â¬Â

### 7. Sobre Trabalho em Equipe / Produtividade

* ê¢â¬ÅQuando alguêÂ©m do time encontra um prompt poderoso, transforma em hook e compartilha. êâ° assim que pequenos times vencem grandes empresas.ê¢â¬Â
* ê¢â¬ÅUm time AI-first pode competir de igual pra igual com qualquer gigante, porque trabalha mais rêÂ¡pido e aprende em conjunto.ê¢â¬Â

---

Resumindo: as **melhores mensagens** giram em torno de trêÂªs eixos ê¢â¬â

1. **Clareza e documentaêÂ§êÂ£o como base**
2. **Prompts inteligentes e hooks como vantagem prêÂ¡tica**
3. **Mentalidade de aprendizado e disciplina como diferencial humano**

---

**ARCKHê** êÂ· 2025-08-23

**todos os prompts exatos** (ou estruturas de prompt) que o David citou ou demonstrou durante o vêÂ­deo. Aqui estêÂ¡ a lista organizada por contexto/pilar:

---

## Prompts de Setup e DefiniêÂ§êÂ£o de Projeto

1. **ê¢â¬Åread project descriptionê¢â¬Â**
   ê¢â¬â Usado em plan mode para o Claude ler o arquivo markdown do projeto.

2. **ê¢â¬Åhelp me think through what the ideal tech stack should beê¢â¬Â**
   ê¢â¬â Feito logo apêÂ³s criar o `project_description.md`.

3. **ê¢â¬Ålooks good. Document this tech stack decision in the core MD fileê¢â¬Â**
   ê¢â¬â Prompt para registrar decisêÂµes no markdown.

---

## Prompts de Planejamento (Plan Mode / Opus)

4. **ê¢â¬ÅHelp me design the ideal codebase structure for this project. Again, it should be a quick and dirty prototype, aka a simple MVP. Take a deep breath and make sure to ultra think about this like a world-class engineer would.ê¢â¬Â**

5. **ê¢â¬Ålooks good, however make it even simplerê¢â¬Â**
   ê¢â¬â Refinando a estrutura proposta.

6. **ê¢â¬ÅKeep it simpleê¢â¬Â** (via hook `-d`).

---

## Prompts de DocumentaêÂ§êÂ£o / Context Engineering

7. **ê¢â¬ÅAbove are the official Anthropic docs. Are we following these docs properly or are we using the Vercel AI SDK?ê¢â¬Â**

8. **ê¢â¬ÅYour task is to deeply investigate our code, figure out whether we are following the docs properly. Answer in short ê¢â¬â dash uê¢â¬Â**
   ê¢â¬â VerificaêÂ§êÂ£o crêÂ­tica com ultra think.

9. **ê¢â¬ÅWrap the tech stack inside XML tagsê¢â¬Â**
   ê¢â¬â Usado para estruturar contexto no arquivo markdown.

---

## Prompts de Debug / Erros

10. **ê¢â¬ÅDo not do anything else. Just fix this.ê¢â¬Â**
    ê¢â¬â Para corrigir settings.json.

11. **ê¢â¬ÅExplain this errorê¢â¬Â** (ou ê¢â¬Åexplain what is going onê¢â¬Â) ê¢â â atalho com `-e`.

12. **ê¢â¬ÅTake a deep breath and investigate why we are not making the API chat request. What is the next small step we should take to get closer to solving this?ê¢â¬Â**

13. **ê¢â¬ÅAdd three or four concise debug log statements with colorful emojis at the startê¢â¬Â**

14. **ê¢â¬ÅWhen I send a prompt, the AI does not respond. Investigate why this is happening and suggest debug points.ê¢â¬Â**

15. **ê¢â¬ÅInvestigate why the text isnê¢â¬â¢t being displayed in the message bubbles properly and think hard about how a senior developer would fix it. The fewer lines of code the better.ê¢â¬Â**

---

## Prompts de Pesquisa e ValidaêÂ§êÂ£o

16. **ê¢â¬ÅBe detailed and thorough, tell me everything I need to know about getting AI chat completions with the Anthropic API.ê¢â¬Â**

17. **ê¢â¬ÅGive me the latest documentation for \[package/library] and how to integrate into a full-stack AI web app in JS/TS.ê¢â¬Â**

18. **ê¢â¬ÅAre we following the official documentation or not? Are there any serious issues or is it basically correct? We should not overthink this.ê¢â¬Â**

19. **ê¢â¬ÅWhat is the official API name of Claude for set in the Anthropic API when using it via Vercel AI SDK?ê¢â¬Â**

20. **ê¢â¬ÅTell me everything I need to know about V5 of the Vercel AI SDK. List the main differences.ê¢â¬Â**

---

## Prompts de OrganizaêÂ§êÂ£o / Workflow

21. **ê¢â¬ÅCreate a new ****/docs**** folder and start by creating one file named ****vercel-sdk.md****. Put important documentation here.ê¢â¬Â**

22. **ê¢â¬ÅCreate a new ****cloud.md**** file in the root folder.ê¢â¬Â**
    ê¢â¬â System prompt global.

23. **ê¢â¬ÅNever ever run npm run build unless the user asks you.ê¢â¬Â**
    ê¢â¬â InstruêÂ§êÂ£o fixa no `cloud.md`.

24. **ê¢â¬ÅYour task is to help me connect our project locally to a new GitHub repo. Tell me step by step how to do this.ê¢â¬Â**

25. **ê¢â¬ÅCreate a new sub-agent specialized in web research that always checks 10+ sources.ê¢â¬Â**

---

## Prompts FilosêÂ³ficos / EstratêÂ©gicos

26. **ê¢â¬ÅWhat is part of the scope? What is a V1 feature? What is a V2 feature?ê¢â¬Â**
    ê¢â¬â Usado como reflexêÂ£o dentro de deep research.

27. **ê¢â¬ÅEssential CRM features ê¢â¬â give me a detailed spec.ê¢â¬Â**

---

Ou seja, ele nêÂ£o sêÂ³ mostrou prompts exatos, mas tambêÂ©m padrêÂµes recorrentes: **ê¢â¬ÅThink hardê¢â¬Â, ê¢â¬ÅUltra thinkê¢â¬Â, ê¢â¬ÅAnswer in shortê¢â¬Â, ê¢â¬ÅTake a deep breathê¢â¬Â, ê¢â¬ÅDo not do anything elseê¢â¬Â**.

---

---

**ARCKHê** êÂ· 2025-08-23

## Hacks de Setup e ConfiguraêÂ§êÂ£o

* **`claude update`** ê¢â â rodar toda manhêÂ£ no terminal para garantir a êÂºltima versêÂ£o.
* **`command + escape`** ê¢â â abrir Claude Code instantêÂ¢neo.
* **`shift + tab`** ê¢â â alternar rapidamente entre modos (default, auto accept, plan).
* **`****/model****`** ê¢â â define modelo automêÂ¡tico: Opus no plan mode, Sonnet no auto accept.
* **`****/status**** line`** ê¢â â personalizar status (modelo usado, branch, tempo, gastos).
* Criar **`cloud.md`** no root ê¢â â funciona como system prompt global do projeto.
* Criar **nested ****cloud.md** em pastas especêÂ­ficas (ex.: API, components) para controlar comportamento por contexto.

---

## Hacks de Hooks (atalhos personalizados)

* **`-d`** ê¢â â adiciona ê¢â¬Åthink hard, answer short, keep it simpleê¢â¬Â.
* **`-u`** ê¢â â ultra think, mêÂ¡ximo de raciocêÂ­nio.
* **`-e`** ê¢â â explicar traêÂ§os de erro (error traces).
* **`----` + `-e`** ê¢â â explicar logs complexos de erro.
* **Prompt ê¢â¬ÅNever run npm run build unless I say soê¢â¬Â** no `cloud.md` ê¢â â evita bugs sêÂ©rios.

---

## Hacks de Contexto e Prompting

* **`****/clear****`** ê¢â â reseta histêÂ³rico (quando muda de assunto/projeto).
* **`****/compact****`** ê¢â â resume histêÂ³rico mantendo contexto relevante (evita context rot).
* **Autocompact automêÂ¡tico** ê¢â â Claude Code faz quando atinge limite de tokens.
* **Tagging de arquivos** (ex.: `read project_description.md`) ê¢â â IA sempre entende o escopo.
* **XML tags** para tech stack, features, docs ê¢â â melhora interpretaêÂ§êÂ£o da IA.
* **Documentar versêÂµes** (ex.: V4 vs V5 SDK) no `project_description.md` ê¢â â evita repetir erros.

---

## Hacks de DepuraêÂ§êÂ£o

* **Debug logs com emojis** ê¢â â facilita encontrar pontos crêÂ­ticos no console.
* **Usar `console.log` estratêÂ©gicos** em 3ê¢â¬â4 pontos chave ê¢â â isola bugs sem tentar corrigir de uma vez.
* **Playwright MCP** ê¢â â IA interage sozinha com o front-end (testa botêÂµes, inputs, UI).
* **Usar mêÂºltiplos Claude Codes em paralelo** ê¢â â um debugando front-end, outro arrumando UI, outro pesquisando docs.
* **Trocar de modelo (Gemini, GPT, Claude)** em bugs difêÂ­ceis ê¢â â ê¢â¬Ånova perspectivaê¢â¬Â resolve mais rêÂ¡pido.
* **Sempre testar com `****/compact****` antes de abrir nova instêÂ¢ncia** (se ainda for mesmo tema).
* **Usar `npm list`** + perplexity para verificar versêÂµes corretas de pacotes.

---

## Hacks de Produtividade

* **Transformar prompts repetidos em hooks ou comandos** (economia de tempo que acumula).
* **Criar comandos customizados** (ex.: `/file review`, `/create PR`, `/push to GitHub`).
* **Sub-agents especializados** (ex.: Web Research Validator) ê¢â â delegar pesquisas sem poluir agente principal.
* **Usar Perplexity integrado** para sempre ter documentaêÂ§êÂ£o mais recente (resolver problema do knowledge cutoff).
* **Anotar tudo em markdown** (`docs/`) ê¢â â cada pesquisa relevante vira arquivo taggeêÂ¡vel.
* **Diferenciar features de V1 e V2** ê¢â â evita over-engineering em MVP.
* **Pergunta-chave**: ê¢â¬ÅAre there any serious issues or is it basically correct?ê¢â¬Â ê¢â â filtra problemas reais dos triviais.

---

Resumindo: os hacks sêÂ£o uma mistura de **atalhos têÂ©cnicos (hooks, comandos, compact)** + **gestêÂ£o de contexto (arquivos markdown, XML tags)** + **estratêÂ©gia de desenvolvimento (debug passo a passo, documentar tudo, nêÂ£o vibe coding)**.

---

---

**ARCKHê** êÂ· 2025-08-23

**todos os prompts citados no vêÂ­deo** e em qual **pilar** eles se encaixam, porque no conteêÂºdo o David vai jogando vêÂ¡rios comandos e atalhos prêÂ¡ticos.

---

## Pilar 1 ê¢â¬â Setup (hooks, comandos, sub-agents)

**Prompts e comandos usados:**

* `claude update` ê¢â â atualizar para a êÂºltima versêÂ£o.
* `command + escape` ê¢â â abrir Claude Code rêÂ¡pido.
* `/model opus plan mode` ê¢â â usar Opus sêÂ³ no modo de planejamento.
* `/status line` ê¢â â mostrar modelo, branch, gasto, etc.
* Hooks criados:

  * `-d` ê¢â â ê¢â¬Åthink hard, answer short, keep it simpleê¢â¬Â
  * `-u` ê¢â â ê¢â¬Åultra think, use mêÂ¡ximo de raciocêÂ­nioê¢â¬Â
  * `-e` ê¢â â ê¢â¬Åexplain error tracesê¢â¬Â
* `close others` ê¢â â fechar sessêÂµes antigas.
* Criar **cloud.md** ê¢â â arquivo central de sistema (regras do projeto).

---

## Pilar 2 ê¢â¬â Clareza da Ideia

**Prompts usados:**

* ê¢â¬Åread project\_description.mdê¢â¬Â ê¢â â sempre referenciar o arquivo central.
* ê¢â¬ÅDocument this tech stack decision in core.mdê¢â¬Â
* ê¢â¬ÅHelp me design the ideal codebase structure. Quick MVP, ultra think, worldclass engineer.ê¢â¬Â
* ê¢â¬ÅLooks good, make it even simpler -dê¢â¬Â
* ê¢â¬ÅTake a deep breath and ultra think like a worldclass engineer would.ê¢â¬Â
* ê¢â¬ÅAre there any serious issues? Think hard, answer short.ê¢â¬Â

---

## Pilar 3 ê¢â¬â Skill (desenvolvimento têÂ©cnico)

**Prompts usados:**

* ê¢â¬ÅFix this settings.json error. Do not do anything else.ê¢â¬Â
* ê¢â¬ÅInvestigate the codebase and think step by step like a senior developer.ê¢â¬Â
* ê¢â¬ÅRun npm list (safe) and explain what this means.ê¢â¬Â
* ê¢â¬ÅAdd 3 debug log statements with emojis to see exactly where it breaks.ê¢â¬Â
* ê¢â¬ÅWhat is the next step to test this app? Simple and safe.ê¢â¬Â
* ê¢â¬ÅRevert the changes after npm run build.ê¢â¬Â
* ê¢â¬ÅStep by step, do not over-engineer.ê¢â¬Â

---

## Pilar 4 ê¢â¬â Prompting e Context Engineering

**Prompts usados:**

* ê¢â¬ÅThink hard, answer shortê¢â¬Â ê¢â â forêÂ§a respostas concisas.
* ê¢â¬ÅUltra thinkê¢â¬Â (hook `-u`) ê¢â â IA gasta mais esforêÂ§o de raciocêÂ­nio.
* ê¢â¬ÅDash dê¢â¬Â (`-d`) ê¢â â append automêÂ¡tico: think hard + answer short + simple.
* ê¢â¬ÅExplain this errorê¢â¬Â (`-e`) ê¢â â prompt otimizado para logs.
* ê¢â¬ÅCompact conversation but keep only UI changesê¢â¬Â ê¢â â resumo de contexto.
* ê¢â¬ÅAbove are the docs, are we following them properly?ê¢â¬Â
* ê¢â¬ÅAre there any serious problems or is it basically correct? Think hard, answer short.ê¢â¬Â
* ê¢â¬ÅImplement fix like a 10x engineer, fewer lines of code the better.ê¢â¬Â
* ê¢â¬ÅRead V5.md and propose a minimal fix.ê¢â¬Â
* ê¢â¬ÅYour task is to deeply investigate docs and check if weê¢â¬â¢re following properly.ê¢â¬Â
* ê¢â¬ÅCreate a new command /file review to check this path.ê¢â¬Â
* ê¢â¬ÅAdd essential CRM features into project\_description.md.ê¢â¬Â

---

Ou seja:

* **Pilar 1** = comandos de setup, atalhos e hooks.
* **Pilar 2** = prompts de clareza e documentaêÂ§êÂ£o do projeto.
* **Pilar 3** = prompts para depuraêÂ§êÂ£o e desenvolvimento têÂ©cnico.
* **Pilar 4** = prompts de raciocêÂ­nio profundo, compactaêÂ§êÂ£o e contexto.

---

**ARCKHê** êÂ· 2025-08-23

## Pilar 4 ê¢â¬â Prompting e Context Engineering

### 1. Ideia e Conceito

* **Prompting** êÂ© a arte de guiar a IA com instruêÂ§êÂµes claras, detalhadas e bem estruturadas.
* **Context Engineering** êÂ© organizar os arquivos, descriêÂ§êÂµes e instruêÂ§êÂµes para que a IA tenha sempre o contexto correto.
* Juntos, eles definem se vocêÂª terêÂ¡ um **cêÂ³digo lixo cheio de erros** ou um **projeto funcional e otimizado**.
* Aqui, a regra êÂ©: **quanto melhor vocêÂª alimenta a IA, melhor ela devolve.**

---

### 2. Passo a Passo de Prompting e Context Engineering

1. **Crie um arquivo central de contexto**

   * Exemplo: `project_description.md`
   * Ali vocêÂª escreve a ideia do projeto, requisitos, features, stack escolhida.
   * Sempre que pedir algo êÂ  IA, **referencie esse arquivo**.

2. **Descreva o projeto como um engenheiro faria**

   * Use linguagem clara:

     * ê¢â¬ÅO projeto êÂ© um CRM simplesê¢â¬Â
     * ê¢â¬ÅUsar Next.js, Tailwind, SQLiteê¢â¬Â
     * ê¢â¬ÅPrecisa ter chat + gestêÂ£o de contatosê¢â¬Â

3. **Use modos diferentes conforme a fase**

   * **Plan Mode** ê¢â â pensar antes de codar (melhor para arquitetura).
   * **Auto Accept Mode** ê¢â â executar rêÂ¡pido sem confirmar cada passo.
   * **Default Mode** ê¢â â intermediêÂ¡rio, bom para ajustes.

4. **Estruture prompts em etapas**

   * Evite pedir tudo de uma vez.
   * Exemplo:

     * Passo 1: ê¢â¬ÅDesenhe a estrutura de pastasê¢â¬Â
     * Passo 2: ê¢â¬ÅImplemente apenas a tela inicialê¢â¬Â
     * Passo 3: ê¢â¬ÅConecte o banco de dadosê¢â¬Â

5. **Compacte e limpe o contexto**

   * Use `/compact` para resumir a conversa quando fica longa.
   * Use `/clear` para recomeêÂ§ar quando mudar radicalmente de têÂ³pico.

6. **Documente cada decisêÂ£o têÂ©cnica**

   * Stack escolhida, versêÂ£o de pacotes, soluêÂ§êÂµes de bug ê¢â â registre no `project_description.md`.
   * Assim a IA e vocêÂª têÂªm uma memêÂ³ria consistente.

---

### 3. Hacks de Prompting e Context Engineering

* **Finalize prompts com gatilhos de raciocêÂ­nio**

  * Exemplo: ê¢â¬Åthink hard, answer in shortê¢â¬Â ê¢â â forêÂ§a respostas mais precisas.
  * ê¢â¬Åultra thinkê¢â¬Â ê¢â â IA usa mais tempo e esforêÂ§o para raciocinar.

* **Use Hooks personalizados**

  * Crie atalhos como `-d` = ê¢â¬Åthink hard, answer short, keep it simpleê¢â¬Â.
  * Isso economiza dezenas de segundos em cada prompt.

* **Use XML tags para organizar info**

  * Exemplo no `project_description.md`:

    ```    <tech_stack>
      Next.js, Tailwind, SQLite, Anthropic API
    </tech_stack>
    <features>
      Chat, gestêÂ£o de contatos, leads e tarefas
    </features>
    ```
  * Isso ajuda a IA a interpretar melhor.

* **Divida V1 e V2 do projeto**

  * Sempre pergunte: ê¢â¬ÅIsso êÂ© essencial para o MVP (V1) ou pode ficar para a V2?ê¢â¬Â
  * Evita sobrecarga de features inêÂºteis.

* **Sempre valide com documentaêÂ§êÂ£o externa**

  * Combine Claude Code com **Perplexity** ou docs oficiais.
  * A IA pode estar desatualizada, entêÂ£o sempre cheque pacotes e SDKs.

* **Crie sub-agents**

  * Sub-agente para pesquisa, outro para testes, outro para refatoraêÂ§êÂ£o.
  * Isso evita poluir o agente principal.

* **Reutilize prompts vencedores**

  * Toda vez que um prompt gera resultado excelente, salve em um `prompts.md`.
  * Crie uma ê¢â¬Åbiblioteca de promptsê¢â¬Â para acelerar prêÂ³ximos projetos.

---

**ARCKHê** êÂ· 2025-08-23

## Pilar 3 ê¢â¬â Habilidade TêÂ©cnica

### 1. Ideia e Conceito

* Claude Code **nêÂ£o substitui seu entendimento têÂ©cnico**: ele acelera, mas nêÂ£o inventa fundamentos para vocêÂª.
* Quanto mais vocêÂª entende de **lêÂ³gica, APIs, frameworks e boas prêÂ¡ticas**, mais a IA consegue trabalhar como um ê¢â¬Åmultiplicadorê¢â¬Â do seu conhecimento.
* êâ° o que diferencia quem produz ê¢â¬Åslopê¢â¬Â (cêÂ³digo ruim) de quem constrêÂ³i **projetos funcionais e escalêÂ¡veis**.
* **A IA potencializa sua skill, nêÂ£o cria ela do zero.**

---

### 2. Passo a Passo para Desenvolver Habilidade TêÂ©cnica

1. **Dominar o bêÂ¡sico da lêÂ³gica de programaêÂ§êÂ£o**

   * VariêÂ¡veis, loops, funêÂ§êÂµes, condicionais.
   * Isso ajuda a entender o que a IA estêÂ¡ gerando.

2. **Aprender um framework base**

   * Exemplo: Next.js para web, React Native para mobile, FastAPI ou Express para backend.
   * A IA pode guiar, mas vocêÂª precisa saber ê¢â¬Åonde as peêÂ§as se encaixamê¢â¬Â.

3. **Entender bancos de dados**

   * DiferenêÂ§a entre SQL (SQLite, Postgres) e NoSQL (MongoDB).
   * Como criar tabelas simples e relacionamentos.

4. **Estudar APIs**

   * Como enviar e receber dados (REST, GraphQL).
   * Como usar chaves de autenticaêÂ§êÂ£o (API keys).

5. **Aprender debugging bêÂ¡sico**

   * Ler mensagens de erro no terminal e console.
   * Saber quando usar `console.log`, breakpoints e logs para entender o fluxo.

6. **Praticar microprojetos rêÂ¡pidos**

   * Criar uma calculadora, um CRUD simples, um to-do list.
   * Isso prepara vocêÂª para usar Claude Code em projetos maiores.

7. **Complementar com IA**

   * Use a IA como tutor: ê¢â¬Åexplique este erro passo a passoê¢â¬Â.
   * Isso acelera o aprendizado têÂ©cnico e fixa os conceitos.

---

### 3. Hacks para Acelerar sua Skill TêÂ©cnica

* **Aprenda ê¢â¬Åenquanto constrêÂ³iê¢â¬Â**

  * NêÂ£o espere dominar tudo antes de comeêÂ§ar.
  * Use Claude Code para gerar e pergunte: ê¢â¬ÅExplique o que vocêÂª fez aqui em linguagem simplesê¢â¬Â.

* **Use sempre a têÂ©cnica de debug em etapas**

  * Se der erro, nunca peêÂ§a ê¢â¬Åcorrija tudoê¢â¬Â.
  * Pergunte: ê¢â¬ÅO que estêÂ¡ acontecendo nesta linha? Qual o prêÂ³ximo pequeno passo para corrigir?ê¢â¬Â.

* **PeêÂ§a comparaêÂ§êÂµes de soluêÂ§êÂµes**

  * Exemplo: ê¢â¬ÅQual a diferenêÂ§a entre usar SQLite e Postgres neste projeto?ê¢â¬Â.
  * Isso acelera sua visêÂ£o crêÂ­tica como dev.

* **Construa documentaêÂ§êÂ£o pessoal**

  * Crie um arquivo `knowledge.md` no projeto.
  * Ali vocêÂª registra aprendizados, trechos de cêÂ³digo êÂºteis, melhores prêÂ¡ticas.
  * Esse arquivo tambêÂ©m serve como contexto para Claude Code.

* **Use Vercel, Supabase e serviêÂ§os gerenciados**

  * Eles eliminam parte da dificuldade inicial (deploy, DB, autenticaêÂ§êÂ£o).
  * Assim vocêÂª foca em aprender lêÂ³gica e fluxo antes da infraestrutura pesada.

* **Pratique versionamento no GitHub desde cedo**

  * Mesmo sem experiêÂªncia, suba seus projetos no GitHub.
  * AlêÂ©m de backup, forêÂ§a vocêÂª a organizar melhor o cêÂ³digo.

---

**ARCKHê** êÂ· 2025-08-23

## Pilar 2 ê¢â¬â Clareza da Ideia

### 1. Ideia e Conceito

* O Claude Code sêÂ³ funciona bem se **vocêÂª souber exatamente o que quer construir**.
* Quanto mais vago o objetivo, mais o resultado serêÂ¡ ê¢â¬Åslopê¢â¬Â (cêÂ³digo bagunêÂ§ado, incompleto).
* Clareza significa transformar sua visêÂ£o em algo **documentado, objetivo e fêÂ¡cil de referenciar**.
* A regra êÂ©: **quanto mais claro no inêÂ­cio, menos retrabalho no final**.

---

### 2. Passo a Passo para Clareza da Ideia

1. **Definir o objetivo do projeto**

   * Pergunte-se: o que estou construindo? (ex.: CRM simples, app de agendamento, dashboard).

2. **Registrar no arquivo `project_description.md`**

   * Escreva uma descriêÂ§êÂ£o curta e direta.
   * Adicione objetivos principais e ê¢â¬Åpor queê¢â¬Â o projeto existe.

3. **Listar funcionalidades essenciais**

   * Exemplo de CRM:

     * Criar e gerenciar contatos.
     * Gerenciar tarefas/leads.
     * Ter integraêÂ§êÂ£o com um chatbot.

4. **Separar MVP de V2**

   * MVP (mêÂ­nimo produto viêÂ¡vel): sêÂ³ o essencial para rodar.
   * V2: recursos extras que podem esperar.
   * Isso evita escopo infinito.

5. **Definir stack inicial**

   * Linguagem, framework, banco de dados, IA usada.
   * Exemplo: Next.js + Tailwind + SQLite + Anthropic API.

6. **Adicionar ao arquivo central (****cloud.md**** ou project\_description.md)**

   * Colocar o escopo, features do MVP, stack e prazos.
   * Isso serve como **guia para a IA e para vocêÂª mesmo**.

---

### 3. Hacks de Clareza da Ideia

* **Usar prompts curtos e objetivos no inêÂ­cio**

  * Exemplo: ê¢â¬ÅBuild a quick MVP. Think hard, answer in short.ê¢â¬Â
  * Evita que a IA se perca em detalhes irrelevantes.

* **Documentar tudo em Markdown**

  * Use tags XML ou headers claros (`<stack>...</stack>`, `## MVP Features`).
  * Assim o Claude ou outro LLM ê¢â¬Åentendeê¢â¬Â melhor o contexto quando vocêÂª referencia.

* **Perguntar sempre: V1 ou V2?**

  * Cada vez que pensar em adicionar algo, classifique: êÂ© essencial para V1? Se nêÂ£o, vira backlog.

* **Contexto rêÂ¡pido com Cursor/Claude Code**

  * Sempre inicie com: ê¢â¬ÅRead project\_description.md and tell me if weê¢â¬â¢re aligned.ê¢â¬Â
  * Isso forêÂ§a a IA a respeitar seu documento central.

* **Deep research para validar ideia**

  * Use Perplexity ou web search antes de comeêÂ§ar.
  * Pesquise: ê¢â¬ÅEssential features of \[tipo do app]ê¢â¬Â e adicione no arquivo.
  * Assim vocêÂª evita esquecer algo bêÂ¡sico do setor.

---

**ARCKHê** êÂ· 2025-08-23

## Pilar 1 ê¢â¬â Setup do Claude Code

### 1. Ideia e Conceito

O setup êÂ© o **alicerce**.
êâ° o que separa quem usa Claude Code de forma casual de quem consegue produzir em nêÂ­vel 10x.
Ele consiste em **estruturar o ambiente** para:

* Ganhar velocidade.
* Evitar erros repetitivos.
* Garantir consistêÂªncia nos projetos.
* Transformar prompts em **ferramentas reutilizêÂ¡veis**.

Em resumo: **quanto mais otimizado seu setup, mais produtivo e confiêÂ¡vel serêÂ¡ seu fluxo**.

---

### 2. Passo a Passo do Setup

1. **Instalar Claude Code** no terminal.

   * Comando inicial para instalar globalmente.
   * Verificar atualizaêÂ§êÂ£o com `claude update` diariamente.

2. **Criar o Claude Folder** no root do projeto.

   * Estrutura com:

     * `hooks/` ê¢â â atalhos de prompts frequentes.
     * `commands/` ê¢â â fluxos repetitivos (ex.: /push GitHub, /create PR).
     * `sub-agents/` ê¢â â agentes especializados (ex.: pesquisador web, revisor de cêÂ³digo).

3. **Configurar o arquivo ****cloud.md**.

   * Arquivo central com instruêÂ§êÂµes que orientam o Claude Code sempre que abrir o projeto.
   * Inclui regras como: ê¢â¬ÅNunca rode npm run build sem permissêÂ£o do usuêÂ¡rioê¢â¬Â.

4. **Criar o arquivo project\_description.md**.

   * Descreve a ideia do projeto.
   * Inclui stack escolhida, funcionalidades principais, prazos e recursos.
   * Serve como ê¢â¬Åponto de verdadeê¢â¬Â para humanos e IA.

5. **Personalizar ambiente**.

   * Configurar status line (modelo ativo, branch git, tempo, etc.).
   * Definir permissêÂµes no `settings.json` (o que pode rodar sem perguntar).
   * Organizar /docs para armazenar documentos, versêÂµes de pacotes e notas têÂ©cnicas.

---

### 3. Hacks de Setup (truques que dêÂ£o vantagem)

* **Atalhos de prompting com hooks**

  * `-d` ê¢â â adiciona automaticamente: *think hard, answer in short, keep it simple*.
  * `-e` ê¢â â explica erros e mostra plano de correêÂ§êÂ£o.
  * `-u` ê¢â â ultra think (mêÂ¡ximo esforêÂ§o de raciocêÂ­nio).

* **Compactar contexto sempre que mudar de foco**

  * `/compact` ê¢â â resume conversa, mantêÂ©m sêÂ³ o necessêÂ¡rio.
  * Evita ê¢â¬Åcontext rotê¢â¬Â (respostas confusas por excesso de histêÂ³rico).

* **Automatizar setup entre projetos**

  * Manter um Claude Folder ê¢â¬Åprincipalê¢â¬Â otimizado.
  * Copiar para cada novo projeto (ganho de consistêÂªncia e velocidade).

* **Personalizar status line**

  * Mostrar modelo usado, branch git e gasto de crêÂ©ditos.
  * DêÂ¡ clareza sobre o que estêÂ¡ rodando a cada momento.

* **Integrar web search com Perplexity**

  * Quando faltar doc atualizada, combine Claude Code + Perplexity.
  * Cole os resultados no `/docs` e marque com XML tags para reuso.

---

**ARCKHê** êÂ· 2025-08-23

**passo a passo prêÂ¡tico** que vocêÂª pode seguir para aplicar o mêÂ©todo  no seu uso do **Claude Code**.

---

## Passo a passo para construir qualquer coisa com Claude Code

### 1. Preparar o ambiente

1. Instale o Claude Code no terminal (`claude` ou comando de setup).
2. Configure seu **Claude folder** com:

   * Hooks (atalhos de prompts).
   * Comandos (tarefas repetitivas como /create PR, /push GitHub).
   * Sub-agentes (pesquisa web, revisêÂ£o de cêÂ³digo, debugging).
3. Crie um arquivo **cloud.md** no projeto (serve como ê¢â¬Åsistema baseê¢â¬Â com instruêÂ§êÂµes e contexto).

---

### 2. Definir a ideia

1. Abra um **arquivo central Markdown** chamado `project_description.md`.
2. Escreva nele:

   * Objetivo do projeto (ex.: ê¢â¬ÅCRM simples com IA integradaê¢â¬Â).
   * Principais funcionalidades (V1: essenciais, V2: futuras).
   * Stack tecnolêÂ³gica escolhida.
   * Recursos disponêÂ­veis (tempo, equipe, APIs).

---

### 3. Escolher stack e arquitetura

1. Use o **plan mode** (`Shift + Tab`) para discutir com o Claude Code:

   * Qual stack usar.
   * Qual estrutura de pastas e mêÂ³dulos.
2. Documente as decisêÂµes no `project_description.md`.
3. Se necessêÂ¡rio, pesquise em **Perplexity** e adicione os docs ao arquivo.

---

### 4. Configurar fluxo de prompts

1. Use **atalhos de prompting**:

   * `think hard answer in short` ê¢â â raciocêÂ­nio profundo e resposta curta.
   * `-d` ê¢â â aplica prompt padrêÂ£o de pensar + responder curto.
   * `-e` ê¢â â explicar erros (debugging).
   * `-u` ê¢â â ultra think (mêÂ¡ximo esforêÂ§o de raciocêÂ­nio).
2. Crie hooks para evitar repetir comandos.

---

### 5. Desenvolvimento iterativo

1. Comece sempre pelo **planejamento** (plan mode).
2. SêÂ³ depois mude para **execuêÂ§êÂ£o rêÂ¡pida** (auto accept).
3. Teste partes pequenas, nêÂ£o peêÂ§a cêÂ³digo gigante de uma vez.
4. Sempre documente cada decisêÂ£o em Markdown (stack, versêÂ£o de pacotes, erros corrigidos).

---

### 6. Debugging eficiente

1. Adicione **logs estratêÂ©gicos** em pontos crêÂ­ticos.
2. Use **Playwright MCP** para testes automêÂ¡ticos de frontend.
3. Se o Claude Code travar, use:

   * `/clear` ê¢â â limpa contexto.
   * `/compact` ê¢â â resume histêÂ³rico.
4. Quando errar, faêÂ§a debugging **passo a passo**, nunca peêÂ§a soluêÂ§êÂ£o êÂºnica.

---

### 7. DocumentaêÂ§êÂ£o contêÂ­nua

1. Crie pasta `/docs` no projeto.
2. Salve nela:

   * Docs de bibliotecas usadas (copiados do Perplexity).
   * VersêÂµes de pacotes instalados.
   * DiferenêÂ§as entre versêÂµes (ex.: V4 ê¢â â V5 SDK).
3. Atualize sempre que resolver erros ou migrar dependêÂªncias.

---

### 8. IntegraêÂ§êÂ£o e versionamento

1. Configure **.gitignore** para nêÂ£o subir chaves ou `.env`.
2. Suba o projeto no **GitHub** desde o inêÂ­cio.
3. Use comandos rêÂ¡pidos (/push GitHub, /create PR) para manter controle de versêÂ£o.

---

### 9. EvoluêÂ§êÂ£o constante

1. Revise diariamente seu setup (`claude update`).
2. Sempre transforme tarefas repetitivas em **hooks, comandos ou sub-agentes**.
3. Compartilhe setup com sua equipe (cada um ganha produtividade).

---

**ARCKHê** êÂ· 2025-08-23

Aqui estêÂ¡ o resumo estruturado  **Build Anything with Claude Code, Hereê¢â¬â¢s How**:

---

## 1. Ideia central

O vêÂ­deo mostra como usar o **Claude Code (CL Code)** para construir praticamente qualquer coisa: aplicativos mêÂ³veis, agentes de IA, sites ou atêÂ© animaêÂ§êÂµes 3D. O criador, **David Andre**, compartilha sua experiêÂªncia de mais de 300 horas de uso, destacando que o segredo estêÂ¡ em quatro pilares.

---

## 2. Os quatro pilares do sucesso com Claude Code

1. **Setup personalizado**

   * ConfiguraêÂ§êÂ£o de hooks, comandos, prompts, sub-agentes.
   * Torna o Claude Code mais rêÂ¡pido, confiêÂ¡vel e eficiente.

2. **Clareza de ideia**

   * Definir claramente o que se deseja construir.
   * Exemplo: um CRM simples com IA integrada.

3. **Habilidade têÂ©cnica**

   * Conhecimento em ciêÂªncia da computaêÂ§êÂ£o e boas prêÂ¡ticas de desenvolvimento.
   * NêÂ£o dêÂ¡ para pular o desenvolvimento de skill ê¢â¬â isso compêÂµe a velocidade e qualidade.

4. **Context engineering e prompting**

   * Saber guiar a IA com prompts claros, curtos e objetivos.
   * Usar truques como ê¢â¬Åthink hard, answer in shortê¢â¬Â para melhorar raciocêÂ­nio.

---

## 3. Fluxo de trabalho recomendado

* Criar um **arquivo central em Markdown** (project\_description.md) com descriêÂ§êÂ£o do projeto, stack e objetivos.
* Definir stack tecnolêÂ³gica adequada ao propêÂ³sito (exemplo do vêÂ­deo: Next.js, Tailwind, SQLite, Anthropic API via Vercel SDK).
* Usar **plan mode** para estruturar decisêÂµes (arquitetura, organizaêÂ§êÂ£o de cêÂ³digo) antes de comeêÂ§ar a codar.
* Alternar entre **plan mode** (precisêÂ£o e raciocêÂ­nio profundo) e **auto accept mode** (execuêÂ§êÂ£o rêÂ¡pida).

---

## 4. Ferramentas e têÂ©cnicas mostradas

* **Hooks personalizados**: atalhos para prompts recorrentes (ex.: ê¢â¬Å-dê¢â¬Â = pensar profundamente e responder curto).
* **Comandos**: automatizam aêÂ§êÂµes repetitivas (/create PR, /file review, /push GitHub).
* **Sub-agentes**: delegam tarefas especializadas (ex.: pesquisa de documentaêÂ§êÂ£o atualizada).
* **CompactaêÂ§êÂ£o de contexto (****/compact****)**: resume conversas longas e evita ê¢â¬Åcontext rotê¢â¬Â.
* **IntegraêÂ§êÂ£o com Perplexity**: essencial para buscar documentaêÂ§êÂ£o atualizada (jêÂ¡ que LLMs têÂªm corte de conhecimento).
* **Playwright MCP**: usado para testes automatizados e debugging de frontend.

---

## 5. Principais aprendizados prêÂ¡ticos

* **NêÂ£o agir como ê¢â¬Åvibe coderê¢â¬Â** (sair pedindo cêÂ³digo direto). Primeiro planeje arquitetura, stack e features.
* **Documente tudo em Markdown**: decisêÂµes, versêÂµes de pacotes, estrutura do cêÂ³digo. Isso cria memêÂ³ria êÂºtil para IA e humanos.
* **Comece simples (MVP)**: diferencie features de **V1 (essenciais)** e **V2 (avanêÂ§adas)**.
* **Debug passo a passo**: em vez de pedir soluêÂ§êÂ£o êÂºnica, adicionar logs estratêÂ©gicos e isolar problemas.
* **EvoluêÂ§êÂ£o contêÂ­nua**: setup de Claude Code, hooks e comandos deve ser melhorado semanalmente.

---

## 6. ConclusêÂ£o do vêÂ­deo

Claude Code permite construir sistemas complexos rapidamente, mas o diferencial estêÂ¡ no **setup bem feito + clareza do projeto + habilidades têÂ©cnicas + prompting eficaz**.
Combinado a ferramentas externas como **Perplexity** e boas prêÂ¡ticas de documentaêÂ§êÂ£o, qualquer pessoa pode evoluir como desenvolvedor e atêÂ© competir com times maiores.

---

**ARCKHê** êÂ· 2025-08-23

**Build Anything with Claude Code**

---

**ARCKHê** êÂ· 2025-08-23

https://chatgpt.com/c/68a935fd-56d8-8320-8ff1-e21b9103f0a8
