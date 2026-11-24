# Dia 8 - Claude Code com Aura & 21st.dev

> TÃ³pico 785 Â· 10 mensagens Ãºteis de 21 totais

---

**ARCKHÉ** Â· 2025-09-08

ReforÃ§ando algumas **explicaÃ§Ãµes e aprendizados** que servem como orientaÃ§Ã£o para nÃ£o se perder. Aqui estÃ¡ o que ele fala e explica ao longo da prÃ¡tica:

---

### 1. DiferenÃ§a entre **criar do zero** e **usar templates**

* Criar um site do zero no Claude â†’ rÃ¡pido, mas o resultado fica feio/incompleto.
* Usar template pronto (Aura.build) â†’ muito mais eficiente.
* ExplicaÃ§Ã£o: â€œÃ‰ mais fÃ¡cil comeÃ§ar de um design pronto e sÃ³ trocar cores/textos do que tentar remodelar algo que jÃ¡ saiu errado.â€

---

### 2. O problema dos **tokens no Claude**

* Quando Claude tenta regurgitar todo um cÃ³digo de 800+ linhas, bate no limite de 32K tokens.
* SoluÃ§Ã£o: aumentar o limite para 64K com `export CLAUDE_CODE_MAX_OUTPUT_TOKENS=64000`.
* ExplicaÃ§Ã£o: â€œO Claude nÃ£o consegue cuspir tudo de uma vez se o limite for baixo. Ã‰ preciso expandir a janela de saÃ­da.â€

---

### 3. A importÃ¢ncia do **Plan Mode**

* Ele insiste em nÃ£o sair mudando tudo no impulso.
* No Plan Mode vocÃª planeja as mudanÃ§as â†’ Claude gera diffs limpos em vez de reescrever tudo.
* ExplicaÃ§Ã£o: â€œSe vocÃª nÃ£o planeja, o Claude tende a alucinar e refazer coisas desnecessÃ¡rias.â€

---

### 4. O erro de **deletar e recomeÃ§ar**

* Ele mostra que apagar componentes e recriar do zero gera inconsistÃªncias (layouts quebrados, animaÃ§Ãµes que somem).
* ExplicaÃ§Ã£o: â€œSempre preserve o cÃ³digo base. Se deletar, Claude perde referÃªncia e inventa coisas.â€

---

### 5. **Component Targeting** no 21st.dev

* VocÃª pode aplicar estilos em elementos especÃ­ficos (ex.: â€œaplique este botÃ£o glass no id=get-consultationâ€).
* ExplicaÃ§Ã£o: â€œDirecionar Ã© essencial. Se vocÃª nÃ£o diz onde aplicar, ele espalha o estilo em botÃµes aleatÃ³rios.â€

---

### 6. DiferenÃ§a Aura.build vs 21st.dev

* Aura.build â†’ gera **sites inteiros** com templates e temas.
* 21st.dev â†’ foca em **componentes individuais** (botÃµes, cards, efeitos).
* ExplicaÃ§Ã£o: â€œAura Ã© para comeÃ§ar com base, 21st Ã© para polir detalhes e fazer upgrades pontuais.â€

---

### 7. Uso de **screenshots para feedback**

* Ele mostra que tirar print e mandar para Claude ajuda o modelo a entender onde estÃ¡ o erro no layout.
* ExplicaÃ§Ã£o: â€œClaude precisa de contexto visual para corrigir falhas especÃ­ficas como Ã¡reas em branco ou animaÃ§Ãµes sumidas.â€

---

### 8. Filosofia de trabalho â€œcomece simplesâ€

* Primeiro, implemente um template sem mexer.
* Depois, altere apenas o necessÃ¡rio (cores, textos, pequenos componentes).
* ExplicaÃ§Ã£o: â€œÃ‰ muito mais rÃ¡pido chegar a um site bonito em 20 minutos se vocÃª nÃ£o brigar com o modelo.â€

---

**ARCKHÉ** Â· 2025-09-08

Aqui estÃ£o os hacks mais Ãºteis e prÃ¡ticos e a prÃ¡tica com Claude Code + Aura.build + 21st.dev revelam:

---

### Hacks para ganhar velocidade

1. **Sempre comeÃ§ar do template pronto (****Aura.build****)**

   * Copie o cÃ³digo base e implemente sem alterar.
   * SÃ³ depois ajuste cores/textos â†’ evita bugs e alucinaÃ§Ãµes.

