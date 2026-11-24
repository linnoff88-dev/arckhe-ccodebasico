# Memory 2.0 - Auto Dream

> TÃ³pico 4176 Â· 7 mensagens Ãºteis de 23 totais

---

**ARCKHÉ** Â· 2026-03-26

https://youtu.be/wy9buu5wDhg

---

**ARCKHÉ** Â· 2026-03-25

Pelo que foi descoberto no cÃ³digo, o dream roda por projeto â€” ele consolida apenas os arquivos de memÃ³ria do diretÃ³rio .claude/projects/<projeto>/memory/ da sessÃ£o 
  onde foi disparado.                          
                                                                                                                                                                      
  Ou seja, com 140 projetos, ele sÃ³ vai processar o projeto que vocÃª estiver usando na sessÃ£o que atingir as condiÃ§Ãµes (5+ sessÃµes, 24h+ desde o Ãºltimo dream). NÃ£o   
  roda em todos de uma vez.                                                                                                                                           
                                                                                                                                                                      
  Na prÃ¡tica, os projetos que vocÃª mais usa vÃ£o ser consolidados primeiro. Os que raramente abre provavelmente nunca vÃ£o disparar o dream automaticamente.

---

**ARCKHÉ** Â· 2026-03-25

Isso Ã© consistente com o que a comunidade reportou â€” o feature flag parece estar sendo liberado gradualmente. Se vocÃª conseguiu ativar no /memory, provavelmente o  
  flag foi habilitado para sua conta por um tempo e depois revertido (rollout parcial/A-B testing).
                                                                                                                                                                      
  O /dream como slash command nÃ£o Ã© algo que vocÃª executa manualmente â€” ele roda automaticamente em background quando:                                                
  - Passaram 24h+ desde o Ãºltimo dream                                                                                                                                
  - Acumularam 5+ sessÃµes                                                                                                                                             
                                                                  
  Se vocÃª ativou o toggle e ele ainda aparece como "on" no /memory, ele deve rodar sozinho quando as condiÃ§Ãµes forem atendidas. O fato do /dream ter sumido da lista  
  de comandos sugere que a Anthropic estÃ¡ ajustando o rollout.                                                                                                        
   
  NÃ£o hÃ¡ nada que possamos fazer do nosso lado para forÃ§ar â€” Ã© controlado server-side.

---

**ARCKHÉ** Â· 2026-03-24

Foi lanÃ§ado o **Memory 2.0 com AutoDream** no Claude Code.**

Como us**ar

abrir **/memory**
ativar o **AutoDream**
rodar manualmente com **/dream** quando disponÃ­vel
em alguns casos ele tambÃ©m pode ser acionado por linguagem natural

**Local x global**

a **memÃ³ria fica ligada globalmente**
mas os **arquivos de memÃ³ria sÃ£o locais por projeto**
ou seja: o recurso existe em todos os projetos, porÃ©m cada projeto mantÃ©m suas prÃ³prias memÃ³rias e seu prÃ³prio histÃ³rico de consolidaÃ§Ã£o

O **que ele faz

**revisa sessÃµes passadas
consolida informaÃ§Ãµes importantes
remove excessos
atualiza e compacta os arquivos de memÃ³ria

Re**sultado

**arquivos de memÃ³ria ficam **mais limpos, curtos e Ãºteis**
o sistema mostra **quais memÃ³rias foram atualizadas**
tambÃ©m pode mostrar **o que foi adicionado e o que foi removido**
isso melhora a continuidade entre sessÃµes, reduz repetiÃ§Ã£o e diminui contexto inchado

---

**ARCKHÉ** Â· 2026-03-24

atingir determinada quantidade de sessÃµes.

Claro que isso Ã© uma inferÃªncia baseada em discussÃµes no X/Twitter e Reddit, nÃ£o em documentaÃ§Ã£o oficial.

### 13. Estados possÃ­veis do recurso

O sistema pode mostrar:

