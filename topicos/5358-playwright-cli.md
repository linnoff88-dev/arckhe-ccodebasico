# Playwright CLI

> TÃ³pico 5358 Â· 4 mensagens Ãºteis de 12 totais

---

**ARCKHÉ** Â· 2026-04-26

rio principal para escolher uma ferramenta seria equilibrar:

* eficiÃªncia de tokens;
* capacidade de clicar e navegar corretamente;
* facilidade de integraÃ§Ã£o com Claude Code;
* qualidade da automaÃ§Ã£o;
* capacidade de melhorar scripts com base em falhas.

O autor diz que, no momento, tem usado principalmente Playwright CLI, mas pretende testar outras opÃ§Ãµes.

---

## 15. Mensagem principal

A mensagem central Ã© que browser automation com Claude Code e Playwright CLI permite criar agentes capazes de executar tarefas reais no navegador.

O processo mais importante Ã©:

1. criar um script de automaÃ§Ã£o;
2. rodar no navegador;
3. observar falhas;
4. corrigir o script;
5. repetir;
6. transformar o fluxo em uma skill;
7. agendar a execuÃ§Ã£o quando fizer sentido.

A grande vantagem nÃ£o estÃ¡ apenas em automatizar cliques, mas em criar processos reutilizÃ¡veis, iterativos e cada vez mais confiÃ¡veis.

---

## Resumo final em uma frase

Claude Code com Playwright CLI pode automatizar testes, coleta de dados, interaÃ§Ãµes em sites logados e tarefas recorrentes no navegador, desde que os scripts sejam refinados por ciclos de tentativa, erro e melhoria contÃ­nua.

---

**ARCKHÉ** Â· 2026-04-26

ativa nÃ£o foi perfeita. O Google bloqueou parte da automaÃ§Ã£o, entÃ£o o script mudou a estratÃ©gia e passou a usar DuckDuckGo.

Depois de algumas iteraÃ§Ãµes, a automaÃ§Ã£o conseguiu encontrar nÃºmeros de telefone de clÃ­nicas odontolÃ³gicas. O autor ressalta que esse tipo de automaÃ§Ã£o melhora conforme o script aprende com as falhas anteriores.

---

## 8. AutomaÃ§Ã£o em sites onde o usuÃ¡rio estÃ¡ logado

O terceiro caso de uso responde a uma pergunta importante: Ã© possÃ­vel automatizar aÃ§Ãµes em sites que exigem login?

A resposta demonstrada Ã© sim.

Algumas abordagens possÃ­veis:

* usar um perfil persistente do navegador;
* fazer login manual uma vez e reaproveitar a sessÃ£o;
* conectar a automaÃ§Ã£o a um navegador jÃ¡ aberto;
* salvar cookies e dados de sessÃ£o.

Testa isso com uma comunidade na plataforma Skool. Ele faz login manualmente uma vez, e depois o navegador automatizado consegue abrir a plataforma jÃ¡ autenticado.

---

## 9. Curtir posts automaticamente em uma comunidade

Depois de persistir a sessÃ£o logada, o autor pede para o agente entrar em um canal chamado â€œwinsâ€ e curtir posts.

A primeira tentativa tem problemas:

* o bot clica vÃ¡rias vezes no botÃ£o de curtir;
* ele acaba curtindo e descurtindo o mesmo post;
* recebe aviso de estar curtindo rÃ¡pido demais;
* tem dificuldade para identificar corretamente o estado do botÃ£o.

Depois, o autor dÃ¡ instruÃ§Ãµes mais especÃ­ficas:

* entrar no canal correto;
* ordenar os posts por mais recentes;
* verificar se o Ã­cone de curtida estÃ¡ amarelo ou cinza;
* pular posts que jÃ¡ foram curtidos;
* curtir apenas os que ainda nÃ£o foram.

Com essas orientaÃ§Ãµes, a automaÃ§Ã£o melhora e passa a funcionar corretamente.

---

## 10. As automaÃ§Ãµes nÃ£o sÃ£o perfeitas de primeira

Um tema recorrente Ã© que browser automations normalmente falham nas primeiras tentativas.

