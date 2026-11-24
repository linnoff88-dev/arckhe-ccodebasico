# Dia 1: Claude Code Construindo do Zero

> TÃ³pico 386 Â· 7 mensagens Ãºteis de 19 totais

---

**ARCKHÉ** Â· 2025-08-25

sugestÃµes.

23. checklist de tÃ©rmino de fase

* hack: cada fase termina com: build local ok, screenshot salvo, commit, resumo do que mudou em 5 linhas.

hacks de recuperaÃ§Ã£o rÃ¡pida
24\) diffs e bissecÃ§Ã£o

* hack: se quebrou â€œdo nadaâ€, rode um diff do Ãºltimo bom para agora. Em casos ruins, use bissecÃ§Ã£o manual por metades de alteraÃ§Ãµes.

25. rotina â€œvolta ao estÃ¡velâ€

* hack: mantenha um script npm run rescue que reseta node\_modules, limpa cache e reinstala.
* exemplo package.json:
  "rescue": "rimraf node\_modules .next dist && npm i"

perguntas rÃ¡pidas com respostas e exemplos

1. e se o Playwright nÃ£o listar as ferramentas apÃ³s instalar?
   resposta: reinicie o terminal do Claude Code e rode a chamada mÃ­nima.
   exemplo: â€œliste ferramentas do MCP X e execute uma busca simples em Refâ€.

2. como sabotar menos o plano com detalhes demais?
   resposta: defina requisitos visuais e de UX, nÃ£o nome de libs.
   exemplo: â€œcards com hover suaveâ€ em vez de â€œFramer Motion Xâ€.

3. cache insiste em mostrar site antigo.
   resposta: mude porta, feche sessÃµes, limpe cache do dev server e reabra.
   exemplo: rodar em 3001 e matar processos em 3000.

4. como garantir commits Ãºteis?
   resposta: force mensagens com causa, aÃ§Ã£o e impacto.
   exemplo: â€œfix(css): remove .hidden em .section-hero; conteÃºdo volta a renderizar no mobileâ€.

5. deploy falhou no Vercel, e agora?
   resposta: copie logs de erro, peÃ§a ao Claude â€œpatch mÃ­nimoâ€, commite e redeploy.
   exemplo: â€œcorrigir script build faltando â€˜next buildâ€™ e adicionar dependÃªncia faltanteâ€.

6. quando usar dangerously-skip-permissions?
   resposta: em branch de experimento. Na principal, aceite permissÃµes e registre no .claude/ para evitar bloqueios silenciosos.

7. vale usar agente dedicado para UI?
   resposta: sim, apÃ³s base estÃ¡vel. Ele roda screenshots e dÃ¡ nota, indicando ajustes rÃ¡pidos.

---

**ARCKHÉ** Â· 2025-08-25

Aqui vai um pacote de hacks prÃ¡ticos para acelerar e evitar dor de cabeÃ§a no fluxo com Claude Code, Cursor e MCPs. Curto, direto e acionÃ¡vel.

hacks de planejamento e setup

1. plano .md enxuto e Ã  prova de erro

   * hack: descreva o que, nÃ£o o como. Evite travar libs (ex.: Framer Motion) no inÃ­cio.
   * exemplo: â€œhero com CTA verde, seÃ§Ã£o serviÃ§os em cards, formulÃ¡rio de lead; sem animaÃ§Ãµes por enquantoâ€.

2. arquivo de comando da sessÃ£o

   * hack: crie session-notes.md com decisÃµes, pendÃªncias e links de erro. O Claude usa isso como memÃ³ria leve.

3. modelos e chamadas prontos

   * hack: mantenha models-to-use.md com snippets de chamada de API que vocÃª realmente usa. Cola o trecho certo sem pesquisar de novo.

hacks de MCPs (Playwright, Exa, Ref)
4\) valide MCPs de verdade

