# Dia 1: Claude Code Construindo do Zero

> TêÂ³pico 386 êÂ· 7 mensagens êÂºteis de 19 totais

---

**ARCKHê** êÂ· 2025-08-25

sugestêÂµes.

23. checklist de têÂ©rmino de fase

* hack: cada fase termina com: build local ok, screenshot salvo, commit, resumo do que mudou em 5 linhas.

hacks de recuperaêÂ§êÂ£o rêÂ¡pida
24\) diffs e bissecêÂ§êÂ£o

* hack: se quebrou ê¢â¬Ådo nadaê¢â¬Â, rode um diff do êÂºltimo bom para agora. Em casos ruins, use bissecêÂ§êÂ£o manual por metades de alteraêÂ§êÂµes.

25. rotina ê¢â¬Åvolta ao estêÂ¡velê¢â¬Â

* hack: mantenha um script npm run rescue que reseta node\_modules, limpa cache e reinstala.
* exemplo package.json:
  "rescue": "rimraf node\_modules .next dist && npm i"

perguntas rêÂ¡pidas com respostas e exemplos

1. e se o Playwright nêÂ£o listar as ferramentas apêÂ³s instalar?
   resposta: reinicie o terminal do Claude Code e rode a chamada mêÂ­nima.
   exemplo: ê¢â¬Åliste ferramentas do MCP X e execute uma busca simples em Refê¢â¬Â.

2. como sabotar menos o plano com detalhes demais?
   resposta: defina requisitos visuais e de UX, nêÂ£o nome de libs.
   exemplo: ê¢â¬Åcards com hover suaveê¢â¬Â em vez de ê¢â¬ÅFramer Motion Xê¢â¬Â.

3. cache insiste em mostrar site antigo.
   resposta: mude porta, feche sessêÂµes, limpe cache do dev server e reabra.
   exemplo: rodar em 3001 e matar processos em 3000.

4. como garantir commits êÂºteis?
   resposta: force mensagens com causa, aêÂ§êÂ£o e impacto.
   exemplo: ê¢â¬Åfix(css): remove .hidden em .section-hero; conteêÂºdo volta a renderizar no mobileê¢â¬Â.

5. deploy falhou no Vercel, e agora?
   resposta: copie logs de erro, peêÂ§a ao Claude ê¢â¬Åpatch mêÂ­nimoê¢â¬Â, commite e redeploy.
   exemplo: ê¢â¬Åcorrigir script build faltando ê¢â¬Ënext buildê¢â¬â¢ e adicionar dependêÂªncia faltanteê¢â¬Â.

6. quando usar dangerously-skip-permissions?
   resposta: em branch de experimento. Na principal, aceite permissêÂµes e registre no .claude/ para evitar bloqueios silenciosos.

7. vale usar agente dedicado para UI?
   resposta: sim, apêÂ³s base estêÂ¡vel. Ele roda screenshots e dêÂ¡ nota, indicando ajustes rêÂ¡pidos.

---

**ARCKHê** êÂ· 2025-08-25

Aqui vai um pacote de hacks prêÂ¡ticos para acelerar e evitar dor de cabeêÂ§a no fluxo com Claude Code, Cursor e MCPs. Curto, direto e acionêÂ¡vel.

hacks de planejamento e setup

1. plano .md enxuto e êÂ  prova de erro

   * hack: descreva o que, nêÂ£o o como. Evite travar libs (ex.: Framer Motion) no inêÂ­cio.
   * exemplo: ê¢â¬Åhero com CTA verde, seêÂ§êÂ£o serviêÂ§os em cards, formulêÂ¡rio de lead; sem animaêÂ§êÂµes por enquantoê¢â¬Â.

2. arquivo de comando da sessêÂ£o

   * hack: crie session-notes.md com decisêÂµes, pendêÂªncias e links de erro. O Claude usa isso como memêÂ³ria leve.

3. modelos e chamadas prontos

   * hack: mantenha models-to-use.md com snippets de chamada de API que vocêÂª realmente usa. Cola o trecho certo sem pesquisar de novo.

hacks de MCPs (Playwright, Exa, Ref)
4\) valide MCPs de verdade

