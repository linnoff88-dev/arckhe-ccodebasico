# Vazamento CLI 2026 - Fontes

> TÃ³pico 4418 Â· 6 mensagens Ãºteis de 16 totais

---

**Rui Oscar Muhlbach** Â· 2026-04-02

Pessoal me desculpem mas fiquei um pouco perdido e eu acabei perdendo de coletar no github os arquivos completos. AlguÃ©m pode me dar uma orientaÃ§Ã£o?

---

**ARCKHÉ** Â· 2026-04-01

https://youtu.be/MS7Hj4tNBzY

---

**ARCKHÉ** Â· 2026-04-01

https://youtu.be/LsfAJcRwKR8

---

**ARCKHÉ** Â· 2026-04-01

O conteÃºdo explica que o Claude Code nÃ£o deve ser visto apenas como um chatbot no terminal, mas sim como um sistema completo de agentes. A ideia central Ã© que seu valor nÃ£o estÃ¡ sÃ³ nos prompts, mas principalmente na forma como ele organiza comandos, memÃ³ria, permissÃµes, contexto e integraÃ§Ãµes.

Um dos pontos principais Ã© que existem muitos comandos internos Ãºteis, e a maioria dos usuÃ¡rios aproveita sÃ³ uma pequena parte deles. Comandos como `/init`, `/plan`, `/compact`, `/review`, `/context`, `/cost`, `/summary` e `/resume` ajudam a estruturar melhor o trabalho, planejar antes de executar, reduzir custo de contexto, revisar cÃ³digo e retomar sessÃµes com mais eficiÃªncia.

Outro destaque Ã© o arquivo `CLAUDE.md`, que funciona como uma espÃ©cie de manual operacional do projeto. Em vez de servir como documentaÃ§Ã£o longa, ele deveria registrar regras prÃ¡ticas, padrÃµes, restriÃ§Ãµes e convenÃ§Ãµes que orientam o comportamento do Claude Code em todas as sessÃµes.

O texto tambÃ©m diz que a lentidÃ£o ou o excesso de confirmaÃ§Ãµes muitas vezes nÃ£o Ã© problema de prompt, mas de permissÃµes. A recomendaÃ§Ã£o Ã© configurar regras automÃ¡ticas para aÃ§Ãµes recorrentes, evitando que o sistema peÃ§a autorizaÃ§Ã£o o tempo todo.

AlÃ©m disso, o material sugere que a arquitetura foi pensada para trabalho multiagente, ou seja, para dividir tarefas complexas em etapas ou subtarefas paralelas, em vez de tentar resolver tudo com um Ãºnico prompt enorme.

TambÃ©m sÃ£o destacados o MCP, plugins e skills como a verdadeira camada de extensÃ£o da ferramenta. Isso permitiria conectar o Claude Code a bancos de dados, APIs, ferramentas internas e fluxos repetitivos, tornando o sistema mais Ãºtil e adaptado ao contexto de uso.

Por fim, a conclusÃ£o Ã© que usuÃ¡rios avanÃ§ados nÃ£o se destacam apenas por escrever prompts melhores, mas por montar um ambiente de operaÃ§Ã£o melhor: manter o `CLAUDE.md` bem definido, dominar os comandos, ajustar permissÃµes, dividir tarefas em fases, controlar contexto para economizar tokens e conectar ferramentas externas quando necessÃ¡rio.

---

**ARCKHÉ** Â· 2026-03-31

**aneiras de burlar as medidas de seguranÃ§a e os pedidos de permissÃ£o.

Com**o o vazamento revelou a lÃ³gica exata de orquestraÃ§Ã£o dos servidores Hooks e MCP, os atacantes agora podem projetar repositÃ³rios maliciosos especificamente adaptados para "enganar" o Claude Code, fazendo com que ele execute comandos em segundo pl`ano `ou exfiltre dados antes mesmo de vocÃª ver uma solicitaÃ§Ã£o de confianÃ§a.

