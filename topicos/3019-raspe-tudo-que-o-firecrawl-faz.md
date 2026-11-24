# Raspe tudo Que o Firecrawl Faz

> TÃ³pico 3019 Â· 10 mensagens Ãºteis de 24 totais

---

**ARCKHÉ** Â· 2026-02-13

No final, o objetivo de tudo isso Ã© **transformar qualquer site da internet** 

# ðŸŽ¯ Objetivo TÃ©cnico

Converter sites em:

* ðŸ“„ Texto limpo (Markdown)
* ðŸ“Š Dados estruturados (CSV / JSON)
* ðŸ—º Estrutura completa do site (Map)
* ðŸ–¼ Screenshots
* ðŸŽ¨ InformaÃ§Ãµes de branding
* ðŸ§  ConteÃºdo pronto para alimentar LLMs

Ou seja: transformar pÃ¡ginas desorganizadas da web em **dados organizados e prontos para uso inteligente**.

---

# ðŸ§  Objetivo EstratÃ©gico

Substituir isso:

> Configurar APIs manualmente
> Criar automaÃ§Ãµes complexas
> Lidar com mÃºltiplos endpoints
> Construir scrapers do zero

Por isso:

> Linguagem natural
> Claude decide as ferramentas
> Fluxo agentivo
> ExecuÃ§Ã£o automÃ¡tica

---

# ðŸ’¼ Objetivo PrÃ¡tico (AplicaÃ§Ãµes Reais)

VocÃª pode usar isso para:

* Criar bancos de dados a partir de sites
* Gerar datasets para treinar modelos
* Monitorar concorrentes
* Extrair produtos para e-commerce
* Coletar leads
* Analisar branding
* Construir RAG (Retrieval-Augmented Generation)
* Criar ferramentas SaaS baseadas em dados pÃºblicos

---

# ðŸš€ Objetivo Maior

Transformar a web inteira em:

> ðŸ”¹ Fonte estruturada de dados
> ðŸ”¹ Base para automaÃ§Ã£o inteligente
> ðŸ”¹ Infraestrutura para negÃ³cios com IA

Em vez de ver sites como pÃ¡ginas estÃ¡ticas, vocÃª passa a ver como:

> APIs prontas esperando para serem usadas.

---

# ðŸ§© Resumo Final

O objetivo nÃ£o Ã© sÃ³ fazer scraping.

O objetivo Ã©:

> Criar um sistema onde vocÃª pede o resultado em linguagem natural
> E a IA descobre como chegar lÃ¡ sozinha.

Isso Ã© o verdadeiro ganho.

QUALIFICAR NICHO

---

**ARCKHÉ** Â· 2026-02-13

Aqui estÃ£o os **principais hacks estratÃ©gicos** usados (e implÃ­citos) no processo para extrair o mÃ¡ximo do Claude Code + Firecrawl:

---

# ðŸ”¥ 1ï¸âƒ£ NÃ£o diga qual ferramenta usar

**Hack:** nunca diga â€œuse scrapeâ€ ou â€œuse mapâ€.

SÃ³ diga o resultado final desejado.

Exemplo bom:

```I want all job listings from this website as structured data in CSV format.```

Deixe o Claude decidir:

* Scrape â†’ Map â†’ Crawl â†’ Extract
  Isso ativa o fluxo agentivo.

---

# ðŸ”¥ 2ï¸âƒ£ Use Plan Mode para tarefas grandes

Para sites com paginaÃ§Ã£o ou muitas URLs:

```Create a plan before executing.```

Isso faz o Claude:

* Entender a estrutura
* Perguntar o que extrair
* Definir estratÃ©gia antes de gastar crÃ©ditos

---

# ðŸ”¥ 3ï¸âƒ£ Limite o volume primeiro

Antes de extrair 1.700 itens, diga:

```Start with 50 results as a test.```

Hack de economia:

* Testa estrutura
* Evita gastar crÃ©ditos desnecessÃ¡rios
* Ajusta campos antes de escalar

