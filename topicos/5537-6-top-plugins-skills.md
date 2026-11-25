# 6 Top Plugins Skills

> TêÂ³pico 5537 êÂ· 20 mensagens êÂºteis de 53 totais

---

**ARCKHê** êÂ· 2026-05-06

## 2. Claude Mem

Comandos:

```/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem```

O **Claude Mem** trabalha entre **sessêÂµes diferentes**.

Enquanto o Context Mode cuida da sessêÂ£o atual, o Claude Mem tenta fazer Claude lembrar do projeto no futuro. Ele captura automaticamente coisas como ediêÂ§êÂµes de arquivos, decisêÂµes, correêÂ§êÂµes de bugs e comandos executados. Depois comprime isso em resumos semêÂ¢nticos e salva em um banco SQLite local com busca vetorial. 

Na prêÂ³xima sessêÂ£o, ele injeta automaticamente os pedaêÂ§os relevantes de memêÂ³ria, em vez de vocêÂª ter que explicar tudo de novo. O material tambêÂ©m diz que ele pode gerar e atualizar arquivos `CLAUDE.md` por pasta conforme vocêÂª trabalha. 

Ele usa uma busca em trêÂªs camadas: primeiro retorna um êÂ­ndice compacto de observaêÂ§êÂµes, depois busca uma linha do tempo ao redor do que importa, e sêÂ³ entêÂ£o puxa detalhes completos quando necessêÂ¡rio. 

AtenêÂ§êÂ£o: o material avisa para **nêÂ£o usar `npm install`** nesse caso, porque isso instalaria sêÂ³ a biblioteca SDK e os hooks nêÂ£o seriam registrados. Use exatamente os dois comandos de plugin. 

Em resumo: **Claude Mem cria memêÂ³ria persistente entre sessêÂµes.**

---

A diferenêÂ§a simples:

```Context Mode = memêÂ³ria/limpeza da sessêÂ£o atual
Claude Mem   = memêÂ³ria entre sessêÂµes futuras```

Eu instalaria os dois se vocêÂª usa Claude Code em projetos longos: **Context Mode evita a sessêÂ£o degradar hoje; Claude Mem evita vocêÂª reexplicar tudo amanhêÂ£.**

---

**ARCKHê** êÂ· 2026-05-06

## 1. Context Mode

Comandos:

```/plugin marketplace add mksglu/context-mode
/plugin install context-mode@context-mode```

O **Context Mode** trabalha dentro da **sessêÂ£o atual** do Claude Code.

A funêÂ§êÂ£o dele êÂ© impedir que a conversa fique cheia de ê¢â¬Ålixoê¢â¬Â têÂ©cnico: logs enormes, snapshots do Playwright, respostas longas de ferramentas, issues, outputs crus etc. O material diz que, depois de certo tempo, uma parte grande da janela de contexto pode virar esse tipo de dado inêÂºtil, fazendo Claude esquecer arquivos editados, tarefas em andamento e o êÂºltimo pedido. 

Ele resolve isso roteando chamadas de ferramentas e buscas por uma espêÂ©cie de sandbox. O cêÂ³digo roda isolado, o output bruto êÂ© capturado, e sêÂ³ o trecho realmente êÂºtil volta para o contexto. TambêÂ©m registra eventos importantes em um banco SQL local, como ediêÂ§êÂµes de arquivos, tarefas, decisêÂµes e erros. Quando a conversa êÂ© compactada, ele reconstrêÂ³i um snapshot da sessêÂ£o para Claude continuar de onde parou. 

Depois de instalar, o material recomenda reiniciar o Claude Code. Ele tambêÂ©m cita o comando:

```/context-mode:ctx-stats```

para ver estatêÂ­sticas de reduêÂ§êÂ£o de contexto. 

Em resumo: **Context Mode mantêÂ©m a sessêÂ£o atual limpa e recuperêÂ¡vel.**

---

**ARCKHê** êÂ· 2026-05-06

`get-shit-done-cc` êÂ© o **instalador via `npx` do GSD**, um plugin/ferramenta para Claude Code.

No material, **GSD** aparece como uma soluêÂ§êÂ£o para evitar ê¢â¬Åcontext rotê¢â¬Â ê¢â¬â quando uma sessêÂ£o longa comeêÂ§a bem, mas depois Claude passa a esquecer requisitos, escrever cêÂ³digo pior, pular etapas ou dizer que terminou algo que nêÂ£o terminou. O GSD resolve isso criando **subagentes com contexto limpo para cada tarefa**, mantendo a sessêÂ£o principal mais organizada. 

