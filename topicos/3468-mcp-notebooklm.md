# MCP NotebookLM

> TêÂ³pico 3468 êÂ· 16 mensagens êÂºteis de 36 totais

---

**ARCKHê** êÂ· 2026-03-01

https://youtu.be/yueY-kS1YtA

---

**ARCKHê** êÂ· 2026-03-01

**1ê¯Â¸Âê¢ÆÂ£ O modelo passa a enxergar o NotebookLM como ferramenta

**Pode chamar funêÂ§êÂµes como

list_notebooks
query_notebook
create_notebook
add_source

---

**ARCKHê** êÂ· 2026-03-01

https://github.com/PleasePrompto/notebooklm-skill

---

**ARCKHê** êÂ· 2026-03-01

**Alternative: Claude Code Skill**
**Prefer Claude Code Skills over MCP?** This server is now also available as a native Claude Code Skill with a simpler setup:

[**NotebookLM Claude Code Skill**](https://github.com/PleasePrompto/notebooklm-skill) - Clone to `~/.claude/skills` and start using immediately

**Key differences:**

**MCP Server** (this repo): Persistent sessions, works with Claude Code, Codex, Cursor, and other MCP clients
**Claude Code Skill**: Simpler setup, Python-based, stateless queries, works only with local Claude Code
Both use the same browser automation technology and provide zero-hallucination answers from your NotebookLM notebooks.

---

**ARCKHê** êÂ· 2026-03-01

Se vocêÂª estêÂ¡ perguntando **quais comandos foram usados para configurar o MCP do NotebookLM**, sêÂ£o basicamente estes:

---

## ê°Å¸âÂ¹ 1ê¯Â¸Âê¢ÆÂ£ No Claude (CLI)

Adicionar o servidor MCP do NotebookLM:

```claude mcp add notebooklm npx notebooklm-mcp@latest```

Depois, dentro do Claude:

```Log me in to NotebookLM```

(Abre o navegador para autenticar na sua conta Google.)

---

## ê°Å¸âÂ¹ 2ê¯Â¸Âê¢ÆÂ£ No Codex (CLI)

Adicionar o servidor MCP:

```codex mcp add notebooklm -- npx -y notebooklm-mcp@latest```

Depois:

```Log me in to NotebookLM```

Para verificar servidores ativos:

```/mcp```

---

## ê°Å¸âÂ¹ 3ê¯Â¸Âê¢ÆÂ£ No Anti-Gravity

NêÂ£o êÂ© via terminal direto.
VocêÂª adiciona no `mcp_config.json`:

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

## ê°Å¸âÂ¹ Comandos que o MCP expêÂµe (internamente)

Depois de conectado, o modelo pode chamar funêÂ§êÂµes como:

* `list_notebooks`
* `query_notebook`
* `create_notebook`
* `add_sources`

Esses nêÂ£o sêÂ£o digitados manualmente ê¢â¬â o modelo chama automaticamente.

---

**ARCKHê** êÂ· 2026-03-01

https://docs.cloud.google.com/mcp

---

**ARCKHê** êÂ· 2026-02-28

A forma mais ê¢â¬Ådiretaê¢â¬Â êÂ©: **vocêÂª roda o servidor MCP do NotebookLM (via `npx`) e cadastra esse servidor no cliente (AntiGravity / Claude / Codex)**. Aqui vai o passo a passo para cada um:

---

## 1) AntiGravity (IDE)

1. **Abra o painel de MCP no AntiGravity**: no painel do agente (lado direito) clique em **ê¢â¬Åê¢â¬Â¦ê¢â¬Â ê¢â â MCP Servers**. 
2. Clique em **Manage MCP Servers** e depois em **Edit configuration / View raw config** para abrir o arquivo `mcp_config.json`. 
3. Dentro de `mcp_config.json`, adicione um servidor assim (exemplo mêÂ­nimo):

```{
  "mcpServers": {
    "notebooklm": {
      "command": "npx",
      "args": ["-y", "notebooklm-mcp@latest"]
    }
  }
}```

(O AntiGravity usa exatamente esse formato `mcpServers` com `command` e `args`.) 
4) Salve e volte para o chat do agente: vocêÂª deve ver o servidor disponêÂ­vel. (O guia indica que o painel de conectores lista as tools depois de conectado.) 
5) **FaêÂ§a o login 1x**: no chat, peêÂ§a **ê¢â¬ÅLog me in to NotebookLMê¢â¬Â** ê¢â¬â abre uma janela do Chrome para autenticar. 

