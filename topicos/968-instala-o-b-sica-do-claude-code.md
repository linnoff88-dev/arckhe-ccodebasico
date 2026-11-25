# InstalaêÂ§êÂ£o BêÂ¡sica do Claude Code

> TêÂ³pico 968 êÂ· 19 mensagens êÂºteis de 46 totais

---

**ARCKHê** êÂ· 2026-05-15

https://claude-agent-2.vercel.app/

---

**ARCKHê** êÂ· 2026-04-06

# ê°Å¸Â§Â© ORDEM CERTA pra instalar Claude Code no Windows

## ê¢Åâ¦ 1. Instalar o Git (IMPORTANTE)

ê°Å¸ââ° [https://git-scm.com/download/win](https://git-scm.com/download/win)

* Instala tudo padrêÂ£o (Next ê¢â â Next)
* Isso instala o **Git Bash**, que o Claude precisa

---

## ê¢Åâ¦ 2. Instalar o Node.js

ê°Å¸ââ° [https://nodejs.org](https://nodejs.org/)

* Baixa a versêÂ£o **LTS**
* Instala normal

---

## ê¢Åâ¦ 3. Testar Node

Abra o terminal e roda:

```node -v
npm -v```

Se aparecer versêÂ£o ê¢â â ok ê¢Åâ¦

---

## ê¢Åâ¦ 4. Instalar o Claude Code

No terminal:

```npm install -g @anthropic-ai/claude-code```

--- Se vc tem assinatura usa o OAuth

## ê¢Åâ¦ 5. Configurar a API Key

No PowerShell:

```setx ANTHROPIC_API_KEY "SUA_CHAVE_AQUI"```

(Depois fecha e abre o terminal)

---

## ê¢Åâ¦ 6. Testar o Claude

```claude```

---

## ê¢Å¡Â ê¯Â¸Â 7. Se aparecer erro do Git Bash

SêÂ³ roda isso:

```setx CLAUDE_CODE_GIT_BASH_PATH "C:\Program Files\Git\bin\bash.exe"```

Reabre o terminal e testa de novo.

---

# ê°Å¸âÂ» (Opcional, mas MUITO recomendado)

## Instalar VS Code

ê°Å¸ââ° [https://code.visualstudio.com/](https://code.visualstudio.com/)

---

# ê°Å¸Â§Â  RESUMO RêÂPIDO

Ordem êÂ©:

1. Git ê¢Åâ¦
2. Node.js ê¢Åâ¦
3. Claude Code ê¢Åâ¦
4. API Key ê¢Åâ¦
5. Testar ê¢Åâ¦

---

**Tiza** êÂ· 2026-02-21

https://www.youtube.com/live/oR7vkdgnPus?si=rIoWhKCTMOVmI43n

---

**ARCKHê** êÂ· 2026-02-07

linux

sudo npm install -g @anthropic-ai/claude-code@latest

---

**ARCKHê** êÂ· 2026-02-07

npm install -g @anthropic-ai/claude-code@latest

---

**ARCKHê** êÂ· 2026-02-07

**claude --model "opus[1m]"**

---

**ARCKHê** êÂ· 2026-01-31

Guia para o Claude Code fazer manutencao no N8N Docker inclusive

---

**ARCKHê** êÂ· 2025-11-17

https://claudecode.io/install

---

**ARCKHê** êÂ· 2025-11-17

no Linux

sudo apt update && sudo apt upgrade -y
sudo apt install -y nodejs
# Verifique:
node --version
npm --version
npm install -g @anthropic-ai/claude-code
claude

---

**ARCKHê** êÂ· 2025-09-15

Quando vocêÂª roda `claude-code init`, ele cria uma **pasta oculta `.claude-code`** dentro do diretêÂ³rio onde vocêÂª estêÂ¡.

A estrutura bêÂ¡sica costuma ser algo assim (pode variar conforme a versêÂ£o):

```.claude-code/
ê¢ââ
ê¢âÅê¢ââ¬ê¢ââ¬ config.json        ê¢â â Arquivo de configuraêÂ§êÂ£o principal do workspace
ê¢âÅê¢ââ¬ê¢ââ¬ history.json       ê¢â â HistêÂ³rico das interaêÂ§êÂµes no projeto
ê¢âÅê¢ââ¬ê¢ââ¬ state.json         ê¢â â Estado atual da sessêÂ£o (contexto, arquivos em uso)
ê¢ââê¢ââ¬ê¢ââ¬ logs/              ê¢â â Pasta com registros locais```

---

## O que cada arquivo faz

* c**onfig.json
**  Guarda informaêÂ§êÂµes de configuraêÂ§êÂ£o do workspace: permissêÂµes, preferêÂªncias e metadados do projeto.

* h**istory.json
**  MantêÂ©m um histêÂ³rico das conversas e aêÂ§êÂµes feitas dentro daquele workspace (ajuda a retomar contexto depois).

* s**tate.json
**  Armazena o estado atual da sessêÂ£o (ex.: arquivos abertos, êÂºltimo comando rodado).

* l**ogs/
**  Pode conter registros detalhados de operaêÂ§êÂµes (depende da versêÂ£o e se o log estêÂ¡ ativado).

---

## Importante

* Esses arquivos n**êÂ£o interferem em outros workspaces.**
* Se vocêÂª apagar a pasta .`claude-code,` o Claude Code perde o histêÂ³rico/configuraêÂ§êÂ£o daquele projeto, mas nada acontece com seus arquivos de cêÂ³digo ê¢â¬â sêÂ³ precisa rodar c`laude-code init `de novo para recriar.

---

---

**ARCKHê** êÂ· 2025-09-15

No momento em que vocêÂª inicializa o Claude Code dentro de uma pasta com o comando:

```claude-code init```

---

## O que ele cria

* Um diretêÂ³rio oculto chamado .`claude-code `dentro da pasta onde vocêÂª rodou o comando.
* Dentro dele ficam arquivos de configuraêÂ§êÂ£o e histêÂ³rico local daquele w**orkspace.**
* Ele sêÂ³ cria esses arquivos no d**iretêÂ³rio onde vocêÂª roda o `init` **ê¢â¬â nunca espalha pelo sistema todo.

---

## Quando ele cria

1. VocêÂª entra numa pasta (exemplo):

    ```  cd C:\Users\Nei\projetos\site
   
```2. Roda:

     ``` claude-code init
   
3```. Nesse momento ele cria o .cl`aude-code na` pasta sit`e.
 `  Essa pasta êÂ© invisêÂ­vel no Windows Explorer por padrêÂ£o (porque comeêÂ§a com `.`), mas vocêÂª pode ver se habilitar ê¢â¬Åmostrar arquivos ocultosê¢â¬Â.

---

## ObservaêÂ§êÂµes

* Cada pasta que vocêÂª inicializar terêÂ¡ o seu .cl**aude-code pr**êÂ³prio.
* Se vocêÂª nunca rodar ini`t, e`le nêÂ£o cria nada.
* Mesmo que vocêÂª apague esse diretêÂ³rio oculto, dêÂ¡ pra rodar cla`ude-code init de` novo e recriar.

---

**ARCKHê** êÂ· 2025-09-15

O **WSL** significa **Windows Subsystem for Linux**.

Ele êÂ© um recurso do Windows que permite vocêÂª **rodar um sistema Linux dentro do Windows**, sem precisar de mêÂ¡quina virtual ou dual boot.

---

## Explicando simples

* Normal: vocêÂª teria que instalar o Linux separado em outra partiêÂ§êÂ£o ou em uma mêÂ¡quina virtual.
* Com o **WSL**, vocêÂª abre um terminal no Windows e jêÂ¡ estêÂ¡ dentro do Linux.
* êâ° como se o Linux rodasse ê¢â¬Ådentroê¢â¬Â do Windows, integrado, rêÂ¡pido e leve.

---

## Para que serve

* Rodar comandos Linux direto no Windows.
* Usar ferramentas e bibliotecas que sêÂ³ existem no Linux.
* Desenvolver programas que precisam de ambiente Linux (servidores, Node.js, Python, Docker etc).

---

## Exemplo

No Windows PowerShell vocêÂª digita:

`wsl`

E o Windows abre um terminal Linux (Ubuntu, Debian, Fedora, etc).

Dentro dele vocêÂª pode rodar:

l```s
pwd
sudo apt update
```
Tudo igual a um Linux de verdade.

---

## InstalaêÂ§êÂ£o rêÂ¡pida

Se vocêÂª tem Windows 10/11 atualizado:

ws```l --install

```Depois reinicia o PC, e o Windows instala automaticamente o Ubu**ntu co**mo padrêÂ£o.

---

**ARCKHê** êÂ· 2025-09-15

Vou resumir de forma direta e simples como instalar o **Claude Code** em diferentes sistemas operacionais.

---

## Windows

PrêÂ©-requisito: jêÂ¡ ter **Node.js + npm** instalado.
No PowerShell:

```npm install -g claude-code
claude-code login```

Cole sua A**PI key da Anthropic **quando pedir.

---

## macOS

1. Instale Node.js (via s[ite oficial ](https://nodejs.org/)ou Homebrew: `brew install node`).
2. No terminal:

n```pm install -g claude-code
claude-code login
```
---

## Linux (Ubuntu/Debian)

1. Instale Node.js:

su```do apt update
sudo apt install nodejs npm -y

```(ou use nvm para versêÂµes mais novas).
2\. Depois:

npm``` install -g claude-code
claude-code login

-```--

## WSL (Windows Subsystem for Linux)

1. Instale o WSL no Windows:

wsl ```--install

(p```recisa reiniciar).
2\. Entre no WSL (`wsl` no PowerShell).
3\. Dentro do WSL, siga os mesmos passos do Linux:

sudo ```apt update
sudo apt install nodejs npm -y
npm install -g claude-code
claude-code login

---```

Resumindo:

* Windows ê¢â â npm in`stall -g claude-code
* mac`OS ê¢â â igual ao Windows, sêÂ³ precisa ter Node.
* Linux/WSL ê¢â â instale Node e depois o mesmo comando.

---

**ARCKHê** êÂ· 2025-09-15

se o claude-code init nao funcionar teste so claude init

---

**ARCKHê** êÂ· 2025-09-15

No Claude Code, vocêÂª pode ter quantos **workspaces** quiser na mesma mêÂ¡quina, porque cada um fica associado a uma **pasta diferente**.

---

## Como funciona

1. **Cada pasta = 1 workspace**
   O Claude Code nêÂ£o mistura os projetos. Se vocêÂª rodar `claude-code init` dentro de uma pasta, ele sêÂ³ vai trabalhar ali.

2. **SeparaêÂ§êÂ£o automêÂ¡tica**
   Ele cria arquivos de configuraêÂ§êÂ£o locais (como `.claude-code/`) dentro da pasta. Isso garante que o histêÂ³rico, contexto e permissêÂµes sejam separados.

3. **MêÂºltiplos workspaces na mesma mêÂ¡quina**
   VocêÂª pode ter, por exemplo:

   `   C:\Users\Nei\projetos\site-pessoal
   C:\Users\Nei\projetos\app-mobile
   C:\Users\Nei\projetos\api-backend
   `

   Em cada pasta, vocêÂª roda:

    `  claude-code init
   
`
   e pronto, cada uma vira um workspace independente.

---

## Passo a passo para ter vêÂ¡rios workspaces

1. Crie uma nova pasta para cada projeto:

     ``` mkdir site-pessoal
   mkdir app-mobile
   mkdir api-backend
   
2```. Entre em uma pasta de cada vez e inicialize:

      `cd site-pessoal
   claude-code init
   

 `  Repita isso nas outras pastas.
3. Sempre que quiser voltar a trabalhar em um projeto, entre na pasta e rode:

      c`laude-code chat
   

--`-

## Dica

Se vocêÂª quiser abrir** dois workspaces ao mesmo tempo, pod**e:

* Abrir dois terminais diferentes (um em cada pasta).
* O Claude Code vai manter o contexto separado em cada janela.

---

**ARCKHê** êÂ· 2025-09-15

O **workspace** no Claude Code êÂ© como uma ê¢â¬Åpasta de trabalhoê¢â¬Â onde ele vai atuar.

Pensa assim:

* Se vocêÂª sêÂ³ digitar `claude-code chat`, ele conversa de forma solta, sem saber nada dos seus arquivos.
* Mas quando vocêÂª roda `claude-code init` dentro de uma pasta do seu PC, ele cria um **workspace** nessa pasta.

Esse workspace significa que:

1. O Claude Code passa a conhecer os arquivos desse diretêÂ³rio (cêÂ³digo, docs, configs).
2. Ele pode **ler, editar e sugerir mudanêÂ§as** nos arquivos.
3. Ele guarda **um histêÂ³rico local** das interaêÂ§êÂµes, para manter o contexto daquele projeto.

---

### Exemplo prêÂ¡tico

* VocêÂª cria uma pasta para seu projeto:

  ```  mkdir meu-projeto
  cd meu-projeto
  ```
* Depois inicializa:

   ` claude-code init
  
`* Agora, se vocêÂª rodar:

    `claude-code chat
  

`  Ele vai conversar jêÂ¡ ê¢â¬Ådentro do projetoê¢â¬Â, podendo abrir e modificar arquivos da pasta meu`-projeto.

`---

### Em resumo

Um wor**kspace êÂ©:**

* Um con**texto de projeto.
*** Onde o Claude Code entende seus arquivos e ajuda vocêÂª a pro**gramar, editar, ou documentar de**ntro daquela pasta.
* VocêÂª pode ter vêÂ¡rios workspaces diferentes (um por projeto).

---

---

**ARCKHê** êÂ· 2025-09-15

Instalar o **Claude Code** no Windows agora que jêÂ¡ tem o Node.js.

---

## 1. PrêÂ©-requisitos

VocêÂª jêÂ¡ tem o **Node.js** instalado. Isso jêÂ¡ inclui o **npm** (gerenciador de pacotes do Node).
Para conferir, abra o **PowerShell** e digite:

```node -v
npm -v```

Se aparecer as versêÂµes, estêÂ¡ tudo certo.

---

## 2. Instalar o Claude Code CLI

No terminal (PowerShell ou Prompt de Comando), rode:

n`pm install -g claude-code

OU

`npm install -g @anthropic-ai/claude-code 

Esse comando instala a li**nha de comando do Claude Code d**e forma global no Windows.

---

## 3. Configurar o Claude Code

Depois de instalar, vocêÂª precisa configurar sua AP**I Key da Anthropic (**Claude).
No mesmo terminal:

cl`aude-code login

`Ele vai pedir sua API** Key.

*** Se ainda nêÂ£o tem, vocêÂª cria uma conta na Anthropic (htt[ps://console.anthropic.com/).
](https://console.anthropic.com/)* LêÂ¡ no Das**hboard ê¢â â API Keys, g**ere sua chave.
* Copie e cole no terminal quando ele pedir.

---

## 4. Testar se estêÂ¡ funcionando

Rode:

cla`ude-code --help

o`u

clau`de-code chat

Is`so deve abrir o prompt de conversa direto no terminal.

---

## 5. (Opcional) Usar junto com pastas/projetos

VocêÂª pode iniciar um workspace dentro de um projeto:

claud`e-code init

Iss`o permite o Claude Code acessar seus arquivos e ajudar direto no seu cêÂ³digo.

---

**ARCKHê** êÂ· 2025-09-15

InstalaêÂ§êÂ£o BêÂ¡sica do Claude Code

---

**ARCKHê** êÂ· 2025-09-15

https://chatgpt.com/c/68c89c68-b998-8323-a133-af15b73025f4
