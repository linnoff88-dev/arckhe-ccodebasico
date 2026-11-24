# Crie Projeto no Claude

> TÃ³pico 5618 Â· 4 mensagens Ãºteis de 11 totais

---

**ARCKHÉ** Â· 2026-05-06

Next.js 15, app router, TypeScript
- Supabase, autenticaÃ§Ã£o + banco de dados
- Vercel
- Rodar: `pnpm dev`
- Respostas do coach: `app/api/coach/route.ts`

## D Â· DecisÃµes
- 2026-04-12 â€” Supabase em vez de Firebase. RLS permite evitar um backend.
- 2026-04-22 â€” feed social removido do lanÃ§amento. RetenÃ§Ã£o > viralidade para hÃ¡bitos.
- 2026-04-29 â€” coach trocado de GPT-4 para Sonnet 4.6. As respostas soam menos genÃ©ricas.

## E Â· Mapa de MemÃ³ria
- project-brief.md â€” briefing de lanÃ§amento de marÃ§o, congelado
- current-strategy.md â€” foco de maio: retenÃ§Ã£o D7, nÃ£o cadastro
- decisions.md â€” raciocÃ­nio completo por trÃ¡s de cada decisÃ£o da seÃ§Ã£o D
- next-actions.md â€” widget para Apple Watch, resumo semanal, indicaÃ§Ã£o
- session-summaries.md â€” Ãºltimos 10 resumos
- bugs-and-risks.md â€” oscilaÃ§Ã£o de autenticaÃ§Ã£o no iOS 18.2, atenÃ§Ã£o ao limite de taxa do Supabase

## F Â· ReferÃªncias
- RepositÃ³rio: github.com/linnoff88-dev/imkt4
- Notion: Playbook da Semana de LanÃ§amento do IMKT4
- Slack: #imkt4-build
- ProduÃ§Ã£o: imkt4.app
```
---

## TrÃªs regras

**Mantenha abaixo de 200 linhas.** Depois disso, o Claude comeÃ§a a passar os olhos por cima. Se uma seÃ§Ã£o crescer, mova os detalhes para `memory/` e crie um link para ela.

**Atualize a data.** Um briefing desatualizado Ã© pior do que nenhum briefing. Mexeu no arquivo â†’ atualize a data.

**Um por pasta, nÃ£o por repositÃ³rio.** Monorepos recebem vÃ¡rios â€” um em cada subpasta significativa. O Claude lÃª o mais prÃ³ximo do arquivo que vocÃª estÃ¡ editando.

---

## Como usar

1. Copie o modelo
2. Cole em um novo `CLAUDE.md` na raiz do seu projeto
3. Preencha as seÃ§Ãµes â€” escreva `TBD` para qualquer coisa que vocÃª ainda nÃ£o saiba
4. Crie a pasta `memory/` ao lado dele
5. Abra o Claude Code, OpenClaw ou cole no ChatGPT â€” ele lÃª o briefing antes de responder
```
```
```

---

**ARCKHÉ** Â· 2026-05-06

Exemplo:

```# Manual Operacional do Projeto

> Um `CLAUDE.md` de copiar e colar para colocar na raiz de qualquer pasta de projeto. Ele informa ao Claude Code, OpenClaw, ChatGPT â€” qualquer ferramenta â€” o que Ã© aquela pasta, o que hÃ¡ nela e onde procurar informaÃ§Ãµes. Um por pasta. Pode adaptar livremente.

---

## Por que um por pasta

Quando uma IA abre uma pasta, ela lÃª o `CLAUDE.md` na raiz antes de tocar no seu cÃ³digo. Sem ele, vocÃª precisa reexplicar o projeto em cada sessÃ£o. Com ele, o modelo jÃ¡ entra informado: sabe o propÃ³sito da pasta, sua estrutura e onde fica a memÃ³ria de longo prazo.

Esta Ã© a camada intermediÃ¡ria do sistema de memÃ³ria em 3 nÃ­veis. Sua identidade global â€” quem vocÃª Ã©, como escreve, voz e tom â€” fica um nÃ­vel acima, em `~/.claude/CLAUDE.md`. Este arquivo Ã© apenas sobre esta pasta.
```

~/projects/seu-projeto/
CLAUDE.md          â† este arquivo
memory/
decisions.md
current-strategy.md
next-actions.md
session-summaries.md
src/

```
---

## As 6 coisas que todo `CLAUDE.md` de pasta precisa

|  | SeÃ§Ã£o | O que responde |
| --- | --- | --- |
| **A** | O que Ã© esta pasta | A funÃ§Ã£o da pasta, em um parÃ¡grafo |
| **B** | O Objetivo | Por que ela existe. Como fica quando estiver concluÃ­da |
| **C** | Stack | Com o que foi construÃ­da |
| **D** | DecisÃµes | DecisÃµes jÃ¡ tomadas â€” para nÃ£o discutir tudo de novo |
| **E** | Mapa de MemÃ³ria | O que existe em cada arquivo dentro de `memory/` |
| **F** | ReferÃªncias | Onde mais este projeto existe |

> [!callout] G Â· Opcional â€” *substituiÃ§Ãµes especÃ­ficas do projeto*

> Se esta pasta precisa de regras que substituem sua identidade global â€” por exemplo, este repositÃ³rio usa Python, embora vocÃª normalmente escreva em TypeScript â€” adicione uma seÃ§Ã£o G curta. Caso contrÃ¡rio, pule. **Voz e tom pertencem ao seu `~/.claude/CLAUDE.md` global, nÃ£o aqui.**

---

## O Modelo

```markdown
# {{Nome do Projeto}} â€” CLAUDE.md
*Ãšltima atualizaÃ§Ã£o: {{AAAA-MM-DD}} Â· ResponsÃ¡vel: {{seu nome}}*

