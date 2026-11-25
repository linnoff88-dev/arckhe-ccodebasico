# Elite Context Engineering with CCode

> TêÂ³pico 881 êÂ· 7 mensagens êÂºteis de 18 totais

---

**ARCKHê** êÂ· 2025-09-12

**hacks prêÂ¡ticos** que o vêÂ­deo mostrou sobre Context Engineering com Claude Code, organizados para vocêÂª aplicar:

---

### Hacks de ReduêÂ§êÂ£o (Reduce)

1. **Nunca use **`default mcp.json`**

**   * Hack: delete esse arquivo para liberar atêÂ© 20k tokens.
   * Se precisar, carregue MCP manualmente com `claude --mcp-config`.

2. **Contexto enxuto em memêÂ³ria (`claw.md`)**

   * Hack: reduza ao mêÂ­nimo indispensêÂ¡vel.
   * Use **context priming** (`/prime`) em vez de carregar sempre 20k+ tokens de memêÂ³ria.

3. **Contexto sempre verificado**

   * Hack: use `/context` ou `claude now context` constantemente para monitorar.
   * Meta: manter acima de 90% livre no boot.

---

### Hacks de DelegaêÂ§êÂ£o (Delegate)

4. **Sub-agents para trabalhos pesados**

   * Hack: tarefas como web scraping ou leitura de docs devem ser feitas por sub-agents (`/load AI docs`), nêÂ£o pelo agente principal.
   * Assim, cada sub-agent consome sua prêÂ³pria janela de contexto sem poluir a principal.

5. **Background agents para sair do loop**

   * Hack: use `/background` para rodar planos ou tarefas longas em paralelo.
   * Exemplo: gerar um plano completo enquanto vocêÂª continua no fluxo.

6. **Delegar sempre que possêÂ­vel**

   * Hack: se a tarefa pode ser isolada, crie um agente especializado.
   * Lembre-se: ê¢â¬Åum agente focado êÂ© um agente performêÂ¡ticoê¢â¬Â.

---

### Hacks AvanêÂ§ados

7. **Context Bundles para continuidade**

   * Hack: use `/loadbundle` para reprime um agente no mesmo ponto em que outro parou, sem carregar o lixo do contexto antigo.
   * Economiza tempo e tokens.

8. **Prime focado por tarefa**

   * Hack: crie `/prime bug`, `/prime feature`, `/prime chore` etc., para cada tipo de trabalho.
   * Isso dêÂ¡ precisêÂ£o e evita poluiêÂ§êÂ£o no contexto.

9. **Logs e trilhas inteligentes**

   * Hack: habilite bundles e report files para ter histêÂ³rico leve (70% do contexto essencial).
   * êÅ¡til para debug, retomada e anêÂ¡lise de fluxo.

---

### Hacks EstratêÂ©gicos

10. **Sempre medir antes de escalar**

    * Hack: domine **um agente bem focado** antes de tentar multi-agents.
    * SenêÂ£o, vocêÂª sêÂ³ multiplica o desperdêÂ­cio.

11. **DelegaêÂ§êÂ£o progressiva**

    * Hack: comece com sub-agents, depois avance para multi-agents com CLI/SDK.
    * Cada passo aumenta controle e escalabilidade.

12. **Context Engineering êÂ© aposta segura**

    * Hack: investir tempo em reduzir e delegar contexto **sempre paga** em performance, custo e tempo.

---

---

**ARCKHê** êÂ· 2025-09-12

**Elite Context Engineering with Claude Code**:

### Comandos Relacionados a MCP

* `claude now context` ê¢â â verificar o consumo do contexto.
* `clade --mcp-config` ê¢â â carregar manualmente uma configuraêÂ§êÂ£o MCP especêÂ­fica.
* `strict-mcp-config` ê¢â â sobrescrever globais ao iniciar MCP.
* `flashcontext` ê¢â â checar contexto reduzido apêÂ³s carregar apenas um MCP.

### Comandos de MemêÂ³ria e Contexto

* `/context` ê¢â â mostrar o estado atual do contexto.
* `/prime` ê¢â â comando de **context priming** (inicializa contexto com um prompt dedicado).
* `clld` ê¢â â alias usado para resetar/reinicializar o agente.
* `slashcontext` (equivalente a `/context`, usado no exemplo).

### Comandos de Sub-Agents e DelegaêÂ§êÂ£o

* `/prime bug`, `/prime chore`, `/prime feature`, `/prime cc` ê¢â â exemplos de context priming focado em diferentes tarefas.
* `/load AI docs` ê¢â â carregar documentaêÂ§êÂ£o com sub-agents.
* `Doc scraper` (executado via sub-agent para web scraping).

### Comandos de Context Bundles

* `/prime` ê¢â â gera um bundle durante a execuêÂ§êÂ£o.
* `/loadbundle` ê¢â â carregar um **context bundle** para reprime/reinicializar agente com histêÂ³rico.

