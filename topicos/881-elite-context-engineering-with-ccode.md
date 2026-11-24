# Elite Context Engineering with CCode

> TÃ³pico 881 Â· 7 mensagens Ãºteis de 18 totais

---

**ARCKHÉ** Â· 2025-09-12

**hacks prÃ¡ticos** que o vÃ­deo mostrou sobre Context Engineering com Claude Code, organizados para vocÃª aplicar:

---

### Hacks de ReduÃ§Ã£o (Reduce)

1. **Nunca use **`default mcp.json`**

**   * Hack: delete esse arquivo para liberar atÃ© 20k tokens.
   * Se precisar, carregue MCP manualmente com `claude --mcp-config`.

2. **Contexto enxuto em memÃ³ria (`claw.md`)**

   * Hack: reduza ao mÃ­nimo indispensÃ¡vel.
   * Use **context priming** (`/prime`) em vez de carregar sempre 20k+ tokens de memÃ³ria.

3. **Contexto sempre verificado**

   * Hack: use `/context` ou `claude now context` constantemente para monitorar.
   * Meta: manter acima de 90% livre no boot.

---

### Hacks de DelegaÃ§Ã£o (Delegate)

4. **Sub-agents para trabalhos pesados**

   * Hack: tarefas como web scraping ou leitura de docs devem ser feitas por sub-agents (`/load AI docs`), nÃ£o pelo agente principal.
   * Assim, cada sub-agent consome sua prÃ³pria janela de contexto sem poluir a principal.

5. **Background agents para sair do loop**

   * Hack: use `/background` para rodar planos ou tarefas longas em paralelo.
   * Exemplo: gerar um plano completo enquanto vocÃª continua no fluxo.

6. **Delegar sempre que possÃ­vel**

   * Hack: se a tarefa pode ser isolada, crie um agente especializado.
   * Lembre-se: â€œum agente focado Ã© um agente performÃ¡ticoâ€.

---

### Hacks AvanÃ§ados

7. **Context Bundles para continuidade**

   * Hack: use `/loadbundle` para reprime um agente no mesmo ponto em que outro parou, sem carregar o lixo do contexto antigo.
   * Economiza tempo e tokens.

8. **Prime focado por tarefa**

   * Hack: crie `/prime bug`, `/prime feature`, `/prime chore` etc., para cada tipo de trabalho.
   * Isso dÃ¡ precisÃ£o e evita poluiÃ§Ã£o no contexto.

9. **Logs e trilhas inteligentes**

   * Hack: habilite bundles e report files para ter histÃ³rico leve (70% do contexto essencial).
   * Ãštil para debug, retomada e anÃ¡lise de fluxo.

---

### Hacks EstratÃ©gicos

10. **Sempre medir antes de escalar**

    * Hack: domine **um agente bem focado** antes de tentar multi-agents.
    * SenÃ£o, vocÃª sÃ³ multiplica o desperdÃ­cio.

11. **DelegaÃ§Ã£o progressiva**

    * Hack: comece com sub-agents, depois avance para multi-agents com CLI/SDK.
    * Cada passo aumenta controle e escalabilidade.

12. **Context Engineering Ã© aposta segura**

    * Hack: investir tempo em reduzir e delegar contexto **sempre paga** em performance, custo e tempo.

---

---

**ARCKHÉ** Â· 2025-09-12

**Elite Context Engineering with Claude Code**:

### Comandos Relacionados a MCP

* `claude now context` â†’ verificar o consumo do contexto.
* `clade --mcp-config` â†’ carregar manualmente uma configuraÃ§Ã£o MCP especÃ­fica.
* `strict-mcp-config` â†’ sobrescrever globais ao iniciar MCP.
* `flashcontext` â†’ checar contexto reduzido apÃ³s carregar apenas um MCP.

### Comandos de MemÃ³ria e Contexto

* `/context` â†’ mostrar o estado atual do contexto.
* `/prime` â†’ comando de **context priming** (inicializa contexto com um prompt dedicado).
* `clld` â†’ alias usado para resetar/reinicializar o agente.
* `slashcontext` (equivalente a `/context`, usado no exemplo).

### Comandos de Sub-Agents e DelegaÃ§Ã£o

* `/prime bug`, `/prime chore`, `/prime feature`, `/prime cc` â†’ exemplos de context priming focado em diferentes tarefas.
* `/load AI docs` â†’ carregar documentaÃ§Ã£o com sub-agents.
* `Doc scraper` (executado via sub-agent para web scraping).

### Comandos de Context Bundles

