# Dia 9 - Claude Code 21st.dev MCP

> TêÂ³pico 809 êÂ· 6 mensagens êÂºteis de 20 totais

---

**ARCKHê** êÂ· 2025-09-08

## Hacks do Magic MCP

1. **InstalaêÂ§êÂ£o instantêÂ¢nea com API Key embutida**

   * O comando copiado do site jêÂ¡ inclui a chave de API.
   * Evita ter que configurar manualmente ou salvar variêÂ¡veis de ambiente.

2. **Multitarefa com sessêÂµes paralelas**

   * Enquanto uma sessêÂ£o gera o mockup inicial, vocêÂª pode abrir outra para instalar/testar o MCP.
   * Acelera o fluxo sem precisar esperar cada etapa.

3. **Teste rêÂ¡pido do MCP**

   * Perguntar diretamente: *ê¢â¬ÅQuais ferramentas do Magic MCP estêÂ£o disponêÂ­veis agora?ê¢â¬Â*
   * êâ° a forma mais simples de verificar se o servidor estêÂ¡ de fato ativo (êÂ s vezes o `mcp list` engana).

4. **InspiraêÂ§êÂ£o vs. Builder**

   * Component Inspiration ê¢â â gera HTML leve e direto para auditoria, fêÂ¡cil de reverter.
   * Component Builder ê¢â â gera mêÂºltiplas variantes completas que podem ser aplicadas de imediato.
   * Hack: use Inspiration quando quiser testar rêÂ¡pido sem arriscar quebrar seu projeto.

5. **Chat with Variant**

   * Em vez de editar cêÂ³digo, vocêÂª conversa com cada variante e pede ajustes (cores, espaêÂ§amentos, fontes).
   * Funciona como um mini-Figma dentro do terminal.

6. **Open in MCP = aplicar sem copiar/colar**

   * Elimina o fluxo antigo (copiar ê¢â â colar ê¢â â depurar).
   * Um clique aplica as mudanêÂ§as direto no seu projeto.

7. **Refiner para ajustes cirêÂºrgicos**

   * Se sêÂ³ quer mudar detalhes (ex.: bordas, padding, tipografia), use o `component_refiner`.
   * Evita ter que refazer toda a tela.

8. **Logo Search automêÂ¡tico**

   * Permite adicionar logos reais de empresas sêÂ³ digitando os nomes.
   * Hack prêÂ¡tico para simular ê¢â¬Åclientes parceirosê¢â¬Â ou criar pêÂ¡ginas de credibilidade.

9. **ResiliêÂªncia ao primeiro erro**

   * Primeiro redirecionamento muitas vezes falha ê¢â¬â repetir o comando costuma resolver.
   * Saber disso evita perder tempo achando que estêÂ¡ quebrado.

10. **Stack alignment**

* Informe no prompt qual framework vocêÂª estêÂ¡ usando (React, Next.js, Tailwind).
* Hack: isso reduz conflitos de cêÂ³digo e retrabalho.

---

---

**ARCKHê** êÂ· 2025-09-08

vier fora do meu padrêÂ£o?

* PeêÂ§a realinhamento: ê¢â¬Åconverter para meu stack Xê¢â¬Â, ê¢â¬Åpadronizar tokens de designê¢â¬Â, ê¢â¬Åremover CSS inlineê¢â¬Â, etc.

---

**ARCKHê** êÂ· 2025-09-08

Segue um passo a passo direto para usar o 21st.dev Magic MCP com Claude Code e refazer sua UI em minutos.

# Resumo rêÂ¡pido

VocêÂª vai instalar o Magic MCP, confirmar que o servidor estêÂ¡ ativo, pedir variantes de UI, prêÂ©-visualizar no navegador e aplicar no projeto com um clique. Se algo falhar, reinicie a sessêÂ£o e tente de novo.

# Passo a passo

1. Preparar o projeto

* Crie/abra seu projeto no Claude Code.
* Se quiser, peêÂ§a um mockup inicial: descreva a pêÂ¡gina, elementos e interaêÂ§êÂµes que deseja.

2. Instalar o Magic MCP

* Acesse 21st.dev/mcp e escolha sua IDE/ferramenta.
* Copie o comando de instalaêÂ§êÂ£o que o site gera.
* Abra um terminal novo e cole o comando.
* Reinicie a sessêÂ£o do terminal quando terminar.

3. Verificar se o MCP estêÂ¡ conectado

* Rode: claude mcp list
* Confirme que o servidor magic-mcp (21st.dev) aparece como conectado.

4. Conferir as ferramentas disponêÂ­veis

* Pergunte ao Claude: ê¢â¬ÅListe as ferramentas do Magic MCP e o que cada uma faz.ê¢â¬Â
* VocêÂª deve ver: component\_builder, logo\_search, component\_inspiration, component\_refiner.

