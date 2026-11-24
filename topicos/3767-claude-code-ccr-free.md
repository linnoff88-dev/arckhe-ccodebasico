# CLAUDE CODE - CCR - FREE

> TÃ³pico 3767 Â· 9 mensagens Ãºteis de 26 totais

---

**ARCKHÉ** Â· 2026-03-12

https://github.com/musistudio/claude-code-router

---

**ARCKHÉ** Â· 2026-03-12

Se vocÃª quiser usar **API Key do Claude (Anthropic)** em vez de login OAuth, o **Claude Code nÃ£o guarda a chave em arquivo prÃ³prio**.
Ele espera que a chave esteja em **variÃ¡vel de ambiente**.

Ou seja: **vocÃª coloca a chave no sistema**, nÃ£o dentro do Claude Code.

---

# âœ… Forma correta (recomendado)

Definir a variÃ¡vel:

```export ANTHROPIC_API_KEY=sk-ant-xxxx```

Depois rodar:

```claude code```

O Claude Code automaticamente lÃª:

```ANTHROPIC_API_KEY```

---

# ðŸ“ Onde colocar essa variÃ¡vel

## Mac / Linux (mais comum)

Editar o arquivo do shell:

```nano ~/.zshrc```

ou

```nano ~/.bashrc```

Adicionar:

```export ANTHROPIC_API_KEY=sk-ant-xxxx```

Depois recarregar:

```source ~/.zshrc```

---

# ðŸ“¦ Alternativa: usar `.env`

Se estiver em um projeto:

Arquivo:

```.env```

ConteÃºdo:

```ANTHROPIC_API_KEY=sk-ant-xxxx```

Mas o Claude Code sÃ³ verÃ¡ isso se vocÃª carregar o `.env`.

---

# ðŸ“Š Como o Claude Code encontra a chave

Fluxo interno:

```Claude Code
     â†“
procura variÃ¡vel ANTHROPIC_API_KEY
     â†“
usa chave na API Anthropic
     â†“
Claude model```

---

# ðŸ” Dica de seguranÃ§a

Nunca coloque chave em:

* cÃ³digo
* GitHub
* README
* prints

Sempre usar:

```variÃ¡vel de ambiente```

---

# ðŸ§  Exemplo completo

```export ANTHROPIC_API_KEY=sk-ant-123456
export ANTHROPIC_BASE_URL=https://api.anthropic.com

claude code```

---

âœ… **Resumo simples**

Se usar **API key do Claude**, coloque em:

```ANTHROPIC_API_KEY```

como **variÃ¡vel de ambiente do sistema**.

---

**ARCKHÉ** Â· 2026-03-12

SeguranÃ§a das **API keys** Ã© muito importante quando vocÃª usa ferramentas como **Claude Code**. Vou explicar de forma simples e prÃ¡tica. ðŸ”

---

# ðŸ§  Regra principal

**Nunca coloque API keys direto no cÃ³digo.**

Errado âŒ

```api_key = "sk-123456789"```

Porque:

* pode ir para GitHub
* outras pessoas podem ver
* bots roubam chaves automaticamente

---

# âœ… MÃ©todo 1 â€” VariÃ¡veis de ambiente (mais comum)

VocÃª guarda a chave no sistema, nÃ£o no cÃ³digo.

Exemplo:

```export ANTHROPIC_API_KEY=sk-xxxx```

ou

```export OPENROUTER_API_KEY=sk-xxxx```

Depois o programa lÃª automaticamente.

ðŸ“ Onde fica armazenado?

Depende do sistema:

* **Linux / Mac**

  * `.bashrc`
  * `.zshrc`
  * `.profile`

Exemplo:

```nano ~/.zshrc```

Adicionar:

```export OPENROUTER_API_KEY=sk-xxxx```

---

# ðŸ“¦ MÃ©todo 2 â€” arquivo `.env`

Muito usado em projetos.

Arquivo:

```.env```

Exemplo:

```ANTHROPIC_API_KEY=sk-xxxx
OPENROUTER_API_KEY=sk-xxxx```

E no cÃ³digo vocÃª carrega:

```from dotenv import load_dotenv```

âš ï¸ importante:

Sempre colocar no `.gitignore`

```.env```

---

# ðŸ” MÃ©todo 3 â€” Secret Manager (produÃ§Ã£o)

Usado em servidores e empresas.

