# Basico de usar o Claude Code

> TêÂ³pico 2934 êÂ· 8 mensagens êÂºteis de 17 totais

---

**Luiz Carlos** êÂ· 2026-02-10

Para facilitar o gerenciamento do Claude, use `/statusline` para personalizar sua barra de status e exibir sempre o uso do contexto e a branch atual do Git. Muitos de nêÂ³s tambêÂ©m usamos cores e nomes para as abas do terminal, êÂ s vezes com o tmux ê¢â¬â uma aba por tarefa/êÂ¡rvore de trabalho.

Use a digitaêÂ§êÂ£o por voz. VocêÂª fala 3 vezes mais rêÂ¡pido do que digita e, como resultado, suas instruêÂ§êÂµes ficam muito mais detalhadas. (pressione fn duas vezes no macOS)


#8. Use subagentes

a. Adicione "use subagents" a qualquer solicitaêÂ§êÂ£o em que vocêÂª queira que Claude aloque mais poder computacional para resolver o problema.

b. Delegue tarefas individuais a subagentes para manter a janela de contexto do seu agente principal limpa e focada.

c. Direcione as solicitaêÂ§êÂµes de permissêÂ£o para o Opus 4.5 por meio de um gancho ê¢â¬â deixe-o verificar ataques e aprovar automaticamente os seguros (consulte https://code.claude.com/docs/en/hooks#permissionrequest )


#9. Use o Claude para dados e anêÂ¡lises.

PeêÂ§a ao Claude Code para usar a CLI "bq" para coletar e analisar mêÂ©tricas em tempo real. Temos uma skill do BigQuery integrada ao cêÂ³digo-fonte, e todos na equipe a utilizam para consultas analêÂ­ticas diretamente no Claude Code. Pessoalmente, nêÂ£o escrevi uma linha de SQL nos êÂºltimos 6 meses.

Isso funciona para qualquer banco de dados que possua uma CLI, MCP ou API.


#10. Aprendendo com Claude

Algumas dicas da equipe para usar o Claude Code para aprendizado:

a. Habilite o estilo de saêÂ­da "Explicativo" ou "Aprendizado" em /config para que Claude explique o *motivo* por trêÂ¡s das alteraêÂ§êÂµes.

b. PeêÂ§a ao Claude para criar uma apresentaêÂ§êÂ£o visual em HTML explicando cêÂ³digos desconhecidos. Os slides ficam surpreendentemente bons!

c. PeêÂ§a a Claude para desenhar diagramas ASCII de novos protocolos e bases de cêÂ³digo para ajudêÂ¡-lo a entendêÂª-los.

d. Desenvolva uma habilidade de aprendizagem por repetiêÂ§êÂ£o espaêÂ§ada: vocêÂª explica seu entendimento, Claude faz perguntas adicionais para preencher as lacunas e armazena o resultado.

---

**Luiz Carlos** êÂ· 2026-02-10

Meu nome êÂ© Boris e sou o criador do Claude Code. 
Gostaria de compartilhar rapidamente algumas dicas de uso do Claude Code, diretamente da equipe do Claude Code. 
A forma como a equipe usa o Claude êÂ© diferente da minha. Lembre-se: nêÂ£o existe uma êÂºnica maneira correta de usar o Claude Code -- a configuraêÂ§êÂ£o de cada pessoa êÂ© diferente. Experimente para ver o que funciona melhor para vocêÂª!

https://x.com/bcherny/status/2017742741636321619?s=20

#1. FaêÂ§a mais em paralelo

Crie de 3 a 5 worktrees do Git simultaneamente, cada uma executando sua prêÂ³pria sessêÂ£o do Claude em paralelo. êâ° o maior ganho de produtividade e a principal dica da equipe. Pessoalmente, eu uso vêÂ¡rios checkouts do Git, mas a maioria da equipe do Claude Code prefere worktrees -- e êÂ© por isso 
@amorriscode
 que incluêÂ­mos suporte nativo para elas no aplicativo Claude Desktop!

Algumas pessoas tambêÂ©m nomeiam suas êÂ¡rvores de trabalho e configuram aliases de shell (za, zb, zc) para poderem alternar entre elas com uma êÂºnica tecla. Outras têÂªm uma êÂ¡rvore de trabalho dedicada êÂ  "anêÂ¡lise", usada apenas para ler logs e executar o BigQuery.


#2. Comece cada tarefa complexa no modo de planejamento. Dedique sua energia ao planejamento para que Claude possa executêÂ¡-la de primeira.

Uma pessoa contrata um Claude para escrever o plano e, em seguida, aciona um segundo Claude para revisêÂ¡-lo como engenheiro da equipe.

Outro diz que, no momento em que algo dêÂ¡ errado, eles voltam ao modo de planejamento e replanejam. NêÂ£o insistam. Eles tambêÂ©m instruem explicitamente Claude a entrar no modo de planejamento para as etapas de verificaêÂ§êÂ£o, nêÂ£o apenas para a construêÂ§êÂ£o.


#3. Invista no seu http://CLAUDE.md . ApêÂ³s cada correêÂ§êÂ£o, termine com: "Atualize seu http://CLAUDE.md para nêÂ£o cometer esse erro novamente." Claude êÂ© assustadoramente bom em criar regras para si mesmo.

Edite impiedosamente seu http://CLAUDE.md ao longo do tempo. Continue iterando atêÂ© que a taxa de erros de Claude diminua consideravelmente.

Um engenheiro diz a Claude para manter um diretêÂ³rio de notas para cada tarefa/projeto, atualizado apêÂ³s cada PR. Eles entêÂ£o apontam http://CLAUDE.md para ele.


#4. Crie suas prêÂ³prias habilidades e as adicione ao Git. Reutilize-as em todos os seus projetos.

Dicas da equipe:
- Se vocêÂª fizer algo mais de uma vez por dia, transforme isso em uma habilidade ou comando.
- Crie um comando de barra /techdebt e execute-o ao final de cada sessêÂ£o para encontrar e eliminar cêÂ³digo duplicado.
- Configure um comando de barra que sincronize 7 dias de Slack, Google Drive, Asana e GitHub em um êÂºnico despejo de contexto.
- Criar agentes no estilo de engenheiros de anêÂ¡lise que escrevam modelos dbt, revisem cêÂ³digo e testem alteraêÂ§êÂµes em desenvolvimento.


#5. Claude corrige a maioria dos erros sozinho. Veja como fazemos isso:

Habilite o Slack MCP, cole uma conversa sobre um bug do Slack no Claude e simplesmente diga "corrigir". NêÂ£o êÂ© necessêÂ¡rio alternar entre contextos.

Ou simplesmente diga: "VêÂ¡ corrigir os testes de CI que estêÂ£o falhando." NêÂ£o fique controlando cada detalhe do processo.

Mostre a Claude os logs do Docker para solucionar problemas em sistemas distribuêÂ­dos -- ele êÂ© surpreendentemente capaz nisso.


#6. Aprimore suas sugestêÂµes

a. Desafie o Claude. Diga: "Me questione sobre essas mudanêÂ§as e nêÂ£o faêÂ§a um PR atêÂ© que eu passe no seu teste." FaêÂ§a do Claude seu revisor. Ou diga: "Prove que isso funciona" e peêÂ§a ao Claude para comparar o comportamento entre a branch principal e a sua branch de recurso.

b. ApêÂ³s uma correêÂ§êÂ£o medêÂ­ocre, diga: "Sabendo tudo o que vocêÂª sabe agora, descarte isso e implemente a soluêÂ§êÂ£o elegante."

c. Elabore especificaêÂ§êÂµes detalhadas e reduza a ambiguidade antes de entregar o trabalho. Quanto mais especêÂ­fico vocêÂª for, melhor serêÂ¡ o resultado.


#7. ConfiguraêÂ§êÂ£o do Terminal e do Ambiente

A equipe adora o Ghostty! VêÂ¡rias pessoas gostam da renderizaêÂ§êÂ£o sincronizada, das cores de 24 bits e do suporte adequado a Unicode.

---

**ARCKHê** êÂ· 2026-02-08

## ê¢Åâ¦ PASSO A PASSO DIRETO ê¢â¬â WORKFLOW AGêÅ NTICO COM CLAUDE CODE

### 1ê¯Â¸Âê¢ÆÂ£ Instalar o ambiente

* Baixe **Visual Studio Code**
* Instale a extensêÂ£o **Claude Code**
* Tenha um **plano pago do Claude** (Opus)

---

### 2ê¯Â¸Âê¢ÆÂ£ Criar um projeto

* Crie uma pasta no computador (ex: `agentic-workflows`)
* Abra essa pasta no VS Code
* Clique em **Claude Code Open**

---

### 3ê¯Â¸Âê¢ÆÂ£ Adicionar o arquivo `CLAUDE.md`

* Crie um arquivo chamado **`CLAUDE.md`** na raiz do projeto
* Cole nele as instruêÂ§êÂµes do framework WAT
* Esse arquivo diz êÂ  IA:

  > ê¢â¬Åêâ° assim que vocêÂª deve trabalharê¢â¬Â

ê°Å¸âÅ Sem esse arquivo, o projeto fica caêÂ³tico.

---

### 4ê¯Â¸Âê¢ÆÂ£ Deixar o Claude organizar o projeto

No chat do Claude Code, diga algo como:

> ê¢â¬ÅLeia o `CLAUDE.md` e prepare a estrutura do projeto.ê¢â¬Â

Ele vai criar:

* `workflows/`
* `tools/`
* `.tmp/`
* `.env`

---

### 5ê¯Â¸Âê¢ÆÂ£ Escolher o modo correto

* Comece sempre em **Plan Mode**
* Isso evita execuêÂ§êÂ£o errada

---

### 6ê¯Â¸Âê¢ÆÂ£ Descrever o objetivo (em linguagem natural)

Explique **o que vocêÂª quer**, nêÂ£o como fazer.

Exemplo:

> ê¢â¬ÅQuero coletar 200 vagas de emprego deste site e salvar em Excel.ê¢â¬Â

---

### 7ê¯Â¸Âê¢ÆÂ£ Responder perguntas do agente

O agente vai perguntar coisas como:

* Onde salvar o arquivo?
* Quantos resultados?
* Quais campos extrair?

ê°Å¸ââ° Responda de forma clara.

---

### 8ê¯Â¸Âê¢ÆÂ£ Revisar e aprovar o plano

O agente vai apresentar:

* Um **workflow**
* Uma ou mais **tools**
* Etapas de execuêÂ§êÂ£o

Se estiver ok:

* Autorize
* Troque para **Auto Edit** ou **Bypass Permissions**

---

### 9ê¯Â¸Âê¢ÆÂ£ Deixar o agente executar

O agente vai:

* Criar tools (Python)
* Criar workflows (Markdown)
* Executar
* Corrigir erros sozinho
* Atualizar o sistema se algo falhar

VocêÂª sêÂ³ observa.

---

### ê°Å¸âÂ 10ê¯Â¸Âê¢ÆÂ£ Reutilizar e melhorar

Da prêÂ³xima vez que pedir algo parecido:

* Ele reutiliza workflows
* Ele melhora a qualidade
* Ele fica mais rêÂ¡pido

---

## ê°Å¸Â§Â  Regra de ouro (do vêÂ­deo)

Sempre defina:

* **Objetivo claro**
* **CritêÂ©rio de conclusêÂ£o claro**

Exemplo ruim:

> ê¢â¬ÅQuero leads.ê¢â¬Â

Exemplo certo:

> ê¢â¬ÅQuero 100 leads de dentistas no Brasil, em Excel, com nome, telefone e site.ê¢â¬Â

---

## ê°Å¸Â§Â­ Fluxo resumido em uma linha

**Objetivo ê¢â â Perguntas ê¢â â Plano ê¢â â AprovaêÂ§êÂ£o ê¢â â ExecuêÂ§êÂ£o ê¢â â Auto-correêÂ§êÂ£o ê¢â â Resultado**

---

**ARCKHê** êÂ· 2026-02-08

## ê°Å¸Â§Â  Resumo ê¢â¬â Workflows AgêÂªnticos com Claude Code

### Ideia central

Os  **workflows agêÂªnticos mudam completamente a automaêÂ§êÂ£o com IA**.
Em vez de construir fluxos rêÂ­gidos passo a passo, vocêÂª **define o objetivo**, e o agente:

* decide os passos,
* executa,
* corrige erros,
* aprende com o processo.

Tudo isso **sem precisar programar**.

---

## ê°Å¸Â¤â O que sêÂ£o Workflows AgêÂªnticos

* **AutomaêÂ§êÂ£o tradicional**:
  VocêÂª define cada etapa manualmente (gatilhos, APIs, lêÂ³gica, condiêÂ§êÂµes).
* **Workflows agêÂªnticos**:
  VocêÂª diz *o que quer*, e o agente descobre *como fazer*.

ê°Å¸ââ° Analogia principal:

* AutomaêÂ§êÂ£o tradicional = cozinhar seguindo receita
* Workflow agêÂªntico = pedir um prato no restaurante

O agente pode fazer **perguntas de esclarecimento**, mas depois cuida de tudo.

---

## ê°Å¸Â§Â± Framework WAT

O vêÂ­deo gira em torno do framework **WAT**, composto por:

1. **Workflows**
   InstruêÂ§êÂµes em linguagem natural (Markdown)
2. **Agent**
   A IA que pensa, planeja, decide e coordena
3. **Tools**
   Scripts (Python) que executam aêÂ§êÂµes reais

Separar **decisêÂ£o** de **execuêÂ§êÂ£o** torna o sistema mais confiêÂ¡vel.

---

## ê°Å¸âºÂ ê¯Â¸Â Ambiente (Claude Code)

O autor mostra que qualquer pessoa consegue usar:

* Visual Studio Code (gratuito)
* ExtensêÂ£o Claude Code
* Interface em formato de chat
* IA criando arquivos, ferramentas e workflows sozinha

VocêÂª **nêÂ£o precisa saber programar**.

---

## ê°Å¸ââ Arquivo CLAUDE.md

Um ponto-chave do vêÂ­deo.

O `CLAUDE.md`:

* êÂ© a **descriêÂ§êÂ£o de cargo da IA**
* ensina o agente a trabalhar dentro do WAT
* define regras, estrutura de arquivos e loop de melhoria

Sem ele, o projeto vira bagunêÂ§a.

---

## ê°Å¸ââ Modos de autonomia

O Claude Code pode operar em diferentes nêÂ­veis:

* **Plan Mode** (sêÂ³ planeja)
* **Ask Before Edit**
* **Auto Edit**
* **Bypass Permissions** (autonomia total)

Boa prêÂ¡tica: **sempre comeêÂ§ar em Plan Mode**.

---

## ê°Å¸ÅÂ MCP (Model Context Protocol)

O MCP permite dar acesso a **serviêÂ§os inteiros** (ex: Firecrawl), e o agente:

* escolhe quais ferramentas usar
* decide parêÂ¢metros
* combina aêÂ§êÂµes sozinho

Analogia:

* MCP = supermercado
* Ferramentas individuais = lojas separadas

---

## ê°Å¸âÅ  DemonstraêÂ§êÂµes prêÂ¡ticas

O vêÂ­deo mostra o agente:

1. **Scraping de vagas de emprego**

   * Cria workflow + ferramenta
   * Exporta Excel estruturado
   * Aprende e reutiliza no futuro

2. **Busca filtrada de vagas**

   * Detecta limitaêÂ§êÂ£o de dados
   * PropêÂµe alternativas
   * Ajusta o plano sozinho

3. **GeraêÂ§êÂ£o de leads (dentistas)**

   * Pesquisa fontes
   * Muda de estratêÂ©gia quando falha
   * Corrige bugs
   * Atualiza ferramentas
   * Entrega Excel final completo

Tudo isso com **mêÂ­nima orientaêÂ§êÂ£o humana**.

---

## ê¢Å¡Â ê¯Â¸Â Erros comuns

O autor destaca dois erros principais:

1. **Objetivo vago**

   * ê¢â¬ÅQuero um scraper de leadsê¢â¬Â êÂ© ruim
   * O certo êÂ© pedir ajuda para criar um PRD claro

2. **NêÂ£o definir o que êÂ© ê¢â¬Åfeitoê¢â¬Â**

   * O agente precisa saber quando parar
   * Entradas e saêÂ­das claras = resultados consistentes

---

## ê°Å¸Å¡â¬ Por que workflows agêÂªnticos sêÂ£o melhores

Segundo o vêÂ­deo:

* SêÂ£o **auto-corretivos**
* NêÂ£o exigem conhecimento têÂ©cnico
* Aprendem com o tempo
* Eliminam loops de debug
* Funcionam via linguagem natural

---

## ê¢Å¡Â ê¯Â¸Â ObservaêÂ§êÂ£o importante

* AutomaêÂ§êÂµes **disparadas por humanos** têÂªm agente presente ê¢â â auto-correêÂ§êÂ£o em tempo real
* AutomaêÂ§êÂµes **agendadas ou deployadas** usam sêÂ³ workflows e tools ê¢â â sem auto-healing ao vivo

---

## ê°Å¸Å½Â¯ Mensagem final

Estamos saindo do papel de **executores** e virando **arquitetos de sistemas**.

Quem aprender a:

* definir bons objetivos,
* estruturar workflows,
* usar agentes corretamente,

vai sair na frente na nova era da automaêÂ§êÂ£o.

---

### Em uma frase

> Como transformar IA em um agente autêÂ´nomo, confiêÂ¡vel e auto-evolutivo, usando linguagem natural em vez de cêÂ³digo.

---

**ARCKHê** êÂ· 2026-02-08

## ê°Å¸Â§Â© O que êÂ© o arquivo (CLAUDE.md / CLAUDE_traduzido_ptbr.md)**

Esse arquivo **nêÂ£o êÂ© um tutorial** e **nêÂ£o êÂ© conteêÂºdo educativo**.
Ele êÂ© um **documento de comando**.

ê°Å¸ââ° Em termos simples:
**ele define como a IA deve se comportar dentro do projeto.**

Se o PDF êÂ© a *aula* e o resumo êÂ© o *material de estudo*,
o **CLAUDE.md**** êÂ© o manual de trabalho da IA**.

---

## ê°Å¸Â§Â  Papel real desse arquivo

O `CLAUDE.md` funciona como:

* descriêÂ§êÂ£o de cargo do agente
* manual interno de operaêÂ§êÂ£o
* regras de decisêÂ£o
* contrato de comportamento

Quando esse arquivo existe em um projeto, a IA entende:

> ê¢â¬Åêâ° assim que eu devo pensar, decidir, agir, errar e melhorar.ê¢â¬Â

---

## ê°Å¸Ââê¯Â¸Â O que ele define, na prêÂ¡tica

### 1ê¯Â¸Âê¢ÆÂ£ A arquitetura WAT

Ele deixa explêÂ­cito que o projeto segue o modelo:

* **Workflows** ê¢â â dizem *o que* deve ser feito
* **Agent** ê¢â â decide *como* fazer
* **Tools** ê¢â â executam *de forma determinêÂ­stica*

Isso impede a IA de:

* improvisar execuêÂ§êÂ£o
* misturar decisêÂ£o com cêÂ³digo
* tentar ê¢â¬Åfazer tudo sozinhaê¢â¬Â

---

### 2ê¯Â¸Âê¢ÆÂ£ Qual êÂ© o papel do agente (da IA)

O arquivo diz claramente que a IA:

* **nêÂ£o êÂ© executora direta**
* êÂ© uma **orquestradora inteligente**
* deve:

  * ler instruêÂ§êÂµes
  * escolher ferramentas
  * lidar com falhas
  * perguntar quando faltar informaêÂ§êÂ£o

Ou seja:
ê°Å¸ââ° ela pensa como um **gestor têÂ©cnico**, nêÂ£o como um script.

---

### 3ê¯Â¸Âê¢ÆÂ£ Como lidar com erros

Esse êÂ© um ponto-chave.

O arquivo obriga a IA a seguir um ciclo quando algo falha:

1. entender o erro
2. corrigir a ferramenta
3. testar a correêÂ§êÂ£o
4. atualizar o workflow
5. seguir adiante melhor do que antes

Isso cria **sistemas que aprendem**, nêÂ£o fluxos descartêÂ¡veis.

---

### 4ê¯Â¸Âê¢ÆÂ£ O que a IA **nêÂ£o pode fazer**

O documento tambêÂ©m impêÂµe limites claros:

* nêÂ£o sobrescrever workflows sem permissêÂ£o
* nêÂ£o criar bagunêÂ§a na estrutura de arquivos
* nêÂ£o salvar segredos fora do `.env`
* nêÂ£o tratar arquivos locais como entregêÂ¡veis finais

Essas regras evitam projetos frêÂ¡geis e caêÂ³ticos.

---

### 5ê¯Â¸Âê¢ÆÂ£ OrganizaêÂ§êÂ£o do projeto

Ele define um padrêÂ£o fixo de pastas:

* `workflows/` ê¢â â instruêÂ§êÂµes
* `tools/` ê¢â â cêÂ³digo
* `.tmp/` ê¢â â lixo regenerêÂ¡vel
* `.env` ê¢â â segredos

Isso faz com que qualquer projeto:

* seja previsêÂ­vel
* seja escalêÂ¡vel
* possa ser mantido por outra pessoa

---

## ê°Å¸Â§Â­ Por que esse arquivo êÂ© têÂ£o importante

Sem esse arquivo:

* a IA improvisa
* a qualidade cai rêÂ¡pido
* erros se repetem
* cada tarefa vira algo descartêÂ¡vel

Com esse arquivo:

* a IA trabalha com mêÂ©todo
* projetos ficam reutilizêÂ¡veis
* erros viram aprendizado
* o sistema melhora com o tempo

---

**ARCKHê** êÂ· 2026-02-08

## ê°Å¸Â§Â  Resumo  ê¢â¬â Workflows AgêÂªnticos com Claude Code

### Ideia central

O documento ensina **o que sêÂ£o workflows agêÂªnticos** e por que eles sêÂ£o superiores êÂ  automaêÂ§êÂ£o tradicional.
Em vez de programar cada passo, vocêÂª **diz o objetivo** e o agente decide **como chegar lêÂ¡**.

---

### ê°Å¸Â¤â O que sêÂ£o Workflows AgêÂªnticos

* Na automaêÂ§êÂ£o tradicional, vocêÂª define **todas as etapas manualmente**
* Nos workflows agêÂªnticos:

  * VocêÂª define o **objetivo**
  * O agente planeja, executa, corrige erros e melhora o processo sozinho
  * Ele sêÂ³ faz perguntas quando precisa de esclarecimento

ê°Å¸ââ° Analogia principal:

* AutomaêÂ§êÂ£o tradicional = cozinhar seguindo receita
* Workflow agêÂªntico = pedir um prato no restaurante

---

### ê°Å¸Â§Â± Framework WAT

O documento apresenta o **framework WAT**, composto por:

1. **Workflows**
   InstruêÂ§êÂµes em linguagem natural (Markdown) dizendo *o que fazer*
2. **Agent**
   A IA que pensa, decide, coordena e aprende
3. **Tools**
   Scripts (Python) que executam aêÂ§êÂµes concretas

Separar pensamento de execuêÂ§êÂ£o aumenta muito a confiabilidade.

---

### ê°Å¸âºÂ ê¯Â¸Â Ambiente de Trabalho

O guia mostra como configurar:

* Visual Studio Code
* ExtensêÂ£o Claude Code
* Estrutura bêÂ¡sica de projeto

Tudo êÂ© pensado para **quem nêÂ£o sabe programar**.

---

### ê°Å¸ââ Arquivo CLAUDE.md

Um ponto-chave do texto êÂ© o `CLAUDE.md`, que:

* Define como o agente deve operar
* Funciona como descriêÂ§êÂ£o de cargo da IA
* Permite reaproveitar o mesmo padrêÂ£o em vêÂ¡rios projetos

---

### ê°Å¸ââ Modos de operaêÂ§êÂ£o do Claude Code

O agente pode operar com diferentes nêÂ­veis de autonomia:

* Planejamento apenas
* Pedir permissêÂ£o antes de editar
* Editar automaticamente
* Autonomia total (com cautela)

Boa prêÂ¡tica: **sempre comeêÂ§ar em modo de planejamento**.

---

### ê°Å¸ÅÂ MCP (Model Context Protocol)

O MCP permite dar acesso a **serviêÂ§os inteiros** (como Firecrawl), sem precisar explicar APIs.
O agente escolhe:

* Qual ferramenta usar
* Quando usar
* Como preencher parêÂ¢metros

---

### ê°Å¸âÅ  Exemplos prêÂ¡ticos

O documento mostra vêÂ¡rios casos reais:

* Scraping de vagas de emprego
* Filtros inteligentes de dados
* GeraêÂ§êÂ£o de leads (dentistas)
* CorreêÂ§êÂ£o automêÂ¡tica de erros durante a execuêÂ§êÂ£o

Esses exemplos mostram o agente:

* Reutilizando ferramentas
* Mudando de estratêÂ©gia quando algo falha
* Aprendendo com erros

---

### ê¢Å¡Â ê¯Â¸Â Boas prêÂ¡ticas e erros comuns

Destaques importantes:

* Sempre definir **objetivo claro**
* Sempre definir **quando o trabalho termina**
* Evitar prompts vagos
* Tratar a IA como um especialista, nêÂ£o como executor burro

---

### ê°Å¸Å¡â¬ Por que workflows agêÂªnticos sêÂ£o melhores

Segundo o documento:

* SêÂ£o auto-corretivos
* NêÂ£o exigem conhecimento têÂ©cnico
* Ficam mais inteligentes com o tempo
* Reduzem manutenêÂ§êÂ£o e retrabalho

---

## ê°Å¸Å½Â¯ Em uma frase

> O arquivo ensina como sair da automaêÂ§êÂ£o rêÂ­gida e entrar num modelo onde a IA pensa, decide, executa e melhora processos sozinha ê¢â¬â com vocêÂª apenas definindo objetivos claros.

---

**ARCKHê** êÂ· 2026-02-08

Basico de usar o Claude Code

---

**ARCKHê** êÂ· 2026-02-08

https://chatgpt.com/c/698718ac-ee90-8331-996c-5259db4db6a1