* que estÃ¡ rodando;
* que nunca rodou;
* quando rodou pela Ãºltima vez;
* ou ficar ocioso, sem tarefas em andamento.

### 14. O que ele altera â€” e o que nÃ£o altera

* O AutoDream **sÃ³ mexe nos arquivos de memÃ³ria**.
* Ele **nÃ£o altera cÃ³digo, scripts ou lÃ³gica do projeto**.
* No exemplo, as alteraÃ§Ãµes foram em arquivos `.md`.

### 15. Camadas do sistema no Claude Code

Uma visÃ£o se propÃµe em trÃªs camadas:

* **SessÃµes normais**
  Onde vocÃª conversa, programa, depura e refatora.

* **AutoMemory**
  Registra decisÃµes, padrÃµes e contexto importante do projeto/usuÃ¡rio.

* **AutoDream**
  Faz a manutenÃ§Ã£o automÃ¡tica dessa memÃ³ria:
  limpa, compacta, reorganiza e melhora tudo em segundo plano.

### 16. Resultado apÃ³s a execuÃ§Ã£o

Depois de concluir:

* o sistema informa quantos arquivos de memÃ³ria foram atualizados;
* mostra entradas adicionadas e seÃ§Ãµes removidas;
* o usuÃ¡rio pode revisar, restaurar ou editar manualmente, se quiser.

### 17. Aprendizado progressivo

A expectativa apresentada  Ã© que, com o uso contÃ­nuo:

* o AutoDream fique melhor em distinguir

  * o que Ã© contexto importante;
  * o que pode ser descartado.

## ConclusÃ£o 

A tese central Ã© que o **AutoDream pode tornar o Claude Code mais consistente entre sessÃµes**, com memÃ³ria mais limpa, Ãºtil e durÃ¡vel. A promessa Ã© menos repetiÃ§Ã£o, menos contexto inflado e uma experiÃªncia mais prÃ³xima de trabalhar com um sistema que â€œlembra de vocÃªâ€ de forma organizada, em vez de apenas acumular histÃ³rico bruto.

---

**ARCKHÉ** Â· 2026-03-24

**Memory 2.0 / AutoDream no Claude Code**:

## Resumo geral

O novo recurso experimental do Claude Code chamado **AutoDream**, que funciona como um processo automÃ¡tico de consolidaÃ§Ã£o da memÃ³ria do sistema. A ideia Ã© parecida com o sono humano: periodicamente, o sistema revisa sessÃµes anteriores, organiza o que aprendeu, remove excessos e mantÃ©m apenas o que Ã© mais Ãºtil para o futuro.

## TÃ³picos abordados

### 1. O que Ã© o AutoDream

* Ã‰ um recurso novo e ainda em rollout/experimental.
* Ele executa um tipo de **subagente em segundo plano** para revisar e reorganizar arquivos de memÃ³ria.
* O objetivo Ã© melhorar o **armazenamento de memÃ³ria de longo prazo**.

### 2. ComparaÃ§Ã£o com memÃ³ria humana

* A analogia com o sono:

  * humanos consolidam memÃ³rias enquanto dormem;
  * o Claude faria algo parecido ao â€œsonharâ€ para reorganizar o que aprendeu.

### 3. Como o recurso aparece na prÃ¡tica

O status exibe **â€œdreamingâ€** quando o processo estÃ¡ rodando.
* Ao abrir as tarefas, dÃ¡ para ver que ele:

  * procura feedbacks e preferÃªncias do usuÃ¡rio;
  * revisa sessÃµes recentes;
  * identifica informaÃ§Ãµes relevantes do projeto;
  * consolida tudo nos arquivos de memÃ³ria.

### 4. O que o processo faz

* LÃª vÃ¡rias sessÃµes anteriores.
* Revisa arquivos de memÃ³ria existentes.
* Consolida descobertas novas.
* **Mescla, poda, atualiza e compacta** os conteÃºdos.
* Melhora a organizaÃ§Ã£o dos arquivos `.md` de memÃ³ria.

