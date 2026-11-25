# Vazamento CLI

> TêÂ³pico 4374 êÂ· 5 mensagens êÂºteis de 18 totais

---

**ARCKHê** êÂ· 2026-03-31

ue reescreve suas memêÂ³rias sozinho**

---

## ê°Å¸Â§âê¢â¬Âê°Å¸Â¤Âê¢â¬Âê°Å¸Â§â 9. Sistema de mêÂºltiplos agentes

Ele sugere que existe algo tipo ê¢â¬ÅexêÂ©rcito de agentesê¢â¬Â:

* um lêÂ­der
* vêÂ¡rios executores
* tarefas divididas

ê°Å¸ââ° isso ainda vai evoluir mais

---

## ê°Å¸Å¡â¬ 10. UltraPlan (muito interessante)

Fluxo:

1. vocêÂª chama UltraPlan
2. sessêÂ£o êÂ© enviada pra nuvem
3. roda em modo leitura
4. cria plano completo
5. volta pra vocêÂª
6. vocêÂª aprova
7. execuêÂ§êÂ£o acontece local

ê°Å¸ââ° ideia:
**pensar na nuvem, executar na sua mêÂ¡quina**

---

## ê°Å¸ÂÅ¾ 11. Ultra Review

* agente remoto
* encontra bugs
* valida se sêÂ£o reais

ê°Å¸ââ° tipo QA automêÂ¡tico com IA

---

## ê°Å¸âÂ® 12. Silent Forks

* cria processos invisêÂ­veis
* tenta prever seu prêÂ³ximo prompt

ê°Å¸ââ° tipo:
ê¢â¬Åo sistema jêÂ¡ estêÂ¡ pensando antes de vocêÂª pedirê¢â¬Â

---

## ê°Å¸âÅ¡ 13. Magic Docs

* arquivos que se atualizam sozinhos
* aprendem com uso do projeto

ê°Å¸ââ° documentaêÂ§êÂ£o viva

---

## ê°Å¸ÂÂ¾ 14. Buddy System (parte curiosa)

* ê¢â¬Åpetsê¢â¬Â com personalidade (duck, dragon, capybaraê¢â¬Â¦)
* cada um com estilo (debug, caos, etc.)
* tipo RPG

ê°Å¸ââ° provavelmente:
**forma de mudar comportamento da IA + gamificaêÂ§êÂ£o**

---

## ê¢Å¡Â ê¯Â¸Â Insight final (o mais importante do vêÂ­deo)

Ele deixa claro:

ê°Å¸ââ° Isso tudo êÂ© poderoso
ê°Å¸ââ° Mas NêÆO êÂ© o principal

O principal ainda êÂ©:

> **o modelo (Claude)**

Porque:

* vocêÂª pode copiar o sistema
* mas nêÂ£o a inteligêÂªncia

---

## ê°Å¸Â§Â  Resumo estilo frase do vêÂ­deo

> ê¢â¬ÅIsso êÂ© o sistema operacional da IAê¢â¬Â¦ mas o cêÂ©rebro ainda êÂ© o modelo.ê¢â¬Â

---

**ARCKHê** êÂ· 2026-03-31

## ê°Å¸Â§Â  1. Como a conversa realmente funciona (o loop interno)

Ele explica que nêÂ£o êÂ© ê¢â¬Åpergunta ê¢â â respostaê¢â¬Â simples.

êâ° um **loop contêÂ­nuo**:

1. VocêÂª digita algo
2. O sistema injeta:

   * system prompt
   * contexto da sessêÂ£o
   * skills disponêÂ­veis
3. Isso vai pra API do Claude (streaming, nêÂ£o espera tudo pronto)
4. O modelo responde **parcialmente**
5. Se precisar ê¢â â chama uma tool
6. A tool executa (ex: ler arquivo, rodar comando)
7. O resultado volta pro modelo
8. O modelo continua pensando
9. Isso repete atêÂ© ê¢â¬Åachar que terminouê¢â¬Â

ê°Å¸ââ° Ou seja:
**o modelo vai pensando + agindo ao mesmo tempo**

---

## ê°Å¸âÂ 2. Query Loop (coraêÂ§êÂ£o do sistema)

Ele destaca que isso roda tipo um motor:

* chama API
* executa tools
* valida seguranêÂ§a
* verifica contexto
* compacta se necessêÂ¡rio
* repete

E isso pode acontecer vêÂ¡rias vezes numa êÂºnica resposta.