* `/prime` â†’ gera um bundle durante a execuÃ§Ã£o.
* `/loadbundle` â†’ carregar um **context bundle** para reprime/reinicializar agente com histÃ³rico.

### Comandos de DelegaÃ§Ã£o AvanÃ§ada

* `/background` â†’ cria um **background agent** que roda fora do loop principal.
* `YOLO mode` (ex.: `claude opus YOLO mode`) â†’ modo de execuÃ§Ã£o mais solto para testes.

---

**ARCKHÉ** Â· 2025-09-12

**Elite Context Engineering with Claude Code**:

### ImportÃ¢ncia da Context Engineering

* O contexto Ã© o recurso mais valioso dos agentes (Claude Code, por exemplo).
* A performance de um agente depende de quÃ£o bem o contexto Ã© gerenciado.
* Dois pilares para isso: **R\&D = Reduce (reduzir) e Delegate (delegar)**.

### NÃ­veis de Context Engineering

1. **Iniciante (Reduce)**

   * Erro comum: carregar MCP servers desnecessÃ¡rios que consomem milhares de tokens.
   * SoluÃ§Ã£o: nÃ£o usar `default mcp.json`, carregar MCPs somente quando realmente precisar.
   * Outro problema: `claw.md` muito grande (memÃ³ria sempre carregada).
   * SoluÃ§Ã£o: **context priming** (usar prompts especÃ­ficos e leves para inicializar contexto em vez de arquivos enormes e estÃ¡ticos).

2. **IntermediÃ¡rio (Delegate com Sub Agents)**

   * Sub-agents funcionam com **system prompts**, nÃ£o pesam no contexto principal.
   * Permitem delegar tarefas pesadas (ex: web scraping, leitura de docs).
   * MantÃªm o contexto do agente principal limpo e reduzem desperdÃ­cio de tokens.
   * Risco: gestÃ£o complexa de mÃºltiplos agentes â†’ Ã© preciso isolar bem cada sub-agent e sua funÃ§Ã£o.

3. **AvanÃ§ado (Context Bundles)**

   * Uso de **context bundles** (logs do que o agente fez).
   * Permite reprime ou reiniciar agentes com o histÃ³rico condensado, sem carregar todo o contexto de novo.
   * DÃ¡ continuidade ao trabalho quando o contexto â€œexplodeâ€ (fica muito grande).
   * Garante eficiÃªncia e consistÃªncia entre execuÃ§Ãµes.

4. **AgÃªntico (Multi-Agent Delegation)**

   * CriaÃ§Ã£o de agentes primÃ¡rios que gerenciam outros agentes (multi-agent systems).
   * PossÃ­vel rodar **background agents** que executam tarefas fora do loop principal.
   * Isso tira o usuÃ¡rio da necessidade de ficar â€œbabysittingâ€ cada instÃ¢ncia.
   * PadrÃ£o: criar agentes especializados, cada um focado em uma funÃ§Ã£o clara, e orquestrÃ¡-los.
   * TendÃªncia: cada vez mais â€œcompute orquestrando compute, agentes orquestrando agentesâ€.

### TÃ©cnicas-Chave

* **Reduzir desperdÃ­cio**: nÃ£o carregar contextos enormes ou irrelevantes.
* **Delegar trabalho**: usar sub-agents e multi-agents para dividir tarefas.
* **Context Priming**: prompts focados para inicializar apenas o necessÃ¡rio.
* **Bundles**: reaproveitar contexto de sessÃµes anteriores sem poluir o atual.
* **Background Agents**: rodar agentes autÃ´nomos em paralelo, liberando o principal.

### ConclusÃ£o

* O foco deve ser **agentes especializados e bem definidos**: â€œUm agente focado Ã© um agente performÃ¡ticoâ€.
* Mais importante do que economizar tokens Ã© **usÃ¡-los bem**, evitando erros e retrabalho.
* O futuro Ã© orquestrar mÃºltiplos agentes, cada um fazendo uma tarefa especÃ­fica de forma eficiente.
* Apostar em **context engineering** Ã© um caminho seguro para escalar e melhorar automaÃ§Ãµes com agentes.

---

---

**ARCKHÉ** Â· 2025-09-12

Assista o video, tem alguns Comando q a trascricao fez diferente

---

**ARCKHÉ** Â· 2025-09-12

https://www.youtube.com/watch?v=Kf5-HWJPTIE

---

**ARCKHÉ** Â· 2025-09-12

Elite Context Engineering with CCode - Claude Code

---

**ARCKHÉ** Â· 2025-09-12

https://chatgpt.com/c/68c394a3-0164-832f-baf2-774a70ade8e9
