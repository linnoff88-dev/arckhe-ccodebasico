# Dia 9 - Claude Code 21st.dev MCP

> TÃ³pico 809 Â· 6 mensagens Ãºteis de 20 totais

---

**ARCKHÉ** Â· 2025-09-08

## Hacks do Magic MCP

1. **InstalaÃ§Ã£o instantÃ¢nea com API Key embutida**

   * O comando copiado do site jÃ¡ inclui a chave de API.
   * Evita ter que configurar manualmente ou salvar variÃ¡veis de ambiente.

2. **Multitarefa com sessÃµes paralelas**

   * Enquanto uma sessÃ£o gera o mockup inicial, vocÃª pode abrir outra para instalar/testar o MCP.
   * Acelera o fluxo sem precisar esperar cada etapa.

3. **Teste rÃ¡pido do MCP**

   * Perguntar diretamente: *â€œQuais ferramentas do Magic MCP estÃ£o disponÃ­veis agora?â€*
   * Ã‰ a forma mais simples de verificar se o servidor estÃ¡ de fato ativo (Ã s vezes o `mcp list` engana).

4. **InspiraÃ§Ã£o vs. Builder**

   * Component Inspiration â†’ gera HTML leve e direto para auditoria, fÃ¡cil de reverter.
   * Component Builder â†’ gera mÃºltiplas variantes completas que podem ser aplicadas de imediato.
   * Hack: use Inspiration quando quiser testar rÃ¡pido sem arriscar quebrar seu projeto.

5. **Chat with Variant**

   * Em vez de editar cÃ³digo, vocÃª conversa com cada variante e pede ajustes (cores, espaÃ§amentos, fontes).
   * Funciona como um mini-Figma dentro do terminal.

6. **Open in MCP = aplicar sem copiar/colar**

   * Elimina o fluxo antigo (copiar â†’ colar â†’ depurar).
   * Um clique aplica as mudanÃ§as direto no seu projeto.

7. **Refiner para ajustes cirÃºrgicos**

   * Se sÃ³ quer mudar detalhes (ex.: bordas, padding, tipografia), use o `component_refiner`.
   * Evita ter que refazer toda a tela.

8. **Logo Search automÃ¡tico**

   * Permite adicionar logos reais de empresas sÃ³ digitando os nomes.
   * Hack prÃ¡tico para simular â€œclientes parceirosâ€ ou criar pÃ¡ginas de credibilidade.

9. **ResiliÃªncia ao primeiro erro**

   * Primeiro redirecionamento muitas vezes falha â€” repetir o comando costuma resolver.
   * Saber disso evita perder tempo achando que estÃ¡ quebrado.

10. **Stack alignment**

* Informe no prompt qual framework vocÃª estÃ¡ usando (React, Next.js, Tailwind).
* Hack: isso reduz conflitos de cÃ³digo e retrabalho.

---

---

**ARCKHÉ** Â· 2025-09-08

vier fora do meu padrÃ£o?

* PeÃ§a realinhamento: â€œconverter para meu stack Xâ€, â€œpadronizar tokens de designâ€, â€œremover CSS inlineâ€, etc.

---

**ARCKHÉ** Â· 2025-09-08

Segue um passo a passo direto para usar o 21st.dev Magic MCP com Claude Code e refazer sua UI em minutos.

# Resumo rÃ¡pido

VocÃª vai instalar o Magic MCP, confirmar que o servidor estÃ¡ ativo, pedir variantes de UI, prÃ©-visualizar no navegador e aplicar no projeto com um clique. Se algo falhar, reinicie a sessÃ£o e tente de novo.

# Passo a passo

1. Preparar o projeto

* Crie/abra seu projeto no Claude Code.
* Se quiser, peÃ§a um mockup inicial: descreva a pÃ¡gina, elementos e interaÃ§Ãµes que deseja.

2. Instalar o Magic MCP

* Acesse 21st.dev/mcp e escolha sua IDE/ferramenta.
* Copie o comando de instalaÃ§Ã£o que o site gera.
* Abra um terminal novo e cole o comando.
* Reinicie a sessÃ£o do terminal quando terminar.

3. Verificar se o MCP estÃ¡ conectado

* Rode: claude mcp list
* Confirme que o servidor magic-mcp (21st.dev) aparece como conectado.

4. Conferir as ferramentas disponÃ­veis

