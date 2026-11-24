# 32 Hacks CCode

> TÃ³pico 5390 Â· 6 mensagens Ãºteis de 20 totais

---

**ARCKHÉ** Â· 2026-04-28

context`               | Ver exatamente o que estÃ¡ consumindo seu orÃ§amento de tokens.                          |
| `/compact`               | Comprimir o histÃ³rico da conversa. Permite adicionar instruÃ§Ãµes sobre o que preservar. |
| `/clear`                 | Limpar a conversa, mantendo `claude.md` e arquivos de apoio.                           |
| `Shift + Tab`            | Alternar entre modos. Sempre comeÃ§ar no modo de planejamento.                          |
| `/rewind`                | Voltar para um ponto anterior da conversa.                                             |
| `/hooks`                 | Configurar notificaÃ§Ãµes, como alertas sonoros ao concluir.                             |
| `/loop`                  | Tarefa recorrente dentro de uma sessÃ£o, com mÃ¡ximo de 3 dias.                          |
| `ultrathink`             | Alocar cerca de 32.000 tokens de raciocÃ­nio para problemas difÃ­ceis.                   |
| `claude-worktree <nome>` | Criar um workspace paralelo isolado em sua prÃ³pria branch.                             |

## V. PrincÃ­pios centrais para levar com vocÃª

Algumas mentalidades aparecem em quase todos os hacks. Internalize estas e o restante ficarÃ¡ mais fÃ¡cil:

1. **Contexto Ã© seu recurso mais escasso.** Mantenha-o pequeno, monitore-o e corte agressivamente.
2. **Planeje antes de executar.** Modo de planejamento, perguntas de esclarecimento e a regra dos 95% de confianÃ§a reduzem ciclos desperdiÃ§ados.
3. **Trate o Claude como um colega de equipe, nÃ£o como uma mÃ¡quina de respostas.** DÃª problemas a ele, deixe-o raciocinar e questione saÃ­das fracas.
4. **Inclua verificaÃ§Ãµes de qualidade no trabalho.** Autocapturas de tela, verificaÃ§Ã£o com DevTools e etapas de validaÃ§Ã£o na lista de tarefas pegam problemas antes de vocÃª.
5. **Capture aprendizados.** Atualize o `claude.md` e seu diretÃ³rio de skills sempre que o Claude descobrir algo novo.
6. **Escolha o modelo e a ferramenta certos para cada caso.** Haiku para trabalho paralelo barato, Opus para sÃ­ntese, APIs diretas quando o overhead do MCP for pesado.

---

**ARCKHÉ** Â· 2026-04-28

pre ativas

* Execute o Claude Code em um servidor remoto para que ele continue rodando mesmo quando seu laptop estiver fechado.
* Acesse via SSH para interagir, ou conecte ao Telegram para controle por chat.
* Perfeito para tarefas longas em que vocÃª nÃ£o quer ficar monitorando um terminal local.

### 27. Controle remotamente pelo celular

* O Claude Code agora permite controlar sessÃµes locais pelo celular ou por qualquer navegador.
* Comece uma tarefa na sua mesa, saia, e continue orientando pelo celular.
* Seu cÃ³digo nunca sai da sua mÃ¡quina local. Apenas a conexÃ£o de controle remoto fica no celular.
* Inicie algo pesado, pegue um cafÃ© ou dÃª uma caminhada, e continue construindo do bolso.

### 28. AnÃ¡lise de dados sem SQL

* Conecte ferramentas de linha de comando, como o CLI do BigQuery, ao Claude Code.
* FaÃ§a perguntas em linguagem natural, como:
  â€œQuais foram nossas 10 maiores fontes de receita no Ãºltimo trimestre?â€
* O Claude traduz a pergunta para a consulta correta, executa e retorna a resposta. NÃ£o Ã© necessÃ¡rio saber SQL.
* Esse padrÃ£o funciona para qualquer ferramenta baseada em CLI, nÃ£o apenas BigQuery.

### 29. Ultrathink

* Quando o Claude precisar raciocinar sobre um problema difÃ­cil â€” decisÃµes de arquitetura, depuraÃ§Ã£o complexa, grandes refatoraÃ§Ãµes â€” ou quando nÃ£o estiver entregando a saÃ­da correta depois de alguns prompts, digite a palavra `ultrathink`.
* O terminal fica colorido e o Claude aloca o orÃ§amento mÃ¡ximo de pensamento, cerca de 32.000 tokens, antes de responder.
* NÃ£o use isso para correÃ§Ãµes simples. Use quando as decisÃµes afetarem o sistema inteiro ou quando prompts normais nÃ£o estiverem funcionando.

### 30. Edite permissÃµes para autonomia segura

* Muitos usuÃ¡rios, incluindo Nate, jÃ¡ demonstraram `--dangerously-skip-permissions` para deixar o Claude executar sem pedidos de aprovaÃ§Ã£o. Ã‰ rÃ¡pido, mas se chama â€œperigosoâ€ por um motivo.
* A abordagem mais inteligente: abra suas permissÃµes e permita explicitamente os comandos que vocÃª sabe que sÃ£o seguros, e negue explicitamente qualquer coisa destrutiva, como deletes e removes.
* VocÃª ganha a mesma velocidade e autonomia com muito menos risco.
* Importante: a lista de negaÃ§Ã£o tem prioridade sobre a lista de permissÃ£o.

### 31. Use equipes de agentes

* Subagentes rodam em paralelo com contexto novo, mas nÃ£o conseguem conversar entre si. Equipes de agentes conseguem.
* Os membros da equipe compartilham uma lista de tarefas, comunicam-se uns com os outros e atÃ© atribuem trabalho entre si.
* VocÃª pode falar diretamente com agentes individuais, em vez de passar tudo por um agente principal.
* Ã‰ mais caro e demora mais que subagentes, mas produz uma saÃ­da muito mais coesa para projetos grandes.

### 32. Context 7 MCP

* Instale o servidor MCP Context 7. Quando precisar de documentaÃ§Ã£o atualizada, basta pedir ao Claude para usÃ¡-lo.
* O problema que ele resolve: os dados de treinamento do Claude tÃªm uma data de corte, entÃ£o Ã s vezes ele sugere funÃ§Ãµes ou APIs que foram renomeadas, descontinuadas ou removidas.
* O Context 7 possui documentaÃ§Ã£o atualizada e especÃ­fica por versÃ£o, alÃ©m de exemplos de cÃ³digo ao vivo de milhares de bibliotecas populares, como Next.js, React, MongoDB e outras.
* Ele busca documentaÃ§Ã£o atual e injeta no contexto da conversa antes que o Claude escreva qualquer cÃ³digo. Um Ãºnico comando de instalaÃ§Ã£o, e todo agente de programaÃ§Ã£o passa a trabalhar com informaÃ§Ãµes muito mais frescas. Um enorme ganho de qualidade.

## IV. Guia rÃ¡pido de comandos

| Comando                  | Finalidade                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `/init`                  | Escanear um projeto e gerar um `claude.md`.                                            |
| `/statusline`            | Adicionar um painel ao vivo no terminal: porcentagem de contexto, modelo, custo.       |
| `/voice`                 | Entrada nativa de voz para cÃ³digo.                                                     |
| `/

