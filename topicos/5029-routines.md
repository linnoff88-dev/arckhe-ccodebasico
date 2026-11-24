# Routines

> TÃ³pico 5029 Â· 3 mensagens Ãºteis de 13 totais

---

**ARCKHÉ** Â· 2026-04-15

Detalhes prÃ¡ticos e â€œpegadinhasâ€ de uso:

* **DiferenÃ§a entre rotina local e remota**: as locais rodam na sua mÃ¡quina; as remotas rodam na nuvem.

* **TrÃªs formas de disparo**: por agendamento, chamada de API ou evento do GitHub.

* **ConfiguraÃ§Ã£o da tarefa**: nome, prompt, modelo, repositÃ³rio, ambiente de nuvem, cadÃªncia, conectores e permissÃµes.

* **CadÃªncia mÃ­nima**: pelo que ele testou, a menor frequÃªncia parece ser **1 hora**.

* **Conectores**: dÃ¡ para ligar serviÃ§os como Slack, Gmail e outros, ou usar APIs diretamente com chaves.

* **PermissÃµes/autonomia**: como a rotina roda sozinha, o ideal Ã© que seja um prompt de execuÃ§Ã£o Ãºnica, sem depender de perguntas ao usuÃ¡rio.

Problemas reais:

* Ao migrar automaÃ§Ãµes, **nem tudo funcionou de primeira**.
* Como o ambiente remoto usa apenas o repositÃ³rio clonado, ele **nÃ£o enxerga o arquivo `.env` local**.
* Por isso, foi preciso colocar segredos em **variÃ¡veis de ambiente do cloud environment**.
* Em alguns casos, ele precisou dizer explicitamente no prompt para o Claude **usar a variÃ¡vel de ambiente**, e nÃ£o tentar procurar no `.env`.
* Para um teste com ClickUp, ele sÃ³ conseguiu fazer funcionar ao trocar o acesso de rede para **full**, porque no modo **trusted** o acesso era bloqueado.

Sobre limitaÃ§Ãµes importantes:

* **NÃ£o hÃ¡ acesso a cookies locais nem sessÃµes do navegador**.
* AutomaÃ§Ãµes baseadas em navegador podem falhar se dependerem de login jÃ¡ salvo localmente.
* Se algo nÃ£o estiver no GitHub, numa API ou em um conector acessÃ­vel, **a rotina nÃ£o consegue usar**.
* Cada execuÃ§Ã£o remota Ã© efÃªmera: o ambiente Ã© criado, roda, e depois Ã© destruÃ­do.

Sobre persistÃªncia:

* O ambiente temporÃ¡rio Ã© apagado ao fim da execuÃ§Ã£o.
* Mas o **histÃ³rico das execuÃ§Ãµes** fica salvo.
* Se a automaÃ§Ã£o mexer no cÃ³digo, ela pode **criar branch** ou gerar saÃ­das persistentes no repositÃ³rio.

Sobre seguranÃ§a e infraestrutura:

* O modo **trusted** sÃ³ acessa serviÃ§os previamente aprovados.
* O modo **full** abre mais liberdade, mas aumenta o risco caso o agente leia conteÃºdo malicioso e tente enviar dados para fora.
* Existe opÃ§Ã£o de **custom** para liberar domÃ­nios especÃ­ficos.
* DÃ¡ para usar **setup scripts** para instalar dependÃªncias antes da execuÃ§Ã£o principal.

Comparando com outras formas de automaÃ§Ã£o:

* **Routines**: rodam na nuvem, sem precisar deixar a mÃ¡quina ligada.
* **Desktop scheduled tasks**: rodam localmente.
* **/loop**: tambÃ©m local, e nÃ£o sobrevive a reinÃ­cios da sessÃ£o.

Na comparaÃ§Ã£o, ele destaca:

* rotina remota **sobrevive sem mÃ¡quina ligada**;
* tarefas locais tÃªm **acesso a arquivos locais**;
* rotina remota Ã© **mais autÃ´noma**;
* tarefas locais podem ter intervalos menores, atÃ© de minutos.

Limites de uso:

* plano **Pro**: algo como **5 execuÃ§Ãµes por dia**;
* plano **Max**: **15 execuÃ§Ãµes por dia**;
* plano **Team/Enterprise**: **25 por dia**;
* pode haver cobranÃ§a excedente em alguns contextos;
* cada rotina na nuvem roda com cerca de **4 vCPUs, 16 GB de RAM e 30 GB de disco**.

