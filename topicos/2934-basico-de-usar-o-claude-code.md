# Basico de usar o Claude Code

> TÃ³pico 2934 Â· 8 mensagens Ãºteis de 17 totais

---

**Luiz Carlos** Â· 2026-02-10

Para facilitar o gerenciamento do Claude, use `/statusline` para personalizar sua barra de status e exibir sempre o uso do contexto e a branch atual do Git. Muitos de nÃ³s tambÃ©m usamos cores e nomes para as abas do terminal, Ã s vezes com o tmux â€” uma aba por tarefa/Ã¡rvore de trabalho.

Use a digitaÃ§Ã£o por voz. VocÃª fala 3 vezes mais rÃ¡pido do que digita e, como resultado, suas instruÃ§Ãµes ficam muito mais detalhadas. (pressione fn duas vezes no macOS)


#8. Use subagentes

a. Adicione "use subagents" a qualquer solicitaÃ§Ã£o em que vocÃª queira que Claude aloque mais poder computacional para resolver o problema.

b. Delegue tarefas individuais a subagentes para manter a janela de contexto do seu agente principal limpa e focada.

c. Direcione as solicitaÃ§Ãµes de permissÃ£o para o Opus 4.5 por meio de um gancho â€” deixe-o verificar ataques e aprovar automaticamente os seguros (consulte https://code.claude.com/docs/en/hooks#permissionrequest )


#9. Use o Claude para dados e anÃ¡lises.

PeÃ§a ao Claude Code para usar a CLI "bq" para coletar e analisar mÃ©tricas em tempo real. Temos uma skill do BigQuery integrada ao cÃ³digo-fonte, e todos na equipe a utilizam para consultas analÃ­ticas diretamente no Claude Code. Pessoalmente, nÃ£o escrevi uma linha de SQL nos Ãºltimos 6 meses.

Isso funciona para qualquer banco de dados que possua uma CLI, MCP ou API.


#10. Aprendendo com Claude

Algumas dicas da equipe para usar o Claude Code para aprendizado:

a. Habilite o estilo de saÃ­da "Explicativo" ou "Aprendizado" em /config para que Claude explique o *motivo* por trÃ¡s das alteraÃ§Ãµes.

b. PeÃ§a ao Claude para criar uma apresentaÃ§Ã£o visual em HTML explicando cÃ³digos desconhecidos. Os slides ficam surpreendentemente bons!

c. PeÃ§a a Claude para desenhar diagramas ASCII de novos protocolos e bases de cÃ³digo para ajudÃ¡-lo a entendÃª-los.

d. Desenvolva uma habilidade de aprendizagem por repetiÃ§Ã£o espaÃ§ada: vocÃª explica seu entendimento, Claude faz perguntas adicionais para preencher as lacunas e armazena o resultado.

---

**Luiz Carlos** Â· 2026-02-10

Meu nome Ã© Boris e sou o criador do Claude Code. 
Gostaria de compartilhar rapidamente algumas dicas de uso do Claude Code, diretamente da equipe do Claude Code. 
A forma como a equipe usa o Claude Ã© diferente da minha. Lembre-se: nÃ£o existe uma Ãºnica maneira correta de usar o Claude Code -- a configuraÃ§Ã£o de cada pessoa Ã© diferente. Experimente para ver o que funciona melhor para vocÃª!

https://x.com/bcherny/status/2017742741636321619?s=20

#1. FaÃ§a mais em paralelo

Crie de 3 a 5 worktrees do Git simultaneamente, cada uma executando sua prÃ³pria sessÃ£o do Claude em paralelo. Ã‰ o maior ganho de produtividade e a principal dica da equipe. Pessoalmente, eu uso vÃ¡rios checkouts do Git, mas a maioria da equipe do Claude Code prefere worktrees -- e Ã© por isso 
@amorriscode
 que incluÃ­mos suporte nativo para elas no aplicativo Claude Desktop!

Algumas pessoas tambÃ©m nomeiam suas Ã¡rvores de trabalho e configuram aliases de shell (za, zb, zc) para poderem alternar entre elas com uma Ãºnica tecla. Outras tÃªm uma Ã¡rvore de trabalho dedicada Ã  "anÃ¡lise", usada apenas para ler logs e executar o BigQuery.


#2. Comece cada tarefa complexa no modo de planejamento. Dedique sua energia ao planejamento para que Claude possa executÃ¡-la de primeira.

Uma pessoa contrata um Claude para escrever o plano e, em seguida, aciona um segundo Claude para revisÃ¡-lo como engenheiro da equipe.

Outro diz que, no momento em que algo dÃ¡ errado, eles voltam ao modo de planejamento e replanejam. NÃ£o insistam. Eles tambÃ©m instruem explicitamente Claude a entrar no modo de planejamento para as etapas de verificaÃ§Ã£o, nÃ£o apenas para a construÃ§Ã£o.


#3. Invista no seu http://CLAUDE.md . ApÃ³s cada correÃ§Ã£o, termine com: "Atualize seu http://CLAUDE.md para nÃ£o cometer esse erro novamente." Claude Ã© assustadoramente bom em criar regras para si mesmo.

Edite impiedosamente seu http://CLAUDE.md ao longo do tempo. Continue iterando atÃ© que a taxa de erros de Claude diminua consideravelmente.

Um engenheiro diz a Claude para manter um diretÃ³rio de notas para cada tarefa/projeto, atualizado apÃ³s cada PR. Eles entÃ£o apontam http://CLAUDE.md para ele.


#4. Crie suas prÃ³prias habilidades e as adicione ao Git. Reutilize-as em todos os seus projetos.

Dicas da equipe:
- Se vocÃª fizer algo mais de uma vez por dia, transforme isso em uma habilidade ou comando.
- Crie um comando de barra /techdebt e execute-o ao final de cada sessÃ£o para encontrar e eliminar cÃ³digo duplicado.
- Configure um comando de barra que sincronize 7 dias de Slack, Google Drive, Asana e GitHub em um Ãºnico despejo de contexto.
- Criar agentes no estilo de engenheiros de anÃ¡lise que escrevam modelos dbt, revisem cÃ³digo e testem alteraÃ§Ãµes em desenvolvimento.


#5. Claude corrige a maioria dos erros sozinho. Veja como fazemos isso:

Habilite o Slack MCP, cole uma conversa sobre um bug do Slack no Claude e simplesmente diga "corrigir". NÃ£o Ã© necessÃ¡rio alternar entre contextos.

Ou simplesmente diga: "VÃ¡ corrigir os testes de CI que estÃ£o falhando." NÃ£o fique controlando cada detalhe do processo.

Mostre a Claude os logs do Docker para solucionar problemas em sistemas distribuÃ­dos -- ele Ã© surpreendentemente capaz nisso.


#6. Aprimore suas sugestÃµes

a. Desafie o Claude. Diga: "Me questione sobre essas mudanÃ§as e nÃ£o faÃ§a um PR atÃ© que eu passe no seu teste." FaÃ§a do Claude seu revisor. Ou diga: "Prove que isso funciona" e peÃ§a ao Claude para comparar o comportamento entre a branch principal e a sua branch de recurso.

b. ApÃ³s uma correÃ§Ã£o medÃ­ocre, diga: "Sabendo tudo o que vocÃª sabe agora, descarte isso e implemente a soluÃ§Ã£o elegante."

c. Elabore especificaÃ§Ãµes detalhadas e reduza a ambiguidade antes de entregar o trabalho. Quanto mais especÃ­fico vocÃª for, melhor serÃ¡ o resultado.


#7. ConfiguraÃ§Ã£o do Terminal e do Ambiente

A equipe adora o Ghostty! VÃ¡rias pessoas gostam da renderizaÃ§Ã£o sincronizada, das cores de 24 bits e do suporte adequado a Unicode.

---

**ARCKHÉ** Â· 2026-02-08

## âœ… PASSO A PASSO DIRETO â€“ WORKFLOW AGÃŠNTICO COM CLAUDE CODE

### 1ï¸âƒ£ Instalar o ambiente

* Baixe **Visual Studio Code**
* Instale a extensÃ£o **Claude Code**
* Tenha um **plano pago do Claude** (Opus)

---

### 2ï¸âƒ£ Criar um projeto

* Crie uma pasta no computador (ex: `agentic-workflows`)
* Abra essa pasta no VS Code
* Clique em **Claude Code Open**

---

### 3ï¸âƒ£ Adicionar o arquivo `CLAUDE.md`

* Crie um arquivo chamado **`CLAUDE.md`** na raiz do projeto
* Cole nele as instruÃ§Ãµes do framework WAT
* Esse arquivo diz Ã  IA:

  > â€œÃ‰ assim que vocÃª deve trabalharâ€

ðŸ“Œ Sem esse arquivo, o projeto fica caÃ³tico.

---

### 4ï¸âƒ£ Deixar o Claude organizar o projeto

No chat do Claude Code, diga algo como:

> â€œLeia o `CLAUDE.md` e prepare a estrutura do projeto.â€

Ele vai criar:

* `workflows/`
* `tools/`
* `.tmp/`
* `.env`

---

### 5ï¸âƒ£ Escolher o modo correto

* Comece sempre em **Plan Mode**
* Isso evita execuÃ§Ã£o errada

---

### 6ï¸âƒ£ Descrever o objetivo (em linguagem natural)

Explique **o que vocÃª quer**, nÃ£o como fazer.

Exemplo:

> â€œQuero coletar 200 vagas de emprego deste site e salvar em Excel.â€

---

### 7ï¸âƒ£ Responder perguntas do agente

O agente vai perguntar coisas como:

* Onde salvar o arquivo?
* Quantos resultados?
* Quais campos extrair?

ðŸ‘‰ Responda de forma clara.

---

### 8ï¸âƒ£ Revisar e aprovar o plano

O agente vai apresentar:

* Um **workflow**
* Uma ou mais **tools**
* Etapas de execuÃ§Ã£o

Se estiver ok:

* Autorize
* Troque para **Auto Edit** ou **Bypass Permissions**

---

### 9ï¸âƒ£ Deixar o agente executar

O agente vai:

* Criar tools (Python)
* Criar workflows (Markdown)
* Executar
* Corrigir erros sozinho
* Atualizar o sistema se algo falhar

VocÃª sÃ³ observa.

---

### ðŸ” 10ï¸âƒ£ Reutilizar e melhorar

Da prÃ³xima vez que pedir algo parecido:

* Ele reutiliza workflows
* Ele melhora a qualidade
* Ele fica mais rÃ¡pido

---

## ðŸ§  Regra de ouro (do vÃ­deo)

Sempre defina:

* **Objetivo claro**
* **CritÃ©rio de conclusÃ£o claro**

Exemplo ruim:

> â€œQuero leads.â€

Exemplo certo:

> â€œQuero 100 leads de dentistas no Brasil, em Excel, com nome, telefone e site.â€

---

## ðŸ§­ Fluxo resumido em uma linha

**Objetivo â†’ Perguntas â†’ Plano â†’ AprovaÃ§Ã£o â†’ ExecuÃ§Ã£o â†’ Auto-correÃ§Ã£o â†’ Resultado**

---

**ARCKHÉ** Â· 2026-02-08

## ðŸ§  Resumo â€“ Workflows AgÃªnticos com Claude Code

### Ideia central

Os  **workflows agÃªnticos mudam completamente a automaÃ§Ã£o com IA**.
Em vez de construir fluxos rÃ­gidos passo a passo, vocÃª **define o objetivo**, e o agente:

* decide os passos,
* executa,
* corrige erros,
* aprende com o processo.

Tudo isso **sem precisar programar**.

---

## ðŸ¤– O que sÃ£o Workflows AgÃªnticos

* **AutomaÃ§Ã£o tradicional**:
  VocÃª define cada etapa manualmente (gatilhos, APIs, lÃ³gica, condiÃ§Ãµes).
* **Workflows agÃªnticos**:
  VocÃª diz *o que quer*, e o agente descobre *como fazer*.

ðŸ‘‰ Analogia principal:

* AutomaÃ§Ã£o tradicional = cozinhar seguindo receita
* Workflow agÃªntico = pedir um prato no restaurante

O agente pode fazer **perguntas de esclarecimento**, mas depois cuida de tudo.

---

## ðŸ§± Framework WAT

O vÃ­deo gira em torno do framework **WAT**, composto por:

1. **Workflows**
   InstruÃ§Ãµes em linguagem natural (Markdown)
2. **Agent**
   A IA que pensa, planeja, decide e coordena
3. **Tools**
   Scripts (Python) que executam aÃ§Ãµes reais

Separar **decisÃ£o** de **execuÃ§Ã£o** torna o sistema mais confiÃ¡vel.

---

## ðŸ› ï¸ Ambiente (Claude Code)

O autor mostra que qualquer pessoa consegue usar:

* Visual Studio Code (gratuito)
* ExtensÃ£o Claude Code
* Interface em formato de chat
* IA criando arquivos, ferramentas e workflows sozinha

VocÃª **nÃ£o precisa saber programar**.

---

## ðŸ“„ Arquivo CLAUDE.md

Um ponto-chave do vÃ­deo.

O `CLAUDE.md`:

* Ã© a **descriÃ§Ã£o de cargo da IA**
* ensina o agente a trabalhar dentro do WAT
* define regras, estrutura de arquivos e loop de melhoria

Sem ele, o projeto vira bagunÃ§a.

---

## ðŸ”„ Modos de autonomia

O Claude Code pode operar em diferentes nÃ­veis:

* **Plan Mode** (sÃ³ planeja)
* **Ask Before Edit**
* **Auto Edit**
* **Bypass Permissions** (autonomia total)

Boa prÃ¡tica: **sempre comeÃ§ar em Plan Mode**.

---

## ðŸŒ MCP (Model Context Protocol)

O MCP permite dar acesso a **serviÃ§os inteiros** (ex: Firecrawl), e o agente:

* escolhe quais ferramentas usar
* decide parÃ¢metros
* combina aÃ§Ãµes sozinho

Analogia:

* MCP = supermercado
* Ferramentas individuais = lojas separadas

---

## ðŸ“Š DemonstraÃ§Ãµes prÃ¡ticas

O vÃ­deo mostra o agente:

1. **Scraping de vagas de emprego**

   * Cria workflow + ferramenta
   * Exporta Excel estruturado
   * Aprende e reutiliza no futuro

2. **Busca filtrada de vagas**

   * Detecta limitaÃ§Ã£o de dados
   * PropÃµe alternativas
   * Ajusta o plano sozinho

3. **GeraÃ§Ã£o de leads (dentistas)**

   * Pesquisa fontes
   * Muda de estratÃ©gia quando falha
   * Corrige bugs
   * Atualiza ferramentas
   * Entrega Excel final completo

Tudo isso com **mÃ­nima orientaÃ§Ã£o humana**.

---

## âš ï¸ Erros comuns

O autor destaca dois erros principais:

1. **Objetivo vago**

   * â€œQuero um scraper de leadsâ€ Ã© ruim
   * O certo Ã© pedir ajuda para criar um PRD claro

2. **NÃ£o definir o que Ã© â€œfeitoâ€**

   * O agente precisa saber quando parar
   * Entradas e saÃ­das claras = resultados consistentes

---

## ðŸš€ Por que workflows agÃªnticos sÃ£o melhores

Segundo o vÃ­deo:

* SÃ£o **auto-corretivos**
* NÃ£o exigem conhecimento tÃ©cnico
* Aprendem com o tempo
* Eliminam loops de debug
* Funcionam via linguagem natural

---

## âš ï¸ ObservaÃ§Ã£o importante

* AutomaÃ§Ãµes **disparadas por humanos** tÃªm agente presente â†’ auto-correÃ§Ã£o em tempo real
* AutomaÃ§Ãµes **agendadas ou deployadas** usam sÃ³ workflows e tools â†’ sem auto-healing ao vivo

---

## ðŸŽ¯ Mensagem final

Estamos saindo do papel de **executores** e virando **arquitetos de sistemas**.

Quem aprender a:

* definir bons objetivos,
* estruturar workflows,
* usar agentes corretamente,

vai sair na frente na nova era da automaÃ§Ã£o.

---

### Em uma frase

> Como transformar IA em um agente autÃ´nomo, confiÃ¡vel e auto-evolutivo, usando linguagem natural em vez de cÃ³digo.

---

**ARCKHÉ** Â· 2026-02-08

## ðŸ§© O que Ã© o arquivo (CLAUDE.md / CLAUDE_traduzido_ptbr.md)**

Esse arquivo **nÃ£o Ã© um tutorial** e **nÃ£o Ã© conteÃºdo educativo**.
Ele Ã© um **documento de comando**.

ðŸ‘‰ Em termos simples:
**ele define como a IA deve se comportar dentro do projeto.**

Se o PDF Ã© a *aula* e o resumo Ã© o *material de estudo*,
o **CLAUDE.md**** Ã© o manual de trabalho da IA**.

---

## ðŸ§  Papel real desse arquivo

O `CLAUDE.md` funciona como:

* descriÃ§Ã£o de cargo do agente
* manual interno de operaÃ§Ã£o
* regras de decisÃ£o
* contrato de comportamento

Quando esse arquivo existe em um projeto, a IA entende:

> â€œÃ‰ assim que eu devo pensar, decidir, agir, errar e melhorar.â€

---

## ðŸ—ï¸ O que ele define, na prÃ¡tica

### 1ï¸âƒ£ A arquitetura WAT

Ele deixa explÃ­cito que o projeto segue o modelo:

* **Workflows** â†’ dizem *o que* deve ser feito
* **Agent** â†’ decide *como* fazer
* **Tools** â†’ executam *de forma determinÃ­stica*

Isso impede a IA de:

* improvisar execuÃ§Ã£o
* misturar decisÃ£o com cÃ³digo
* tentar â€œfazer tudo sozinhaâ€

---

### 2ï¸âƒ£ Qual Ã© o papel do agente (da IA)

O arquivo diz claramente que a IA:

* **nÃ£o Ã© executora direta**
* Ã© uma **orquestradora inteligente**
* deve:

  * ler instruÃ§Ãµes
  * escolher ferramentas
  * lidar com falhas
  * perguntar quando faltar informaÃ§Ã£o

Ou seja:
ðŸ‘‰ ela pensa como um **gestor tÃ©cnico**, nÃ£o como um script.

---

### 3ï¸âƒ£ Como lidar com erros

Esse Ã© um ponto-chave.

O arquivo obriga a IA a seguir um ciclo quando algo falha:

1. entender o erro
2. corrigir a ferramenta
3. testar a correÃ§Ã£o
4. atualizar o workflow
5. seguir adiante melhor do que antes

Isso cria **sistemas que aprendem**, nÃ£o fluxos descartÃ¡veis.

---

### 4ï¸âƒ£ O que a IA **nÃ£o pode fazer**

O documento tambÃ©m impÃµe limites claros:

* nÃ£o sobrescrever workflows sem permissÃ£o
* nÃ£o criar bagunÃ§a na estrutura de arquivos
* nÃ£o salvar segredos fora do `.env`
* nÃ£o tratar arquivos locais como entregÃ¡veis finais

Essas regras evitam projetos frÃ¡geis e caÃ³ticos.

---

### 5ï¸âƒ£ OrganizaÃ§Ã£o do projeto

Ele define um padrÃ£o fixo de pastas:

* `workflows/` â†’ instruÃ§Ãµes
* `tools/` â†’ cÃ³digo
* `.tmp/` â†’ lixo regenerÃ¡vel
* `.env` â†’ segredos

Isso faz com que qualquer projeto:

* seja previsÃ­vel
* seja escalÃ¡vel
* possa ser mantido por outra pessoa

---

## ðŸ§­ Por que esse arquivo Ã© tÃ£o importante

Sem esse arquivo:

* a IA improvisa
* a qualidade cai rÃ¡pido
* erros se repetem
* cada tarefa vira algo descartÃ¡vel

Com esse arquivo:

* a IA trabalha com mÃ©todo
* projetos ficam reutilizÃ¡veis
* erros viram aprendizado
* o sistema melhora com o tempo

---

**ARCKHÉ** Â· 2026-02-08

## ðŸ§  Resumo  â€“ Workflows AgÃªnticos com Claude Code

### Ideia central

O documento ensina **o que sÃ£o workflows agÃªnticos** e por que eles sÃ£o superiores Ã  automaÃ§Ã£o tradicional.
Em vez de programar cada passo, vocÃª **diz o objetivo** e o agente decide **como chegar lÃ¡**.

---

### ðŸ¤– O que sÃ£o Workflows AgÃªnticos

* Na automaÃ§Ã£o tradicional, vocÃª define **todas as etapas manualmente**
* Nos workflows agÃªnticos:

  * VocÃª define o **objetivo**
  * O agente planeja, executa, corrige erros e melhora o processo sozinho
  * Ele sÃ³ faz perguntas quando precisa de esclarecimento

ðŸ‘‰ Analogia principal:

* AutomaÃ§Ã£o tradicional = cozinhar seguindo receita
* Workflow agÃªntico = pedir um prato no restaurante

---

### ðŸ§± Framework WAT

O documento apresenta o **framework WAT**, composto por:

1. **Workflows**
   InstruÃ§Ãµes em linguagem natural (Markdown) dizendo *o que fazer*
2. **Agent**
   A IA que pensa, decide, coordena e aprende
3. **Tools**
   Scripts (Python) que executam aÃ§Ãµes concretas

Separar pensamento de execuÃ§Ã£o aumenta muito a confiabilidade.

---

### ðŸ› ï¸ Ambiente de Trabalho

O guia mostra como configurar:

* Visual Studio Code
* ExtensÃ£o Claude Code
* Estrutura bÃ¡sica de projeto

Tudo Ã© pensado para **quem nÃ£o sabe programar**.

---

### ðŸ“„ Arquivo CLAUDE.md

Um ponto-chave do texto Ã© o `CLAUDE.md`, que:

* Define como o agente deve operar
* Funciona como descriÃ§Ã£o de cargo da IA
* Permite reaproveitar o mesmo padrÃ£o em vÃ¡rios projetos

---

### ðŸ”„ Modos de operaÃ§Ã£o do Claude Code

O agente pode operar com diferentes nÃ­veis de autonomia:

* Planejamento apenas
* Pedir permissÃ£o antes de editar
* Editar automaticamente
* Autonomia total (com cautela)

Boa prÃ¡tica: **sempre comeÃ§ar em modo de planejamento**.

---

### ðŸŒ MCP (Model Context Protocol)

O MCP permite dar acesso a **serviÃ§os inteiros** (como Firecrawl), sem precisar explicar APIs.
O agente escolhe:

* Qual ferramenta usar
* Quando usar
* Como preencher parÃ¢metros

---

### ðŸ“Š Exemplos prÃ¡ticos

O documento mostra vÃ¡rios casos reais:

* Scraping de vagas de emprego
* Filtros inteligentes de dados
* GeraÃ§Ã£o de leads (dentistas)
* CorreÃ§Ã£o automÃ¡tica de erros durante a execuÃ§Ã£o

Esses exemplos mostram o agente:

* Reutilizando ferramentas
* Mudando de estratÃ©gia quando algo falha
* Aprendendo com erros

---

### âš ï¸ Boas prÃ¡ticas e erros comuns

Destaques importantes:

* Sempre definir **objetivo claro**
* Sempre definir **quando o trabalho termina**
* Evitar prompts vagos
* Tratar a IA como um especialista, nÃ£o como executor burro

---

### ðŸš€ Por que workflows agÃªnticos sÃ£o melhores

Segundo o documento:

* SÃ£o auto-corretivos
* NÃ£o exigem conhecimento tÃ©cnico
* Ficam mais inteligentes com o tempo
* Reduzem manutenÃ§Ã£o e retrabalho

---

## ðŸŽ¯ Em uma frase

> O arquivo ensina como sair da automaÃ§Ã£o rÃ­gida e entrar num modelo onde a IA pensa, decide, executa e melhora processos sozinha â€” com vocÃª apenas definindo objetivos claros.

---

**ARCKHÉ** Â· 2026-02-08

Basico de usar o Claude Code

---

**ARCKHÉ** Â· 2026-02-08

https://chatgpt.com/c/698718ac-ee90-8331-996c-5259db4db6a1
