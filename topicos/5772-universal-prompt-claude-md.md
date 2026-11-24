# Universal Prompt Claude.md

> TÃ³pico 5772 Â· 8 mensagens Ãºteis de 19 totais

---

**ARCKHÉ** Â· 2026-05-14

Para Entender Diferenca no Agente e Skill

**Agente** = sistema que tem objetivo, contexto, memÃ³ria, ferramentas e um loop de decisÃ£o/aÃ§Ã£o.
Ele executa uma tarefa de ponta a ponta, tomando decisÃµes ao longo do caminho.

**Skill** = uma capacidade reutilizÃ¡vel, empacotada como um procedimento ou mÃ³dulo.
Ela nÃ£o Ã© â€œo agente inteiroâ€ no sentido completo; Ã© mais como uma competÃªncia que pode ser chamada de novo.

EntÃ£o, quando diz que â€œo agente pode virar uma skillâ€, o sentido mais preciso Ã©:

> Depois que vocÃª constrÃ³i um fluxo de agente que funciona bem, vocÃª pode transformar esse processo em uma skill reutilizÃ¡vel.

Por exemplo:

Um **agente de prospecÃ§Ã£o** faz:

1. pesquisa leads;
2. coleta contatos;
3. gera mensagens;
4. monta dashboard;
5. agenda blocos no calendÃ¡rio.

Depois de validado, esse fluxo pode virar uma **skill de prospecÃ§Ã£o**, chamada sempre que vocÃª quiser rodar o mesmo processo de novo.

O que seria errado Ã© dizer que uma skill, sozinha, Ã© sempre um agente completo. Ela pode ser apenas uma funÃ§Ã£o especializada. O agente Ã© quem pode usar essa skill dentro de um fluxo maior.

Uma forma mais clara de resumir seria:

> Um agente bem construÃ­do pode ser convertido em uma skill reutilizÃ¡vel, ou seja, um processo validado que pode ser chamado novamente por Claude Code para repetir aquela capacidade com consistÃªncia.

Ou ainda mais simples:

> Agente Ã© o operador. Skill Ã© uma habilidade que o operador aprende e reutiliza.

---

**ARCKHÉ** Â· 2026-05-14

um **dashboard HTML** com:

Lista de leads.

InformaÃ§Ãµes de contato.

Mensagens prontas.

Status de cada oportunidade.

Agenda de execuÃ§Ã£o.

A ideia Ã© transformar dados soltos em uma interface clara e acionÃ¡vel.

---

### 10. Transformar o agente em uma skill

Depois que o agente funciona bem, ele pode ser transformado em uma **skill reutilizÃ¡vel**.

Assim, sempre que o usuÃ¡rio quiser rodar o mesmo processo novamente, basta chamar a skill. Ela pode tambÃ©m evitar duplicaÃ§Ã£o de leads e manter um banco de dados local com os contatos jÃ¡ encontrados.

---

### 11. PrincÃ­pios operacionais

O processo segue alguns princÃ­pios importantes:

**Data-first:** definir entrada e saÃ­da antes de construir.

**MudanÃ§as cirÃºrgicas:** alterar apenas o necessÃ¡rio.

**Simplicidade primeiro:** evitar lÃ³gica desnecessÃ¡ria.

**Orientado ao objetivo:** tudo deve apontar para o resultado final.

**Ritmo por tarefa:** explorar, planejar, codar e registrar progresso.

---

### 12. Ideia central

O ponto principal Ã© que criar um agente de IA nÃ£o comeÃ§a com cÃ³digo, mas com **estrutura**.

Um bom agente precisa de:

MemÃ³ria para aprender.

Loop para agir de forma contÃ­nua.

Ferramentas para executar tarefas reais.

Contexto para seguir regras.

E um arquivo como `CLAUDE.md` para servir como constituiÃ§Ã£o do projeto.

---

**ARCKHÉ** Â· 2026-05-14

### 1. O que Ã© um agente de IA

Um agente de IA Ã© apresentado como um sistema com **quatro partes essenciais**:

**MemÃ³ria:** tudo o que o agente aprende e mantÃ©m registrado, como fatos, decisÃµes, informaÃ§Ãµes anteriores, clientes, reuniÃµes e liÃ§Ãµes.