---

**ARCKHÉ** Â· 2026-04-28

as vezes, o Claude produz uma saÃ­da muito melhor na segunda tentativa quando o nÃ­vel de exigÃªncia Ã© maior e ele sabe o que evitar.
* Passo essencial: quando uma versÃ£o melhor surgir, diga ao Claude para atualizar a si mesmo, seja em uma skill ou no `claude.md`, para que o mesmo erro nÃ£o se repita.

### 18. Use `/rewind` para desfazer rapidamente

* Se vocÃª tomar um rumo errado, digite `/rewind` e o Claude volta a um ponto anterior da conversa.
* NÃ£o Ã© preciso comeÃ§ar de novo. Super rÃ¡pido e limpo.

### 19. Use hooks para notificaÃ§Ãµes

* Digite `/hooks` para configurar um hook de notificaÃ§Ã£o, ou simplesmente descreva em linguagem natural e deixe o Claude Code configurÃ¡-lo.
* Uso comum: acionar um alerta sonoro quando o Claude terminar uma sessÃ£o ou conversa.
* Isso libera vocÃª para trabalhar em outra coisa, ou atÃ© executar 15 sessÃµes paralelas do Claude Code e reagir apenas quando uma precisar da sua intervenÃ§Ã£o.

### 20. Use capturas de tela

* O Claude consegue ver imagens, o que Ã© um grande desbloqueio.
* Envie mensagens de erro, sites de inspiraÃ§Ã£o ou referÃªncias de design.
* Execute um ciclo de autoverificaÃ§Ã£o:
  â€œTire uma captura de tela do site e diga se o layout parece correto.â€
  O Claude analisa visualmente a pÃ¡gina e aponta o que estÃ¡ errado.
* Fluxo prÃ¡tico: desenhar, capturar tela, implementar mudanÃ§as, repetir. TrÃªs passadas antes da V1 produzem uma primeira versÃ£o de qualidade muito maior.

