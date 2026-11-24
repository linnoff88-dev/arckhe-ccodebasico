# MCP NotebookLM

> TÃ³pico 3468 Â· 16 mensagens Ãºteis de 36 totais

---

**ARCKHÉ** Â· 2026-03-01

https://youtu.be/yueY-kS1YtA

---

**ARCKHÉ** Â· 2026-03-01

**1ï¸âƒ£ O modelo passa a enxergar o NotebookLM como ferramenta

**Pode chamar funÃ§Ãµes como

list_notebooks
query_notebook
create_notebook
add_source

---

**ARCKHÉ** Â· 2026-03-01

https://github.com/PleasePrompto/notebooklm-skill

---

**ARCKHÉ** Â· 2026-03-01

**Alternative: Claude Code Skill**
**Prefer Claude Code Skills over MCP?** This server is now also available as a native Claude Code Skill with a simpler setup:

[**NotebookLM Claude Code Skill**](https://github.com/PleasePrompto/notebooklm-skill) - Clone to `~/.claude/skills` and start using immediately

**Key differences:**

**MCP Server** (this repo): Persistent sessions, works with Claude Code, Codex, Cursor, and other MCP clients
**Claude Code Skill**: Simpler setup, Python-based, stateless queries, works only with local Claude Code
Both use the same browser automation technology and provide zero-hallucination answers from your NotebookLM notebooks.

---

**ARCKHÉ** Â· 2026-03-01

Se vocÃª estÃ¡ perguntando **quais comandos foram usados para configurar o MCP do NotebookLM**, sÃ£o basicamente estes:

---

## ðŸ”¹ 1ï¸âƒ£ No Claude (CLI)

Adicionar o servidor MCP do NotebookLM:

```claude mcp add notebooklm npx notebooklm-mcp@latest```

Depois, dentro do Claude:

```Log me in to NotebookLM```

(Abre o navegador para autenticar na sua conta Google.)

---

## ðŸ”¹ 2ï¸âƒ£ No Codex (CLI)

Adicionar o servidor MCP:

```codex mcp add notebooklm -- npx -y notebooklm-mcp@latest```

Depois:

```Log me in to NotebookLM```

Para verificar servidores ativos:

```/mcp```

---

## ðŸ”¹ 3ï¸âƒ£ No Anti-Gravity

NÃ£o Ã© via terminal direto.
VocÃª adiciona no `mcp_config.json`:

```{
  "mcpServers": {
    "notebooklm": {
      "command": "npx",
      "args": ["-y", "notebooklm-mcp@latest"]
    }
  }
}```

Depois, no chat do agente:

```Log me in to NotebookLM```

---

## ðŸ”¹ Comandos que o MCP expÃµe (internamente)

Depois de conectado, o modelo pode chamar funÃ§Ãµes como:

* `list_notebooks`
* `query_notebook`
* `create_notebook`
* `add_sources`

Esses nÃ£o sÃ£o digitados manualmente â€” o modelo chama automaticamente.

---

**ARCKHÉ** Â· 2026-03-01

https://docs.cloud.google.com/mcp

---

**ARCKHÉ** Â· 2026-02-28

A forma mais â€œdiretaâ€ Ã©: **vocÃª roda o servidor MCP do NotebookLM (via `npx`) e cadastra esse servidor no cliente (AntiGravity / Claude / Codex)**. Aqui vai o passo a passo para cada um:

---

## 1) AntiGravity (IDE)

1. **Abra o painel de MCP no AntiGravity**: no painel do agente (lado direito) clique em **â€œâ€¦â€ â†’ MCP Servers**. 
2. Clique em **Manage MCP Servers** e depois em **Edit configuration / View raw config** para abrir o arquivo `mcp_config.json`. 
3. Dentro de `mcp_config.json`, adicione um servidor assim (exemplo mÃ­nimo):

```{
  "mcpServers": {
    "notebooklm": {
      "command": "npx",
      "args": ["-y", "notebooklm-mcp@latest"]
    }
  }
}```

(O AntiGravity usa exatamente esse formato `mcpServers` com `command` e `args`.) 
4) Salve e volte para o chat do agente: vocÃª deve ver o servidor disponÃ­vel. (O guia indica que o painel de conectores lista as tools depois de conectado.) 
5) **FaÃ§a o login 1x**: no chat, peÃ§a **â€œLog me in to NotebookLMâ€** â€” abre uma janela do Chrome para autenticar. 

