# Memory 2.0 - Auto Dream

> TêÂ³pico 4176 êÂ· 7 mensagens êÂºteis de 23 totais

---

**ARCKHê** êÂ· 2026-03-26

https://youtu.be/wy9buu5wDhg

---

**ARCKHê** êÂ· 2026-03-25

Pelo que foi descoberto no cêÂ³digo, o dream roda por projeto ê¢â¬â ele consolida apenas os arquivos de memêÂ³ria do diretêÂ³rio .claude/projects/<projeto>/memory/ da sessêÂ£o 
  onde foi disparado.                          
                                                                                                                                                                      
  Ou seja, com 140 projetos, ele sêÂ³ vai processar o projeto que vocêÂª estiver usando na sessêÂ£o que atingir as condiêÂ§êÂµes (5+ sessêÂµes, 24h+ desde o êÂºltimo dream). NêÂ£o   
  roda em todos de uma vez.                                                                                                                                           
                                                                                                                                                                      
  Na prêÂ¡tica, os projetos que vocêÂª mais usa vêÂ£o ser consolidados primeiro. Os que raramente abre provavelmente nunca vêÂ£o disparar o dream automaticamente.

---

**ARCKHê** êÂ· 2026-03-25

Isso êÂ© consistente com o que a comunidade reportou ê¢â¬â o feature flag parece estar sendo liberado gradualmente. Se vocêÂª conseguiu ativar no /memory, provavelmente o  
  flag foi habilitado para sua conta por um tempo e depois revertido (rollout parcial/A-B testing).
                                                                                                                                                                      
  O /dream como slash command nêÂ£o êÂ© algo que vocêÂª executa manualmente ê¢â¬â ele roda automaticamente em background quando:                                                
  - Passaram 24h+ desde o êÂºltimo dream                                                                                                                                
  - Acumularam 5+ sessêÂµes                                                                                                                                             
                                                                  
  Se vocêÂª ativou o toggle e ele ainda aparece como "on" no /memory, ele deve rodar sozinho quando as condiêÂ§êÂµes forem atendidas. O fato do /dream ter sumido da lista  
  de comandos sugere que a Anthropic estêÂ¡ ajustando o rollout.                                                                                                        
   
  NêÂ£o hêÂ¡ nada que possamos fazer do nosso lado para forêÂ§ar ê¢â¬â êÂ© controlado server-side.

---

**ARCKHê** êÂ· 2026-03-24

Foi lanêÂ§ado o **Memory 2.0 com AutoDream** no Claude Code.**

Como us**ar

abrir **/memory**
ativar o **AutoDream**
rodar manualmente com **/dream** quando disponêÂ­vel
em alguns casos ele tambêÂ©m pode ser acionado por linguagem natural

**Local x global**

a **memêÂ³ria fica ligada globalmente**
mas os **arquivos de memêÂ³ria sêÂ£o locais por projeto**
ou seja: o recurso existe em todos os projetos, porêÂ©m cada projeto mantêÂ©m suas prêÂ³prias memêÂ³rias e seu prêÂ³prio histêÂ³rico de consolidaêÂ§êÂ£o

O **que ele faz

**revisa sessêÂµes passadas
consolida informaêÂ§êÂµes importantes
remove excessos
atualiza e compacta os arquivos de memêÂ³ria

Re**sultado

**arquivos de memêÂ³ria ficam **mais limpos, curtos e êÂºteis**
o sistema mostra **quais memêÂ³rias foram atualizadas**
tambêÂ©m pode mostrar **o que foi adicionado e o que foi removido**
isso melhora a continuidade entre sessêÂµes, reduz repetiêÂ§êÂ£o e diminui contexto inchado

---

**ARCKHê** êÂ· 2026-03-24

atingir determinada quantidade de sessêÂµes.

Claro que isso êÂ© uma inferêÂªncia baseada em discussêÂµes no X/Twitter e Reddit, nêÂ£o em documentaêÂ§êÂ£o oficial.

### 13. Estados possêÂ­veis do recurso

O sistema pode mostrar:

* que estêÂ¡ rodando;
* que nunca rodou;
* quando rodou pela êÂºltima vez;
* ou ficar ocioso, sem tarefas em andamento.

