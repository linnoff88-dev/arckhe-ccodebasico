# SMA - Surveil My Agents - Monitor de Agentes

> TêÂ³pico 2960 êÂ· 7 mensagens êÂºteis de 20 totais

---

**ARCKHê** êÂ· 2026-02-08

## **O que êÂ© o *Agent Teams***

**Agent Teams** êÂ© um recurso **nativo da Anthropic no Claude Opus 4.6**.
Uma funcionalidade que foi introduzida oficialmente nessa versêÂ£o do Claude Code.

ê°Å¸ââ° Ou seja:

* O *Agent Teams* **faz parte da API e da arquitetura do Opus 4.6**;
* Ele permite criar grupos de agentes que **trabalham juntos, se comunicam entre si e coordenam tarefas complexas**.
* Essa funcionalidade êÂ© diferente dos *subagents*, que apenas executam tarefas isoladas sem conversar entre si.

---

## **O que o autor implementou**

O autor **nêÂ£o criou o conceito de Agent Teams**, mas construiu algo **em cima desse recurso nativo**:

### O que foi desenvolvido pelo autor:

ê¢Åâ Um **dashboard de vigilêÂ¢ncia em tempo real** (Agent Surveillance)
ê¢Åâ Uma **skill que automatiza a ativaêÂ§êÂ£o do painel**
ê¢Åâ A leitura contêÂ­nua dos **arquivos JSON gerados pelos agentes**
ê¢Åâ IntegraêÂ§êÂ£o com um **UI local (localhost:3847)**
ê¢Åâ Armazenamento de histêÂ³rico em **SQLite**
ê¢Åâ Uma interface visual com:

* Kanban de tarefas
* Fluxo de mensagens
* HistêÂ³rico de sessêÂµes
* RepresentaêÂ§êÂ£o dos agentes e suas interaêÂ§êÂµes

Esse dashboard **nêÂ£o faz parte do Claude Code por padrêÂ£o** ê¢â¬â ele foi **projetado e implementado pelo autor** para tornar o uso de Agent Teams **mais transparente e fêÂ¡cil de auditar**.

---


## **Como funciona o Agent Teams (nativo)**

O Agent Teams no Opus 4.6 funciona assim:

1. VocêÂª solicita ao Claude:
   ê°Å¸ââ° *ê¢â¬ÅCreate an agent team to Xê¢â¬Â*
2. A feature cria um **Team Lead + outros agentes**
3. O Team Lead gerencia a estratêÂ©gia e as conversas
4. Os agentes:

   * se comunicam entre si
   * criam tarefas
   * atualizam tarefas
   * coordenam a execuêÂ§êÂ£o dos objetivos
5. O sistema persiste enquanto o objetivo nêÂ£o êÂ© concluêÂ­do

Essa estrutura **suporta comunicaêÂ§êÂ£o bidirecional entre agentes**, ao contrêÂ¡rio dos subagents.

---

## **DiferenêÂ§a entre Agent Teams e subagents**

ê°Å¸âÂ¹ **Subagents**

* NêÂ£o se comunicam entre si
* Trabalham isoladamente
* Retornam apenas resultado final para vocêÂª

ê°Å¸âÂ¹ **Agent Teams**

* HêÂ¡ comunicaêÂ§êÂ£o cruzada entre agentes
* Existe um lêÂ­der (Team Lead) que coordena
* Todos podem trocar mensagens
* HêÂ¡ um fluxo de trabalho colaborativo

---

## **ConclusêÂ£o**

ê¢Åâ¦ *Agent Teams* êÂ© **um recurso do prêÂ³prio Claude Opus 4.6**.
ê¢ÅÂ³ê¯Â¸Â O autor **construiu em cima desse recurso** um dashboard e uma skill para tornar o monitoramento mais fêÂ¡cil, visual e auditêÂ¡vel, mas o Agent Teams em si êÂ© fornecido pela Anthropic.

---

**ARCKHê** êÂ· 2026-02-08

tabela de usuêÂ¡rios
* Volta para API
* API valida
* UI testa
* Time Lead aprova

Esse tipo de coordenaêÂ§êÂ£o **nêÂ£o êÂ© possêÂ­vel com subagentes**.

---

## Casos ideais de uso de Agent Teams

O autor destaca:

1. **Code review paralelo**

   * SeguranêÂ§a
   * Performance
   * Cobertura de testes
2. **Features cross-layer**

   * Frontend + Backend + DB
