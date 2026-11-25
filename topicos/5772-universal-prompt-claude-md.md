# Universal Prompt Claude.md

> TêÂ³pico 5772 êÂ· 8 mensagens êÂºteis de 19 totais

---

**ARCKHê** êÂ· 2026-05-14

Para Entender Diferenca no Agente e Skill

**Agente** = sistema que tem objetivo, contexto, memêÂ³ria, ferramentas e um loop de decisêÂ£o/aêÂ§êÂ£o.
Ele executa uma tarefa de ponta a ponta, tomando decisêÂµes ao longo do caminho.

**Skill** = uma capacidade reutilizêÂ¡vel, empacotada como um procedimento ou mêÂ³dulo.
Ela nêÂ£o êÂ© ê¢â¬Åo agente inteiroê¢â¬Â no sentido completo; êÂ© mais como uma competêÂªncia que pode ser chamada de novo.

EntêÂ£o, quando diz que ê¢â¬Åo agente pode virar uma skillê¢â¬Â, o sentido mais preciso êÂ©:

> Depois que vocêÂª constrêÂ³i um fluxo de agente que funciona bem, vocêÂª pode transformar esse processo em uma skill reutilizêÂ¡vel.

Por exemplo:

Um **agente de prospecêÂ§êÂ£o** faz:

1. pesquisa leads;
2. coleta contatos;
3. gera mensagens;
4. monta dashboard;
5. agenda blocos no calendêÂ¡rio.

Depois de validado, esse fluxo pode virar uma **skill de prospecêÂ§êÂ£o**, chamada sempre que vocêÂª quiser rodar o mesmo processo de novo.

O que seria errado êÂ© dizer que uma skill, sozinha, êÂ© sempre um agente completo. Ela pode ser apenas uma funêÂ§êÂ£o especializada. O agente êÂ© quem pode usar essa skill dentro de um fluxo maior.

Uma forma mais clara de resumir seria:

> Um agente bem construêÂ­do pode ser convertido em uma skill reutilizêÂ¡vel, ou seja, um processo validado que pode ser chamado novamente por Claude Code para repetir aquela capacidade com consistêÂªncia.

Ou ainda mais simples:

> Agente êÂ© o operador. Skill êÂ© uma habilidade que o operador aprende e reutiliza.

---

**ARCKHê** êÂ· 2026-05-14

um **dashboard HTML** com:

Lista de leads.

InformaêÂ§êÂµes de contato.

Mensagens prontas.

Status de cada oportunidade.

Agenda de execuêÂ§êÂ£o.

A ideia êÂ© transformar dados soltos em uma interface clara e acionêÂ¡vel.

---

### 10. Transformar o agente em uma skill

Depois que o agente funciona bem, ele pode ser transformado em uma **skill reutilizêÂ¡vel**.

Assim, sempre que o usuêÂ¡rio quiser rodar o mesmo processo novamente, basta chamar a skill. Ela pode tambêÂ©m evitar duplicaêÂ§êÂ£o de leads e manter um banco de dados local com os contatos jêÂ¡ encontrados.

---

### 11. PrincêÂ­pios operacionais

O processo segue alguns princêÂ­pios importantes:

**Data-first:** definir entrada e saêÂ­da antes de construir.

**MudanêÂ§as cirêÂºrgicas:** alterar apenas o necessêÂ¡rio.

**Simplicidade primeiro:** evitar lêÂ³gica desnecessêÂ¡ria.

**Orientado ao objetivo:** tudo deve apontar para o resultado final.

**Ritmo por tarefa:** explorar, planejar, codar e registrar progresso.

---

### 12. Ideia central

O ponto principal êÂ© que criar um agente de IA nêÂ£o comeêÂ§a com cêÂ³digo, mas com **estrutura**.

Um bom agente precisa de:

MemêÂ³ria para aprender.

Loop para agir de forma contêÂ­nua.

Ferramentas para executar tarefas reais.

Contexto para seguir regras.

E um arquivo como `CLAUDE.md` para servir como constituiêÂ§êÂ£o do projeto.

---

**ARCKHê** êÂ· 2026-05-14

### 1. O que êÂ© um agente de IA

Um agente de IA êÂ© apresentado como um sistema com **quatro partes essenciais**:

**MemêÂ³ria:** tudo o que o agente aprende e mantêÂ©m registrado, como fatos, decisêÂµes, informaêÂ§êÂµes anteriores, clientes, reuniêÂµes e liêÂ§êÂµes.