* hack: depois de instalar, liste ferramentas e execute 1 chamada real. Se nÃ£o retornar algo Ãºtil, reinicie o terminal e revalide.
* exemplo: peÃ§a ao Ref para buscar um parÃ¡grafo especÃ­fico de doc e mostrar a citaÃ§Ã£o.

5. chaves e limites

   * hack: salve as keys em .env.local e documente escopo/limite no session-notes.md. Evita â€œfuncionava ontemâ€.

6. quando usar Exa vs web search do Claude

   * hack: Exa para docs e â€œdeep dev searchâ€; web search para pÃ¡ginas oficiais recentes. Se falhar, troque imediatamente.

hacks de modos do Claude
7\) ask mode primeiro, agent depois

* hack: peÃ§a plano e critÃ©rios de aceite no ask mode; sÃ³ entÃ£o mude para agent. Menos alucinaÃ§Ã£o, mais previsibilidade.

8. perigos do dangerously-skip-permissions

   * hack: use sÃ³ em branch descartÃ¡vel. Em projeto principal, aceite permissÃµes na primeira rodada e grave no .claude/.

hacks de prompts realmente Ãºteis
9\) prompt de fases com commit automÃ¡tico

* exemplo:
  â€œImplemente Fase 1: estrutura + layout base + formulÃ¡rio mock. Valide com Playwright (screenshot). Commit â€˜F1 doneâ€™. Pare e reporte.â€

10. prompt de inspeÃ§Ã£o visual

* exemplo:
  â€œUse Playwright para abrir localhost atual, tirar screenshot e descrever problemas de UI em tÃ³picos com aÃ§Ãµes correÃ§Ã£o.â€

11. prompt de rollback orientado

* exemplo:
  â€œSe erro crÃ­tico for detectado, reverta para Ãºltimo commit estÃ¡vel e gere diff explicando o que quebrou e por quÃª.â€

hacks de debug veloz
12\) portas e cache

* hack: padronize 3001 para o projeto atual e mate o que estiver em 3000 antes de rodar. Limpe cache do dev server ao trocar branch.
* comandos Ãºteis:
  mac/linux: lsof -i :3000; kill -9 PID
  windows: netstat -ano | findstr :3000 â†’ taskkill /PID <pid> /F

13. CSS invisÃ­vel

* hack: procure classes com display\:none/opacity:0/overflow/position absolute fora do viewport. Gere um â€œdebug.cssâ€ temporÃ¡rio que destaca blocos com outline.

14. incompatibilidades por plano detalhista

* hack: se quebrou apÃ³s â€œseguir o planoâ€, remova nomes de libs do plano e deixe o Claude escolher o equivalente nativo/simples.

15. screenshots como verdade

* hack: confie no que o Playwright vÃª, nÃ£o no que vocÃª acha. Se screenshot mostra outra app, Ã© cache/porta errado.

hacks de versionamento e seguranÃ§a
16\) commits de marco

* hack: 1 commit por fase com mensagem clara. Se possÃ­vel, 1 branch por fase e PR para a main.

17. mensagens ricas

* hack: force o Claude a escrever mensagens de commit com causa/efeito: â€œfix: remove animaÃ§Ã£o X que ocultava .hero em mobileâ€.

18. checkpoints manuais

* hack: marque versÃµes â€œboasâ€ com tags leves: v0.1-landing-ok, v0.2-form-ok.

hacks de deploy
19\) vercel sem susto

* hack: antes do deploy, rode npm run build local. Se falhar local, vai falhar no Vercel.
* se der erro no Vercel: copie o trecho do log, cole no Claude e peÃ§a â€œpatch mÃ­nimoâ€ com commit.

20. autosync estÃ¡vel

* hack: sÃ³ faÃ§a deploy automÃ¡tico da main; use branches para features e PRs para manter histÃ³rico limpo.

hacks de produtividade
21\) output style sob medida

* hack: peÃ§a â€œexplique como para 12 anos; esconda cÃ³digo a nÃ£o ser que eu peÃ§a; sempre liste prÃ³ximos 3 passosâ€. Reduz ruÃ­do.