### Comandos de DelegaêÂ§êÂ£o AvanêÂ§ada

* `/background` ê¢â â cria um **background agent** que roda fora do loop principal.
* `YOLO mode` (ex.: `claude opus YOLO mode`) ê¢â â modo de execuêÂ§êÂ£o mais solto para testes.

---

**ARCKHê** êÂ· 2025-09-12

**Elite Context Engineering with Claude Code**:

### ImportêÂ¢ncia da Context Engineering

* O contexto êÂ© o recurso mais valioso dos agentes (Claude Code, por exemplo).
* A performance de um agente depende de quêÂ£o bem o contexto êÂ© gerenciado.
* Dois pilares para isso: **R\&D = Reduce (reduzir) e Delegate (delegar)**.

### NêÂ­veis de Context Engineering

1. **Iniciante (Reduce)**

   * Erro comum: carregar MCP servers desnecessêÂ¡rios que consomem milhares de tokens.
   * SoluêÂ§êÂ£o: nêÂ£o usar `default mcp.json`, carregar MCPs somente quando realmente precisar.
   * Outro problema: `claw.md` muito grande (memêÂ³ria sempre carregada).
   * SoluêÂ§êÂ£o: **context priming** (usar prompts especêÂ­ficos e leves para inicializar contexto em vez de arquivos enormes e estêÂ¡ticos).

2. **IntermediêÂ¡rio (Delegate com Sub Agents)**

   * Sub-agents funcionam com **system prompts**, nêÂ£o pesam no contexto principal.
   * Permitem delegar tarefas pesadas (ex: web scraping, leitura de docs).
   * MantêÂªm o contexto do agente principal limpo e reduzem desperdêÂ­cio de tokens.
   * Risco: gestêÂ£o complexa de mêÂºltiplos agentes ê¢â â êÂ© preciso isolar bem cada sub-agent e sua funêÂ§êÂ£o.

3. **AvanêÂ§ado (Context Bundles)**

   * Uso de **context bundles** (logs do que o agente fez).
   * Permite reprime ou reiniciar agentes com o histêÂ³rico condensado, sem carregar todo o contexto de novo.
   * DêÂ¡ continuidade ao trabalho quando o contexto ê¢â¬Åexplodeê¢â¬Â (fica muito grande).
   * Garante eficiêÂªncia e consistêÂªncia entre execuêÂ§êÂµes.

4. **AgêÂªntico (Multi-Agent Delegation)**

   * CriaêÂ§êÂ£o de agentes primêÂ¡rios que gerenciam outros agentes (multi-agent systems).
   * PossêÂ­vel rodar **background agents** que executam tarefas fora do loop principal.
   * Isso tira o usuêÂ¡rio da necessidade de ficar ê¢â¬Åbabysittingê¢â¬Â cada instêÂ¢ncia.
   * PadrêÂ£o: criar agentes especializados, cada um focado em uma funêÂ§êÂ£o clara, e orquestrêÂ¡-los.
   * TendêÂªncia: cada vez mais ê¢â¬Åcompute orquestrando compute, agentes orquestrando agentesê¢â¬Â.

### TêÂ©cnicas-Chave

* **Reduzir desperdêÂ­cio**: nêÂ£o carregar contextos enormes ou irrelevantes.
* **Delegar trabalho**: usar sub-agents e multi-agents para dividir tarefas.
* **Context Priming**: prompts focados para inicializar apenas o necessêÂ¡rio.
* **Bundles**: reaproveitar contexto de sessêÂµes anteriores sem poluir o atual.
* **Background Agents**: rodar agentes autêÂ´nomos em paralelo, liberando o principal.

### ConclusêÂ£o

* O foco deve ser **agentes especializados e bem definidos**: ê¢â¬ÅUm agente focado êÂ© um agente performêÂ¡ticoê¢â¬Â.
* Mais importante do que economizar tokens êÂ© **usêÂ¡-los bem**, evitando erros e retrabalho.
* O futuro êÂ© orquestrar mêÂºltiplos agentes, cada um fazendo uma tarefa especêÂ­fica de forma eficiente.
* Apostar em **context engineering** êÂ© um caminho seguro para escalar e melhorar automaêÂ§êÂµes com agentes.

---

---

**ARCKHê** êÂ· 2025-09-12

Assista o video, tem alguns Comando q a trascricao fez diferente

---

**ARCKHê** êÂ· 2025-09-12

https://www.youtube.com/watch?v=Kf5-HWJPTIE

---

**ARCKHê** êÂ· 2025-09-12

Elite Context Engineering with CCode - Claude Code

---

**ARCKHê** êÂ· 2025-09-12

https://chatgpt.com/c/68c394a3-0164-832f-baf2-774a70ade8e9