* hack: depois de instalar, liste ferramentas e execute 1 chamada real. Se nêÂ£o retornar algo êÂºtil, reinicie o terminal e revalide.
* exemplo: peêÂ§a ao Ref para buscar um parêÂ¡grafo especêÂ­fico de doc e mostrar a citaêÂ§êÂ£o.

5. chaves e limites

   * hack: salve as keys em .env.local e documente escopo/limite no session-notes.md. Evita ê¢â¬Åfuncionava ontemê¢â¬Â.

6. quando usar Exa vs web search do Claude

   * hack: Exa para docs e ê¢â¬Ådeep dev searchê¢â¬Â; web search para pêÂ¡ginas oficiais recentes. Se falhar, troque imediatamente.

hacks de modos do Claude
7\) ask mode primeiro, agent depois

* hack: peêÂ§a plano e critêÂ©rios de aceite no ask mode; sêÂ³ entêÂ£o mude para agent. Menos alucinaêÂ§êÂ£o, mais previsibilidade.

8. perigos do dangerously-skip-permissions

   * hack: use sêÂ³ em branch descartêÂ¡vel. Em projeto principal, aceite permissêÂµes na primeira rodada e grave no .claude/.

hacks de prompts realmente êÂºteis
9\) prompt de fases com commit automêÂ¡tico

* exemplo:
  ê¢â¬ÅImplemente Fase 1: estrutura + layout base + formulêÂ¡rio mock. Valide com Playwright (screenshot). Commit ê¢â¬ËF1 doneê¢â¬â¢. Pare e reporte.ê¢â¬Â

10. prompt de inspeêÂ§êÂ£o visual

* exemplo:
  ê¢â¬ÅUse Playwright para abrir localhost atual, tirar screenshot e descrever problemas de UI em têÂ³picos com aêÂ§êÂµes correêÂ§êÂ£o.ê¢â¬Â

11. prompt de rollback orientado

* exemplo:
  ê¢â¬ÅSe erro crêÂ­tico for detectado, reverta para êÂºltimo commit estêÂ¡vel e gere diff explicando o que quebrou e por quêÂª.ê¢â¬Â

hacks de debug veloz
12\) portas e cache

* hack: padronize 3001 para o projeto atual e mate o que estiver em 3000 antes de rodar. Limpe cache do dev server ao trocar branch.
* comandos êÂºteis:
  mac/linux: lsof -i :3000; kill -9 PID
  windows: netstat -ano | findstr :3000 ê¢â â taskkill /PID <pid> /F

13. CSS invisêÂ­vel

* hack: procure classes com display\:none/opacity:0/overflow/position absolute fora do viewport. Gere um ê¢â¬Ådebug.cssê¢â¬Â temporêÂ¡rio que destaca blocos com outline.

14. incompatibilidades por plano detalhista

* hack: se quebrou apêÂ³s ê¢â¬Åseguir o planoê¢â¬Â, remova nomes de libs do plano e deixe o Claude escolher o equivalente nativo/simples.

15. screenshots como verdade

* hack: confie no que o Playwright vêÂª, nêÂ£o no que vocêÂª acha. Se screenshot mostra outra app, êÂ© cache/porta errado.

hacks de versionamento e seguranêÂ§a
16\) commits de marco

* hack: 1 commit por fase com mensagem clara. Se possêÂ­vel, 1 branch por fase e PR para a main.

17. mensagens ricas

* hack: force o Claude a escrever mensagens de commit com causa/efeito: ê¢â¬Åfix: remove animaêÂ§êÂ£o X que ocultava .hero em mobileê¢â¬Â.

18. checkpoints manuais

* hack: marque versêÂµes ê¢â¬Åboasê¢â¬Â com tags leves: v0.1-landing-ok, v0.2-form-ok.

hacks de deploy
19\) vercel sem susto

* hack: antes do deploy, rode npm run build local. Se falhar local, vai falhar no Vercel.
* se der erro no Vercel: copie o trecho do log, cole no Claude e peêÂ§a ê¢â¬Åpatch mêÂ­nimoê¢â¬Â com commit.

20. autosync estêÂ¡vel

* hack: sêÂ³ faêÂ§a deploy automêÂ¡tico da main; use branches para features e PRs para manter histêÂ³rico limpo.

hacks de produtividade
21\) output style sob medida

