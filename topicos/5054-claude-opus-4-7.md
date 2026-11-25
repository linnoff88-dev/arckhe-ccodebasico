# Claude OPUS 4.7

> TêÂ³pico 5054 êÂ· 9 mensagens êÂºteis de 25 totais

---

**ARCKHê** êÂ· 2026-04-17

**AnêÂ¡lise do Opus 4.7 - O que êÂ© real versus o que êÂ© hype
**
Resumindo: tanto faz - se alguêÂ©m lhe disser que este modelo muda tudo, pode ignorar.

Esta êÂ© a minha anêÂ¡lise imparcial do Opus 4.7 e se vocêÂª realmente precisa migrar do 4.6.

TambêÂ©m explico 'como' avaliar um modelo e determinar se ele realmente traz algo novo.

A primeira coisa que sempre verifico êÂ©: este êÂ© um novo modelo base ou uma versêÂ£o retreinada da mesma arquitetura?
ê¢â â êâ° o mesmo modelo base com aprendizado por reforêÂ§o, re-treinamento e ajustes de peso.
ê¢â â NêÂ£o se trata de um novo paradigma, apenas de uma melhoria incremental em êÂ¡reas especêÂ­ficas.

A maior mudanêÂ§a da qual a maioria das pessoas nêÂ£o fala: tokenizaêÂ§êÂ£o.

ê¢â â A forma como representa palavras, cêÂ³digo e cadeia de pensamento mudou fundamentalmente.
ê¢â â A prosa em inglêÂªs custa de 15 a 30% mais fichas
ê¢â â o cêÂ³digo êÂ© aproximadamente 1,5x
ê¢â â Isso significa um raciocêÂ­nio melhor, pois dispêÂµe de representaêÂ§êÂµes mais ricas, mas o contexto êÂ© consumido mais rapidamente.

Realizei trêÂªs comparaêÂ§êÂµes diretas entre as versêÂµes 4.6 e 4.7:

SêÂ­ntese do deck do tabuleiro:
ê¢â â A versêÂ£o 4.7 realiza mais referêÂªncias cruzadas e toma a iniciativa.
ê¢â â A saêÂ­da do PowerPoint ficou visivelmente mais limpa e com melhor formataêÂ§êÂ£o, sem necessidade de configuraêÂ§êÂµes adicionais.
ê¢â â 4.6 A saêÂ­da era apertada, padronizada, com elementos sobrepostos.

RevisêÂ£o de contratos com fornecedores:
ê¢â â 4.6 encontrou 4 clêÂ¡usulas bloqueadoras, 4.7 encontrou 7 mais uma clêÂ¡usula oculta
ê¢â â 4.7 verificou cada citaêÂ§êÂ£o com precisêÂ£o em relaêÂ§êÂ£o êÂ  fonte, 4.6 parafraseou algumas incorretamente
ê¢â â ê¢Å¡Â ê¯Â¸Â 4.7 êÂ© mais opinativo e lidera com confianêÂ§a mesmo quando deveria ser cauteloso - cuidado com opiniêÂµes disfarêÂ§adas de fatos

Triagem em lote de tickets (80 tickets):
ê¢â â A versêÂ£o 4.6 precisava ser agrupada em lotes de 20, enquanto a versêÂ£o 4.7 processava todos os 80 em linha.
ê¢â â A versêÂ£o 4.7 era mais disciplinada com as chamadas de ferramentas ê¢â¬â nêÂ£o disparava chamadas desnecessêÂ¡rias como a versêÂ£o 4.6 êÂ s vezes fazia.


Novidades que vale a pena conhecer:

ê¢â â O nêÂ­vel de esforêÂ§o X-Alto fica entre Alto e MêÂ¡ximo - ideal para tarefas difêÂ­ceis de verificar, revisêÂ£o jurêÂ­dica e bugs sutis.
ê¢â â /ultra-review transfere a revisêÂ£o de cêÂ³digo para a nuvem (consome tokens, use com moderaêÂ§êÂ£o)
ê¢â â /recap fornece um resumo da sua sessêÂ£o
ê¢â â melhor seguimento de instruêÂ§êÂµes implêÂ­citas, mas isso significa que dicas preguiêÂ§osas sêÂ£o punidas mais severamente.


Quando usar cada um:

ê¢â â 4.7: trabalho longo de vêÂ¡rias horas, depuraêÂ§êÂ£o êÂ¡rdua, revisêÂ£o com muitas verificaêÂ§êÂµes, lideranêÂ§a de equipe de agentes, anêÂ¡lise densa
ê¢â â 4.6: trabalho em pipeline, tarefas onde a tokenizaêÂ§êÂ£o antiga pode ser mais eficiente, menor queima de tokens
ê¢â â Sonnet: ainda a ferramenta principal para iteraêÂ§êÂ£o rêÂ¡pida, Excel, PowerPoint