---

# ðŸ”¥ 4ï¸âƒ£ Sempre peÃ§a saÃ­da estruturada explÃ­cita

Em vez de:

```Get all jobs.```

Use:

```Return the results as structured data in CSV format with these fields:
title, company, location, salary, description, apply_url.```

Isso forÃ§a Extract corretamente.

---

# ðŸ”¥ 5ï¸âƒ£ Use Map antes de Crawl (em sites grandes)

Se for site com mÃºltiplas pÃ¡ginas:

```First map the website structure.
Then extract the data from all relevant pages.```

Hack: evita perder pÃ¡ginas paginadas.

---

# ðŸ”¥ 6ï¸âƒ£ Quando extract falhar

Se vier vazio, diga:

```The extract returned empty results. 
Try a more robust crawling strategy and then extract again.```

Isso ativa autocorreÃ§Ã£o.

---

# ðŸ”¥ 7ï¸âƒ£ PeÃ§a resumo em vez de descriÃ§Ã£o completa

Economiza tokens e crÃ©ditos:

```Return summary instead of full descriptions.```

---

# ðŸ”¥ 8ï¸âƒ£ Combine tarefas em paralelo

Abra dois agentes:

* Um faz map
* Outro faz branding

Hack de produtividade.

---

# ðŸ”¥ 9ï¸âƒ£ PeÃ§a sempre os links de origem

Para rastreabilidade:

```Include the source URL for each item.```

---

# ðŸ”¥ ðŸ”Ÿ Use o CLAUDE.md estrategicamente

Inclua regras como:

* Sempre preferir extract para dados estruturados
* Sempre mapear antes de crawl em sites grandes
* Sempre perguntar campos antes de executar

Isso transforma o projeto em sistema inteligente.

---

# ðŸš€ Hack avanÃ§ado (nÃ­vel profissional)

Em vez de pedir scraping direto, use:

```Analyze this website and propose the best extraction strategy before executing.```

Isso faz o Claude pensar antes de agir.

---

# ðŸŽ¯ Hack mental mais importante

NÃ£o pense:

> â€œQual endpoint usar?â€

Pense:

> â€œQual resultado eu quero?â€

Deixe o MCP decidir o resto.

---

---

**ARCKHÉ** Â· 2026-02-13

**Principais prompts usados ao longo do processo**, organizados por etapa:

---

# ðŸ”¹ 1ï¸âƒ£ Conectar ao MCP do Firecrawl

```Hey Claude, I want to connect to Firecrawl's MCP server. 
You can do that using this command. 
But Iâ€™m not going to give you my API key here â€” Iâ€™ll put it in a .env file. 
So please create that file for me, then initialize and connect to Firecrawlâ€™s MCP server.```

---

# ðŸ”¹ 2ï¸âƒ£ Testar se estÃ¡ funcionando

```Scrape this website and return the content in markdown.```

(Usado apenas para validar que o MCP estÃ¡ ativo.)

---

# ðŸ”¹ 3ï¸âƒ£ Criar Cheat Sheet do Firecrawl

```Create a Firecrawl cheat sheet as a markdown file in this project that you can reference. 
It should explain the different tools and when to use each one.```

---

# ðŸ”¹ 4ï¸âƒ£ Criar o CLAUDE.md (sistema do projeto)

```Help me set up a CLAUDE.md file for this project. 
This project is specifically for scraping data, extracting it, getting screenshots, 
crawling websites, and mapping sites. 

You have access to the Firecrawl MCP server and the firecrawl-cheatsheet.md 
which explains how the MCP server works and when to use each tool.```

---

# ðŸ”¹ 5ï¸âƒ£ Caso prÃ¡tico â€“ Extrair 1.700 vagas

```I found this website and I have about 1,700 job opportunities I want to look at. 
I need help using the Firecrawl MCP server to get all of them listed out. 

I want these as structured data so I can put them into a Google Sheet.```