* Pergunte ao Claude: â€œListe as ferramentas do Magic MCP e o que cada uma faz.â€
* VocÃª deve ver: component\_builder, logo\_search, component\_inspiration, component\_refiner.

5. Gerar inspiraÃ§Ãµes rÃ¡pidas de layout

* PeÃ§a: â€œUse component\_inspiration para trazer variaÃ§Ãµes modernas desta pÃ¡gina de coleta de ideias com barra de busca, elementos flutuantes e feedback visual.â€
* O MCP retornarÃ¡ mÃºltiplas propostas e/ou links de preview.

6. Criar variantes com o Component Builder

* PeÃ§a: â€œUse component\_builder para gerar 5 variantes completas desta tela.â€
* Aguarde a geraÃ§Ã£o; normalmente surgem 5 versÃµes diferentes.

7. PrÃ©-visualizar e ajustar

* Abra cada variante no navegador.
* Se quiser refinar sem mexer em cÃ³digo, clique em â€œChat with variantâ€ e peÃ§a ajustes de espaÃ§amento, tipografia, cores, animaÃ§Ãµes, etc.

8. Aplicar no projeto

* Quando escolher uma, clique em â€œOpen in MCPâ€.
* O Magic MCP aplica as mudanÃ§as no seu projeto (por exemplo, atualizando index.html ou componentes).

9. Validar localmente

* Suba o servidor local do projeto.
* Revise acessibilidade, responsividade e pequenos detalhes.
* Se algo destoar do seu stack, peÃ§a ao MCP para alinhar ao framework usado.

10. Iterar rÃ¡pido

* Se uma variante perdeu contexto, peÃ§a outra rodada (builder ou inspiration).
* Use o component\_refiner para melhorar elementos especÃ­ficos sem trocar tudo.

# Exemplos de prompts Ãºteis

* â€œUse component\_inspiration para buscar 4 referÃªncias de UI para uma pÃ¡gina de sugestÃµes com barra de busca em gradiente, cartÃµes flutuantes e microinteraÃ§Ãµes de foco/clique.â€
* â€œUse component\_builder para gerar 5 variantes do layout com header compacto, grid de cartÃµes, dark mode opcional e botÃ£o primÃ¡rio destacado.â€
* â€œRefine com component\_refiner: reduzir padding do header, aumentar contraste dos cards, suavizar sombras e padronizar raio de borda em 12px.â€
* â€œAplique esta variante no projeto com Open in MCP e mantenha meu framework atual.â€
* â€œAdapte tudo para Tailwind, preservando semÃ¢ntica e acessibilidade ARIA.â€

# Dicas e soluÃ§Ã£o de problemas

* ReinÃ­cio de sessÃ£o: depois da instalaÃ§Ã£o, crie uma nova sessÃ£o do terminal para o MCP de fato responder.
* VerificaÃ§Ã£o rÃ¡pida: se desconfiar, pergunte â€œquais ferramentas do Magic MCP estÃ£o disponÃ­veis agora?â€ Se nÃ£o listar, reinicie.
* Limite do plano: se atingir o free tier, faÃ§a upgrade ou reduza o nÃºmero de variantes por rodada.
* Conflitos de framework: informe o stack no prompt (â€œprojeto com React + Viteâ€ ou â€œNext.js + Tailwindâ€) e peÃ§a para remover resÃ­duos do layout anterior.
* Link/redirect falhou: repita o comando/aÃ§Ã£o; na segunda tentativa costuma funcionar.
* Controle de mudanÃ§as: antes de aplicar, peÃ§a â€œmostre o diff propostoâ€ ou â€œaplique em branch separadaâ€.

# Perguntas rÃ¡pidas

O que Ã© melhor usar primeiro?

* component\_inspiration para ver direÃ§Ãµes de design; depois component\_builder para variantes completas.

Como edito sem copiar/colar cÃ³digo?

* Use â€œChat with variantâ€ para ajustes e â€œOpen in MCPâ€ para aplicar direto no projeto.

Posso manter minha barra de busca e sÃ³ melhorar o resto?

* Sim. Diga explicitamente para preservar a search bar e usar o refiner para o restante.

E se a variante

---

**ARCKHÉ** Â· 2025-09-08

### Resumo

O vÃ­deo mostra como usar o **21st.dev**** Magic MCP** para transformar rapidamente um projeto simples e â€œfeioâ€ em algo mais bonito e funcional, sem precisar copiar e colar cÃ³digo manualmente.

