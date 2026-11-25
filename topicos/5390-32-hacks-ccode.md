# 32 Hacks CCode

> TêÂ³pico 5390 êÂ· 6 mensagens êÂºteis de 20 totais

---

**ARCKHê** êÂ· 2026-04-28

context`               | Ver exatamente o que estêÂ¡ consumindo seu orêÂ§amento de tokens.                          |
| `/compact`               | Comprimir o histêÂ³rico da conversa. Permite adicionar instruêÂ§êÂµes sobre o que preservar. |
| `/clear`                 | Limpar a conversa, mantendo `claude.md` e arquivos de apoio.                           |
| `Shift + Tab`            | Alternar entre modos. Sempre comeêÂ§ar no modo de planejamento.                          |
| `/rewind`                | Voltar para um ponto anterior da conversa.                                             |
| `/hooks`                 | Configurar notificaêÂ§êÂµes, como alertas sonoros ao concluir.                             |
| `/loop`                  | Tarefa recorrente dentro de uma sessêÂ£o, com mêÂ¡ximo de 3 dias.                          |
| `ultrathink`             | Alocar cerca de 32.000 tokens de raciocêÂ­nio para problemas difêÂ­ceis.                   |
| `claude-worktree <nome>` | Criar um workspace paralelo isolado em sua prêÂ³pria branch.                             |

## V. PrincêÂ­pios centrais para levar com vocêÂª

Algumas mentalidades aparecem em quase todos os hacks. Internalize estas e o restante ficarêÂ¡ mais fêÂ¡cil:

1. **Contexto êÂ© seu recurso mais escasso.** Mantenha-o pequeno, monitore-o e corte agressivamente.
2. **Planeje antes de executar.** Modo de planejamento, perguntas de esclarecimento e a regra dos 95% de confianêÂ§a reduzem ciclos desperdiêÂ§ados.
3. **Trate o Claude como um colega de equipe, nêÂ£o como uma mêÂ¡quina de respostas.** DêÂª problemas a ele, deixe-o raciocinar e questione saêÂ­das fracas.
4. **Inclua verificaêÂ§êÂµes de qualidade no trabalho.** Autocapturas de tela, verificaêÂ§êÂ£o com DevTools e etapas de validaêÂ§êÂ£o na lista de tarefas pegam problemas antes de vocêÂª.
5. **Capture aprendizados.** Atualize o `claude.md` e seu diretêÂ³rio de skills sempre que o Claude descobrir algo novo.
6. **Escolha o modelo e a ferramenta certos para cada caso.** Haiku para trabalho paralelo barato, Opus para sêÂ­ntese, APIs diretas quando o overhead do MCP for pesado.

---

**ARCKHê** êÂ· 2026-04-28

pre ativas

* Execute o Claude Code em um servidor remoto para que ele continue rodando mesmo quando seu laptop estiver fechado.
* Acesse via SSH para interagir, ou conecte ao Telegram para controle por chat.
* Perfeito para tarefas longas em que vocêÂª nêÂ£o quer ficar monitorando um terminal local.

### 27. Controle remotamente pelo celular

* O Claude Code agora permite controlar sessêÂµes locais pelo celular ou por qualquer navegador.
* Comece uma tarefa na sua mesa, saia, e continue orientando pelo celular.
* Seu cêÂ³digo nunca sai da sua mêÂ¡quina local. Apenas a conexêÂ£o de controle remoto fica no celular.
* Inicie algo pesado, pegue um cafêÂ© ou dêÂª uma caminhada, e continue construindo do bolso.

### 28. AnêÂ¡lise de dados sem SQL

* Conecte ferramentas de linha de comando, como o CLI do BigQuery, ao Claude Code.
* FaêÂ§a perguntas em linguagem natural, como:
  ê¢â¬ÅQuais foram nossas 10 maiores fontes de receita no êÂºltimo trimestre?ê¢â¬Â
* O Claude traduz a pergunta para a consulta correta, executa e retorna a resposta. NêÂ£o êÂ© necessêÂ¡rio saber SQL.
* Esse padrêÂ£o funciona para qualquer ferramenta baseada em CLI, nêÂ£o apenas BigQuery.

### 29. Ultrathink

* Quando o Claude precisar raciocinar sobre um problema difêÂ­cil ê¢â¬â decisêÂµes de arquitetura, depuraêÂ§êÂ£o complexa, grandes refatoraêÂ§êÂµes ê¢â¬â ou quando nêÂ£o estiver entregando a saêÂ­da correta depois de alguns prompts, digite a palavra `ultrathink`.
* O terminal fica colorido e o Claude aloca o orêÂ§amento mêÂ¡ximo de pensamento, cerca de 32.000 tokens, antes de responder.
* NêÂ£o use isso para correêÂ§êÂµes simples. Use quando as decisêÂµes afetarem o sistema inteiro ou quando prompts normais nêÂ£o estiverem funcionando.

### 30. Edite permissêÂµes para autonomia segura

* Muitos usuêÂ¡rios, incluindo Nate, jêÂ¡ demonstraram `--dangerously-skip-permissions` para deixar o Claude executar sem pedidos de aprovaêÂ§êÂ£o. êâ° rêÂ¡pido, mas se chama ê¢â¬Åperigosoê¢â¬Â por um motivo.
* A abordagem mais inteligente: abra suas permissêÂµes e permita explicitamente os comandos que vocêÂª sabe que sêÂ£o seguros, e negue explicitamente qualquer coisa destrutiva, como deletes e removes.
* VocêÂª ganha a mesma velocidade e autonomia com muito menos risco.
* Importante: a lista de negaêÂ§êÂ£o tem prioridade sobre a lista de permissêÂ£o.

### 31. Use equipes de agentes

* Subagentes rodam em paralelo com contexto novo, mas nêÂ£o conseguem conversar entre si. Equipes de agentes conseguem.
* Os membros da equipe compartilham uma lista de tarefas, comunicam-se uns com os outros e atêÂ© atribuem trabalho entre si.
* VocêÂª pode falar diretamente com agentes individuais, em vez de passar tudo por um agente principal.
* êâ° mais caro e demora mais que subagentes, mas produz uma saêÂ­da muito mais coesa para projetos grandes.

### 32. Context 7 MCP

* Instale o servidor MCP Context 7. Quando precisar de documentaêÂ§êÂ£o atualizada, basta pedir ao Claude para usêÂ¡-lo.
* O problema que ele resolve: os dados de treinamento do Claude têÂªm uma data de corte, entêÂ£o êÂ s vezes ele sugere funêÂ§êÂµes ou APIs que foram renomeadas, descontinuadas ou removidas.
* O Context 7 possui documentaêÂ§êÂ£o atualizada e especêÂ­fica por versêÂ£o, alêÂ©m de exemplos de cêÂ³digo ao vivo de milhares de bibliotecas populares, como Next.js, React, MongoDB e outras.
* Ele busca documentaêÂ§êÂ£o atual e injeta no contexto da conversa antes que o Claude escreva qualquer cêÂ³digo. Um êÂºnico comando de instalaêÂ§êÂ£o, e todo agente de programaêÂ§êÂ£o passa a trabalhar com informaêÂ§êÂµes muito mais frescas. Um enorme ganho de qualidade.

## IV. Guia rêÂ¡pido de comandos

| Comando                  | Finalidade                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `/init`                  | Escanear um projeto e gerar um `claude.md`.                                            |
| `/statusline`            | Adicionar um painel ao vivo no terminal: porcentagem de contexto, modelo, custo.       |
| `/voice`                 | Entrada nativa de voz para cêÂ³digo.                                                     |
| `/

