# CLAUDE CODE - CCR - FREE

> TêÂ³pico 3767 êÂ· 9 mensagens êÂºteis de 26 totais

---

**ARCKHê** êÂ· 2026-03-12

https://github.com/musistudio/claude-code-router

---

**ARCKHê** êÂ· 2026-03-12

Se vocêÂª quiser usar **API Key do Claude (Anthropic)** em vez de login OAuth, o **Claude Code nêÂ£o guarda a chave em arquivo prêÂ³prio**.
Ele espera que a chave esteja em **variêÂ¡vel de ambiente**.

Ou seja: **vocêÂª coloca a chave no sistema**, nêÂ£o dentro do Claude Code.

---

# ê¢Åâ¦ Forma correta (recomendado)

Definir a variêÂ¡vel:

```export ANTHROPIC_API_KEY=sk-ant-xxxx```

Depois rodar:

```claude code```

O Claude Code automaticamente lêÂª:

```ANTHROPIC_API_KEY```

---

# ê°Å¸âÂ Onde colocar essa variêÂ¡vel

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

# ê°Å¸âÂ¦ Alternativa: usar `.env`

Se estiver em um projeto:

Arquivo:

```.env```

ConteêÂºdo:

```ANTHROPIC_API_KEY=sk-ant-xxxx```

Mas o Claude Code sêÂ³ verêÂ¡ isso se vocêÂª carregar o `.env`.

---

# ê°Å¸âÅ  Como o Claude Code encontra a chave

Fluxo interno:

```Claude Code
     ê¢â â
procura variêÂ¡vel ANTHROPIC_API_KEY
     ê¢â â
usa chave na API Anthropic
     ê¢â â
Claude model```

---

# ê°Å¸âÂ Dica de seguranêÂ§a

Nunca coloque chave em:

* cêÂ³digo
* GitHub
* README
* prints

Sempre usar:

```variêÂ¡vel de ambiente```

---

# ê°Å¸Â§Â  Exemplo completo

```export ANTHROPIC_API_KEY=sk-ant-123456
export ANTHROPIC_BASE_URL=https://api.anthropic.com

claude code```

---

ê¢Åâ¦ **Resumo simples**

Se usar **API key do Claude**, coloque em:

```ANTHROPIC_API_KEY```

como **variêÂ¡vel de ambiente do sistema**.

---

**ARCKHê** êÂ· 2026-03-12

SeguranêÂ§a das **API keys** êÂ© muito importante quando vocêÂª usa ferramentas como **Claude Code**. Vou explicar de forma simples e prêÂ¡tica. ê°Å¸âÂ

---

# ê°Å¸Â§Â  Regra principal

**Nunca coloque API keys direto no cêÂ³digo.**

Errado ê¢ÂÅ

```api_key = "sk-123456789"```

Porque:

* pode ir para GitHub
* outras pessoas podem ver
* bots roubam chaves automaticamente

---

# ê¢Åâ¦ MêÂ©todo 1 ê¢â¬â VariêÂ¡veis de ambiente (mais comum)

VocêÂª guarda a chave no sistema, nêÂ£o no cêÂ³digo.

Exemplo:

```export ANTHROPIC_API_KEY=sk-xxxx```

ou

```export OPENROUTER_API_KEY=sk-xxxx```

Depois o programa lêÂª automaticamente.

ê°Å¸âÂ Onde fica armazenado?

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

# ê°Å¸âÂ¦ MêÂ©todo 2 ê¢â¬â arquivo `.env`

Muito usado em projetos.

Arquivo:

```.env```

Exemplo:

```ANTHROPIC_API_KEY=sk-xxxx
OPENROUTER_API_KEY=sk-xxxx```

E no cêÂ³digo vocêÂª carrega:

```from dotenv import load_dotenv```

ê¢Å¡Â ê¯Â¸Â importante:

Sempre colocar no `.gitignore`

```.env```

---

# ê°Å¸âÂ MêÂ©todo 3 ê¢â¬â Secret Manager (produêÂ§êÂ£o)

Usado em servidores e empresas.

Exemplos:

* AWS Secrets Manager
* Google Secret Manager
* Hashicorp Vault
* GitHub Secrets

Fluxo:

```app ê¢â â secret manager ê¢â â API key```

Vantagens:

* criptografia
* rotaêÂ§êÂ£o de chave
* controle de acesso

---

# ê°Å¸Â§Â© Para Claude Code especificamente

O jeito mais simples êÂ© **variêÂ¡vel de ambiente**.

