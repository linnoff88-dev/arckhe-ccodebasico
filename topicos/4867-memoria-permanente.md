# Memoria Permanente

> TÃ³pico 4867 Â· 2 mensagens Ãºteis de 9 totais

---

**ARCKHÉ** Â· 2026-04-09

ðŸ§  Dando memÃ³ria permanente ao Claude Code

Um dos maiores problemas dos agentes de IA no desenvolvimento Ã© simples:
eles esquecem tudo entre as sessÃµes.

VocÃª fecha o Claude Code, volta no dia seguinteâ€¦
e precisa explicar novamente arquitetura, decisÃµes e contexto do projeto.

O projeto Claude-Mem resolve exatamente isso.

Ele Ã© um plugin open-source que adiciona memÃ³ria persistente de longo prazo ao Claude Code (com suporte tambÃ©m ao Gemini CLI e gateways como OpenClaw).


ðŸš€ O que o Claude-Mem faz

O plugin captura automaticamente o que acontece durante as sessÃµes:

â€¢ prompts do usuÃ¡rio
â€¢ comandos executados
â€¢ alteraÃ§Ãµes de arquivos
â€¢ uso de ferramentas
â€¢ decisÃµes arquiteturais

Essas informaÃ§Ãµes sÃ£o entÃ£o comprimidas semanticamente usando IA e armazenadas para uso futuro.

Na prÃ³xima sessÃ£o, o sistema injeta apenas o contexto relevante de volta no agente.

Resultado: o Claude continua exatamente de onde parou.


âš™ï¸ Como a arquitetura funciona

O sistema possui alguns componentes interessantes:

ðŸ”„ Hooks automÃ¡ticos

Observam eventos importantes da sessÃ£o:

â€¢ inÃ­cio
â€¢ envio de prompts
â€¢ uso de ferramentas
â€¢ parada
â€¢ encerramento

ðŸ§  CompressÃ£o com IA

As interaÃ§Ãµes sÃ£o resumidas usando o Claude Agent SDK, reduzindo drasticamente o consumo de tokens.

ðŸ—„ï¸ Armazenamento hÃ­brido

â€¢ SQLite (FTS5) â†’ busca textual rÃ¡pida
â€¢ Chroma Vector DB â†’ busca semÃ¢ntica

ðŸ“Š RecuperaÃ§Ã£o progressiva de contexto

O sistema busca memÃ³ria em trÃªs nÃ­veis:

1ï¸âƒ£ resumo leve
2ï¸âƒ£ contexto cronolÃ³gico
3ï¸âƒ£ detalhes completos apenas quando necessÃ¡rio

Isso pode reduzir o consumo de tokens em atÃ© 10x.


ðŸŒ Interface e ferramentas

O Claude-Mem tambÃ©m cria um servidor local com:

â€¢ painel web em tempo real
â€¢ histÃ³rico de observaÃ§Ãµes
â€¢ API local para consultas de memÃ³ria
â€¢ suporte a citaÃ§Ãµes por ID


ðŸ“Š AdoÃ§Ã£o do projeto

O projeto jÃ¡ ultrapassou:

â­ 45k estrelas no GitHub
ðŸ´ 3k+ forks

E continua recebendo atualizaÃ§Ãµes frequentes.


ðŸ’¡ Minha leitura

Estamos entrando em uma nova fase no uso de agentes de IA.

NÃ£o basta apenas ter modelos poderosos â€”
Ã© preciso dar a eles memÃ³ria e continuidade de contexto.

Projetos como o Claude-Mem sÃ£o um passo importante para transformar agentes em verdadeiros colaboradores de longo prazo no desenvolvimento.

---

**ARCKHÉ** Â· 2026-04-09

https://github.com/thedotmack/claude-mem
