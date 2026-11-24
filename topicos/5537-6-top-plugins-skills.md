# 6 Top Plugins Skills

> TÃ³pico 5537 Â· 20 mensagens Ãºteis de 53 totais

---

**ARCKHÉ** Â· 2026-05-06

## 2. Claude Mem

Comandos:

```/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem```

O **Claude Mem** trabalha entre **sessÃµes diferentes**.

Enquanto o Context Mode cuida da sessÃ£o atual, o Claude Mem tenta fazer Claude lembrar do projeto no futuro. Ele captura automaticamente coisas como ediÃ§Ãµes de arquivos, decisÃµes, correÃ§Ãµes de bugs e comandos executados. Depois comprime isso em resumos semÃ¢nticos e salva em um banco SQLite local com busca vetorial. 

Na prÃ³xima sessÃ£o, ele injeta automaticamente os pedaÃ§os relevantes de memÃ³ria, em vez de vocÃª ter que explicar tudo de novo. O material tambÃ©m diz que ele pode gerar e atualizar arquivos `CLAUDE.md` por pasta conforme vocÃª trabalha. 

Ele usa uma busca em trÃªs camadas: primeiro retorna um Ã­ndice compacto de observaÃ§Ãµes, depois busca uma linha do tempo ao redor do que importa, e sÃ³ entÃ£o puxa detalhes completos quando necessÃ¡rio. 

AtenÃ§Ã£o: o material avisa para **nÃ£o usar `npm install`** nesse caso, porque isso instalaria sÃ³ a biblioteca SDK e os hooks nÃ£o seriam registrados. Use exatamente os dois comandos de plugin. 

Em resumo: **Claude Mem cria memÃ³ria persistente entre sessÃµes.**

---

A diferenÃ§a simples:

```Context Mode = memÃ³ria/limpeza da sessÃ£o atual
Claude Mem   = memÃ³ria entre sessÃµes futuras```

Eu instalaria os dois se vocÃª usa Claude Code em projetos longos: **Context Mode evita a sessÃ£o degradar hoje; Claude Mem evita vocÃª reexplicar tudo amanhÃ£.**

---

**ARCKHÉ** Â· 2026-05-06

## 1. Context Mode

Comandos:

```/plugin marketplace add mksglu/context-mode
/plugin install context-mode@context-mode```

O **Context Mode** trabalha dentro da **sessÃ£o atual** do Claude Code.

A funÃ§Ã£o dele Ã© impedir que a conversa fique cheia de â€œlixoâ€ tÃ©cnico: logs enormes, snapshots do Playwright, respostas longas de ferramentas, issues, outputs crus etc. O material diz que, depois de certo tempo, uma parte grande da janela de contexto pode virar esse tipo de dado inÃºtil, fazendo Claude esquecer arquivos editados, tarefas em andamento e o Ãºltimo pedido. 

Ele resolve isso roteando chamadas de ferramentas e buscas por uma espÃ©cie de sandbox. O cÃ³digo roda isolado, o output bruto Ã© capturado, e sÃ³ o trecho realmente Ãºtil volta para o contexto. TambÃ©m registra eventos importantes em um banco SQL local, como ediÃ§Ãµes de arquivos, tarefas, decisÃµes e erros. Quando a conversa Ã© compactada, ele reconstrÃ³i um snapshot da sessÃ£o para Claude continuar de onde parou. 

Depois de instalar, o material recomenda reiniciar o Claude Code. Ele tambÃ©m cita o comando:

```/context-mode:ctx-stats```

para ver estatÃ­sticas de reduÃ§Ã£o de contexto. 

Em resumo: **Context Mode mantÃ©m a sessÃ£o atual limpa e recuperÃ¡vel.**

---

**ARCKHÉ** Â· 2026-05-06

`get-shit-done-cc` Ã© o **instalador via `npx` do GSD**, um plugin/ferramenta para Claude Code.

No material, **GSD** aparece como uma soluÃ§Ã£o para evitar â€œcontext rotâ€ â€” quando uma sessÃ£o longa comeÃ§a bem, mas depois Claude passa a esquecer requisitos, escrever cÃ³digo pior, pular etapas ou dizer que terminou algo que nÃ£o terminou. O GSD resolve isso criando **subagentes com contexto limpo para cada tarefa**, mantendo a sessÃ£o principal mais organizada. 

