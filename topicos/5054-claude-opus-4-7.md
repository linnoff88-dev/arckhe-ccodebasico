# Claude OPUS 4.7

> TÃ³pico 5054 Â· 9 mensagens Ãºteis de 25 totais

---

**ARCKHÉ** Â· 2026-04-17

**AnÃ¡lise do Opus 4.7 - O que Ã© real versus o que Ã© hype
**
Resumindo: tanto faz - se alguÃ©m lhe disser que este modelo muda tudo, pode ignorar.

Esta Ã© a minha anÃ¡lise imparcial do Opus 4.7 e se vocÃª realmente precisa migrar do 4.6.

TambÃ©m explico 'como' avaliar um modelo e determinar se ele realmente traz algo novo.

A primeira coisa que sempre verifico Ã©: este Ã© um novo modelo base ou uma versÃ£o retreinada da mesma arquitetura?
â†’ Ã‰ o mesmo modelo base com aprendizado por reforÃ§o, re-treinamento e ajustes de peso.
â†’ NÃ£o se trata de um novo paradigma, apenas de uma melhoria incremental em Ã¡reas especÃ­ficas.

A maior mudanÃ§a da qual a maioria das pessoas nÃ£o fala: tokenizaÃ§Ã£o.

â†’ A forma como representa palavras, cÃ³digo e cadeia de pensamento mudou fundamentalmente.
â†’ A prosa em inglÃªs custa de 15 a 30% mais fichas
â†’ o cÃ³digo Ã© aproximadamente 1,5x
â†’ Isso significa um raciocÃ­nio melhor, pois dispÃµe de representaÃ§Ãµes mais ricas, mas o contexto Ã© consumido mais rapidamente.

Realizei trÃªs comparaÃ§Ãµes diretas entre as versÃµes 4.6 e 4.7:

SÃ­ntese do deck do tabuleiro:
â†’ A versÃ£o 4.7 realiza mais referÃªncias cruzadas e toma a iniciativa.
â†’ A saÃ­da do PowerPoint ficou visivelmente mais limpa e com melhor formataÃ§Ã£o, sem necessidade de configuraÃ§Ãµes adicionais.
â†’ 4.6 A saÃ­da era apertada, padronizada, com elementos sobrepostos.

RevisÃ£o de contratos com fornecedores:
â†’ 4.6 encontrou 4 clÃ¡usulas bloqueadoras, 4.7 encontrou 7 mais uma clÃ¡usula oculta
â†’ 4.7 verificou cada citaÃ§Ã£o com precisÃ£o em relaÃ§Ã£o Ã  fonte, 4.6 parafraseou algumas incorretamente
â†’ âš ï¸ 4.7 Ã© mais opinativo e lidera com confianÃ§a mesmo quando deveria ser cauteloso - cuidado com opiniÃµes disfarÃ§adas de fatos

Triagem em lote de tickets (80 tickets):
â†’ A versÃ£o 4.6 precisava ser agrupada em lotes de 20, enquanto a versÃ£o 4.7 processava todos os 80 em linha.
â†’ A versÃ£o 4.7 era mais disciplinada com as chamadas de ferramentas â€” nÃ£o disparava chamadas desnecessÃ¡rias como a versÃ£o 4.6 Ã s vezes fazia.


Novidades que vale a pena conhecer:

â†’ O nÃ­vel de esforÃ§o X-Alto fica entre Alto e MÃ¡ximo - ideal para tarefas difÃ­ceis de verificar, revisÃ£o jurÃ­dica e bugs sutis.
â†’ /ultra-review transfere a revisÃ£o de cÃ³digo para a nuvem (consome tokens, use com moderaÃ§Ã£o)
â†’ /recap fornece um resumo da sua sessÃ£o
â†’ melhor seguimento de instruÃ§Ãµes implÃ­citas, mas isso significa que dicas preguiÃ§osas sÃ£o punidas mais severamente.


Quando usar cada um:

â†’ 4.7: trabalho longo de vÃ¡rias horas, depuraÃ§Ã£o Ã¡rdua, revisÃ£o com muitas verificaÃ§Ãµes, lideranÃ§a de equipe de agentes, anÃ¡lise densa
â†’ 4.6: trabalho em pipeline, tarefas onde a tokenizaÃ§Ã£o antiga pode ser mais eficiente, menor queima de tokens
â†’ Sonnet: ainda a ferramenta principal para iteraÃ§Ã£o rÃ¡pida, Excel, PowerPoint