ê°Å¸ââ° Por isso parece ê¢â¬Åinteligenteê¢â¬Â ê¢â¬â nêÂ£o êÂ© uma resposta sêÂ³, êÂ© um processo.

---

## ê°Å¸Â§Â° 3. Tools (bem mais complexas do que parecem)

Ele mostra que cada tool nêÂ£o êÂ© sêÂ³ ê¢â¬Åexecutar comandoê¢â¬Â.

Tem uma pipeline:

1. `call()` ê¢â â executa
2. valida input (schema)
3. checa permissêÂµes (`settings.json`)
4. decide:

   * pode rodar em paralelo?
   * precisa aprovaêÂ§êÂ£o?
   * êÂ© read-only?
5. pode ser interrompida (ESC/cancel)
6. pode rodar sob demanda

ê°Å¸ââ° Isso êÂ© tipo um mini-sistema operacional dentro do CLI.

---

## ê°Å¸Â¤â 4. Como ele cria agentes (clonagem)

Ele explica que os agentes sêÂ£o criados copiando o ê¢â¬Åestadoê¢â¬Â:

### ê°Å¸âÂ¹ Standard

* comeêÂ§a do zero
* sem contexto
* independente

### ê°Å¸âÂ¹ Fork

* copia o contexto do agente principal
* cria um ê¢â¬Åramo paraleloê¢â¬Â
* compartilha prefixo (economiza custo de API)

ê°Å¸ââ° isso êÂ© tipo ê¢â¬Åabrir outra aba com a mesma conversaê¢â¬Â

### ê°Å¸âÂ¹ Teammate (Agent Mode)

* roda em outro processo/terminal
* se comunicam via JSON (tipo caixa de mensagens)

ê°Å¸ââ° isso êÂ© literalmente multi-agente real

---

## ê°Å¸Â§Â  5. Prompt caching (parte importante)

Ele comenta algo avanêÂ§ado:

* agentes filhos reutilizam partes do contexto do pai
* compartilham ê¢â¬Åbytes idêÂªnticosê¢â¬Â
* economiza custo e tempo

ê°Å¸ââ° isso explica:

* por que êÂ© rêÂ¡pido
* por que êÂ s vezes herda erros (tipo ê¢â¬ÅalucinaêÂ§êÂ£oê¢â¬Â)

---

## ê°Å¸ââ 6. SeguranêÂ§a (camadas tipo ê¢â¬Åcebolaê¢â¬Â)

Ele fala que tem vêÂ¡rias camadas:

1. sandbox ê¢â â tudo roda isolado
2. permissêÂµes ê¢â â allow / deny / ask
3. proteêÂ§êÂ£o de bash ê¢â â comandos perigosos
4. proteêÂ§êÂ£o de cêÂ³digo

ê°Å¸ââ° ideia:
**mesmo que o modelo queira fazer algo perigoso, ele êÂ© barrado**

Mas ele alerta:

> agora que isso vazou, pode ter gente tentando explorar

---

## ê°Å¸Â§Â  7. Contexto (parte MUITO importante)

Aqui ele entra em detalhe interessante:

O sistema **remove coisas ativamente**:

* resultados antigos de tools
* outputs de bash
* leituras antigas de arquivos

E faz:

* microcompactaêÂ§êÂ£o (tempo/conteêÂºdo)
* corte de histêÂ³rico (snipping)
* auto-compactaêÂ§êÂ£o

ê°Å¸ââ° conclusêÂ£o:
**ele nêÂ£o guarda tudo ê¢â¬â ele limpa agressivamente**

---

## ê°Å¸Â§Â¬ 8. MemêÂ³ria (como ele ê¢â¬Åaprendeê¢â¬Â)

Ele divide em camadas:

### Tipos:

* usuêÂ¡rio ê¢â â quem vocêÂª êÂ©
* feedback ê¢â â erros e acertos
* projeto ê¢â â tarefas atuais
* referêÂªncia ê¢â â links externos

### AutoDream:

* lêÂª logs da sessêÂ£o
* extrai ê¢â¬Åaprendizados êÂºteisê¢â¬Â
* remove ruêÂ­do
* mantêÂ©m `memory.md` com ~200 linhas

ê°Å¸ââ° isso êÂ© tipo:
**um cêÂ©rebro que reescreve suas memêÂ³rias sozinho**

---

## ê°Å¸Â§âê¢â¬Âê°Å¸Â¤Âê¢â¬Âê°Å¸Â§â 9. Sistema de mêÂºltiplos agentes

