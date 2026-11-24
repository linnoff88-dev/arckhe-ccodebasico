# Claude Code 99% Free

> TÃ³pico 4594 Â· 9 mensagens Ãºteis de 25 totais

---

**ARCKHÉ** Â· 2026-04-07

export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=qwen3.5
claude

---

**ARCKHÉ** Â· 2026-04-07

vc pode usar o ccr ou o litellm e ter um system prompt para isso

---

**King** Â· 2026-04-06

O PROPRIO CLAUDE CONSEGUE ESCOLHER A MELHOR OPÃ‡AO PARA DETERMINADA AÃ‡AO QUE IREI FAZER??

---

**ARCKHÉ** Â· 2026-04-05

https://youtu.be/MCdtVQknPO4

---

**ARCKHÉ** Â· 2026-04-05

VocÃª configura em **2 lugares possÃ­veis**:

---

# âœ… 1. Arquivo de configuraÃ§Ã£o do Claude Code (RECOMENDADO)

Caminho:

```~/.claude/settings.json```

Ou dentro do projeto:

```.claude/settings.local.json```

Exemplo (OpenRouter):

```{
  "env": {
    "ANTHROPIC_BASE_URL": "https://openrouter.ai/api",
    "ANTHROPIC_AUTH_TOKEN": "sua-api-key",
    "ANTHROPIC_API_KEY": "",
    "ANTHROPIC_MODEL": "qwen/qwen3-coder:free",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "qwen/qwen3-coder:free",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "qwen/qwen3-coder:free",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "qwen/qwen3-coder:free",
    "ANTHROPIC_SMALL_FAST_MODEL": "qwen/qwen3-coder:free",
    "CLAUDE_CODE_SUBAGENT_MODEL": "qwen/qwen3-coder:free"
  }
}```

ðŸ‘‰ Esse Ã© o jeito mais seguro e permanente.

---

# âœ… 2. VariÃ¡veis de ambiente (terminal)

VocÃª pode configurar direto no terminal:

### Linux / Mac

```export ANTHROPIC_BASE_URL="https://openrouter.ai/api"
export ANTHROPIC_AUTH_TOKEN="sua-api-key"
export ANTHROPIC_MODEL="qwen/qwen3-coder:free"```

### Windows (PowerShell)

```setx ANTHROPIC_BASE_URL "https://openrouter.ai/api"
setx ANTHROPIC_AUTH_TOKEN "sua-api-key"```

ðŸ‘‰ Isso vale sÃ³ para a sessÃ£o (ou atÃ© reiniciar, dependendo do mÃ©todo)

---

# ðŸ”¥ Para Ollama (local)

VocÃª muda para:

```export ANTHROPIC_BASE_URL="http://localhost:11434"
export ANTHROPIC_AUTH_TOKEN="ollama"```

Ou simplesmente:

```ollama launch claude```

---

# âš ï¸ ERRO MAIS COMUM

Se vocÃª **nÃ£o configurar TODOS os modelos**, o Claude:
â†’ usa modelos pagos escondidos
â†’ e vocÃª pode ser cobrado sem perceber

---

# ðŸ§  Resumo simples

* Quer fixo â†’ usa `settings.json`
* Quer testar rÃ¡pido â†’ usa terminal
* Local â†’ aponta para `localhost`
* Nuvem â†’ aponta para `openrouter`

---

**ARCKHÉ** Â· 2026-04-05

Como usar o **Claude Code de graÃ§a ou muito mais barato** trocando o modelo padrÃ£o por alternativas. A ideia central Ã© que o Claude Code Ã© sÃ³ a interface (â€œcarroâ€) e vocÃª pode trocar o modelo (â€œmotorâ€).

Existem dois mÃ©todos principais:

**1. Modelo local (Ollama)**

* VocÃª roda a IA no seu prÃ³prio computador
* Custo zero por uso (sem pagar por token)
* Total privacidade e uso offline
* Depende do seu hardware (pode ser lento ou limitado)
* Precisa baixar e configurar os modelos

**2. Modelos na nuvem (OpenRouter)**

* Usa modelos gratuitos via API
* Mais rÃ¡pido e geralmente melhor que local
* NÃ£o precisa de hardware potente
* Tem limites de uso (requisiÃ§Ãµes/dia)
* Precisa configurar variÃ¡veis corretamente para evitar cobranÃ§as

---

**Conceitos importantes:**

* Modelos **open source** sÃ£o gratuitos e podem rodar localmente
* Modelos **fechados** (como Claude oficial) sÃ£o mais poderosos, mas pagos
* A diferenÃ§a entre eles estÃ¡ diminuindo

---

**Trade-offs principais:**

* Local â†’ mais privado e barato, porÃ©m mais lento
* Nuvem â†’ mais rÃ¡pido e melhor, porÃ©m com limites
* NÃ£o existe â€œtotalmente grÃ¡tisâ€ sem algum custo indireto (hardware ou limites)

---

**Quando usar modelos gratuitos:**

* Tarefas simples ou repetitivas
* Resumos, organizaÃ§Ã£o, buscas
* CÃ³digo bÃ¡sico ou suporte leve
* Quando vocÃª atingiu limites do plano pago

---

**Cuidados:**

* Alguns modelos nÃ£o funcionam perfeitamente com todas as ferramentas
* Podem ter menos contexto (memÃ³ria)
* ConfiguraÃ§Ã£o errada pode gerar cobranÃ§a sem perceber

---

**Resumo final:**
VocÃª consegue usar Claude Code praticamente de graÃ§a trocando o modelo â€” com **Ollama (local)** ou **OpenRouter (nuvem)** â€” mas sempre equilibrando custo, desempenho e praticidade.

---

**ARCKHÉ** Â· 2026-04-05

**Como usar o cÃ³digo Claude com 99% de desconto (2 mÃ©todos)
**
Duas maneiras diferentes de executar o Claude Code totalmente de graÃ§a.

O primeiro mÃ©todo usa o Ollama para executar modelos de cÃ³digo aberto localmente em sua prÃ³pria mÃ¡quina, e o segundo usa o Open Router para acessar modelos gratuitos na nuvem.|

Abordo tudo, desde o download e a configuraÃ§Ã£o de modelos atÃ© as vantagens e desvantagens entre o uso local e na nuvem, e quando Ã© realmente preferÃ­vel usar modelos de cÃ³digo aberto em vez de algo como o Opus.

"ANTHROPIC_BASE_URL": "https://openrouter.ai/api",
"ANTHROPIC_AUTH_TOKEN": "YOUR OPEN ROUTER API KEY",
"ANTHROPIC_API_KEY": "",
"ANTHROPIC_MODEL": "openrouter/free",
"ANTHROPIC_DEFAULT_SONNET_MODEL": "openrouter/free",
"ANTHROPIC_DEFAULT_OPUS_MODEL": "openrouter/free",
"ANTHROPIC_DEFAULT_HAIKU_MODEL": "openrouter/free",
"ANTHROPIC_SMALL_FAST_MODEL": "openrouter/free",
"CLAUDE_CODE_SUBAGENT_MODEL": "openrouter/free"

---

**ARCKHÉ** Â· 2026-04-05

Falam muito de usar o Claude Code Free, mas temos q pensar no Assunto, aqui um video do Nate, e eu reflito sobre o assunto

---

**ARCKHÉ** Â· 2026-04-05

Claude Code 99% Free
