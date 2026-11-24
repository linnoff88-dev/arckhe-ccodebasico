# Token-Dashboard

> TÃ³pico 5999 Â· 6 mensagens Ãºteis de 17 totais

---

**ARCKHÉ** Â· 2026-05-22

use os recurso de skill para salvar e limpar a sessao  o /session-handoff

---

**ARCKHÉ** Â· 2026-05-22

**Para que isto serve**
Ver quais dos seus prompts sÃ£o caros (surpresa: geralmente envolvem resultados grandes de ferramentas).
Comparar uso de tokens entre projetos em que vocÃª trabalhou.
Identificar padrÃµes desperdiÃ§adores â€” o mesmo arquivo lido vinte vezes em uma sessÃ£o, uma chamada de ferramenta retornando 80k tokens.
Entender o que um "cache hit" realmente economiza.
Se vocÃª estÃ¡ no Pro ou Max, confirmar que estÃ¡ tendo retorno do dinheiro em dÃ³lares equivalentes Ã  API.

---

**ARCKHÉ** Â· 2026-05-22

**Token Dashboard**
Um dashboard local que lÃª as transcriÃ§Ãµes JSONL que o Claude Code grava em `~/.claude/projects/` e as transforma em anÃ¡lise de custo por prompt, mapas de calor de ferramentas/arquivos, atribuiÃ§Ã£o de subagentes, anÃ¡lise de cache, comparaÃ§Ã£o entre projetos e um motor de dicas baseado em regras.**

Tudo roda localment**e. Nenhum dado sai da sua mÃ¡quina â€” sem telemetria, sem chamadas de API com seus dados, sem login.

---

**ARCKHÉ** Â· 2026-05-22

ajuste os limites de acesso para seguranca, deixei todo aberto para facilitar os testes

---

**ARCKHÉ** Â· 2026-05-22

`git clone https://github.com/nateherkai/token-dashboard.git
cd token-dashboard
python3 cli.py dashboard`

---

**ARCKHÉ** Â· 2026-05-22

https://github.com/linnoff88-dev/token-dashboard