Para voltar êÂ  versêÂ£o 4.6: /model claude-opus-4-6

Resumindo, se alguêÂ©m no YouTube disser que isso multiplicou por 55 o CêÂ³digo Claude deles, essa pessoa estêÂ¡ mentindo para vocêÂª.

---

**ARCKHê** êÂ· 2026-04-16

O **Claude Opus 4.7** foi lanêÂ§ado como uma versêÂ£o mais avanêÂ§ada do 4.6, com melhorias reais em cêÂ³digo, visêÂ£o e precisêÂ£o ê¢â¬â mas **nêÂ£o êÂ© o modelo mais poderoso da Anthropic**.

ê°Å¸ââ° O mais avanêÂ§ado êÂ© o **Mythos Preview**, que nêÂ£o estêÂ¡ disponêÂ­vel ao pêÂºblico.

---

## Ideia principal do artigo

O Opus 4.7 nêÂ£o êÂ© sêÂ³ um upgrade ê¢â¬â ele êÂ© usado como um **ê¢â¬Åmodelo de testeê¢â¬Â**.

A Anthropic estêÂ¡ usando ele para:

* testar **limites de seguranêÂ§a**
* validar **controles contra uso perigoso (principalmente ciberseguranêÂ§a)**
* aprender como liberar modelos mais poderosos no futuro

ê°Å¸ââ° Ou seja: ele êÂ© uma ê¢â¬Åponteê¢â¬Â para algo mais avanêÂ§ado.

---

## O que ele melhora

* Melhor em **programaêÂ§êÂ£o**
* Grande avanêÂ§o em **visêÂ£o (imagens mais detalhadas)**
* Melhor **memêÂ³ria em tarefas longas**
* Mais precisêÂ£o ao seguir instruêÂ§êÂµes (menos interpretaêÂ§êÂ£o)
* Melhor desempenho em êÂ¡reas como **finanêÂ§as e direito**

---

## SeguranêÂ§a (ponto chave)

* O modelo tem **restriêÂ§êÂµes deliberadas**
* Bloqueia automaticamente usos perigosos em ciberseguranêÂ§a
* Profissionais legêÂ­timos precisam passar por **verificaêÂ§êÂ£o** para usar nesses casos

ê°Å¸ââ° A empresa limitou o modelo de propêÂ³sito

---

## Custo e impacto

* PreêÂ§o por token continua igual ao 4.6
* Mas pode consumir **mais tokens** (novo tokenizer + mais raciocêÂ­nio)

ê°Å¸ââ° na prêÂ¡tica, pode sair mais caro dependendo do uso

---

## ConclusêÂ£o

O Opus 4.7:

* êÂ© mais capaz e mais confiêÂ¡vel que o 4.6
* mas foi lanêÂ§ado de forma **controlada e limitada**
* serve como um **campo de testes para seguranêÂ§a**
* prepara o caminho para modelos mais poderosos no futuro

---

**ARCKHê** êÂ· 2026-04-16

Aqui vai um **resumo direto e prêÂ¡tico** do artigo:

---

## Best practices ê¢â¬â Claude Opus 4.7 com Claude Code (resumo)

### 1. Seja mais especêÂ­fico no prompt

O 4.7 segue instruêÂ§êÂµes **mais literalmente**, entêÂ£o:

* diga exatamente o que quer
* evite ambiguidade
  ê°Å¸ââ° prompts vagos = resultados mais fracos 

---

### 2. Use tarefas maiores (menos microgerenciamento)

O modelo foi otimizado para **trabalhos longos e complexos**:

* pode delegar mais etapas de uma vez
* menos necessidade de corrigir a cada passo
  ê°Å¸ââ° funciona melhor como ê¢â¬Åexecutorê¢â¬Â, nêÂ£o sêÂ³ assistente 

---

### 3. Confie mais, mas valide outputs crêÂ­ticos

Ele agora:

* verifica o prêÂ³prio trabalho
* comete menos erros em fluxos longos

Mas ainda assim:

* revise resultados importantes (principalmente cêÂ³digo e dados)

---

### 4. Ajuste o nêÂ­vel de esforêÂ§o (effort)

Use nêÂ­veis mais altos (ex: `high` ou `xhigh`) quando:

* for cêÂ³digo complexo
* envolver mêÂºltiplas etapas
* exigir precisêÂ£o alta