Para voltar Ã  versÃ£o 4.6: /model claude-opus-4-6

Resumindo, se alguÃ©m no YouTube disser que isso multiplicou por 55 o CÃ³digo Claude deles, essa pessoa estÃ¡ mentindo para vocÃª.

---

**ARCKHÉ** Â· 2026-04-16

O **Claude Opus 4.7** foi lanÃ§ado como uma versÃ£o mais avanÃ§ada do 4.6, com melhorias reais em cÃ³digo, visÃ£o e precisÃ£o â€” mas **nÃ£o Ã© o modelo mais poderoso da Anthropic**.

ðŸ‘‰ O mais avanÃ§ado Ã© o **Mythos Preview**, que nÃ£o estÃ¡ disponÃ­vel ao pÃºblico.

---

## Ideia principal do artigo

O Opus 4.7 nÃ£o Ã© sÃ³ um upgrade â€” ele Ã© usado como um **â€œmodelo de testeâ€**.

A Anthropic estÃ¡ usando ele para:

* testar **limites de seguranÃ§a**
* validar **controles contra uso perigoso (principalmente ciberseguranÃ§a)**
* aprender como liberar modelos mais poderosos no futuro

ðŸ‘‰ Ou seja: ele Ã© uma â€œponteâ€ para algo mais avanÃ§ado.

---

## O que ele melhora

* Melhor em **programaÃ§Ã£o**
* Grande avanÃ§o em **visÃ£o (imagens mais detalhadas)**
* Melhor **memÃ³ria em tarefas longas**
* Mais precisÃ£o ao seguir instruÃ§Ãµes (menos interpretaÃ§Ã£o)
* Melhor desempenho em Ã¡reas como **finanÃ§as e direito**

---

## SeguranÃ§a (ponto chave)

* O modelo tem **restriÃ§Ãµes deliberadas**
* Bloqueia automaticamente usos perigosos em ciberseguranÃ§a
* Profissionais legÃ­timos precisam passar por **verificaÃ§Ã£o** para usar nesses casos

ðŸ‘‰ A empresa limitou o modelo de propÃ³sito

---

## Custo e impacto

* PreÃ§o por token continua igual ao 4.6
* Mas pode consumir **mais tokens** (novo tokenizer + mais raciocÃ­nio)

ðŸ‘‰ na prÃ¡tica, pode sair mais caro dependendo do uso

---

## ConclusÃ£o

O Opus 4.7:

* Ã© mais capaz e mais confiÃ¡vel que o 4.6
* mas foi lanÃ§ado de forma **controlada e limitada**
* serve como um **campo de testes para seguranÃ§a**
* prepara o caminho para modelos mais poderosos no futuro

---

**ARCKHÉ** Â· 2026-04-16

Aqui vai um **resumo direto e prÃ¡tico** do artigo:

---

## Best practices â€“ Claude Opus 4.7 com Claude Code (resumo)

### 1. Seja mais especÃ­fico no prompt

O 4.7 segue instruÃ§Ãµes **mais literalmente**, entÃ£o:

* diga exatamente o que quer
* evite ambiguidade
  ðŸ‘‰ prompts vagos = resultados mais fracos 

---

### 2. Use tarefas maiores (menos microgerenciamento)

O modelo foi otimizado para **trabalhos longos e complexos**:

* pode delegar mais etapas de uma vez
* menos necessidade de corrigir a cada passo
  ðŸ‘‰ funciona melhor como â€œexecutorâ€, nÃ£o sÃ³ assistente 

---

### 3. Confie mais, mas valide outputs crÃ­ticos

Ele agora:

* verifica o prÃ³prio trabalho
* comete menos erros em fluxos longos

Mas ainda assim:

* revise resultados importantes (principalmente cÃ³digo e dados)

---

### 4. Ajuste o nÃ­vel de esforÃ§o (effort)

Use nÃ­veis mais altos (ex: `high` ou `xhigh`) quando:

* for cÃ³digo complexo
* envolver mÃºltiplas etapas
* exigir precisÃ£o alta

ðŸ‘‰ mais qualidade, porÃ©m mais custo/tempo 
---