O comando:

```npx get-shit-done-cc --claude --global```

significa, em termos simples:

`npx` executa o pacote sem vocêÂª instalar manualmente antes.
`get-shit-done-cc` êÂ© o pacote/ferramenta do GSD.
`--claude` indica que ele serêÂ¡ configurado para Claude Code.
`--global` instala/configura de forma global, para ficar disponêÂ­vel em todos os projetos.

Ele nêÂ£o êÂ© descrito como um plugin para economizar tokens. Na verdade, o documento diz que subagentes podem gastar mais tokens, mas economizam tempo porque reduzem retrabalho causado por Claude esquecer o que foi pedido. 

Depois de instalar, o material recomenda digitar:

```/gsd-help```

dentro do Claude Code para ver os comandos disponêÂ­veis.

---

**ARCKHê** êÂ· 2026-05-06

O **Superpowers** êÂ© uma skill/plugin que tenta fazer o Claude Code trabalhar com mais disciplina, como um desenvolvedor sêÂªnior.

Na prêÂ¡tica, ele forêÂ§a um fluxo mais cuidadoso:

1. **Planejar antes de codar**
   Em vez de sair escrevendo cêÂ³digo imediatamente, Claude primeiro entende o problema e monta um plano.

2. **Trabalhar em ambiente isolado**
   Ajuda a evitar que alteraêÂ§êÂµes quebrem direto o projeto principal.

3. **Escrever testes antes ou junto da implementaêÂ§êÂ£o**
   Isso reduz a chance de entregar algo que ê¢â¬Åparece certoê¢â¬Â, mas quebra quando roda.

4. **Revisar o prêÂ³prio trabalho**
   Ele faz uma revisêÂ£o para ver se a soluêÂ§êÂ£o bate com o pedido e outra para avaliar qualidade do cêÂ³digo.

5. **Evitar cêÂ³digo apressado**
   O objetivo êÂ© reduzir soluêÂ§êÂµes incompletas, bugs bobos, edge cases esquecidos e retrabalho.

Em resumo: **o GSD cuida melhor do contexto; o Superpowers cuida melhor do processo de desenvolvimento.**

Comando de instalaêÂ§êÂ£o:

```/plugin install superpowers@claude-plugins-official```

---

**ARCKHê** êÂ· 2026-05-06

skill-criator ajuda voce criar as Skills melhorando o conteudo e ja gravando na pastas .claude\skills

---

**ARCKHê** êÂ· 2026-05-06

1. **Skill Creator**
   Cria outras skills a partir de instruêÂ§êÂµes em linguagem natural.

2. **Superpowers**
   ForêÂ§a o Claude Code a trabalhar com planejamento, testes e revisêÂ£o, como um desenvolvedor sêÂªnior.

3. **GSD ê¢â¬â Get Shit Done**
   Usa subagentes com contexto limpo para executar tarefas sem degradar a sessêÂ£o.

4. **/review**
   RevisêÂ£o local rêÂ¡pida de cêÂ³digo para encontrar bugs, edge cases e problemas de design.

5. **/ultra****-review**
   RevisêÂ£o avanêÂ§ada em sandbox na nuvem com vêÂ¡rios agentes revisores.

6. **Context Mode**
   MantêÂ©m a sessêÂ£o limpa, reduz lixo no contexto e reconstrêÂ³i o estado da sessêÂ£o.

7. **Claude Mem**
   Cria memêÂ³ria entre sessêÂµes, salvando decisêÂµes, ediêÂ§êÂµes, bugs corrigidos e comandos.

8. **Frontend Design**
   Melhora o visual de sites, interfaces, slides e artefatos criados no Claude Code.

Comandos principais:

```/plugin install skill-creator@claude-plugins-official

/plugin install superpowers@claude-plugins-official

npx get-shit-done-cc --claude --global

/review

/ultra-review

/plugin marketplace add mksglu/context-mode
/plugin install context-mode@context-mode

/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem

/plugin install frontend-design@claude-plugins-official```

---

**ARCKHê** êÂ· 2026-05-06

**6 habilidades/plugins principais para Claude Code** ê¢â¬â focadas em resolver problemas reais de negêÂ³cios: economizar tempo, reduzir custos e evitar erros humanos.

### Ideia central

A tese principal êÂ© que empresas nêÂ£o pagam por automaêÂ§êÂµes ê¢â¬Åbonitasê¢â¬Â ou complexas. Elas pagam por soluêÂ§êÂµes simples que geram resultado direto: menos trabalho manual, menos erro e mais eficiêÂªncia.