---

## 2) Claude (Claude Code / CLI) ê¢â¬â o mais simples

1. No terminal, rode:

```claude mcp add notebooklm npx notebooklm-mcp@latest```


2) No Claude, execute o login 1x dizendo: **ê¢â¬ÅLog me in to NotebookLMê¢â¬Â** (abre Chrome). 
3) Para conferir se estêÂ¡ conectado no app, o suporte do Claude diz que dêÂ¡ pra checar pelo **ê¢â¬Å+ê¢â¬Â ê¢â â Connectors** (mostra os MCPs e ferramentas).

> Se vocêÂª estiver usando **Claude Desktop**, a instalaêÂ§êÂ£o hoje êÂ© via **Settings ê¢â â Extensions** (inclui instalar extensêÂµes customizadas `.mcpb`). 

---

## 3) Codex (OpenAI Codex CLI)

1. No terminal:

```codex mcp add notebooklm -- npx -y notebooklm-mcp@latest```


2) Alternativa oficial: vocêÂª tambêÂ©m pode gerenciar tudo via `codex mcp ê¢â¬Â¦` e/ou editar o `~/.codex/config.toml`. 
3) No Codex, autentique 1x: **ê¢â¬ÅLog me in to NotebookLMê¢â¬Â** (abre Chrome). 
4) No TUI do Codex, use **`****/mcp****`** para ver os MCP servers ativos.

---

**ARCKHê** êÂ· 2026-02-28

# ê°Å¸Â§Â  Conceito Central

O grande insight êÂ©:

> A diferenêÂ§a entre imaginar algo e construir algo estêÂ¡ ficando cada vez menor.

Notebook LM = conhecimento estruturado
Gemini = raciocêÂ­nio avanêÂ§ado
Anti-gravity = execuêÂ§êÂ£o programêÂ¡vel

Juntos, formam um sistema de:

* Pesquisa
* EstratêÂ©gia
* AutomaêÂ§êÂ£o
* ConstruêÂ§êÂ£o de software
* ProduêÂ§êÂ£o de conteêÂºdo

---

# ê°Å¸Å½Â¯ BenefêÂ­cios Prometidos

* Economizar tempo
* Criar ativos mais rêÂ¡pido
* Construir sistemas personalizados
* Automatizar aprendizado
* Criar apresentaêÂ§êÂµes profissionais
* Gerar software sem cêÂ³digo

---

**ARCKHê** êÂ· 2026-02-28

## ê°Å¸âÂ¥ VisêÂ£o Geral

Como os novos recursos do **Notebook LM**, combinados com **Gemini** e a integraêÂ§êÂ£o com **ê¢â¬Åanti-gravityê¢â¬Â**, desbloqueiam capacidades extremamente avanêÂ§adas para:

* Criar apresentaêÂ§êÂµes
* Gerar conhecimento estruturado
* Automatizar pesquisas
* Construir software
* Usar IA como memêÂ³ria persistente (RAG)
* Criar sistemas personalizados de negêÂ³cio

---

# ê°Å¸â â¢ AtualizaêÂ§êÂµes do Notebook LM

### 1ê¯Â¸Âê¢ÆÂ£ ExportaêÂ§êÂ£o para PowerPoint editêÂ¡vel

* Agora êÂ© possêÂ­vel baixar notebooks como **PowerPoint editêÂ¡vel** (em alguns paêÂ­ses).
* Caso nêÂ£o esteja disponêÂ­vel, pode-se usar anti-gravity para converter.

### 2ê¯Â¸Âê¢ÆÂ£ EdiêÂ§êÂ£o de estilo dos slides

* DêÂ¡ para:

  * Escolher estilo (curto, padrêÂ£o ou longo)
  * Ajustar visual
  * Revisar e pedir alteraêÂ§êÂµes (cores, textos, layout)
* Pode-se usar Gemini para analisar um design (via imagem) e gerar um prompt de estilo personalizado.

---

# ê°Å¸Â¤â Gemini ê¢â¬â O Diferencial

### Principais vantagens:

* Pode conversar com **vêÂ¡rios notebooks ao mesmo tempo**
* Raciocina melhor que Notebook LM
* Permite usar **Personal Intelligence**:

  * Gmail
  * Google Drive
  * CalendêÂ¡rio
  * HistêÂ³rico

### DiferenêÂ§a importante:

| Notebook LM                       | Gemini                             |
| --------------------------------- | ---------------------------------- |
| SêÂ³ usa dados internos do notebook | Usa conhecimento global            |
| Funciona como banco RAG fechado   | Funciona como bibliotecêÂ¡rio global |

