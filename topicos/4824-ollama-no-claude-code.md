# Ollama no Claude Code

> TêÂ³pico 4824 êÂ· 10 mensagens êÂºteis de 18 totais

---

**ARCKHê** êÂ· 2026-04-07

gemma4:e2b   # leve (ê¢â°Ë4GB RAM)
gemma4:e4b   # padrêÂ£o (ê¢â°Ë8GB RAM)
gemma4:26b   # intermediêÂ¡rio (ê¢â°Ë14GB RAM)
gemma4:31b   # topo (ê¢â°Ë19GB RAM) ê¢Â­Â recomendado

---

**ARCKHê** êÂ· 2026-04-07

export ANTHROPIC_MODEL=gemma4:31b
ollama launch claude

---

**ARCKHê** êÂ· 2026-04-07

ollama pull gemma4:31b
ollama launch claude

---

**ARCKHê** êÂ· 2026-04-07

# ê°Å¸Â§Â  O que êÂ© `ollama serve`?

êâ° o comando que **liga o ê¢â¬Åservidor local de IAê¢â¬Â do Ollama**.

Quando vocêÂª roda:

```ollama serve```

ê°Å¸ââ° VocêÂª estêÂ¡ basicamente dizendo:

> ê¢â¬ÅFica rodando em segundo plano esperando requisiêÂ§êÂµes de IA aqui na minha mêÂ¡quinaê¢â¬Â

---

## ê°Å¸âÅ O que ele faz na prêÂ¡tica

* Abre uma API em:

```http://localhost:11434```

* Permite que outros programas (tipo Claude Code) conversem com o modelo

* MantêÂ©m os modelos carregados na memêÂ³ria

---

## ê°Å¸âÂ¡ Analogia simples

* `ollama serve` = ligar o motor ê°Å¸Å¡â
* `ollama run gemma4` = dirigir
* `claude` = passageiro que usa o motor

---

# ê°Å¸Â¤â E por que usar `ollama launch claude`?

Essa êÂ© a parte mais importante ê°Å¸ââ¡

---

## ê¢ÂÅ Se vocêÂª rodar sêÂ³:

```claude```

ê°Å¸ââ° O Claude Code vai tentar:

* Conectar na API da Anthropic (internet)
* Usar modelos pagos (Sonnet / Opus)
* Cobrar uso ê°Å¸âÂ¸

---

## ê¢Åâ¦ JêÂ¡ com:

```ollama launch claude```

ê°Å¸ââ° O Ollama faz automaticamente:

1. Redireciona o Claude Code pra sua mêÂ¡quina local
2. Faz o Claude achar que estêÂ¡ falando com Anthropic
3. Usa o modelo local (ex: gemma4)
4. Zero custo ê°Å¸âÂ°

---

## ê°Å¸âÂ§ O que esse comando faz por baixo dos panos

Equivale a isso:

```export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=gemma4:31b
claude```

Ou seja:

ê°Å¸ââ° Ele **engana o Claude Code (no bom sentido ê°Å¸Ëâ)** pra usar o Ollama

---

# ê°Å¸Â§Â© Quando usar cada um

| Comando                | Quando usar                            |
| ---------------------- | -------------------------------------- |
| `ollama serve`         | Quando quer rodar API manualmente      |
| `ollama run gemma4`    | Testar modelo direto                   |
| `claude`               | Usar Claude real (pago)                |
| `ollama launch claude` | Usar Claude Code com IA local (GRêÂTIS) |

---

# ê¢Å¡Â¡ Resumo ultra simples

ê°Å¸ââ° `ollama serve`
= liga o servidor local de IA

ê°Å¸ââ° `claude`
= usa IA da internet (paga)

ê°Å¸ââ° `ollama launch claude`
= usa IA local (Gemma) dentro do Claude Code

---

# ê°Å¸âÂ¥ Regra de ouro

Se vocêÂª quer:

* ê°Å¸âÂ¸ nêÂ£o pagar ê¢â â use `ollama launch claude`
* ê°Å¸Â§Â  melhor qualidade ê¢â â use `claude` (oficial)
* ê¢Å¡â¢ê¯Â¸Â controle manual ê¢â â use `ollama serve`