22. agente inspetor de UI

* hack: crie um script que roda Playwright, salva 3 screenshots (desktop/tablet/mobile) e o Claude pontua 0â€“10 com

---

**ARCKHÉ** Â· 2025-08-25

Playwright para abrir o localhost e tirar um screenshot ao final. FaÃ§a commit com a mensagem â€˜Fase 1 concluÃ­daâ€™.â€

DiagnÃ³stico de porta ocupada

* Verifique qual porta estÃ¡ em uso; se necessÃ¡rio, suba em 3001 e feche processos antigos.

Commit e push

```git add .
git commit -m "Fase X: descriÃ§Ã£o clara do marco"
git push origin main```

Deploy Vercel

* Painel do Vercel: Import â†’ selecione o repo â†’ Deploy.
* Se erro de dependÃªncia: leia os logs do build, ajuste package.json ou scripts, commit e redeploy.

# Perguntas rÃ¡pidas (com respostas)

1. Como evito quebrar tudo com libs de animaÃ§Ã£o?
   Resposta: nÃ£o fixe libs especÃ­ficas no plano inicial. Construa o layout base; sÃ³ depois teste animaÃ§Ãµes.

2. Como sei se a porta estÃ¡ ocupada?
   Resposta: se o localhost nÃ£o mostra seu projeto, mude para 3001 ou encerre o processo antigo antes de subir.

3. O Playwright Ã© obrigatÃ³rio?
   Resposta: nÃ£o, mas acelera o feedback visual (screenshots) e ajuda a detectar problemas cedo.

4. Quando usar dangerously-skip-permissions?
   Resposta: apenas quando estiver seguro do que o agente farÃ¡; ele pularÃ¡ confirmaÃ§Ãµes e pode alterar/deletar arquivos.

5. Por que commits frequentes?
   Resposta: para reverter facilmente se algo quebrar; trate cada fase como um marco versionado.

6. O que fazer se o deploy no Vercel falhar?
   Resposta: abra os logs, corrija dependÃªncias/configs, commit e redeploy. Normalmente Ã© ajuste de build.

7. Preciso do GitHub desde o comeÃ§o?
   Resposta: ajuda muito. O histÃ³rico de commits vira seu â€œcheckpointâ€ para desfazer erros.

8. Cache confundindo versÃµes?
   Resposta: feche instÃ¢ncias antigas, limpe cache, reinicie o server correto, e valide a porta ativa.

9. Posso usar outro IDE?
   Resposta: sim. O passo a passo continua vÃ¡lido (VS Code/Windsurf funcionam).

10. Quando ativar agentes extras (validador de UI etc.)?
    Resposta: apÃ³s a base estÃ¡vel; cada agente adiciona complexidade e custo de contexto.

---

**ARCKHÉ** Â· 2025-08-25

Aqui vai um checklist passo a passo, prÃ¡tico e direto, para repetir o que o  fez (com dicas para evitar as mesmas dores).

# Passo a passo â€“ do zero ao deploy

1. Preparar o ambiente

* Tenha: Node.js, npm, Git, conta no GitHub e no Vercel, um IDE (Cursor recomendado).
* Instale/abra o Claude Code no IDE.
* Verifique versÃµes:

```node -v
npm -v
git --version```

2. Criar o projeto e o planejamento

* Crie uma pasta vazia para o projeto.
* No IDE, crie website-plan.md com: objetivo do site, pÃ¡ginas, paleta de cores, componentes, formulÃ¡rio de lead (nome, sobrenome, empresa, o que faz, e-mail, telefone, botÃ£o AUDIT MY BUSINESS).
* Mantenha o plano em alto nÃ­vel. Evite forÃ§ar bibliotecas especÃ­ficas (ex.: Framer Motion) nesta fase.

3. Inicializar o Claude Code com o plano

* No terminal do Claude Code:

/```init
```
* Ele lerÃ¡ o website-plan.md e criarÃ¡ um arquivo de orientaÃ§Ã£o do projeto (ex.: claude.md).