2. **Duplicar limite de tokens do Claude**

   * Se bater no erro de 32K tokens:
     `export CLAUDE_CODE_MAX_OUTPUT_TOKENS=64000`
   * Isso dobra a saÃ­da para 64K e evita que o cÃ³digo seja cortado.

3. **Plan Mode antes de alterar**

   * Use plan mode para definir o que vai mudar â†’ garante diffs limpos e previsÃ­veis.

---

### Hacks para reduzir erros

4. **NÃ£o apagar blocos inteiros**

   * Deletar e reescrever arquivos gera alucinaÃ§Ã£o. Prefira mudar cores, textos ou classes especÃ­ficas.

5. **Componentes cirÃºrgicos com ****21st.dev**

   * Copie o prompt de um componente e adicione contexto:
     â€œaplique apenas no botÃ£o get-consultationâ€
   * Isso evita mudanÃ§as aleatÃ³rias no site inteiro.

6. **Usar screenshots como guia**

   * Se o Claude errar no layout ou sumir animaÃ§Ã£o, envie screenshot marcando a Ã¡rea com problema.

---

### Hacks para economizar crÃ©ditos

7. **Copiar cÃ³digo/prompt manualmente**

   * Em vez de gastar crÃ©ditos no 21st.dev/Aura, copie o cÃ³digo ou prompt e cole no Claude ou Gemini.
   * Eles aplicam as mudanÃ§as sem custo extra.

---

### Hacks de design rÃ¡pido

8. **Troca de cores com hex codes**

   * Especifique hex exato (ex.: #1E3A8A e #9CA3AF) â†’ Claude nÃ£o â€œinventaâ€ tons.

9. **Remixar no ****Aura.build**** antes de levar ao Claude**

   * Troque cores/temas direto no Aura.build â†’ jÃ¡ exporta pronto e com menos risco de erro.

10. **MCP Server para mockups instantÃ¢neos**

* Ative o 21st.dev Magic MCP â†’ ele gera 6â€“7 mockups prontos.
* VocÃª escolhe o melhor e aplica direto sem ter que testar na unha.

---

---

**ARCKHÉ** Â· 2025-09-08

(rÃ¡pido e seguro)

1) Comece com template do Aura.build e implemente â€œcomo estÃ¡â€.
2) Ajuste cores e textos em plan mode.
3) Aplique componentes pontuais do 21st.dev onde precisar brilho extra.
4) Quando quiser explorar visuais novos, use o Magic MCP para gerar mockups e aplicar o preferido.
5) Teste responsividade e acessibilidade a cada passo.

7. Checklist de QA e performance

* Responsividade: mobile, tablet, desktop ultrawide.
* Layout: min-h-screen no body/main, container e gaps consistentes.
* Acessibilidade: contraste de cores, labels e aria-\* em botÃµes/links.
* Performance: imagens otimizadas, preload de fontes, Lighthouse mÃ­nimo 90/90/90.
* CÃ³digo: diffs curtos, sem reescrever arquivos inteiros sem necessidade.

8. SoluÃ§Ã£o de problemas comuns

* SÃ³ 70% da tela aparece: verifique meta viewport, remova height fixa no body, adicione min-h-screen, overflow-x-hidden e width: 100vw no container principal.
* AnimaÃ§Ã£o sumiu apÃ³s ediÃ§Ã£o: restaure a seÃ§Ã£o original do template e peÃ§a para â€œpreservar a animaÃ§Ã£o orbital; apenas trocar cores/cÃ³piaâ€.
* Excedeu 32K tokens: aumente para 64K como no passo 3.3. Se ainda falhar, peÃ§a para escrever em arquivos por partes (header.tsx, hero.tsx, features.tsx).
* shadcn/ui nÃ£o aplicado: rode o init do shadcn e reimporte estilos globais; gere o Button pelo CLI para garantir tokens de cor e variantes.

9. Prompts prontos para copiar

* Implementar template sem mudanÃ§as:
  implemente exatamente este template, sem alteraÃ§Ãµes. crie os arquivos, importe estilos, rode o dev server em localhost e mantenha rodando. depois me mostre o diff das criaÃ§Ãµes
* Trocar paleta com seguranÃ§a:
  altere apenas tokens de cor Tailwind para primÃ¡ria #1E3A8A e cinza #9CA3AF; preservando animaÃ§Ãµes e classes existentes. nada de remoÃ§Ãµes