3. **Debugging complexo**

   * Debate entre agentes
   * Um pode discordar do outro
   * Chegam a consenso
4. **Pesquisa avanêÂ§ada**

   * ComitêÂªs de pesquisa
   * Descobertas cientêÂ­ficas
   * RFPs, propostas, brainstorming

---

## Problemas e limitaêÂ§êÂµes (gotchas)

* Custo altêÂ­ssimo de tokens
* Agentes podem:

  * sobrescrever arquivos uns dos outros
  * gerar cêÂ³digo redundante
* Team Lead êÂ s vezes:

  * comeêÂ§a a codar em vez de delegar
* Sem automaêÂ§êÂ£o, êÂ© difêÂ­cil recriar exatamente o mesmo time depois que ele termina

---

## VisualizaêÂ§êÂ£o e infraestrutura

O sistema êÂ© todo baseado em:

* JSONs de configuraêÂ§êÂ£o
* Inboxes individuais por agente
* Protocolos de mensagens (tipo WhatsApp / Telegram com ê¢â¬Ålidoê¢â¬Â)
* Ciclo de vida de tarefas (criar, atualizar, concluir)
* Dashboard com:

  * modo ao vivo
  * histêÂ³rico
  * kanban
  * threads de mensagens

Nada ê¢â¬Ånovoê¢â¬Â foi inventado ê¢â¬â o dashboard **apenas visualiza o que jêÂ¡ existe** no sistema do Claude Code.

---

## ConclusêÂ£o

O vêÂ­deo ensina que:

* **Agent Teams sêÂ£o poderosêÂ­ssimos**, mas caros
* Devem ser usados com **intencionalidade**
* Subagentes ainda têÂªm um papel essencial
* Monitorar tudo êÂ© a chave para usar bem
* Pensar como um **founder bootstrapado** ajuda a decidir quando ê¢â¬Åcontratarê¢â¬Â agentes

---

**ARCKHê** êÂ· 2026-02-08

Aqui estêÂ¡ um **resumo completo, estruturado e fiel aos detalhes** do vêÂ­deo **ê¢â¬ÅHow to Use Claude Code Agent Teams Like a Proê¢â¬Â**, em portuguêÂªs:

---

## VisêÂ£o geral do vêÂ­deo

O vêÂ­deo êÂ© um **deep dive prêÂ¡tico** sobre como funcionam os **Agent Teams** introduzidos no **Claude Code com Opus 4.6**, explicando **quando usar**, **como configurar**, **como monitorar** e **como evitar desperdêÂ­cio de tokens**. O autor tambêÂ©m apresenta um **dashboard de vigilêÂ¢ncia em tempo real** (Agent Surveillance Dashboard) criado por ele para observar toda a atividade dos agentes.

---

## O que sêÂ£o Agent Teams e por que eles importam

Antes do Opus 4.6, o Claude usava principalmente **subagentes**:

* Eles trabalham em paralelo
* NêÂ£o se comunicam entre si
* Apenas retornam um resumo final ao usuêÂ¡rio

Com **Agent Teams**:

* Existe um **Team Lead** (lêÂ­der do time)
* Os agentes **se comunicam entre si**
* HêÂ¡ **coordenaêÂ§êÂ£o sequencial**
* Todo o processo pode ser **auditado passo a passo**
* Os times **persistem atêÂ© a tarefa ser concluêÂ­da**

Isso muda completamente o modelo mental:
ê°Å¸ââ° vocêÂª deixa de ser o ê¢â¬ÅintermediêÂ¡rioê¢â¬Â de tudo e passa a ter um **lêÂ­der de time gerenciando os outros agentes**.

---

## O dashboard de vigilêÂ¢ncia (Agent Surveillance)

O autor criou uma **skill** que:

* Inicia automaticamente um **dashboard web em localhost:3847**
* Monitora os **arquivos JSON** usados pelos agentes
* Mostra:

  * mensagens entre agentes
  * tarefas pendentes, em progresso e concluêÂ­das (Kanban)
  * histêÂ³rico completo das execuêÂ§êÂµes
* Armazena tudo em um **SQLite local**
* Encerra automaticamente quando o time termina

O objetivo êÂ© **total transparêÂªncia**:

* Ver o que cada agente estêÂ¡ fazendo
* Auditar decisêÂµes
* Entender por que algo deu certo ou errado
* Controlar custos de tokens

---

## Por que monitorar êÂ© essencial

