# Ollama no Claude Code

> TÃ³pico 4824 Â· 10 mensagens Ãºteis de 18 totais

---

**ARCKHÉ** Â· 2026-04-07

gemma4:e2b   # leve (â‰ˆ4GB RAM)
gemma4:e4b   # padrÃ£o (â‰ˆ8GB RAM)
gemma4:26b   # intermediÃ¡rio (â‰ˆ14GB RAM)
gemma4:31b   # topo (â‰ˆ19GB RAM) â­ recomendado

---

**ARCKHÉ** Â· 2026-04-07

export ANTHROPIC_MODEL=gemma4:31b
ollama launch claude

---

**ARCKHÉ** Â· 2026-04-07

ollama pull gemma4:31b
ollama launch claude

---

**ARCKHÉ** Â· 2026-04-07

# ðŸ§  O que Ã© `ollama serve`?

Ã‰ o comando que **liga o â€œservidor local de IAâ€ do Ollama**.

Quando vocÃª roda:

```ollama serve```

ðŸ‘‰ VocÃª estÃ¡ basicamente dizendo:

> â€œFica rodando em segundo plano esperando requisiÃ§Ãµes de IA aqui na minha mÃ¡quinaâ€

---

## ðŸ”Œ O que ele faz na prÃ¡tica

* Abre uma API em:

```http://localhost:11434```

* Permite que outros programas (tipo Claude Code) conversem com o modelo

* MantÃ©m os modelos carregados na memÃ³ria

---

## ðŸ’¡ Analogia simples

* `ollama serve` = ligar o motor ðŸš—
* `ollama run gemma4` = dirigir
* `claude` = passageiro que usa o motor

---

# ðŸ¤” E por que usar `ollama launch claude`?

Essa Ã© a parte mais importante ðŸ‘‡

---

## âŒ Se vocÃª rodar sÃ³:

```claude```

ðŸ‘‰ O Claude Code vai tentar:

* Conectar na API da Anthropic (internet)
* Usar modelos pagos (Sonnet / Opus)
* Cobrar uso ðŸ’¸

---

## âœ… JÃ¡ com:

```ollama launch claude```

ðŸ‘‰ O Ollama faz automaticamente:

1. Redireciona o Claude Code pra sua mÃ¡quina local
2. Faz o Claude achar que estÃ¡ falando com Anthropic
3. Usa o modelo local (ex: gemma4)
4. Zero custo ðŸ’°

---

## ðŸ”§ O que esse comando faz por baixo dos panos

Equivale a isso:

```export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=gemma4:31b
claude```

Ou seja:

ðŸ‘‰ Ele **engana o Claude Code (no bom sentido ðŸ˜„)** pra usar o Ollama

---

# ðŸ§© Quando usar cada um

| Comando                | Quando usar                            |
| ---------------------- | -------------------------------------- |
| `ollama serve`         | Quando quer rodar API manualmente      |
| `ollama run gemma4`    | Testar modelo direto                   |
| `claude`               | Usar Claude real (pago)                |
| `ollama launch claude` | Usar Claude Code com IA local (GRÃTIS) |

---

# âš¡ Resumo ultra simples

ðŸ‘‰ `ollama serve`
= liga o servidor local de IA

ðŸ‘‰ `claude`
= usa IA da internet (paga)

ðŸ‘‰ `ollama launch claude`
= usa IA local (Gemma) dentro do Claude Code

---

# ðŸ”¥ Regra de ouro

Se vocÃª quer:

* ðŸ’¸ nÃ£o pagar â†’ use `ollama launch claude`
* ðŸ§  melhor qualidade â†’ use `claude` (oficial)
* âš™ï¸ controle manual â†’ use `ollama serve`

---

**ARCKHÉ** Â· 2026-04-07

export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=gemma4:31b 
claude

---

**ARCKHÉ** Â· 2026-04-07

export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=qwen3.5
claude

---