---

# ê°Å¸Å¡â¬ O Papel do Anti-Gravity

Anti-gravity permite:

* Criar notebooks automaticamente
* Extrair dados programaticamente
* Gerar:

  * êÂudio overview
  * VêÂ­deo overview
  * Slides
  * RelatêÂ³rios
  * PDFs
  * Mapas mentais
  * Flashcards
  * Quizzes
  * Tabelas
* Construir software baseado no conteêÂºdo

AlêÂ©m disso:

* ConexêÂ£o com Notebook LM êÂ© feita uma vez (autenticaêÂ§êÂ£o automêÂ¡tica).
* Permite URLs compartilhêÂ¡veis.
* Possui 29+ skills disponêÂ­veis.

---

# ê°Å¸âÂ¡ 5 Casos de Uso ê¢â¬ÅInsanosê¢â¬Â

## 1ê¯Â¸Âê¢ÆÂ£ Biblioteca Inteligente (Alexandria 2.0)

Criar mêÂºltiplos notebooks por tema:

Exemplo:

* CRO (ConversêÂ£o)
* Marketing
* RetenêÂ§êÂ£o
* EstratêÂ©gia

E depois:

* Consultar esses notebooks automaticamente ao construir apps ou projetos.

Pode servir para:

* Base de conhecimento de empresa
* RH
* InteligêÂªncia competitiva
* EstratêÂ©gia de mercado

---

## 2ê¯Â¸Âê¢ÆÂ£ Notebook como MemêÂ³ria Persistente (RAG gratuito)

Usar Notebook LM como:

* Base de memêÂ³ria para projetos
* Armazenamento de bugs, testes e melhorias
* Banco de conhecimento interno

Vantagem:

* NêÂ£o consome tokens do modelo principal
* Funciona como RAG sem precisar de Pinecone

---

## 3ê¯Â¸Âê¢ÆÂ£ ê¢â¬ÅBrain + Handsê¢â¬Â

Notebook LM = cêÂ©rebro (conhecimento estruturado)
Anti-gravity = mêÂ£os (execuêÂ§êÂ£o e software)

Exemplo:

* Empresa e-commerce de $20k/mêÂªs
* Anti-gravity puxa dados relevantes
* Cria roadmap de 90 dias personalizado
* Considera:

  * LocalizaêÂ§êÂ£o (Dubai)
  * Produto
  * Contexto pessoal
  * Pesquisa extra

---

## 4ê¯Â¸Âê¢ÆÂ£ ConstruêÂ§êÂ£o de Software AutomêÂ¡tica

Com um êÂºnico prompt, foi criado:

* PêÂ¡gina interativa
* Sliders
* Calculadora de receita
* Planejador de orêÂ§amento
* Rastreador de metas
* Checklist animado

Tudo baseado no roadmap gerado.

Ou seja:

> Ideia ê¢â â Notebook ê¢â â Sistema interativo pronto

---

## 5ê¯Â¸Âê¢ÆÂ£ ConversêÂ£o AutomêÂ¡tica para Slides

Usando uma skill especêÂ­fica:

* Notebook ê¢â â Google Slides
* Notebook ê¢â â PowerPoint
* Notebook ê¢â â PDF
* Notebook ê¢â â Web slideshow

Mesmo que o recurso ainda nêÂ£o esteja liberado oficialmente na sua conta.

---

# ê°Å¸Å½Â¨ Hack de Design

Processo:

1. Screenshot de um site bonito.
2. Enviar imagem para Gemini.
3. Pedir anêÂ¡lise de:

   * Filosofia de marca
   * Cores
   * Tipografia
   * Vibe
4. Usar isso como prompt no Notebook LM.
5. Gerar slides com aquele estilo.

Resultado: apresentaêÂ§êÂµes com identidade visual personalizada.

---

# ê°Å¸âÂ IntegraêÂ§êÂ£o com Google Drive

Agora êÂ© possêÂ­vel:

* Buscar arquivos no Drive
* Incorporar automaticamente em notebooks
* Usar documentos prêÂ³prios como fonte

---

---

**ARCKHê** êÂ· 2026-02-28

## ê°Å¸Â§Â  **Resumo rêÂ¡pido**