ê°Å¸ââ° mais qualidade, porêÂ©m mais custo/tempo 
---

### 5. Estruture tarefas em blocos claros

Funciona melhor quando vocêÂª:

* define objetivo
* define contexto
* define formato de saêÂ­da

Exemplo mental:

> objetivo ê¢â â contexto ê¢â â restriêÂ§êÂµes ê¢â â output

---

### 6. Use arquivos e contexto ao mêÂ¡ximo

Claude Code êÂ© forte em:

* ler cêÂ³digo inteiro
* manter contexto grande
* trabalhar com mêÂºltiplos arquivos

ê°Å¸ââ° quanto mais contexto relevante vocêÂª dêÂ¡, melhor o resultado

---

### 7. Evite depender de ê¢â¬ÅintuiêÂ§êÂ£o do modeloê¢â¬Â

O 4.7:

* improvisa menos
* ê¢â¬Åadivinhaê¢â¬Â menos

ê°Å¸ââ° isso aumenta precisêÂ£o, mas exige prompts melhores

---

### 8. Ideal para workflows contêÂ­nuos

Melhor uso:

* refatoraêÂ§êÂ£o grande
* debugging complexo
* criaêÂ§êÂ£o de sistemas completos
* automaêÂ§êÂ£o com mêÂºltiplas etapas

ê°Å¸ââ° menos indicado para tarefas rêÂ¡pidas e simples

---

## ConclusêÂ£o (essêÂªncia)

O Opus 4.7 com Claude Code funciona melhor quando vocêÂª trata ele como:

ê°Å¸ââ° **um engenheiro que executa tarefas completas com instruêÂ§êÂµes claras**
(e nêÂ£o como um chatbot que improvisa)

---

**ARCKHê** êÂ· 2026-04-16

https://claude.com/blog/best-practices-for-using-claude-opus-4-7-with-claude-code

---

**ARCKHê** êÂ· 2026-04-16

O **Claude Opus 4.7** foi lanêÂ§ado como uma evoluêÂ§êÂ£o do 4.6, com foco em melhorar qualidade, precisêÂ£o e consistêÂªncia. Ele promete:

* Melhor desempenho em tarefas complexas (especialmente programaêÂ§êÂ£o)
* Maior aderêÂªncia a instruêÂ§êÂµes
* Menos erros e ê¢â¬ÅalucinaêÂ§êÂµesê¢â¬Â
* Capacidade de revisar e corrigir o prêÂ³prio raciocêÂ­nio
* Melhor visêÂ£o, criatividade e anêÂ¡lise de documentos
* Melhor desempenho em contextos longos (atêÂ© 1 milhêÂ£o de tokens)

Uma grande novidade êÂ© o nêÂ­vel de esforêÂ§o **ê¢â¬Åxhighê¢â¬Â**, que permite raciocêÂ­nio mais profundo, alêÂ©m do modo de pensamento adaptativo.

---

### Problema anterior (Opus 4.6)

Antes do 4.7, muitos usuêÂ¡rios reclamaram que o modelo piorou porque:

* Estava ê¢â¬Åpensando menosê¢â¬Â
* Pulava etapas importantes (como ler arquivos antes de editar)
* Gerava respostas mais superficiais
* Cometia mais erros e abandonava tarefas
* ConsumêÂ­a muitos tokens sem entregar qualidade

Isso aconteceu principalmente por mudanêÂ§as de configuraêÂ§êÂ£o (reduêÂ§êÂ£o do esforêÂ§o), nêÂ£o necessariamente no modelo em si.

---

### O que mudou no 4.7

O 4.7 basicamente resolve essas crêÂ­ticas:

* Volta a pensar mais profundamente
* Executa tarefas com mais rigor
* Produz respostas mais estruturadas e êÂºteis
* Melhora a confiabilidade geral

---

### Pontos de atenêÂ§êÂ£o

* Pode consumir **mais tokens** (logo, mais custo)
* Nem todos os ganhos sêÂ£o comprovados fora de benchmarks
* Ainda existem dêÂºvidas se parte da melhora vem de ajustes que jêÂ¡ poderiam existir antes

---

### ConclusêÂ£o

O Opus 4.7 parece ser um avanêÂ§o real e mais confiêÂ¡vel que o 4.6, especialmente para tarefas complexas.
Mas o desempenho na prêÂ¡tica ainda depende de testes reais ê¢â¬â benchmarks sozinhos nêÂ£o garantem tudo.

---

**ARCKHê** êÂ· 2026-04-16

# AtualizaêÂ§êÂµes da versêÂ£o 2.1.111

## Modelo

**Comando:** `/model`