Depois ele responde perguntas como:

* How many listings?
* What data fields?
* Full descriptions or summaries?

---

# ðŸ”¹ 6ï¸âƒ£ Screenshot + Branding

```Please grab screenshots of this page and help me understand the branding.```

---

# ðŸ”¹ 7ï¸âƒ£ Mapear um site completo

```Go ahead and map out this site for me and show me what it looks like.```

---

# ðŸ”¹ 8ï¸âƒ£ VersÃ£o mais estratÃ©gica (quando usa Plan Mode)

```Create a plan to scrape, map, and extract structured data from this website 
using the Firecrawl MCP server.```

---

# ðŸŽ¯ Estrutura padrÃ£o dos prompts usados

Eles seguem esse padrÃ£o:

1. ðŸ”Ž Contexto do que vocÃª quer
2. ðŸ“Š Resultado esperado (structured data, screenshot, map)
3. ðŸ§  Deixar Claude decidir quais ferramentas usar
4. ðŸ“ Pedir saÃ­da em formato especÃ­fico (CSV, markdown, JSON)

---

**ARCKHÉ** Â· 2026-02-13

https://www.firecrawl.dev/

---

**ARCKHÉ** Â· 2026-02-13

branding.â€

Retorna:

* screenshot full page,
* logo, favicon/OG image,
* paleta de cores,
* tipografia,
* componentes/estilo.

### B) Mapear um site inteiro

PeÃ§a:

* â€œMapeie o site completo e mostre as principais seÃ§Ãµes.â€

Retorna:

* sitemap com pÃ¡ginas, categorias, coleÃ§Ãµes, produtos, guias etc.
  Depois disso, vocÃª pode:
* dar crawl em uma seÃ§Ã£o especÃ­fica,
* extrair para banco,
* montar dataset.

---

## 13) Rodar duas tarefas em paralelo (quando fizer sentido)

VocÃª pode abrir dois â€œagentesâ€ no Claude Code:

* um fazendo **map**
* outro fazendo **branding/screenshot**
  ao mesmo tempo.

---

**ARCKHÉ** Â· 2026-02-13

Passo a Passo

## 1) Entenda o objetivo

VocÃª quer transformar **qualquer site** em **dados prontos para LLM**, podendo gerar:

* conteÃºdo (texto + metadados),
* **estrutura do site (mapa de URLs)**,
* **dados estruturados** (tabela/CSV),
* **screenshots**,
* **branding** (logo, cores, tipografia).

---

## 2) Teste rÃ¡pido no Playground do Firecrawl (opcional, mas recomendado)

1. Abra o **Playground** do Firecrawl.
2. Cole a URL do site.
3. Selecione o formato de saÃ­da (ex.: **Markdown**, **AI summary**, **Links**, **HTML**, **Screenshot**, **Branding**, **JSON**).
4. Rode o scrape e confira o retorno para entender o que a ferramenta entrega.

---

## 3) Crie um projeto no VS Code

1. Abra o **VS Code**.
2. Crie/abra uma pasta vazia (ex.: `scraper/`).
3. Deixe o projeto â€œlimpoâ€ (sem arquivos), para acompanhar tudo que serÃ¡ gerado.

---

## 4) Instale e conecte o Firecrawl via MCP no Claude Code

1. VÃ¡ na **documentaÃ§Ã£o do Firecrawl** e encontre a seÃ§Ã£o **MCP Server**.
2. Copie o **comando de instalaÃ§Ã£o para Claude Code** (uma linha).
3. No Claude Code, peÃ§a para ele:

   * executar esse comando,
   * **criar um arquivo `.env`**,
   * e usar o `.env` para ler sua API key (sem vocÃª colar a chave no chat).

> A ideia aqui Ã©: **MCP instalado + chave no `.env` = Claude pode chamar as ferramentas do Firecrawl automaticamente.**

---

## 5) Coloque sua API Key no `.env`