### 21. Use o Chrome DevTools

* O Claude pode abrir um navegador, interagir com um app e verificar funcionalidades.
* Ã‰ parecido com o ciclo de captura de tela, mas para comportamento real do app, botÃµes e formulÃ¡rios, em vez de design estÃ¡tico.
* Excelente para front-end e Ãºtil para preencher formulÃ¡rios ou resumir fluxos quando uma API explÃ­cita nÃ£o estÃ¡ disponÃ­vel.
* Funciona melhor quando vocÃª jÃ¡ estÃ¡ logado em algum lugar e o Claude sÃ³ precisa navegar, clicar e preencher.

### 22. Clone sites de inspiraÃ§Ã£o

* Tire capturas de tela de sites que vocÃª gosta, envie ao Claude e diga:
  â€œFaÃ§a parecer com isso.â€
* O Claude recria padrÃµes de design sem produzir aquele resultado genÃ©rico de IA.
* VocÃª tambÃ©m pode enviar o HTML e o estilo reais da fonte como inspiraÃ§Ã£o.
* Use o resultado como template e depois acrescente seu prÃ³prio toque.

## III. Hacks avanÃ§ados: territÃ³rio de usuÃ¡rio avanÃ§ado

Para usuÃ¡rios que querem levar o Claude Code ao limite.

### 23. Execute sessÃµes paralelas com Git Worktrees

* Duas sessÃµes na mesma pasta podem sobrescrever uma Ã  outra. Worktrees resolvem isso criando cÃ³pias paralelas eficientes do projeto.
* Digite `claude-worktree <nome-da-feature>` para criar um workspace isolado em sua prÃ³pria branch.
* Abra outro terminal, repita com um nome de feature diferente, e vocÃª terÃ¡ dois agentes de programaÃ§Ã£o trabalhando em paralelo sem interferirem um no outro.
* VocÃª pode executar trÃªs, quatro ou cinco ao mesmo tempo, depois mesclar as branches de volta como em qualquer fluxo de trabalho Git.

### 24. Use endpoints de API em vez de servidores MCP quando fizer sentido

* Servidores MCP sÃ£o convenientes porque expÃµem todas as ferramentas, mas carregam todas essas definiÃ§Ãµes de ferramenta no seu contexto.
* Se os tokens estiverem apertados, use diretamente o endpoint da API.
* Exemplo: vocÃª sÃ³ precisa ler uma base de dados do Notion. Pule o MCP completo do Notion e codifique diretamente aquele endpoint especÃ­fico. VocÃª economiza uma enorme quantidade de contexto.

### 25. Use `/loop` para tarefas recorrentes

* Diga ao Claude algo como:
  â€œA cada 5 minutos, verifique o deployment.â€
  O Claude reexecuta esse prompt a cada 5 minutos dentro da mesma sessÃ£o.
* Use para monitorar um PR, verificar logs de erro ou acompanhar um build. Ele sÃ³ interrompe quando algo precisa da sua atenÃ§Ã£o.
* Lembretes Ãºnicos tambÃ©m funcionam:
  â€œLembre-me Ã s 15h de falar com a equipe sobre X.â€
* ObservaÃ§Ã£o: loops duram apenas 3 dias. Para agendas mais longas, use tarefas agendadas do desktop. Note que execuÃ§Ãµes de tarefas agendadas comeÃ§am em sessÃµes novas, sem memÃ³ria anterior.

### 26. Hospede em um VPS para sessÃµes

---

**ARCKHÉ** Â· 2026-04-28

a ferramenta de fazer perguntas ao usuÃ¡rio.
* Diga ao Claude:
  â€œFaÃ§a perguntas continuamente atÃ© estar 95% confiante de que entende exatamente o que eu preciso e o que vocÃª deve fazer.â€
* Esse alinhamento inicial evita trÃªs ou quatro rodadas de revisÃ£o depois.

### 10. Inclua autoverificaÃ§Ã£o na lista de tarefas

* Quando o Claude gerar uma lista de tarefas, inclua etapas de verificaÃ§Ã£o diretamente nela.
* Exemplo de sequÃªncia:

  1. Construir o site.
  2. Tirar uma captura de tela e verificar se tudo parece correto.
  3. Abrir o Chrome DevTools e confirmar que nÃ£o hÃ¡ erros de funcionalidade.
* As verificaÃ§Ãµes de qualidade passam a fazer parte do plano de execuÃ§Ã£o, entÃ£o o Claude nÃ£o apenas constrÃ³i e entrega, mas tambÃ©m verifica o prÃ³prio trabalho.
* Acrescente a regra:
  â€œNÃ£o avance para a prÃ³xima tarefa atÃ© estar 95% confiante de que a atual estÃ¡ boa.â€
  Chegar a 90% em uma tentativa Ãºnica Ã© muito melhor do que 60%.