---

**ARCKHê** êÂ· 2026-04-28

as vezes, o Claude produz uma saêÂ­da muito melhor na segunda tentativa quando o nêÂ­vel de exigêÂªncia êÂ© maior e ele sabe o que evitar.
* Passo essencial: quando uma versêÂ£o melhor surgir, diga ao Claude para atualizar a si mesmo, seja em uma skill ou no `claude.md`, para que o mesmo erro nêÂ£o se repita.

### 18. Use `/rewind` para desfazer rapidamente

* Se vocêÂª tomar um rumo errado, digite `/rewind` e o Claude volta a um ponto anterior da conversa.
* NêÂ£o êÂ© preciso comeêÂ§ar de novo. Super rêÂ¡pido e limpo.

### 19. Use hooks para notificaêÂ§êÂµes

* Digite `/hooks` para configurar um hook de notificaêÂ§êÂ£o, ou simplesmente descreva em linguagem natural e deixe o Claude Code configurêÂ¡-lo.
* Uso comum: acionar um alerta sonoro quando o Claude terminar uma sessêÂ£o ou conversa.
* Isso libera vocêÂª para trabalhar em outra coisa, ou atêÂ© executar 15 sessêÂµes paralelas do Claude Code e reagir apenas quando uma precisar da sua intervenêÂ§êÂ£o.