Elas podem errar seletores, clicar no botÃ£o errado, confundir estados da interface, repetir aÃ§Ãµes, travar ou nÃ£o entender exatamente onde estÃ£o os elementos.

Mas o ponto defendido Ã© que isso Ã© normal. O valor aparece quando o agente observa o erro, ajusta o script e tenta novamente.

Cada execuÃ§Ã£o melhora o processo.

---

## 11. Uso com tarefas agendadas

Na parte final, o autor conecta browser automation com tarefas agendadas.

Ele mostra que Ã© possÃ­vel criar automaÃ§Ãµes que rodam diariamente ou em horÃ¡rios especÃ­ficos, especialmente usando o aplicativo desktop.

Exemplos mencionados:

* engajar diariamente com posts da comunidade;
* publicar resumos de notÃ­cias de IA;
* responder notificaÃ§Ãµes;
* responder comentÃ¡rios em posts;
* fazer posts automÃ¡ticos;
* interagir como um bot dentro de uma comunidade.

O autor mostra um bot chamado â€œAIS agentâ€, que publica e responde dentro da comunidade de forma autÃ´noma.

---

## 12. Agentes que criam novas ferramentas durante o uso

Um ponto interessante Ã© que o agente pode encontrar novas situaÃ§Ãµes e criar scripts adicionais para lidar com elas.

Exemplo: alguÃ©m pediu para o bot votar em uma enquete. O agente nÃ£o sabia inicialmente como votar, entÃ£o precisou descobrir onde clicar, entender a interface e transformar esse novo comportamento em uma ferramenta reaproveitÃ¡vel.

Isso mostra uma evoluÃ§Ã£o do sistema: a automaÃ§Ã£o comeÃ§a simples, mas vai acumulando capacidades conforme encontra novos cenÃ¡rios.

---

## 13. LimitaÃ§Ãµes e cuidados

O autor deixa claro que esse tipo de automaÃ§Ã£o ainda nÃ£o Ã© perfeito.

Problemas citados ou demonstrados:

* o bot pode responder pessoas duas vezes;
* pode esquecer de marcar notificaÃ§Ãµes como lidas;
* pode clicar rÃ¡pido demais;
* pode curtir e descurtir sem perceber;
* pode precisar de vÃ¡rias iteraÃ§Ãµes atÃ© funcionar bem;
* algumas plataformas sÃ£o pouco amigÃ¡veis para automaÃ§Ã£o;
* sites podem bloquear bots;
* a interface pode mudar e quebrar os scripts.

Mesmo assim, ele considera a abordagem poderosa porque o agente consegue aprender com os erros e adaptar os scripts.

---

## 14. ComparaÃ§Ã£o entre ferramentas de automaÃ§Ã£o

O vÃ­deo menciona que Playwright CLI nÃ£o Ã© a Ãºnica opÃ§Ã£o. Existem outras ferramentas e CLIs para automaÃ§Ã£o de navegador ou computador.

O critÃ©

---

**ARCKHÉ** Â· 2026-04-26

Como combinar **Claude Code** com **Playwright CLI** para automatizar aÃ§Ãµes em um navegador, criando scripts capazes de testar sites, coletar dados, interagir com pÃ¡ginas logadas e transformar esses fluxos em processos repetÃ­veis usando skills.

### 1. Ideia central

A proposta principal Ã© que, ao dar ao Claude Code acesso a um navegador por meio do Playwright CLI, ele passa a conseguir automatizar praticamente qualquer tarefa feita manualmente em sites.

Exemplos citados:

* testar aplicaÃ§Ãµes web;
* tirar screenshots;
* baixar relatÃ³rios de sites sem API;
* buscar contatos na internet;
* interagir com plataformas onde o usuÃ¡rio jÃ¡ estÃ¡ logado;
* responder notificaÃ§Ãµes;
* curtir posts;
* criar rotinas automÃ¡ticas recorrentes.

A ideia nÃ£o Ã© apenas executar uma automaÃ§Ã£o uma vez, mas criar scripts que possam ser melhorados com o tempo e reaproveitados como skills.

---

## 2. Por que usar Playwright CLI em vez de MCP de navegador