## II. Hacks intermediÃ¡rios: avance mais rÃ¡pido

Para usuÃ¡rios que jÃ¡ se sentem confortÃ¡veis com o Claude Code e querem entregar mais, mais rapidamente.

### 11. Use subagentes para trabalho paralelo

* No seu prompt, diga Ã  sessÃ£o principal para usar subagentes ao trabalhar em problemas complexos.
* O Claude cria subagentes isolados, cada um com sua prÃ³pria janela de contexto e, opcionalmente, seu prÃ³prio modelo.
* Subagentes trabalham em paralelo pesquisando, escrevendo testes ou explorando abordagens diferentes, e depois reportam Ã  sessÃ£o principal.
* Combine isso com o hack de modelo nÂº 13 para que subagentes rodem no Haiku, usando tokens mais baratos, enquanto sua thread principal permanece no Opus.

### 12. Crie skills personalizadas

* Crie arquivos de prompt reutilizÃ¡veis no diretÃ³rio `.claude/skills`.
* Exemplos: `techdebt.md` diz ao Claude exatamente como procurar dÃ­vida tÃ©cnica; `code-review.md` define exatamente como revisar sua base de cÃ³digo.
* Invoque uma skill em linguagem natural ou com um comando de barra, e o mesmo fluxo de trabalho serÃ¡ executado de forma consistente todas as vezes.
* FaÃ§a commit delas no GitHub para que toda a sua equipe use os mesmos procedimentos operacionais.

### 13. Use Haiku para subagentes

* VocÃª pode definir o modelo de cada subagente criado.
* Para tarefas simples ou processamento de grandes volumes de dados, use Haiku. Ele Ã© mais barato e ainda dÃ¡ conta do recado.
* Exemplo: um subagente processa centenas de milhares de tokens de artigos no Haiku e envia um pequeno resumo para seu agente principal no Opus.
* Feito corretamente, isso mantÃ©m os custos baixos sem sacrificar qualidade onde ela realmente importa.

### 14. Atualize constantemente seu `claude.md`

* Atualize o `claude.md` sempre que houver uma nova descoberta, nova skill, novo padrÃ£o, pegadinha ou convenÃ§Ã£o.
* Na prÃ³xima sessÃ£o, o Claude jÃ¡ saberÃ¡ tudo isso, evitando erros repetidos e tornando-o mais inteligente sobre vocÃª, seu negÃ³cio e seu projeto ao longo do tempo.
* Cuidado com o inchaÃ§o: o `claude.md` Ã© carregado em toda conversa como prompt de sistema e consome contexto.
* Mantenha-o focado. Um limite prÃ¡tico Ã© de 150 a 200 linhas. Se passar disso, corte.

### 15. FaÃ§a o `claude.md` direcionar para outros arquivos

* Mantenha o `claude.md` enxuto criando links para arquivos separados de guias de estilo, contexto de negÃ³cio e documentos de referÃªncia.
* Aponte para esses arquivos para que o Claude saiba onde procurar sem carregar tudo a cada turno.
* O prompt de sistema nÃ£o precisa do status exato de cada projeto. Ele sÃ³ precisa saber onde encontrar essas informaÃ§Ãµes.

### 16. Interrompa cedo e peÃ§a novamente

* Se o Claude comeÃ§ar a seguir o caminho errado, nÃ£o espere ele terminar.
* Pressione **Esc**, corrija o rumo e faÃ§a um novo prompt.
* Cada token gasto na direÃ§Ã£o errada Ã© contexto desperdiÃ§ado. Oriente de forma precisa e cedo.

### 17. Questione as respostas agressivamente

* Se o Claude entregar algo apenas â€œokâ€, pressione. Tente:
  â€œDescarte isso, faÃ§a uma versÃ£o mais eleganteâ€
  ou
  â€œIsso nÃ£o estÃ¡ bom o suficiente, tente novamente com uma abordagem completamente diferente.â€
* Muit

---

**ARCKHÉ** Â· 2026-04-28

# 32 Hacks do Claude Code: do Iniciante ao UsuÃ¡rio AvanÃ§ado

Este guia resume os 32 hacks de produtividade para o Claude Code apresentados no vÃ­deo, organizados por nÃ­vel de habilidade para que vocÃª possa evoluir de forma sistemÃ¡tica. Os hacks 1 a 10 constroem sua base, os 11 a 22 ajudam vocÃª a trabalhar mais rÃ¡pido, e os 23 a 32 levam o Claude Code ao limite.