### 20. Use capturas de tela

* O Claude consegue ver imagens, o que êÂ© um grande desbloqueio.
* Envie mensagens de erro, sites de inspiraêÂ§êÂ£o ou referêÂªncias de design.
* Execute um ciclo de autoverificaêÂ§êÂ£o:
  ê¢â¬ÅTire uma captura de tela do site e diga se o layout parece correto.ê¢â¬Â
  O Claude analisa visualmente a pêÂ¡gina e aponta o que estêÂ¡ errado.
* Fluxo prêÂ¡tico: desenhar, capturar tela, implementar mudanêÂ§as, repetir. TrêÂªs passadas antes da V1 produzem uma primeira versêÂ£o de qualidade muito maior.

### 21. Use o Chrome DevTools

* O Claude pode abrir um navegador, interagir com um app e verificar funcionalidades.
* êâ° parecido com o ciclo de captura de tela, mas para comportamento real do app, botêÂµes e formulêÂ¡rios, em vez de design estêÂ¡tico.
* Excelente para front-end e êÂºtil para preencher formulêÂ¡rios ou resumir fluxos quando uma API explêÂ­cita nêÂ£o estêÂ¡ disponêÂ­vel.
* Funciona melhor quando vocêÂª jêÂ¡ estêÂ¡ logado em algum lugar e o Claude sêÂ³ precisa navegar, clicar e preencher.

### 22. Clone sites de inspiraêÂ§êÂ£o

* Tire capturas de tela de sites que vocêÂª gosta, envie ao Claude e diga:
  ê¢â¬ÅFaêÂ§a parecer com isso.ê¢â¬Â
* O Claude recria padrêÂµes de design sem produzir aquele resultado genêÂ©rico de IA.
* VocêÂª tambêÂ©m pode enviar o HTML e o estilo reais da fonte como inspiraêÂ§êÂ£o.
* Use o resultado como template e depois acrescente seu prêÂ³prio toque.

## III. Hacks avanêÂ§ados: territêÂ³rio de usuêÂ¡rio avanêÂ§ado

Para usuêÂ¡rios que querem levar o Claude Code ao limite.

### 23. Execute sessêÂµes paralelas com Git Worktrees

* Duas sessêÂµes na mesma pasta podem sobrescrever uma êÂ  outra. Worktrees resolvem isso criando cêÂ³pias paralelas eficientes do projeto.
* Digite `claude-worktree <nome-da-feature>` para criar um workspace isolado em sua prêÂ³pria branch.
* Abra outro terminal, repita com um nome de feature diferente, e vocêÂª terêÂ¡ dois agentes de programaêÂ§êÂ£o trabalhando em paralelo sem interferirem um no outro.
* VocêÂª pode executar trêÂªs, quatro ou cinco ao mesmo tempo, depois mesclar as branches de volta como em qualquer fluxo de trabalho Git.

### 24. Use endpoints de API em vez de servidores MCP quando fizer sentido

* Servidores MCP sêÂ£o convenientes porque expêÂµem todas as ferramentas, mas carregam todas essas definiêÂ§êÂµes de ferramenta no seu contexto.
* Se os tokens estiverem apertados, use diretamente o endpoint da API.
* Exemplo: vocêÂª sêÂ³ precisa ler uma base de dados do Notion. Pule o MCP completo do Notion e codifique diretamente aquele endpoint especêÂ­fico. VocêÂª economiza uma enorme quantidade de contexto.