**ARCKHÉ** Â· 2026-04-07

este Ã© o comando para vc rodar cada vez q entrar no claude

---

**ARCKHÉ** Â· 2026-04-07

VocÃª pode usar o Ollama com o Claude Code de duas formas: pela integraÃ§Ã£o pronta do prÃ³prio Ollama, ou apontando manualmente o Claude Code para a API compatÃ­vel com Anthropic do Ollama. A documentaÃ§Ã£o oficial do Ollama hoje recomenda a integraÃ§Ã£o `ollama launch claude`, que configura e inicia o Claude Code sem precisar editar arquivos de configuraÃ§Ã£o nem definir variÃ¡veis manualmente. 

O caminho mais simples Ã© este:

```# 1) instale o Ollama
# macOS: via app ou Homebrew
# Linux/Windows: baixe no site oficial

# 2) baixe um modelo
ollama pull qwen3.5

# 3) abra o Claude Code usando o Ollama
ollama launch claude```

O comando `ollama launch` existe justamente para â€œconfigurar e iniciarâ€ integraÃ§Ãµes suportadas, e a pÃ¡gina de integraÃ§Ã£o do Claude Code confirma que ele funciona sobre a API Anthropic-compatible do Ollama. 

Se vocÃª quiser fazer manualmente, o Ollama expÃµe uma API compatÃ­vel com Anthropic. Nesse caso, vocÃª inicia o servidor local do Ollama e depois aponta o Claude Code para `http://localhost:11434`. A documentaÃ§Ã£o do Ollama confirma essa compatibilidade e cita explicitamente o Claude Code como um dos clientes suportados. 

Exemplo manual no macOS/Linux:

```ollama serve```

Em outro terminal:

```export ANTHROPIC_BASE_URL=http://localhost:11434
export ANTHROPIC_AUTH_TOKEN=ollama
export ANTHROPIC_MODEL=qwen3.5
claude```

Isso funciona porque o Ollama implementa a compatibilidade com a Messages API da Anthropic, permitindo que ferramentas como Claude Code conversem com modelos locais pelo endpoint do Ollama. ([Ollama][3])

Um detalhe importante: a prÃ³pria documentaÃ§Ã£o atual do Ollama, na integraÃ§Ã£o com Claude Code, destaca exemplos com modelos como `qwen3.5`, `glm-5:cloud` e `kimi-k2.5:cloud`. EntÃ£o, embora vocÃª possa testar outros modelos, a experiÃªncia tende a ser melhor com modelos de cÃ³digo ou modelos explicitamente recomendados pelo Ollama para esse fluxo. 

Se der erro, os problemas mais comuns sÃ£o: Ollama nÃ£o estar rodando, o modelo ainda nÃ£o ter sido baixado, ou o Claude Code nÃ£o estar instalado no sistema. O Ollama tambÃ©m oferece um menu interativo via `ollama` no terminal e mostra integraÃ§Ãµes suportadas em â€œMoreâ€¦â€, alÃ©m da referÃªncia de CLI para `ollama launch`. 

Se quiser, eu posso te passar agora um passo a passo exato para o seu sistema: macOS, Linux ou Windows.

[1]: https://docs.ollama.com/integrations/claude-code?utm_source=chatgpt.com "Claude Code - Ollama"
[2]: https://docs.ollama.com/api/anthropic-compatibility?utm_source=chatgpt.com "Anthropic compatibility - Ollama"
[3]: https://ollama.com/blog/claude?utm_source=chatgpt.com "Claude Code with Anthropic API compatibility Â· Ollama Blog"
[4]: https://docs.ollama.com/cli?utm_source=chatgpt.com "CLI Reference - Ollama"

---

**ARCKHÉ** Â· 2026-04-07

Ollama no Claude Code

---

**ARCKHÉ** Â· 2026-04-07

https://chatgpt.com/c/69d556b5-8f20-8328-85aa-e4bd2e44191b
