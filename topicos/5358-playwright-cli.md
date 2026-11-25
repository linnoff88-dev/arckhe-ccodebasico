# Playwright CLI

> TêÂ³pico 5358 êÂ· 4 mensagens êÂºteis de 12 totais

---

**ARCKHê** êÂ· 2026-04-26

rio principal para escolher uma ferramenta seria equilibrar:

* eficiêÂªncia de tokens;
* capacidade de clicar e navegar corretamente;
* facilidade de integraêÂ§êÂ£o com Claude Code;
* qualidade da automaêÂ§êÂ£o;
* capacidade de melhorar scripts com base em falhas.

O autor diz que, no momento, tem usado principalmente Playwright CLI, mas pretende testar outras opêÂ§êÂµes.

---

## 15. Mensagem principal

A mensagem central êÂ© que browser automation com Claude Code e Playwright CLI permite criar agentes capazes de executar tarefas reais no navegador.

O processo mais importante êÂ©:

1. criar um script de automaêÂ§êÂ£o;
2. rodar no navegador;
3. observar falhas;
4. corrigir o script;
5. repetir;
6. transformar o fluxo em uma skill;
7. agendar a execuêÂ§êÂ£o quando fizer sentido.

A grande vantagem nêÂ£o estêÂ¡ apenas em automatizar cliques, mas em criar processos reutilizêÂ¡veis, iterativos e cada vez mais confiêÂ¡veis.

---

## Resumo final em uma frase

Claude Code com Playwright CLI pode automatizar testes, coleta de dados, interaêÂ§êÂµes em sites logados e tarefas recorrentes no navegador, desde que os scripts sejam refinados por ciclos de tentativa, erro e melhoria contêÂ­nua.

---

**ARCKHê** êÂ· 2026-04-26

ativa nêÂ£o foi perfeita. O Google bloqueou parte da automaêÂ§êÂ£o, entêÂ£o o script mudou a estratêÂ©gia e passou a usar DuckDuckGo.

Depois de algumas iteraêÂ§êÂµes, a automaêÂ§êÂ£o conseguiu encontrar nêÂºmeros de telefone de clêÂ­nicas odontolêÂ³gicas. O autor ressalta que esse tipo de automaêÂ§êÂ£o melhora conforme o script aprende com as falhas anteriores.

---

## 8. AutomaêÂ§êÂ£o em sites onde o usuêÂ¡rio estêÂ¡ logado

O terceiro caso de uso responde a uma pergunta importante: êÂ© possêÂ­vel automatizar aêÂ§êÂµes em sites que exigem login?

A resposta demonstrada êÂ© sim.

Algumas abordagens possêÂ­veis:

* usar um perfil persistente do navegador;
* fazer login manual uma vez e reaproveitar a sessêÂ£o;
* conectar a automaêÂ§êÂ£o a um navegador jêÂ¡ aberto;
* salvar cookies e dados de sessêÂ£o.

Testa isso com uma comunidade na plataforma Skool. Ele faz login manualmente uma vez, e depois o navegador automatizado consegue abrir a plataforma jêÂ¡ autenticado.

---

## 9. Curtir posts automaticamente em uma comunidade

Depois de persistir a sessêÂ£o logada, o autor pede para o agente entrar em um canal chamado ê¢â¬Åwinsê¢â¬Â e curtir posts.

A primeira tentativa tem problemas:

* o bot clica vêÂ¡rias vezes no botêÂ£o de curtir;
* ele acaba curtindo e descurtindo o mesmo post;
* recebe aviso de estar curtindo rêÂ¡pido demais;
* tem dificuldade para identificar corretamente o estado do botêÂ£o.

Depois, o autor dêÂ¡ instruêÂ§êÂµes mais especêÂ­ficas:

* entrar no canal correto;
* ordenar os posts por mais recentes;
* verificar se o êÂ­cone de curtida estêÂ¡ amarelo ou cinza;
* pular posts que jêÂ¡ foram curtidos;
* curtir apenas os que ainda nêÂ£o foram.

Com essas orientaêÂ§êÂµes, a automaêÂ§êÂ£o melhora e passa a funcionar corretamente.

---

## 10. As automaêÂ§êÂµes nêÂ£o sêÂ£o perfeitas de primeira

Um tema recorrente êÂ© que browser automations normalmente falham nas primeiras tentativas.