| Ferramenta         | FunêÂ§êÂ£o na integraêÂ§êÂ£o                                                          |
| ------------------ | ----------------------------------------------------------------------------- |
| **Notebook LM**    | Biblioteca de conhecimento/contexto                                           |
| **Anti-Gravity**   | ExecuêÂ§êÂ£o/automaêÂ§êÂ£o, construêÂ§êÂ£o de artefatos                                   |
| **Claude / Codex** | Agentes que usam o conhecimento de notebooks em respostas e geraêÂ§êÂ£o de cêÂ³digo |
| **MCP / Skills**   | Canal de comunicaêÂ§êÂ£o que possibilita o acesso entre notebooks e agentes       |

---

**ARCKHê** êÂ· 2026-02-28

Como **integrar o Notebook LM com Anti-Gravity ou com outros modelos/agentes como Claude ou Codex**:

---

## ê°Å¸Â§Â  **1. O que êÂ© necessêÂ¡rio para integrar**

A integraêÂ§êÂ£o entre Notebook LM e outras ferramentas êÂ© feita usando um **protocolo de contexto/integraêÂ§êÂ£o** (como MCP ê¢â¬â *Model Context Protocol*), que permite que outros agentes conversem diretamente com os notebooks e extraiam respostas fundamentadas nas suas notas. 
---

## ê°Å¸ââ **2. IntegraêÂ§êÂ£o com *Anti-Gravity***

### ê°Å¸Â§Â± Passos principais

1. **Tenha o Anti-Gravity instalado**

   * Crie um workspace/projeto dentro do Anti-Gravity. 

2. **Use MCP para conectar ao Notebook LM**

   * MCP êÂ© um protocolo que atua como ê¢â¬Åcontrole universalê¢â¬Â para permitir que o Anti-Gravity acesse o conhecimento dos notebooks. 

3. **InstalaêÂ§êÂ£o/configuraêÂ§êÂ£o MCP**

   * Dentro do Anti-Gravity, cole o cêÂ³digo/prompts do servidor MCP para ativar a conexêÂ£o com o Notebook LM.
   * Ao executar a configuraêÂ§êÂ£o, o navegador abre para autenticar uma vez com sua conta do Notebook LM.

4. **Resultados da integraêÂ§êÂ£o**

   * Depois de conectado, o Anti-Gravity pode **consultar vêÂ¡rios notebooks em uma mesma consulta**.
   * VocêÂª pode pedir a criaêÂ§êÂ£o de novos notebooks programaticamente e automatizar conteêÂºdos.
   * O Anti-Gravity pode **criar software, dashboards, apresentaêÂ§êÂµes e muito mais usando o conhecimento do Notebook LM**.

ê°Å¸ââ° Resumo: **Anti-Gravity usa Notebook LM como ê¢â¬Åbiblioteca de contextoê¢â¬Â e combina isso com seus recursos de execuêÂ§êÂ£o/automaêÂ§êÂ£o** ê¢â¬â o Notebook LM fornece conhecimento e o Anti-Gravity usa esse conhecimento para gerar artefatos e sistemas. 

---

## ê°Å¸Â¤â **3. IntegraêÂ§êÂ£o com Claude ou Codex**

### ê°Å¸âÅ Usando servidores MCP ou *skills*

Existem projetos e ferramentas que permitem que Claude ou Codex acessem diretamente os notebooks:

#### ê¢Åâê¯Â¸Â **MCP Server para Notebook LM**

* Instale um servidor MCP que permita que agentes como Claude, Cursor, Codex, etc., ê¢â¬Åperguntemê¢â¬Â ao Notebook LM diretamente.
* Isso elimina a necessidade de copiar/colar conteêÂºdo manualmente. 

ConfiguraêÂ§êÂ£o têÂ­pica:

```# Exemplo de comando para adicionar NotebookLM ao Claude/Codex via MCP
claude mcp add notebooklm npx notebooklm-mcp@latest
# ou para Codex:
codex mcp add notebooklm -- npx notebooklm-mcp@latest```

(O comando instala o MCP server e registra a integraêÂ§êÂ£o no agente.) 

#### ê¢Åâê¯Â¸Â **Claude Code Skill**

* Uma *skill* que permite que Claude Code interaja com o Notebook LM diretamente para respostas com citaêÂ§êÂµes.
* Isso êÂ© especialmente êÂºtil para trazer conhecimento de notebooks para **respostas de cêÂ³digo e sêÂ­nteses especêÂ­ficas**. 
---

## ê°Å¸ââ **4. Como funciona a integraêÂ§êÂ£o na prêÂ¡tica**

### ê°Å¸âÅ Fluxo têÂ­pico