* Aplicar componente 21st.dev especÃ­fico:
  aplique o estilo Liquid Glass Button do 21st.dev somente no elemento com id="get-consultation" no header. nÃ£o crie novos botÃµes; apenas estilize o existente
* Gerar mockups via Magic MCP:
  gere 6â€“7 mockups com estÃ©tica glassmorphism, hero animado e tipografia moderna. liste as opÃ§Ãµes; aplique a opÃ§Ã£o 3 mantendo a estrutura e rotas atuais

10. Hacks Ãºteis

* Comece do design e sÃ³ depois ajuste conteÃºdo. Isso encurta o ciclo para menos de 20 minutos.
* Sempre peÃ§a diffs pequenos e explique as linhas alteradas. Isso reduz alucinaÃ§Ãµes.
* Se precisar economizar crÃ©ditos, copie o cÃ³digo/prompt do 21st.dev e peÃ§a para o Claude aplicar localmente.
* Ao mexer em animaÃ§Ãµes, trave o seletor e a keyframe original; peÃ§a apenas mudanÃ§a de cores/blur/duraÃ§Ã£o.
* Para grandes colagens de cÃ³digo, divida por arquivos e peÃ§a gravaÃ§Ã£o incremental (crie src/components/Hero.tsx; agora Features.tsx; etc.).

---

**ARCKHÉ** Â· 2025-09-08

Passo a passo completo para deixar seu app/site do Claude Code bonito rÃ¡pido, usando Aura.build, 21st.dev e 21st.dev Magic MCP

1. PrÃ©-requisitos rÃ¡pidos

* Claude Code instalado e com terminal funcionando.
* Node.js LTS e um gerenciador (npm, pnpm ou yarn).
* Projeto React/Vite ou Next + Tailwind + shadcn/ui. Se nÃ£o tiver:
  Prompt para o Claude Code:
  crie um projeto React + Vite + TypeScript com Tailwind e shadcn/ui; rode o servidor em localhost e mantenha o dev server ativo para cada mudanÃ§a

2. CriaÃ§Ã£o do projeto base no Claude Code

* Abra uma pasta vazia.
* Prompt direto:
  quero um site simples de consultoria em IA. gere a estrutura com React + Vite + TS + Tailwind + shadcn/ui. suba em localhost automaticamente e mantenha rodando
* Se o layout ocupar sÃ³ parte da tela ou quebrar em monitores wide, peÃ§a:
  ajuste auto-layout e responsividade: min-h-screen, max-w-\[...], container px-4 md\:px-6, overflow-x-hidden, meta viewport correta

3. MÃ©todo 1 â€” Aplicar um template completo do Aura.build
   3.1 Escolha e copie o template

* Em aura.build, abra um componente/template trending com animaÃ§Ãµes.
* Clique em Code e copie o cÃ³digo completo.

3.2 Cole e implemente sem alteraÃ§Ãµes

* Prompt no Claude Code:
  implemente este cÃ³digo exatamente como estÃ¡, sem alteraÃ§Ãµes. crie todos os arquivos necessÃ¡rios. rode em localhost agora
  \[cole as \~886 linhas do template]

3.3 Se der erro de limite de tokens (32K)

* macOS/Linux no terminal do Claude Code:
  export CLAUDE\_CODE\_MAX\_OUTPUT\_TOKENS=64000
* Windows PowerShell:
  setx CLAUDE\_CODE\_MAX\_OUTPUT\_TOKENS 64000
  feche e reabra o terminal do Claude Code.
* Alternativa via arquivo de ambiente: crie/edite .claude/env com a linha
  CLAUDE\_CODE\_MAX\_OUTPUT\_TOKENS=64000
  reinicie o workspace.

3.4 Personalize sem â€œderrubarâ€ o template

* Entre em plan mode e peÃ§a apenas mudanÃ§as de cÃ³pia e paleta:
  mude a primÃ¡ria para azul real #1E3A8A e cinza #9CA3AF; nÃ£o altere estrutura, sÃ³ cores e textos
* Se uma animaÃ§Ã£o sumir (ex.: orbital):
  restaure a seÃ§Ã£o original do template e peÃ§a:
  preserve a seÃ§Ã£o de animaÃ§Ã£o orbital; sÃ³ ajuste cores e textos

Boas prÃ¡ticas neste mÃ©todo