4. Conectar o repositÃ³rio GitHub e versionar

* No terminal do Claude Code:

/g```it

```* Autentique o GitHub, crie um repositÃ³rio para o projeto e faÃ§a o primeiro commit.
* Garanta commits a cada marco que o Claude completar.

5. Adicionar MCPs e validar

* Adicione MCP Playwright (testes e screenshots), Exa (busca), RefTools (docs).
* Pegue as chaves de API (Exa e Ref.tools) e configure-as.
* Valide se os MCPs estÃ£o visÃ­veis/ativos e listam ferramentas.
* Se precisar, feche/reabra o terminal do Claude Code apÃ³s instalar.

6. Definir modo de trabalho do Claude

* Use Ask mode para planejar e revisar; Agent mode para executar.
* SÃ³ use dangerously-skip-permissions quando souber o que estÃ¡ fazendo (pula confirmaÃ§Ãµes e pode apagar/alterar arquivos sem perguntar).

7. Construir a base do site

* PeÃ§a ao Claude (Agent mode) para:

  1. Criar estrutura do projeto,
  2. Implementar layout inicial e estilos,
  3. Implementar o formulÃ¡rio de lead (mock, sem funcionalidade),
  4. Configurar Playwright para abrir o localhost e tirar screenshots a cada marco,
  5. Fazer commits ao final de cada fase.

8. Rodar localmente e checar

* O servidor subirÃ¡ em localhost (3000, 3001, etc.).
* Se a porta estiver ocupada, mude para outra ou encerre processos antigos.
* Use o Playwright para validar visualmente e detectar erros de CSS/DOM.

9. Depurar problemas comuns

* PÃ¡gina â€œquebradaâ€ ou feia: verifique classes CSS que escondem conteÃºdo.
* Cache teimoso: feche sessÃµes antigas, limpe cache, reinicie o servidor do projeto certo (ex.: 3001).
* Conflitos de libs: se algo que vocÃª especificou no plano quebrar (ex.: animaÃ§Ãµes), remova e volte ao alto nÃ­vel.

10. Preparar para deploy

* Confirme que build e start funcionam:

npm``` run build
npm start

*``` FaÃ§a push para a branch main com histÃ³rico limpo de commits.

11. Deploy no Vercel

* No Vercel: New Project â†’ importe o repositÃ³rio.
* Deploy. Se falhar, abra os logs, ajuste dependÃªncias/configs, faÃ§a novo commit e redeploy.
* Ao finalizar, vocÃª terÃ¡ uma URL pÃºblica e pushs futuros na main redeployam automaticamente.

12. PÃ³s-deploy e prÃ³ximos passos

* Abra a URL pÃºblica e valide.
* Se quiser, adicione domÃ­nio customizado.
* Opcional: crie um models-to-use.md com snippets de chamada de modelos, e considere agentes auxiliares (validador de UI, auditor de CSS, etc.) para iteraÃ§Ãµes futuras.

# Exemplos Ãºteis por etapa

Planejamento (.md)

* Estrutura mÃ­nima:

Obje```tivo: Site de consultoria em IA com captura de leads.
PÃ¡ginas: Home, ServiÃ§os, Sobre, Contato/Lead.
FormulÃ¡rio: nome, sobrenome, empresa, o que faz, e-mail, telefone, botÃ£o "AUDIT MY BUSINESS".
Paleta: fundo claro, destaque verde no CTA, tipografia moderna.
Requisitos: design limpo, responsivo, sem libs de animaÃ§Ã£o obrigatÃ³rias.

Pr```ompt (Ask mode) para gerar o plano detalhado

* Exemplo:
  â€œRevise website-plan.md e gere um plano de execuÃ§Ã£o em fases. NÃ£o escreva cÃ³digo ainda. Liste marcos, critÃ©rios de aceite, checkpoints do Playwright e commits esperados.â€

Prompt (Agent mode) para construir