---

## A Â· O que Ã© esta pasta
{{Um parÃ¡grafo. O que existe aqui, quem trabalha nela, em que estado estÃ¡.
EstÃ¡gio: ideia / sandbox / lanÃ§ado / pausado / encerrado.}}

## B Â· O Objetivo
- **Por que existe:** {{o problema que resolve}}
- **ConcluÃ­do significa:** {{o estado de sucesso, em portuguÃªs claro}}
- **Fora do escopo:** {{coisas que deliberadamente nÃ£o serÃ£o construÃ­das}}

## C Â· Stack
- **Linguagens:** {{}}
- **Frameworks:** {{}}
- **Hospedagem / infraestrutura:** {{}}
- **ServiÃ§os principais:** {{}}
- **Rodar localmente:** `{{o comando principal}}`
- **Arquivos importantes:** `{{caminho/para/arquivo.importante}}`

## D Â· DecisÃµes
*Uma linha cada. Data Â· o que Â· por quÃª.*
- `{{AAAA-MM-DD}}` â€” {{decisÃ£o}} porque {{motivo}}
- `{{AAAA-MM-DD}}` â€” ...

## E Â· Mapa de MemÃ³ria
O que existe dentro de `/memory`:
- `project-brief.md` â€” briefing original, congelado
- `current-strategy.md` â€” estado atual, editado semanalmente
- `decisions.md` â€” explicaÃ§Ã£o longa por trÃ¡s de cada entrada da seÃ§Ã£o D
- `next-actions.md` â€” lista de prÃ³ximas aÃ§Ãµes
- `session-summaries.md` â€” resumos de sessÃµes, com datas
- `bugs-and-risks.md` â€” problemas abertos e pontos de atenÃ§Ã£o

## F Â· ReferÃªncias
- **RepositÃ³rio:** {{}}
- **Notion:** {{}}
- **Linear / Jira:** {{}}
- **URL de produÃ§Ã£o:** {{}}
- **Dashboards:** {{}}

## G Â· SubstituiÃ§Ãµes especÃ­ficas do projeto *(opcional â€” pule se o global jÃ¡ cobre isso)*
- {{ex.: este repositÃ³rio usa Python 3.12, nÃ£o TypeScript}}
- {{ex.: esta pasta Ã© enviada para um ambiente regulado; trate segredos com cuidado}}```

---

## Exemplo preenchido

```markdown
# Glaido â€” CLAUDE.md
*Atualizado: 2026-05-01*

## A Â· O que Ã© esta pasta
AplicaÃ§Ã£o web da IMKT4. Next.js + Supabase. Atualmente em modo de crescimento apÃ³s o esforÃ§o de lanÃ§amento em marÃ§o. O app iOS fica em uma pasta irmÃ£; esta Ã© apenas para web.

## B Â· O Objetivo
- Por quÃª: a maioria dos apps de hÃ¡bitos nÃ£o entrega nada personalizado. A IMKT4 entrega.
- ConcluÃ­do: usuÃ¡rios ativos semanalmente atingindo suas prÃ³prias metas de sequÃªncia sem insistÃªncia
- Fora do escopo: feed social, ranking de amigos

## C Â· Stack
-

---

**ARCKHÉ** Â· 2026-05-06

**Manual de operaÃ§Ã£o do projeto** em formato `CLAUDE.md`.

Na prÃ¡tica, Ã© um arquivo que vocÃª coloca na raiz de uma pasta/projeto para orientar uma IA â€” como Claude Code, OpenClaw ou ChatGPT â€” sobre **o que Ã© aquele projeto, como ele funciona, onde estÃ£o as informaÃ§Ãµes importantes e quais decisÃµes jÃ¡ foram tomadas**. 

Ele serve para evitar que vocÃª precise explicar tudo de novo a cada sessÃ£o. Quando a IA abre a pasta, ela lÃª esse arquivo primeiro e jÃ¡ entende:

* qual Ã© o objetivo do projeto;
* qual stack/tecnologia ele usa;
* quais arquivos sÃ£o importantes;
* quais decisÃµes jÃ¡ foram tomadas;
* onde ficam as memÃ³rias do projeto;
* links Ãºteis como repo, Notion, Jira, dashboards etc.

A ideia central Ã© tratar esse arquivo como uma **memÃ³ria intermediÃ¡ria do projeto**: nÃ£o Ã© sobre sua identidade pessoal ou estilo global, mas sim sobre **aquela pasta especÃ­fica**.

Exemplo simples:

```# Meu Projeto â€” CLAUDE.md

## O que Ã©
AplicaÃ§Ã£o web para gerenciar reservas.

## Objetivo
Permitir que usuÃ¡rios criem, editem e acompanhem reservas.

## Stack
Next.js, TypeScript, Supabase e Vercel.

## DecisÃµes
- Usar Supabase para autenticaÃ§Ã£o.
- NÃ£o criar app mobile nesta fase.

## MemÃ³ria
- current-strategy.md: estratÃ©gia atual
- next-actions.md: prÃ³ximas tarefas```

Resumindo: Ã© um **briefing fixo para IA trabalhar melhor dentro de um projeto**, com contexto suficiente para ela nÃ£o se perder nem repetir perguntas bÃ¡sicas.

---

**ARCKHÉ** Â· 2026-05-06

Crie Projeto no Claude