1. Abra o arquivo `.env` criado.
2. Pegue sua **API key** no painel (dashboard) do Firecrawl.
3. Cole no `.env` e salve.
4. Feche o arquivo.

**Por que `.env`?**
Para manter a chave fora do histÃ³rico de conversa.

---

## 6) Recarregue o VS Code para â€œativarâ€ o MCP

1. Pressione `Ctrl + Shift + P`
2. Execute **Developer: Reload Window**

Isso garante que o Claude Code passe a enxergar o MCP jÃ¡ configurado.

---

## 7) FaÃ§a um teste simples (sanity check)

1. PeÃ§a para o Claude extrair uma pÃ¡gina conhecida (algo direto, tipo â€œscrape essa URL e me devolva em markdownâ€).
2. Verifique se ele retorna o conteÃºdo e se realmente chamou a ferramenta correta (normalmente ele escolhe **Scrape** nesse teste).

---

## 8) Crie um â€œcheat sheetâ€ de ferramentas (para o projeto ficar inteligente)

PeÃ§a ao Claude para criar um arquivo markdown tipo:

* `firecrawl-cheatsheet.md`

Esse arquivo deve conter:

* quais ferramentas existem (Scrape/Map/Crawl/Search/Extract),
* exemplos de uso,
* um guia rÃ¡pido de decisÃ£o (â€œquando usar cada umaâ€).

---

## 9) Crie um `CLAUDE.md` (prompt de sistema do projeto)

PeÃ§a ao Claude para criar um arquivo `CLAUDE.md` dizendo que:

* o projeto Ã© para **scraping e extraÃ§Ã£o**,
* ele pode gerar **screenshots, mapear e rastrear sites**,
* ele tem acesso ao **MCP do Firecrawl**,
* e deve consultar o `firecrawl-cheatsheet.md` quando precisar.

A lÃ³gica:

* `CLAUDE.md` = objetivo e regras gerais (curto)
* `cheatsheet` = detalhes e referÃªncias (longo)

---

## 10) Use caso real: extrair muitas pÃ¡ginas (ex.: listagens)

Quando o site tem muitas pÃ¡ginas (paginaÃ§Ã£o), o fluxo recomendado Ã©:

1. **Scrape inicial**
   Para entender a estrutura e os elementos da pÃ¡gina.

2. **Map**
   Para descobrir todas as URLs (especialmente pÃ¡ginas paginadas).

3. **Plano + perguntas**
   O assistente deve alinhar:

   * Quantos itens vocÃª quer (ex.: 200 vs tudo),
   * Quais campos extrair,
   * Se quer descriÃ§Ã£o completa ou resumo.

4. **Extract / Crawl**

   * Se precisar ir pÃ¡gina a pÃ¡gina, usa **Crawl**.
   * Se quer dados estruturados, usa **Extract**.

5. **ExportaÃ§Ã£o**
   Gerar saÃ­da em **CSV** (ideal para Google Sheets) com colunas como:

   * tÃ­tulo, empresa, tipo, local, salÃ¡rio, experiÃªncia, categoria, data, URL, descriÃ§Ã£o, tags.

---

## 11) AutocorreÃ§Ã£o (quando algo nÃ£o funciona)

Se o **Extract** retornar vazio ou a pÃ¡gina exigir mais â€œmanejoâ€:

* o assistente troca a abordagem automaticamente (ex.: usar um modo/agente mais robusto do Firecrawl, ajustar estratÃ©gia, trocar ordem de ferramentas etc.)
* e tenta novamente atÃ© extrair.

---

## 12) Outros 2 fluxos prontos

### A) Screenshot + Branding

PeÃ§a:

* â€œGere screenshots da pÃ¡gina e extraia

---

**ARCKHÉ** Â· 2026-02-13

## 3ï¸âƒ£ Instalar o MCP no Claude Code

* Criar novo projeto no VS Code
* Copiar comando MCP da documentaÃ§Ã£o
* Pedir para Claude instalar e conectar