5. Gerar inspiraêÂ§êÂµes rêÂ¡pidas de layout

* PeêÂ§a: ê¢â¬ÅUse component\_inspiration para trazer variaêÂ§êÂµes modernas desta pêÂ¡gina de coleta de ideias com barra de busca, elementos flutuantes e feedback visual.ê¢â¬Â
* O MCP retornarêÂ¡ mêÂºltiplas propostas e/ou links de preview.

6. Criar variantes com o Component Builder

* PeêÂ§a: ê¢â¬ÅUse component\_builder para gerar 5 variantes completas desta tela.ê¢â¬Â
* Aguarde a geraêÂ§êÂ£o; normalmente surgem 5 versêÂµes diferentes.

7. PrêÂ©-visualizar e ajustar

* Abra cada variante no navegador.
* Se quiser refinar sem mexer em cêÂ³digo, clique em ê¢â¬ÅChat with variantê¢â¬Â e peêÂ§a ajustes de espaêÂ§amento, tipografia, cores, animaêÂ§êÂµes, etc.

8. Aplicar no projeto

* Quando escolher uma, clique em ê¢â¬ÅOpen in MCPê¢â¬Â.
* O Magic MCP aplica as mudanêÂ§as no seu projeto (por exemplo, atualizando index.html ou componentes).

9. Validar localmente

* Suba o servidor local do projeto.
* Revise acessibilidade, responsividade e pequenos detalhes.
* Se algo destoar do seu stack, peêÂ§a ao MCP para alinhar ao framework usado.

10. Iterar rêÂ¡pido

* Se uma variante perdeu contexto, peêÂ§a outra rodada (builder ou inspiration).
* Use o component\_refiner para melhorar elementos especêÂ­ficos sem trocar tudo.

# Exemplos de prompts êÂºteis

* ê¢â¬ÅUse component\_inspiration para buscar 4 referêÂªncias de UI para uma pêÂ¡gina de sugestêÂµes com barra de busca em gradiente, cartêÂµes flutuantes e microinteraêÂ§êÂµes de foco/clique.ê¢â¬Â
* ê¢â¬ÅUse component\_builder para gerar 5 variantes do layout com header compacto, grid de cartêÂµes, dark mode opcional e botêÂ£o primêÂ¡rio destacado.ê¢â¬Â
* ê¢â¬ÅRefine com component\_refiner: reduzir padding do header, aumentar contraste dos cards, suavizar sombras e padronizar raio de borda em 12px.ê¢â¬Â
* ê¢â¬ÅAplique esta variante no projeto com Open in MCP e mantenha meu framework atual.ê¢â¬Â
* ê¢â¬ÅAdapte tudo para Tailwind, preservando semêÂ¢ntica e acessibilidade ARIA.ê¢â¬Â

# Dicas e soluêÂ§êÂ£o de problemas

* ReinêÂ­cio de sessêÂ£o: depois da instalaêÂ§êÂ£o, crie uma nova sessêÂ£o do terminal para o MCP de fato responder.
* VerificaêÂ§êÂ£o rêÂ¡pida: se desconfiar, pergunte ê¢â¬Åquais ferramentas do Magic MCP estêÂ£o disponêÂ­veis agora?ê¢â¬Â Se nêÂ£o listar, reinicie.
* Limite do plano: se atingir o free tier, faêÂ§a upgrade ou reduza o nêÂºmero de variantes por rodada.
* Conflitos de framework: informe o stack no prompt (ê¢â¬Åprojeto com React + Viteê¢â¬Â ou ê¢â¬ÅNext.js + Tailwindê¢â¬Â) e peêÂ§a para remover resêÂ­duos do layout anterior.
* Link/redirect falhou: repita o comando/aêÂ§êÂ£o; na segunda tentativa costuma funcionar.
* Controle de mudanêÂ§as: antes de aplicar, peêÂ§a ê¢â¬Åmostre o diff propostoê¢â¬Â ou ê¢â¬Åaplique em branch separadaê¢â¬Â.

# Perguntas rêÂ¡pidas

O que êÂ© melhor usar primeiro?

* component\_inspiration para ver direêÂ§êÂµes de design; depois component\_builder para variantes completas.

Como edito sem copiar/colar cêÂ³digo?

* Use ê¢â¬ÅChat with variantê¢â¬Â para ajustes e ê¢â¬ÅOpen in MCPê¢â¬Â para aplicar direto no projeto.

Posso manter minha barra de busca e sêÂ³ melhorar o resto?

* Sim. Diga explicitamente para preservar a search bar e usar o refiner para o restante.

E se a variante

---

**ARCKHê** êÂ· 2025-09-08

### Resumo

O vêÂ­deo mostra como usar o **21st.dev**** Magic MCP** para transformar rapidamente um projeto simples e ê¢â¬Åfeioê¢â¬Â em algo mais bonito e funcional, sem precisar copiar e colar cêÂ³digo manualmente.