O comando:

```npx get-shit-done-cc --claude --global```

significa, em termos simples:

`npx` executa o pacote sem vocÃª instalar manualmente antes.
`get-shit-done-cc` Ã© o pacote/ferramenta do GSD.
`--claude` indica que ele serÃ¡ configurado para Claude Code.
`--global` instala/configura de forma global, para ficar disponÃ­vel em todos os projetos.

Ele nÃ£o Ã© descrito como um plugin para economizar tokens. Na verdade, o documento diz que subagentes podem gastar mais tokens, mas economizam tempo porque reduzem retrabalho causado por Claude esquecer o que foi pedido. 

Depois de instalar, o material recomenda digitar:

```/gsd-help```

dentro do Claude Code para ver os comandos disponÃ­veis.

---

**ARCKHÉ** Â· 2026-05-06

O **Superpowers** Ã© uma skill/plugin que tenta fazer o Claude Code trabalhar com mais disciplina, como um desenvolvedor sÃªnior.

Na prÃ¡tica, ele forÃ§a um fluxo mais cuidadoso:

1. **Planejar antes de codar**
   Em vez de sair escrevendo cÃ³digo imediatamente, Claude primeiro entende o problema e monta um plano.

2. **Trabalhar em ambiente isolado**
   Ajuda a evitar que alteraÃ§Ãµes quebrem direto o projeto principal.

3. **Escrever testes antes ou junto da implementaÃ§Ã£o**
   Isso reduz a chance de entregar algo que â€œparece certoâ€, mas quebra quando roda.

4. **Revisar o prÃ³prio trabalho**
   Ele faz uma revisÃ£o para ver se a soluÃ§Ã£o bate com o pedido e outra para avaliar qualidade do cÃ³digo.

5. **Evitar cÃ³digo apressado**
   O objetivo Ã© reduzir soluÃ§Ãµes incompletas, bugs bobos, edge cases esquecidos e retrabalho.

Em resumo: **o GSD cuida melhor do contexto; o Superpowers cuida melhor do processo de desenvolvimento.**

Comando de instalaÃ§Ã£o:

```/plugin install superpowers@claude-plugins-official```

---

**ARCKHÉ** Â· 2026-05-06

skill-criator ajuda voce criar as Skills melhorando o conteudo e ja gravando na pastas .claude\skills

---

**ARCKHÉ** Â· 2026-05-06

1. **Skill Creator**
   Cria outras skills a partir de instruÃ§Ãµes em linguagem natural.

2. **Superpowers**
   ForÃ§a o Claude Code a trabalhar com planejamento, testes e revisÃ£o, como um desenvolvedor sÃªnior.

3. **GSD â€” Get Shit Done**
   Usa subagentes com contexto limpo para executar tarefas sem degradar a sessÃ£o.

4. **/review**
   RevisÃ£o local rÃ¡pida de cÃ³digo para encontrar bugs, edge cases e problemas de design.

5. **/ultra****-review**
   RevisÃ£o avanÃ§ada em sandbox na nuvem com vÃ¡rios agentes revisores.

6. **Context Mode**
   MantÃ©m a sessÃ£o limpa, reduz lixo no contexto e reconstrÃ³i o estado da sessÃ£o.

7. **Claude Mem**
   Cria memÃ³ria entre sessÃµes, salvando decisÃµes, ediÃ§Ãµes, bugs corrigidos e comandos.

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

**ARCKHÉ** Â· 2026-05-06

**6 habilidades/plugins principais para Claude Code** â€” focadas em resolver problemas reais de negÃ³cios: economizar tempo, reduzir custos e evitar erros humanos.

### Ideia central

A tese principal Ã© que empresas nÃ£o pagam por automaÃ§Ãµes â€œbonitasâ€ ou complexas. Elas pagam por soluÃ§Ãµes simples que geram resultado direto: menos trabalho manual, menos erro e mais eficiÃªncia.

### As principais ferramentas