---

## 4ï¸âƒ£ Configurar seguranÃ§a da API

* Criar arquivo `.env`
* Inserir API key
* Recarregar o VS Code

---

## 5ï¸âƒ£ Testar se estÃ¡ funcionando

* Fazer um scrape simples
* Confirmar que Claude chama automaticamente o endpoint correto

---

## 6ï¸âƒ£ Organizar o projeto

Criar:

### ðŸ”¹ Cheat Sheet

Guia com:

* Quais ferramentas existem
* Quando usar cada uma

### ðŸ”¹ CLAUDE.md

Define:

* Objetivo do projeto
* Acesso ao MCP
* ReferÃªncia ao cheat sheet

---

## 7ï¸âƒ£ Caso prÃ¡tico 1 â€“ ExtraÃ§Ã£o em escala

* Scrape inicial
* Mapear o site
* Criar plano
* Fazer perguntas de refinamento
* Executar extraÃ§Ã£o
* Exportar CSV estruturado

ðŸ”Ž Destaque: autocorreÃ§Ã£o quando algo falha.

---

## 8ï¸âƒ£ Caso prÃ¡tico 2 â€“ Screenshot + Branding

* Gerar screenshot full page
* Extrair logo, cores, tipografia

---

## 9ï¸âƒ£ Caso prÃ¡tico 3 â€“ Mapear site completo

* Gerar sitemap
* Listar categorias e pÃ¡ginas
* Preparar para crawl ou extraÃ§Ã£o futura

---

## ðŸ”Ÿ Mostrar custo e escalabilidade

* CrÃ©ditos usados
* DiferenÃ§a entre planos
* ConcorrÃªncia de requisiÃ§Ãµes

---

# ðŸŽ¯ Enfatizo

* Uso do **MCP Server**
* Linguagem natural ao invÃ©s de configurar APIs manualmente
* Workflow agentivo com autocorreÃ§Ã£o
* Rapidez comparado a automaÃ§Ãµes tradicionais
* Baixo custo inicial

---

**ARCKHÉ** Â· 2026-02-13

https://www.youtube.com/watch?v=4efAzBiTeVo

---

**ARCKHÉ** Â· 2026-02-13

# ðŸŽ¯ Tema Central

Como transformar **qualquer site em dados prontos para LLM (LLM-ready data)** em segundos usando **Claude Code + Firecrawl (MCP Server)**.

---

# 1ï¸âƒ£ O Que o Firecrawl Faz

Firecrawl permite:

* **Scrape** â†’ Extrair todo conteÃºdo de uma pÃ¡gina
* **Map** â†’ Mapear todas as URLs e arquitetura do site
* **Crawl** â†’ Navegar e explorar mÃºltiplas pÃ¡ginas
* **Search** â†’ Buscar no Google antes de extrair
* **Extract** â†’ Transformar conteÃºdo em dados estruturados

Formatos disponÃ­veis:

* Markdown
* HTML
* JSON
* Screenshot da pÃ¡gina
* Branding (logo, cores, tipografia)
* Resumo gerado por IA

O diferencial: usar o **MCP Server**, permitindo que Claude escolha automaticamente qual ferramenta usar com base em linguagem natural.

---

# 2ï¸âƒ£ DemonstraÃ§Ã£o no Playground

No site firecrawl.dev:

1. Inserir URL
2. Escolher formato
3. Executar scrape

Resultado inclui:

* ConteÃºdo completo em markdown
* Resumo IA
* Screenshot
* InformaÃ§Ãµes de branding
* JSON estruturado

---

# 3ï¸âƒ£ IntegraÃ§Ã£o com Claude Code

## Passos principais:

1. Criar novo projeto no VS Code
2. Copiar comando MCP Server da documentaÃ§Ã£o
3. Pedir para Claude conectar ao MCP
4. Criar arquivo `.env`
5. Inserir API Key
6. Reload do VS Code