1. **CriaêÂ§êÂ£o do projeto**

   * Novo projeto no Cloud Code.
   * Pedido para gerar um mockup de aplicaêÂ§êÂ£o web de coleta de ideias, com interface atraente (barra com gradiente, elementos flutuantes, feedback visual).

2. **InstalaêÂ§êÂ£o do Magic MCP**

   * Acesso ao site 21st.dev/mcp.
   * Copiar comando de instalaêÂ§êÂ£o (jêÂ¡ inclui chave API).
   * Reiniciar sessêÂ£o do terminal e verificar com `claude mcp list`.

3. **Ferramentas do Magic MCP**

   * Component Builder: cria novos componentes de UI com mêÂºltiplas variantes.
   * Logo Search: adiciona logotipos de empresas.
   * Component Inspiration: busca componentes prontos para inspiraêÂ§êÂ£o.
   * Component Refiner: refina e melhora componentes existentes.

4. **Primeiros testes**

   * Usando Component Inspiration, gerou mêÂºltiplas variaêÂ§êÂµes de interface.
   * Resultados: design minimalista, neon escuro, clean e outros.
   * Cada variante pode ser visualizada e aberta no navegador.

5. **Uso do Component Builder**

   * ApêÂ³s limite do plano gratuito, fez upgrade.
   * Gerou 5 variantes diferentes de interface.
   * Cada variante pode ser editada (ê¢â¬Åchat with variantê¢â¬Â) ou aplicada diretamente em ê¢â¬ÅOpen in MCPê¢â¬Â.
   * DiferenêÂ§a: Inspiration gera HTML leve para auditoria; Builder aplica direto no projeto principal.

6. **ConclusêÂ£o**

   * Com Magic MCP, o processo de redesign êÂ© interativo e rêÂ¡pido.
   * Fluxo final: pedir redesign ê¢â â ver variantes ê¢â â escolher ê¢â â aplicar ê¢â â ajustar no editor.

-

---

**ARCKHê** êÂ· 2025-09-08

Claude Code Dia 9: 21st.dev Magic MCP - UI em Minutos ê°Å¸Âªâ

Este super truque prêÂ¡tico funciona em qualquer lugar que aceite um servidor MCP.

Em cerca de 10 minutos vocêÂª vai de feio para bonito usando o servidor Magic MCP do 21st.dev ê¢â¬â o mais prêÂ³ximo que existe de ter um designer dentro do seu terminal.

O que vocêÂª vai ver: geraêÂ§êÂ£o de UI ao vivo com mockups movidos por IA, incluindo:

* InstalaêÂ§êÂ£o e configuraêÂ§êÂ£o do Magic MCP
* Uso do Component Builder para mêÂºltiplas variantes
* Component Inspiration para prêÂ©-visualizaêÂ§êÂµes rêÂ¡pidas
* IteraêÂ§êÂ£o em tempo real sem precisar copiar cêÂ³digo

Ferramentas do Magic MCP explicadas:

* Component Builder: cria 5-6 variantes de UI para vocêÂª visualizar
* Logo Search: adiciona logotipos de empresas automaticamente
* Component Inspiration: busca designs no 21st.dev
* Component Refiner: melhora componentes de UI jêÂ¡ existentes

Processo de configuraêÂ§êÂ£o mostrado:

* Copiar o comando de instalaêÂ§êÂ£o do 21st.dev/mcp
* JêÂ¡ inclui a chave de API automaticamente
* Reiniciar a sessêÂ£o do terminal apêÂ³s a instalaêÂ§êÂ£o
* Verificar com: claude mcp list

DiferenêÂ§a no fluxo de trabalho:
Ontem: Copiar cêÂ³digo ê¢â â Colar ê¢â â Depurar ê¢â â Chorar
Hoje: Pedir redesign ê¢â â PrêÂ©-visualizar 5 variantes ê¢â â Escolher uma ê¢â â Aplicar

Resultados de um Demo:

* ComeêÂ§ou com um app de ideias ê¢â¬Åfeioê¢â¬Â e confuso
* Gerou 5 designs completamente diferentes
* Cada variante podia ser visualizada no navegador
* ê¢â¬ÅOpen in MCPê¢â¬Â aplicava as mudanêÂ§as instantaneamente

Problemas comuns abordados:

* Primeiro redirecionamento pode falhar (mas retry funciona)
* Conflitos de framework sêÂ£o possêÂ­veis (mas raros)
* Algumas variantes podem perder contexto (basta iterar)

Por que isso importa:
Nada mais de copiar cêÂ³digo de sites de design. Nada mais de limites de tokens.
Basta descrever o que vocêÂª quer, visualizar opêÂ§êÂµes e aplicar.

---

**ARCKHê** êÂ· 2025-09-08

Dia 9 - Claude Code 21st.dev MCP