1. VocêÂª **cria e preenche um notebook no Notebook LM** com documentos, links, vêÂ­deos, PDFs etc.
2. VocêÂª **conecta o Notebook LM ao Anti-Gravity ou a um agente como Claude/Codex** via MCP ou Skill.
3. O agente pode **consultar o conhecimento do notebook e responder com contexto real**, produzir cêÂ³digo, relatêÂ³rios ou gerar artefatos. 

---

## ê°Å¸Â§Â© **5. Porque essa integraêÂ§êÂ£o êÂ© êÂºtil**

ê¢Åâê¯Â¸Â **Contexto profundo e fundamentado**

* O Notebook LM jêÂ¡ prêÂ©-processa documentos e gera respostas coerentes, o que melhora a qualidade do que o Anti-Gravity ou outros agentes usam. 

ê¢Åâê¯Â¸Â **ReduêÂ§êÂ£o de custo/token**

* Em vez de carregar grandes arquivos internamente no agente, a integraêÂ§êÂ£o permite que o Notebook LM sirva como um **repositêÂ³rio de conhecimento otimizado**. 

ê¢Åâê¯Â¸Â **AutomaêÂ§êÂ£o avanêÂ§ada**

* Isso permite que vocêÂª crie **software, apresentaêÂ§êÂµes, conteêÂºdo, tarefas automatizadas e dashboards** com base no conhecimento dos notebooks.
---

---

**ARCKHê** êÂ· 2026-02-28

O **MCP do NotebookLM** (Model Context Protocol) êÂ© basicamente um **servidor intermediêÂ¡rio** que permite que outras IAs (como Claude, Codex ou ferramentas como Anti-Gravity) acessem seus notebooks de forma estruturada e automêÂ¡tica.

### ê°Å¸âÅ½ O que ele êÂ© na prêÂ¡tica

Ele funciona como uma **ponte** entre:

* ê°Å¸âÅ¡ NotebookLM (sua base de conhecimento)
* ê°Å¸Â¤â Um agente externo (Claude, Codex, etc.)

Em vez de copiar e colar conteêÂºdo, o agente faz chamadas ao servidor MCP, que:

1. Autentica na sua conta Google
2. Lista seus notebooks
3. Consulta conteêÂºdos
4. Retorna respostas fundamentadas nos documentos

---

## ê°Å¸Â§Â± Como ele funciona tecnicamente

O MCP:

* Roda como um **servidor local (Node.js / npx)**
* Usa sua sessêÂ£o Google para acessar o NotebookLM
* ExpêÂµe ê¢â¬Åferramentasê¢â¬Â como:

  * `list_notebooks`
  * `query_notebook`
  * `create_notebook`
  * `add_sources`
* O modelo (Claude, por exemplo) chama essas ferramentas automaticamente

Ou seja:

Modelo ê¢â â chama ferramenta MCP ê¢â â MCP consulta NotebookLM ê¢â â devolve resposta ê¢â â Modelo usa isso no raciocêÂ­nio.

---

## ê¢Å¡â¢ê¯Â¸Â Como instalar (exemplo com Claude)

Normalmente algo como:

```claude mcp add notebooklm npx notebooklm-mcp@latest```

Ou com Codex:

```codex mcp add notebooklm -- npx notebooklm-mcp@latest```

Depois:

* Abre navegador
* VocêÂª faz login no Google
* AutenticaêÂ§êÂ£o fica salva
* Pronto para usar

---

## ê°Å¸Â§Â  O que isso permite

Com MCP ativo vocêÂª pode dizer:

> ê¢â¬ÅConsulte meu notebook sobre CRO e gere um plano têÂ©cnico em cêÂ³digo.ê¢â¬Â

E o Claude:

* Busca no NotebookLM
* Puxa os dados estruturados
* Usa isso para gerar resposta, estratêÂ©gia ou cêÂ³digo

---

## ê°Å¸âÅ Conceito simplificado

NotebookLM = banco RAG
MCP = API informal que expêÂµe esse banco
Claude/Codex = cêÂ©rebro que usa o banco

---

**ARCKHê** êÂ· 2026-02-28

https://github.com/PleasePrompto/notebooklm-mcp

---

**ARCKHê** êÂ· 2026-02-28

https://github.com/khengyun/notebooklm-mcp/blob/main/docs/quick-setup-guide.md

---

**ARCKHê** êÂ· 2026-02-28

MCP NotebookLM

---

**ARCKHê** êÂ· 2026-02-28

https://chatgpt.com/c/69a3762c-7e10-8331-b6d6-56cc2b18d45f