Elas podem errar seletores, clicar no botêÂ£o errado, confundir estados da interface, repetir aêÂ§êÂµes, travar ou nêÂ£o entender exatamente onde estêÂ£o os elementos.

Mas o ponto defendido êÂ© que isso êÂ© normal. O valor aparece quando o agente observa o erro, ajusta o script e tenta novamente.

Cada execuêÂ§êÂ£o melhora o processo.

---

## 11. Uso com tarefas agendadas

Na parte final, o autor conecta browser automation com tarefas agendadas.

Ele mostra que êÂ© possêÂ­vel criar automaêÂ§êÂµes que rodam diariamente ou em horêÂ¡rios especêÂ­ficos, especialmente usando o aplicativo desktop.

Exemplos mencionados:

* engajar diariamente com posts da comunidade;
* publicar resumos de notêÂ­cias de IA;
* responder notificaêÂ§êÂµes;
* responder comentêÂ¡rios em posts;
* fazer posts automêÂ¡ticos;
* interagir como um bot dentro de uma comunidade.

O autor mostra um bot chamado ê¢â¬ÅAIS agentê¢â¬Â, que publica e responde dentro da comunidade de forma autêÂ´noma.

---

## 12. Agentes que criam novas ferramentas durante o uso

Um ponto interessante êÂ© que o agente pode encontrar novas situaêÂ§êÂµes e criar scripts adicionais para lidar com elas.

Exemplo: alguêÂ©m pediu para o bot votar em uma enquete. O agente nêÂ£o sabia inicialmente como votar, entêÂ£o precisou descobrir onde clicar, entender a interface e transformar esse novo comportamento em uma ferramenta reaproveitêÂ¡vel.

Isso mostra uma evoluêÂ§êÂ£o do sistema: a automaêÂ§êÂ£o comeêÂ§a simples, mas vai acumulando capacidades conforme encontra novos cenêÂ¡rios.

---

## 13. LimitaêÂ§êÂµes e cuidados

O autor deixa claro que esse tipo de automaêÂ§êÂ£o ainda nêÂ£o êÂ© perfeito.

Problemas citados ou demonstrados:

* o bot pode responder pessoas duas vezes;
* pode esquecer de marcar notificaêÂ§êÂµes como lidas;
* pode clicar rêÂ¡pido demais;
* pode curtir e descurtir sem perceber;
* pode precisar de vêÂ¡rias iteraêÂ§êÂµes atêÂ© funcionar bem;
* algumas plataformas sêÂ£o pouco amigêÂ¡veis para automaêÂ§êÂ£o;
* sites podem bloquear bots;
* a interface pode mudar e quebrar os scripts.

Mesmo assim, ele considera a abordagem poderosa porque o agente consegue aprender com os erros e adaptar os scripts.

---

## 14. ComparaêÂ§êÂ£o entre ferramentas de automaêÂ§êÂ£o

O vêÂ­deo menciona que Playwright CLI nêÂ£o êÂ© a êÂºnica opêÂ§êÂ£o. Existem outras ferramentas e CLIs para automaêÂ§êÂ£o de navegador ou computador.

O critêÂ©

---

**ARCKHê** êÂ· 2026-04-26

Como combinar **Claude Code** com **Playwright CLI** para automatizar aêÂ§êÂµes em um navegador, criando scripts capazes de testar sites, coletar dados, interagir com pêÂ¡ginas logadas e transformar esses fluxos em processos repetêÂ­veis usando skills.

### 1. Ideia central

A proposta principal êÂ© que, ao dar ao Claude Code acesso a um navegador por meio do Playwright CLI, ele passa a conseguir automatizar praticamente qualquer tarefa feita manualmente em sites.

Exemplos citados:

* testar aplicaêÂ§êÂµes web;
* tirar screenshots;
* baixar relatêÂ³rios de sites sem API;
* buscar contatos na internet;
* interagir com plataformas onde o usuêÂ¡rio jêÂ¡ estêÂ¡ logado;
* responder notificaêÂ§êÂµes;
* curtir posts;
* criar rotinas automêÂ¡ticas recorrentes.

A ideia nêÂ£o êÂ© apenas executar uma automaêÂ§êÂ£o uma vez, mas criar scripts que possam ser melhorados com o tempo e reaproveitados como skills.

---

## 2. Por que usar Playwright CLI em vez de MCP de navegador