Exemplos:

* AWS Secrets Manager
* Google Secret Manager
* Hashicorp Vault
* GitHub Secrets

Fluxo:

```app â†’ secret manager â†’ API key```

Vantagens:

* criptografia
* rotaÃ§Ã£o de chave
* controle de acesso

---

# ðŸ§© Para Claude Code especificamente

O jeito mais simples Ã© **variÃ¡vel de ambiente**.

Exemplo:

```export ANTHROPIC_API_KEY=xxxxx
export OPENROUTER_API_KEY=xxxxx```

Se usar **Claude Code Router**:

```~/.claude-code-router/config.json```

Mas esse arquivo deve ter **permissÃ£o privada**:

```chmod 600 ~/.claude-code-router/config.json```

---

# ðŸ“Š ComparaÃ§Ã£o

| mÃ©todo            | seguranÃ§a | uso         |
| ----------------- | --------- | ----------- |
| variÃ¡vel ambiente | â­â­â­       | CLI / local |
| .env              | â­â­        | projetos    |
| secret manager    | â­â­â­â­      | produÃ§Ã£o    |

---

# âš ï¸ Erros comuns

Nunca faÃ§a:

* subir `.env` no GitHub
* colocar chave em cÃ³digo
* mandar chave em screenshot
* deixar chave em README

Bots escaneiam GitHub **em segundos**.

---

# ðŸŽ¯ Regra simples

Use:

```local â†’ variÃ¡veis ambiente
projeto â†’ .env
produÃ§Ã£o â†’ secret manager```

---

**ARCKHÉ** Â· 2026-03-12

USAR O CLAUDE CODE - BASICO


# ðŸ§  Regra bÃ¡sica do Claude Code

Ele sempre usa **duas variÃ¡veis**:

```API KEY
API URL```

Ou seja:

```Claude Code â†’ URL da API â†’ modelo```

---

# ðŸ“¦ Caso 1 â€” usar Claude (Anthropic)

VocÃª configura:

```export ANTHROPIC_API_KEY=sua_chave
export ANTHROPIC_BASE_URL=https://api.anthropic.com```

Fluxo:

```Claude Code
     â†“
Anthropic API
     â†“
Claude model```

---

# ðŸ“¦ Caso 2 â€” usar OpenRouter

VocÃª muda **apenas a URL e a chave**.

```export ANTHROPIC_API_KEY=sua_chave_openrouter
export ANTHROPIC_BASE_URL=https://openrouter.ai/api```

Fluxo:

```Claude Code
     â†“
OpenRouter
     â†“
GPT / Gemini / DeepSeek```

---

# ðŸ“¦ Caso 3 â€” usar Router (melhor)

Aqui o Claude Code fala com **um servidor local**.

```Claude Code
     â†“
localhost router
     â†“
Anthropic ou OpenRouter```

ConfiguraÃ§Ã£o:

```export ANTHROPIC_BASE_URL=http://localhost:3456```

E o router decide qual API usar.

---

# ðŸ”‘ Em resumo

Claude Code sÃ³ precisa saber:

```1ï¸âƒ£ qual chave usar
2ï¸âƒ£ qual URL da API usar```

Exemplo mental:

```Claude Code
   |
   | chave API
   |
   â†“
API endpoint
   â†“
modelo```

---

# âš¡ Regra universal

Qualquer serviÃ§o que seja **compatÃ­vel com API da Anthropic** funciona.

Exemplos:

* OpenRouter
* LiteLLM
* Claude Code Router
* servidores proxy

---

âœ… **Resumo em uma frase**

> Para qualquer API falar com Claude Code vocÃª sÃ³ precisa definir **a chave da API e o endpoint da API**.

---

**ARCKHÉ** Â· 2026-03-12

VocÃª pode **continuar usando sua assinatura do Claude normalmente** e tambÃ©m **usar modelos do OpenRouter**, trocando com o comando `/model`.

O jeito mais limpo de fazer isso Ã© **usar o Claude Code Router (CCR)**, porque ele permite **alternar provedores**.

---

# ðŸ§  Como fica o funcionamento

VocÃª terÃ¡ **dois provedores**:

* **Anthropic** â†’ usa sua assinatura Claude
* **OpenRouter** â†’ usa crÃ©ditos do OpenRouter

Fluxo:

```Claude Code
     â†“
Claude Code Router
     â†“
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Anthropic     â”‚ OpenRouter    â”‚
â”‚ Claude models â”‚ outros modelosâ”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜```

Assim vocÃª pode trocar o modelo **em tempo real**.

---

# âš™ï¸ Passo 1 â€” instalar Claude Code Router

```brew install claude-code-router```

ou

```npm install -g claude-code-router```

---

# âš™ï¸ Passo 2 â€” criar API key no OpenRouter

[https://openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)

Copie a key.

---

# âš™ï¸ Passo 3 â€” criar config

Arquivo:

```~/.claude-code-router/config.json```

Exemplo:

```{
  "providers": {
    "anthropic": {
      "api_key": "ANTHROPIC_API_KEY"
    },
    "openrouter": {
      "api_key": "OPENROUTER_API_KEY",
      "base_url": "https://openrouter.ai/api/v1"
    }
  }
}```

---

# âš™ï¸ Passo 4 â€” ativar router

```ccr start
eval "$(ccr activate)"```

---

# ðŸš€ Passo 5 â€” usar no Claude Code

Agora vocÃª pode alternar modelos.

### Claude (sua assinatura)

```/model claude-3-7-sonnet```

ou

```/model claude-3-opus```

---

### Modelos do OpenRouter

Exemplo:

```/model openrouter,deepseek/deepseek-reasoner```

ou

```/model openrouter,google/gemini-2.0-flash```

ou

```/model openrouter,meta-llama/llama-3.3-70b```

---

# ðŸ”¥ Exemplo de workflow real

Coding pesado:

```/model claude-3-7-sonnet```

Debug rÃ¡pido:

```/model openrouter,deepseek-chat```

ExplicaÃ§Ã£o barata:

```/model openrouter,gpt-4o-mini```

---

# ðŸ’° Vantagem enorme

Claude Code fica **muito mais barato**.

Exemplo tÃ­pico:

| tarefa        | modelo        |
| ------------- | ------------- |
| arquitetura   | Claude Sonnet |
| coding grande | Claude        |
| refatoraÃ§Ã£o   | DeepSeek      |
| explicaÃ§Ã£o    | Gemini        |

VocÃª economiza **70â€“90%**.

---

**ARCKHÉ** Â· 2026-03-12

---

# ðŸ”Ž ComparaÃ§Ã£o dos 3 mÃ©todos


# 1ï¸âƒ£ MÃ©todo oficial (OpenRouter docs)

### Como funciona

VocÃª **sÃ³ muda o endpoint da API**.

```export ANTHROPIC_BASE_URL=https://openrouter.ai/api
export ANTHROPIC_API_KEY=OPENROUTER_KEY```

Claude Code continua achando que estÃ¡ falando com **Anthropic**, mas na verdade fala com **OpenRouter**.

### Fluxo

```Claude Code
     â†“
OpenRouter
     â†“
Modelo escolhido```

### Quando usar

âœ… setup rÃ¡pido
âœ… uso pessoal
âœ… testes simples

---

# 2ï¸âƒ£ MÃ©todo Hypereal (proxy)

### Como funciona

Um **proxy/roteador de API** intercepta as chamadas.

Fluxo:

```Claude Code
     â†“
Proxy
     â†“
OpenRouter
     â†“
Modelo```

### Vantagens

* mais controle
* pode mudar comportamento da API
* pode adicionar lÃ³gica

### Quando usar

âœ… automaÃ§Ãµes
âœ… pipelines
âœ… uso com agentes

---

# 3ï¸âƒ£ MÃ©todo CCR (Claude Code Router)

Esse Ã© o **mais poderoso**.

Ele instala um **router local chamado CCR**.

Fluxo:

```Claude Code
     â†“
Claude Code Router (local)
     â†“
OpenRouter
     â†“
Modelo```

### O router permite

* trocar modelo no comando
* fallback automÃ¡tico
* roteamento inteligente
* mÃºltiplos provedores

Exemplo:

```/model openrouter,deepseek/deepseek-reasoner```

### Quando usar

âœ… dev avanÃ§ado
âœ… usar muitos modelos
âœ… custo otimizado
âœ… agentes de cÃ³digo

---

# âš¡ DiferenÃ§a prÃ¡tica usando Claude Code

| SituaÃ§Ã£o                | Melhor mÃ©todo      |
| ----------------------- | ------------------ |
| sÃ³ quer usar OpenRouter | **mÃ©todo oficial** |
| quer flexibilidade      | **proxy**          |
| quer sistema completo   | **CCR router**     |

---

# ðŸ§  Resumo simples

**OpenRouter docs**
â†’ muda endpoint (mais simples)

**Hypereal**
â†’ usa proxy intermediÃ¡rio

**Bossolani**
â†’ usa router local completo

---

âœ… **ConclusÃ£o:**
Todos fazem o Claude Code usar outros modelos, mas o **CCR (Bossolani)** Ã© o que transforma o Claude Code em **uma plataforma multi-modelo completa**.

---

**ARCKHÉ** Â· 2026-03-12

# ðŸ§  Como o Claude Code funciona normalmente

O **Claude Code CLI** conversa com a **API da Anthropic** usando **uma chave API**.

Fluxo normal:

```Claude Code
     â†“
Anthropic API
     â†“
Claude model (Sonnet / Opus / etc)```

Ele usa geralmente duas variÃ¡veis de ambiente:

```ANTHROPIC_API_KEY
ANTHROPIC_BASE_URL```

Normalmente:

```ANTHROPIC_BASE_URL=https://api.anthropic.com```

---

# ðŸ”‘ EntÃ£o o Claude Code sempre fala com uma chave?

Sim.

Ele sempre envia algo como:

```Authorization: Bearer SUA_API_KEY```

Para o endpoint da API.

---

# âš™ï¸ O que muda quando usamos OpenRouter

O OpenRouter cria **uma API compatÃ­vel com Anthropic**.

EntÃ£o vocÃª pode fazer o Claude Code pensar que ainda estÃ¡ falando com Anthropic.

Fluxo:

```Claude Code
     â†“
OpenRouter API
     â†“
modelo escolhido```

ConfiguraÃ§Ã£o:

```ANTHROPIC_BASE_URL=https://openrouter.ai/api
ANTHROPIC_API_KEY=OPENROUTER_KEY```

Agora:

* Claude Code manda requisiÃ§Ã£o
* OpenRouter recebe
* OpenRouter decide qual modelo usar

---

# ðŸ”€ O problema disso

Se vocÃª fizer isso, o Claude Code **nÃ£o usa mais sua conta Claude**.

Ele passa a usar **sÃ³ o OpenRouter**.

Por isso precisamos de algo melhor.

---

# ðŸ§© Como funciona o Claude Code Router (CCR)

O CCR cria **um servidor local intermediÃ¡rio**.

Fluxo:

```Claude Code
     â†“
localhost (Claude Code Router)
     â†“
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Anthropic     â”‚ OpenRouter    â”‚
â”‚ Claude models â”‚ outros modelosâ”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜```

O Claude Code **acha que estÃ¡ falando com Anthropic**, mas na verdade fala com o router.

---

# ðŸ“¡ O router decide para onde mandar

Quando vocÃª muda modelo:

```/model claude-3-7-sonnet```

Router envia para:

```Anthropic API```

Quando vocÃª faz:

```/model openrouter,deepseek/deepseek-reasoner```

Router envia para:

```OpenRouter API```

---

# ðŸ”‘ EntÃ£o existem duas chaves

No router:

```ANTHROPIC_API_KEY
OPENROUTER_API_KEY```

E ele usa a certa dependendo do modelo.

---

# ðŸ“¦ Exemplo real de requisiÃ§Ã£o

Se vocÃª usar:

```/model claude-3-7-sonnet```

router faz:

```POST api.anthropic.com
Authorization: ANTHROPIC_API_KEY```

---

Se usar:

```/model openrouter,deepseek```

router faz:

```POST openrouter.ai/api
Authorization: OPENROUTER_API_KEY```

---

# ðŸŽ¯ Resumo simples

Claude Code **sempre fala com uma API**.

| situaÃ§Ã£o          | para quem fala                   |
| ----------------- | -------------------------------- |
| normal            | Anthropic                        |
| OpenRouter direto | OpenRouter                       |
| com router        | Router â†’ Anthropic ou OpenRouter |

---

**ARCKHÉ** Â· 2026-03-12

CLAUDE CODE - CCR  - FREE

---

**ARCKHÉ** Â· 2026-03-12

https://chatgpt.com/c/69b25908-0dbc-832f-8dd2-aa5e067f02ac