* hack: peêÂ§a ê¢â¬Åexplique como para 12 anos; esconda cêÂ³digo a nêÂ£o ser que eu peêÂ§a; sempre liste prêÂ³ximos 3 passosê¢â¬Â. Reduz ruêÂ­do.

22. agente inspetor de UI

* hack: crie um script que roda Playwright, salva 3 screenshots (desktop/tablet/mobile) e o Claude pontua 0ê¢â¬â10 com

---

**ARCKHê** êÂ· 2025-08-25

Playwright para abrir o localhost e tirar um screenshot ao final. FaêÂ§a commit com a mensagem ê¢â¬ËFase 1 concluêÂ­daê¢â¬â¢.ê¢â¬Â

DiagnêÂ³stico de porta ocupada

* Verifique qual porta estêÂ¡ em uso; se necessêÂ¡rio, suba em 3001 e feche processos antigos.

Commit e push

```git add .
git commit -m "Fase X: descriêÂ§êÂ£o clara do marco"
git push origin main```

Deploy Vercel

* Painel do Vercel: Import ê¢â â selecione o repo ê¢â â Deploy.
* Se erro de dependêÂªncia: leia os logs do build, ajuste package.json ou scripts, commit e redeploy.

# Perguntas rêÂ¡pidas (com respostas)

1. Como evito quebrar tudo com libs de animaêÂ§êÂ£o?
   Resposta: nêÂ£o fixe libs especêÂ­ficas no plano inicial. Construa o layout base; sêÂ³ depois teste animaêÂ§êÂµes.

2. Como sei se a porta estêÂ¡ ocupada?
   Resposta: se o localhost nêÂ£o mostra seu projeto, mude para 3001 ou encerre o processo antigo antes de subir.

3. O Playwright êÂ© obrigatêÂ³rio?
   Resposta: nêÂ£o, mas acelera o feedback visual (screenshots) e ajuda a detectar problemas cedo.

4. Quando usar dangerously-skip-permissions?
   Resposta: apenas quando estiver seguro do que o agente farêÂ¡; ele pularêÂ¡ confirmaêÂ§êÂµes e pode alterar/deletar arquivos.

5. Por que commits frequentes?
   Resposta: para reverter facilmente se algo quebrar; trate cada fase como um marco versionado.

6. O que fazer se o deploy no Vercel falhar?
   Resposta: abra os logs, corrija dependêÂªncias/configs, commit e redeploy. Normalmente êÂ© ajuste de build.

7. Preciso do GitHub desde o comeêÂ§o?
   Resposta: ajuda muito. O histêÂ³rico de commits vira seu ê¢â¬Åcheckpointê¢â¬Â para desfazer erros.

8. Cache confundindo versêÂµes?
   Resposta: feche instêÂ¢ncias antigas, limpe cache, reinicie o server correto, e valide a porta ativa.

9. Posso usar outro IDE?
   Resposta: sim. O passo a passo continua vêÂ¡lido (VS Code/Windsurf funcionam).

10. Quando ativar agentes extras (validador de UI etc.)?
    Resposta: apêÂ³s a base estêÂ¡vel; cada agente adiciona complexidade e custo de contexto.

---

**ARCKHê** êÂ· 2025-08-25

Aqui vai um checklist passo a passo, prêÂ¡tico e direto, para repetir o que o  fez (com dicas para evitar as mesmas dores).

# Passo a passo ê¢â¬â do zero ao deploy

1. Preparar o ambiente

* Tenha: Node.js, npm, Git, conta no GitHub e no Vercel, um IDE (Cursor recomendado).
* Instale/abra o Claude Code no IDE.
* Verifique versêÂµes:

```node -v
npm -v
git --version```

2. Criar o projeto e o planejamento

* Crie uma pasta vazia para o projeto.
* No IDE, crie website-plan.md com: objetivo do site, pêÂ¡ginas, paleta de cores, componentes, formulêÂ¡rio de lead (nome, sobrenome, empresa, o que faz, e-mail, telefone, botêÂ£o AUDIT MY BUSINESS).
* Mantenha o plano em alto nêÂ­vel. Evite forêÂ§ar bibliotecas especêÂ­ficas (ex.: Framer Motion) nesta fase.

3. Inicializar o Claude Code com o plano

