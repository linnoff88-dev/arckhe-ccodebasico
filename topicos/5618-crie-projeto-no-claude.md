# Crie Projeto no Claude

> TêÂ³pico 5618 êÂ· 4 mensagens êÂºteis de 11 totais

---

**ARCKHê** êÂ· 2026-05-06

Next.js 15, app router, TypeScript
- Supabase, autenticaêÂ§êÂ£o + banco de dados
- Vercel
- Rodar: `pnpm dev`
- Respostas do coach: `app/api/coach/route.ts`

## D êÂ· DecisêÂµes
- 2026-04-12 ê¢â¬â Supabase em vez de Firebase. RLS permite evitar um backend.
- 2026-04-22 ê¢â¬â feed social removido do lanêÂ§amento. RetenêÂ§êÂ£o > viralidade para hêÂ¡bitos.
- 2026-04-29 ê¢â¬â coach trocado de GPT-4 para Sonnet 4.6. As respostas soam menos genêÂ©ricas.

## E êÂ· Mapa de MemêÂ³ria
- project-brief.md ê¢â¬â briefing de lanêÂ§amento de marêÂ§o, congelado
- current-strategy.md ê¢â¬â foco de maio: retenêÂ§êÂ£o D7, nêÂ£o cadastro
- decisions.md ê¢â¬â raciocêÂ­nio completo por trêÂ¡s de cada decisêÂ£o da seêÂ§êÂ£o D
- next-actions.md ê¢â¬â widget para Apple Watch, resumo semanal, indicaêÂ§êÂ£o
- session-summaries.md ê¢â¬â êÂºltimos 10 resumos
- bugs-and-risks.md ê¢â¬â oscilaêÂ§êÂ£o de autenticaêÂ§êÂ£o no iOS 18.2, atenêÂ§êÂ£o ao limite de taxa do Supabase

## F êÂ· ReferêÂªncias
- RepositêÂ³rio: github.com/linnoff88-dev/imkt4
- Notion: Playbook da Semana de LanêÂ§amento do IMKT4
- Slack: #imkt4-build
- ProduêÂ§êÂ£o: imkt4.app
```
---

## TrêÂªs regras

**Mantenha abaixo de 200 linhas.** Depois disso, o Claude comeêÂ§a a passar os olhos por cima. Se uma seêÂ§êÂ£o crescer, mova os detalhes para `memory/` e crie um link para ela.

**Atualize a data.** Um briefing desatualizado êÂ© pior do que nenhum briefing. Mexeu no arquivo ê¢â â atualize a data.

**Um por pasta, nêÂ£o por repositêÂ³rio.** Monorepos recebem vêÂ¡rios ê¢â¬â um em cada subpasta significativa. O Claude lêÂª o mais prêÂ³ximo do arquivo que vocêÂª estêÂ¡ editando.

---

## Como usar

1. Copie o modelo
2. Cole em um novo `CLAUDE.md` na raiz do seu projeto
3. Preencha as seêÂ§êÂµes ê¢â¬â escreva `TBD` para qualquer coisa que vocêÂª ainda nêÂ£o saiba
4. Crie a pasta `memory/` ao lado dele
5. Abra o Claude Code, OpenClaw ou cole no ChatGPT ê¢â¬â ele lêÂª o briefing antes de responder
```
```
```

---

**ARCKHê** êÂ· 2026-05-06

Exemplo:

```# Manual Operacional do Projeto

> Um `CLAUDE.md` de copiar e colar para colocar na raiz de qualquer pasta de projeto. Ele informa ao Claude Code, OpenClaw, ChatGPT ê¢â¬â qualquer ferramenta ê¢â¬â o que êÂ© aquela pasta, o que hêÂ¡ nela e onde procurar informaêÂ§êÂµes. Um por pasta. Pode adaptar livremente.

---

## Por que um por pasta

Quando uma IA abre uma pasta, ela lêÂª o `CLAUDE.md` na raiz antes de tocar no seu cêÂ³digo. Sem ele, vocêÂª precisa reexplicar o projeto em cada sessêÂ£o. Com ele, o modelo jêÂ¡ entra informado: sabe o propêÂ³sito da pasta, sua estrutura e onde fica a memêÂ³ria de longo prazo.

Esta êÂ© a camada intermediêÂ¡ria do sistema de memêÂ³ria em 3 nêÂ­veis. Sua identidade global ê¢â¬â quem vocêÂª êÂ©, como escreve, voz e tom ê¢â¬â fica um nêÂ­vel acima, em `~/.claude/CLAUDE.md`. Este arquivo êÂ© apenas sobre esta pasta.
```