## I. Hacks para Iniciantes: construa sua base

Estes sÃ£o os movimentos fundamentais que todo usuÃ¡rio do Claude Code deve dominar antes de se aprofundar.

### 1. Execute `/init` em todo projeto

* Para uma base de cÃ³digo existente, digite `/init` para que o Claude escaneie suas pastas, arquivos e arquitetura.
* O Claude gera um arquivo `claude.md` que funciona como uma folha de referÃªncia, mapeando convenÃ§Ãµes e arquivos importantes.
* Isso elimina a necessidade de reexplicar seu projeto no inÃ­cio de cada sessÃ£o.
* Para projetos totalmente novos, peÃ§a ao Claude Code para ajudar vocÃª a criar o `claude.md`, descrevendo o objetivo do projeto, a stack tecnolÃ³gica, as regras e as pastas principais.

### 2. Configure uma linha de status

* Digite `/statusline` e diga ao Claude o que vocÃª quer que seja exibido: modelo, porcentagem de contexto, custo etc.
* O Claude gera um pequeno script que fica na parte inferior do seu terminal como um mini painel.
* Isso permite monitorar continuamente o contexto restante para evitar degradaÃ§Ã£o por excesso de contexto.

### 3. Use entrada por voz

* O Claude Code agora vem com o comando nativo `/voice`, para que vocÃª possa falar com o terminal e fazÃª-lo programar para vocÃª.
* Se a voz ainda nÃ£o estiver habilitada na sua conta, use um aplicativo de ditado por voz de terceiros para falar e fazer as palavras aparecerem em qualquer lugar da tela.

### 4. Mantenha seu contexto pequeno

* NÃ£o despeje toda a sua base de cÃ³digo em uma conversa. DÃª ao Claude apenas o que ele precisa para a tarefa atual.
* Divida problemas grandes em etapas pequenas e focadas.
* Menos ruÃ­do na janela de contexto significa melhor desempenho do Claude. Simples, mas a maioria das pessoas ignora isso.

### 5. Use `/context` para encontrar excesso de tokens

* Execute `/context` para ver exatamente o que estÃ¡ consumindo seus tokens.
* O Claude divide prompts de sistema, conteÃºdo de arquivos, servidores MCP e outros itens em porcentagens.
* Se uma sessÃ£o parecer pesada, use isso para diagnosticar onde estÃ¡ o problema e reorganizar a abordagem.

### 6. Compacte em 60% e limpe entre tarefas

* Quando o contexto atingir cerca de 60%, execute `/compact` para que o Claude comprima o histÃ³rico da conversa sem perder detalhes importantes.
* VocÃª pode passar instruÃ§Ãµes, por exemplo:
  `/compact but keep all API integration decisions and database schema`
  O Claude reduz o restante, preservando o que importa.
* Vai mudar para uma tarefa completamente nova? Use `/clear` para limpar a conversa. Seu `claude.md` e arquivos de apoio permanecem intactos, entÃ£o vocÃª nÃ£o comeÃ§a do zero.

### 7. Sempre comece no modo de planejamento

* Pressione **Shift + Tab** para alternar entre modos, ou selecione manualmente o **Plan Mode**.
* No modo de planejamento, o Claude ainda pode ler e pesquisar, mas nÃ£o altera nada atÃ© vocÃª aprovar.
* O Claude descreve etapas, faz perguntas de esclarecimento e mapeia a abordagem antes de escrever uma Ãºnica linha de cÃ³digo.
* Depois de aprovar o plano, saia do modo de planejamento e peÃ§a para ele executar. Isso reduz drasticamente as idas e vindas de correÃ§Ã£o.

### 8. Trate o Claude como um desenvolvedor jÃºnior

* Nem sempre dÃª comandos diretos como â€œescreva uma funÃ§Ã£o que faÃ§a Xâ€.
* Em vez disso, apresente problemas. Pergunte coisas como: â€œComo devemos lidar com o acompanhamento de crescimento?â€ e deixe o Claude raciocinar sobre a abordagem.
* Quando o Claude faz suas prÃ³prias suposiÃ§Ãµes e as explica, a qualidade da saÃ­da melhora de forma perceptÃ­vel. Pense nisso como o modo de planejamento levado um nÃ­vel adiante.

### 9. FaÃ§a o Claude fazer perguntas

* O modo de planejamento muitas vezes faz isso nativamente, mas vocÃª pode invocar explicitamente a

---

**ARCKHÉ** Â· 2026-04-28

https://chatgpt.com/c/69ef93a2-5914-832f-ae17-4b1dbf0858bd
