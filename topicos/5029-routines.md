# Routines

> TêÂ³pico 5029 êÂ· 3 mensagens êÂºteis de 13 totais

---

**ARCKHê** êÂ· 2026-04-15

Detalhes prêÂ¡ticos e ê¢â¬Åpegadinhasê¢â¬Â de uso:

* **DiferenêÂ§a entre rotina local e remota**: as locais rodam na sua mêÂ¡quina; as remotas rodam na nuvem.

* **TrêÂªs formas de disparo**: por agendamento, chamada de API ou evento do GitHub.

* **ConfiguraêÂ§êÂ£o da tarefa**: nome, prompt, modelo, repositêÂ³rio, ambiente de nuvem, cadêÂªncia, conectores e permissêÂµes.

* **CadêÂªncia mêÂ­nima**: pelo que ele testou, a menor frequêÂªncia parece ser **1 hora**.

* **Conectores**: dêÂ¡ para ligar serviêÂ§os como Slack, Gmail e outros, ou usar APIs diretamente com chaves.

* **PermissêÂµes/autonomia**: como a rotina roda sozinha, o ideal êÂ© que seja um prompt de execuêÂ§êÂ£o êÂºnica, sem depender de perguntas ao usuêÂ¡rio.

Problemas reais:

* Ao migrar automaêÂ§êÂµes, **nem tudo funcionou de primeira**.
* Como o ambiente remoto usa apenas o repositêÂ³rio clonado, ele **nêÂ£o enxerga o arquivo `.env` local**.
* Por isso, foi preciso colocar segredos em **variêÂ¡veis de ambiente do cloud environment**.
* Em alguns casos, ele precisou dizer explicitamente no prompt para o Claude **usar a variêÂ¡vel de ambiente**, e nêÂ£o tentar procurar no `.env`.
* Para um teste com ClickUp, ele sêÂ³ conseguiu fazer funcionar ao trocar o acesso de rede para **full**, porque no modo **trusted** o acesso era bloqueado.

Sobre limitaêÂ§êÂµes importantes:

* **NêÂ£o hêÂ¡ acesso a cookies locais nem sessêÂµes do navegador**.
* AutomaêÂ§êÂµes baseadas em navegador podem falhar se dependerem de login jêÂ¡ salvo localmente.
* Se algo nêÂ£o estiver no GitHub, numa API ou em um conector acessêÂ­vel, **a rotina nêÂ£o consegue usar**.
* Cada execuêÂ§êÂ£o remota êÂ© efêÂªmera: o ambiente êÂ© criado, roda, e depois êÂ© destruêÂ­do.

Sobre persistêÂªncia:

* O ambiente temporêÂ¡rio êÂ© apagado ao fim da execuêÂ§êÂ£o.
* Mas o **histêÂ³rico das execuêÂ§êÂµes** fica salvo.
* Se a automaêÂ§êÂ£o mexer no cêÂ³digo, ela pode **criar branch** ou gerar saêÂ­das persistentes no repositêÂ³rio.

Sobre seguranêÂ§a e infraestrutura:

* O modo **trusted** sêÂ³ acessa serviêÂ§os previamente aprovados.
* O modo **full** abre mais liberdade, mas aumenta o risco caso o agente leia conteêÂºdo malicioso e tente enviar dados para fora.
* Existe opêÂ§êÂ£o de **custom** para liberar domêÂ­nios especêÂ­ficos.
* DêÂ¡ para usar **setup scripts** para instalar dependêÂªncias antes da execuêÂ§êÂ£o principal.

Comparando com outras formas de automaêÂ§êÂ£o:

* **Routines**: rodam na nuvem, sem precisar deixar a mêÂ¡quina ligada.
* **Desktop scheduled tasks**: rodam localmente.
* **/loop**: tambêÂ©m local, e nêÂ£o sobrevive a reinêÂ­cios da sessêÂ£o.

Na comparaêÂ§êÂ£o, ele destaca:

* rotina remota **sobrevive sem mêÂ¡quina ligada**;
* tarefas locais têÂªm **acesso a arquivos locais**;
* rotina remota êÂ© **mais autêÂ´noma**;
* tarefas locais podem ter intervalos menores, atêÂ© de minutos.

Limites de uso:

* plano **Pro**: algo como **5 execuêÂ§êÂµes por dia**;
* plano **Max**: **15 execuêÂ§êÂµes por dia**;
* plano **Team/Enterprise**: **25 por dia**;
* pode haver cobranêÂ§a excedente em alguns contextos;
* cada rotina na nuvem roda com cerca de **4 vCPUs, 16 GB de RAM e 30 GB de disco**.