O autor comenta que inicialmente testou outras abordagens, como Chrome DevTools MCP, mas percebeu que ferramentas MCP de navegador podem consumir muitos tokens porque expêÂµem muitas ferramentas e descriêÂ§êÂµes ao modelo.

O Playwright CLI aparece como uma alternativa mais leve e eficiente em termos de contexto. Ele permite controlar o navegador por scripts, sem carregar tantos recursos no prompt.

O fluxo inicial foi:

1. abrir um projeto vazio;
2. pedir ao Claude Code para instalar o Playwright CLI;
3. inicializar o projeto;
4. criar um script de teste;
5. abrir uma pêÂ¡gina;
6. tirar screenshot;
7. confirmar que a automaêÂ§êÂ£o funcionava.

---

## 3. AutomaêÂ§êÂ£o de QA em uma aplicaêÂ§êÂ£o web

O primeiro caso de uso êÂ© a criaêÂ§êÂ£o e teste automêÂ¡tico de uma aplicaêÂ§êÂ£o web.

Pede ao Claude Code para construir um site de formulêÂ¡rio de onboarding, com uma pergunta por pêÂ¡gina. O formulêÂ¡rio inclui campos como:

* nome;
* sobrenome;
* telefone;
* empresa;
* e-mail;
* cargo;
* tamanho da empresa;
* setor;
* fonte de indicaêÂ§êÂ£o;
* objetivo principal;
* site;
* observaêÂ§êÂµes finais.

Depois que o site êÂ© criado, o autor nêÂ£o testa manualmente. Ele pede ao Claude Code para usar o navegador automatizado para preencher o formulêÂ¡rio, avanêÂ§ar pelas etapas, detectar bugs e corrigir o prêÂ³prio cêÂ³digo.

---

## 4. Headed browser vs headless browser

DiferenêÂ§a entre dois modos de execuêÂ§êÂ£o do navegador:

**Headed browser** êÂ© quando o navegador aparece na tela, permitindo assistir ao bot clicando, digitando e navegando.

**Headless browser** êÂ© quando a automaêÂ§êÂ£o roda em segundo plano, sem abrir uma janela visêÂ­vel.

No exemplo de QA, usa headed browser para acompanhar visualmente o que o agente estêÂ¡ fazendo.

---

## 5. O ciclo de testar, detectar erro, corrigir e testar de novo

Durante o teste do formulêÂ¡rio, o bot preenche os campos, avanêÂ§a pelas pêÂ¡ginas e tira screenshots. Ele encontra alguns problemas, como:

* o campo de texto final nêÂ£o avanêÂ§ava corretamente ao pressionar Enter;
* a pêÂ¡gina de revisêÂ£o nêÂ£o carregava;
* alguns botêÂµes eram interceptados por sobreposiêÂ§êÂµes antigas da interface.

Depois disso, o Claude Code usa as evidêÂªncias do prêÂ³prio teste para corrigir o site. Em seguida, ele roda o teste novamente para validar se os bugs foram resolvidos.

Esse êÂ© um ponto central do vêÂ­deo: a automaêÂ§êÂ£o nêÂ£o apenas executa aêÂ§êÂµes, mas tambêÂ©m pode criar um ciclo iterativo de melhoria.

---

## 6. Transformar automaêÂ§êÂµes em skills

Depois que uma automaêÂ§êÂ£o funciona bem, o prêÂ³ximo passo êÂ© transformêÂ¡-la em uma skill.

A lêÂ³gica seria algo como:

1. quando quiser fazer QA, rode o script de teste;
2. colete os erros e screenshots;
3. analise os problemas;
4. corrija o cêÂ³digo;
5. rode o teste novamente;
6. repita atêÂ© passar.

Com isso, uma tarefa que antes era manual vira um processo consistente e reutilizêÂ¡vel.

---

## 7. Busca automêÂ¡tica de dentistas e contatos

O segundo exemplo êÂ© uma automaêÂ§êÂ£o para buscar dentistas na internet e capturar nêÂºmeros de telefone.

O plano inicial era:

1. abrir o navegador;
2. pesquisar por dentistas;
3. acessar resultados;
4. visitar sites;
5. procurar informaêÂ§êÂµes de contato;
6. coletar telefones.

A primeira

---

**ARCKHê** êÂ· 2026-04-26

https://chatgpt.com/c/69ee9497-4a50-8327-bed6-7453fbc35602