### 5. Estruture tarefas em blocos claros

Funciona melhor quando vocÃª:

* define objetivo
* define contexto
* define formato de saÃ­da

Exemplo mental:

> objetivo â†’ contexto â†’ restriÃ§Ãµes â†’ output

---

### 6. Use arquivos e contexto ao mÃ¡ximo

Claude Code Ã© forte em:

* ler cÃ³digo inteiro
* manter contexto grande
* trabalhar com mÃºltiplos arquivos

ðŸ‘‰ quanto mais contexto relevante vocÃª dÃ¡, melhor o resultado

---

### 7. Evite depender de â€œintuiÃ§Ã£o do modeloâ€

O 4.7:

* improvisa menos
* â€œadivinhaâ€ menos

ðŸ‘‰ isso aumenta precisÃ£o, mas exige prompts melhores

---

### 8. Ideal para workflows contÃ­nuos

Melhor uso:

* refatoraÃ§Ã£o grande
* debugging complexo
* criaÃ§Ã£o de sistemas completos
* automaÃ§Ã£o com mÃºltiplas etapas

ðŸ‘‰ menos indicado para tarefas rÃ¡pidas e simples

---

## ConclusÃ£o (essÃªncia)

O Opus 4.7 com Claude Code funciona melhor quando vocÃª trata ele como:

ðŸ‘‰ **um engenheiro que executa tarefas completas com instruÃ§Ãµes claras**
(e nÃ£o como um chatbot que improvisa)

---

**ARCKHÉ** Â· 2026-04-16

https://claude.com/blog/best-practices-for-using-claude-opus-4-7-with-claude-code

---

**ARCKHÉ** Â· 2026-04-16

O **Claude Opus 4.7** foi lanÃ§ado como uma evoluÃ§Ã£o do 4.6, com foco em melhorar qualidade, precisÃ£o e consistÃªncia. Ele promete:

* Melhor desempenho em tarefas complexas (especialmente programaÃ§Ã£o)
* Maior aderÃªncia a instruÃ§Ãµes
* Menos erros e â€œalucinaÃ§Ãµesâ€
* Capacidade de revisar e corrigir o prÃ³prio raciocÃ­nio
* Melhor visÃ£o, criatividade e anÃ¡lise de documentos
* Melhor desempenho em contextos longos (atÃ© 1 milhÃ£o de tokens)

Uma grande novidade Ã© o nÃ­vel de esforÃ§o **â€œxhighâ€**, que permite raciocÃ­nio mais profundo, alÃ©m do modo de pensamento adaptativo.

---

### Problema anterior (Opus 4.6)

Antes do 4.7, muitos usuÃ¡rios reclamaram que o modelo piorou porque:

* Estava â€œpensando menosâ€
* Pulava etapas importantes (como ler arquivos antes de editar)
* Gerava respostas mais superficiais
* Cometia mais erros e abandonava tarefas
* ConsumÃ­a muitos tokens sem entregar qualidade

Isso aconteceu principalmente por mudanÃ§as de configuraÃ§Ã£o (reduÃ§Ã£o do esforÃ§o), nÃ£o necessariamente no modelo em si.

---

### O que mudou no 4.7

O 4.7 basicamente resolve essas crÃ­ticas:

* Volta a pensar mais profundamente
* Executa tarefas com mais rigor
* Produz respostas mais estruturadas e Ãºteis
* Melhora a confiabilidade geral

---

### Pontos de atenÃ§Ã£o

* Pode consumir **mais tokens** (logo, mais custo)
* Nem todos os ganhos sÃ£o comprovados fora de benchmarks
* Ainda existem dÃºvidas se parte da melhora vem de ajustes que jÃ¡ poderiam existir antes

---

### ConclusÃ£o

O Opus 4.7 parece ser um avanÃ§o real e mais confiÃ¡vel que o 4.6, especialmente para tarefas complexas.
Mas o desempenho na prÃ¡tica ainda depende de testes reais â€” benchmarks sozinhos nÃ£o garantem tudo.

---

**ARCKHÉ** Â· 2026-04-16

# AtualizaÃ§Ãµes da versÃ£o 2.1.111

## Modelo

**Comando:** `/model`

* Modelo mantido como **Opus 4.7 (1M context)** *(padrÃ£o)*

---