* No terminal do Claude Code:

/```init
```
* Ele lerêÂ¡ o website-plan.md e criarêÂ¡ um arquivo de orientaêÂ§êÂ£o do projeto (ex.: claude.md).

4. Conectar o repositêÂ³rio GitHub e versionar

* No terminal do Claude Code:

/g```it

```* Autentique o GitHub, crie um repositêÂ³rio para o projeto e faêÂ§a o primeiro commit.
* Garanta commits a cada marco que o Claude completar.

5. Adicionar MCPs e validar

* Adicione MCP Playwright (testes e screenshots), Exa (busca), RefTools (docs).
* Pegue as chaves de API (Exa e Ref.tools) e configure-as.
* Valide se os MCPs estêÂ£o visêÂ­veis/ativos e listam ferramentas.
* Se precisar, feche/reabra o terminal do Claude Code apêÂ³s instalar.

6. Definir modo de trabalho do Claude

* Use Ask mode para planejar e revisar; Agent mode para executar.
* SêÂ³ use dangerously-skip-permissions quando souber o que estêÂ¡ fazendo (pula confirmaêÂ§êÂµes e pode apagar/alterar arquivos sem perguntar).

7. Construir a base do site

* PeêÂ§a ao Claude (Agent mode) para:

  1. Criar estrutura do projeto,
  2. Implementar layout inicial e estilos,
  3. Implementar o formulêÂ¡rio de lead (mock, sem funcionalidade),
  4. Configurar Playwright para abrir o localhost e tirar screenshots a cada marco,
  5. Fazer commits ao final de cada fase.

8. Rodar localmente e checar

* O servidor subirêÂ¡ em localhost (3000, 3001, etc.).
* Se a porta estiver ocupada, mude para outra ou encerre processos antigos.
* Use o Playwright para validar visualmente e detectar erros de CSS/DOM.

9. Depurar problemas comuns

* PêÂ¡gina ê¢â¬Åquebradaê¢â¬Â ou feia: verifique classes CSS que escondem conteêÂºdo.
* Cache teimoso: feche sessêÂµes antigas, limpe cache, reinicie o servidor do projeto certo (ex.: 3001).
* Conflitos de libs: se algo que vocêÂª especificou no plano quebrar (ex.: animaêÂ§êÂµes), remova e volte ao alto nêÂ­vel.

10. Preparar para deploy

* Confirme que build e start funcionam:

npm``` run build
npm start

*``` FaêÂ§a push para a branch main com histêÂ³rico limpo de commits.

11. Deploy no Vercel

* No Vercel: New Project ê¢â â importe o repositêÂ³rio.
* Deploy. Se falhar, abra os logs, ajuste dependêÂªncias/configs, faêÂ§a novo commit e redeploy.
* Ao finalizar, vocêÂª terêÂ¡ uma URL pêÂºblica e pushs futuros na main redeployam automaticamente.

12. PêÂ³s-deploy e prêÂ³ximos passos

* Abra a URL pêÂºblica e valide.
* Se quiser, adicione domêÂ­nio customizado.
* Opcional: crie um models-to-use.md com snippets de chamada de modelos, e considere agentes auxiliares (validador de UI, auditor de CSS, etc.) para iteraêÂ§êÂµes futuras.

# Exemplos êÂºteis por etapa

Planejamento (.md)

* Estrutura mêÂ­nima:

Obje```tivo: Site de consultoria em IA com captura de leads.
PêÂ¡ginas: Home, ServiêÂ§os, Sobre, Contato/Lead.
FormulêÂ¡rio: nome, sobrenome, empresa, o que faz, e-mail, telefone, botêÂ£o "AUDIT MY BUSINESS".
Paleta: fundo claro, destaque verde no CTA, tipografia moderna.
Requisitos: design limpo, responsivo, sem libs de animaêÂ§êÂ£o obrigatêÂ³rias.

Pr```ompt (Ask mode) para gerar o plano detalhado

* Exemplo:
  ê¢â¬ÅRevise website-plan.md e gere um plano de execuêÂ§êÂ£o em fases. NêÂ£o escreva cêÂ³digo ainda. Liste marcos, critêÂ©rios de aceite, checkpoints do Playwright e commits esperados.ê¢â¬Â