1. **CriaÃ§Ã£o do projeto**

   * Novo projeto no Cloud Code.
   * Pedido para gerar um mockup de aplicaÃ§Ã£o web de coleta de ideias, com interface atraente (barra com gradiente, elementos flutuantes, feedback visual).

2. **InstalaÃ§Ã£o do Magic MCP**

   * Acesso ao site 21st.dev/mcp.
   * Copiar comando de instalaÃ§Ã£o (jÃ¡ inclui chave API).
   * Reiniciar sessÃ£o do terminal e verificar com `claude mcp list`.

3. **Ferramentas do Magic MCP**

   * Component Builder: cria novos componentes de UI com mÃºltiplas variantes.
   * Logo Search: adiciona logotipos de empresas.
   * Component Inspiration: busca componentes prontos para inspiraÃ§Ã£o.
   * Component Refiner: refina e melhora componentes existentes.

4. **Primeiros testes**

   * Usando Component Inspiration, gerou mÃºltiplas variaÃ§Ãµes de interface.
   * Resultados: design minimalista, neon escuro, clean e outros.
   * Cada variante pode ser visualizada e aberta no navegador.

5. **Uso do Component Builder**

   * ApÃ³s limite do plano gratuito, fez upgrade.
   * Gerou 5 variantes diferentes de interface.
   * Cada variante pode ser editada (â€œchat with variantâ€) ou aplicada diretamente em â€œOpen in MCPâ€.
   * DiferenÃ§a: Inspiration gera HTML leve para auditoria; Builder aplica direto no projeto principal.

6. **ConclusÃ£o**

   * Com Magic MCP, o processo de redesign Ã© interativo e rÃ¡pido.
   * Fluxo final: pedir redesign â†’ ver variantes â†’ escolher â†’ aplicar â†’ ajustar no editor.

-

---

**ARCKHÉ** Â· 2025-09-08

Claude Code Dia 9: 21st.dev Magic MCP - UI em Minutos ðŸª„

Este super truque prÃ¡tico funciona em qualquer lugar que aceite um servidor MCP.

Em cerca de 10 minutos vocÃª vai de feio para bonito usando o servidor Magic MCP do 21st.dev â€“ o mais prÃ³ximo que existe de ter um designer dentro do seu terminal.

O que vocÃª vai ver: geraÃ§Ã£o de UI ao vivo com mockups movidos por IA, incluindo:

* InstalaÃ§Ã£o e configuraÃ§Ã£o do Magic MCP
* Uso do Component Builder para mÃºltiplas variantes
* Component Inspiration para prÃ©-visualizaÃ§Ãµes rÃ¡pidas
* IteraÃ§Ã£o em tempo real sem precisar copiar cÃ³digo

Ferramentas do Magic MCP explicadas:

* Component Builder: cria 5-6 variantes de UI para vocÃª visualizar
* Logo Search: adiciona logotipos de empresas automaticamente
* Component Inspiration: busca designs no 21st.dev
* Component Refiner: melhora componentes de UI jÃ¡ existentes

Processo de configuraÃ§Ã£o mostrado:

* Copiar o comando de instalaÃ§Ã£o do 21st.dev/mcp
* JÃ¡ inclui a chave de API automaticamente
* Reiniciar a sessÃ£o do terminal apÃ³s a instalaÃ§Ã£o
* Verificar com: claude mcp list

DiferenÃ§a no fluxo de trabalho:
Ontem: Copiar cÃ³digo â†’ Colar â†’ Depurar â†’ Chorar
Hoje: Pedir redesign â†’ PrÃ©-visualizar 5 variantes â†’ Escolher uma â†’ Aplicar

Resultados de um Demo:

* ComeÃ§ou com um app de ideias â€œfeioâ€ e confuso
* Gerou 5 designs completamente diferentes
* Cada variante podia ser visualizada no navegador
* â€œOpen in MCPâ€ aplicava as mudanÃ§as instantaneamente

Problemas comuns abordados:

* Primeiro redirecionamento pode falhar (mas retry funciona)
* Conflitos de framework sÃ£o possÃ­veis (mas raros)
* Algumas variantes podem perder contexto (basta iterar)

Por que isso importa:
Nada mais de copiar cÃ³digo de sites de design. Nada mais de limites de tokens.
Basta descrever o que vocÃª quer, visualizar opÃ§Ãµes e aplicar.

---

**ARCKHÉ** Â· 2025-09-08

Dia 9 - Claude Code 21st.dev MCP