**1. Skill Creator**
Serve para criar outras skills a partir de instruÃ§Ãµes em linguagem natural. Em vez de escrever arquivos tÃ©cnicos manualmente, vocÃª descreve o que quer e Claude ajuda a montar, testar e empacotar a skill.

**2. Superpowers**
Faz Claude trabalhar como um desenvolvedor sÃªnior: primeiro planeja, depois testa, revisa e sÃ³ entÃ£o implementa. Ajuda a evitar cÃ³digo apressado e mal estruturado.

**3. GSD**
Resolve o problema de â€œcontext rotâ€, quando Claude comeÃ§a a esquecer requisitos ou piorar a qualidade depois de muito tempo na mesma sessÃ£o. Ele cria subagentes com contexto limpo para cada tarefa.

**4. ****/review**** e ****/ultra****-review**
SÃ£o comandos de revisÃ£o de cÃ³digo. `/review` faz uma anÃ¡lise local rÃ¡pida. `/ultra-review` envia a branch para um sandbox em nuvem com vÃ¡rios agentes revisores, buscando bugs confirmados antes de merge.

**5. Context Mode**
MantÃ©m a sessÃ£o limpa. Ele evita que logs, snapshots e dados brutos encham a janela de contexto. TambÃ©m registra eventos importantes em um banco SQL local para reconstruir o estado da sessÃ£o depois.

**6. Claude Mem**
Cria memÃ³ria entre sessÃµes. Armazena decisÃµes, ediÃ§Ãµes, bugs corrigidos e comandos em um banco local com busca vetorial, permitindo que Claude continue projetos antigos sem precisar de explicaÃ§Ãµes repetidas.

**BÃ´nus: Frontend Design Skill**
Melhora a aparÃªncia de interfaces, sites, slides e artefatos visuais feitos no Claude Code, evitando aquele visual genÃ©rico de â€œdesign feito por IAâ€.

### Como vender isso

VocÃª nÃ£o deve vender â€œskillsâ€ ou â€œpluginsâ€. Deve vender o resultado:

Economizar horas por semana, reduzir erros administrativos, responder leads mais rÃ¡pido, melhorar processos e liberar o dono do negÃ³cio para focar no que dÃ¡ lucro.

### Caminho recomendado

Comece com uma skill sÃ³, aprenda bem, crie alguns fluxos prÃ¡ticos e demonstre para empresÃ¡rios usando exemplos de valor real. Depois, combine as ferramentas para criar automaÃ§Ãµes melhores, mais rÃ¡pidas e mais baratas.

---

**ARCKHÉ** Â· 2026-05-06

/plugin install frontend-design@claude-plugins-official

---

**ARCKHÉ** Â· 2026-05-06

/plugin install claude-mem

---

**ARCKHÉ** Â· 2026-05-06

/plugin marketplace add thedotmack/claude-mem

---

**ARCKHÉ** Â· 2026-05-06

/plugin marketplace add mksglu/context-mode

/plugin install context-mode@context-mode

---

**ARCKHÉ** Â· 2026-05-06

Podemos ter um plugin q contola as informacoes salvem em um banco e recupera quando precisamos

---

**ARCKHÉ** Â· 2026-05-06

use o  /statusline ou o projeto iccmonit para monitorar

---

**ARCKHÉ** Â· 2026-05-06

use o PLAN no Superpoderes, o GSD na ExecuÃ§Ã£o e o /ultrareview em revisao

---

**ARCKHÉ** Â· 2026-05-06

Entao tem o /review ou o /ultrareview q roda no nuvem

---

**ARCKHÉ** Â· 2026-05-06

npx get-shit-done-cc --claude --global

/GSD-help

---

**ARCKHÉ** Â· 2026-05-06

Com isso Voce tem Ficar Gerenciando isso ou pode usar Skills  para gerenciar pro voce

---

**ARCKHÉ** Â· 2026-05-06

Alternativa Ã© fazer q se rode em subagentes pois nao polui sua janela de Contexto 1

---

**ARCKHÉ** Â· 2026-05-06

O problema de quando a janela de Contexto aumenta mais de 40%

---

**ARCKHÉ** Â· 2026-05-06

/plugin install superpowers@claude-plugins-official