* Modelo mantido como **Opus 4.7 (1M context)** *(padrêÂ£o)*

---

## Novidades principais

* **Claude Opus 4.7 xhigh** agora estêÂ¡ disponêÂ­vel
  Use `/effort` para ajustar o equilêÂ­brio entre velocidade e inteligêÂªncia.

* **Modo Auto** agora estêÂ¡ disponêÂ­vel para assinantes **Max** ao usar **Opus 4.7**.

* Novo nêÂ­vel de esforêÂ§o **xhigh** para **Opus 4.7**
  Fica entre **high** e **max**. DisponêÂ­vel via:

  * `/effort`
  * `--effort`
  * seletor de modelo
    Outros modelos continuam usando **high** como fallback.

---

## Melhorias no comando `/effort`

* Quando chamado sem argumentos, `/effort` agora abre um **slider interativo**.
* NavegaêÂ§êÂ£o com as **setas do teclado**.
* ConfirmaêÂ§êÂ£o com **Enter**.

---

## Tema e interface

* Novo tema **ê¢â¬ÅAuto (match terminal)ê¢â¬Â**
  Ajusta automaticamente entre modo claro/escuro de acordo com o terminal.
  DisponêÂ­vel em `/theme`.

* O menu `/skills` agora permite **ordenar por contagem estimada de tokens**
  Pressione **t** para alternar a ordenaêÂ§êÂ£o.

* **Ctrl+U** agora limpa **todo o buffer de entrada**
  Antes, apagava apenas atêÂ© o inêÂ­cio da linha.
  Use **Ctrl+Y** para restaurar.

* **Ctrl+L** agora:

  * limpa a entrada do prompt
  * forêÂ§a um **redesenho completo da tela**

* O rodapêÂ© da visualizaêÂ§êÂ£o de transcript agora mostra atalhos:

  * `[` ê¢â â exportar para scrollback
  * `v` ê¢â â abrir no editor

* O marcador **ê¢â¬Å+N linesê¢â¬Â** para colagens longas truncadas agora aparece como uma **linha horizontal de largura total**, facilitando a leitura.

---

## Novos recursos e skills

* Novo skill **`****/less****-permission-prompts`**
  Analisa transcripts em busca de chamadas comuns de Bash somente leitura e ferramentas MCP, propondo uma allowlist priorizada para `.claude/settings.json`.

* Novo comando **`****/ultrareview****`**
  Faz revisêÂ£o completa de cêÂ³digo na nuvem usando anêÂ¡lise paralela com mêÂºltiplos agentes.

  * Sem argumentos: revisa a branch atual
  * `/ultrareview <PR#>`: busca e revisa um PR especêÂ­fico do GitHub

---

## Auto mode

* O **Auto mode** nêÂ£o exige mais `--enable-auto-mode`.

---

## Windows, Linux e macOS

* **Windows:** a ferramenta **PowerShell** estêÂ¡ sendo liberada gradualmente.
  Para ativar ou desativar:

  * `CLAUDE_CODE_USE_POWERSHELL_TOOL`

* **Linux e macOS:** tambêÂ©m êÂ© possêÂ­vel ativar com:

  * `CLAUDE_CODE_USE_POWERSHELL_TOOL=1`

  Requer `pwsh` disponêÂ­vel no `PATH`.

---

## PermissêÂµes e prompts

* Comandos Bash somente leitura com **glob patterns**
  Exemplo: `ls *.ts`

* Comandos iniciados com:

  * `cd <project-dir> && ...`

Agora **nêÂ£o disparam prompt de permissêÂ£o**.

---

## CorreêÂ§êÂµes e melhorias de uso

* Agora o sistema sugere o **subcomando mais prêÂ³ximo** quando `claude <word>` êÂ© usado com erro de digitaêÂ§êÂ£o.
  Exemplo:

  * `claude udpate` ê¢â â sugestêÂ£o: **ê¢â¬ÅDid you mean claude update?ê¢â¬Â**

* Os arquivos de plano agora recebem nomes baseados no prompt
  Exemplo:

  * `fix-auth-race-snug-otter.md`
    Em vez de nomes puramente aleatêÂ³rios.

* Melhorias em **`****/setup****-vertex`** e **`****/setup****-bedrock`**:

  * mostram o caminho real de `settings.json` quando `CLAUDE_CONFIG_DIR` estêÂ¡ definido
  * reutilizam modelos jêÂ¡ fixados em execuêÂ§êÂµes futuras
  * oferecem opêÂ§êÂ£o **ê¢â¬Åwith 1M contextê¢â¬Â** para modelos compatêÂ­veis

---