O autor destaca um ponto crêÂ­tico:
ê¢Å¡Â ê¯Â¸Â **Agent Teams consomem tokens muito rapidamente**

* Um êÂºnico projeto pode consumir **80k a 300k tokens**
* Usar times ê¢â¬ÅsêÂ³ porque êÂ© legalê¢â¬Â êÂ© um erro
* Eles devem ser usados **apenas para tarefas realmente complexas**

Por isso, **monitorar em tempo real** êÂ© fundamental para:

* Evitar uso excessivo
* Corrigir desvios cedo
* Garantir que os agentes estejam alinhados

---

## Como habilitar Agent Teams (inclusive para nêÂ£o têÂ©cnicos)

Para usar Agent Teams êÂ© necessêÂ¡rio ativar um **feature flag**.

Para usuêÂ¡rios nêÂ£o têÂ©cnicos, o autor sugere:

* Copiar a documentaêÂ§êÂ£o oficial
* Colar no Claude Code ou no **Warp (terminal inteligente)**
* Pedir para ele:

  * verificar configuraêÂ§êÂµes
  * instalar corretamente
  * validar se os Agent Teams estêÂ£o ativos

Depois:

* Reiniciar o Claude Code
* Perguntar diretamente:
  ê°Å¸ââ° *ê¢â¬ÅVocêÂª tem acesso a agent teams?ê¢â¬Â*
  Se ele responder listando ferramentas de times, estêÂ¡ tudo certo.

---

## DiferenêÂ§a prêÂ¡tica: Subagentes vs Agent Teams

### Subagentes

* NêÂ£o conversam entre si
* Bons para:

  * pesquisa rêÂ¡pida
  * exploraêÂ§êÂ£o de cêÂ³digo
  * tarefas administrativas
  * preservar contexto principal
* Mais baratos em tokens

### Agent Teams

* ComunicaêÂ§êÂ£o cruzada
* CoordenaêÂ§êÂ£o real
* Bons para:

  * tarefas complexas
  * mêÂºltiplas camadas (frontend, backend, banco)
  * decisêÂµes estratêÂ©gicas
  * revisêÂµes profundas
* Muito mais caros em tokens

**HeurêÂ­stica simples**:

1. Os agentes precisam conversar entre si?

   * ê¢ÂÅ NêÂ£o ê¢â â use subagentes
   * ê¢Åâ¦ Sim ê¢â â prêÂ³xima pergunta
2. A tarefa êÂ© complexa o suficiente para justificar o custo?

   * ê¢ÂÅ NêÂ£o ê¢â â sessêÂ£o normal
   * ê¢Åâ¦ Sim ê¢â â agent team

---

## Como os Agent Teams funcionam internamente

Fluxo têÂ­pico:

1. VocêÂª pede: *ê¢â¬ÅCrie um agent team para Xê¢â¬Â*
2. O **Team Lead** analisa o problema
3. Ele cria de **3 a 5 agentes**, cada um com um papel
4. Os agentes:

   * planejam juntos
   * pedem aprovaêÂ§êÂ£o ao lêÂ­der
   * executam tarefas
   * trocam mensagens entre si
5. O lêÂ­der consolida tudo
6. O time se encerra automaticamente

Tudo isso êÂ© visêÂ­vel no dashboard.

---

## Exemplo prêÂ¡tico: autenticaêÂ§êÂ£o

* Agente UI cria a interface
* Percebe que precisa de uma API
* Agente API cria endpoint de login
* Percebe que precisa de banco
* Agente DB cria

---

**ARCKHê** êÂ· 2026-02-08

https://www.youtube.com/watch?v=1jlKUxqRQAw

---

**ARCKHê** êÂ· 2026-02-08

O autor passou os êÂºltimos dias explorando profundamente um dos recursos novos favoritos do **Opus 4.6**, chamado **agent team feature** (times de agentes). A partir disso, ele desenvolveu uma **skill** que cria automaticamente um **dashboard de monitoramento em tempo real**, apresentado em um vêÂ­deo no YouTube lanêÂ§ado no mesmo dia. Quem acompanha o conteêÂºdo recebe acesso a essa skill.

Essa skill êÂ© ativada quando o usuêÂ¡rio diz algo como **ê¢â¬Åsurveil my agentsê¢â¬Â**. A partir desse comando, o sistema **inicia automaticamente um painel** que permite observar continuamente tudo o que os agentes estêÂ£o fazendo.