---

**ARCKHê** êÂ· 2026-04-07

export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=gemma4:31b 
claude

---

**ARCKHê** êÂ· 2026-04-07

export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=qwen3.5
claude

---

**ARCKHê** êÂ· 2026-04-07

este êÂ© o comando para vc rodar cada vez q entrar no claude

---

**ARCKHê** êÂ· 2026-04-07

VocêÂª pode usar o Ollama com o Claude Code de duas formas: pela integraêÂ§êÂ£o pronta do prêÂ³prio Ollama, ou apontando manualmente o Claude Code para a API compatêÂ­vel com Anthropic do Ollama. A documentaêÂ§êÂ£o oficial do Ollama hoje recomenda a integraêÂ§êÂ£o `ollama launch claude`, que configura e inicia o Claude Code sem precisar editar arquivos de configuraêÂ§êÂ£o nem definir variêÂ¡veis manualmente. 

O caminho mais simples êÂ© este:

```# 1) instale o Ollama
# macOS: via app ou Homebrew
# Linux/Windows: baixe no site oficial

# 2) baixe um modelo
ollama pull qwen3.5

# 3) abra o Claude Code usando o Ollama
ollama launch claude```

O comando `ollama launch` existe justamente para ê¢â¬Åconfigurar e iniciarê¢â¬Â integraêÂ§êÂµes suportadas, e a pêÂ¡gina de integraêÂ§êÂ£o do Claude Code confirma que ele funciona sobre a API Anthropic-compatible do Ollama. 

Se vocêÂª quiser fazer manualmente, o Ollama expêÂµe uma API compatêÂ­vel com Anthropic. Nesse caso, vocêÂª inicia o servidor local do Ollama e depois aponta o Claude Code para `http://localhost:11434`. A documentaêÂ§êÂ£o do Ollama confirma essa compatibilidade e cita explicitamente o Claude Code como um dos clientes suportados. 

Exemplo manual no macOS/Linux:

```ollama serve```

Em outro terminal:

```export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=qwen3.5
claude```

Isso funciona porque o Ollama implementa a compatibilidade com a Messages API da Anthropic, permitindo que ferramentas como Claude Code conversem com modelos locais pelo endpoint do Ollama. ([Ollama][3])

Um detalhe importante: a prêÂ³pria documentaêÂ§êÂ£o atual do Ollama, na integraêÂ§êÂ£o com Claude Code, destaca exemplos com modelos como `qwen3.5`, `glm-5:cloud` e `kimi-k2.5:cloud`. EntêÂ£o, embora vocêÂª possa testar outros modelos, a experiêÂªncia tende a ser melhor com modelos de cêÂ³digo ou modelos explicitamente recomendados pelo Ollama para esse fluxo. 

Se der erro, os problemas mais comuns sêÂ£o: Ollama nêÂ£o estar rodando, o modelo ainda nêÂ£o ter sido baixado, ou o Claude Code nêÂ£o estar instalado no sistema. O Ollama tambêÂ©m oferece um menu interativo via `ollama` no terminal e mostra integraêÂ§êÂµes suportadas em ê¢â¬ÅMoreê¢â¬Â¦ê¢â¬Â, alêÂ©m da referêÂªncia de CLI para `ollama launch`. 

Se quiser, eu posso te passar agora um passo a passo exato para o seu sistema: macOS, Linux ou Windows.

[1]: https://docs.ollama.com/integrations/claude-code?utm_source=chatgpt.com "Claude Code - Ollama"
[2]: https://docs.ollama.com/api/anthropic-compatibility?utm_source=chatgpt.com "Anthropic compatibility - Ollama"
[3]: https://ollama.com/blog/claude?utm_source=chatgpt.com "Claude Code with Anthropic API compatibility êÂ· Ollama Blog"
[4]: https://docs.ollama.com/cli?utm_source=chatgpt.com "CLI Reference - Ollama"

---

**ARCKHê** êÂ· 2026-04-07

Ollama no Claude Code

---

**ARCKHê** êÂ· 2026-04-07

https://chatgpt.com/c/69d556b5-8f20-8328-85aa-e4bd2e44191b