---

## 2) Claude (Claude Code / CLI) â€” o mais simples

1. No terminal, rode:

```claude mcp add notebooklm npx notebooklm-mcp@latest```


2) No Claude, execute o login 1x dizendo: **â€œLog me in to NotebookLMâ€** (abre Chrome). 
3) Para conferir se estÃ¡ conectado no app, o suporte do Claude diz que dÃ¡ pra checar pelo **â€œ+â€ â†’ Connectors** (mostra os MCPs e ferramentas).

> Se vocÃª estiver usando **Claude Desktop**, a instalaÃ§Ã£o hoje Ã© via **Settings â†’ Extensions** (inclui instalar extensÃµes customizadas `.mcpb`). 

---

## 3) Codex (OpenAI Codex CLI)

1. No terminal:

```codex mcp add notebooklm -- npx -y notebooklm-mcp@latest```


2) Alternativa oficial: vocÃª tambÃ©m pode gerenciar tudo via `codex mcp â€¦` e/ou editar o `~/.codex/config.toml`. 
3) No Codex, autentique 1x: **â€œLog me in to NotebookLMâ€** (abre Chrome). 
4) No TUI do Codex, use **`****/mcp****`** para ver os MCP servers ativos.

---

**ARCKHÉ** Â· 2026-02-28

# ðŸ§  Conceito Central

O grande insight Ã©:

> A diferenÃ§a entre imaginar algo e construir algo estÃ¡ ficando cada vez menor.

Notebook LM = conhecimento estruturado
Gemini = raciocÃ­nio avanÃ§ado
Anti-gravity = execuÃ§Ã£o programÃ¡vel

Juntos, formam um sistema de:

* Pesquisa
* EstratÃ©gia
* AutomaÃ§Ã£o
* ConstruÃ§Ã£o de software
* ProduÃ§Ã£o de conteÃºdo

---

# ðŸŽ¯ BenefÃ­cios Prometidos

* Economizar tempo
* Criar ativos mais rÃ¡pido
* Construir sistemas personalizados
* Automatizar aprendizado
* Criar apresentaÃ§Ãµes profissionais
* Gerar software sem cÃ³digo

---

**ARCKHÉ** Â· 2026-02-28

## ðŸ”¥ VisÃ£o Geral

Como os novos recursos do **Notebook LM**, combinados com **Gemini** e a integraÃ§Ã£o com **â€œanti-gravityâ€**, desbloqueiam capacidades extremamente avanÃ§adas para:

* Criar apresentaÃ§Ãµes
* Gerar conhecimento estruturado
* Automatizar pesquisas
* Construir software
* Usar IA como memÃ³ria persistente (RAG)
* Criar sistemas personalizados de negÃ³cio

---

# ðŸ†• AtualizaÃ§Ãµes do Notebook LM

### 1ï¸âƒ£ ExportaÃ§Ã£o para PowerPoint editÃ¡vel

* Agora Ã© possÃ­vel baixar notebooks como **PowerPoint editÃ¡vel** (em alguns paÃ­ses).
* Caso nÃ£o esteja disponÃ­vel, pode-se usar anti-gravity para converter.

### 2ï¸âƒ£ EdiÃ§Ã£o de estilo dos slides

* DÃ¡ para:

  * Escolher estilo (curto, padrÃ£o ou longo)
  * Ajustar visual
  * Revisar e pedir alteraÃ§Ãµes (cores, textos, layout)
* Pode-se usar Gemini para analisar um design (via imagem) e gerar um prompt de estilo personalizado.

---

# ðŸ¤– Gemini â€“ O Diferencial

### Principais vantagens:

* Pode conversar com **vÃ¡rios notebooks ao mesmo tempo**
* Raciocina melhor que Notebook LM
* Permite usar **Personal Intelligence**:

  * Gmail
  * Google Drive
  * CalendÃ¡rio
  * HistÃ³rico

### DiferenÃ§a importante:

| Notebook LM                       | Gemini                             |
| --------------------------------- | ---------------------------------- |
| SÃ³ usa dados internos do notebook | Usa conhecimento global            |
| Funciona como banco RAG fechado   | Funciona como bibliotecÃ¡rio global |

---

# ðŸš€ O Papel do Anti-Gravity

Anti-gravity permite:

* Criar notebooks automaticamente
* Extrair dados programaticamente
* Gerar:

  * Ãudio overview
  * VÃ­deo overview
  * Slides
  * RelatÃ³rios
  * PDFs
  * Mapas mentais
  * Flashcards
  * Quizzes
  * Tabelas
* Construir software baseado no conteÃºdo

AlÃ©m disso:

* ConexÃ£o com Notebook LM Ã© feita uma vez (autenticaÃ§Ã£o automÃ¡tica).
* Permite URLs compartilhÃ¡veis.
* Possui 29+ skills disponÃ­veis.

---

# ðŸ’¡ 5 Casos de Uso â€œInsanosâ€

## 1ï¸âƒ£ Biblioteca Inteligente (Alexandria 2.0)

Criar mÃºltiplos notebooks por tema:

Exemplo:

* CRO (ConversÃ£o)
* Marketing
* RetenÃ§Ã£o
* EstratÃ©gia

E depois:

* Consultar esses notebooks automaticamente ao construir apps ou projetos.

Pode servir para:

* Base de conhecimento de empresa
* RH
* InteligÃªncia competitiva
* EstratÃ©gia de mercado

---

## 2ï¸âƒ£ Notebook como MemÃ³ria Persistente (RAG gratuito)

Usar Notebook LM como:

* Base de memÃ³ria para projetos
* Armazenamento de bugs, testes e melhorias
* Banco de conhecimento interno

Vantagem:

* NÃ£o consome tokens do modelo principal
* Funciona como RAG sem precisar de Pinecone

---

## 3ï¸âƒ£ â€œBrain + Handsâ€

Notebook LM = cÃ©rebro (conhecimento estruturado)
Anti-gravity = mÃ£os (execuÃ§Ã£o e software)

Exemplo:

* Empresa e-commerce de $20k/mÃªs
* Anti-gravity puxa dados relevantes
* Cria roadmap de 90 dias personalizado
* Considera:

  * LocalizaÃ§Ã£o (Dubai)
  * Produto
  * Contexto pessoal
  * Pesquisa extra

---

## 4ï¸âƒ£ ConstruÃ§Ã£o de Software AutomÃ¡tica

Com um Ãºnico prompt, foi criado:

* PÃ¡gina interativa
* Sliders
* Calculadora de receita
* Planejador de orÃ§amento
* Rastreador de metas
* Checklist animado

Tudo baseado no roadmap gerado.

Ou seja:

> Ideia â†’ Notebook â†’ Sistema interativo pronto

---

## 5ï¸âƒ£ ConversÃ£o AutomÃ¡tica para Slides

Usando uma skill especÃ­fica:

* Notebook â†’ Google Slides
* Notebook â†’ PowerPoint
* Notebook â†’ PDF
* Notebook â†’ Web slideshow

Mesmo que o recurso ainda nÃ£o esteja liberado oficialmente na sua conta.

---

# ðŸŽ¨ Hack de Design

Processo:

1. Screenshot de um site bonito.
2. Enviar imagem para Gemini.
3. Pedir anÃ¡lise de:

   * Filosofia de marca
   * Cores
   * Tipografia
   * Vibe
4. Usar isso como prompt no Notebook LM.
5. Gerar slides com aquele estilo.

Resultado: apresentaÃ§Ãµes com identidade visual personalizada.

---

# ðŸ” IntegraÃ§Ã£o com Google Drive

Agora Ã© possÃ­vel:

* Buscar arquivos no Drive
* Incorporar automaticamente em notebooks
* Usar documentos prÃ³prios como fonte

---

---

**ARCKHÉ** Â· 2026-02-28

## ðŸ§  **Resumo rÃ¡pido**