Nos pontos mais conceituais, isso êÂ© interessante porque mantêÂ©m a parte **agente + workflow + ferramentas** funcionando junta, em vez de virar sêÂ³ um script automatizado simples. Isso permite que o agente:

* leia contexto do projeto;
* escolha aêÂ§êÂµes;
* se autocorrija em caso de erro;
* deixe rastros ou resultados êÂºteis entre execuêÂ§êÂµes, mesmo sendo stateless.

E no fim  dêÂºvidas comuns:

* nêÂ£o precisa saber **cron**;
* dêÂ¡ para **escolher o modelo**;
* dêÂ¡ para **acompanhar a execuêÂ§êÂ£o em tempo real**;
* vocêÂª pode **interromper ou interagir** com a execuêÂ§êÂ£o;
* pode usar **MCP/conectores**;
* as rotinas parecem ser **ligadas êÂ  conta individual**;
* o custo entra no **uso normal da assinatura**;
* quando falha, o histêÂ³rico mostra o motivo;
* o ideal êÂ© **testar vêÂ¡rias vezes antes de colocar em produêÂ§êÂ£o**.

---

**ARCKHê** êÂ· 2026-04-15

A nova funcionalidade de **routines (rotinas) no Claude Code**, que permite criar automaêÂ§êÂµes que rodam na nuvem, sem precisar deixar o computador ligado.

A ideia central êÂ© que uma rotina funciona como um **prompt automatizado**: vocêÂª define uma instruêÂ§êÂ£o uma vez e ela pode ser executada automaticamente em horêÂ¡rios definidos, por eventos (como GitHub) ou via API. Essas execuêÂ§êÂµes acontecem em servidores na nuvem, tornando o processo mais prêÂ¡tico e independente da mêÂ¡quina local.

Para configurar, êÂ© necessêÂ¡rio conectar a rotina a um **repositêÂ³rio no GitHub**, pois êÂ© dali que o sistema lêÂª arquivos, scripts e contexto. Como dados sensêÂ­veis nêÂ£o ficam no repositêÂ³rio, as **chaves de API precisam ser adicionadas como variêÂ¡veis de ambiente** dentro do ambiente em nuvem. TambêÂ©m êÂ© possêÂ­vel configurar permissêÂµes de rede (restritas ou completas), dependendo do que a automaêÂ§êÂ£o precisa acessar.

Um ponto importante êÂ© que essas automaêÂ§êÂµes sêÂ£o **stateless (sem estado)**: cada execuêÂ§êÂ£o comeêÂ§a do zero e nêÂ£o tem acesso a dados locais (como cookies ou arquivos do computador). Isso pode exigir ajustes, especialmente em automaêÂ§êÂµes que dependem de login ou sessêÂ£o. Nesses casos, êÂ© necessêÂ¡rio usar APIs ou mêÂ©todos de autenticaêÂ§êÂ£o adequados.

Os prompts precisam ser **bem especêÂ­ficos**, jêÂ¡ que a rotina deve funcionar sozinha, sem interaêÂ§êÂ£o humana. Se nêÂ£o estiver claro o suficiente, a automaêÂ§êÂ£o pode falhar.

Entre as vantagens:

* NêÂ£o precisa deixar o computador ligado
* Pode ser acionado por eventos, API ou agendamento
* MantêÂ©m o comportamento ê¢â¬Åinteligenteê¢â¬Â de agente (capaz de corrigir erros durante a execuêÂ§êÂ£o)
* Permite integraêÂ§êÂ£o com ferramentas externas (como Slack, ClickUp, etc.)

HêÂ¡ tambêÂ©m limitaêÂ§êÂµes:

* ExecuêÂ§êÂ£o mêÂ­nima de 1 em 1 hora
* Limite diêÂ¡rio de execuêÂ§êÂµes dependendo do plano
* Sem acesso a arquivos locais
* Recursos computacionais limitados por execuêÂ§êÂ£o

Comparado a automaêÂ§êÂµes locais, o grande diferencial êÂ© rodar totalmente na nuvem, mas com a desvantagem de perder acesso direto ao ambiente local.

Por fim, boas prêÂ¡ticas como:

* Testar as rotinas antes de ativar
* Usar prompts claros e completos
* Evitar expor dados sensêÂ­veis
* Criar repositêÂ³rios especêÂ­ficos para cada automaêÂ§êÂ£o, se necessêÂ¡rio

Em resumo, essa atualizaêÂ§êÂ£o torna muito mais fêÂ¡cil criar **agentes automatizados na nuvem**, combinando flexibilidade, automaêÂ§êÂ£o e inteligêÂªncia em um êÂºnico fluxo.

---

**ARCKHê** êÂ· 2026-04-15

https://chatgpt.com/c/69ded490-635c-8330-91ea-f96867529219