### 25. Use `/loop` para tarefas recorrentes

* Diga ao Claude algo como:
  ê¢â¬ÅA cada 5 minutos, verifique o deployment.ê¢â¬Â
  O Claude reexecuta esse prompt a cada 5 minutos dentro da mesma sessêÂ£o.
* Use para monitorar um PR, verificar logs de erro ou acompanhar um build. Ele sêÂ³ interrompe quando algo precisa da sua atenêÂ§êÂ£o.
* Lembretes êÂºnicos tambêÂ©m funcionam:
  ê¢â¬ÅLembre-me êÂ s 15h de falar com a equipe sobre X.ê¢â¬Â
* ObservaêÂ§êÂ£o: loops duram apenas 3 dias. Para agendas mais longas, use tarefas agendadas do desktop. Note que execuêÂ§êÂµes de tarefas agendadas comeêÂ§am em sessêÂµes novas, sem memêÂ³ria anterior.

### 26. Hospede em um VPS para sessêÂµes

---

**ARCKHê** êÂ· 2026-04-28

a ferramenta de fazer perguntas ao usuêÂ¡rio.
* Diga ao Claude:
  ê¢â¬ÅFaêÂ§a perguntas continuamente atêÂ© estar 95% confiante de que entende exatamente o que eu preciso e o que vocêÂª deve fazer.ê¢â¬Â
* Esse alinhamento inicial evita trêÂªs ou quatro rodadas de revisêÂ£o depois.

### 10. Inclua autoverificaêÂ§êÂ£o na lista de tarefas

* Quando o Claude gerar uma lista de tarefas, inclua etapas de verificaêÂ§êÂ£o diretamente nela.
* Exemplo de sequêÂªncia:

  1. Construir o site.
  2. Tirar uma captura de tela e verificar se tudo parece correto.
  3. Abrir o Chrome DevTools e confirmar que nêÂ£o hêÂ¡ erros de funcionalidade.
* As verificaêÂ§êÂµes de qualidade passam a fazer parte do plano de execuêÂ§êÂ£o, entêÂ£o o Claude nêÂ£o apenas constrêÂ³i e entrega, mas tambêÂ©m verifica o prêÂ³prio trabalho.
* Acrescente a regra:
  ê¢â¬ÅNêÂ£o avance para a prêÂ³xima tarefa atêÂ© estar 95% confiante de que a atual estêÂ¡ boa.ê¢â¬Â
  Chegar a 90% em uma tentativa êÂºnica êÂ© muito melhor do que 60%.

## II. Hacks intermediêÂ¡rios: avance mais rêÂ¡pido

Para usuêÂ¡rios que jêÂ¡ se sentem confortêÂ¡veis com o Claude Code e querem entregar mais, mais rapidamente.

### 11. Use subagentes para trabalho paralelo

* No seu prompt, diga êÂ  sessêÂ£o principal para usar subagentes ao trabalhar em problemas complexos.
* O Claude cria subagentes isolados, cada um com sua prêÂ³pria janela de contexto e, opcionalmente, seu prêÂ³prio modelo.
* Subagentes trabalham em paralelo pesquisando, escrevendo testes ou explorando abordagens diferentes, e depois reportam êÂ  sessêÂ£o principal.
* Combine isso com o hack de modelo nêÂº 13 para que subagentes rodem no Haiku, usando tokens mais baratos, enquanto sua thread principal permanece no Opus.

### 12. Crie skills personalizadas

* Crie arquivos de prompt reutilizêÂ¡veis no diretêÂ³rio `.claude/skills`.
* Exemplos: `techdebt.md` diz ao Claude exatamente como procurar dêÂ­vida têÂ©cnica; `code-review.md` define exatamente como revisar sua base de cêÂ³digo.
* Invoque uma skill em linguagem natural ou com um comando de barra, e o mesmo fluxo de trabalho serêÂ¡ executado de forma consistente todas as vezes.
* FaêÂ§a commit delas no GitHub para que toda a sua equipe use os mesmos procedimentos operacionais.