~/projects/seu-projeto/
CLAUDE.md          ê¢â Â este arquivo
memory/
decisions.md
current-strategy.md
next-actions.md
session-summaries.md
src/

```
---

## As 6 coisas que todo `CLAUDE.md` de pasta precisa

|  | SeêÂ§êÂ£o | O que responde |
| --- | --- | --- |
| **A** | O que êÂ© esta pasta | A funêÂ§êÂ£o da pasta, em um parêÂ¡grafo |
| **B** | O Objetivo | Por que ela existe. Como fica quando estiver concluêÂ­da |
| **C** | Stack | Com o que foi construêÂ­da |
| **D** | DecisêÂµes | DecisêÂµes jêÂ¡ tomadas ê¢â¬â para nêÂ£o discutir tudo de novo |
| **E** | Mapa de MemêÂ³ria | O que existe em cada arquivo dentro de `memory/` |
| **F** | ReferêÂªncias | Onde mais este projeto existe |

> [!callout] G êÂ· Opcional ê¢â¬â *substituiêÂ§êÂµes especêÂ­ficas do projeto*

> Se esta pasta precisa de regras que substituem sua identidade global ê¢â¬â por exemplo, este repositêÂ³rio usa Python, embora vocêÂª normalmente escreva em TypeScript ê¢â¬â adicione uma seêÂ§êÂ£o G curta. Caso contrêÂ¡rio, pule. **Voz e tom pertencem ao seu `~/.claude/CLAUDE.md` global, nêÂ£o aqui.**

---

## O Modelo

```markdown
# {{Nome do Projeto}} ê¢â¬â CLAUDE.md
*êÅ¡ltima atualizaêÂ§êÂ£o: {{AAAA-MM-DD}} êÂ· ResponsêÂ¡vel: {{seu nome}}*

---

## A êÂ· O que êÂ© esta pasta
{{Um parêÂ¡grafo. O que existe aqui, quem trabalha nela, em que estado estêÂ¡.
EstêÂ¡gio: ideia / sandbox / lanêÂ§ado / pausado / encerrado.}}

## B êÂ· O Objetivo
- **Por que existe:** {{o problema que resolve}}
- **ConcluêÂ­do significa:** {{o estado de sucesso, em portuguêÂªs claro}}
- **Fora do escopo:** {{coisas que deliberadamente nêÂ£o serêÂ£o construêÂ­das}}

## C êÂ· Stack
- **Linguagens:** {{}}
- **Frameworks:** {{}}
- **Hospedagem / infraestrutura:** {{}}
- **ServiêÂ§os principais:** {{}}
- **Rodar localmente:** `{{o comando principal}}`
- **Arquivos importantes:** `{{caminho/para/arquivo.importante}}`

## D êÂ· DecisêÂµes
*Uma linha cada. Data êÂ· o que êÂ· por quêÂª.*
- `{{AAAA-MM-DD}}` ê¢â¬â {{decisêÂ£o}} porque {{motivo}}
- `{{AAAA-MM-DD}}` ê¢â¬â ...

## E êÂ· Mapa de MemêÂ³ria
O que existe dentro de `/memory`:
- `project-brief.md` ê¢â¬â briefing original, congelado
- `current-strategy.md` ê¢â¬â estado atual, editado semanalmente
- `decisions.md` ê¢â¬â explicaêÂ§êÂ£o longa por trêÂ¡s de cada entrada da seêÂ§êÂ£o D
- `next-actions.md` ê¢â¬â lista de prêÂ³ximas aêÂ§êÂµes
- `session-summaries.md` ê¢â¬â resumos de sessêÂµes, com datas
- `bugs-and-risks.md` ê¢â¬â problemas abertos e pontos de atenêÂ§êÂ£o

