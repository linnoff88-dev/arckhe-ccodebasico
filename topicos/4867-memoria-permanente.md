# Memoria Permanente

> TêÂ³pico 4867 êÂ· 2 mensagens êÂºteis de 9 totais

---

**ARCKHê** êÂ· 2026-04-09

ê°Å¸Â§Â  Dando memêÂ³ria permanente ao Claude Code

Um dos maiores problemas dos agentes de IA no desenvolvimento êÂ© simples:
eles esquecem tudo entre as sessêÂµes.

VocêÂª fecha o Claude Code, volta no dia seguinteê¢â¬Â¦
e precisa explicar novamente arquitetura, decisêÂµes e contexto do projeto.

O projeto Claude-Mem resolve exatamente isso.

Ele êÂ© um plugin open-source que adiciona memêÂ³ria persistente de longo prazo ao Claude Code (com suporte tambêÂ©m ao Gemini CLI e gateways como OpenClaw).


ê°Å¸Å¡â¬ O que o Claude-Mem faz

O plugin captura automaticamente o que acontece durante as sessêÂµes:

ê¢â¬Â¢ prompts do usuêÂ¡rio
ê¢â¬Â¢ comandos executados
ê¢â¬Â¢ alteraêÂ§êÂµes de arquivos
ê¢â¬Â¢ uso de ferramentas
ê¢â¬Â¢ decisêÂµes arquiteturais

Essas informaêÂ§êÂµes sêÂ£o entêÂ£o comprimidas semanticamente usando IA e armazenadas para uso futuro.

Na prêÂ³xima sessêÂ£o, o sistema injeta apenas o contexto relevante de volta no agente.

Resultado: o Claude continua exatamente de onde parou.


ê¢Å¡â¢ê¯Â¸Â Como a arquitetura funciona

O sistema possui alguns componentes interessantes:

ê°Å¸ââ Hooks automêÂ¡ticos

Observam eventos importantes da sessêÂ£o:

ê¢â¬Â¢ inêÂ­cio
ê¢â¬Â¢ envio de prompts
ê¢â¬Â¢ uso de ferramentas
ê¢â¬Â¢ parada
ê¢â¬Â¢ encerramento

ê°Å¸Â§Â  CompressêÂ£o com IA

As interaêÂ§êÂµes sêÂ£o resumidas usando o Claude Agent SDK, reduzindo drasticamente o consumo de tokens.

ê°Å¸ââê¯Â¸Â Armazenamento hêÂ­brido

ê¢â¬Â¢ SQLite (FTS5) ê¢â â busca textual rêÂ¡pida
ê¢â¬Â¢ Chroma Vector DB ê¢â â busca semêÂ¢ntica

ê°Å¸âÅ  RecuperaêÂ§êÂ£o progressiva de contexto

O sistema busca memêÂ³ria em trêÂªs nêÂ­veis:

1ê¯Â¸Âê¢ÆÂ£ resumo leve
2ê¯Â¸Âê¢ÆÂ£ contexto cronolêÂ³gico
3ê¯Â¸Âê¢ÆÂ£ detalhes completos apenas quando necessêÂ¡rio

Isso pode reduzir o consumo de tokens em atêÂ© 10x.


ê°Å¸ÅÂ Interface e ferramentas

O Claude-Mem tambêÂ©m cria um servidor local com:

ê¢â¬Â¢ painel web em tempo real
ê¢â¬Â¢ histêÂ³rico de observaêÂ§êÂµes
ê¢â¬Â¢ API local para consultas de memêÂ³ria
ê¢â¬Â¢ suporte a citaêÂ§êÂµes por ID


ê°Å¸âÅ  AdoêÂ§êÂ£o do projeto

O projeto jêÂ¡ ultrapassou:

ê¢Â­Â 45k estrelas no GitHub
ê°Å¸ÂÂ´ 3k+ forks

E continua recebendo atualizaêÂ§êÂµes frequentes.


ê°Å¸âÂ¡ Minha leitura

Estamos entrando em uma nova fase no uso de agentes de IA.

NêÂ£o basta apenas ter modelos poderosos ê¢â¬â
êÂ© preciso dar a eles memêÂ³ria e continuidade de contexto.

Projetos como o Claude-Mem sêÂ£o um passo importante para transformar agentes em verdadeiros colaboradores de longo prazo no desenvolvimento.

---

**ARCKHê** êÂ· 2026-04-09

https://github.com/thedotmack/claude-mem