* Comece do template pronto, depois personalize. Evita refatoraÃ§Ã£o pesada e alucinaÃ§Ãµes.
* NÃ£o apagar grandes blocos. Prefira diffs pequenos e localizados.

4. MÃ©todo 2 â€” Melhorias cirÃºrgicas com 21st.dev (nÃ­vel de componente)
   4.1 Garantir base compatÃ­vel

* shadcn/ui e Tailwind ativos. Se faltar, peÃ§a ao Claude para executar:
  npx shadcn\@latest init
  npx shadcn\@latest add button card input
  configure tailwind.config e importe estilos globais.

4.2 Copiar prompt do 21st.dev e aplicar em um alvo

* No 21st.dev, escolha um componente (ex.: Liquid Glass Button).
* Clique em Copy Prompt â†’ selecione Claude Code â†’ Add context:
  aplicar ao botÃ£o Get consultation no header (canto superior direito)
* Cole o prompt no Claude Code. Ele deve:
  instalar dependÃªncias se necessÃ¡rio, criar/atualizar o componente e aplicar classes/estilos.

4.3 Se o efeito cair no lugar errado

* Use DevTools para obter seletor/id/class do alvo.
* Envie um screenshot e peÃ§a:
  aplique o estilo do componente somente no elemento com id="get-consultation", mantendo semÃ¢ntica e acessibilidade

4.4 Enfileire mudanÃ§as

* VocÃª pode colar vÃ¡rios prompts de componentes (botÃµes, cards, hero, chat) um apÃ³s o outro.
* Sempre peÃ§a commits pequenos:
  faÃ§a um patch mÃ­nimo; mostre o diff e explique as linhas alteradas

5. MÃ©todo 3 â€” 21st.dev Magic MCP server (mockups com IA)
   5.1 InstalaÃ§Ã£o

* No site do 21st.dev, abra Magic MCP â†’ Installation.
* Escolha Claude Code, copie o comando sugerido (inclui ID do provedor e sua API key) e rode no terminal do Claude Code.
* Reinicie o terminal quando solicitado.

5.2 Uso

* Com o projeto aberto, peÃ§a:
  gere 6â€“7 mockups com foco em glassmorphism e hero com animaÃ§Ã£o orbital. liste as opÃ§Ãµes com thumbs e aplique a opÃ§Ã£o escolhida mantendo minha estrutura atual
* Escolha um mockup e mande aplicar.
* Ajuste textos e paleta em plan mode, mantendo diffs pequenos.

6. Fluxo de trabalho recomendado

---

**ARCKHÉ** Â· 2025-09-08

