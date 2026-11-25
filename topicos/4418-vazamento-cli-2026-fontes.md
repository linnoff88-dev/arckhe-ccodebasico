# Vazamento CLI 2026 - Fontes

> TêÂ³pico 4418 êÂ· 6 mensagens êÂºteis de 16 totais

---

**Rui Oscar Muhlbach** êÂ· 2026-04-02

Pessoal me desculpem mas fiquei um pouco perdido e eu acabei perdendo de coletar no github os arquivos completos. AlguêÂ©m pode me dar uma orientaêÂ§êÂ£o?

---

**ARCKHê** êÂ· 2026-04-01

https://youtu.be/MS7Hj4tNBzY

---

**ARCKHê** êÂ· 2026-04-01

https://youtu.be/LsfAJcRwKR8

---

**ARCKHê** êÂ· 2026-04-01

O conteêÂºdo explica que o Claude Code nêÂ£o deve ser visto apenas como um chatbot no terminal, mas sim como um sistema completo de agentes. A ideia central êÂ© que seu valor nêÂ£o estêÂ¡ sêÂ³ nos prompts, mas principalmente na forma como ele organiza comandos, memêÂ³ria, permissêÂµes, contexto e integraêÂ§êÂµes.

Um dos pontos principais êÂ© que existem muitos comandos internos êÂºteis, e a maioria dos usuêÂ¡rios aproveita sêÂ³ uma pequena parte deles. Comandos como `/init`, `/plan`, `/compact`, `/review`, `/context`, `/cost`, `/summary` e `/resume` ajudam a estruturar melhor o trabalho, planejar antes de executar, reduzir custo de contexto, revisar cêÂ³digo e retomar sessêÂµes com mais eficiêÂªncia.

Outro destaque êÂ© o arquivo `CLAUDE.md`, que funciona como uma espêÂ©cie de manual operacional do projeto. Em vez de servir como documentaêÂ§êÂ£o longa, ele deveria registrar regras prêÂ¡ticas, padrêÂµes, restriêÂ§êÂµes e convenêÂ§êÂµes que orientam o comportamento do Claude Code em todas as sessêÂµes.

O texto tambêÂ©m diz que a lentidêÂ£o ou o excesso de confirmaêÂ§êÂµes muitas vezes nêÂ£o êÂ© problema de prompt, mas de permissêÂµes. A recomendaêÂ§êÂ£o êÂ© configurar regras automêÂ¡ticas para aêÂ§êÂµes recorrentes, evitando que o sistema peêÂ§a autorizaêÂ§êÂ£o o tempo todo.

AlêÂ©m disso, o material sugere que a arquitetura foi pensada para trabalho multiagente, ou seja, para dividir tarefas complexas em etapas ou subtarefas paralelas, em vez de tentar resolver tudo com um êÂºnico prompt enorme.

TambêÂ©m sêÂ£o destacados o MCP, plugins e skills como a verdadeira camada de extensêÂ£o da ferramenta. Isso permitiria conectar o Claude Code a bancos de dados, APIs, ferramentas internas e fluxos repetitivos, tornando o sistema mais êÂºtil e adaptado ao contexto de uso.

Por fim, a conclusêÂ£o êÂ© que usuêÂ¡rios avanêÂ§ados nêÂ£o se destacam apenas por escrever prompts melhores, mas por montar um ambiente de operaêÂ§êÂ£o melhor: manter o `CLAUDE.md` bem definido, dominar os comandos, ajustar permissêÂµes, dividir tarefas em fases, controlar contexto para economizar tokens e conectar ferramentas externas quando necessêÂ¡rio.

---

**ARCKHê** êÂ· 2026-03-31

**aneiras de burlar as medidas de seguranêÂ§a e os pedidos de permissêÂ£o.

Com**o o vazamento revelou a lêÂ³gica exata de orquestraêÂ§êÂ£o dos servidores Hooks e MCP, os atacantes agora podem projetar repositêÂ³rios maliciosos especificamente adaptados para "enganar" o Claude Code, fazendo com que ele execute comandos em segundo pl`ano `ou exfiltre dados antes mesmo de vocêÂª ver uma solicitaêÂ§êÂ£o de confianêÂ§a.