Exemplo:

```export ANTHROPIC_API_KEY=xxxxx
export OPENROUTER_API_KEY=xxxxx```

Se usar **Claude Code Router**:

```~/.claude-code-router/config.json```

Mas esse arquivo deve ter **permissêÂ£o privada**:

```chmod 600 ~/.claude-code-router/config.json```

---

# ê°Å¸âÅ  ComparaêÂ§êÂ£o

| mêÂ©todo            | seguranêÂ§a | uso         |
| ----------------- | --------- | ----------- |
| variêÂ¡vel ambiente | ê¢Â­Âê¢Â­Âê¢Â­Â       | CLI / local |
| .env              | ê¢Â­Âê¢Â­Â        | projetos    |
| secret manager    | ê¢Â­Âê¢Â­Âê¢Â­Âê¢Â­Â      | produêÂ§êÂ£o    |

---

# ê¢Å¡Â ê¯Â¸Â Erros comuns

Nunca faêÂ§a:

* subir `.env` no GitHub
* colocar chave em cêÂ³digo
* mandar chave em screenshot
* deixar chave em README

Bots escaneiam GitHub **em segundos**.

---

# ê°Å¸Å½Â¯ Regra simples

Use:

```local ê¢â â variêÂ¡veis ambiente
projeto ê¢â â .env
produêÂ§êÂ£o ê¢â â secret manager```

---

**ARCKHê** êÂ· 2026-03-12

USAR O CLAUDE CODE - BASICO


# ê°Å¸Â§Â  Regra bêÂ¡sica do Claude Code

Ele sempre usa **duas variêÂ¡veis**:

```API KEY
API URL```

Ou seja:

```Claude Code ê¢â â URL da API ê¢â â modelo```

---

# ê°Å¸âÂ¦ Caso 1 ê¢â¬â usar Claude (Anthropic)

VocêÂª configura:

```export ANTHROPIC_API_KEY=sua_chave
export ANTHROPIC_BASE_URL=https://api.anthropic.com```

Fluxo:

```Claude Code
     ê¢â â
Anthropic API
     ê¢â â
Claude model```

---

# ê°Å¸âÂ¦ Caso 2 ê¢â¬â usar OpenRouter

VocêÂª muda **apenas a URL e a chave**.

```export ANTHROPIC_API_KEY=sua_chave_openrouter
export ANTHROPIC_BASE_URL=https://openrouter.ai/api```

Fluxo:

```Claude Code
     ê¢â â
OpenRouter
     ê¢â â
GPT / Gemini / DeepSeek```

---

# ê°Å¸âÂ¦ Caso 3 ê¢â¬â usar Router (melhor)

Aqui o Claude Code fala com **um servidor local**.

```Claude Code
     ê¢â â
localhost router
     ê¢â â
Anthropic ou OpenRouter```

ConfiguraêÂ§êÂ£o:

```export ANTHROPIC_BASE_URL=http://localhost:3456```

E o router decide qual API usar.

---

# ê°Å¸ââ Em resumo

Claude Code sêÂ³ precisa saber:

```1ê¯Â¸Âê¢ÆÂ£ qual chave usar
2ê¯Â¸Âê¢ÆÂ£ qual URL da API usar```

Exemplo mental:

```Claude Code
   |
   | chave API
   |
   ê¢â â
API endpoint
   ê¢â â
modelo```

---

# ê¢Å¡Â¡ Regra universal

Qualquer serviêÂ§o que seja **compatêÂ­vel com API da Anthropic** funciona.

Exemplos:

* OpenRouter
* LiteLLM
* Claude Code Router
* servidores proxy

---

ê¢Åâ¦ **Resumo em uma frase**

> Para qualquer API falar com Claude Code vocêÂª sêÂ³ precisa definir **a chave da API e o endpoint da API**.

---

**ARCKHê** êÂ· 2026-03-12

VocêÂª pode **continuar usando sua assinatura do Claude normalmente** e tambêÂ©m **usar modelos do OpenRouter**, trocando com o comando `/model`.

O jeito mais limpo de fazer isso êÂ© **usar o Claude Code Router (CCR)**, porque ele permite **alternar provedores**.

---

# ê°Å¸Â§Â  Como fica o funcionamento

VocêÂª terêÂ¡ **dois provedores**:

* **Anthropic** ê¢â â usa sua assinatura Claude
* **OpenRouter** ê¢â â usa crêÂ©ditos do OpenRouter

Fluxo:

