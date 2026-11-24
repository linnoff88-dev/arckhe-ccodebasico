# MultiAgentes

> TÃ³pico 5439 Â· 4 mensagens Ãºteis de 27 totais

---

**Lu** Â· 2026-05-05

Estou montando a minha equipe multiagentica com a composiÃ§Ã£o de Ruflo, Obsidian, graphify, skills do claude para MKT/design e o bot do telegram pro maestro. Mas ta demorando mais do que eu gostaria. Alguma dica?

---

**ARCKHÉ** Â· 2026-05-03

**3 prompts/modelos de prompt** no vÃ­deo:

## 1. Prompt da demo inicial: criar uma equipe para uma landing page

Algo como:

> Crie uma equipe chamada **Neuroflow** com **3 teammates usando Sonnet**.
> O primeiro Ã© um **front-end developer**.
> O segundo Ã© um **backend developer**.
> O terceiro Ã© um **QA agent**.
> Construa uma **landing page para uma startup fictÃ­cia de IA**.

O resultado foi uma equipe em que front-end e back-end trabalharam, depois mandaram para o QA, o QA encontrou problemas e devolveu para correÃ§Ã£o.

---

## 2. Prompt para criar documentaÃ§Ã£o local sobre agent teams

Depois de habilitar o recurso, ele recomenda â€œtreinarâ€ o projeto com a documentaÃ§Ã£o oficial. O prompt foi mais ou menos:

> Crie para mim um **master reference guide** para **agent teams** em uma pasta chamada `docs`.
> Isso serÃ¡ usado para ajudar vocÃª a construir agentes melhores e mais eficazes no futuro.

A ideia era fazer o Claude ler a documentaÃ§Ã£o e criar um guia local em Markdown com instruÃ§Ãµes, melhores prÃ¡ticas, hooks, modos de exibiÃ§Ã£o, gerenciamento de tarefas etc.

---

## 3. Prompt completo para app full stack com 3 agentes

Exemplo mais estruturado. A estrutura:

> **Goal:** Build a working full stack app with a REST API and a React front end.
> The end result should be a running app that I can view on localhost.
> It should have users and post functionality, plus a QA test report confirming that everything works.
>
> Create a team of **three teammates using Sonnet**.
>
> The first teammate is a **backend developer**.
> It should build the REST API, data model, endpoints, and backend logic.
>
> The second teammate is a **frontend developer**.
> It should wait for the backend developerâ€™s message, then build the React frontend that connects to the API.
>
> The third teammate is a **QA agent**.
> It should test the completed app, check whether the front end and backend work together, identify bugs, and produce a QA report.
>
> When the backend developer is done, it should message the frontend developer.
> When the frontend developer is done, it should send the work to QA.
> QA should report pass/fail results and any critical issues.
>
> Final deliverables:
> a running app,
> a pass/fail test report,
> and a document explaining what was built, key decisions, and how to run it moving forward.

---

## 4. Prompt da equipe de pesquisa para limpar o workspace

Um exemplo com uma equipe chamada **research team**:

> The goal is to help me clean up the workspace.
> Create a team of **three agents called research team using Sonnet**.
>
> The first agent is a **researcher**.
> It should read through the project and create a structured inventory of what exists.
>
> The second agent is a **strategist**.
> It should use the researcherâ€™s findings to identify what should be improved, reorganized, or documented.
>
> The third agent is a **critic**.
> It should review the researcher and strategistâ€™s work, check for gaps, and challenge anything inaccurate or incomplete.
>
> The researcher should send its inventory to both the strategist and critic.
> The strategist should send its recommendations to the critic.
> The critic should produce the final review.

---

## Modelo geral recomendado

O formato Ã© este:

```Goal: [explique o objetivo final e o resultado esperado]

Create a team of [nÃºmero] teammates using [modelo].

Teammate 1 is [papel].
It should [responsabilidades].
It owns [arquivos/Ã¡reas].
When done, message [outro agente].

Teammate 2 is [papel].
It should [responsabilidades].
It should wait for [dependÃªncia] before starting/finishing.

Teammate 3 is [papel].
It should [responsabilidades].
It should review/test/critique the work from the other teammates.

Final deliverables:
- [entregÃ¡vel 1]
- [entregÃ¡vel 2]
- [relatÃ³rio ou documentaÃ§Ã£o final]```

O ponto principal Ã©: nÃ£o usar prompts vagos. Ele define **objetivo, papÃ©is, comunicaÃ§Ã£o entre agentes, donos de arquivos e entregÃ¡veis finais**.

---

**ARCKHÉ** Â· 2026-05-03

Como usar **equipes de agentes no Claude Code** para criar resultados melhores em tarefas complexas.

A ideia principal Ã© que, em vez de usar um Ãºnico agente ou subagentes isolados, vocÃª cria uma **equipe com papÃ©is especializados**, como desenvolvedor front-end, desenvolvedor back-end e agente de QA. Esses agentes trabalham em paralelo, compartilham uma lista de tarefas e conseguem conversar entre si. Isso permite ciclos de revisÃ£o, correÃ§Ã£o e melhoria, como quando o QA encontra problemas e devolve o trabalho para os outros agentes ajustarem.

Para usar esse recurso, Ã© preciso habilitar uma variÃ¡vel de configuraÃ§Ã£o no projeto, pois a funcionalidade ainda Ã© experimental. Recomendo criar uma documentaÃ§Ã£o local sobre â€œagent teamsâ€ dentro do projeto, para que o Claude tenha uma referÃªncia rÃ¡pida e use o recurso com mais eficiÃªncia.

Bons prompts sÃ£o essenciais. Um prompt eficaz deve incluir:

* o objetivo final do projeto;
* quantos agentes serÃ£o criados;
* qual modelo cada agente usarÃ¡;
* o papel especÃ­fico de cada agente;
* quais arquivos ou entregÃ¡veis cada um deve produzir;
* com quem cada agente deve se comunicar;
* quais sÃ£o os resultados finais esperados.

TambÃ©m sÃ£o apresentados cuidados importantes. Cada agente deve ter uma Ã¡rea clara de responsabilidade para evitar que um sobrescreva o trabalho do outro. Ã‰ melhor usar de **2 a 5 agentes**, nÃ£o grandes â€œenxamesâ€, porque isso aumenta muito o custo e a complexidade. Recomenda-se usar equipes apenas quando a tarefa realmente exige colaboraÃ§Ã£o paralela, especializaÃ§Ã£o e revisÃ£o de qualidade.

DiferenÃ§a entre **agent teams** de **subagentes**. Subagentes funcionam melhor para tarefas independentes e sequenciais. JÃ¡ equipes de agentes sÃ£o mais Ãºteis quando hÃ¡ dependÃªncias entre partes do trabalho, necessidade de comunicaÃ§Ã£o constante e validaÃ§Ã£o cruzada.

TambÃ©m que, usando o Claude Code no terminal com tmux, Ã© possÃ­vel ver os agentes trabalhando em painÃ©is separados e atÃ© interagir diretamente com cada um. Isso ajuda a acompanhar melhor o processo e corrigir agentes que estejam indo na direÃ§Ã£o errada.

A conclusÃ£o Ã© que equipes de agentes sÃ£o muito poderosas, mas devem ser usadas com critÃ©rio. Elas sÃ£o mais lentas e mais caras, entÃ£o fazem sentido principalmente para projetos complexos, com vÃ¡rias Ã¡reas especializadas, onde qualidade e colaboraÃ§Ã£o importam mais do que velocidade ou economia de tokens.

---

**ARCKHÉ** Â· 2026-05-03

https://chatgpt.com/c/69f6c421-9854-832c-b6ad-24afdf6cde38