### 5. DiferenÃ§a entre AutoMemory e AutoDream

* **AutoMemory** jÃ¡ existia e grava contexto do projeto em arquivos como `memory.md`.
* Esse conteÃºdo costuma ser injetado no comeÃ§o das sessÃµes para dar contexto ao Claude.
* **AutoDream** vai alÃ©m:

  * nÃ£o apenas adiciona memÃ³ria;
  * ele **limpa, compacta, reorganiza e melhora** continuamente essas memÃ³rias.

### 6. BenefÃ­cios esperados

Quatro ganhos principais:

* **Menos repetiÃ§Ã£o**
  O usuÃ¡rio precisa reexplicar menos coisas entre sessÃµes.

* **Menos bloat (inchaÃ§o)**
  O sistema remove excesso de informaÃ§Ã£o e reduz â€œgorduraâ€ contextual.

* **Melhor recall**
  Fica mais fÃ¡cil recuperar o que importa porque hÃ¡ menos ruÃ­do.

* **Contexto mais limpo e Ãºtil**
  Em vez de centenas de linhas desnecessÃ¡rias, ficam sÃ³ os pontos durÃ¡veis e relevantes.

### 7. Onde ativar e usar

* O caminho Ã© **`****/memory****`**.
* Dentro dessa Ã¡rea aparece a opÃ§Ã£o de editar arquivos de memÃ³ria do Claude.
* O usuÃ¡rio pode ver:

  * se o AutoDream estÃ¡ ligado;
  * quando foi executado pela Ãºltima vez;
  * se nunca rodou.
* TambÃ©m Ã© citado o comando **`****/dream****`** para tentar executar manualmente.

### 8. Comportamento confuso da execuÃ§Ã£o manual

* Em alguns casos, digitar **`****/dream****`** retorna algo como **â€œunknown skillâ€**.
* Mesmo assim, o sistema parece comeÃ§ar o processo em segundo plano.
* TambÃ©m Ã© possÃ­vel acionar com linguagem natural, como â€œrun your autodreamâ€.

### 9. Escopo por projeto

* A memÃ³ria parece estar **ativada globalmente**, mas cada projeto tem seus **prÃ³prios arquivos de memÃ³ria**.
* Em projetos diferentes, o AutoDream trabalha sobre conjuntos diferentes de arquivos.
* Em alguns projetos ele jÃ¡ rodou; em outros aparece como nunca executado.

### 10. Tempo de execuÃ§Ã£o

* Em exemplos , o processo levou cerca de **8 a 10 minutos**.
* Um projeto pequeno revisou cerca de **13 sessÃµes**.
* Um projeto maior revisou cerca de **285 sessÃµes**.
* Mesmo com mais sessÃµes, o tempo nÃ£o aumentou tanto quanto o esperado.

### 11. Como o AutoDream provavelmente funciona internamente

Um fluxo assim:

1. Coleta informaÃ§Ãµes das sessÃµes.
2. LÃª os arquivos de memÃ³ria atuais.
3. Envia isso para um subagente com um â€œdream promptâ€.
4. Esse prompt pede para:

   * sintetizar aprendizados recentes;
   * transformar isso em memÃ³rias durÃ¡veis e organizadas;
   * manter limites de tamanho;
   * tratar `memory.md` como Ã­ndice, nÃ£o como despejo completo de dados.
5. Depois disso, o sistema:

   * consolida;
   * poda;
   * salva o resultado final.

### 12. Gatilhos possÃ­veis do AutoDream

Algumas hipÃ³teses, mas sem confirmaÃ§Ã£o oficial:

* **Por tempo**
  Ex.: a cada 12 horas.

* **Por nÃºmero de sessÃµes**
  Ex.: ao

---

**ARCKHÉ** Â· 2026-03-24

https://chatgpt.com/c/69c2f7ed-18bc-8332-888a-bae7910066a2