### As principais ferramentas

**1. Skill Creator**
Serve para criar outras skills a partir de instruêÂ§êÂµes em linguagem natural. Em vez de escrever arquivos têÂ©cnicos manualmente, vocêÂª descreve o que quer e Claude ajuda a montar, testar e empacotar a skill.

**2. Superpowers**
Faz Claude trabalhar como um desenvolvedor sêÂªnior: primeiro planeja, depois testa, revisa e sêÂ³ entêÂ£o implementa. Ajuda a evitar cêÂ³digo apressado e mal estruturado.

**3. GSD**
Resolve o problema de ê¢â¬Åcontext rotê¢â¬Â, quando Claude comeêÂ§a a esquecer requisitos ou piorar a qualidade depois de muito tempo na mesma sessêÂ£o. Ele cria subagentes com contexto limpo para cada tarefa.

**4. ****/review**** e ****/ultra****-review**
SêÂ£o comandos de revisêÂ£o de cêÂ³digo. `/review` faz uma anêÂ¡lise local rêÂ¡pida. `/ultra-review` envia a branch para um sandbox em nuvem com vêÂ¡rios agentes revisores, buscando bugs confirmados antes de merge.

**5. Context Mode**
MantêÂ©m a sessêÂ£o limpa. Ele evita que logs, snapshots e dados brutos encham a janela de contexto. TambêÂ©m registra eventos importantes em um banco SQL local para reconstruir o estado da sessêÂ£o depois.

**6. Claude Mem**
Cria memêÂ³ria entre sessêÂµes. Armazena decisêÂµes, ediêÂ§êÂµes, bugs corrigidos e comandos em um banco local com busca vetorial, permitindo que Claude continue projetos antigos sem precisar de explicaêÂ§êÂµes repetidas.

**BêÂ´nus: Frontend Design Skill**
Melhora a aparêÂªncia de interfaces, sites, slides e artefatos visuais feitos no Claude Code, evitando aquele visual genêÂ©rico de ê¢â¬Ådesign feito por IAê¢â¬Â.

### Como vender isso

VocêÂª nêÂ£o deve vender ê¢â¬Åskillsê¢â¬Â ou ê¢â¬Åpluginsê¢â¬Â. Deve vender o resultado:

Economizar horas por semana, reduzir erros administrativos, responder leads mais rêÂ¡pido, melhorar processos e liberar o dono do negêÂ³cio para focar no que dêÂ¡ lucro.

### Caminho recomendado

Comece com uma skill sêÂ³, aprenda bem, crie alguns fluxos prêÂ¡ticos e demonstre para empresêÂ¡rios usando exemplos de valor real. Depois, combine as ferramentas para criar automaêÂ§êÂµes melhores, mais rêÂ¡pidas e mais baratas.

---

**ARCKHê** êÂ· 2026-05-06

/plugin install frontend-design@claude-plugins-official

---

**ARCKHê** êÂ· 2026-05-06

/plugin install claude-mem

---

**ARCKHê** êÂ· 2026-05-06

/plugin marketplace add thedotmack/claude-mem

---

**ARCKHê** êÂ· 2026-05-06

/plugin marketplace add mksglu/context-mode

/plugin install context-mode@context-mode

---

**ARCKHê** êÂ· 2026-05-06

Podemos ter um plugin q contola as informacoes salvem em um banco e recupera quando precisamos

---

**ARCKHê** êÂ· 2026-05-06

use o  /statusline ou o projeto iccmonit para monitorar

---

**ARCKHê** êÂ· 2026-05-06

use o PLAN no Superpoderes, o GSD na ExecuêÂ§êÂ£o e o /ultrareview em revisao

---

**ARCKHê** êÂ· 2026-05-06

Entao tem o /review ou o /ultrareview q roda no nuvem

---

**ARCKHê** êÂ· 2026-05-06

npx get-shit-done-cc --claude --global

/GSD-help

---

**ARCKHê** êÂ· 2026-05-06

Com isso Voce tem Ficar Gerenciando isso ou pode usar Skills  para gerenciar pro voce

---

**ARCKHê** êÂ· 2026-05-06

Alternativa êÂ© fazer q se rode em subagentes pois nao polui sua janela de Contexto 1

---

**ARCKHê** êÂ· 2026-05-06

O problema de quando a janela de Contexto aumenta mais de 40%

---

**ARCKHê** êÂ· 2026-05-06

/plugin install superpowers@claude-plugins-official