Ele demonstra o funcionamento criando um **time de agentes de exemplo** (um ê¢â¬Ådental agent teamê¢â¬Â) apenas para validar que a skill de vigilêÂ¢ncia estêÂ¡ funcionando corretamente. O painel roda localmente em **localhost:3847**, algo que jêÂ¡ estêÂ¡ embutido diretamente na skill, sem necessidade de configuraêÂ§êÂ£o manual a cada sessêÂ£o.

O motivo pelo qual o dashboard funciona êÂ© que, nos bastidores, os agentes se comunicam por meio de **arquivos JSON**, que registram mensagens, estados e tarefas. êâ¬ medida que novas tarefas aparecem no terminal, esses mesmos dados sêÂ£o lidos e refletidos **em tempo real no dashboard**, que êÂ© iniciado no momento certo.
Isso elimina o problema comum de ter que iniciar manualmente um servidor local e depois ê¢â¬Ålembrarê¢â¬Â cada sessêÂ£o do Claude Code de usêÂ¡-lo. A skill jêÂ¡ inclui:

* a **infraestrutura**,
* o **cêÂ³digo para iniciar o painel**,
* e a **ordem correta de operaêÂ§êÂµes**, garantindo que as tarefas pendentes apareêÂ§am no momento certo.

No painel, êÂ© possêÂ­vel:

* clicar em qualquer agente (por exemplo, **pesquisador, redator e lêÂ­der do time**),
* ver exatamente o que cada um estêÂ¡ fazendo em tempo real,
* acompanhar a **comunicaêÂ§êÂ£o cruzada** entre os agentes,
* monitorar o progresso das tarefas conforme avanêÂ§am.

AlêÂ©m do modo ao vivo, hêÂ¡ um **modo de histêÂ³rico**. Todo o histêÂ³rico das execuêÂ§êÂµes êÂ© armazenado localmente em um **banco de dados SQLite** no computador do usuêÂ¡rio. Isso permite revisar execuêÂ§êÂµes passadas, ver notificaêÂ§êÂµes, tarefas concluêÂ­das e entender exatamente o que aconteceu em cada sessêÂ£o.

Enquanto o time de agentes estêÂ¡ ativo, o painel continua exibindo o progresso atêÂ© que todas as tarefas sejam concluêÂ­das. Assim que o trabalho termina, o **dashboard se encerra automaticamente**, sem necessidade de intervenêÂ§êÂ£o manual. Isso torna a ferramenta êÂºtil tanto para **monitorar** quanto para **garantir que os agentes estejam fazendo o que deveriam**.

O autor enfatiza que o projeto foi um verdadeiro **ê¢â¬Ålabor of loveê¢â¬Â** (feito com muito cuidado e dedicaêÂ§êÂ£o), e por isso **nêÂ£o êÂ© gratuito**.

---

**ARCKHê** êÂ· 2026-02-08

**Painel de Monitoramento de Agentes para Times do Opus 4.6 (skill incluêÂ­da)**

O recurso de times de agentes, Monitorando com um Skill.

Essa skill inicia um painel em tempo real que observa o que seus agentes estêÂ£o fazendo o tempo todo.

Basta dizer **ê¢â¬Åsurveil my agentsê¢â¬Â** e ela:

ê¢â â Inicia automaticamente um painel em localhost
ê¢â â LêÂª os arquivos JSON que os agentes usam para se comunicar
ê¢â â Exibe todas as tarefas pendentes assim que elas aparecem no seu terminal
ê¢â â Mostra a comunicaêÂ§êÂ£o cruzada entre lêÂ­der do time, pesquisador, redator e outros agentes

A skill inclui tanto o cêÂ³digo de infraestrutura **quanto** a ordem de operaêÂ§êÂµes, para que vocêÂª nêÂ£o precise lembrar como configurar tudo a cada sessêÂ£o.

VocêÂª pode clicar em qualquer agente para ver exatamente o que ele estêÂ¡ fazendo em tempo real, e o histêÂ³rico êÂ© armazenado em um banco de dados SQLite local no seu computador, permitindo revisar execuêÂ§êÂµes anteriores.

Quando o time de agentes conclui o trabalho, o painel êÂ© encerrado automaticamente.

Foi um projeto feito com muito carinho do Mark, por isso nêÂ£o êÂ© gratuito ê¢â¬â mas vocêÂªs, pessoas maravilhosas, têÂªm acesso a ele.

---

**ARCKHê** êÂ· 2026-02-08

https://chatgpt.com/c/698893b3-fd30-8329-9d54-bbb3d14aa85e
