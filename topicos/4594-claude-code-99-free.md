# Claude Code 99% Free

> TêÂ³pico 4594 êÂ· 9 mensagens êÂºteis de 25 totais

---

**ARCKHê** êÂ· 2026-04-07

export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=qwen3.5
claude

---

**ARCKHê** êÂ· 2026-04-07

vc pode usar o ccr ou o litellm e ter um system prompt para isso

---

**King** êÂ· 2026-04-06

O PROPRIO CLAUDE CONSEGUE ESCOLHER A MELHOR OPêâ¡AO PARA DETERMINADA Aêâ¡AO QUE IREI FAZER??

---

**ARCKHê** êÂ· 2026-04-05

https://youtu.be/MCdtVQknPO4

---

**ARCKHê** êÂ· 2026-04-05

VocêÂª configura em **2 lugares possêÂ­veis**:

---

# ê¢Åâ¦ 1. Arquivo de configuraêÂ§êÂ£o do Claude Code (RECOMENDADO)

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

ê°Å¸ââ° Esse êÂ© o jeito mais seguro e permanente.

---

# ê¢Åâ¦ 2. VariêÂ¡veis de ambiente (terminal)

VocêÂª pode configurar direto no terminal:

### Linux / Mac

```export ANTHROPIC_BASE_URL="https://openrouter.ai/api"
export ANTHROPIC_AUTH_TOKEN="sua-api-key"
export ANTHROPIC_MODEL="qwen/qwen3-coder:free"```

### Windows (PowerShell)

```setx ANTHROPIC_BASE_URL "https://openrouter.ai/api"
setx ANTHROPIC_AUTH_TOKEN "sua-api-key"```

ê°Å¸ââ° Isso vale sêÂ³ para a sessêÂ£o (ou atêÂ© reiniciar, dependendo do mêÂ©todo)

---

# ê°Å¸âÂ¥ Para Ollama (local)

VocêÂª muda para:

```export ANTHROPIC_BASE_URL="http://localhost:11434"
export ANTHROPIC_AUTH_TOKEN="ollama"```

Ou simplesmente:

```ollama launch claude```

---

# ê¢Å¡Â ê¯Â¸Â ERRO MAIS COMUM

Se vocêÂª **nêÂ£o configurar TODOS os modelos**, o Claude:
ê¢â â usa modelos pagos escondidos
ê¢â â e vocêÂª pode ser cobrado sem perceber

---

# ê°Å¸Â§Â  Resumo simples

* Quer fixo ê¢â â usa `settings.json`
* Quer testar rêÂ¡pido ê¢â â usa terminal
* Local ê¢â â aponta para `localhost`
* Nuvem ê¢â â aponta para `openrouter`

---

**ARCKHê** êÂ· 2026-04-05

Como usar o **Claude Code de graêÂ§a ou muito mais barato** trocando o modelo padrêÂ£o por alternativas. A ideia central êÂ© que o Claude Code êÂ© sêÂ³ a interface (ê¢â¬Åcarroê¢â¬Â) e vocêÂª pode trocar o modelo (ê¢â¬Åmotorê¢â¬Â).

Existem dois mêÂ©todos principais:

**1. Modelo local (Ollama)**

* VocêÂª roda a IA no seu prêÂ³prio computador
* Custo zero por uso (sem pagar por token)
* Total privacidade e uso offline
* Depende do seu hardware (pode ser lento ou limitado)
* Precisa baixar e configurar os modelos

**2. Modelos na nuvem (OpenRouter)**

* Usa modelos gratuitos via API
* Mais rêÂ¡pido e geralmente melhor que local
* NêÂ£o precisa de hardware potente
* Tem limites de uso (requisiêÂ§êÂµes/dia)
* Precisa configurar variêÂ¡veis corretamente para evitar cobranêÂ§as

---

**Conceitos importantes:**

* Modelos **open source** sêÂ£o gratuitos e podem rodar localmente
* Modelos **fechados** (como Claude oficial) sêÂ£o mais poderosos, mas pagos
* A diferenêÂ§a entre eles estêÂ¡ diminuindo

---

**Trade-offs principais:**

* Local ê¢â â mais privado e barato, porêÂ©m mais lento
* Nuvem ê¢â â mais rêÂ¡pido e melhor, porêÂ©m com limites
* NêÂ£o existe ê¢â¬Åtotalmente grêÂ¡tisê¢â¬Â sem algum custo indireto (hardware ou limites)

---

**Quando usar modelos gratuitos:**

* Tarefas simples ou repetitivas
* Resumos, organizaêÂ§êÂ£o, buscas
* CêÂ³digo bêÂ¡sico ou suporte leve
* Quando vocêÂª atingiu limites do plano pago

---

**Cuidados:**

* Alguns modelos nêÂ£o funcionam perfeitamente com todas as ferramentas
* Podem ter menos contexto (memêÂ³ria)
* ConfiguraêÂ§êÂ£o errada pode gerar cobranêÂ§a sem perceber

---

**Resumo final:**
VocêÂª consegue usar Claude Code praticamente de graêÂ§a trocando o modelo ê¢â¬â com **Ollama (local)** ou **OpenRouter (nuvem)** ê¢â¬â mas sempre equilibrando custo, desempenho e praticidade.

---

**ARCKHê** êÂ· 2026-04-05

**Como usar o cêÂ³digo Claude com 99% de desconto (2 mêÂ©todos)
**
Duas maneiras diferentes de executar o Claude Code totalmente de graêÂ§a.

O primeiro mêÂ©todo usa o Ollama para executar modelos de cêÂ³digo aberto localmente em sua prêÂ³pria mêÂ¡quina, e o segundo usa o Open Router para acessar modelos gratuitos na nuvem.|

Abordo tudo, desde o download e a configuraêÂ§êÂ£o de modelos atêÂ© as vantagens e desvantagens entre o uso local e na nuvem, e quando êÂ© realmente preferêÂ­vel usar modelos de cêÂ³digo aberto em vez de algo como o Opus.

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

**ARCKHê** êÂ· 2026-04-05

Falam muito de usar o Claude Code Free, mas temos q pensar no Assunto, aqui um video do Nate, e eu reflito sobre o assunto

---

**ARCKHê** êÂ· 2026-04-05

Claude Code 99% Free