### 13. Use Haiku para subagentes

* VocêÂª pode definir o modelo de cada subagente criado.
* Para tarefas simples ou processamento de grandes volumes de dados, use Haiku. Ele êÂ© mais barato e ainda dêÂ¡ conta do recado.
* Exemplo: um subagente processa centenas de milhares de tokens de artigos no Haiku e envia um pequeno resumo para seu agente principal no Opus.
* Feito corretamente, isso mantêÂ©m os custos baixos sem sacrificar qualidade onde ela realmente importa.

### 14. Atualize constantemente seu `claude.md`

* Atualize o `claude.md` sempre que houver uma nova descoberta, nova skill, novo padrêÂ£o, pegadinha ou convenêÂ§êÂ£o.
* Na prêÂ³xima sessêÂ£o, o Claude jêÂ¡ saberêÂ¡ tudo isso, evitando erros repetidos e tornando-o mais inteligente sobre vocêÂª, seu negêÂ³cio e seu projeto ao longo do tempo.
* Cuidado com o inchaêÂ§o: o `claude.md` êÂ© carregado em toda conversa como prompt de sistema e consome contexto.
* Mantenha-o focado. Um limite prêÂ¡tico êÂ© de 150 a 200 linhas. Se passar disso, corte.

### 15. FaêÂ§a o `claude.md` direcionar para outros arquivos

* Mantenha o `claude.md` enxuto criando links para arquivos separados de guias de estilo, contexto de negêÂ³cio e documentos de referêÂªncia.
* Aponte para esses arquivos para que o Claude saiba onde procurar sem carregar tudo a cada turno.
* O prompt de sistema nêÂ£o precisa do status exato de cada projeto. Ele sêÂ³ precisa saber onde encontrar essas informaêÂ§êÂµes.

### 16. Interrompa cedo e peêÂ§a novamente

* Se o Claude comeêÂ§ar a seguir o caminho errado, nêÂ£o espere ele terminar.
* Pressione **Esc**, corrija o rumo e faêÂ§a um novo prompt.
* Cada token gasto na direêÂ§êÂ£o errada êÂ© contexto desperdiêÂ§ado. Oriente de forma precisa e cedo.

### 17. Questione as respostas agressivamente

* Se o Claude entregar algo apenas ê¢â¬Åokê¢â¬Â, pressione. Tente:
  ê¢â¬ÅDescarte isso, faêÂ§a uma versêÂ£o mais eleganteê¢â¬Â
  ou
  ê¢â¬ÅIsso nêÂ£o estêÂ¡ bom o suficiente, tente novamente com uma abordagem completamente diferente.ê¢â¬Â
* Muit

---

**ARCKHê** êÂ· 2026-04-28

# 32 Hacks do Claude Code: do Iniciante ao UsuêÂ¡rio AvanêÂ§ado

Este guia resume os 32 hacks de produtividade para o Claude Code apresentados no vêÂ­deo, organizados por nêÂ­vel de habilidade para que vocêÂª possa evoluir de forma sistemêÂ¡tica. Os hacks 1 a 10 constroem sua base, os 11 a 22 ajudam vocêÂª a trabalhar mais rêÂ¡pido, e os 23 a 32 levam o Claude Code ao limite.

## I. Hacks para Iniciantes: construa sua base

Estes sêÂ£o os movimentos fundamentais que todo usuêÂ¡rio do Claude Code deve dominar antes de se aprofundar.

### 1. Execute `/init` em todo projeto

* Para uma base de cêÂ³digo existente, digite `/init` para que o Claude escaneie suas pastas, arquivos e arquitetura.
* O Claude gera um arquivo `claude.md` que funciona como uma folha de referêÂªncia, mapeando convenêÂ§êÂµes e arquivos importantes.
* Isso elimina a necessidade de reexplicar seu projeto no inêÂ­cio de cada sessêÂ£o.
* Para projetos totalmente novos, peêÂ§a ao Claude Code para ajudar vocêÂª a criar o `claude.md`, descrevendo o objetivo do projeto, a stack tecnolêÂ³gica, as regras e as pastas principais.