O autor comenta que inicialmente testou outras abordagens, como Chrome DevTools MCP, mas percebeu que ferramentas MCP de navegador podem consumir muitos tokens porque expÃµem muitas ferramentas e descriÃ§Ãµes ao modelo.

O Playwright CLI aparece como uma alternativa mais leve e eficiente em termos de contexto. Ele permite controlar o navegador por scripts, sem carregar tantos recursos no prompt.

O fluxo inicial foi:

1. abrir um projeto vazio;
2. pedir ao Claude Code para instalar o Playwright CLI;
3. inicializar o projeto;
4. criar um script de teste;
5. abrir uma pÃ¡gina;
6. tirar screenshot;
7. confirmar que a automaÃ§Ã£o funcionava.

---

## 3. AutomaÃ§Ã£o de QA em uma aplicaÃ§Ã£o web

O primeiro caso de uso Ã© a criaÃ§Ã£o e teste automÃ¡tico de uma aplicaÃ§Ã£o web.

Pede ao Claude Code para construir um site de formulÃ¡rio de onboarding, com uma pergunta por pÃ¡gina. O formulÃ¡rio inclui campos como:

* nome;
* sobrenome;
* telefone;
* empresa;
* e-mail;
* cargo;
* tamanho da empresa;
* setor;
* fonte de indicaÃ§Ã£o;
* objetivo principal;
* site;
* observaÃ§Ãµes finais.

Depois que o site Ã© criado, o autor nÃ£o testa manualmente. Ele pede ao Claude Code para usar o navegador automatizado para preencher o formulÃ¡rio, avanÃ§ar pelas etapas, detectar bugs e corrigir o prÃ³prio cÃ³digo.

---

## 4. Headed browser vs headless browser

DiferenÃ§a entre dois modos de execuÃ§Ã£o do navegador:

**Headed browser** Ã© quando o navegador aparece na tela, permitindo assistir ao bot clicando, digitando e navegando.

**Headless browser** Ã© quando a automaÃ§Ã£o roda em segundo plano, sem abrir uma janela visÃ­vel.

No exemplo de QA, usa headed browser para acompanhar visualmente o que o agente estÃ¡ fazendo.

---

## 5. O ciclo de testar, detectar erro, corrigir e testar de novo

Durante o teste do formulÃ¡rio, o bot preenche os campos, avanÃ§a pelas pÃ¡ginas e tira screenshots. Ele encontra alguns problemas, como:

* o campo de texto final nÃ£o avanÃ§ava corretamente ao pressionar Enter;
* a pÃ¡gina de revisÃ£o nÃ£o carregava;
* alguns botÃµes eram interceptados por sobreposiÃ§Ãµes antigas da interface.

Depois disso, o Claude Code usa as evidÃªncias do prÃ³prio teste para corrigir o site. Em seguida, ele roda o teste novamente para validar se os bugs foram resolvidos.

Esse Ã© um ponto central do vÃ­deo: a automaÃ§Ã£o nÃ£o apenas executa aÃ§Ãµes, mas tambÃ©m pode criar um ciclo iterativo de melhoria.

---

## 6. Transformar automaÃ§Ãµes em skills

Depois que uma automaÃ§Ã£o funciona bem, o prÃ³ximo passo Ã© transformÃ¡-la em uma skill.

A lÃ³gica seria algo como:

1. quando quiser fazer QA, rode o script de teste;
2. colete os erros e screenshots;
3. analise os problemas;
4. corrija o cÃ³digo;
5. rode o teste novamente;
6. repita atÃ© passar.

Com isso, uma tarefa que antes era manual vira um processo consistente e reutilizÃ¡vel.

---

## 7. Busca automÃ¡tica de dentistas e contatos

O segundo exemplo Ã© uma automaÃ§Ã£o para buscar dentistas na internet e capturar nÃºmeros de telefone.

O plano inicial era:

1. abrir o navegador;
2. pesquisar por dentistas;
3. acessar resultados;
4. visitar sites;
5. procurar informaÃ§Ãµes de contato;
6. coletar telefones.

A primeira

---

**ARCKHÉ** Â· 2026-04-26

https://chatgpt.com/c/69ee9497-4a50-8327-bed6-7453fbc35602