**Loop:** o ciclo de aêÂ§êÂ£o do agente. Diferente de um chatbot, que espera comandos, o agente observa o estado atual, decide a prêÂ³xima aêÂ§êÂ£o, executa, avalia o resultado e continua atêÂ© cumprir o objetivo.

**Ferramentas:** sêÂ£o as capacidades externas do agente, como acessar Gmail, calendêÂ¡rio, internet, planilhas, APIs, CRM, LinkedIn, Notion ou sistemas de scraping.

**Contexto:** sêÂ£o as regras que orientam o comportamento do agente: o que ele deve fazer, o que nêÂ£o deve fazer, qual tom usar e quais limites seguir.

---

### 2. DiferenêÂ§a entre modelo e ambiente

**Modelo:** o ê¢â¬Åmotorê¢â¬Â inteligente, como Claude, ChatGPT ou Gemini.

**Ambiente/IDE:** o lugar onde o agente trabalha, como Claude Code, VS Code, Cursor, terminal ou outras ferramentas.

A ideia êÂ© que o modelo êÂ© como o **piloto**, enquanto o ambiente êÂ© o **carro de corrida** onde a execuêÂ§êÂ£o acontece.

---

### 3. Por que agentes importam

Agentes sêÂ£o importantes porque criam **alavancagem**: uma pessoa consegue executar tarefas que antes exigiam vêÂ¡rias pessoas, como pesquisar, estruturar dados, gerar mensagens, criar dashboards e automatizar agendas.

O tema central êÂ© que agentes permitem transformar ideias em sistemas prêÂ¡ticos, mesmo sem grande experiêÂªncia têÂ©cnica.

---

### 4. O framework B.L.A.S.T.

O mêÂ©todo apresentado para construir agentes êÂ© o **B.L.A.S.T.**, dividido em cinco fases:

**Blueprint:** definir a visêÂ£o, o objetivo final, as regras e a lêÂ³gica do projeto.

**Link:** conectar o agente êÂ s ferramentas necessêÂ¡rias, como Gmail, Google Calendar, Firecrawl, Apify ou outras APIs.

**Architect:** estruturar a arquitetura do projeto, separando lêÂ³gica, decisêÂµes e ferramentas.

**Stylize:** melhorar a apresentaêÂ§êÂ£o final, como dashboards HTML, mensagens, layouts e entregêÂ¡veis visuais.

**Trigger:** definir como o agente serêÂ¡ acionado: manualmente, por agenda, webhook, comando ou automaêÂ§êÂ£o recorrente.

---

### 5. As cinco perguntas de descoberta

Antes de criar o agente, o Claude deve perguntar:

1. Qual êÂ© o resultado êÂºnico que significa sucesso?
2. Quais integraêÂ§êÂµes e ferramentas externas serêÂ£o usadas?
3. Onde estêÂ¡ a fonte principal dos dados?
4. Onde e como o resultado final deve ser entregue?
5. Quais regras de comportamento o agente deve seguir?

Essas perguntas impedem que o agente comece a construir sem entender o objetivo.

---

### 6. Estrutura de arquivos do projeto

O projeto deve criar arquivos de memêÂ³ria e organizaêÂ§êÂ£o, como:

`CLAUDE.md` ê¢â¬â a constituiêÂ§êÂ£o do projeto, com regras e instruêÂ§êÂµes principais.

`/memory/task_plan.md` ê¢â¬â plano de tarefas.

`/memory/findings.md` ê¢â¬â descobertas e pesquisas.

`/memory/progress.md` ê¢â¬â progresso, erros, testes e resultados.

`/memory/decisions.md` ê¢â¬â decisêÂµes tomadas e seus motivos.

Essa estrutura ajuda o agente a manter continuidade e nêÂ£o se perder durante o projeto.

---

### 7. Exemplo prêÂ¡tico: agente de prospecêÂ§êÂ£o

O exemplo construêÂ­do êÂ© um agente para encontrar leads comerciais.

Ele deve:

Pesquisar empresas-alvo.

Coletar dados como site, e-mail, telefone e redes sociais.

Criar mensagens personalizadas para LinkedIn.

Criar rascunhos de e-mail.

Montar um dashboard HTML com os leads.

Reservar blocos na agenda para o usuêÂ¡rio fazer o outreach.

O exemplo usado envolve encontrar empresas de SalêÂ£o de Beleza e oferecer a criaêÂ§êÂ£o de um site gratuito como proposta de valor.

---