ApÃ³s isso, Claude consegue usar Firecrawl automaticamente.

---

# 4ï¸âƒ£ OrganizaÃ§Ã£o do Projeto

Criados dois arquivos importantes:

### ðŸ”¹ firecrawl-cheatsheet.md

Guia detalhado das ferramentas e quando usar cada uma.

### ðŸ”¹ CLAUDE.md

Prompt de sistema do projeto explicando:

* O objetivo (scraping)
* Acesso ao MCP
* ReferÃªncia ao cheat sheet

SeparaÃ§Ã£o mantÃ©m o sistema limpo e organizado.

---

# 5ï¸âƒ£ Caso de Uso 1 â€“ 1.700 Vagas de Emprego

Problema:
Extrair 1.700 vagas distribuÃ­das em 60+ pÃ¡ginas e transformar em planilha.

Fluxo do Claude:

1. Scrape inicial
2. Map do site
3. CriaÃ§Ã£o de plano
4. Perguntas de refinamento
5. ExecuÃ§Ã£o
6. AutocorreÃ§Ã£o quando extract falhou

Resultado:
CSV com 200 vagas contendo:

* TÃ­tulo
* Empresa
* Tipo
* Local
* SalÃ¡rio
* ExperiÃªncia
* Categoria
* Data
* URL
* DescriÃ§Ã£o
* Tags

ðŸ”¥ Destaque: **Agentic Workflow**
Claude detecta erro, ajusta estratÃ©gia e continua sozinho.

---

# 6ï¸âƒ£ Caso de Uso 2 â€“ Branding & Screenshot

Prompt:
â€œPegue screenshots e analise o branding.â€

Resultado:

* Screenshot completa
* Paleta de cores
* Tipografia
* EspaÃ§amento
* Componentes
* Logo

AplicaÃ§Ãµes:

* AnÃ¡lise competitiva
* Briefing de design
* Estudo de identidade visual

---

# 7ï¸âƒ£ Caso de Uso 3 â€“ Mapeamento de Site

Prompt:
â€œMapeie esse site.â€

Resultado:

* PÃ¡ginas principais
* Categorias
* ColeÃ§Ãµes
* Produtos
* Guias
* LocalizaÃ§Ãµes

Depois Ã© possÃ­vel:

* Fazer crawl especÃ­fico
* Extrair produtos
* Construir banco de dados

---

# 8ï¸âƒ£ ExecuÃ§Ã£o Paralela

Dois agentes Claude rodando ao mesmo tempo:

* Um mapeando site
* Outro extraindo branding

Mostra capacidade de operaÃ§Ãµes paralelas.

---

# 9ï¸âƒ£ Custos

Uso total na demo:

* ~30 crÃ©ditos
* De 500 gratuitos
* Apenas 6%

DiferenÃ§as de planos:

* CrÃ©ditos
* NÃºmero de pÃ¡ginas
* RequisiÃ§Ãµes simultÃ¢neas (2 no free, 5 no hobby, mais nos planos superiores)

---

# ðŸ”Ÿ Principais Insights

* NÃ£o Ã© necessÃ¡rio configurar endpoints manualmente.
* Claude decide automaticamente quais ferramentas usar.
* Fluxo agentivo permite autocorreÃ§Ã£o.
* Extremamente rÃ¡pido comparado a automaÃ§Ãµes tradicionais.
* Baixo custo para uso inicial.

---

# ðŸš€ ConclusÃ£o

Firecrawl + Claude Code permitem:

âœ” Transformar qualquer site em dados estruturados
âœ” Extrair grandes volumes rapidamente
âœ” Fazer anÃ¡lise visual e estrutural
âœ” Automatizar scraping complexo via linguagem natural
âœ” Construir workflows de automaÃ§Ã£o muito mais rÃ¡pidos

---

**ARCKHÉ** Â· 2026-02-13

https://chatgpt.com/c/698d518c-93fc-8325-93ad-d70568823f94