| Ferramenta         | FunÃ§Ã£o na integraÃ§Ã£o                                                          |
| ------------------ | ----------------------------------------------------------------------------- |
| **Notebook LM**    | Biblioteca de conhecimento/contexto                                           |
| **Anti-Gravity**   | ExecuÃ§Ã£o/automaÃ§Ã£o, construÃ§Ã£o de artefatos                                   |
| **Claude / Codex** | Agentes que usam o conhecimento de notebooks em respostas e geraÃ§Ã£o de cÃ³digo |
| **MCP / Skills**   | Canal de comunicaÃ§Ã£o que possibilita o acesso entre notebooks e agentes       |

---

**ARCKHÉ** Â· 2026-02-28

Como **integrar o Notebook LM com Anti-Gravity ou com outros modelos/agentes como Claude ou Codex**:

---

## ðŸ§  **1. O que Ã© necessÃ¡rio para integrar**

A integraÃ§Ã£o entre Notebook LM e outras ferramentas Ã© feita usando um **protocolo de contexto/integraÃ§Ã£o** (como MCP â€” *Model Context Protocol*), que permite que outros agentes conversem diretamente com os notebooks e extraiam respostas fundamentadas nas suas notas. 
---

## ðŸ”— **2. IntegraÃ§Ã£o com *Anti-Gravity***

### ðŸ§± Passos principais

1. **Tenha o Anti-Gravity instalado**

   * Crie um workspace/projeto dentro do Anti-Gravity. 

2. **Use MCP para conectar ao Notebook LM**

   * MCP Ã© um protocolo que atua como â€œcontrole universalâ€ para permitir que o Anti-Gravity acesse o conhecimento dos notebooks. 

3. **InstalaÃ§Ã£o/configuraÃ§Ã£o MCP**

   * Dentro do Anti-Gravity, cole o cÃ³digo/prompts do servidor MCP para ativar a conexÃ£o com o Notebook LM.
   * Ao executar a configuraÃ§Ã£o, o navegador abre para autenticar uma vez com sua conta do Notebook LM.

4. **Resultados da integraÃ§Ã£o**

   * Depois de conectado, o Anti-Gravity pode **consultar vÃ¡rios notebooks em uma mesma consulta**.
   * VocÃª pode pedir a criaÃ§Ã£o de novos notebooks programaticamente e automatizar conteÃºdos.
   * O Anti-Gravity pode **criar software, dashboards, apresentaÃ§Ãµes e muito mais usando o conhecimento do Notebook LM**.

ðŸ‘‰ Resumo: **Anti-Gravity usa Notebook LM como â€œbiblioteca de contextoâ€ e combina isso com seus recursos de execuÃ§Ã£o/automaÃ§Ã£o** â€” o Notebook LM fornece conhecimento e o Anti-Gravity usa esse conhecimento para gerar artefatos e sistemas. 

---

## ðŸ¤– **3. IntegraÃ§Ã£o com Claude ou Codex**

### ðŸ“Œ Usando servidores MCP ou *skills*

Existem projetos e ferramentas que permitem que Claude ou Codex acessem diretamente os notebooks:

#### âœ”ï¸ **MCP Server para Notebook LM**

* Instale um servidor MCP que permita que agentes como Claude, Cursor, Codex, etc., â€œperguntemâ€ ao Notebook LM diretamente.
* Isso elimina a necessidade de copiar/colar conteÃºdo manualmente. 

ConfiguraÃ§Ã£o tÃ­pica:

```# Exemplo de comando para adicionar NotebookLM ao Claude/Codex via MCP
claude mcp add notebooklm npx notebooklm-mcp@latest
# ou para Codex:
codex mcp add notebooklm -- npx notebooklm-mcp@latest```

(O comando instala o MCP server e registra a integraÃ§Ã£o no agente.) 

#### âœ”ï¸ **Claude Code Skill**

* Uma *skill* que permite que Claude Code interaja com o Notebook LM diretamente para respostas com citaÃ§Ãµes.
* Isso Ã© especialmente Ãºtil para trazer conhecimento de notebooks para **respostas de cÃ³digo e sÃ­nteses especÃ­ficas**. 
---

## ðŸ”„ **4. Como funciona a integraÃ§Ã£o na prÃ¡tica**

### ðŸ“Œ Fluxo tÃ­pico