[**21st.dev**](https://21st.dev/)

---

**ARCKHÉ** Â· 2025-09-08

https://aura.build/

---

**ARCKHÉ** Â· 2025-09-08

Resumo

### PropÃ³sito

Ensinar como deixar qualquer site ou app feito no Claude Code mais bonito e rÃ¡pido de forma prÃ¡tica, mesmo sem ser designer.

---

### Principais pontos

1. **TrÃªs abordagens apresentadas**

   * **Aura.build**: templates completos de sites, com animaÃ§Ãµes e cÃ³digo pronto para copiar.
   * **21st.dev**: biblioteca de componentes (botÃµes, efeitos de vidro, morphism etc.), prompts prontos para Claude Code.
   * **21st.dev**** MCP Server**: nÃ­vel avanÃ§ado, gera de 6 a 7 mockups com IA e permite escolher e implementar direto.

2. **Exemplo prÃ¡tico**

   * CriaÃ§Ã£o de site de consultoria em IA.
   * Problemas comuns: layout incompleto, uso ineficiente de tokens, perda de animaÃ§Ãµes.
   * SoluÃ§Ã£o: comeÃ§ar sempre pelo template pronto â†’ depois personalizar cores e conteÃºdos.

3. **Problema dos tokens**

   * Claude tem limite de 32K tokens de saÃ­da.
   * CorreÃ§Ã£o: export CLAUDE\_CODE\_MAX\_OUTPUT\_TOKENS=64000 â†’ dobra a capacidade.

4. **Boas prÃ¡ticas descobertas**

   * Nunca apagar e reconstruir do zero (gera alucinaÃ§Ãµes).
   * Melhor comeÃ§ar pelo design-base e depois ajustar (diferenÃ§as menores, menos erros).
   * Usar plan mode para planejar alteraÃ§Ãµes antes de aplicar.

5. **Uso de ****21st.dev**

   * Permite copiar prompts prontos para componentes.
   * DÃ¡ para direcionar mudanÃ§as em elementos especÃ­ficos (ex.: botÃ£o â€œGet consultationâ€).
   * PossÃ­vel combinar com Claude/Gemini sem gastar crÃ©ditos do 21st.dev, copiando sÃ³ o cÃ³digo ou prompt.

6. **Preview do prÃ³ximo passo (MCP server)**

   * InstalaÃ§Ã£o simples no Claude Code.
   * Mostra vÃ¡rios mockups prontos.
   * Escolha e aplicaÃ§Ã£o automÃ¡ticas â†’ agiliza ainda mais a etapa de design.

---

### Resultado final

Em cerca de 20 minutos Ã© possÃ­vel passar de um site bÃ¡sico para um design limpo, moderno e com efeitos de vidro, usando Aura.build + 21st.dev, com ajustes rÃ¡pidos e menos frustraÃ§Ã£o.

---

**ARCKHÉ** Â· 2025-09-08

Claude Code Dia 8: Deixando Seus Apps Bonitos com Aura & 21st.dev
Seu cÃ³digo secreto para parar de construir aplicativos feios.

Transformar projetos Claude Code de sem-graÃ§a de desenvolvedor para lindos de designer usando trÃªs abordagens diferentes.

TrÃªs mÃ©todos para melhorar instantaneamente sua UI, incluindo:

* Aura.build para templates completos de sites
* 21st.dev para design em nÃ­vel de componentes
* 21st.dev MCP server para mockups com IA (prÃ©via de amanhÃ£)

MÃ©todo 1: Aura.build (Templates de Site Inteiro)

* Navegar por componentes em alta com animaÃ§Ãµes
* Copiar toda a base de cÃ³digo (886 linhas)
* O problema do limite de 32K tokens e a soluÃ§Ã£o
* Exportar CLAUDE\_CODE\_MAX\_OUTPUT\_TOKENS=64000
  LiÃ§Ã£o crÃ­tica aprendida:
  ComeÃ§ar do zero com cÃ³digo de template: 10 minutos
  Adaptar site existente: 1+ hora de dor
  Sempre comece com o template de design, DEPOIS modifique.

MÃ©todo 2: 21st.dev (Biblioteca de Componentes)

* BotÃµes de glass morphism
* Efeitos de vidro lÃ­quido
* Recurso de copiar prompt para Claude Code
* Direcionar elementos especÃ­ficos
  A correÃ§Ã£o do limite de tokens:
  Quando o Claude diz "resposta excedeu o mÃ¡ximo de 32.000 tokens de saÃ­da"
  Execute: export CLAUDE\_CODE\_MAX\_OUTPUT\_TOKENS=64000
  Isso dobra sua capacidade de saÃ­da para 64K tokens.

Fluxo de trabalho profissional descoberto:

1. Pegue o cÃ³digo do template do Aura.build
2. Implemente como estÃ¡ primeiro (sem modificaÃ§Ãµes)
3. Depois mude cores/conteÃºdo no modo de planejamento
4. Resultado: diffs limpos, menos alucinaÃ§Ãµes

Direcionamento de componentes com 21st.dev:

* Copie o prompt do 21st.dev
* Adicione contexto: "Aplicar ao botÃ£o obter consulta"
* Coloque vÃ¡rias atualizaÃ§Ãµes de componentes na fila
* Veja a mÃ¡gica acontecer

Armadilhas comuns mostradas:

* NÃ£o delete e reconstrua (causa alucinaÃ§Ãµes)
* Template tem 886 linhas? Aumente o limite de tokens antes
* Faltando 30% da tela? Problema de auto-layout
* AnimaÃ§Ã£o orbital desapareceu? Comece do zero

PrÃ©via de amanhÃ£: 21st.dev MCP server

* Veja 6-7 mockups instantaneamente
* Escolha o seu favorito
* ImplementaÃ§Ã£o automÃ¡tica no Claude Code

Resultado: De um site de consultoria bÃ¡sico para uma beleza com glass-morphism em menos de 20 minutos (quando feito corretamente).

---

**ARCKHÉ** Â· 2025-09-08

Dia 8 -Claude Code com Aura & 21st.dev

---

**ARCKHÉ** Â· 2025-09-08

https://chatgpt.com/c/68be62c4-b934-8321-8584-8d3da4b99caa
