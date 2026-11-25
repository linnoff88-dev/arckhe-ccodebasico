# MultiAgentes

> TêÂ³pico 5439 êÂ· 4 mensagens êÂºteis de 27 totais

---

**Lu** êÂ· 2026-05-05

Estou montando a minha equipe multiagentica com a composiêÂ§êÂ£o de Ruflo, Obsidian, graphify, skills do claude para MKT/design e o bot do telegram pro maestro. Mas ta demorando mais do que eu gostaria. Alguma dica?

---

**ARCKHê** êÂ· 2026-05-03

**3 prompts/modelos de prompt** no vêÂ­deo:

## 1. Prompt da demo inicial: criar uma equipe para uma landing page

Algo como:

> Crie uma equipe chamada **Neuroflow** com **3 teammates usando Sonnet**.
> O primeiro êÂ© um **front-end developer**.
> O segundo êÂ© um **backend developer**.
> O terceiro êÂ© um **QA agent**.
> Construa uma **landing page para uma startup fictêÂ­cia de IA**.

O resultado foi uma equipe em que front-end e back-end trabalharam, depois mandaram para o QA, o QA encontrou problemas e devolveu para correêÂ§êÂ£o.

---

## 2. Prompt para criar documentaêÂ§êÂ£o local sobre agent teams

Depois de habilitar o recurso, ele recomenda ê¢â¬Åtreinarê¢â¬Â o projeto com a documentaêÂ§êÂ£o oficial. O prompt foi mais ou menos:

> Crie para mim um **master reference guide** para **agent teams** em uma pasta chamada `docs`.
> Isso serêÂ¡ usado para ajudar vocêÂª a construir agentes melhores e mais eficazes no futuro.

A ideia era fazer o Claude ler a documentaêÂ§êÂ£o e criar um guia local em Markdown com instruêÂ§êÂµes, melhores prêÂ¡ticas, hooks, modos de exibiêÂ§êÂ£o, gerenciamento de tarefas etc.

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
> It should wait for the backend developerê¢â¬â¢s message, then build the React frontend that connects to the API.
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
> It should use the researcherê¢â¬â¢s findings to identify what should be improved, reorganized, or documented.
>
> The third agent is a **critic**.
> It should review the researcher and strategistê¢â¬â¢s work, check for gaps, and challenge anything inaccurate or incomplete.
>
> The researcher should send its inventory to both the strategist and critic.
> The strategist should send its recommendations to the critic.
> The critic should produce the final review.

---

## Modelo geral recomendado

O formato êÂ© este:

```Goal: [explique o objetivo final e o resultado esperado]

Create a team of [nêÂºmero] teammates using [modelo].

Teammate 1 is [papel].
It should [responsabilidades].
It owns [arquivos/êÂ¡reas].
When done, message [outro agente].

Teammate 2 is [papel].
It should [responsabilidades].
It should wait for [dependêÂªncia] before starting/finishing.

Teammate 3 is [papel].
It should [responsabilidades].
It should review/test/critique the work from the other teammates.

Final deliverables:
- [entregêÂ¡vel 1]
- [entregêÂ¡vel 2]
- [relatêÂ³rio ou documentaêÂ§êÂ£o final]```

O ponto principal êÂ©: nêÂ£o usar prompts vagos. Ele define **objetivo, papêÂ©is, comunicaêÂ§êÂ£o entre agentes, donos de arquivos e entregêÂ¡veis finais**.

---

**ARCKHê** êÂ· 2026-05-03

Como usar **equipes de agentes no Claude Code** para criar resultados melhores em tarefas complexas.

A ideia principal êÂ© que, em vez de usar um êÂºnico agente ou subagentes isolados, vocêÂª cria uma **equipe com papêÂ©is especializados**, como desenvolvedor front-end, desenvolvedor back-end e agente de QA. Esses agentes trabalham em paralelo, compartilham uma lista de tarefas e conseguem conversar entre si. Isso permite ciclos de revisêÂ£o, correêÂ§êÂ£o e melhoria, como quando o QA encontra problemas e devolve o trabalho para os outros agentes ajustarem.

Para usar esse recurso, êÂ© preciso habilitar uma variêÂ¡vel de configuraêÂ§êÂ£o no projeto, pois a funcionalidade ainda êÂ© experimental. Recomendo criar uma documentaêÂ§êÂ£o local sobre ê¢â¬Åagent teamsê¢â¬Â dentro do projeto, para que o Claude tenha uma referêÂªncia rêÂ¡pida e use o recurso com mais eficiêÂªncia.

Bons prompts sêÂ£o essenciais. Um prompt eficaz deve incluir:

* o objetivo final do projeto;
* quantos agentes serêÂ£o criados;
* qual modelo cada agente usarêÂ¡;
* o papel especêÂ­fico de cada agente;
* quais arquivos ou entregêÂ¡veis cada um deve produzir;
* com quem cada agente deve se comunicar;
* quais sêÂ£o os resultados finais esperados.

TambêÂ©m sêÂ£o apresentados cuidados importantes. Cada agente deve ter uma êÂ¡rea clara de responsabilidade para evitar que um sobrescreva o trabalho do outro. êâ° melhor usar de **2 a 5 agentes**, nêÂ£o grandes ê¢â¬Åenxamesê¢â¬Â, porque isso aumenta muito o custo e a complexidade. Recomenda-se usar equipes apenas quando a tarefa realmente exige colaboraêÂ§êÂ£o paralela, especializaêÂ§êÂ£o e revisêÂ£o de qualidade.

DiferenêÂ§a entre **agent teams** de **subagentes**. Subagentes funcionam melhor para tarefas independentes e sequenciais. JêÂ¡ equipes de agentes sêÂ£o mais êÂºteis quando hêÂ¡ dependêÂªncias entre partes do trabalho, necessidade de comunicaêÂ§êÂ£o constante e validaêÂ§êÂ£o cruzada.

TambêÂ©m que, usando o Claude Code no terminal com tmux, êÂ© possêÂ­vel ver os agentes trabalhando em painêÂ©is separados e atêÂ© interagir diretamente com cada um. Isso ajuda a acompanhar melhor o processo e corrigir agentes que estejam indo na direêÂ§êÂ£o errada.

A conclusêÂ£o êÂ© que equipes de agentes sêÂ£o muito poderosas, mas devem ser usadas com critêÂ©rio. Elas sêÂ£o mais lentas e mais caras, entêÂ£o fazem sentido principalmente para projetos complexos, com vêÂ¡rias êÂ¡reas especializadas, onde qualidade e colaboraêÂ§êÂ£o importam mais do que velocidade ou economia de tokens.

---

**ARCKHê** êÂ· 2026-05-03

https://chatgpt.com/c/69f6c421-9854-832c-b6ad-24afdf6cde38