## F êÂ· ReferêÂªncias
- **RepositêÂ³rio:** {{}}
- **Notion:** {{}}
- **Linear / Jira:** {{}}
- **URL de produêÂ§êÂ£o:** {{}}
- **Dashboards:** {{}}

## G êÂ· SubstituiêÂ§êÂµes especêÂ­ficas do projeto *(opcional ê¢â¬â pule se o global jêÂ¡ cobre isso)*
- {{ex.: este repositêÂ³rio usa Python 3.12, nêÂ£o TypeScript}}
- {{ex.: esta pasta êÂ© enviada para um ambiente regulado; trate segredos com cuidado}}```

---

## Exemplo preenchido

```markdown
# Glaido ê¢â¬â CLAUDE.md
*Atualizado: 2026-05-01*

## A êÂ· O que êÂ© esta pasta
AplicaêÂ§êÂ£o web da IMKT4. Next.js + Supabase. Atualmente em modo de crescimento apêÂ³s o esforêÂ§o de lanêÂ§amento em marêÂ§o. O app iOS fica em uma pasta irmêÂ£; esta êÂ© apenas para web.

## B êÂ· O Objetivo
- Por quêÂª: a maioria dos apps de hêÂ¡bitos nêÂ£o entrega nada personalizado. A IMKT4 entrega.
- ConcluêÂ­do: usuêÂ¡rios ativos semanalmente atingindo suas prêÂ³prias metas de sequêÂªncia sem insistêÂªncia
- Fora do escopo: feed social, ranking de amigos

## C êÂ· Stack
-

---

**ARCKHê** êÂ· 2026-05-06

**Manual de operaêÂ§êÂ£o do projeto** em formato `CLAUDE.md`.

Na prêÂ¡tica, êÂ© um arquivo que vocêÂª coloca na raiz de uma pasta/projeto para orientar uma IA ê¢â¬â como Claude Code, OpenClaw ou ChatGPT ê¢â¬â sobre **o que êÂ© aquele projeto, como ele funciona, onde estêÂ£o as informaêÂ§êÂµes importantes e quais decisêÂµes jêÂ¡ foram tomadas**. 

Ele serve para evitar que vocêÂª precise explicar tudo de novo a cada sessêÂ£o. Quando a IA abre a pasta, ela lêÂª esse arquivo primeiro e jêÂ¡ entende:

* qual êÂ© o objetivo do projeto;
* qual stack/tecnologia ele usa;
* quais arquivos sêÂ£o importantes;
* quais decisêÂµes jêÂ¡ foram tomadas;
* onde ficam as memêÂ³rias do projeto;
* links êÂºteis como repo, Notion, Jira, dashboards etc.

A ideia central êÂ© tratar esse arquivo como uma **memêÂ³ria intermediêÂ¡ria do projeto**: nêÂ£o êÂ© sobre sua identidade pessoal ou estilo global, mas sim sobre **aquela pasta especêÂ­fica**.

Exemplo simples:

```# Meu Projeto ê¢â¬â CLAUDE.md

## O que êÂ©
AplicaêÂ§êÂ£o web para gerenciar reservas.

## Objetivo
Permitir que usuêÂ¡rios criem, editem e acompanhem reservas.

## Stack
Next.js, TypeScript, Supabase e Vercel.

## DecisêÂµes
- Usar Supabase para autenticaêÂ§êÂ£o.
- NêÂ£o criar app mobile nesta fase.

## MemêÂ³ria
- current-strategy.md: estratêÂ©gia atual
- next-actions.md: prêÂ³ximas tarefas```

Resumindo: êÂ© um **briefing fixo para IA trabalhar melhor dentro de um projeto**, com contexto suficiente para ela nêÂ£o se perder nem repetir perguntas bêÂ¡sicas.

---

**ARCKHê** êÂ· 2026-05-06

Crie Projeto no Claude