## Logs, debugging e estabilidade

* O modo headless com `--output-format stream-json` agora inclui **`plugin_errors`** no evento inicial quando plugins sêÂ£o rebaixados por dependêÂªncias nêÂ£o satisfeitas.

* Nova variêÂ¡vel de ambiente:

  * `OTEL_LOG_RAW_API_BODIES`
    Permite emitir requisiêÂ§êÂµes e respostas completas da API como eventos de log OpenTelemetry para depuraêÂ§êÂ£o.

* Foram suprimidas mensagens espêÂºrias relacionadas a:

  * descompressêÂ£o
  * rede
  * erros transitêÂ³rios
    que podiam aparecer no TUI durante uso normal.

* Foi revertido o limite introduzido na **v2.1.110** sobre tentativas de fallback sem streaming
  Motivo: a mudanêÂ§a reduzia esperas longas, mas aumentava falhas totais durante sobrecarga da API.

---

**ARCKHê** êÂ· 2026-04-16

transient error messages that could appear in the TUI during normal operation
     êÂ· Reverted the v2.1.110 cap on non-streaming fallback retries ê¢â¬â it traded long waits for more outright failures during API overload

---

**ARCKHê** êÂ· 2026-04-16

ê¢ÂÂ¯ /model                                                                                                                                                                                      
  ê¢Å½Â¿  Kept model as Opus 4.7 (1M context) (default)
                                                                                                                                                                                              
ê¢ÂÂ¯ /release-notes                                                                                                                                                                              
  ê¢Å½Â¿  Version 2.1.111:                                                                                                                                                                     
     êÂ· Claude Opus 4.7 xhigh is now available! Use /effort to tune speed vs. intelligence                                                                                                     
     êÂ· Auto mode is now available for Max subscribers when using Opus 4.7                                                                                                                   
     êÂ· Added xhigh effort level for Opus 4.7, sitting between high and max. Available via /effort, --effort, and the model picker; other models fall back to high                             
     êÂ· /effort now opens an interactive slider when called without arguments, with arrow-key navigation between levels and Enter to confirm                                                   
     êÂ· Added "Auto (match terminal)" theme option that matches your terminal's dark/light mode ê¢â¬â select it from /theme                                                                        
     êÂ· Added /less-permission-prompts skill ê¢â¬â scans transcripts for common read-only Bash and MCP tool calls and proposes a prioritized allowlist for .claude/settings.json                   
     êÂ· Added /ultrareview for running comprehensive code review in the cloud using parallel multi-agent analysis and critique ê¢â¬â invoke with no arguments to review your current branch, or    
     /ultrareview <PR#> to fetch and review a specific GitHub PR                                                                                                                              
     êÂ· Auto mode no longer requires --enable-auto-mode
     êÂ· Windows: PowerShell tool is progressively rolling out. Opt in or out with CLAUDE_CODE_USE_POWERSHELL_TOOL. On Linux and macOS, enable with CLAUDE_CODE_USE_POWERSHELL_TOOL=1 (requires
     pwsh on PATH)                
     êÂ· Read-only bash commands with glob patterns (e.g. ls *.ts) and commands starting with cd <project-dir> && no longer trigger a permission prompt
     êÂ· Suggest the closest matching subcommand when claude <word> is invoked with a near-miss typo (e.g. claude udpate ê¢â â "Did you mean claude update?")
     êÂ· Plan files are now named after your prompt (e.g. fix-auth-race-snug-otter.md) instead of purely random words
     êÂ· Improved /setup-vertex and /setup-bedrock to show the actual settings.json path when CLAUDE_CONFIG_DIR is set, seed model candidates from existing pins on re-run, and offer a "with 1M
      context" option for supported models
     êÂ· /skills menu now supports sorting by estimated token count ê¢â¬â press t to toggle
     êÂ· Ctrl+U now clears the entire input buffer (previously: delete to start of line); press Ctrl+Y to restore
     êÂ· Ctrl+L now forces a full screen redraw in addition to clearing the prompt input
     êÂ· Transcript view footer now shows [ (dump to scrollback) and v (open in editor) shortcuts
     êÂ· The "+N lines" marker for truncated long pastes is now a full-width rule for easier scanning
     êÂ· Headless --output-format stream-json now includes plugin_errors on the init event when plugins are demoted for unsatisfied dependencies
     êÂ· Added OTEL_LOG_RAW_API_BODIES environment variable to emit full API request and response bodies as OpenTelemetry log events for debugging
     êÂ· Suppressed spurious decompression, network, and

---

**ARCKHê** êÂ· 2026-04-16

Claude OPUS 4.7
