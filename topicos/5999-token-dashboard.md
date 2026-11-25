# Token-Dashboard

> TêÂ³pico 5999 êÂ· 6 mensagens êÂºteis de 17 totais

---

**ARCKHê** êÂ· 2026-05-22

use os recurso de skill para salvar e limpar a sessao  o /session-handoff

---

**ARCKHê** êÂ· 2026-05-22

**Para que isto serve**
Ver quais dos seus prompts sêÂ£o caros (surpresa: geralmente envolvem resultados grandes de ferramentas).
Comparar uso de tokens entre projetos em que vocêÂª trabalhou.
Identificar padrêÂµes desperdiêÂ§adores ê¢â¬â o mesmo arquivo lido vinte vezes em uma sessêÂ£o, uma chamada de ferramenta retornando 80k tokens.
Entender o que um "cache hit" realmente economiza.
Se vocêÂª estêÂ¡ no Pro ou Max, confirmar que estêÂ¡ tendo retorno do dinheiro em dêÂ³lares equivalentes êÂ  API.

---

**ARCKHê** êÂ· 2026-05-22

**Token Dashboard**
Um dashboard local que lêÂª as transcriêÂ§êÂµes JSONL que o Claude Code grava em `~/.claude/projects/` e as transforma em anêÂ¡lise de custo por prompt, mapas de calor de ferramentas/arquivos, atribuiêÂ§êÂ£o de subagentes, anêÂ¡lise de cache, comparaêÂ§êÂ£o entre projetos e um motor de dicas baseado em regras.**

Tudo roda localment**e. Nenhum dado sai da sua mêÂ¡quina ê¢â¬â sem telemetria, sem chamadas de API com seus dados, sem login.

---

**ARCKHê** êÂ· 2026-05-22

ajuste os limites de acesso para seguranca, deixei todo aberto para facilitar os testes

---

**ARCKHê** êÂ· 2026-05-22

`git clone https://github.com/nateherkai/token-dashboard.git
cd token-dashboard
python3 cli.py dashboard`

---

**ARCKHê** êÂ· 2026-05-22

https://github.com/linnoff88-dev/token-dashboard