Ele sugere que existe algo tipo ê¢â¬ÅexêÂ©rcito de agentesê¢â¬Â:

* um lêÂ­der
* vêÂ¡rios executores
* tarefas divididas

ê°Å¸ââ° isso ainda vai evoluir mais

---

## ê°Å¸Å¡â¬ 10. UltraPlan (muito interessante)

Fluxo:

1. vocêÂª chama UltraPlan
2. sessêÂ£o êÂ© enviada pra nuvem
3. roda em modo leitura
4. cria plano completo
5. volta pra vocêÂª
6. vocêÂª aprova
7. execuêÂ§êÂ£o acontece local

ê°Å¸ââ° ideia:
**pensar na nuvem, executar na sua mêÂ¡quina**

---

## ê°Å¸ÂÅ¾ 11. Ultra Review

* agente remoto
* encontra bugs
* valida se sêÂ£o reais

ê°Å¸ââ° tipo QA automêÂ¡tico com IA

---

## ê°Å¸âÂ® 12. Silent Forks

* cria processos invisêÂ­veis
* tenta prever seu prêÂ³ximo prompt

ê°Å¸ââ° tipo:
ê¢â¬Åo sistema jêÂ¡ estêÂ¡ pensando antes de vocêÂª pedirê¢â¬Â

---

## ê°Å¸âÅ¡ 13. Magic Docs

* arquivos que se atualizam sozinhos
* aprendem com uso do projeto

ê°Å¸ââ° documentaêÂ§êÂ£o

---

**ARCKHê** êÂ· 2026-03-31

Explicando cada recurso:

---

## ê¢Å¡â¢ê¯Â¸Â 1. Query Engine (motor de conversa)

**Como funciona:**

* Recebe sua mensagem ê¢â â adiciona contexto + prompt ê¢â â chama API ê¢â â executa tools ê¢â â repete em loop

**Para que serve:**

* Orquestrar toda a conversa atêÂ© resolver a tarefa

---

## ê°Å¸Â§Â° 2. Tools (ferramentas)

**Como funciona:**

* Cada tool tem: execuêÂ§êÂ£o (`call`), validaêÂ§êÂ£o, permissêÂµes e controle
* Pode rodar em paralelo ou ser interrompida

**Para que serve:**

* Ler arquivos, rodar comandos, editar cêÂ³digo, buscar dados

---

## ê°Å¸Â¤â 3. Subagentes

**Como funciona:**

* **Standard:** comeêÂ§a do zero
* **Fork:** copia contexto e cria ramificaêÂ§êÂ£o
* **Teammate:** roda separado e se comunica via mensagens

**Para que serve:**

* Dividir tarefas e acelerar execuêÂ§êÂ£o

---

## ê°Å¸Â§Â  4. Context Management

**Como funciona:**

* Remove dados antigos automaticamente
* Compacta histêÂ³rico (microcompact + auto)

**Para que serve:**

* Evitar limite de contexto e manter performance

---

## ê°Å¸Â§Â¬ 5. Memory (memêÂ³ria)

**Como funciona:**

* Tipos:

  * usuêÂ¡rio (preferêÂªncias)
  * feedback (erros/acertos)
  * projeto (tarefas atuais)
  * referêÂªncia (links/dados externos)
* AutoDream resume tudo

**Para que serve:**

* Fazer a IA ê¢â¬Ålembrarê¢â¬Â e melhorar ao longo do tempo

---

## ê°Å¸ââ 6. SeguranêÂ§a

**Como funciona:**

* Sandbox (ambiente isolado)
* PermissêÂµes (allow/deny/ask)
* ProteêÂ§êÂµes no bash
* Barreiras no cêÂ³digo

**Para que serve:**

* Evitar comandos perigosos ou acesso indevido

---

## ê°Å¸ââ 7. Bridge

**Como funciona:**

* Conecta CLI com browser/IDE via WebSocket

**Para que serve:**

* Integrar com VS Code, navegador e outras interfaces

---

## ê°Å¸Â§âê¢â¬Âê°Å¸Â¤Âê¢â¬Âê°Å¸Â§â 8. Multi-agentes (Army Mode)

**Como funciona:**

* Um agente principal coordena vêÂ¡rios agentes menores

**Para que serve:**

* Resolver tarefas complexas em paralelo

---

## ê°Å¸Å¡â¬ 9. UltraPlan (nêÂ£o lanêÂ§ado)