```Claude Code
     ê¢â â
Claude Code Router
     ê¢â â
ê¢âÅê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âÂ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âÂ
ê¢ââ Anthropic     ê¢ââ OpenRouter    ê¢ââ
ê¢ââ Claude models ê¢ââ outros modelosê¢ââ
ê¢ââê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âÂ´ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âË```

Assim vocêÂª pode trocar o modelo **em tempo real**.

---

# ê¢Å¡â¢ê¯Â¸Â Passo 1 ê¢â¬â instalar Claude Code Router

```brew install claude-code-router```

ou

```npm install -g claude-code-router```

---

# ê¢Å¡â¢ê¯Â¸Â Passo 2 ê¢â¬â criar API key no OpenRouter

[https://openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)

Copie a key.

---

# ê¢Å¡â¢ê¯Â¸Â Passo 3 ê¢â¬â criar config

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

# ê¢Å¡â¢ê¯Â¸Â Passo 4 ê¢â¬â ativar router

```ccr start
eval "$(ccr activate)"```

---

# ê°Å¸Å¡â¬ Passo 5 ê¢â¬â usar no Claude Code

Agora vocêÂª pode alternar modelos.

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

# ê°Å¸âÂ¥ Exemplo de workflow real

Coding pesado:

```/model claude-3-7-sonnet```

Debug rêÂ¡pido:

```/model openrouter,deepseek-chat```

ExplicaêÂ§êÂ£o barata:

```/model openrouter,gpt-4o-mini```

---

# ê°Å¸âÂ° Vantagem enorme

Claude Code fica **muito mais barato**.

Exemplo têÂ­pico:

| tarefa        | modelo        |
| ------------- | ------------- |
| arquitetura   | Claude Sonnet |
| coding grande | Claude        |
| refatoraêÂ§êÂ£o   | DeepSeek      |
| explicaêÂ§êÂ£o    | Gemini        |

VocêÂª economiza **70ê¢â¬â90%**.

---

**ARCKHê** êÂ· 2026-03-12

---

# ê°Å¸âÅ½ ComparaêÂ§êÂ£o dos 3 mêÂ©todos


# 1ê¯Â¸Âê¢ÆÂ£ MêÂ©todo oficial (OpenRouter docs)

### Como funciona

VocêÂª **sêÂ³ muda o endpoint da API**.

```export ANTHROPIC_BASE_URL=https://openrouter.ai/api
export ANTHROPIC_API_KEY=OPENROUTER_KEY```

Claude Code continua achando que estêÂ¡ falando com **Anthropic**, mas na verdade fala com **OpenRouter**.

### Fluxo

```Claude Code
     ê¢â â
OpenRouter
     ê¢â â
Modelo escolhido```

### Quando usar

ê¢Åâ¦ setup rêÂ¡pido
ê¢Åâ¦ uso pessoal
ê¢Åâ¦ testes simples

---

# 2ê¯Â¸Âê¢ÆÂ£ MêÂ©todo Hypereal (proxy)

### Como funciona

Um **proxy/roteador de API** intercepta as chamadas.

Fluxo:

```Claude Code
     ê¢â â
Proxy
     ê¢â â
OpenRouter
     ê¢â â
Modelo```

### Vantagens

* mais controle
* pode mudar comportamento da API
* pode adicionar lêÂ³gica

### Quando usar

ê¢Åâ¦ automaêÂ§êÂµes
ê¢Åâ¦ pipelines
ê¢Åâ¦ uso com agentes

---

# 3ê¯Â¸Âê¢ÆÂ£ MêÂ©todo CCR (Claude Code Router)

Esse êÂ© o **mais poderoso**.

Ele instala um **router local chamado CCR**.

Fluxo:

```Claude Code
     ê¢â â
Claude Code Router (local)
     ê¢â â
OpenRouter
     ê¢â â
Modelo```

### O router permite

* trocar modelo no comando
* fallback automêÂ¡tico
* roteamento inteligente
* mêÂºltiplos provedores

Exemplo:

```/model openrouter,deepseek/deepseek-reasoner```

### Quando usar

ê¢Åâ¦ dev avanêÂ§ado
ê¢Åâ¦ usar muitos modelos
ê¢Åâ¦ custo otimizado
ê¢Åâ¦ agentes de cêÂ³digo

---

# ê¢Å¡Â¡ DiferenêÂ§a prêÂ¡tica usando Claude Code

| SituaêÂ§êÂ£o                | Melhor mêÂ©todo      |
| ----------------------- | ------------------ |
| sêÂ³ quer usar OpenRouter | **mêÂ©todo oficial** |
| quer flexibilidade      | **proxy**          |
| quer sistema completo   | **CCR router**     |

---

# ê°Å¸Â§Â  Resumo simples

**OpenRouter docs**
ê¢â â muda endpoint (mais simples)

**Hypereal**
ê¢â â usa proxy intermediêÂ¡rio

**Bossolani**
ê¢â â usa router local completo

---

ê¢Åâ¦ **ConclusêÂ£o:**
Todos fazem o Claude Code usar outros modelos, mas o **CCR (Bossolani)** êÂ© o que transforma o Claude Code em **uma plataforma multi-modelo completa**.

---

**ARCKHê** êÂ· 2026-03-12

# ê°Å¸Â§Â  Como o Claude Code funciona normalmente

O **Claude Code CLI** conversa com a **API da Anthropic** usando **uma chave API**.

Fluxo normal:

```Claude Code
     ê¢â â
Anthropic API
     ê¢â â
Claude model (Sonnet / Opus / etc)```

Ele usa geralmente duas variêÂ¡veis de ambiente:

```ANTHROPIC_API_KEY
ANTHROPIC_BASE_URL```

Normalmente:

```ANTHROPIC_BASE_URL=https://api.anthropic.com```

---

# ê°Å¸ââ EntêÂ£o o Claude Code sempre fala com uma chave?

Sim.

Ele sempre envia algo como:

```Authorization: Bearer SUA_API_KEY```

Para o endpoint da API.

---

# ê¢Å¡â¢ê¯Â¸Â O que muda quando usamos OpenRouter

O OpenRouter cria **uma API compatêÂ­vel com Anthropic**.

EntêÂ£o vocêÂª pode fazer o Claude Code pensar que ainda estêÂ¡ falando com Anthropic.

Fluxo:

```Claude Code
     ê¢â â
OpenRouter API
     ê¢â â
modelo escolhido```

ConfiguraêÂ§êÂ£o:

```ANTHROPIC_BASE_URL=https://openrouter.ai/api
ANTHROPIC_API_KEY=OPENROUTER_KEY```

Agora:

* Claude Code manda requisiêÂ§êÂ£o
* OpenRouter recebe
* OpenRouter decide qual modelo usar

---

# ê°Å¸ââ¬ O problema disso

Se vocêÂª fizer isso, o Claude Code **nêÂ£o usa mais sua conta Claude**.

Ele passa a usar **sêÂ³ o OpenRouter**.

Por isso precisamos de algo melhor.

---

# ê°Å¸Â§Â© Como funciona o Claude Code Router (CCR)

O CCR cria **um servidor local intermediêÂ¡rio**.

Fluxo:

```Claude Code
     ê¢â â
localhost (Claude Code Router)
     ê¢â â
ê¢âÅê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âÂ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âÂ
ê¢ââ Anthropic     ê¢ââ OpenRouter    ê¢ââ
ê¢ââ Claude models ê¢ââ outros modelosê¢ââ
ê¢ââê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âÂ´ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢ââ¬ê¢âË```

O Claude Code **acha que estêÂ¡ falando com Anthropic**, mas na verdade fala com o router.

---

# ê°Å¸âÂ¡ O router decide para onde mandar

Quando vocêÂª muda modelo:

```/model claude-3-7-sonnet```

Router envia para:

```Anthropic API```

Quando vocêÂª faz:

```/model openrouter,deepseek/deepseek-reasoner```

Router envia para:

```OpenRouter API```

---

# ê°Å¸ââ EntêÂ£o existem duas chaves

No router:

```ANTHROPIC_API_KEY
OPENROUTER_API_KEY```

E ele usa a certa dependendo do modelo.

---

# ê°Å¸âÂ¦ Exemplo real de requisiêÂ§êÂ£o

Se vocêÂª usar:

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

# ê°Å¸Å½Â¯ Resumo simples

Claude Code **sempre fala com uma API**.

| situaêÂ§êÂ£o          | para quem fala                   |
| ----------------- | -------------------------------- |
| normal            | Anthropic                        |
| OpenRouter direto | OpenRouter                       |
| com router        | Router ê¢â â Anthropic ou OpenRouter |

---

**ARCKHê** êÂ· 2026-03-12

CLAUDE CODE - CCR  - FREE

---

**ARCKHê** êÂ· 2026-03-12

https://chatgpt.com/c/69b25908-0dbc-832f-8dd2-aa5e067f02ac