1. VocÃª **cria e preenche um notebook no Notebook LM** com documentos, links, vÃ­deos, PDFs etc.
2. VocÃª **conecta o Notebook LM ao Anti-Gravity ou a um agente como Claude/Codex** via MCP ou Skill.
3. O agente pode **consultar o conhecimento do notebook e responder com contexto real**, produzir cÃ³digo, relatÃ³rios ou gerar artefatos. 

---

## ðŸ§© **5. Porque essa integraÃ§Ã£o Ã© Ãºtil**

âœ”ï¸ **Contexto profundo e fundamentado**

* O Notebook LM jÃ¡ prÃ©-processa documentos e gera respostas coerentes, o que melhora a qualidade do que o Anti-Gravity ou outros agentes usam. 

âœ”ï¸ **ReduÃ§Ã£o de custo/token**

* Em vez de carregar grandes arquivos internamente no agente, a integraÃ§Ã£o permite que o Notebook LM sirva como um **repositÃ³rio de conhecimento otimizado**. 

âœ”ï¸ **AutomaÃ§Ã£o avanÃ§ada**

* Isso permite que vocÃª crie **software, apresentaÃ§Ãµes, conteÃºdo, tarefas automatizadas e dashboards** com base no conhecimento dos notebooks.
---

---

**ARCKHÉ** Â· 2026-02-28

O **MCP do NotebookLM** (Model Context Protocol) Ã© basicamente um **servidor intermediÃ¡rio** que permite que outras IAs (como Claude, Codex ou ferramentas como Anti-Gravity) acessem seus notebooks de forma estruturada e automÃ¡tica.

### ðŸ”Ž O que ele Ã© na prÃ¡tica

Ele funciona como uma **ponte** entre:

* ðŸ“š NotebookLM (sua base de conhecimento)
* ðŸ¤– Um agente externo (Claude, Codex, etc.)

Em vez de copiar e colar conteÃºdo, o agente faz chamadas ao servidor MCP, que:

1. Autentica na sua conta Google
2. Lista seus notebooks
3. Consulta conteÃºdos
4. Retorna respostas fundamentadas nos documentos

---

## ðŸ§± Como ele funciona tecnicamente

O MCP:

* Roda como um **servidor local (Node.js / npx)**
* Usa sua sessÃ£o Google para acessar o NotebookLM
* ExpÃµe â€œferramentasâ€ como:

  * `list_notebooks`
  * `query_notebook`
  * `create_notebook`
  * `add_sources`
* O modelo (Claude, por exemplo) chama essas ferramentas automaticamente

Ou seja:

Modelo â†’ chama ferramenta MCP â†’ MCP consulta NotebookLM â†’ devolve resposta â†’ Modelo usa isso no raciocÃ­nio.

---

## âš™ï¸ Como instalar (exemplo com Claude)

Normalmente algo como:

```claude mcp add notebooklm npx notebooklm-mcp@latest```

Ou com Codex:

```codex mcp add notebooklm -- npx notebooklm-mcp@latest```

Depois:

* Abre navegador
* VocÃª faz login no Google
* AutenticaÃ§Ã£o fica salva
* Pronto para usar

---

## ðŸ§  O que isso permite

Com MCP ativo vocÃª pode dizer:

> â€œConsulte meu notebook sobre CRO e gere um plano tÃ©cnico em cÃ³digo.â€

E o Claude:

* Busca no NotebookLM
* Puxa os dados estruturados
* Usa isso para gerar resposta, estratÃ©gia ou cÃ³digo

---

## ðŸ“Œ Conceito simplificado

NotebookLM = banco RAG
MCP = API informal que expÃµe esse banco
Claude/Codex = cÃ©rebro que usa o banco

---

**ARCKHÉ** Â· 2026-02-28

https://github.com/PleasePrompto/notebooklm-mcp

---

**ARCKHÉ** Â· 2026-02-28

https://github.com/khengyun/notebooklm-mcp/blob/main/docs/quick-setup-guide.md

---

**ARCKHÉ** Â· 2026-02-28

MCP NotebookLM

---

**ARCKHÉ** Â· 2026-02-28

https://chatgpt.com/c/69a3762c-7e10-8331-b6d6-56cc2b18d45f