### 14. O que ele altera ê¢â¬â e o que nêÂ£o altera

* O AutoDream **sêÂ³ mexe nos arquivos de memêÂ³ria**.
* Ele **nêÂ£o altera cêÂ³digo, scripts ou lêÂ³gica do projeto**.
* No exemplo, as alteraêÂ§êÂµes foram em arquivos `.md`.

### 15. Camadas do sistema no Claude Code

Uma visêÂ£o se propêÂµe em trêÂªs camadas:

* **SessêÂµes normais**
  Onde vocêÂª conversa, programa, depura e refatora.

* **AutoMemory**
  Registra decisêÂµes, padrêÂµes e contexto importante do projeto/usuêÂ¡rio.

* **AutoDream**
  Faz a manutenêÂ§êÂ£o automêÂ¡tica dessa memêÂ³ria:
  limpa, compacta, reorganiza e melhora tudo em segundo plano.

### 16. Resultado apêÂ³s a execuêÂ§êÂ£o

Depois de concluir:

* o sistema informa quantos arquivos de memêÂ³ria foram atualizados;
* mostra entradas adicionadas e seêÂ§êÂµes removidas;
* o usuêÂ¡rio pode revisar, restaurar ou editar manualmente, se quiser.

### 17. Aprendizado progressivo

A expectativa apresentada  êÂ© que, com o uso contêÂ­nuo:

* o AutoDream fique melhor em distinguir

  * o que êÂ© contexto importante;
  * o que pode ser descartado.

## ConclusêÂ£o 

A tese central êÂ© que o **AutoDream pode tornar o Claude Code mais consistente entre sessêÂµes**, com memêÂ³ria mais limpa, êÂºtil e durêÂ¡vel. A promessa êÂ© menos repetiêÂ§êÂ£o, menos contexto inflado e uma experiêÂªncia mais prêÂ³xima de trabalhar com um sistema que ê¢â¬Ålembra de vocêÂªê¢â¬Â de forma organizada, em vez de apenas acumular histêÂ³rico bruto.

---

**ARCKHê** êÂ· 2026-03-24

**Memory 2.0 / AutoDream no Claude Code**:

## Resumo geral

O novo recurso experimental do Claude Code chamado **AutoDream**, que funciona como um processo automêÂ¡tico de consolidaêÂ§êÂ£o da memêÂ³ria do sistema. A ideia êÂ© parecida com o sono humano: periodicamente, o sistema revisa sessêÂµes anteriores, organiza o que aprendeu, remove excessos e mantêÂ©m apenas o que êÂ© mais êÂºtil para o futuro.

## TêÂ³picos abordados

### 1. O que êÂ© o AutoDream

* êâ° um recurso novo e ainda em rollout/experimental.
* Ele executa um tipo de **subagente em segundo plano** para revisar e reorganizar arquivos de memêÂ³ria.
* O objetivo êÂ© melhorar o **armazenamento de memêÂ³ria de longo prazo**.

### 2. ComparaêÂ§êÂ£o com memêÂ³ria humana

* A analogia com o sono:

  * humanos consolidam memêÂ³rias enquanto dormem;
  * o Claude faria algo parecido ao ê¢â¬Åsonharê¢â¬Â para reorganizar o que aprendeu.

### 3. Como o recurso aparece na prêÂ¡tica

O status exibe **ê¢â¬Ådreamingê¢â¬Â** quando o processo estêÂ¡ rodando.
* Ao abrir as tarefas, dêÂ¡ para ver que ele:

  * procura feedbacks e preferêÂªncias do usuêÂ¡rio;
  * revisa sessêÂµes recentes;
  * identifica informaêÂ§êÂµes relevantes do projeto;
  * consolida tudo nos arquivos de memêÂ³ria.

### 4. O que o processo faz

* LêÂª vêÂ¡rias sessêÂµes anteriores.
* Revisa arquivos de memêÂ³ria existentes.
* Consolida descobertas novas.
* **Mescla, poda, atualiza e compacta** os conteêÂºdos.
* Melhora a organizaêÂ§êÂ£o dos arquivos `.md` de memêÂ³ria.

