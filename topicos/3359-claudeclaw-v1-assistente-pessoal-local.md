# ClaudeClaw v1 - Assistente Pessoal Local

> TÃ³pico 3359 Â· 7 mensagens Ãºteis de 22 totais

---

**ARCKHÉ** Â· 2026-02-27

https://youtu.be/AujrjZwrsQ4

---

**ARCKHÉ** Â· 2026-02-27

**AnÃ¡lise Detalhada de ClaudeClaw V2 - Guia Completo, MemÃ³ria, Habilidades ðŸ’Ž ðŸ¦ž
**
Este Ã© o guia completo de como o ClaudeClaw funciona internamente e como tirar o mÃ¡ximo proveito dele (continuaÃ§Ã£o da primeira publicaÃ§Ã£o aqui: [ClaudeClaw V1](https://www.skool.com/earlyaidopters/introducing-v1-of-claudeclaw-your-cli-assistant-via-telegram?p=be44af9c)[ ](https://www.skool.com/earlyaidopters/introducing-v1-of-claudeclaw-your-cli-assistant-via-telegram?p=be44af9c)).

Antes de mais nada, o repositÃ³rio estÃ¡ sendo atualizado ativamente, entÃ£o certifique-se de acompanhÃ¡-lo no GitHub.

â†’ novos comandos de barra como /respin (inicia automaticamente um novo chat com base nas suas Ãºltimas 20 interaÃ§Ãµes)

â†’ IntegraÃ§Ã£o com o Slack adicionada com instruÃ§Ãµes passo a passo completas no arquivo README.

Como a memÃ³ria funciona em trÃªs camadas:

â†’ Camada 1: janela de contexto normal, igual a qualquer conversa do CÃ³digo Claude

â†’ Camada 2: memÃ³ria de longo prazo em um banco de dados SQLite com degradaÃ§Ã£o de 2% ao dia (menciona a necessidade de aumentÃ¡-la novamente)

â†’ Camada 3: suas habilidades e personalidade via [CLAUDE.md](http://claude.md/)[ ](http://claude.md/)- nÃ£o Ã© necessÃ¡rio um ensaio sobre sua personalidade, trÃªs frases sÃ£o suficientes.

Como criar uma skill do zero usando a API do Gumroad como exemplo.
â†’ Deu a Claude a documentaÃ§Ã£o da API
â†’ Abriu meu navegador atravÃ©s do Claude no Chrome
â†’ tokens criados
â†’ Configurar OAuth
â†’ Desenvolvi a habilidade em 15 minutos sem nenhuma intervenÃ§Ã£o minha.
â†’ Fiz o mesmo para o Gmail e o Google Agenda, fornecendo a documentaÃ§Ã£o bruta da API em vez de depender das integraÃ§Ãµes limitadas do n8n/MCP.


Essa Ã© a mudanÃ§a de mentalidade: vocÃª nÃ£o estÃ¡ mais limitado Ã s 6 a 8 aÃ§Ãµes que uma plataforma como n8n ou Zapier oferece.

â†’ Se o endpoint da API existir, vocÃª pode criar uma skill para ele e acessÃ¡-lo pelo Telegram.

ðŸ”— https://github.com/earlyaidopters/claudeclaw

O controle remoto MCP da Anthropic complementa o ClaudeClaw, nÃ£o o substitui.
â†’ O controle remoto Ã© especÃ­fico para a pasta do projeto; ClaudeClaw tem acesso a todo o seu computador.

---

**ARCKHÉ** Â· 2026-02-25

Aqui vai um **resumo direto do guia visual do ClaudeClaw** :

ClaudeClaw Ã© um â€œbridgeâ€ (ponte) que conecta seu **Claude Code rodando no desktop** ao seu **telefone via Telegram**, usando o Agent SDK oficial. Em vez de criar um assistente separado ou usar soluÃ§Ãµes como OpenClaw (que violavam os termos ao extrair OAuth), vocÃª simplesmente faz seu Claude Code virar seu assistente mÃ³vel.

A ideia central:
VocÃª jÃ¡ tem tudo â€” skills, MCP servers, CLAUDE.md, memÃ³ria, sistema de arquivos, web search e sessÃµes persistentes.
VocÃª sÃ³ adiciona uma ponte de ~200 linhas.
Pronto: seu Claude Code passa a funcionar no seu bolso.

O fluxo tÃ©cnico (mostrado no diagrama):
Mensagem no Telegram â†’ bot recebe â†’ processa mÃ­dia (voz, foto, vÃ­deo) â†’ injeta memÃ³ria relevante â†’ Agent SDK inicia o CLI oficial do Claude â†’ formata resposta â†’ envia de volta. Tudo em poucos segundos.

MemÃ³ria funciona em 3 camadas:

1. Resumo de sessÃ£o (continuidade via session ID).
2. Banco SQLite com FTS5 (memÃ³ria semÃ¢ntica + episÃ³dica com decaimento).
3. InjeÃ§Ã£o automÃ¡tica de contexto antes de cada resposta.

O diferencial importante:
NÃ£o extrai token.
NÃ£o usa API hackeada.
Chama o binÃ¡rio oficial do Claude via SDK.
Token fica local em `~/.claude/`.

O mega prompt (900 linhas) permite gerar o sistema inteiro respondendo 4 perguntas:

* Plataforma (Telegram/Discord/iMessage)
* Voz (STT/TTS/nenhuma)
* MemÃ³ria (full/simples/nenhuma)
* Recursos extras (scheduler, WhatsApp, vÃ­deo, auto-start)

Setup leva cerca de 5 minutos:
Clonar repo â†’ rodar wizard â†’ npm start â†’ mandar mensagem no Telegram.

Mensagem final do guia:
Pare de reconstruir tudo.
Construa uma ponte.
Use seu Claude Code de qualquer lugar.
Hoje Claude Code. AmanhÃ£ qualquer CLI de IA.

---

**ARCKHÉ** Â· 2026-02-25

Ã‰ um **mega-prompt para reconstruir o ClaudeClaw do zero**.

Basicamente, o arquivo  Ã© um guia completo que:

* Define o papel do assistente como **onboarding + construtor do projeto**
* Explica o que Ã© o ClaudeClaw (assistente que roda localmente e Ã© controlado por Telegram/Discord/iMessage)
* Descreve todas as funcionalidades possÃ­veis:

  * ExecuÃ§Ã£o do Claude Code via SDK
  * MemÃ³ria persistente (simples ou avanÃ§ada com FTS e decaimento)
  * Voz (STT via Groq/OpenAI, TTS via ElevenLabs)
  * AnÃ¡lise de vÃ­deo (Gemini)
  * Scheduler com cron
  * Ponte com WhatsApp
  * ServiÃ§o em background (launchd/systemd)
* Especifica toda a arquitetura do sistema
* Lista a estrutura de pastas e arquivos obrigatÃ³rios
* Define exatamente como cada arquivo deve ser implementado
* Explica o setup wizard interativo
* Inclui regras tÃ©cnicas crÃ­ticas (ex: usar `fileURLToPath`, evitar poluir `process.env`, usar `bypassPermissions`)
* Determina a ordem de build e validaÃ§Ãµes finais

Em resumo:

Ã‰ um manual tÃ©cnico detalhado que ensina um agente Claude a gerar automaticamente um clone completo do ClaudeClaw, com configuraÃ§Ã£o personalizada baseada nas escolhas do usuÃ¡rio.

---

**ARCKHÉ** Â· 2026-02-25

### ðŸ”¹ O que Ã© o ClaudeClaw V1

* Assistente que roda **nativamente no seu computador**.
* Controlado via **Telegram**.
* Faz praticamente tudo que o OpenClaw fazia, mas local.
* Usa suas **skills globais do Claude Code** (ex: Gemini skill).

---

### ðŸ”¹ Funcionalidades Principais

* ðŸ“¹ Envio de **vÃ­deos** para anÃ¡lise (via Gemini).
* ðŸŽ™ï¸ Envio de **Ã¡udios** com resposta em texto ou voz.
* ðŸ–¼ï¸ Envio de imagens.
* ðŸ“ GeraÃ§Ã£o de posts (ex: LinkedIn a partir de vÃ­deos).
* ðŸ“‹ IntegraÃ§Ã£o com **Obsidian** (ex: `/todo`).
* ðŸ’¬ Controle de **WhatsApp via Telegram** (opcional).
* ðŸ” Multimodal completo (texto, imagem, vÃ­deo, voz).

---

### ðŸ”¹ Comandos Importantes

* **ConvoLife** â†’ mostra quanto da janela de contexto jÃ¡ foi usada.
* **Checkpoint** â†’ salva o estado da conversa para reutilizar depois.
* **/todo** â†’ acessa tarefas do Obsidian.
* **/LinkedIn** â†’ transforma vÃ­deo em post.
* Outros comandos personalizados podem ser adicionados.

---

### ðŸ”¹ Contexto e Modelos

* Recomenda usar **Sonnet 1M tokens** para contexto estendido (pago).
* TambÃ©m funciona com Sonnet normal ou Haiku.
* Contexto Ã© mantido por **Session ID**.
* Checkpoint cria um â€œresumo compactadoâ€ para manter memÃ³ria entre sessÃµes.

---

### ðŸ”¹ Voz e Processamento

* TranscriÃ§Ã£o via **Groq (com Q)**.
* Resposta em Ã¡udio via **11 Labs**.
* Detecta comandos por palavras-gatilho no Ã¡udio.

---

### ðŸ”¹ Gemini Skill

Permite:

* GeraÃ§Ã£o de texto
* CompreensÃ£o multimodal
* Outputs estruturados
* Cache de contexto
* IntegraÃ§Ã£o com modelos Gemini

---

### ðŸ”¹ InstalaÃ§Ã£o e Onboarding

* Clone o repositÃ³rio.
* Rode `ClaudeClaw`.
* Responda perguntas de setup (voz, vÃ­deo, WhatsApp etc.).
* Funciona melhor no **MacOS** (Windows ainda precisa de testes).
* Pode usar autenticaÃ§Ã£o Claude ou API key.
* InstalaÃ§Ã£o via `npm install`.

---

### ðŸ”¹ Filosofia do Projeto

* V1 ainda evoluindo.
* Criado para uso pessoal diÃ¡rio do autor.
* CÃ³digo aberto para melhorias e sugestÃµes.
* Arquitetura documentada no repositÃ³rio.

---

### ðŸ”¹ Diferencial Principal

Tudo roda localmente, aproveitando suas prÃ³prias skills e ferramentas jÃ¡ configuradas, transformando o Telegram em um controle remoto do seu computador com IA multimodal.

---

**ARCKHÉ** Â· 2026-02-25

Apresentando a V1 do ClaudeClaw â€“ Seu Assistente de CLI via Telegram

O ClaudeClaw V1 chegou â€” e Ã© tudo o que eu queria que um assistente pessoal de IA fosse:
â†’ roda nativamente no seu computador
â†’ Ã© totalmente controlado pelo Telegram
â†’ aproveita todas as suas habilidades jÃ¡ configuradas no Claude Code e apps autenticados

Veja o que ele pode fazer (se vocÃª tiver as skills certas):

* Enviar notas de voz e receber respostas em Ã¡udio
* Enviar vÃ­deos para anÃ¡lise via Gemini
* Gerenciar sua lista de tarefas no Obsidian
* Gerar posts para o LinkedIn a partir de vÃ­deos
* Verificar o uso da sua janela de contexto
* AtÃ© controlar mensagens do WhatsApp pelo Telegram

A skill do Gemini Ã© uma Ã³tima base para cuidar de muitas dessas funÃ§Ãµes:
https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-api-dev/SKILL.md

As demais skills podem ser quaisquer GLOBAL skills que vocÃª configurar na sua instÃ¢ncia do Claude Code.

O multimodal Ã© real:
â†’ Enviei um vÃ­deo meu gravando e ele entendeu exatamente o que eu estava fazendo
â†’ Notas de voz sÃ£o transcritas via Groq, e as respostas voltam em Ã¡udio usando 11 Labs
â†’ Imagens, vÃ­deos e texto â€” tudo tratado nativamente pela skill do Gemini

Dica profissional: se couber no seu orÃ§amento, rode isso com Sonnet de 1M tokens para ter contexto estendido
â†’ Caso contrÃ¡rio, o Sonnet regular ou atÃ© mesmo o Haiku funcionam bem, jÃ¡ que tudo roda localmente na sua mÃ¡quina

Comandos integrados incluem:

* ConvoLife (verifica quanto resta da janela de contexto)
* Checkpoint (salva o estado da conversa para a prÃ³xima sessÃ£o)
* /to-do
* /LinkedIn
* e mais

O repositÃ³rio tem um fluxo completo de onboarding (passos 1â€“8), mas tentei deixar o mais simples possÃ­vel:
â†’ clone o repositÃ³rio â†’ rode o ClaudeClaw â†’ responda algumas perguntas de sim/nÃ£o na configuraÃ§Ã£o â†’ e pronto, jÃ¡ estÃ¡ funcionando

ðŸ”— https://github.com/earlyaidopters/claudeclaw

âš ï¸ Desenvolvido e testado no MacOS â€” usuÃ¡rios de Windows, por favor, deem feedback
â†’ usem a thread deste post para relatar bugs ou solicitar funcionalidades
â†’ esta Ã© a V1 e estou usando diariamente, entÃ£o as melhorias virÃ£o rapidamente

---

**ARCKHÉ** Â· 2026-02-25

https://chatgpt.com/c/699f6721-8f8c-8333-bd44-808651b1cca8