**Loop:** o ciclo de aÃ§Ã£o do agente. Diferente de um chatbot, que espera comandos, o agente observa o estado atual, decide a prÃ³xima aÃ§Ã£o, executa, avalia o resultado e continua atÃ© cumprir o objetivo.

**Ferramentas:** sÃ£o as capacidades externas do agente, como acessar Gmail, calendÃ¡rio, internet, planilhas, APIs, CRM, LinkedIn, Notion ou sistemas de scraping.

**Contexto:** sÃ£o as regras que orientam o comportamento do agente: o que ele deve fazer, o que nÃ£o deve fazer, qual tom usar e quais limites seguir.

---

### 2. DiferenÃ§a entre modelo e ambiente

**Modelo:** o â€œmotorâ€ inteligente, como Claude, ChatGPT ou Gemini.

**Ambiente/IDE:** o lugar onde o agente trabalha, como Claude Code, VS Code, Cursor, terminal ou outras ferramentas.

A ideia Ã© que o modelo Ã© como o **piloto**, enquanto o ambiente Ã© o **carro de corrida** onde a execuÃ§Ã£o acontece.

---

### 3. Por que agentes importam

Agentes sÃ£o importantes porque criam **alavancagem**: uma pessoa consegue executar tarefas que antes exigiam vÃ¡rias pessoas, como pesquisar, estruturar dados, gerar mensagens, criar dashboards e automatizar agendas.

O tema central Ã© que agentes permitem transformar ideias em sistemas prÃ¡ticos, mesmo sem grande experiÃªncia tÃ©cnica.

---

### 4. O framework B.L.A.S.T.

O mÃ©todo apresentado para construir agentes Ã© o **B.L.A.S.T.**, dividido em cinco fases:

**Blueprint:** definir a visÃ£o, o objetivo final, as regras e a lÃ³gica do projeto.

**Link:** conectar o agente Ã s ferramentas necessÃ¡rias, como Gmail, Google Calendar, Firecrawl, Apify ou outras APIs.

**Architect:** estruturar a arquitetura do projeto, separando lÃ³gica, decisÃµes e ferramentas.

**Stylize:** melhorar a apresentaÃ§Ã£o final, como dashboards HTML, mensagens, layouts e entregÃ¡veis visuais.

**Trigger:** definir como o agente serÃ¡ acionado: manualmente, por agenda, webhook, comando ou automaÃ§Ã£o recorrente.

---

### 5. As cinco perguntas de descoberta

Antes de criar o agente, o Claude deve perguntar:

1. Qual Ã© o resultado Ãºnico que significa sucesso?
2. Quais integraÃ§Ãµes e ferramentas externas serÃ£o usadas?
3. Onde estÃ¡ a fonte principal dos dados?
4. Onde e como o resultado final deve ser entregue?
5. Quais regras de comportamento o agente deve seguir?

Essas perguntas impedem que o agente comece a construir sem entender o objetivo.

---

### 6. Estrutura de arquivos do projeto

O projeto deve criar arquivos de memÃ³ria e organizaÃ§Ã£o, como:

`CLAUDE.md` â€” a constituiÃ§Ã£o do projeto, com regras e instruÃ§Ãµes principais.

`/memory/task_plan.md` â€” plano de tarefas.

`/memory/findings.md` â€” descobertas e pesquisas.

`/memory/progress.md` â€” progresso, erros, testes e resultados.

`/memory/decisions.md` â€” decisÃµes tomadas e seus motivos.

Essa estrutura ajuda o agente a manter continuidade e nÃ£o se perder durante o projeto.

---

### 7. Exemplo prÃ¡tico: agente de prospecÃ§Ã£o

O exemplo construÃ­do Ã© um agente para encontrar leads comerciais.

Ele deve:

Pesquisar empresas-alvo.

Coletar dados como site, e-mail, telefone e redes sociais.

Criar mensagens personalizadas para LinkedIn.

Criar rascunhos de e-mail.

Montar um dashboard HTML com os leads.

Reservar blocos na agenda para o usuÃ¡rio fazer o outreach.

O exemplo usado envolve encontrar empresas de SalÃ£o de Beleza e oferecer a criaÃ§Ã£o de um site gratuito como proposta de valor.