### 5. DiferenêÂ§a entre AutoMemory e AutoDream

* **AutoMemory** jêÂ¡ existia e grava contexto do projeto em arquivos como `memory.md`.
* Esse conteêÂºdo costuma ser injetado no comeêÂ§o das sessêÂµes para dar contexto ao Claude.
* **AutoDream** vai alêÂ©m:

  * nêÂ£o apenas adiciona memêÂ³ria;
  * ele **limpa, compacta, reorganiza e melhora** continuamente essas memêÂ³rias.

### 6. BenefêÂ­cios esperados

Quatro ganhos principais:

* **Menos repetiêÂ§êÂ£o**
  O usuêÂ¡rio precisa reexplicar menos coisas entre sessêÂµes.

* **Menos bloat (inchaêÂ§o)**
  O sistema remove excesso de informaêÂ§êÂ£o e reduz ê¢â¬Ågorduraê¢â¬Â contextual.

* **Melhor recall**
  Fica mais fêÂ¡cil recuperar o que importa porque hêÂ¡ menos ruêÂ­do.

* **Contexto mais limpo e êÂºtil**
  Em vez de centenas de linhas desnecessêÂ¡rias, ficam sêÂ³ os pontos durêÂ¡veis e relevantes.

### 7. Onde ativar e usar

* O caminho êÂ© **`****/memory****`**.
* Dentro dessa êÂ¡rea aparece a opêÂ§êÂ£o de editar arquivos de memêÂ³ria do Claude.
* O usuêÂ¡rio pode ver:

  * se o AutoDream estêÂ¡ ligado;
  * quando foi executado pela êÂºltima vez;
  * se nunca rodou.
* TambêÂ©m êÂ© citado o comando **`****/dream****`** para tentar executar manualmente.

### 8. Comportamento confuso da execuêÂ§êÂ£o manual

* Em alguns casos, digitar **`****/dream****`** retorna algo como **ê¢â¬Åunknown skillê¢â¬Â**.
* Mesmo assim, o sistema parece comeêÂ§ar o processo em segundo plano.
* TambêÂ©m êÂ© possêÂ­vel acionar com linguagem natural, como ê¢â¬Årun your autodreamê¢â¬Â.

### 9. Escopo por projeto

* A memêÂ³ria parece estar **ativada globalmente**, mas cada projeto tem seus **prêÂ³prios arquivos de memêÂ³ria**.
* Em projetos diferentes, o AutoDream trabalha sobre conjuntos diferentes de arquivos.
* Em alguns projetos ele jêÂ¡ rodou; em outros aparece como nunca executado.

### 10. Tempo de execuêÂ§êÂ£o

* Em exemplos , o processo levou cerca de **8 a 10 minutos**.
* Um projeto pequeno revisou cerca de **13 sessêÂµes**.
* Um projeto maior revisou cerca de **285 sessêÂµes**.
* Mesmo com mais sessêÂµes, o tempo nêÂ£o aumentou tanto quanto o esperado.

### 11. Como o AutoDream provavelmente funciona internamente

Um fluxo assim:

1. Coleta informaêÂ§êÂµes das sessêÂµes.
2. LêÂª os arquivos de memêÂ³ria atuais.
3. Envia isso para um subagente com um ê¢â¬Ådream promptê¢â¬Â.
4. Esse prompt pede para:

   * sintetizar aprendizados recentes;
   * transformar isso em memêÂ³rias durêÂ¡veis e organizadas;
   * manter limites de tamanho;
   * tratar `memory.md` como êÂ­ndice, nêÂ£o como despejo completo de dados.
5. Depois disso, o sistema:

   * consolida;
   * poda;
   * salva o resultado final.

### 12. Gatilhos possêÂ­veis do AutoDream

Algumas hipêÂ³teses, mas sem confirmaêÂ§êÂ£o oficial:

* **Por tempo**
  Ex.: a cada 12 horas.

* **Por nêÂºmero de sessêÂµes**
  Ex.: ao

---

**ARCKHê** êÂ· 2026-03-24

https://chatgpt.com/c/69c2f7ed-18bc-8332-888a-bae7910066a2
