# Vazamento Claude Code

> TêÂ³pico 4308 êÂ· 14 mensagens êÂºteis de 38 totais

---

**ARCKHê** êÂ· 2026-03-31

As pessoas estêÂ£o usando o Codex para converter o cêÂ³digo, entêÂ£o nêÂ£o hêÂ¡ problemas de direitos autorais.

O agente do Codex de IA êÂ© quem estêÂ¡ fazendo a "cêÂ³pia em ambiente controlado", portanto nêÂ£o hêÂ¡ base legal para direitos autorais se estiver em uma nova linguagem como Python ou Rust.

---

**ARCKHê** êÂ· 2026-03-31

https://github.com/linnoff88-dev/claw-code

---

**ARCKHê** êÂ· 2026-03-31

**AnêÂ¡lise detalhada do vazamento do cêÂ³digo-fonte de Claude Code - Recursos ocultos ê°Å¸ââ
**
Todo o cêÂ³digo-fonte do Claude Code CLI foi acidentalmente incluêÂ­do em um arquivo .map esta manhêÂ£, e eu revisei todos os cerca de 2.000 arquivos para que vocêÂª nêÂ£o precise fazer isso.

Eis como uma conversa realmente funciona nos bastidores:
ê¢â â vocêÂª digita algo
ê¢â â prompt do sistema + habilidades + contexto sêÂ£o injetados
ê¢â â acessa a API do Claude para transmitir uma resposta
ê¢â â quaisquer chamadas de ferramentas sêÂ£o invocadas
ê¢â â O processo alterna entre a execuêÂ§êÂ£o da ferramenta e as chamadas êÂ  API atêÂ© que a tarefa seja verificada como concluêÂ­da.
O sistema gera agentes de trêÂªs maneiras:
ê¢â â padrêÂ£o (recomeêÂ§o, contexto zero, totalmente independente)
ê¢â â bifurcaêÂ§êÂ£o (ramificaêÂ§êÂµes a partir do agente principal com prefixo idêÂªntico, como /fork ou /branch)
ê¢â â Modo de colega de equipe (processo de terminal separado, coordenadas via sistema de caixa de correio JSON)

A gestêÂ£o de contexto êÂ© mais agressiva do que a maioria das pessoas imagina:

ê¢â â Remove proativamente os resultados e metadados de ferramentas antigas
ê¢â â Remove leituras de arquivos obsoletas e saêÂ­das do bash
ê¢â â executa microcompactaêÂ§êÂ£o baseada em tempo em segundo plano
ê¢â â O auto-dream mantêÂ©m seu arquivo [memory.md ](http://memory.md/)com menos de 200 linhas, consolidando e removendo conteêÂºdo desnecessêÂ¡rio.
O modelo de seguranêÂ§a possui quatro camadas de profundidade:
ê¢â â ambiente de teste geral para todos os comandos
ê¢â â Sistema de permissêÂµes (permitir/negar/perguntar em settings.json)
ê¢â â Ferramentas de proteêÂ§êÂ£o do Bash para operaêÂ§êÂµes em nêÂ­vel de sistema
ê¢â â limites de cêÂ³digo protegidos

Funcionalidades nêÂ£o lanêÂ§adas que encontrei escondidas no cêÂ³digo:

ê¢â â UltraPlan: teletransporta sua sessêÂ£o para um agente remoto na nuvem para planejamento somente leitura e, em seguida, envia a implementaêÂ§êÂ£o completa de volta para sua mêÂ¡quina para aprovaêÂ§êÂ£o.
ê¢â â Ultra Review: caêÂ§ador de bugs remoto que encontra e verifica bugs
ê¢â â Garfos silenciosos prevendo sua prêÂ³xima instruêÂ§êÂ£o antes que vocêÂª a digite
ê¢â â Documentos mêÂ¡gicos que se atualizam automaticamente com novos aprendizados, funcionando como documentaêÂ§êÂ£o viva.
ê¢â â Um "Sistema de Companheiros" com companheiros de IA atribuêÂ­veis (pato, dragêÂ£o, capivara) que podem gamificar diferentes modos de uso do Claude Code.
ê¢Å¡Â ê¯Â¸Â A inteligêÂªncia do modelo ainda êÂ© o verdadeiro diferencial aqui - vocêÂª nêÂ£o pode simplesmente substituir o modelo existente por um de cêÂ³digo aberto e obter os mesmos resultados.
ê¢â â mas espere que as equipes do Codex e do Gemini estudem isso atentamente

Estou anexando a anêÂ¡lise um arquivo MD e o link do GitHub a esta publicaêÂ§êÂ£o para que vocêÂª possa explorêÂ¡-la por conta prêÂ³pria.

---

**ARCKHê** êÂ· 2026-03-31

O **modelo** êÂ© o ê¢â¬ÅcêÂ©rebroê¢â¬Â. O que **vazou** foi mais a ê¢â¬Åengenharia ao redor do cêÂ©rebroê¢â¬Â.

Em termos prêÂ¡ticos:

**Modelo**

* êâ° a IA em si.
* êâ° o que entende seu pedido, raciocina, escreve, programa e decide o que responder.
* Inclui coisas como treinamento, pesos, capacidades, comportamento e qualidade real das respostas.

**O que vazou**

* Foi o **cêÂ³digo do produto/CLI**, isto êÂ©, a camada que organiza o uso do modelo.
* Coisas como:

  * fluxo de conversa,
  * chamadas de API,
  * uso de tools,
  * gerenciamento de contexto,
  * agentes paralelos,
  * permissêÂµes,
  * sandbox,
  * features escondidas.

Uma analogia boa:

* **modelo** = o motor de um carro
* **vazamento** = painel, cêÂ¢mbio, software do carro, sistema de navegaêÂ§êÂ£o e regras de seguranêÂ§a

Ou outra:

* **modelo** = o chef
* **vazamento** = a cozinha, os processos, os utensêÂ­lios e a forma como os pedidos sêÂ£o organizados

EntêÂ£o o ponto do post êÂ©:

* concorrentes podem aprender bastante com a **arquitetura do produto** que vazou;
* mas isso **nêÂ£o significa** que agora eles têÂªm a mesma inteligêÂªncia do Claude;
* porque a parte mais valiosa ainda pode ser o **modelo em si**, que nêÂ£o êÂ© a mesma coisa que o cêÂ³digo do app/CLI.

Resumindo em uma frase:

**Vazou o ê¢â¬Åcomo usar e orquestrar a IAê¢â¬Â, nêÂ£o necessariamente a prêÂ³pria IA.**

---

**ARCKHê** êÂ· 2026-03-31

https://github.com/linnoff88-dev/claude-code-kuber

---

**ARCKHê** êÂ· 2026-03-31

https://github.com/linnoff88-dev/claude-code

---

**ARCKHê** êÂ· 2026-03-31

O quinto ponto êÂ© o **Undercover Mode**, uma abordagem em que ediêÂ§êÂµes feitas por IA em repositêÂ³rios nêÂ£o apareceriam explicitamente como produzidas por IA, parecendo mudanêÂ§as feitas por uma pessoa. O texto trata isso mais como um sinal da direêÂ§êÂ£o estratêÂ©gica da Anthropic: agentes cada vez mais autêÂ´nomos, discretos e integrados ao fluxo de trabalho.

---

**ARCKHê** êÂ· 2026-03-31

O quarto êÂ© o sistema de memêÂ³ria chamado **Dream**, voltado a resolver um problema central do Claude: a falta de memêÂ³ria persistente entre sessêÂµes. A proposta êÂ© consolidar informaêÂ§êÂµes êÂºteis, remover duplicatas e apagar dados obsoletos, para que o sistema retenha decisêÂµes arquiteturais, preferêÂªncias da equipe e histêÂ³rico de debugging ao longo do tempo.

---

**ARCKHê** êÂ· 2026-03-31

O terceiro êÂ© o **Buddy System**, uma camada gamificada no terminal. O usuêÂ¡rio teria um ê¢â¬Åcompanheiro virtualê¢â¬Â estilo Tamagotchi, com espêÂ©cies, raridades, traêÂ§os de personalidade e atributos como debugging, paciêÂªncia, caos, sabedoria e sarcasmo. Esse recurso parece ter mais foco em engajamento e retenêÂ§êÂ£o no ecossistema.

---

**ARCKHê** êÂ· 2026-03-31

O segundo êÂ© o **Ultra Plan**, um modo de planejamento profundo em nuvem. Em vez de responder rêÂ¡pido com anêÂ¡lises superficiais, o sistema poderia dedicar cerca de 30 minutos para pensar em tarefas complexas, como migraêÂ§êÂ£o de banco, decomposiêÂ§êÂ£o de microsserviêÂ§os ou arquitetura de produêÂ§êÂ£o, e depois retornar com um plano mais robusto.

---

**ARCKHê** êÂ· 2026-03-31

O primeiro êÂ© o **Kyros**, um agente ê¢â¬Åsempre ativoê¢â¬Â que monitoraria projetos e repositêÂ³rios de forma contêÂ­nua, detectando bugs, acompanhando PRs, enviando notificaêÂ§êÂµes e atêÂ© sugerindo correêÂ§êÂµes de forma proativa, mesmo sem interaêÂ§êÂ£o direta do usuêÂ¡rio. A ideia central êÂ© sair do modelo reativo de uso e caminhar para agentes autêÂ´nomos.

---

**ARCKHê** êÂ· 2026-03-31

Vazamento do Claude Code

---

**ARCKHê** êÂ· 2026-03-31

https://chatgpt.com/c/69cc1504-78bc-832a-8916-4f01ab66a9cb

---

**ARCKHê** êÂ· 2026-03-31

https://chatgpt.com/c/69cc3c10-18a8-832c-b99f-274ed8339f65