## Novidades principais

* **Claude Opus 4.7 xhigh** agora estÃ¡ disponÃ­vel
  Use `/effort` para ajustar o equilÃ­brio entre velocidade e inteligÃªncia.

* **Modo Auto** agora estÃ¡ disponÃ­vel para assinantes **Max** ao usar **Opus 4.7**.

* Novo nÃ­vel de esforÃ§o **xhigh** para **Opus 4.7**
  Fica entre **high** e **max**. DisponÃ­vel via:

  * `/effort`
  * `--effort`
  * seletor de modelo
    Outros modelos continuam usando **high** como fallback.

---

## Melhorias no comando `/effort`

* Quando chamado sem argumentos, `/effort` agora abre um **slider interativo**.
* NavegaÃ§Ã£o com as **setas do teclado**.
* ConfirmaÃ§Ã£o com **Enter**.

---

## Tema e interface

* Novo tema **â€œAuto (match terminal)â€**
  Ajusta automaticamente entre modo claro/escuro de acordo com o terminal.
  DisponÃ­vel em `/theme`.

* O menu `/skills` agora permite **ordenar por contagem estimada de tokens**
  Pressione **t** para alternar a ordenaÃ§Ã£o.

* **Ctrl+U** agora limpa **todo o buffer de entrada**
  Antes, apagava apenas atÃ© o inÃ­cio da linha.
  Use **Ctrl+Y** para restaurar.

* **Ctrl+L** agora:

  * limpa a entrada do prompt
  * forÃ§a um **redesenho completo da tela**

* O rodapÃ© da visualizaÃ§Ã£o de transcript agora mostra atalhos:

  * `[` â†’ exportar para scrollback
  * `v` â†’ abrir no editor

* O marcador **â€œ+N linesâ€** para colagens longas truncadas agora aparece como uma **linha horizontal de largura total**, facilitando a leitura.

---

## Novos recursos e skills

* Novo skill **`****/less****-permission-prompts`**
  Analisa transcripts em busca de chamadas comuns de Bash somente leitura e ferramentas MCP, propondo uma allowlist priorizada para `.claude/settings.json`.

* Novo comando **`****/ultrareview****`**
  Faz revisÃ£o completa de cÃ³digo na nuvem usando anÃ¡lise paralela com mÃºltiplos agentes.

  * Sem argumentos: revisa a branch atual
  * `/ultrareview <PR#>`: busca e revisa um PR especÃ­fico do GitHub

---

## Auto mode

* O **Auto mode** nÃ£o exige mais `--enable-auto-mode`.

---

## Windows, Linux e macOS

* **Windows:** a ferramenta **PowerShell** estÃ¡ sendo liberada gradualmente.
  Para ativar ou desativar:

  * `CLAUDE_CODE_USE_POWERSHELL_TOOL`

* **Linux e macOS:** tambÃ©m Ã© possÃ­vel ativar com:

  * `CLAUDE_CODE_USE_POWERSHELL_TOOL=1`

  Requer `pwsh` disponÃ­vel no `PATH`.

---

## PermissÃµes e prompts

* Comandos Bash somente leitura com **glob patterns**
  Exemplo: `ls *.ts`

* Comandos iniciados com:

  * `cd <project-dir> && ...`

Agora **nÃ£o disparam prompt de permissÃ£o**.

---

## CorreÃ§Ãµes e melhorias de uso

* Agora o sistema sugere o **subcomando mais prÃ³ximo** quando `claude <word>` Ã© usado com erro de digitaÃ§Ã£o.
  Exemplo:

  * `claude udpate` â†’ sugestÃ£o: **â€œDid you mean claude update?â€**

* Os arquivos de plano agora recebem nomes baseados no prompt
  Exemplo:

  * `fix-auth-race-snug-otter.md`
    Em vez de nomes puramente aleatÃ³rios.

* Melhorias em **`****/setup****-vertex`** e **`****/setup****-bedrock`**:

  * mostram o caminho real de `settings.json` quando `CLAUDE_CONFIG_DIR` estÃ¡ definido
  * reutilizam modelos jÃ¡ fixados em execuÃ§Ãµes futuras
  * oferecem opÃ§Ã£o **â€œwith 1M contextâ€** para modelos compatÃ­veis

---

## Logs, debugging e estabilidade

