# Claude Code Agent Teams +Nano Banana

> TêÂ³pico 3052 êÂ· 9 mensagens êÂºteis de 20 totais

---

**ARCKHê** êÂ· 2026-02-15

Vou te dar **o passo a passo direto, prêÂ¡tico** para:

1. ê¢Åâ¦ Implantar o sistema
2. ê¢Åâ¦ Usar o sistema

Vou assumir que vocêÂª quer rodar do jeito original (Claude Code + Gemini 3 Pro).

---

# ê°Å¸Å¡â¬ PARTE 1 ê¢â¬â IMPLANTAêâ¡êÆO (SETUP)

## ê°Å¸âÂ¹ PASSO 1 ê¢â¬â Criar pasta do projeto

```mkdir banana-squad
cd banana-squad```

---

## ê°Å¸âÂ¹ PASSO 2 ê¢â¬â Instalar dependêÂªncias

```pip install google-genai Pillow python-dotenv```

---

## ê°Å¸âÂ¹ PASSO 3 ê¢â¬â Criar arquivo `.env`

Na raiz do projeto:

```GEMINI_API_KEY=sua_chave_aqui```

Pegue a chave em:
[https://ai.google.dev/](https://ai.google.dev/)

---

## ê°Å¸âÂ¹ PASSO 4 ê¢â¬â Criar estrutura de pastas

```mkdir reference-images
mkdir outputs
mkdir -p .claude/skills/banana-image-gen```

Estrutura final deve ficar assim:

```banana-squad/
ê¢ââ
ê¢âÅê¢ââ¬ê¢ââ¬ .env
ê¢âÅê¢ââ¬ê¢ââ¬ CLAUDE.md
ê¢âÅê¢ââ¬ê¢ââ¬ paperbanana.md
ê¢âÅê¢ââ¬ê¢ââ¬ gemini-3-image-api-guide.md
ê¢âÅê¢ââ¬ê¢ââ¬ spawn-team-prompt.md
ê¢ââ
ê¢âÅê¢ââ¬ê¢ââ¬ reference-images/
ê¢âÅê¢ââ¬ê¢ââ¬ outputs/
ê¢ââ
ê¢ââê¢ââ¬ê¢ââ¬ .claude/
    ê¢ââê¢ââ¬ê¢ââ¬ skills/
        ê¢ââê¢ââ¬ê¢ââ¬ banana-image-gen/
            ê¢ââê¢ââ¬ê¢ââ¬ SKILL.md```

---

## ê°Å¸âÂ¹ PASSO 5 ê¢â¬â Colocar os arquivos

Copie para dentro do projeto:

* CLAUDE.md
* paperbanana.md
* gemini-3-image-api-guide.md
* spawn-team-prompt.md
* banana-squad.skill (renomeie para `SKILL.md` dentro da pasta skill)

---

## ê°Å¸âÂ¹ PASSO 6 ê¢â¬â Ativar Agent Teams no Claude Code

Mac/Linux:

```export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1```

Ou no `settings.json`:

```{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}```

---

## ê°Å¸âÂ¹ PASSO 7 ê¢â¬â Abrir Claude Code dentro da pasta

```claude .```

Agora o sistema estêÂ¡ implantado.

---

# ê°Å¸Â§Â  PARTE 2 ê¢â¬â COMO USAR

VocêÂª tem duas opêÂ§êÂµes:

---

# ê¢Åâ¦ OPêâ¡êÆO A ê¢â¬â Manual (spawn-team-prompt)

1. Abra `spawn-team-prompt.md`
2. Copie o conteêÂºdo inteiro
3. Cole no Claude Code
4. Ele vai fazer as perguntas obrigatêÂ³rias
5. Responda
6. Aguarde o pipeline rodar
7. Veja imagens na pasta `outputs/`

---

# ê¢Åâ¦ OPêâ¡êÆO B ê¢â¬â Usando o Skill (recomendado)

Dentro do Claude Code, digite:

```/banana-image-gen```

ou o nome definido no skill.

Ele irêÂ¡:

1. Fazer perguntas
2. Criar agentes
3. Rodar pipeline
4. Gerar 5 versêÂµes
5. Avaliar
6. Mostrar ranking
7. Encerrar agentes automaticamente

---

# ê°Å¸Å½Â¯ Exemplo real de uso

Ele vai perguntar:

* O que deseja gerar?
* Qual estilo?
* Qual proporêÂ§êÂ£o?
* ResoluêÂ§êÂ£o?
* Texto?
* ReferêÂªncia?
* Uso final?
* Cores?
* O que evitar?

VocêÂª responde algo como:

> Quero um infogrêÂ¡fico estilo Visual Capitalist sobre investimento global em IA em 2026, 16:9, 2K, estilo editorial moderno.

Ele faz o resto.

---

# ê°Å¸âÂ¦ Resultado

Na pasta:

```outputs/```

VocêÂª terêÂ¡:

```ai-investment-v1-faithful.png
ai-investment-v2-enhanced.png
ai-investment-v3-alt-composition.png
ai-investment-v4-style-variation.png
ai-investment-v5-bold.png```

E o Critic dirêÂ¡ qual êÂ© a melhor.

---

# ê°Å¸âÂ Para iterar

VocêÂª pode dizer:

> Iterar sobre a v4, melhorar legibilidade do texto.

Ele roda novamente sêÂ³ naquela direêÂ§êÂ£o.

---

# ê°Å¸âÂ° Custo estimado

Cada execuêÂ§êÂ£o:

* 5 imagens 2K
* * iteraêÂ§êÂ£o crêÂ­tica

Pode consumir tokens + custo de imagem.

Sempre usar graceful shutdown para nêÂ£o deixar agentes rodando.

---

# ê°Å¸Â§Â© RESUMO ULTRA DIRETO

Implantar:

1. Criar pasta
2. Instalar dependêÂªncias
3. Colocar API key
4. Organizar arquivos
5. Ativar agent teams

Usar:

1. Rodar skill
2. Responder perguntas
3. Aguardar
4. Ver outputs

---

**ARCKHê** êÂ· 2026-02-15

# ê°Å¸Å½Â¯ Na prêÂ¡tica, o que esse projeto faz?

Ele cria um **sistema automêÂ¡tico que gera imagens profissionais (infogrêÂ¡ficos, diagramas, thumbnails, grêÂ¡ficos) usando uma equipe de agentes que trabalham juntos**, em vez de um êÂºnico prompt simples.

---

# ê°Å¸Â§Â  Em termos simples

VocêÂª diz:

> ê¢â¬ÅQuero um infogrêÂ¡fico nesse estilo sobre investimento em IA em 2026.ê¢â¬Â

E o sistema:

1. Faz perguntas para entender exatamente o que vocêÂª quer
2. Analisa imagens de referêÂªncia
3. Cria 5 versêÂµes diferentes
4. Avalia qual ficou melhor
5. Recomenda a melhor
6. Permite iterar automaticamente

Tudo isso sozinho.

---

# ê°Å¸ââ O que acontece por trêÂ¡s

Em vez de fazer:

```"gere um infogrêÂ¡fico sobre IA"```

Ele faz:

### ê°Å¸Â§âê¢â¬Âê°Å¸âÂ¼ Lead

Organiza tudo e faz perguntas.

### ê°Å¸âÂ Research Agent

Analisa referêÂªncias e extrai:

* Estilo
* Layout
* Cores
* Tipografia
* Estrutura visual

### ê¢ÅÂê¯Â¸Â Prompt Architect

Escreve 5 prompts extremamente detalhados (nêÂ£o lista de palavras).

### ê°Å¸Å½Â¨ Generator

Chama a API do Gemini (Nano Banana) e gera 5 imagens.

### ê°Å¸Â§Â  Critic

Avalia as imagens em:

* Fidelidade
* Clareza
* Limpeza visual
* EstêÂ©tica

Depois ranqueia e escolhe a melhor.

---

# ê°Å¸âÂ¦ O que vocêÂª ganha na prêÂ¡tica

Ele serve para gerar automaticamente:

* ê°Å¸âÅ  InfogrêÂ¡ficos estilo Visual Capitalist
* ê°Å¸âË GrêÂ¡ficos estatêÂ­sticos
* ê°Å¸Â§Â¾ Diagramas metodolêÂ³gicos
* ê°Å¸Â§Â  Diagramas têÂ©cnicos
* ê°Å¸âÂº Thumbnails de YouTube
* ê°Å¸âÂ¼ê¯Â¸Â IlustraêÂ§êÂµes profissionais
* ê°Å¸ÂÂ¢ Material visual corporativo

---

# ê°Å¸Å¡â¬ Qual êÂ© a grande diferenêÂ§a?

Prompt comum = tentativa êÂºnica
Esse sistema = processo estruturado com controle de qualidade

Ele transforma geraêÂ§êÂ£o de imagem em:

> Uma mini agêÂªncia de design automatizada

---

# ê°Å¸âË Por que isso importa?

Porque:

* A maioria das IAs gera algo ê¢â¬Åokê¢â¬Â
* Esse sistema gera algo ê¢â¬ÅpublicêÂ¡velê¢â¬Â

Ele melhora:

* Estrutura
* Clareza
* EstêÂ©tica
* PrecisêÂ£o

---

**ARCKHê** êÂ· 2026-02-15

Vou organizar do mais conceitual ê¢â â mais têÂ©cnico ê¢â â mais operacional.

---

# ê°Å¸âË 1ê¯Â¸Âê¢ÆÂ£ `paperbanana.md`

ê°Å¸ââ Fonte: 

## O que êÂ©?

êâ° o **paper cientêÂ­fico original do Google** que propêÂµe o framework PaperBanana.

## Para que serve?

Ele fornece:

* A arquitetura de 5 agentes
* O conceito de crêÂ­tica iterativa
* O mêÂ©todo de avaliaêÂ§êÂ£o (4 mêÂ©tricas)
* A lêÂ³gica de retrieval + planning + styling + critic loop
* EvidêÂªncias experimentais

## Em resumo:

êâ° a **base teêÂ³rica** de tudo.

Sem ele, a Banana Squad seria apenas um pipeline de geraêÂ§êÂ£o comum.
Com ele, vira um sistema estruturado e validado academicamente.

---

# ê°Å¸ââ 2ê¯Â¸Âê¢ÆÂ£ `CLAUDE (6).md`

ê°Å¸ââ Fonte: 

## O que êÂ©?

êâ° o **arquivo de contexto do projeto no Claude Code**.

Funciona como o ê¢â¬Åmanual operacionalê¢â¬Â do sistema.

## O que ele define?

* Como o pipeline funciona
* Regras obrigatêÂ³rias
* Estrutura de pastas
* Como salvar outputs
* Como usar a API
* Regras do Lead
* Regras de geraêÂ§êÂ£o
* Como nomear arquivos
* InstalaêÂ§êÂ£o de dependêÂªncias
* Modelo padrêÂ£o (gemini-3-pro-image-preview)

## Em resumo:

êâ° o **manual prêÂ¡tico que transforma a teoria do paper em sistema funcional.**

PaperBanana = teoria
CLAUDE.md = execuêÂ§êÂ£o prêÂ¡tica

---

# ê¢Å¡â¢ê¯Â¸Â 3ê¯Â¸Âê¢ÆÂ£ `gemini-3-image-api-guide.md`

ê°Å¸ââ Fonte: 

## O que êÂ©?

êâ° o guia têÂ©cnico completo da API do Gemini 3 Pro (Nano Banana).

## Ele contêÂ©m:

* Como autenticar
* Como chamar a API (Python / JS / REST)
* Como gerar imagem
* Como editar imagem
* Multi-imagem
* Multi-turn chat
* Google Search grounding
* ResoluêÂ§êÂµes (1K, 2K, 4K)
* Aspect ratios
* Thinking mode
* Prompting best practices
* LimitaêÂ§êÂµes

## Em resumo:

êâ° o **manual têÂ©cnico da engine de geraêÂ§êÂ£o**.

Se CLAUDE.md diz ê¢â¬Åo que fazerê¢â¬Â,
o API Guide diz ê¢â¬Åcomo fazerê¢â¬Â.

---

# ê°Å¸Â§Â  4ê¯Â¸Âê¢ÆÂ£ `spawn-team-prompt.md`

ê°Å¸ââ Fonte: 

## O que êÂ©?

êâ° o **mega prompt que cria a Banana Squad dentro do Claude Code**.

## O que ele faz?

Quando vocêÂª cola ele no Claude:

* Cria os agentes
* Define papêÂ©is
* Define regras
* Define como eles se comunicam
* Define como o Lead deve agir
* Define perguntas obrigatêÂ³rias
* Define fluxo de execuêÂ§êÂ£o

## Em resumo:

êâ° o **arquivo que literalmente dêÂ¡ vida êÂ  equipe de agentes**.

Sem ele, nêÂ£o existe Banana Squad.

---

# ê°Å¸ÂÅ 5ê¯Â¸Âê¢ÆÂ£ `banana-squad.skill`

(arquivo de skill do Claude Code)

## O que êÂ©?

êâ° a versêÂ£o automatizada do spawn-team.

Transforma o mega prompt em um **comando reutilizêÂ¡vel**.

Exemplo:

```/banana-squad```

Em vez de colar o mega prompt toda vez.

## O que ele faz?

* Spawna a equipe automaticamente
* Executa o fluxo
* Garante shutdown correto
* Evita desperdêÂ­cio de tokens

## Em resumo:

êâ° a **versêÂ£o ê¢â¬Åprodutoê¢â¬Â do sistema**.
Automatiza o processo.

---

# ê°Å¸Â§Â© Como todos os arquivos se conectam

```paperbanana.md
        ê¢â â (teoria)
CLAUDE.md
        ê¢â â (regras prêÂ¡ticas)
gemini-3-image-api-guide.md
        ê¢â â (implementaêÂ§êÂ£o têÂ©cnica)
spawn-team-prompt.md
        ê¢â â (criaêÂ§êÂ£o da equipe)
banana-squad.skill
        ê¢â â (automaêÂ§êÂ£o final)```

---

# ê°Å¸Ââê¯Â¸Â Se fosse comparar com uma empresa

| Arquivo                     | Equivalente                              |
| --------------------------- | ---------------------------------------- |
| paperbanana.md              | O artigo cientêÂ­fico que explica o mêÂ©todo |
| CLAUDE.md                   | O manual interno da empresa              |
| gemini-3-image-api-guide.md | O manual da mêÂ¡quina de produêÂ§êÂ£o          |
| spawn-team-prompt.md        | O contrato que define os funcionêÂ¡rios    |
| banana-squad.skill          | O botêÂ£o ê¢â¬ÅExecutar Sistemaê¢â¬Â               |

---

# ê°Å¸Å½Â¯ Em uma frase cada:

* **paperbanana.md** ê¢â â A teoria cientêÂ­fica.
* **CLAUDE.md** ê¢â â As regras do projeto.
* **gemini-3-image-api-guide.md** ê¢â â Como usar a API.
* **spawn-team-prompt.md** ê¢â â Cria os agentes.
* **banana-squad.skill** ê¢â â Automatiza tudo.

---

**ARCKHê** êÂ· 2026-02-15

Planejamento estruturado
* ê°Å¸Å½Â¨ PadronizaêÂ§êÂ£o estêÂ©tica
* ê°Å¸âÂ¼ê¯Â¸Â GeraêÂ§êÂ£o multimodal
* ê°Å¸âÂ Loop de crêÂ­tica iterativa

Resultado:
ê¢â â Diagramas acadêÂªmicos com qualidade prêÂ³xima (e êÂ s vezes superior) êÂ  humana
ê¢â â Processo totalmente automatizêÂ¡vel
ê¢â â AplicêÂ¡vel a qualquer domêÂ­nio que exija padrêÂµes visuais rêÂ­gidos

---

**ARCKHê** êÂ· 2026-02-15

# ê°Å¸ÂÅ 1. PaperBanana (O Paper CientêÂ­fico)

ê°Å¸ââ Fonte: 

## ê°Å¸Å½Â¯ Objetivo

Automatizar a geraêÂ§êÂ£o de **diagramas metodolêÂ³gicos e grêÂ¡ficos estatêÂ­sticos acadêÂªmicos** com qualidade de publicaêÂ§êÂ£o (ex: NeurIPS).

## ê°Å¸Â§Â  Problema

Modelos de IA conseguem:

* Escrever papers
* Rodar experimentos
* Gerar cêÂ³digo

Mas **nêÂ£o conseguem gerar figuras acadêÂªmicas com fidelidade e estêÂ©tica profissional consistente**.

---

## ê°Å¸Ââê¯Â¸Â Arquitetura Agentic (5 Agentes)

1. **Retriever** ê¢â¬â busca referêÂªncias relevantes
2. **Planner** ê¢â¬â transforma texto em descriêÂ§êÂ£o detalhada do diagrama
3. **Stylist** ê¢â¬â aplica diretrizes estêÂ©ticas acadêÂªmicas
4. **Visualizer** ê¢â¬â gera imagem (ou cêÂ³digo para grêÂ¡ficos)
5. **Critic** ê¢â¬â avalia e refina em loop iterativo (3 rodadas)

---

## ê°Å¸âÂ Loop de Refinamento

O Critic:

* Compara com o texto original
* Corrige erros factuais
* Ajusta estêÂ©tica e clareza
* Gera nova descriêÂ§êÂ£o

Itera **T = 3 vezes** atêÂ© chegar ao resultado final.

---

## ê°Å¸âÅ  MêÂ©tricas de AvaliaêÂ§êÂ£o

Avaliado em 4 dimensêÂµes:

1. **Faithfulness** (fidelidade ao conteêÂºdo)
2. **Conciseness** (sem poluiêÂ§êÂ£o visual)
3. **Readability** (clareza estrutural)
4. **Aesthetics** (qualidade visual)

Resultado:
PaperBanana supera baselines em todas as mêÂ©tricas (+17% overall).

---

## ê°Å¸âË ExtensêÂ£o para GrêÂ¡ficos EstatêÂ­sticos

Para grêÂ¡ficos:

* Visualizer gera **cêÂ³digo Python (Matplotlib)** ao invêÂ©s de imagem direta
* Critic valida precisêÂ£o numêÂ©rica
* Melhor desempenho que geraêÂ§êÂ£o direta por imagem

Insight importante:

* **Imagem = mais bonita**
* **CêÂ³digo = mais fiel numericamente**
* Melhor soluêÂ§êÂ£o: hêÂ­brido

---

## ê¢Å¡Â ê¯Â¸Â LimitaêÂ§êÂµes

* SaêÂ­da êÂ© raster (nêÂ£o vetorial)
* Pequenos erros de conectividade ainda acontecem
* Trade-off entre padronizaêÂ§êÂ£o estêÂ©tica e diversidade
* AvaliaêÂ§êÂ£o automêÂ¡tica ainda tem desafios

---

# ê°Å¸Â§Â  2. Banana Squad (ImplementaêÂ§êÂ£o PrêÂ¡tica no Claude Code)

ê°Å¸ââ Fonte: 

êâ° a versêÂ£o prêÂ¡tica inspirada no PaperBanana.

## ê°Å¸ââ Pipeline

```UsuêÂ¡rio
ê¢â â
Perguntas obrigatêÂ³rias
ê¢â â
Research Agent
ê¢â â
Prompt Architect
ê¢â â
Generator (Gemini 3 Pro)
ê¢â â
Critic
ê¢â â
5 variaêÂ§êÂµes finais```

---

## ê°Å¸âÅ Regras CrêÂ­ticas

### 1ê¯Â¸Âê¢ÆÂ£ Sempre perguntar antes de gerar

* Tema
* Estilo
* Aspect ratio
* ResoluêÂ§êÂ£o
* Texto na imagem
* ReferêÂªncia especêÂ­fica
* Cores
* Uso final

---

### 2ê¯Â¸Âê¢ÆÂ£ Sempre gerar 5 variaêÂ§êÂµes

1. Faithful
2. Enhanced
3. Alternative Composition
4. Style Variation
5. Bold/Creative

Nunca gerar apenas uma.

---

### 3ê¯Â¸Âê¢ÆÂ£ Prompts narrativos (nêÂ£o lista de palavras)

Ruim:

```cat, wizard hat, cute, soft light```

Bom:

```A photorealistic portrait of a fluffy ginger cat wearing...```

---

### 4ê¯Â¸Âê¢ÆÂ£ Modelo padrêÂ£o

`gemini-3-pro-image-preview`

* ResoluêÂ§êÂ£o padrêÂ£o: `"2K"`
* Aspect ratio padrêÂ£o: `"16:9"`

---

# ê°Å¸Å½Â¨ 3. Gemini 3 Pro Image API (Nano Banana Pro)

ê°Å¸ââ Fonte: 

## ê°Å¸âÂ¥ Modelos

| Modelo                     | Uso                   |
| -------------------------- | --------------------- |
| gemini-2.5-flash-image     | RêÂ¡pido                |
| gemini-3-pro-image-preview | Profissional (atêÂ© 4K) |

---

## ê¢Å¡â¢ê¯Â¸Â Recursos

* AtêÂ© 14 imagens de referêÂªncia
* GeraêÂ§êÂ£o e ediêÂ§êÂ£o
* Multi-turn chat
* Google Search grounding
* ResoluêÂ§êÂ£o atêÂ© 4K
* Aspect ratios variados

---

## ê°Å¸âÂ ResoluêÂ§êÂµes

| Tamanho | Pixels aproximados |
| ------- | ------------------ |
| 1K      | ~1024px            |
| 2K      | ~2048px            |
| 4K      | ~4096px            |

ê¢Å¡Â ê¯Â¸Â Deve usar `"2K"` com K maiêÂºsculo.

---

## ê°Å¸Â§Â  Melhor PrêÂ¡tica de Prompt

* Ser especêÂ­fico
* Usar termos fotogrêÂ¡ficos
* Controlar iluminaêÂ§êÂ£o
* Descrever textura
* Controlar êÂ¢ngulo de cêÂ¢mera
* Iterar conversacionalmente

---

# ê°Å¸Å½Â¨ 4. Guia EstêÂ©tico NeurIPS 2025

O Paper extraiu padrêÂµes visuais dominantes:

### Diagramas

* PastêÂ©is suaves
* Containers arredondados
* Layout modular
* Serif para variêÂ¡veis matemêÂ¡ticas
* Sans-serif para labels
* Nada de estilo ê¢â¬ÅPowerPoint defaultê¢â¬Â

### GrêÂ¡ficos

* Fundo branco
* Linhas tracejadas leves
* Paletas Viridis/Magma (sem Rainbow/Jet)
* Marcadores geomêÂ©tricos em line charts
* Heatmaps com cêÂ©lulas quadradas
* Legendas internas

---

# ê°Å¸Ââ  ConclusêÂ£o Geral

O sistema combina:

* ê°Å¸âÂ RecuperaêÂ§êÂ£o de referêÂªncias
* ê°Å¸Â§Â 

---

**ARCKHê** êÂ· 2026-02-15

estruturado de crêÂ­tica

êâ° possêÂ­vel criar **grêÂ¡ficos e imagens profissionais com um êÂºnico prompt**, usando uma arquitetura inteligente de agentes.

---

**ARCKHê** êÂ· 2026-02-15

## ê°Å¸Å½Â¯ Ideia Principal

Combinar **Claude Code Agent Teams** com **Nano Banana (Gemini 3 Pro API)** usando o framework do paper **ê¢â¬ÅPaper Bananaê¢â¬Â** para gerar **ilustraêÂ§êÂµes e grêÂ¡ficos profissionais com um êÂºnico prompt**, sem precisar de Photoshop ou habilidades de design.

A chave êÂ© usar um **time de agentes especializados** que trabalham juntos em um ciclo com **crêÂ­tica e iteraêÂ§êÂ£o**.

---

# ê°Å¸âË O que êÂ© o ê¢â¬ÅPaper Bananaê¢â¬Â?

êâ° um paper do Google que propêÂµe tratar geraêÂ§êÂ£o de imagens como uma **agêÂªncia de design com especialistas**, em vez de um êÂºnico modelo tentando fazer tudo.

## ê°Å¸âÅ½ Problema identificado

Modelos de IA conseguiam:

* Escrever papers
* Rodar experimentos
* Revisar literatura

Mas **nêÂ£o conseguiam gerar diagramas cientêÂ­ficos com precisêÂ£o consistente**.

## ê°Å¸âÂ¡ SoluêÂ§êÂ£o proposta

Criar um **framework agentic com papêÂ©is especializados**:

1. **Retriever (Pesquisador)**
   Busca imagens de referêÂªncia.

2. **Planner (Planejador)**
   Converte conceitos em descriêÂ§êÂµes visuais detalhadas.

3. **Stylist (Estilista)**
   Aplica diretrizes estêÂ©ticas.

4. **Visualizer (Gerador)**
   Cria a imagem em mêÂºltiplas tentativas.

5. **Critic (CrêÂ­tico)**
   Avalia e gera feedback iterativo.

---

## ê°Å¸âÂ O Segredo: Loop de CrêÂ­tica

O grande insight do paper:

* Sem crêÂ­tica ê¢â â ~45% de precisêÂ£o
* Com 1 a 3 rodadas de crêÂ­tica ê¢â â +10% de melhoria

A crêÂ­tica melhora:

* Fidelidade
* Clareza
* EstêÂ©tica
* Polimento visual

ê°Å¸ââ° **ConclusêÂ£o:** O agente crêÂ­tico êÂ© a arma secreta.

---

# ê°Å¸ÂÅ ImplementaêÂ§êÂ£o: ê¢â¬ÅBanana Squadê¢â¬Â

O autor cria sua prêÂ³pria equipe de agentes dentro do Claude Code.

## ê°Å¸ââ 1. Lead (Orquestrador)

* NêÂ£o executa tarefas
* Faz perguntas de clarificaêÂ§êÂ£o
* Direciona trabalho aos agentes
* Apresenta resultados ranqueados

---

## ê°Å¸âÂ¬ 2. Research Agent

Analisa imagens de referêÂªncia e extrai:

* Estilo
* Cores
* ComposiêÂ§êÂ£o
* Layout
* Branding
* Estrutura visual

TambêÂ©m lêÂª:

* Guia da API Gemini
* DocumentaêÂ§êÂ£o têÂ©cnica

---

## ê°Å¸Ââ 3. Prompt Architect

Cria **5 prompts narrativos detalhados** (nêÂ£o lista de palavras-chave).

Cada prompt inclui:

* Sujeito
* Ambiente
* IluminaêÂ§êÂ£o
* êângulo de cêÂ¢mera
* Mood
* Texturas
* Cores
* ComposiêÂ§êÂ£o

Objetivo: manter estilo, variar narrativa.

---

## ê°Å¸Å½Â¨ 4. Generator Agent

* Usa Gemini 3 Pro via Nano Banana API
* Gera 5 imagens
* Salva na pasta ê¢â¬Åoutputsê¢â¬Â

---

## ê°Å¸Â§Â  5. Critic Agent

Avalia em 4 KPIs:

1. **Faithfulness** ê¢â â Fidelidade ao pedido
2. **Conciseness** ê¢â â Sem poluiêÂ§êÂ£o visual
3. **Readability** ê¢â â Clareza e legibilidade
4. **Beauty** ê¢â â Qualidade estêÂ©tica profissional

Depois:

* Rankeia de 1 a 5
* Decide se precisa iterar novamente

---

# ê°Å¸ââ Fluxo de Trabalho

Lead
ê¢â â Researcher
ê¢â â Prompt Architect
ê¢â â Generator
ê¢â â Critic (loop atêÂ© satisfatêÂ³rio)

---

# ê°Å¸ÅÂ Exemplos PrêÂ¡ticos

O sistema foi usado para:

* Recriar grêÂ¡ficos estilo Visual Capitalist
* Aplicar o mesmo design a novos temas
* Criar infogrêÂ¡ficos sobre:

  * Consumo global per capita
  * Investimento em IA atêÂ© 2026
  * EstatêÂ­sticas futuras (com pesquisa via web)

Tudo com mêÂ­nima intervenêÂ§êÂ£o manual.

---

# ê°Å¸Â§Â© Estrutura do Projeto

Arquivos incluêÂ­dos:

* Prompt para spawn da equipe
* Claude.md (contexto do projeto)
* Guia da API Gemini
* Pasta de imagens referêÂªncia (organizadas por estilo, composiêÂ§êÂ£o etc.)
* Pasta ê¢â¬Åoutputsê¢â¬Â com todas as variaêÂ§êÂµes geradas

---

# ê¢Å¡â¢ê¯Â¸Â AutomaêÂ§êÂ£o com Skill / Slash Command

Se for repetir o processo:

* Criar comando tipo: `banana squad`
* Ele:

  * Pergunta requisitos
  * Cria time
  * Executa pipeline
  * Apresenta ranking
  * Faz shutdown automêÂ¡tico

ê¢Å¡Â ê¯Â¸Â Importante:
Encerrar agentes apêÂ³s uso para evitar gasto excessivo de tokens.

---

# ê°Å¸âÂ¥ Principais Insights 

ê¢Åâê¯Â¸Â GeraêÂ§êÂ£o de imagens melhora muito com arquitetura multiagente
ê¢Åâê¯Â¸Â CrêÂ­tica iterativa êÂ© mais importante que fine-tuning
ê¢Åâê¯Â¸Â Mostrar bons exemplos êÂ© melhor que treinar do zero
ê¢Åâê¯Â¸Â Estrutura > Prompt isolado
ê¢Åâê¯Â¸Â Sistema pode ser aplicado a:

* Thumbnails
* Diagramas
* InfogrêÂ¡ficos
* IlustraêÂ§êÂµes têÂ©cnicas
* Design automatizado

---

# ê°Å¸Å¡â¬ ConclusêÂ£o

Combinando:

* Framework do Paper Banana
* Claude Code Agent Teams
* Nano Banana (Gemini 3 Pro API)
* Loop

---

**ARCKHê** êÂ· 2026-02-15

**Claude Code Agent Teams** +**Nano Banana**

---

**ARCKHê** êÂ· 2026-02-15

https://chatgpt.com/c/698e349c-19e0-832c-b895-e44deeae9f3f