O perigo ma`is imediato, no entanto, `êÂ© um ataque simultêÂ¢neo e independente êÂ  cadeia de suprimentos do axiospacote npm, que ocorreu horas antes do vazam[ento.

Se vocêÂª instalou ou](https://x.com/Fried_rice/status/2038894956459290963) atualizou o Claude Code via npm em 31 de marêÂ§o de 2026, entre 00:21 e 03:29 UTC, vocêÂª pode ter instalado inadvertidamente uma versêÂ£o maliciosa do axios (1.14.1 ou 0.30.4) que contêÂ©m um Trojan de Acesso Remoto (RAT). VocêÂª deve procurar imediatamente nos arquivos de bloqueio do seu projeto ( package-lock.json, yarn.lock, ou bun.lockb) por essas versêÂµes especêÂ­ficas ou pela dependêÂªncia plain-crypto-js. Se encontradas, consi[dere a mêÂ¡quina host como totalmente compromet](https://www.theinformation.com/newsletters/ai-agenda/anthropics-success-sparks-server-crunch)ida, rotacione todos os segredos e realize uma reinstalaêÂ§êÂ£o limpa do sistema operacional.

Para mitigar riscos futuros, vocêÂª deve migrar completamente da instalaêÂ§êÂ£o baseada em npm. A Anthropic designou o Native Installer ( curl -fsSL https://claude.ai/install.sh | bash) como o mêÂ©todo recomenda[do porque ele usa um binêÂ¡rio independente que nêÂ£o depende d](https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation)a cadeia de dependêÂªncias volêÂ¡til do npm.

A versêÂ£o nativa tambêÂ©m oferece suporte a atualizaêÂ§êÂµes automêÂ¡ticas em segundo plano, garantindo que vocêÂª receba patches de seguranêÂ§a (provavelmente a versêÂ£o 2.1.89 ou superior) assim que forem lanêÂ§ados. Se vocêÂª precisar continuar usando o npm, certifique-se de desinstalar a versêÂ£o vazada 2.1.88 e fixar sua instalaêÂ§êÂ£o em uma versêÂ£o segura e verificada, como a 2.1.86.

Por fim, adote uma postura de conf__ianêÂ§a zero ao usar o Claude Code em ambientes desconhecidos. Evite executar o agente em repositêÂ³rios recêÂ©m-clonados ou nêÂ£o confiêÂ¡veis ê¢â¬â¹ê¢â¬â¹atêÂ© que vocêÂª tenha inspecionado manualmente o arquivo de .claude/config.jsonconfiguraêÂ§êÂ£o e quaisquer hooks personalizados.

Como medida de defesa em profundidade, alterne suas chav__es** de API da Anthropic por meio **do console do desenvolvedor e monitore seu uso em busca de anomalias. Embora seus dados armazenados na nuvem permaneêÂ§am seguros, a vulnerabilidade do seu ambiente local aumentou agora que as defesas internas do agente sêÂ£o de conhecimento pêÂºblico; manter-se atualizado com a versêÂ£o oficial instalada nativamente** êÂ© sua melhor d**efesa.

---

**ARCKHê** êÂ· 2026-03-31

**O cêÂ³digo-fonte de Claude Code parece ter vazado: aqui estêÂ¡ o que sabemos.**
31 de marêÂ§o de 2026

A Anthropic parece ter revelado acidentalmente ao pêÂºblico o funcionamento interno de um de seus produtos de IA mais populares e lucrativos, o sistema de IA Claude Code.

Um arquivo de mapa de origem JavaScript de 59,8 MB ( `.map`), destinado êÂ  depuraêÂ§êÂ£o interna, foi incluêÂ­do inadvertidamente na versêÂ£o 2.1.88 do `@anthropic-ai/claude-code`pacote no registro pêÂºblico do npm, publicada no inêÂ­cio desta manhêÂ£.

êâ¬s 4h23 da manhêÂ£ (horêÂ¡rio do leste dos EUA), [Chaofan Shou (@Fried_rice)](https://x.com/Fried_rice/status/2038894956459290963) , estagiêÂ¡rio da Solayer Labs, divulgou a descoberta no X (antigo Twitter). A publicaêÂ§êÂ£o, que incluêÂ­a um link direto para download de um arquivo hospedado, serviu como um alerta digital. Em poucas horas, o cêÂ³digo-fonte em TypeScript, com cerca de 512.000 linhas, estava replicado no GitHub e analisado por milhares de desenvolvedores.

Para a Anthropic, uma empresa que atualmente experimenta uma ascensêÂ£o meteêÂ³rica com uma [receita anualizada estimada em US$ 19 bilhêÂµes](https://www.theinformation.com/newsletters/ai-agenda/anthropics-success-sparks-server-crunch) em marêÂ§o de 2026, o vazamento representa mais do que uma falha de seguranêÂ§a; êÂ© uma perda estratêÂ©gica significativa de propriedade intelectual. O momento êÂ© particularmente crêÂ­tico, dada a velocidade de comercializaêÂ§êÂ£o do produto.

Os dados de mercado indicam que somente a Claude Code alcanêÂ§ou [uma receita recorrente anualizada (ARR) de US$ 2,5 bilhêÂµes,](https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation) um valor que mais que dobrou desde o inêÂ­cio do ano.

Com a adoêÂ§êÂ£o empresarial representando 80% de sua receita, o vazamento fornece aos concorrentes ê¢â¬â desde gigantes consolidados atêÂ© rivais êÂ¡geis como a Cursor ê¢â¬â um modelo literal de como construir um agente de IA altamente eficaz, confiêÂ¡vel e comercialmente viêÂ¡vel.

A Anthropic confirmou o vazamento em um comunicado enviado por e-mail por um porta-voz ao VentureBeat, que diz o seguinte:

" __Hoje mais cedo, uma versêÂ£o do Claude Code continha cêÂ³digo-fonte interno. Nenhum dado ou credencial sensêÂ­vel de clientes foi envolvido ou exposto. Trata-se de um problema de empacotamento causado por erro humano, e nêÂ£o uma violaêÂ§êÂ£o de seguranêÂ§a. Estamos implementando medidas para evitar que isso aconteêÂ§a novamente."__

**A anatomia da memêÂ³ria agentiva**
A principal vantagem para os concorrentes reside em como a Anthropic resolveu o problema da "entropia contextual" ê¢â¬â a tendêÂªncia dos agentes de IA ficarem confusos ou alucinatêÂ³rios êÂ  medida que as sessêÂµes de longa duraêÂ§êÂ£o se tornam mais complexas.

A fonte vazada revela uma arquitetura de memêÂ³ria sofisticada **de trêÂªs camadas** que se afasta da recuperaêÂ§êÂ£o tradicional do tipo "armazenar tudo".

Conforme analisado por desenvolvedores , a arquitetura utiliza um sistema de "MemêÂ³ria Auto-RecuperêÂ¡vel".

Em sua essêÂªncia `MEMORY.md`, trata-se de um êÂ­ndice leve de ponteiros (aproximadamente 150 caracteres por linha) que êÂ© carregado perpetuamente no contexto. Esse êÂ­ndice nêÂ£o armazena dados; ele armazena localizaêÂ§êÂµes.

O conhecimento real do projeto êÂ© distribuêÂ­do em "arquivos de têÂ³picos" obtidos sob demanda, enquanto as transcriêÂ§êÂµes brutas nunca sêÂ£o totalmente lidas de volta ao contexto, mas simplesmente "buscadas" por identificadores especêÂ­ficos.

Essa "Disciplina de Escrita Rigorosa" ê¢â¬â em que o agente deve atualizar seu êÂ­ndice somente apêÂ³s uma gravaêÂ§êÂ£o de arquivo bem-sucedida ê¢â¬â impede que o modelo polua seu contexto com tentativas falhas.

Para os concorrentes, o "plano" êÂ© claro: construir uma memêÂ³ria cêÂ©tica. O cêÂ³digo confirma que os agentes da Anthropic sêÂ£o instruêÂ­dos a tratar sua prêÂ³pria memêÂ³ria como uma "dica", exigindo que o modelo verifique os fatos em relaêÂ§êÂ£o êÂ  base de cêÂ³digo real antes de prosseguir.

K**AIROS e o demêÂ´nio autêÂ´nomo
**O vazamento tambêÂ©m revela o **" **[KAIROS ](https://en.wikipedia.org/wiki/Kairos)**",** o conceito grego antigo de "no momento certo", um recurso mencionado mais de 150 vezes no cêÂ³digo-fonte. O KAIROS representa uma mudanêÂ§a fundamental na experiêÂªncia do usuêÂ¡rio: um modo daemon autêÂ´nomo.

Embora as ferramentas de IA atuais sejam em grande parte reativas, o KAIROS permite que o Claude Code opere como um agente em segundo plano sempre ativo. Ele gerencia sessêÂµes em segundo plano e utiliza um processo chamado