Prompt (Agent mode) para construir

* Exemplo:
  ê¢â¬ÅImplemente a Fase 1: estrutura do projeto, layout base e pêÂ¡gina Home com o formulêÂ¡rio mock. Configure

---

**ARCKHê** êÂ· 2025-08-25

## Resumo ê¢â¬â Claude Code: Construindo um site do zero

### Objetivo da aula

* Mostrar que qualquer pessoa, mesmo sem background têÂ©cnico, pode sair do zero e construir algo com Claude Code.
* Construir em pêÂºblico, sem cortes, incluindo erros e dificuldades, para quebrar a ideia de que tudo sai perfeito logo na primeira vez.
* O projeto escolhido: **site de consultoria em IA** com formulêÂ¡rio de captura de leads e possibilidade de rodar um mini ê¢â¬ÅAI auditê¢â¬Â.

---

### Etapas principais

1. **PreparaêÂ§êÂ£o inicial**

   * Uso do **Cursor** como IDE (mas pode ser outro).
   * ConfiguraêÂ§êÂ£o dos servidores MCP (Playwright, Exa, RefTools).
   * CriaêÂ§êÂ£o de um arquivo de planejamento em **.md** para estruturar o projeto (pêÂ¡ginas, cores, elementos, etc.).
   * Uso dos modos do Claude:

     * *Ask mode*: sêÂ³ planeja e gera conteêÂºdo.
     * *Agent mode*: executa aêÂ§êÂµes (cria, edita, roda cêÂ³digo).
     * *YOLO / dangerously skip permissions*: ignora permissêÂµes e roda direto (arriscado).

2. **ConstruêÂ§êÂ£o do site**

   * InêÂ­cio com **estrutura bêÂ¡sica em HTML/CSS**.
   * Uso do **Playwright** para rodar localmente e tirar screenshots.
   * IdentificaêÂ§êÂ£o de problemas como:

     * Conflito de portas (3000 vs 3001).
     * Cache mostrando versêÂ£o antiga do projeto.
     * Incompatibilidade com **Framer Motion + CSS**, causando erros crêÂ­ticos.
     * CSS ocultando elementos ao invêÂ©s de exibi-los.

3. **DepuraêÂ§êÂ£o**

   * SessêÂ£o de debug de quase 40 minutos para identificar incompatibilidades.
   * Descoberta de que o problema nêÂ£o estava na execuêÂ§êÂ£o, mas no **plano inicial errado** (componentes incompatêÂ­veis).
   * Ajustes feitos removendo instruêÂ§êÂµes têÂ©cnicas especêÂ­ficas do plano.

4. **GitHub e versionamento**

   * ConexêÂ£o com repositêÂ³rio GitHub.
   * Uso de **commits a cada fase** para manter histêÂ³rico.
   * RevisêÂ£o das alteraêÂ§êÂµes feitas pelo Claude automaticamente.

5. **Deploy**

   * Escolha do **Vercel** (mas tambêÂ©m comparado com Netlify, Render, DigitalOcean).
   * Primeira tentativa falhou por falta de dependêÂªncias.
   * Ajuste feito a partir dos logs ê¢â â sucesso no segundo deploy.
   * Site no ar, agora totalmente personalizêÂ¡vel e sem dependêÂªncia de plataformas externas.

---

### LiêÂ§êÂµes principais

* **Planejamento em .md** êÂ© fundamental: clareza evita erros e retrabalho.
* **ValidaêÂ§êÂ£o contêÂ­nua** com Playwright e commits no GitHub garante controle.
* **Evitar planos têÂ©cnicos muito detalhados** no inêÂ­cio, pois pode gerar incompatibilidades.
* **Erros fazem parte do processo**: depuraêÂ§êÂ£o real êÂ© diferente do que tutoriais polidos mostram.
* **BenefêÂ­cio final**: possuir o prêÂ³prio cêÂ³digo, com controle total e aprendizado sobre o que quebra e por quêÂª.

---

---

**ARCKHê** êÂ· 2025-08-25

Dia 1: Claude Code Construindo do Zero

---

**ARCKHê** êÂ· 2025-08-25

https://chatgpt.com/c/68abe3ba-5e7c-8331-8f81-038616acf9df