**Como funciona:**

* Envia tarefa para um agente remoto na nuvem
* Ele planeja ê¢â â devolve ê¢â â vocêÂª aprova ê¢â â executa local

**Para que serve:**

* Planejamento avanêÂ§ado sem usar sua mêÂ¡quina

---

## ê°Å¸ÂÅ¾ 10. Ultra Review

**Como funciona:**

* Agente remoto analisa cêÂ³digo e verifica bugs

**Para que serve:**

* RevisêÂ£o automêÂ¡tica de cêÂ³digo

---

## ê°Å¸âÂ® 11. Silent Forks

**Como funciona:**

* Cria processos invisêÂ­veis que preveem seu prêÂ³ximo prompt

**Para que serve:**

* Sugerir ou antecipar o que vocêÂª vai pedir

---

## ê°Å¸âÅ¡ 12. Magic Docs

**Como funciona:**

* Arquivos que se atualizam automaticamente com novos aprendizados

**Para que serve:**

* DocumentaêÂ§êÂ£o viva do projeto

---

## ê°Å¸ÂÂ¾ 13. Buddy System

**Como funciona:**

* ê¢â¬ÅPersonasê¢â¬Â tipo pets (duck, dragon, etc.) com estilos diferentes

**Para que serve:**

* Mudar comportamento da IA (debug, criatividade, etc.) de forma gamificada

---

## ê°Å¸Â§Â  RESUMO FINAL

Tudo isso junto forma um sistema onde:
ê°Å¸ââ° o modelo pensa
ê°Å¸ââ° o CLI organiza
ê°Å¸ââ° as tools executam
ê°Å¸ââ° os agentes escalam
ê°Å¸ââ° a memêÂ³ria aprende

---

**ARCKHê** êÂ· 2026-03-31

O **cêÂ³digo do Claude Code CLI vazou acidentalmente** por causa de um arquivo `.map`, e que isso revelou bastante sobre como a ferramenta funciona internamente. Segundo ele, o material mostra a arquitetura do sistema, como conversas rodam, como agentes sêÂ£o criados, como contexto e memêÂ³ria sêÂ£o gerenciados e quais recursos escondidos ainda nêÂ£o lanêÂ§ados existem. 

### Resumo 

* uma conversa funciona em ciclo: vocêÂª digita, o sistema injeta prompt/contexto/skills, chama a API, executa tools, devolve resultados ao modelo e repete atêÂ© concluir; 
* o Claude Code tem um conjunto padronizado de ferramentas com validaêÂ§êÂ£o, permissêÂµes, paralelismo e controle de interrupêÂ§êÂ£o; 
* ele cria agentes de trêÂªs formas: **standard**, **fork** e **teammate/agent mode**; 
* o gerenciamento de contexto êÂ© agressivo: remove resultados antigos de tools, leituras velhas, outputs de bash e faz compactaêÂ§êÂ£o automêÂ¡tica; 
* a memêÂ³ria êÂ© dividida em tipos como memêÂ³ria do usuêÂ¡rio, feedback, projeto e referêÂªncia, com um sistema chamado **AutoDream** para consolidar tudo; 
* a seguranêÂ§a tem vêÂ¡rias camadas: sandbox, permissêÂµes, proteêÂ§êÂµes no bash e barreiras para proteger o cêÂ³digo; 

### Recursos ê¢â¬Åsecretosê¢â¬Â que foi encontrado

* **UltraPlan**: manda o planejamento para uma sessêÂ£o remota na nuvem e depois traz de volta para aprovaêÂ§êÂ£o/execuêÂ§êÂ£o; 
* **Ultra Review**: um caêÂ§ador remoto de bugs; 
* sugestêÂµes de prompt que tentam prever sua prêÂ³xima mensagem; 
* **Magic Docs**: documentaêÂ§êÂ£o que se atualiza com novos aprendizados; 
* **Buddy System**: companheiros virtuais tipo ê¢â¬Åpetê¢â¬Â para gamificar a experiêÂªncia. 

### Ideia principal

A conclusêÂ£o êÂ©: **o vazamento expêÂµe a engenharia e a arquitetura do produto**, o que pode ajudar concorrentes, mas **o diferencial maior ainda seria o modelo em si**, nêÂ£o apenas o cêÂ³digo do CLI.

---

**ARCKHê** êÂ· 2026-03-31

https://chatgpt.com/c/69cc1504-78bc-832a-8916-4f01ab66a9cb