### 8. ConexêÂ£o com ferramentas

O agente pode ser conectado a vêÂ¡rias ferramentas:

Google Calendar para criar blocos de agenda.

Gmail para e-mails.

Firecrawl para pesquisar e extrair informaêÂ§êÂµes da web.

Apify para scraping de sites, Google Maps, redes sociais e outras fontes.

Conectores personalizados via MCP quando a ferramenta nêÂ£o aparece diretamente no Claude.

---

### 9. Dashboard e entrega final

O resultado ideal nêÂ£o êÂ© apenas texto. O agente pode criar uma entrega mais visual, como

---

**ARCKHê** êÂ· 2026-05-14

A ideia central êÂ© que o Claude atue como **System Pilot**, seguindo o mêÂ©todo **B.L.A.S.T.**:

**B ê¢â¬â Blueprint:** entender o objetivo, integraêÂ§êÂµes, fonte de dados, entrega final e regras de comportamento antes de programar.
**L ê¢â¬â Link:** verificar conexêÂµes, APIs e credenciais antes de construir lêÂ³gica.
**A ê¢â¬â Architect:** separar o projeto em trêÂªs camadas **A.N.T.**: arquitetura, navegaêÂ§êÂ£o e ferramentas.
**S ê¢â¬â Stylize:** refinar a entrega final, interface e formato dos resultados.
**T ê¢â¬â Trigger:** colocar em produêÂ§êÂ£o, configurar automaêÂ§êÂµes e criar um ciclo de correêÂ§êÂ£o quando algo falhar.

TambêÂ©m exige uma estrutura padrêÂ£o de arquivos:

`CLAUDE.md` como ConstituiêÂ§êÂ£o do Projeto,
`/memory/` para plano, descobertas, progresso e decisêÂµes,
`/architecture/` para procedimentos e regras,
`/execution/` para scripts,
`/.tmp/` para arquivos temporêÂ¡rios.

O princêÂ­pio mais importante êÂ©: **nêÂ£o escrever cêÂ³digo antes de definir claramente o Blueprint, os dados de entrada/saêÂ­da e as regras do projeto**.

---

**ARCKHê** êÂ· 2026-05-14

## O que vocêÂª recebe de volta

Uma ConstituiêÂ§êÂ£o de Projeto `CLAUDE.md` com a identidade do System Pilot, o Protocolo 0 obrigatêÂ³rio de pausa atêÂ© a aprovaêÂ§êÂ£o do Blueprint, a espinha dorsal em cinco fases **B.L.A.S.T.** ê¢â¬â Blueprint êÂ· Link êÂ· Architect êÂ· Stylize êÂ· Trigger ê¢â¬â preenchida com as suas respostas, a construêÂ§êÂ£o em 3 camadas **A.N.T.** ê¢â¬â Architecture êÂ· Navigation êÂ· Tools ê¢â¬â conectada êÂ  Fase A, verificaêÂ§êÂ£o de integraêÂ§êÂ£o incorporada êÂ  Fase L, verificaêÂ§êÂ£o de saêÂ­da na Fase S e o ciclo de reparo autoajustêÂ¡vel na Fase T. AlêÂ©m disso, `/memory/` com task_plan, findings, progress e decisions; `/architecture/` para SOPs; `/execution/` para scripts; e `/.tmp/` para arquivos temporêÂ¡rios.

---

**ARCKHê** êÂ· 2026-05-14

# Protocolo Universal [CLAUDE.md](http://claude.md/)

> Cole o prompt abaixo no Claude Code no inêÂ­cio de qualquer novo projeto. O Claude farêÂ¡ cinco perguntas de descoberta e, em seguida, escreverêÂ¡ uma ConstituiêÂ§êÂ£o do Projeto `CLAUDE.md` na raiz, seguindo o protocolo **B.L.A.S.T.** ê¢â¬â Blueprint, Link, Architect, Stylize, Trigger ê¢â¬â e a construêÂ§êÂ£o em 3 camadas **A.N.T.** ê¢â¬â Architecture êÂ· Navigation êÂ· Tools. Com menos de 300 linhas no resultado. Pronto para usar em qualquer projeto ê¢â¬â site, aplicativo, agente ou automaêÂ§êÂ£o.

---

**ARCKHê** êÂ· 2026-05-14

Universal Prompt Claude md

---

**ARCKHê** êÂ· 2026-05-14

https://chatgpt.com/c/6a052832-37b8-8331-8ce8-3e5be4d26cb2