### 2. Configure uma linha de status

* Digite `/statusline` e diga ao Claude o que vocêÂª quer que seja exibido: modelo, porcentagem de contexto, custo etc.
* O Claude gera um pequeno script que fica na parte inferior do seu terminal como um mini painel.
* Isso permite monitorar continuamente o contexto restante para evitar degradaêÂ§êÂ£o por excesso de contexto.

### 3. Use entrada por voz

* O Claude Code agora vem com o comando nativo `/voice`, para que vocêÂª possa falar com o terminal e fazêÂª-lo programar para vocêÂª.
* Se a voz ainda nêÂ£o estiver habilitada na sua conta, use um aplicativo de ditado por voz de terceiros para falar e fazer as palavras aparecerem em qualquer lugar da tela.

### 4. Mantenha seu contexto pequeno

* NêÂ£o despeje toda a sua base de cêÂ³digo em uma conversa. DêÂª ao Claude apenas o que ele precisa para a tarefa atual.
* Divida problemas grandes em etapas pequenas e focadas.
* Menos ruêÂ­do na janela de contexto significa melhor desempenho do Claude. Simples, mas a maioria das pessoas ignora isso.

### 5. Use `/context` para encontrar excesso de tokens

* Execute `/context` para ver exatamente o que estêÂ¡ consumindo seus tokens.
* O Claude divide prompts de sistema, conteêÂºdo de arquivos, servidores MCP e outros itens em porcentagens.
* Se uma sessêÂ£o parecer pesada, use isso para diagnosticar onde estêÂ¡ o problema e reorganizar a abordagem.

### 6. Compacte em 60% e limpe entre tarefas

* Quando o contexto atingir cerca de 60%, execute `/compact` para que o Claude comprima o histêÂ³rico da conversa sem perder detalhes importantes.
* VocêÂª pode passar instruêÂ§êÂµes, por exemplo:
  `/compact but keep all API integration decisions and database schema`
  O Claude reduz o restante, preservando o que importa.
* Vai mudar para uma tarefa completamente nova? Use `/clear` para limpar a conversa. Seu `claude.md` e arquivos de apoio permanecem intactos, entêÂ£o vocêÂª nêÂ£o comeêÂ§a do zero.

### 7. Sempre comece no modo de planejamento

* Pressione **Shift + Tab** para alternar entre modos, ou selecione manualmente o **Plan Mode**.
* No modo de planejamento, o Claude ainda pode ler e pesquisar, mas nêÂ£o altera nada atêÂ© vocêÂª aprovar.
* O Claude descreve etapas, faz perguntas de esclarecimento e mapeia a abordagem antes de escrever uma êÂºnica linha de cêÂ³digo.
* Depois de aprovar o plano, saia do modo de planejamento e peêÂ§a para ele executar. Isso reduz drasticamente as idas e vindas de correêÂ§êÂ£o.

### 8. Trate o Claude como um desenvolvedor jêÂºnior

* Nem sempre dêÂª comandos diretos como ê¢â¬Åescreva uma funêÂ§êÂ£o que faêÂ§a Xê¢â¬Â.
* Em vez disso, apresente problemas. Pergunte coisas como: ê¢â¬ÅComo devemos lidar com o acompanhamento de crescimento?ê¢â¬Â e deixe o Claude raciocinar sobre a abordagem.
* Quando o Claude faz suas prêÂ³prias suposiêÂ§êÂµes e as explica, a qualidade da saêÂ­da melhora de forma perceptêÂ­vel. Pense nisso como o modo de planejamento levado um nêÂ­vel adiante.

### 9. FaêÂ§a o Claude fazer perguntas

* O modo de planejamento muitas vezes faz isso nativamente, mas vocêÂª pode invocar explicitamente a

---

**ARCKHê** êÂ· 2026-04-28

https://chatgpt.com/c/69ef93a2-5914-832f-ae17-4b1dbf0858bd
