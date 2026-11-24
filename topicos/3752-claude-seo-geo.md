# Claude - SEO - GEO

> TÃ³pico 3752 Â· 5 mensagens Ãºteis de 12 totais

---

**ARCKHÉ** Â· 2026-03-13

Dentro desse repositÃ³rio **`linnoff88-dev/claude-seo`**, a empresa que aparece relacionada a **dados reais / quase em tempo real** Ã©:

### ðŸŸ¢ DataForSEO

O projeto menciona uma **integraÃ§Ã£o opcional com a API da DataForSEO** para obter dados externos mais atualizados.

#### O que a DataForSEO fornece

* Dados reais de **Google SERP**
* **Keywords e volume de busca**
* **Ranking de sites**
* **Dados por paÃ­s e cidade**
* Resultados quase **em tempo real via API**

#### Para que o repo usa isso

Quando conectada, a API pode alimentar a skill com:

* pesquisa de **keywords atualizadas**
* **dados de ranking reais**
* anÃ¡lise competitiva
* mÃ©tricas de SEO mais confiÃ¡veis

Sem essa API, a skill ainda funciona, mas usa **anÃ¡lise estrutural do site e heurÃ­sticas**, nÃ£o dados externos.

### âš™ï¸ Resumindo

Dentro desse Git:

| Tipo                 | Fonte                    |
| -------------------- | ------------------------ |
| anÃ¡lise do site      | feita pela prÃ³pria skill |
| dados externos reais | **DataForSEO API**       |
| realtime SEO data    | **DataForSEO**           |

---

**ARCKHÉ** Â· 2026-03-12

A **Claude SEO** Ã© uma skill para **Claude Code** focada em fazer **auditorias completas de SEO**. Ela analisa SEO tÃ©cnico, pÃ¡ginas individuais, qualidade de conteÃºdo com critÃ©rios **E-E-A-T**, dados estruturados, imagens, sitemap, hreflang e tambÃ©m otimizaÃ§Ã£o para **buscas por IA/GEO**, como Google AI Overviews, ChatGPT web search e Perplexity. 

Na prÃ¡tica, ela funciona por comandos como:
`/seo audit <url>`, `/seo page <url>`, `/seo schema <url>`, `/seo technical <url>`, `/seo content <url>` e `/seo geo <url>`. O comando mais forte Ã© o **`****/seo**** audit`**, que faz uma auditoria completa do site com **subagentes paralelos**. 

AlÃ©m da parte tradicional de SEO, a skill traz mÃ³dulos mais avanÃ§ados, como:

* **programmatic SEO** para planejar pÃ¡ginas em escala;
* **pÃ¡ginas comparativas de concorrÃªncia** (â€œX vs Yâ€);
* **auditoria hreflang/i18n** para sites multilÃ­ngues;
* geraÃ§Ã£o e validaÃ§Ã£o de **Schema.org**** markup**;
* geraÃ§Ã£o de sitemap com templates por setor. 

Ela tambÃ©m incorpora referÃªncias atuais de SEO, como metas de **Core Web Vitals** (LCP, INP e CLS), atualizaÃ§Ã£o das diretrizes de qualidade **E-E-A-T** e suporte a tipos de schema para **vÃ­deo e transmissÃµes ao vivo**. 

Em estrutura, o projeto Ã© modular: o README cita uma skill principal, vÃ¡rias sub-skills e subagentes, com requisitos de **Python 3.10+**, **Claude Code CLI** e Playwright opcional para screenshots. HÃ¡ ainda integraÃ§Ãµes opcionais com MCPs e uma extensÃ£o para **DataForSEO** para puxar dados mais â€œao vivoâ€, embora a prÃ³pria skill funcione sem isso. 

**Resumo em 1 frase:**
Ã© uma skill feita para transformar o Claude Code em uma ferramenta de **auditoria, planejamento e otimizaÃ§Ã£o de SEO**, incluindo SEO tradicional e SEO para mecanismos de busca com IA. 

Tem um detalhe curioso: embora o repositÃ³rio seja `linnoff88-dev/claude-seo`, o README exibido no GitHub .

---

**ARCKHÉ** Â· 2026-03-12

https://github.com/linnoff88-dev/claude-seo

---

**ARCKHÉ** Â· 2026-03-12

Claude - SEO - GEO

---

**ARCKHÉ** Â· 2026-03-12

https://chatgpt.com/c/69b1792a-1588-832e-aa75-524ff81efce8