* O modo headless com `--output-format stream-json` agora inclui **`plugin_errors`** no evento inicial quando plugins sÃ£o rebaixados por dependÃªncias nÃ£o satisfeitas.

* Nova variÃ¡vel de ambiente:

  * `OTEL_LOG_RAW_API_BODIES`
    Permite emitir requisiÃ§Ãµes e respostas completas da API como eventos de log OpenTelemetry para depuraÃ§Ã£o.

* Foram suprimidas mensagens espÃºrias relacionadas a:

  * descompressÃ£o
  * rede
  * erros transitÃ³rios
    que podiam aparecer no TUI durante uso normal.

* Foi revertido o limite introduzido na **v2.1.110** sobre tentativas de fallback sem streaming
  Motivo: a mudanÃ§a reduzia esperas longas, mas aumentava falhas totais durante sobrecarga da API.

---

**ARCKHÉ** Â· 2026-04-16

transient error messages that could appear in the TUI during normal operation
     Â· Reverted the v2.1.110 cap on non-streaming fallback retries â€” it traded long waits for more outright failures during API overload

---

**ARCKHÉ** Â· 2026-04-16

â¯ /model                                                                                                                                                                                      
  âŽ¿  Kept model as Opus 4.7 (1M context) (default)
                                                                                                                                                                                              
â¯ /release-notes                                                                                                                                                                              
  âŽ¿  Version 2.1.111:                                                                                                                                                                     
     Â· Claude Opus 4.7 xhigh is now available! Use /effort to tune speed vs. intelligence                                                                                                     
     Â· Auto mode is now available for Max subscribers when using Opus 4.7                                                                                                                   
     Â· Added xhigh effort level for Opus 4.7, sitting between high and max. Available via /effort, --effort, and the model picker; other models fall back to high                             
     Â· /effort now opens an interactive slider when called without arguments, with arrow-key navigation between levels and Enter to confirm                                                   
     Â· Added "Auto (match terminal)" theme option that matches your terminal's dark/light mode â€” select it from /theme                                                                        
     Â· Added /less-permission-prompts skill â€” scans transcripts for common read-only Bash and MCP tool calls and proposes a prioritized allowlist for .claude/settings.json                   
     Â· Added /ultrareview for running comprehensive code review in the cloud using parallel multi-agent analysis and critique â€” invoke with no arguments to review your current branch, or    
     /ultrareview <PR#> to fetch and review a specific GitHub PR                                                                                                                              
     Â· Auto mode no longer requires --enable-auto-mode
     Â· Windows: PowerShell tool is progressively rolling out. Opt in or out with CLAUDE_CODE_USE_POWERSHELL_TOOL. On Linux and macOS, enable with CLAUDE_CODE_USE_POWERSHELL_TOOL=1 (requires
     pwsh on PATH)                
     Â· Read-only bash commands with glob patterns (e.g. ls *.ts) and commands starting with cd <project-dir> && no longer trigger a permission prompt
     Â· Suggest the closest matching subcommand when claude <word> is invoked with a near-miss typo (e.g. claude udpate â†’ "Did you mean claude update?")
     Â· Plan files are now named after your prompt (e.g. fix-auth-race-snug-otter.md) instead of purely random words
     Â· Improved /setup-vertex and /setup-bedrock to show the actual settings.json path when CLAUDE_CONFIG_DIR is set, seed model candidates from existing pins on re-run, and offer a "with 1M
      context" option for supported models
     Â· /skills menu now supports sorting by estimated token count â€” press t to toggle
     Â· Ctrl+U now clears the entire input buffer (previously: delete to start of line); press Ctrl+Y to restore
     Â· Ctrl+L now forces a full screen redraw in addition to clearing the prompt input
     Â· Transcript view footer now shows [ (dump to scrollback) and v (open in editor) shortcuts
     Â· The "+N lines" marker for truncated long pastes is now a full-width rule for easier scanning
     Â· Headless --output-format stream-json now includes plugin_errors on the init event when plugins are demoted for unsatisfied dependencies
     Â· Added OTEL_LOG_RAW_API_BODIES environment variable to emit full API request and response bodies as OpenTelemetry log events for debugging
     Â· Suppressed spurious decompression, network, and

---

**ARCKHÉ** Â· 2026-04-16

Claude OPUS 4.7
