# ClaudeClaw v1 - Assistente Pessoal Local

> TêÂ³pico 3359 êÂ· 7 mensagens êÂºteis de 22 totais

---

**ARCKHê** êÂ· 2026-02-27

https://youtu.be/AujrjZwrsQ4

---

**ARCKHê** êÂ· 2026-02-27

**AnêÂ¡lise Detalhada de ClaudeClaw V2 - Guia Completo, MemêÂ³ria, Habilidades ê°Å¸âÅ½ ê°Å¸Â¦Å¾
**
Este êÂ© o guia completo de como o ClaudeClaw funciona internamente e como tirar o mêÂ¡ximo proveito dele (continuaêÂ§êÂ£o da primeira publicaêÂ§êÂ£o aqui: [ClaudeClaw V1](https://www.skool.com/earlyaidopters/introducing-v1-of-claudeclaw-your-cli-assistant-via-telegram?p=be44af9c)[ ](https://www.skool.com/earlyaidopters/introducing-v1-of-claudeclaw-your-cli-assistant-via-telegram?p=be44af9c)).

Antes de mais nada, o repositêÂ³rio estêÂ¡ sendo atualizado ativamente, entêÂ£o certifique-se de acompanhêÂ¡-lo no GitHub.

ê¢â â novos comandos de barra como /respin (inicia automaticamente um novo chat com base nas suas êÂºltimas 20 interaêÂ§êÂµes)

ê¢â â IntegraêÂ§êÂ£o com o Slack adicionada com instruêÂ§êÂµes passo a passo completas no arquivo README.

Como a memêÂ³ria funciona em trêÂªs camadas:

ê¢â â Camada 1: janela de contexto normal, igual a qualquer conversa do CêÂ³digo Claude

ê¢â â Camada 2: memêÂ³ria de longo prazo em um banco de dados SQLite com degradaêÂ§êÂ£o de 2% ao dia (menciona a necessidade de aumentêÂ¡-la novamente)

ê¢â â Camada 3: suas habilidades e personalidade via [CLAUDE.md](http://claude.md/)[ ](http://claude.md/)- nêÂ£o êÂ© necessêÂ¡rio um ensaio sobre sua personalidade, trêÂªs frases sêÂ£o suficientes.

Como criar uma skill do zero usando a API do Gumroad como exemplo.
ê¢â â Deu a Claude a documentaêÂ§êÂ£o da API
ê¢â â Abriu meu navegador atravêÂ©s do Claude no Chrome
ê¢â â tokens criados
ê¢â â Configurar OAuth
ê¢â â Desenvolvi a habilidade em 15 minutos sem nenhuma intervenêÂ§êÂ£o minha.
ê¢â â Fiz o mesmo para o Gmail e o Google Agenda, fornecendo a documentaêÂ§êÂ£o bruta da API em vez de depender das integraêÂ§êÂµes limitadas do n8n/MCP.


Essa êÂ© a mudanêÂ§a de mentalidade: vocêÂª nêÂ£o estêÂ¡ mais limitado êÂ s 6 a 8 aêÂ§êÂµes que uma plataforma como n8n ou Zapier oferece.

ê¢â â Se o endpoint da API existir, vocêÂª pode criar uma skill para ele e acessêÂ¡-lo pelo Telegram.

ê°Å¸ââ https://github.com/earlyaidopters/claudeclaw

O controle remoto MCP da Anthropic complementa o ClaudeClaw, nêÂ£o o substitui.
ê¢â â O controle remoto êÂ© especêÂ­fico para a pasta do projeto; ClaudeClaw tem acesso a todo o seu computador.

---

**ARCKHê** êÂ· 2026-02-25

Aqui vai um **resumo direto do guia visual do ClaudeClaw** :

ClaudeClaw êÂ© um ê¢â¬Åbridgeê¢â¬Â (ponte) que conecta seu **Claude Code rodando no desktop** ao seu **telefone via Telegram**, usando o Agent SDK oficial. Em vez de criar um assistente separado ou usar soluêÂ§êÂµes como OpenClaw (que violavam os termos ao extrair OAuth), vocêÂª simplesmente faz seu Claude Code virar seu assistente mêÂ³vel.

A ideia central:
VocêÂª jêÂ¡ tem tudo ê¢â¬â skills, MCP servers, CLAUDE.md, memêÂ³ria, sistema de arquivos, web search e sessêÂµes persistentes.
VocêÂª sêÂ³ adiciona uma ponte de ~200 linhas.
Pronto: seu Claude Code passa a funcionar no seu bolso.

O fluxo têÂ©cnico (mostrado no diagrama):
Mensagem no Telegram ê¢â â bot recebe ê¢â â processa mêÂ­dia (voz, foto, vêÂ­deo) ê¢â â injeta memêÂ³ria relevante ê¢â â Agent SDK inicia o CLI oficial do Claude ê¢â â formata resposta ê¢â â envia de volta. Tudo em poucos segundos.

MemêÂ³ria funciona em 3 camadas:

1. Resumo de sessêÂ£o (continuidade via session ID).
2. Banco SQLite com FTS5 (memêÂ³ria semêÂ¢ntica + episêÂ³dica com decaimento).
3. InjeêÂ§êÂ£o automêÂ¡tica de contexto antes de cada resposta.

O diferencial importante:
NêÂ£o extrai token.
NêÂ£o usa API hackeada.
Chama o binêÂ¡rio oficial do Claude via SDK.
Token fica local em `~/.claude/`.

O mega prompt (900 linhas) permite gerar o sistema inteiro respondendo 4 perguntas:

* Plataforma (Telegram/Discord/iMessage)
* Voz (STT/TTS/nenhuma)
* MemêÂ³ria (full/simples/nenhuma)
* Recursos extras (scheduler, WhatsApp, vêÂ­deo, auto-start)

Setup leva cerca de 5 minutos:
Clonar repo ê¢â â rodar wizard ê¢â â npm start ê¢â â mandar mensagem no Telegram.

Mensagem final do guia:
Pare de reconstruir tudo.
Construa uma ponte.
Use seu Claude Code de qualquer lugar.
Hoje Claude Code. AmanhêÂ£ qualquer CLI de IA.

---

**ARCKHê** êÂ· 2026-02-25

êâ° um **mega-prompt para reconstruir o ClaudeClaw do zero**.

Basicamente, o arquivo  êÂ© um guia completo que:

* Define o papel do assistente como **onboarding + construtor do projeto**
* Explica o que êÂ© o ClaudeClaw (assistente que roda localmente e êÂ© controlado por Telegram/Discord/iMessage)
* Descreve todas as funcionalidades possêÂ­veis:

  * ExecuêÂ§êÂ£o do Claude Code via SDK
  * MemêÂ³ria persistente (simples ou avanêÂ§ada com FTS e decaimento)
  * Voz (STT via Groq/OpenAI, TTS via ElevenLabs)
  * AnêÂ¡lise de vêÂ­deo (Gemini)
  * Scheduler com cron
  * Ponte com WhatsApp
  * ServiêÂ§o em background (launchd/systemd)
* Especifica toda a arquitetura do sistema
* Lista a estrutura de pastas e arquivos obrigatêÂ³rios
* Define exatamente como cada arquivo deve ser implementado
* Explica o setup wizard interativo
* Inclui regras têÂ©cnicas crêÂ­ticas (ex: usar `fileURLToPath`, evitar poluir `process.env`, usar `bypassPermissions`)
* Determina a ordem de build e validaêÂ§êÂµes finais

Em resumo:

êâ° um manual têÂ©cnico detalhado que ensina um agente Claude a gerar automaticamente um clone completo do ClaudeClaw, com configuraêÂ§êÂ£o personalizada baseada nas escolhas do usuêÂ¡rio.

---

**ARCKHê** êÂ· 2026-02-25

### ê°Å¸âÂ¹ O que êÂ© o ClaudeClaw V1

* Assistente que roda **nativamente no seu computador**.
* Controlado via **Telegram**.
* Faz praticamente tudo que o OpenClaw fazia, mas local.
* Usa suas **skills globais do Claude Code** (ex: Gemini skill).

---

### ê°Å¸âÂ¹ Funcionalidades Principais

* ê°Å¸âÂ¹ Envio de **vêÂ­deos** para anêÂ¡lise (via Gemini).
* ê°Å¸Å½â¢ê¯Â¸Â Envio de **êÂ¡udios** com resposta em texto ou voz.
* ê°Å¸âÂ¼ê¯Â¸Â Envio de imagens.
* ê°Å¸âÂ GeraêÂ§êÂ£o de posts (ex: LinkedIn a partir de vêÂ­deos).
* ê°Å¸ââ¹ IntegraêÂ§êÂ£o com **Obsidian** (ex: `/todo`).
* ê°Å¸âÂ¬ Controle de **WhatsApp via Telegram** (opcional).
* ê°Å¸âÂ Multimodal completo (texto, imagem, vêÂ­deo, voz).

---

### ê°Å¸âÂ¹ Comandos Importantes

* **ConvoLife** ê¢â â mostra quanto da janela de contexto jêÂ¡ foi usada.
* **Checkpoint** ê¢â â salva o estado da conversa para reutilizar depois.
* **/todo** ê¢â â acessa tarefas do Obsidian.
* **/LinkedIn** ê¢â â transforma vêÂ­deo em post.
* Outros comandos personalizados podem ser adicionados.

---

### ê°Å¸âÂ¹ Contexto e Modelos

* Recomenda usar **Sonnet 1M tokens** para contexto estendido (pago).
* TambêÂ©m funciona com Sonnet normal ou Haiku.
* Contexto êÂ© mantido por **Session ID**.
* Checkpoint cria um ê¢â¬Åresumo compactadoê¢â¬Â para manter memêÂ³ria entre sessêÂµes.

---

### ê°Å¸âÂ¹ Voz e Processamento

* TranscriêÂ§êÂ£o via **Groq (com Q)**.
* Resposta em êÂ¡udio via **11 Labs**.
* Detecta comandos por palavras-gatilho no êÂ¡udio.

---

### ê°Å¸âÂ¹ Gemini Skill

Permite:

* GeraêÂ§êÂ£o de texto
* CompreensêÂ£o multimodal
* Outputs estruturados
* Cache de contexto
* IntegraêÂ§êÂ£o com modelos Gemini

---

### ê°Å¸âÂ¹ InstalaêÂ§êÂ£o e Onboarding

* Clone o repositêÂ³rio.
* Rode `ClaudeClaw`.
* Responda perguntas de setup (voz, vêÂ­deo, WhatsApp etc.).
* Funciona melhor no **MacOS** (Windows ainda precisa de testes).
* Pode usar autenticaêÂ§êÂ£o Claude ou API key.
* InstalaêÂ§êÂ£o via `npm install`.

---

### ê°Å¸âÂ¹ Filosofia do Projeto

* V1 ainda evoluindo.
* Criado para uso pessoal diêÂ¡rio do autor.
* CêÂ³digo aberto para melhorias e sugestêÂµes.
* Arquitetura documentada no repositêÂ³rio.

---

### ê°Å¸âÂ¹ Diferencial Principal

Tudo roda localmente, aproveitando suas prêÂ³prias skills e ferramentas jêÂ¡ configuradas, transformando o Telegram em um controle remoto do seu computador com IA multimodal.

---

**ARCKHê** êÂ· 2026-02-25

Apresentando a V1 do ClaudeClaw ê¢â¬â Seu Assistente de CLI via Telegram

O ClaudeClaw V1 chegou ê¢â¬â e êÂ© tudo o que eu queria que um assistente pessoal de IA fosse:
ê¢â â roda nativamente no seu computador
ê¢â â êÂ© totalmente controlado pelo Telegram
ê¢â â aproveita todas as suas habilidades jêÂ¡ configuradas no Claude Code e apps autenticados

Veja o que ele pode fazer (se vocêÂª tiver as skills certas):

* Enviar notas de voz e receber respostas em êÂ¡udio
* Enviar vêÂ­deos para anêÂ¡lise via Gemini
* Gerenciar sua lista de tarefas no Obsidian
* Gerar posts para o LinkedIn a partir de vêÂ­deos
* Verificar o uso da sua janela de contexto
* AtêÂ© controlar mensagens do WhatsApp pelo Telegram

A skill do Gemini êÂ© uma êÂ³tima base para cuidar de muitas dessas funêÂ§êÂµes:
https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-api-dev/SKILL.md

As demais skills podem ser quaisquer GLOBAL skills que vocêÂª configurar na sua instêÂ¢ncia do Claude Code.

O multimodal êÂ© real:
ê¢â â Enviei um vêÂ­deo meu gravando e ele entendeu exatamente o que eu estava fazendo
ê¢â â Notas de voz sêÂ£o transcritas via Groq, e as respostas voltam em êÂ¡udio usando 11 Labs
ê¢â â Imagens, vêÂ­deos e texto ê¢â¬â tudo tratado nativamente pela skill do Gemini

Dica profissional: se couber no seu orêÂ§amento, rode isso com Sonnet de 1M tokens para ter contexto estendido
ê¢â â Caso contrêÂ¡rio, o Sonnet regular ou atêÂ© mesmo o Haiku funcionam bem, jêÂ¡ que tudo roda localmente na sua mêÂ¡quina

Comandos integrados incluem:

* ConvoLife (verifica quanto resta da janela de contexto)
* Checkpoint (salva o estado da conversa para a prêÂ³xima sessêÂ£o)
* /to-do
* /LinkedIn
* e mais

O repositêÂ³rio tem um fluxo completo de onboarding (passos 1ê¢â¬â8), mas tentei deixar o mais simples possêÂ­vel:
ê¢â â clone o repositêÂ³rio ê¢â â rode o ClaudeClaw ê¢â â responda algumas perguntas de sim/nêÂ£o na configuraêÂ§êÂ£o ê¢â â e pronto, jêÂ¡ estêÂ¡ funcionando

ê°Å¸ââ https://github.com/earlyaidopters/claudeclaw

ê¢Å¡Â ê¯Â¸Â Desenvolvido e testado no MacOS ê¢â¬â usuêÂ¡rios de Windows, por favor, deem feedback
ê¢â â usem a thread deste post para relatar bugs ou solicitar funcionalidades
ê¢â â esta êÂ© a V1 e estou usando diariamente, entêÂ£o as melhorias virêÂ£o rapidamente

---

**ARCKHê** êÂ· 2026-02-25

https://chatgpt.com/c/699f6721-8f8c-8333-bd44-808651b1cca8