* Exemplo:
  â€œImplemente a Fase 1: estrutura do projeto, layout base e pÃ¡gina Home com o formulÃ¡rio mock. Configure

---

**ARCKHÉ** Â· 2025-08-25

## Resumo â€“ Claude Code: Construindo um site do zero

### Objetivo da aula

* Mostrar que qualquer pessoa, mesmo sem background tÃ©cnico, pode sair do zero e construir algo com Claude Code.
* Construir em pÃºblico, sem cortes, incluindo erros e dificuldades, para quebrar a ideia de que tudo sai perfeito logo na primeira vez.
* O projeto escolhido: **site de consultoria em IA** com formulÃ¡rio de captura de leads e possibilidade de rodar um mini â€œAI auditâ€.

---

### Etapas principais

1. **PreparaÃ§Ã£o inicial**

   * Uso do **Cursor** como IDE (mas pode ser outro).
   * ConfiguraÃ§Ã£o dos servidores MCP (Playwright, Exa, RefTools).
   * CriaÃ§Ã£o de um arquivo de planejamento em **.md** para estruturar o projeto (pÃ¡ginas, cores, elementos, etc.).
   * Uso dos modos do Claude:

     * *Ask mode*: sÃ³ planeja e gera conteÃºdo.
     * *Agent mode*: executa aÃ§Ãµes (cria, edita, roda cÃ³digo).
     * *YOLO / dangerously skip permissions*: ignora permissÃµes e roda direto (arriscado).

2. **ConstruÃ§Ã£o do site**

   * InÃ­cio com **estrutura bÃ¡sica em HTML/CSS**.
   * Uso do **Playwright** para rodar localmente e tirar screenshots.
   * IdentificaÃ§Ã£o de problemas como:

     * Conflito de portas (3000 vs 3001).
     * Cache mostrando versÃ£o antiga do projeto.
     * Incompatibilidade com **Framer Motion + CSS**, causando erros crÃ­ticos.
     * CSS ocultando elementos ao invÃ©s de exibi-los.

3. **DepuraÃ§Ã£o**

   * SessÃ£o de debug de quase 40 minutos para identificar incompatibilidades.
   * Descoberta de que o problema nÃ£o estava na execuÃ§Ã£o, mas no **plano inicial errado** (componentes incompatÃ­veis).
   * Ajustes feitos removendo instruÃ§Ãµes tÃ©cnicas especÃ­ficas do plano.

4. **GitHub e versionamento**

   * ConexÃ£o com repositÃ³rio GitHub.
   * Uso de **commits a cada fase** para manter histÃ³rico.
   * RevisÃ£o das alteraÃ§Ãµes feitas pelo Claude automaticamente.

5. **Deploy**

   * Escolha do **Vercel** (mas tambÃ©m comparado com Netlify, Render, DigitalOcean).
   * Primeira tentativa falhou por falta de dependÃªncias.
   * Ajuste feito a partir dos logs â†’ sucesso no segundo deploy.
   * Site no ar, agora totalmente personalizÃ¡vel e sem dependÃªncia de plataformas externas.

---

### LiÃ§Ãµes principais

* **Planejamento em .md** Ã© fundamental: clareza evita erros e retrabalho.
* **ValidaÃ§Ã£o contÃ­nua** com Playwright e commits no GitHub garante controle.
* **Evitar planos tÃ©cnicos muito detalhados** no inÃ­cio, pois pode gerar incompatibilidades.
* **Erros fazem parte do processo**: depuraÃ§Ã£o real Ã© diferente do que tutoriais polidos mostram.
* **BenefÃ­cio final**: possuir o prÃ³prio cÃ³digo, com controle total e aprendizado sobre o que quebra e por quÃª.

---

---

**ARCKHÉ** Â· 2025-08-25

Dia 1: Claude Code Construindo do Zero

---

**ARCKHÉ** Â· 2025-08-25

https://chatgpt.com/c/68abe3ba-5e7c-8331-8f81-038616acf9df