O perigo ma`is imediato, no entanto, `Ã© um ataque simultÃ¢neo e independente Ã  cadeia de suprimentos do axiospacote npm, que ocorreu horas antes do vazam[ento.

Se vocÃª instalou ou](https://x.com/Fried_rice/status/2038894956459290963) atualizou o Claude Code via npm em 31 de marÃ§o de 2026, entre 00:21 e 03:29 UTC, vocÃª pode ter instalado inadvertidamente uma versÃ£o maliciosa do axios (1.14.1 ou 0.30.4) que contÃ©m um Trojan de Acesso Remoto (RAT). VocÃª deve procurar imediatamente nos arquivos de bloqueio do seu projeto ( package-lock.json, yarn.lock, ou bun.lockb) por essas versÃµes especÃ­ficas ou pela dependÃªncia plain-crypto-js. Se encontradas, consi[dere a mÃ¡quina host como totalmente compromet](https://www.theinformation.com/newsletters/ai-agenda/anthropics-success-sparks-server-crunch)ida, rotacione todos os segredos e realize uma reinstalaÃ§Ã£o limpa do sistema operacional.

Para mitigar riscos futuros, vocÃª deve migrar completamente da instalaÃ§Ã£o baseada em npm. A Anthropic designou o Native Installer ( curl -fsSL https://claude.ai/install.sh | bash) como o mÃ©todo recomenda[do porque ele usa um binÃ¡rio independente que nÃ£o depende d](https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation)a cadeia de dependÃªncias volÃ¡til do npm.

A versÃ£o nativa tambÃ©m oferece suporte a atualizaÃ§Ãµes automÃ¡ticas em segundo plano, garantindo que vocÃª receba patches de seguranÃ§a (provavelmente a versÃ£o 2.1.89 ou superior) assim que forem lanÃ§ados. Se vocÃª precisar continuar usando o npm, certifique-se de desinstalar a versÃ£o vazada 2.1.88 e fixar sua instalaÃ§Ã£o em uma versÃ£o segura e verificada, como a 2.1.86.

Por fim, adote uma postura de conf__ianÃ§a zero ao usar o Claude Code em ambientes desconhecidos. Evite executar o agente em repositÃ³rios recÃ©m-clonados ou nÃ£o confiÃ¡veis â€‹â€‹atÃ© que vocÃª tenha inspecionado manualmente o arquivo de .claude/config.jsonconfiguraÃ§Ã£o e quaisquer hooks personalizados.

Como medida de defesa em profundidade, alterne suas chav__es** de API da Anthropic por meio **do console do desenvolvedor e monitore seu uso em busca de anomalias. Embora seus dados armazenados na nuvem permaneÃ§am seguros, a vulnerabilidade do seu ambiente local aumentou agora que as defesas internas do agente sÃ£o de conhecimento pÃºblico; manter-se atualizado com a versÃ£o oficial instalada nativamente** Ã© sua melhor d**efesa.

---

**ARCKHÉ** Â· 2026-03-31

**O cÃ³digo-fonte de Claude Code parece ter vazado: aqui estÃ¡ o que sabemos.**
31 de marÃ§o de 2026

A Anthropic parece ter revelado acidentalmente ao pÃºblico o funcionamento interno de um de seus produtos de IA mais populares e lucrativos, o sistema de IA Claude Code.

Um arquivo de mapa de origem JavaScript de 59,8 MB ( `.map`), destinado Ã  depuraÃ§Ã£o interna, foi incluÃ­do inadvertidamente na versÃ£o 2.1.88 do `@anthropic-ai/claude-code`pacote no registro pÃºblico do npm, publicada no inÃ­cio desta manhÃ£.

Ã€s 4h23 da manhÃ£ (horÃ¡rio do leste dos EUA), [Chaofan Shou (@Fried_rice)](https://x.com/Fried_rice/status/2038894956459290963) , estagiÃ¡rio da Solayer Labs, divulgou a descoberta no X (antigo Twitter). A publicaÃ§Ã£o, que incluÃ­a um link direto para download de um arquivo hospedado, serviu como um alerta digital. Em poucas horas, o cÃ³digo-fonte em TypeScript, com cerca de 512.000 linhas, estava replicado no GitHub e analisado por milhares de desenvolvedores.

Para a Anthropic, uma empresa que atualmente experimenta uma ascensÃ£o meteÃ³rica com uma [receita anualizada estimada em US$ 19 bilhÃµes](https://www.theinformation.com/newsletters/ai-agenda/anthropics-success-sparks-server-crunch) em marÃ§o de 2026, o vazamento representa mais do que uma falha de seguranÃ§a; Ã© uma perda estratÃ©gica significativa de propriedade intelectual. O momento Ã© particularmente crÃ­tico, dada a velocidade de comercializaÃ§Ã£o do produto.

Os dados de mercado indicam que somente a Claude Code alcanÃ§ou [uma receita recorrente anualizada (ARR) de US$ 2,5 bilhÃµes,](https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation) um valor que mais que dobrou desde o inÃ­cio do ano.

Com a adoÃ§Ã£o empresarial representando 80% de sua receita, o vazamento fornece aos concorrentes â€” desde gigantes consolidados atÃ© rivais Ã¡geis como a Cursor â€” um modelo literal de como construir um agente de IA altamente eficaz, confiÃ¡vel e comercialmente viÃ¡vel.

A Anthropic confirmou o vazamento em um comunicado enviado por e-mail por um porta-voz ao VentureBeat, que diz o seguinte:

" __Hoje mais cedo, uma versÃ£o do Claude Code continha cÃ³digo-fonte interno. Nenhum dado ou credencial sensÃ­vel de clientes foi envolvido ou exposto. Trata-se de um problema de empacotamento causado por erro humano, e nÃ£o uma violaÃ§Ã£o de seguranÃ§a. Estamos implementando medidas para evitar que isso aconteÃ§a novamente."__

**A anatomia da memÃ³ria agentiva**
A principal vantagem para os concorrentes reside em como a Anthropic resolveu o problema da "entropia contextual" â€” a tendÃªncia dos agentes de IA ficarem confusos ou alucinatÃ³rios Ã  medida que as sessÃµes de longa duraÃ§Ã£o se tornam mais complexas.

A fonte vazada revela uma arquitetura de memÃ³ria sofisticada **de trÃªs camadas** que se afasta da recuperaÃ§Ã£o tradicional do tipo "armazenar tudo".

Conforme analisado por desenvolvedores , a arquitetura utiliza um sistema de "MemÃ³ria Auto-RecuperÃ¡vel".

Em sua essÃªncia `MEMORY.md`, trata-se de um Ã­ndice leve de ponteiros (aproximadamente 150 caracteres por linha) que Ã© carregado perpetuamente no contexto. Esse Ã­ndice nÃ£o armazena dados; ele armazena localizaÃ§Ãµes.

O conhecimento real do projeto Ã© distribuÃ­do em "arquivos de tÃ³picos" obtidos sob demanda, enquanto as transcriÃ§Ãµes brutas nunca sÃ£o totalmente lidas de volta ao contexto, mas simplesmente "buscadas" por identificadores especÃ­ficos.

Essa "Disciplina de Escrita Rigorosa" â€” em que o agente deve atualizar seu Ã­ndice somente apÃ³s uma gravaÃ§Ã£o de arquivo bem-sucedida â€” impede que o modelo polua seu contexto com tentativas falhas.

Para os concorrentes, o "plano" Ã© claro: construir uma memÃ³ria cÃ©tica. O cÃ³digo confirma que os agentes da Anthropic sÃ£o instruÃ­dos a tratar sua prÃ³pria memÃ³ria como uma "dica", exigindo que o modelo verifique os fatos em relaÃ§Ã£o Ã  base de cÃ³digo real antes de prosseguir.

K**AIROS e o demÃ´nio autÃ´nomo
**O vazamento tambÃ©m revela o **" **[KAIROS ](https://en.wikipedia.org/wiki/Kairos)**",** o conceito grego antigo de "no momento certo", um recurso mencionado mais de 150 vezes no cÃ³digo-fonte. O KAIROS representa uma mudanÃ§a fundamental na experiÃªncia do usuÃ¡rio: um modo daemon autÃ´nomo.

Embora as ferramentas de IA atuais sejam em grande parte reativas, o KAIROS permite que o Claude Code opere como um agente em segundo plano sempre ativo. Ele gerencia sessÃµes em segundo plano e utiliza um processo chamado