Nos pontos mais conceituais, isso Ã© interessante porque mantÃ©m a parte **agente + workflow + ferramentas** funcionando junta, em vez de virar sÃ³ um script automatizado simples. Isso permite que o agente:

* leia contexto do projeto;
* escolha aÃ§Ãµes;
* se autocorrija em caso de erro;
* deixe rastros ou resultados Ãºteis entre execuÃ§Ãµes, mesmo sendo stateless.

E no fim  dÃºvidas comuns:

* nÃ£o precisa saber **cron**;
* dÃ¡ para **escolher o modelo**;
* dÃ¡ para **acompanhar a execuÃ§Ã£o em tempo real**;
* vocÃª pode **interromper ou interagir** com a execuÃ§Ã£o;
* pode usar **MCP/conectores**;
* as rotinas parecem ser **ligadas Ã  conta individual**;
* o custo entra no **uso normal da assinatura**;
* quando falha, o histÃ³rico mostra o motivo;
* o ideal Ã© **testar vÃ¡rias vezes antes de colocar em produÃ§Ã£o**.

---

**ARCKHÉ** Â· 2026-04-15

A nova funcionalidade de **routines (rotinas) no Claude Code**, que permite criar automaÃ§Ãµes que rodam na nuvem, sem precisar deixar o computador ligado.

A ideia central Ã© que uma rotina funciona como um **prompt automatizado**: vocÃª define uma instruÃ§Ã£o uma vez e ela pode ser executada automaticamente em horÃ¡rios definidos, por eventos (como GitHub) ou via API. Essas execuÃ§Ãµes acontecem em servidores na nuvem, tornando o processo mais prÃ¡tico e independente da mÃ¡quina local.

Para configurar, Ã© necessÃ¡rio conectar a rotina a um **repositÃ³rio no GitHub**, pois Ã© dali que o sistema lÃª arquivos, scripts e contexto. Como dados sensÃ­veis nÃ£o ficam no repositÃ³rio, as **chaves de API precisam ser adicionadas como variÃ¡veis de ambiente** dentro do ambiente em nuvem. TambÃ©m Ã© possÃ­vel configurar permissÃµes de rede (restritas ou completas), dependendo do que a automaÃ§Ã£o precisa acessar.

Um ponto importante Ã© que essas automaÃ§Ãµes sÃ£o **stateless (sem estado)**: cada execuÃ§Ã£o comeÃ§a do zero e nÃ£o tem acesso a dados locais (como cookies ou arquivos do computador). Isso pode exigir ajustes, especialmente em automaÃ§Ãµes que dependem de login ou sessÃ£o. Nesses casos, Ã© necessÃ¡rio usar APIs ou mÃ©todos de autenticaÃ§Ã£o adequados.

Os prompts precisam ser **bem especÃ­ficos**, jÃ¡ que a rotina deve funcionar sozinha, sem interaÃ§Ã£o humana. Se nÃ£o estiver claro o suficiente, a automaÃ§Ã£o pode falhar.

Entre as vantagens:

* NÃ£o precisa deixar o computador ligado
* Pode ser acionado por eventos, API ou agendamento
* MantÃ©m o comportamento â€œinteligenteâ€ de agente (capaz de corrigir erros durante a execuÃ§Ã£o)
* Permite integraÃ§Ã£o com ferramentas externas (como Slack, ClickUp, etc.)

HÃ¡ tambÃ©m limitaÃ§Ãµes:

* ExecuÃ§Ã£o mÃ­nima de 1 em 1 hora
* Limite diÃ¡rio de execuÃ§Ãµes dependendo do plano
* Sem acesso a arquivos locais
* Recursos computacionais limitados por execuÃ§Ã£o

Comparado a automaÃ§Ãµes locais, o grande diferencial Ã© rodar totalmente na nuvem, mas com a desvantagem de perder acesso direto ao ambiente local.

Por fim, boas prÃ¡ticas como:

* Testar as rotinas antes de ativar
* Usar prompts claros e completos
* Evitar expor dados sensÃ­veis
* Criar repositÃ³rios especÃ­ficos para cada automaÃ§Ã£o, se necessÃ¡rio

Em resumo, essa atualizaÃ§Ã£o torna muito mais fÃ¡cil criar **agentes automatizados na nuvem**, combinando flexibilidade, automaÃ§Ã£o e inteligÃªncia em um Ãºnico fluxo.

---

**ARCKHÉ** Â· 2026-04-15

https://chatgpt.com/c/69ded490-635c-8330-91ea-f96867529219
