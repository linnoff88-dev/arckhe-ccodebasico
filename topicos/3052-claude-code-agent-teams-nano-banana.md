# Claude Code Agent Teams +Nano Banana

> TÃ³pico 3052 Â· 9 mensagens Ãºteis de 20 totais

---

**ARCKHÉ** Â· 2026-02-15

Vou te dar **o passo a passo direto, prÃ¡tico** para:

1. âœ… Implantar o sistema
2. âœ… Usar o sistema

Vou assumir que vocÃª quer rodar do jeito original (Claude Code + Gemini 3 Pro).

---

# ðŸš€ PARTE 1 â€” IMPLANTAÃ‡ÃƒO (SETUP)

## ðŸ”¹ PASSO 1 â€” Criar pasta do projeto

```mkdir banana-squad
cd banana-squad```

---

## ðŸ”¹ PASSO 2 â€” Instalar dependÃªncias

```pip install google-genai Pillow python-dotenv```

---

## ðŸ”¹ PASSO 3 â€” Criar arquivo `.env`

Na raiz do projeto:

```GEMINI_API_KEY=sua_chave_aqui```

Pegue a chave em:
[https://ai.google.dev/](https://ai.google.dev/)

---

## ðŸ”¹ PASSO 4 â€” Criar estrutura de pastas

```mkdir reference-images
mkdir outputs
mkdir -p .claude/skills/banana-image-gen```

Estrutura final deve ficar assim:

```banana-squad/
â”‚
â”œâ”€â”€ .env
â”œâ”€â”€ CLAUDE.md
â”œâ”€â”€ paperbanana.md
â”œâ”€â”€ gemini-3-image-api-guide.md
â”œâ”€â”€ spawn-team-prompt.md
â”‚
â”œâ”€â”€ reference-images/
â”œâ”€â”€ outputs/
â”‚
â””â”€â”€ .claude/
    â””â”€â”€ skills/
        â””â”€â”€ banana-image-gen/
            â””â”€â”€ SKILL.md```

---

## ðŸ”¹ PASSO 5 â€” Colocar os arquivos

Copie para dentro do projeto:

* CLAUDE.md
* paperbanana.md
* gemini-3-image-api-guide.md
* spawn-team-prompt.md
* banana-squad.skill (renomeie para `SKILL.md` dentro da pasta skill)

---

## ðŸ”¹ PASSO 6 â€” Ativar Agent Teams no Claude Code

Mac/Linux:

```export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1```

Ou no `settings.json`:

```{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}```

---

## ðŸ”¹ PASSO 7 â€” Abrir Claude Code dentro da pasta

```claude .```

Agora o sistema estÃ¡ implantado.

---

# ðŸ§  PARTE 2 â€” COMO USAR

VocÃª tem duas opÃ§Ãµes:

---

# âœ… OPÃ‡ÃƒO A â€” Manual (spawn-team-prompt)

1. Abra `spawn-team-prompt.md`
2. Copie o conteÃºdo inteiro
3. Cole no Claude Code
4. Ele vai fazer as perguntas obrigatÃ³rias
5. Responda
6. Aguarde o pipeline rodar
7. Veja imagens na pasta `outputs/`

---

# âœ… OPÃ‡ÃƒO B â€” Usando o Skill (recomendado)

Dentro do Claude Code, digite:

```/banana-image-gen```

ou o nome definido no skill.

Ele irÃ¡:

1. Fazer perguntas
2. Criar agentes
3. Rodar pipeline
4. Gerar 5 versÃµes
5. Avaliar
6. Mostrar ranking
7. Encerrar agentes automaticamente

---

# ðŸŽ¯ Exemplo real de uso

Ele vai perguntar:

* O que deseja gerar?
* Qual estilo?
* Qual proporÃ§Ã£o?
* ResoluÃ§Ã£o?
* Texto?
* ReferÃªncia?
* Uso final?
* Cores?
* O que evitar?

VocÃª responde algo como:

> Quero um infogrÃ¡fico estilo Visual Capitalist sobre investimento global em IA em 2026, 16:9, 2K, estilo editorial moderno.

Ele faz o resto.

---

# ðŸ“¦ Resultado

Na pasta:

```outputs/```

VocÃª terÃ¡:

```ai-investment-v1-faithful.png
ai-investment-v2-enhanced.png
ai-investment-v3-alt-composition.png
ai-investment-v4-style-variation.png
ai-investment-v5-bold.png```

E o Critic dirÃ¡ qual Ã© a melhor.

---

# ðŸ” Para iterar

VocÃª pode dizer:

> Iterar sobre a v4, melhorar legibilidade do texto.

Ele roda novamente sÃ³ naquela direÃ§Ã£o.

---

# ðŸ’° Custo estimado

Cada execuÃ§Ã£o:

* 5 imagens 2K
* * iteraÃ§Ã£o crÃ­tica

Pode consumir tokens + custo de imagem.

Sempre usar graceful shutdown para nÃ£o deixar agentes rodando.

---

# ðŸ§© RESUMO ULTRA DIRETO

Implantar:

1. Criar pasta
2. Instalar dependÃªncias
3. Colocar API key
4. Organizar arquivos
5. Ativar agent teams

Usar:

1. Rodar skill
2. Responder perguntas
3. Aguardar
4. Ver outputs

---

**ARCKHÉ** Â· 2026-02-15

# ðŸŽ¯ Na prÃ¡tica, o que esse projeto faz?

Ele cria um **sistema automÃ¡tico que gera imagens profissionais (infogrÃ¡ficos, diagramas, thumbnails, grÃ¡ficos) usando uma equipe de agentes que trabalham juntos**, em vez de um Ãºnico prompt simples.

---

# ðŸ§  Em termos simples

VocÃª diz:

> â€œQuero um infogrÃ¡fico nesse estilo sobre investimento em IA em 2026.â€

E o sistema:

1. Faz perguntas para entender exatamente o que vocÃª quer
2. Analisa imagens de referÃªncia
3. Cria 5 versÃµes diferentes
4. Avalia qual ficou melhor
5. Recomenda a melhor
6. Permite iterar automaticamente

Tudo isso sozinho.

---

# ðŸ”„ O que acontece por trÃ¡s

Em vez de fazer:

```"gere um infogrÃ¡fico sobre IA"```

Ele faz:

### ðŸ§‘â€ðŸ’¼ Lead

Organiza tudo e faz perguntas.

### ðŸ” Research Agent

Analisa referÃªncias e extrai:

* Estilo
* Layout
* Cores
* Tipografia
* Estrutura visual

### âœï¸ Prompt Architect

Escreve 5 prompts extremamente detalhados (nÃ£o lista de palavras).

### ðŸŽ¨ Generator

Chama a API do Gemini (Nano Banana) e gera 5 imagens.

### ðŸ§  Critic

Avalia as imagens em:

* Fidelidade
* Clareza
* Limpeza visual
* EstÃ©tica

Depois ranqueia e escolhe a melhor.

---

# ðŸ“¦ O que vocÃª ganha na prÃ¡tica

Ele serve para gerar automaticamente:

* ðŸ“Š InfogrÃ¡ficos estilo Visual Capitalist
* ðŸ“ˆ GrÃ¡ficos estatÃ­sticos
* ðŸ§¾ Diagramas metodolÃ³gicos
* ðŸ§  Diagramas tÃ©cnicos
* ðŸ“º Thumbnails de YouTube
* ðŸ–¼ï¸ IlustraÃ§Ãµes profissionais
* ðŸ¢ Material visual corporativo

---

# ðŸš€ Qual Ã© a grande diferenÃ§a?

Prompt comum = tentativa Ãºnica
Esse sistema = processo estruturado com controle de qualidade

Ele transforma geraÃ§Ã£o de imagem em:

> Uma mini agÃªncia de design automatizada

---

# ðŸ“ˆ Por que isso importa?

Porque:

* A maioria das IAs gera algo â€œokâ€
* Esse sistema gera algo â€œpublicÃ¡velâ€

Ele melhora:

* Estrutura
* Clareza
* EstÃ©tica
* PrecisÃ£o

---

**ARCKHÉ** Â· 2026-02-15

Vou organizar do mais conceitual â†’ mais tÃ©cnico â†’ mais operacional.

---

# ðŸ“˜ 1ï¸âƒ£ `paperbanana.md`

ðŸ“„ Fonte: 

## O que Ã©?

Ã‰ o **paper cientÃ­fico original do Google** que propÃµe o framework PaperBanana.

## Para que serve?

Ele fornece:

* A arquitetura de 5 agentes
* O conceito de crÃ­tica iterativa
* O mÃ©todo de avaliaÃ§Ã£o (4 mÃ©tricas)
* A lÃ³gica de retrieval + planning + styling + critic loop
* EvidÃªncias experimentais

## Em resumo:

Ã‰ a **base teÃ³rica** de tudo.

Sem ele, a Banana Squad seria apenas um pipeline de geraÃ§Ã£o comum.
Com ele, vira um sistema estruturado e validado academicamente.

---

# ðŸ“‚ 2ï¸âƒ£ `CLAUDE (6).md`

ðŸ“„ Fonte: 

## O que Ã©?

Ã‰ o **arquivo de contexto do projeto no Claude Code**.

Funciona como o â€œmanual operacionalâ€ do sistema.

## O que ele define?

* Como o pipeline funciona
* Regras obrigatÃ³rias
* Estrutura de pastas
* Como salvar outputs
* Como usar a API
* Regras do Lead
* Regras de geraÃ§Ã£o
* Como nomear arquivos
* InstalaÃ§Ã£o de dependÃªncias
* Modelo padrÃ£o (gemini-3-pro-image-preview)

## Em resumo:

Ã‰ o **manual prÃ¡tico que transforma a teoria do paper em sistema funcional.**

PaperBanana = teoria
CLAUDE.md = execuÃ§Ã£o prÃ¡tica

---

# âš™ï¸ 3ï¸âƒ£ `gemini-3-image-api-guide.md`

ðŸ“„ Fonte: 

## O que Ã©?

Ã‰ o guia tÃ©cnico completo da API do Gemini 3 Pro (Nano Banana).

## Ele contÃ©m:

* Como autenticar
* Como chamar a API (Python / JS / REST)
* Como gerar imagem
* Como editar imagem
* Multi-imagem
* Multi-turn chat
* Google Search grounding
* ResoluÃ§Ãµes (1K, 2K, 4K)
* Aspect ratios
* Thinking mode
* Prompting best practices
* LimitaÃ§Ãµes

## Em resumo:

Ã‰ o **manual tÃ©cnico da engine de geraÃ§Ã£o**.

Se CLAUDE.md diz â€œo que fazerâ€,
o API Guide diz â€œcomo fazerâ€.

---

# ðŸ§  4ï¸âƒ£ `spawn-team-prompt.md`

ðŸ“„ Fonte: 

## O que Ã©?

Ã‰ o **mega prompt que cria a Banana Squad dentro do Claude Code**.

## O que ele faz?

Quando vocÃª cola ele no Claude:

* Cria os agentes
* Define papÃ©is
* Define regras
* Define como eles se comunicam
* Define como o Lead deve agir
* Define perguntas obrigatÃ³rias
* Define fluxo de execuÃ§Ã£o

## Em resumo:

Ã‰ o **arquivo que literalmente dÃ¡ vida Ã  equipe de agentes**.

Sem ele, nÃ£o existe Banana Squad.

---

# ðŸŒ 5ï¸âƒ£ `banana-squad.skill`

(arquivo de skill do Claude Code)

## O que Ã©?

Ã‰ a versÃ£o automatizada do spawn-team.

Transforma o mega prompt em um **comando reutilizÃ¡vel**.

Exemplo:

```/banana-squad```

Em vez de colar o mega prompt toda vez.

## O que ele faz?

* Spawna a equipe automaticamente
* Executa o fluxo
* Garante shutdown correto
* Evita desperdÃ­cio de tokens

## Em resumo:

Ã‰ a **versÃ£o â€œprodutoâ€ do sistema**.
Automatiza o processo.

---

# ðŸ§© Como todos os arquivos se conectam

```paperbanana.md
        â†“ (teoria)
CLAUDE.md
        â†“ (regras prÃ¡ticas)
gemini-3-image-api-guide.md
        â†“ (implementaÃ§Ã£o tÃ©cnica)
spawn-team-prompt.md
        â†“ (criaÃ§Ã£o da equipe)
banana-squad.skill
        â†“ (automaÃ§Ã£o final)```

---

# ðŸ—ï¸ Se fosse comparar com uma empresa

| Arquivo                     | Equivalente                              |
| --------------------------- | ---------------------------------------- |
| paperbanana.md              | O artigo cientÃ­fico que explica o mÃ©todo |
| CLAUDE.md                   | O manual interno da empresa              |
| gemini-3-image-api-guide.md | O manual da mÃ¡quina de produÃ§Ã£o          |
| spawn-team-prompt.md        | O contrato que define os funcionÃ¡rios    |
| banana-squad.skill          | O botÃ£o â€œExecutar Sistemaâ€               |

---

# ðŸŽ¯ Em uma frase cada:

* **paperbanana.md** â†’ A teoria cientÃ­fica.
* **CLAUDE.md** â†’ As regras do projeto.
* **gemini-3-image-api-guide.md** â†’ Como usar a API.
* **spawn-team-prompt.md** â†’ Cria os agentes.
* **banana-squad.skill** â†’ Automatiza tudo.

---

**ARCKHÉ** Â· 2026-02-15

Planejamento estruturado
* ðŸŽ¨ PadronizaÃ§Ã£o estÃ©tica
* ðŸ–¼ï¸ GeraÃ§Ã£o multimodal
* ðŸ” Loop de crÃ­tica iterativa

Resultado:
â†’ Diagramas acadÃªmicos com qualidade prÃ³xima (e Ã s vezes superior) Ã  humana
â†’ Processo totalmente automatizÃ¡vel
â†’ AplicÃ¡vel a qualquer domÃ­nio que exija padrÃµes visuais rÃ­gidos

---

**ARCKHÉ** Â· 2026-02-15

# ðŸŒ 1. PaperBanana (O Paper CientÃ­fico)

ðŸ“„ Fonte: 

## ðŸŽ¯ Objetivo

Automatizar a geraÃ§Ã£o de **diagramas metodolÃ³gicos e grÃ¡ficos estatÃ­sticos acadÃªmicos** com qualidade de publicaÃ§Ã£o (ex: NeurIPS).

## ðŸ§  Problema

Modelos de IA conseguem:

* Escrever papers
* Rodar experimentos
* Gerar cÃ³digo

Mas **nÃ£o conseguem gerar figuras acadÃªmicas com fidelidade e estÃ©tica profissional consistente**.

---

## ðŸ—ï¸ Arquitetura Agentic (5 Agentes)

1. **Retriever** â€“ busca referÃªncias relevantes
2. **Planner** â€“ transforma texto em descriÃ§Ã£o detalhada do diagrama
3. **Stylist** â€“ aplica diretrizes estÃ©ticas acadÃªmicas
4. **Visualizer** â€“ gera imagem (ou cÃ³digo para grÃ¡ficos)
5. **Critic** â€“ avalia e refina em loop iterativo (3 rodadas)

---

## ðŸ” Loop de Refinamento

O Critic:

* Compara com o texto original
* Corrige erros factuais
* Ajusta estÃ©tica e clareza
* Gera nova descriÃ§Ã£o

Itera **T = 3 vezes** atÃ© chegar ao resultado final.

---

## ðŸ“Š MÃ©tricas de AvaliaÃ§Ã£o

Avaliado em 4 dimensÃµes:

1. **Faithfulness** (fidelidade ao conteÃºdo)
2. **Conciseness** (sem poluiÃ§Ã£o visual)
3. **Readability** (clareza estrutural)
4. **Aesthetics** (qualidade visual)

Resultado:
PaperBanana supera baselines em todas as mÃ©tricas (+17% overall).

---

## ðŸ“ˆ ExtensÃ£o para GrÃ¡ficos EstatÃ­sticos

Para grÃ¡ficos:

* Visualizer gera **cÃ³digo Python (Matplotlib)** ao invÃ©s de imagem direta
* Critic valida precisÃ£o numÃ©rica
* Melhor desempenho que geraÃ§Ã£o direta por imagem

Insight importante:

* **Imagem = mais bonita**
* **CÃ³digo = mais fiel numericamente**
* Melhor soluÃ§Ã£o: hÃ­brido

---

## âš ï¸ LimitaÃ§Ãµes

* SaÃ­da Ã© raster (nÃ£o vetorial)
* Pequenos erros de conectividade ainda acontecem
* Trade-off entre padronizaÃ§Ã£o estÃ©tica e diversidade
* AvaliaÃ§Ã£o automÃ¡tica ainda tem desafios

---

# ðŸ§  2. Banana Squad (ImplementaÃ§Ã£o PrÃ¡tica no Claude Code)

ðŸ“„ Fonte: 

Ã‰ a versÃ£o prÃ¡tica inspirada no PaperBanana.

## ðŸ”„ Pipeline

```UsuÃ¡rio
â†“
Perguntas obrigatÃ³rias
â†“
Research Agent
â†“
Prompt Architect
â†“
Generator (Gemini 3 Pro)
â†“
Critic
â†“
5 variaÃ§Ãµes finais```

---

## ðŸ“Œ Regras CrÃ­ticas

### 1ï¸âƒ£ Sempre perguntar antes de gerar

* Tema
* Estilo
* Aspect ratio
* ResoluÃ§Ã£o
* Texto na imagem
* ReferÃªncia especÃ­fica
* Cores
* Uso final

---

### 2ï¸âƒ£ Sempre gerar 5 variaÃ§Ãµes

1. Faithful
2. Enhanced
3. Alternative Composition
4. Style Variation
5. Bold/Creative

Nunca gerar apenas uma.

---

### 3ï¸âƒ£ Prompts narrativos (nÃ£o lista de palavras)

Ruim:

```cat, wizard hat, cute, soft light```

Bom:

```A photorealistic portrait of a fluffy ginger cat wearing...```

---

### 4ï¸âƒ£ Modelo padrÃ£o

`gemini-3-pro-image-preview`

* ResoluÃ§Ã£o padrÃ£o: `"2K"`
* Aspect ratio padrÃ£o: `"16:9"`

---

# ðŸŽ¨ 3. Gemini 3 Pro Image API (Nano Banana Pro)

ðŸ“„ Fonte: 

## ðŸ”¥ Modelos

| Modelo                     | Uso                   |
| -------------------------- | --------------------- |
| gemini-2.5-flash-image     | RÃ¡pido                |
| gemini-3-pro-image-preview | Profissional (atÃ© 4K) |

---

## âš™ï¸ Recursos

* AtÃ© 14 imagens de referÃªncia
* GeraÃ§Ã£o e ediÃ§Ã£o
* Multi-turn chat
* Google Search grounding
* ResoluÃ§Ã£o atÃ© 4K
* Aspect ratios variados

---

## ðŸ“ ResoluÃ§Ãµes

| Tamanho | Pixels aproximados |
| ------- | ------------------ |
| 1K      | ~1024px            |
| 2K      | ~2048px            |
| 4K      | ~4096px            |

âš ï¸ Deve usar `"2K"` com K maiÃºsculo.

---

## ðŸ§  Melhor PrÃ¡tica de Prompt

* Ser especÃ­fico
* Usar termos fotogrÃ¡ficos
* Controlar iluminaÃ§Ã£o
* Descrever textura
* Controlar Ã¢ngulo de cÃ¢mera
* Iterar conversacionalmente

---

# ðŸŽ¨ 4. Guia EstÃ©tico NeurIPS 2025

O Paper extraiu padrÃµes visuais dominantes:

### Diagramas

* PastÃ©is suaves
* Containers arredondados
* Layout modular
* Serif para variÃ¡veis matemÃ¡ticas
* Sans-serif para labels
* Nada de estilo â€œPowerPoint defaultâ€

### GrÃ¡ficos

* Fundo branco
* Linhas tracejadas leves
* Paletas Viridis/Magma (sem Rainbow/Jet)
* Marcadores geomÃ©tricos em line charts
* Heatmaps com cÃ©lulas quadradas
* Legendas internas

---

# ðŸ† ConclusÃ£o Geral

O sistema combina:

* ðŸ” RecuperaÃ§Ã£o de referÃªncias
* ðŸ§ 

---

**ARCKHÉ** Â· 2026-02-15

estruturado de crÃ­tica

Ã‰ possÃ­vel criar **grÃ¡ficos e imagens profissionais com um Ãºnico prompt**, usando uma arquitetura inteligente de agentes.

---

**ARCKHÉ** Â· 2026-02-15

## ðŸŽ¯ Ideia Principal

Combinar **Claude Code Agent Teams** com **Nano Banana (Gemini 3 Pro API)** usando o framework do paper **â€œPaper Bananaâ€** para gerar **ilustraÃ§Ãµes e grÃ¡ficos profissionais com um Ãºnico prompt**, sem precisar de Photoshop ou habilidades de design.

A chave Ã© usar um **time de agentes especializados** que trabalham juntos em um ciclo com **crÃ­tica e iteraÃ§Ã£o**.

---

# ðŸ“˜ O que Ã© o â€œPaper Bananaâ€?

Ã‰ um paper do Google que propÃµe tratar geraÃ§Ã£o de imagens como uma **agÃªncia de design com especialistas**, em vez de um Ãºnico modelo tentando fazer tudo.

## ðŸ”Ž Problema identificado

Modelos de IA conseguiam:

* Escrever papers
* Rodar experimentos
* Revisar literatura

Mas **nÃ£o conseguiam gerar diagramas cientÃ­ficos com precisÃ£o consistente**.

## ðŸ’¡ SoluÃ§Ã£o proposta

Criar um **framework agentic com papÃ©is especializados**:

1. **Retriever (Pesquisador)**
   Busca imagens de referÃªncia.

2. **Planner (Planejador)**
   Converte conceitos em descriÃ§Ãµes visuais detalhadas.

3. **Stylist (Estilista)**
   Aplica diretrizes estÃ©ticas.

4. **Visualizer (Gerador)**
   Cria a imagem em mÃºltiplas tentativas.

5. **Critic (CrÃ­tico)**
   Avalia e gera feedback iterativo.

---

## ðŸ” O Segredo: Loop de CrÃ­tica

O grande insight do paper:

* Sem crÃ­tica â†’ ~45% de precisÃ£o
* Com 1 a 3 rodadas de crÃ­tica â†’ +10% de melhoria

A crÃ­tica melhora:

* Fidelidade
* Clareza
* EstÃ©tica
* Polimento visual

ðŸ‘‰ **ConclusÃ£o:** O agente crÃ­tico Ã© a arma secreta.

---

# ðŸŒ ImplementaÃ§Ã£o: â€œBanana Squadâ€

O autor cria sua prÃ³pria equipe de agentes dentro do Claude Code.

## ðŸ‘‘ 1. Lead (Orquestrador)

* NÃ£o executa tarefas
* Faz perguntas de clarificaÃ§Ã£o
* Direciona trabalho aos agentes
* Apresenta resultados ranqueados

---

## ðŸ”¬ 2. Research Agent

Analisa imagens de referÃªncia e extrai:

* Estilo
* Cores
* ComposiÃ§Ã£o
* Layout
* Branding
* Estrutura visual

TambÃ©m lÃª:

* Guia da API Gemini
* DocumentaÃ§Ã£o tÃ©cnica

---

## ðŸ— 3. Prompt Architect

Cria **5 prompts narrativos detalhados** (nÃ£o lista de palavras-chave).

Cada prompt inclui:

* Sujeito
* Ambiente
* IluminaÃ§Ã£o
* Ã‚ngulo de cÃ¢mera
* Mood
* Texturas
* Cores
* ComposiÃ§Ã£o

Objetivo: manter estilo, variar narrativa.

---

## ðŸŽ¨ 4. Generator Agent

* Usa Gemini 3 Pro via Nano Banana API
* Gera 5 imagens
* Salva na pasta â€œoutputsâ€

---

## ðŸ§  5. Critic Agent

Avalia em 4 KPIs:

1. **Faithfulness** â†’ Fidelidade ao pedido
2. **Conciseness** â†’ Sem poluiÃ§Ã£o visual
3. **Readability** â†’ Clareza e legibilidade
4. **Beauty** â†’ Qualidade estÃ©tica profissional

Depois:

* Rankeia de 1 a 5
* Decide se precisa iterar novamente

---

# ðŸ”„ Fluxo de Trabalho

Lead
â†’ Researcher
â†’ Prompt Architect
â†’ Generator
â†” Critic (loop atÃ© satisfatÃ³rio)

---

# ðŸŒ Exemplos PrÃ¡ticos

O sistema foi usado para:

* Recriar grÃ¡ficos estilo Visual Capitalist
* Aplicar o mesmo design a novos temas
* Criar infogrÃ¡ficos sobre:

  * Consumo global per capita
  * Investimento em IA atÃ© 2026
  * EstatÃ­sticas futuras (com pesquisa via web)

Tudo com mÃ­nima intervenÃ§Ã£o manual.

---

# ðŸ§© Estrutura do Projeto

Arquivos incluÃ­dos:

* Prompt para spawn da equipe
* Claude.md (contexto do projeto)
* Guia da API Gemini
* Pasta de imagens referÃªncia (organizadas por estilo, composiÃ§Ã£o etc.)
* Pasta â€œoutputsâ€ com todas as variaÃ§Ãµes geradas

---

# âš™ï¸ AutomaÃ§Ã£o com Skill / Slash Command

Se for repetir o processo:

* Criar comando tipo: `banana squad`
* Ele:

  * Pergunta requisitos
  * Cria time
  * Executa pipeline
  * Apresenta ranking
  * Faz shutdown automÃ¡tico

âš ï¸ Importante:
Encerrar agentes apÃ³s uso para evitar gasto excessivo de tokens.

---

# ðŸ”¥ Principais Insights 

âœ”ï¸ GeraÃ§Ã£o de imagens melhora muito com arquitetura multiagente
âœ”ï¸ CrÃ­tica iterativa Ã© mais importante que fine-tuning
âœ”ï¸ Mostrar bons exemplos Ã© melhor que treinar do zero
âœ”ï¸ Estrutura > Prompt isolado
âœ”ï¸ Sistema pode ser aplicado a:

* Thumbnails
* Diagramas
* InfogrÃ¡ficos
* IlustraÃ§Ãµes tÃ©cnicas
* Design automatizado

---

# ðŸš€ ConclusÃ£o

Combinando:

* Framework do Paper Banana
* Claude Code Agent Teams
* Nano Banana (Gemini 3 Pro API)
* Loop

---

**ARCKHÉ** Â· 2026-02-15

**Claude Code Agent Teams** +**Nano Banana**

---

**ARCKHÉ** Â· 2026-02-15

https://chatgpt.com/c/698e349c-19e0-832c-b895-e44deeae9f3f