---

### 8. ConexÃ£o com ferramentas

O agente pode ser conectado a vÃ¡rias ferramentas:

Google Calendar para criar blocos de agenda.

Gmail para e-mails.

Firecrawl para pesquisar e extrair informaÃ§Ãµes da web.

Apify para scraping de sites, Google Maps, redes sociais e outras fontes.

Conectores personalizados via MCP quando a ferramenta nÃ£o aparece diretamente no Claude.

---

### 9. Dashboard e entrega final

O resultado ideal nÃ£o Ã© apenas texto. O agente pode criar uma entrega mais visual, como

---

**ARCKHÉ** Â· 2026-05-14

A ideia central Ã© que o Claude atue como **System Pilot**, seguindo o mÃ©todo **B.L.A.S.T.**:

**B â€” Blueprint:** entender o objetivo, integraÃ§Ãµes, fonte de dados, entrega final e regras de comportamento antes de programar.
**L â€” Link:** verificar conexÃµes, APIs e credenciais antes de construir lÃ³gica.
**A â€” Architect:** separar o projeto em trÃªs camadas **A.N.T.**: arquitetura, navegaÃ§Ã£o e ferramentas.
**S â€” Stylize:** refinar a entrega final, interface e formato dos resultados.
**T â€” Trigger:** colocar em produÃ§Ã£o, configurar automaÃ§Ãµes e criar um ciclo de correÃ§Ã£o quando algo falhar.

TambÃ©m exige uma estrutura padrÃ£o de arquivos:

`CLAUDE.md` como ConstituiÃ§Ã£o do Projeto,
`/memory/` para plano, descobertas, progresso e decisÃµes,
`/architecture/` para procedimentos e regras,
`/execution/` para scripts,
`/.tmp/` para arquivos temporÃ¡rios.

O princÃ­pio mais importante Ã©: **nÃ£o escrever cÃ³digo antes de definir claramente o Blueprint, os dados de entrada/saÃ­da e as regras do projeto**.

---

**ARCKHÉ** Â· 2026-05-14

## O que vocÃª recebe de volta

Uma ConstituiÃ§Ã£o de Projeto `CLAUDE.md` com a identidade do System Pilot, o Protocolo 0 obrigatÃ³rio de pausa atÃ© a aprovaÃ§Ã£o do Blueprint, a espinha dorsal em cinco fases **B.L.A.S.T.** â€” Blueprint Â· Link Â· Architect Â· Stylize Â· Trigger â€” preenchida com as suas respostas, a construÃ§Ã£o em 3 camadas **A.N.T.** â€” Architecture Â· Navigation Â· Tools â€” conectada Ã  Fase A, verificaÃ§Ã£o de integraÃ§Ã£o incorporada Ã  Fase L, verificaÃ§Ã£o de saÃ­da na Fase S e o ciclo de reparo autoajustÃ¡vel na Fase T. AlÃ©m disso, `/memory/` com task_plan, findings, progress e decisions; `/architecture/` para SOPs; `/execution/` para scripts; e `/.tmp/` para arquivos temporÃ¡rios.

---

**ARCKHÉ** Â· 2026-05-14

# Protocolo Universal [CLAUDE.md](http://claude.md/)

> Cole o prompt abaixo no Claude Code no inÃ­cio de qualquer novo projeto. O Claude farÃ¡ cinco perguntas de descoberta e, em seguida, escreverÃ¡ uma ConstituiÃ§Ã£o do Projeto `CLAUDE.md` na raiz, seguindo o protocolo **B.L.A.S.T.** â€” Blueprint, Link, Architect, Stylize, Trigger â€” e a construÃ§Ã£o em 3 camadas **A.N.T.** â€” Architecture Â· Navigation Â· Tools. Com menos de 300 linhas no resultado. Pronto para usar em qualquer projeto â€” site, aplicativo, agente ou automaÃ§Ã£o.

---

**ARCKHÉ** Â· 2026-05-14

Universal Prompt Claude md

---

**ARCKHÉ** Â· 2026-05-14

https://chatgpt.com/c/6a052832-37b8-8331-8ce8-3e5be4d26cb2
