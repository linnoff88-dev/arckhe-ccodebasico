# Vazamento Claude Code

> TÃ³pico 4308 Â· 14 mensagens Ãºteis de 38 totais

---

**ARCKHÉ** Â· 2026-03-31

As pessoas estÃ£o usando o Codex para converter o cÃ³digo, entÃ£o nÃ£o hÃ¡ problemas de direitos autorais.

O agente do Codex de IA Ã© quem estÃ¡ fazendo a "cÃ³pia em ambiente controlado", portanto nÃ£o hÃ¡ base legal para direitos autorais se estiver em uma nova linguagem como Python ou Rust.

---

**ARCKHÉ** Â· 2026-03-31

https://github.com/linnoff88-dev/claw-code

---

**ARCKHÉ** Â· 2026-03-31

**AnÃ¡lise detalhada do vazamento do cÃ³digo-fonte de Claude Code - Recursos ocultos ðŸ”’
**
Todo o cÃ³digo-fonte do Claude Code CLI foi acidentalmente incluÃ­do em um arquivo .map esta manhÃ£, e eu revisei todos os cerca de 2.000 arquivos para que vocÃª nÃ£o precise fazer isso.

Eis como uma conversa realmente funciona nos bastidores:
â†’ vocÃª digita algo
â†’ prompt do sistema + habilidades + contexto sÃ£o injetados
â†’ acessa a API do Claude para transmitir uma resposta
â†’ quaisquer chamadas de ferramentas sÃ£o invocadas
â†’ O processo alterna entre a execuÃ§Ã£o da ferramenta e as chamadas Ã  API atÃ© que a tarefa seja verificada como concluÃ­da.
O sistema gera agentes de trÃªs maneiras:
â†’ padrÃ£o (recomeÃ§o, contexto zero, totalmente independente)
â†’ bifurcaÃ§Ã£o (ramificaÃ§Ãµes a partir do agente principal com prefixo idÃªntico, como /fork ou /branch)
â†’ Modo de colega de equipe (processo de terminal separado, coordenadas via sistema de caixa de correio JSON)

A gestÃ£o de contexto Ã© mais agressiva do que a maioria das pessoas imagina:

â†’ Remove proativamente os resultados e metadados de ferramentas antigas
â†’ Remove leituras de arquivos obsoletas e saÃ­das do bash
â†’ executa microcompactaÃ§Ã£o baseada em tempo em segundo plano
â†’ O auto-dream mantÃ©m seu arquivo [memory.md ](http://memory.md/)com menos de 200 linhas, consolidando e removendo conteÃºdo desnecessÃ¡rio.
O modelo de seguranÃ§a possui quatro camadas de profundidade:
â†’ ambiente de teste geral para todos os comandos
â†’ Sistema de permissÃµes (permitir/negar/perguntar em settings.json)
â†’ Ferramentas de proteÃ§Ã£o do Bash para operaÃ§Ãµes em nÃ­vel de sistema
â†’ limites de cÃ³digo protegidos

Funcionalidades nÃ£o lanÃ§adas que encontrei escondidas no cÃ³digo:

â†’ UltraPlan: teletransporta sua sessÃ£o para um agente remoto na nuvem para planejamento somente leitura e, em seguida, envia a implementaÃ§Ã£o completa de volta para sua mÃ¡quina para aprovaÃ§Ã£o.
â†’ Ultra Review: caÃ§ador de bugs remoto que encontra e verifica bugs
â†’ Garfos silenciosos prevendo sua prÃ³xima instruÃ§Ã£o antes que vocÃª a digite
â†’ Documentos mÃ¡gicos que se atualizam automaticamente com novos aprendizados, funcionando como documentaÃ§Ã£o viva.
â†’ Um "Sistema de Companheiros" com companheiros de IA atribuÃ­veis (pato, dragÃ£o, capivara) que podem gamificar diferentes modos de uso do Claude Code.
âš ï¸ A inteligÃªncia do modelo ainda Ã© o verdadeiro diferencial aqui - vocÃª nÃ£o pode simplesmente substituir o modelo existente por um de cÃ³digo aberto e obter os mesmos resultados.
â†’ mas espere que as equipes do Codex e do Gemini estudem isso atentamente

Estou anexando a anÃ¡lise um arquivo MD e o link do GitHub a esta publicaÃ§Ã£o para que vocÃª possa explorÃ¡-la por conta prÃ³pria.

---

**ARCKHÉ** Â· 2026-03-31

O **modelo** Ã© o â€œcÃ©rebroâ€. O que **vazou** foi mais a â€œengenharia ao redor do cÃ©rebroâ€.

Em termos prÃ¡ticos:

**Modelo**

* Ã‰ a IA em si.
* Ã‰ o que entende seu pedido, raciocina, escreve, programa e decide o que responder.
* Inclui coisas como treinamento, pesos, capacidades, comportamento e qualidade real das respostas.

**O que vazou**

* Foi o **cÃ³digo do produto/CLI**, isto Ã©, a camada que organiza o uso do modelo.
* Coisas como:

  * fluxo de conversa,
  * chamadas de API,
  * uso de tools,
  * gerenciamento de contexto,
  * agentes paralelos,
  * permissÃµes,
  * sandbox,
  * features escondidas.

Uma analogia boa:

* **modelo** = o motor de um carro
* **vazamento** = painel, cÃ¢mbio, software do carro, sistema de navegaÃ§Ã£o e regras de seguranÃ§a

Ou outra:

* **modelo** = o chef
* **vazamento** = a cozinha, os processos, os utensÃ­lios e a forma como os pedidos sÃ£o organizados

EntÃ£o o ponto do post Ã©:

* concorrentes podem aprender bastante com a **arquitetura do produto** que vazou;
* mas isso **nÃ£o significa** que agora eles tÃªm a mesma inteligÃªncia do Claude;
* porque a parte mais valiosa ainda pode ser o **modelo em si**, que nÃ£o Ã© a mesma coisa que o cÃ³digo do app/CLI.

Resumindo em uma frase:

**Vazou o â€œcomo usar e orquestrar a IAâ€, nÃ£o necessariamente a prÃ³pria IA.**

---

**ARCKHÉ** Â· 2026-03-31

https://github.com/linnoff88-dev/claude-code-kuber

---

**ARCKHÉ** Â· 2026-03-31

https://github.com/linnoff88-dev/claude-code

---

**ARCKHÉ** Â· 2026-03-31

O quinto ponto Ã© o **Undercover Mode**, uma abordagem em que ediÃ§Ãµes feitas por IA em repositÃ³rios nÃ£o apareceriam explicitamente como produzidas por IA, parecendo mudanÃ§as feitas por uma pessoa. O texto trata isso mais como um sinal da direÃ§Ã£o estratÃ©gica da Anthropic: agentes cada vez mais autÃ´nomos, discretos e integrados ao fluxo de trabalho.

---

**ARCKHÉ** Â· 2026-03-31

O quarto Ã© o sistema de memÃ³ria chamado **Dream**, voltado a resolver um problema central do Claude: a falta de memÃ³ria persistente entre sessÃµes. A proposta Ã© consolidar informaÃ§Ãµes Ãºteis, remover duplicatas e apagar dados obsoletos, para que o sistema retenha decisÃµes arquiteturais, preferÃªncias da equipe e histÃ³rico de debugging ao longo do tempo.

---

**ARCKHÉ** Â· 2026-03-31

O terceiro Ã© o **Buddy System**, uma camada gamificada no terminal. O usuÃ¡rio teria um â€œcompanheiro virtualâ€ estilo Tamagotchi, com espÃ©cies, raridades, traÃ§os de personalidade e atributos como debugging, paciÃªncia, caos, sabedoria e sarcasmo. Esse recurso parece ter mais foco em engajamento e retenÃ§Ã£o no ecossistema.

---

**ARCKHÉ** Â· 2026-03-31

O segundo Ã© o **Ultra Plan**, um modo de planejamento profundo em nuvem. Em vez de responder rÃ¡pido com anÃ¡lises superficiais, o sistema poderia dedicar cerca de 30 minutos para pensar em tarefas complexas, como migraÃ§Ã£o de banco, decomposiÃ§Ã£o de microsserviÃ§os ou arquitetura de produÃ§Ã£o, e depois retornar com um plano mais robusto.

---

**ARCKHÉ** Â· 2026-03-31

O primeiro Ã© o **Kyros**, um agente â€œsempre ativoâ€ que monitoraria projetos e repositÃ³rios de forma contÃ­nua, detectando bugs, acompanhando PRs, enviando notificaÃ§Ãµes e atÃ© sugerindo correÃ§Ãµes de forma proativa, mesmo sem interaÃ§Ã£o direta do usuÃ¡rio. A ideia central Ã© sair do modelo reativo de uso e caminhar para agentes autÃ´nomos.

---

**ARCKHÉ** Â· 2026-03-31

Vazamento do Claude Code

---

**ARCKHÉ** Â· 2026-03-31

https://chatgpt.com/c/69cc1504-78bc-832a-8916-4f01ab66a9cb

---

**ARCKHÉ** Â· 2026-03-31

https://chatgpt.com/c/69cc3c10-18a8-832c-b99f-274ed8339f65
