# Claude Code - Permissoes

> TêÂ³pico 4678 êÂ· 5 mensagens êÂºteis de 17 totais

---

**ARCKHê** êÂ· 2026-04-05

# ê°Å¸Â§Â  ê°Å¸âÂ¥ Modo 3 ê¢â¬â Hooks (controle total)

Aqui vocêÂª nêÂ£o usa sêÂ³ regras fixasê¢â¬Â¦
ê°Å¸ââ° vocêÂª cria **lêÂ³gica inteligente** pra decidir o que pode ou nêÂ£o

---

# ê°Å¸âÂ Estrutura

Crie:

```.claude/hooks/protect-system.sh```

---

# ê°Å¸Â§Â¾ Exemplo de script (bloqueio inteligente)

```#!/bin/bash

cmd="$1"

# Bloquear remoêÂ§êÂ£o de diretêÂ³rios
if [[ "$cmd" == *"rm -rf"* ]]; then
  echo "ê¢ÂÅ Bloqueado: tentativa de deletar diretêÂ³rio"
  exit 2
fi

# Bloquear qualquer rm
if [[ "$cmd" == rm* ]]; then
  echo "ê¢ÂÅ Bloqueado: comando rm nêÂ£o permitido"
  exit 2
fi

# Permitir o resto
exit 0```

---

# ê°Å¸ââ Conectar no settings.json

```{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": ".claude/hooks/protect-system.sh"
          }
        ]
      }
    ]
  }
}```

---

# ê°Å¸âÂ Como funciona na prêÂ¡tica

### Claude tenta:

```rm -rf projeto```

ê°Å¸ââ° Hook intercepta ê¢â â bloqueia antes de executar

---

### Claude tenta:

```ls -la```

ê°Å¸ââ° Hook deixa passar

---

# ê°Å¸Â§Â  Por que isso êÂ© MUITO poderoso

VocêÂª pode fazer coisas que os outros modos nêÂ£o fazem:

---

## ê°Å¸ââ Bloquear sêÂ³ pastas crêÂ­ticas

```if [[ "$cmd" == *"/etc"* ]]; then
  echo "ê¢ÂÅ êÂrea protegida"
  exit 2
fi```

---

## ê°Å¸âÂ¤ Permitir sêÂ³ certos caminhos

```if [[ "$cmd" == *"/meu-projeto"* ]]; then
  exit 0
else
  echo "ê¢ÂÅ Fora do escopo"
  exit 2
fi```

---

## ê°Å¸Â§Â¾ Logar tudo

```echo "$(date) - $cmd" >> logs.txt```

---

## ê¢Å¡Â ê¯Â¸Â Bloquear sudo

```if [[ "$cmd" == *"sudo"* ]]; then
  echo "ê¢ÂÅ sudo proibido"
  exit 2
fi```

---

# ê¢Å¡Â ê¯Â¸Â Regra importante

ê°Å¸ââ° `exit 2` = bloqueia
ê°Å¸ââ° `exit 0` = permite

---

# ê°Å¸Â§Â± DiferenêÂ§a dos 3 modos

| Modo        | NêÂ­vel          |
| ----------- | -------------- |
| 1 (deny)    | bêÂ¡sico         |
| 2 (dontAsk) | seguro         |
| 3 (hooks)   | controle total |

---

# ê°Å¸âÂ¡ Quando usar hooks

Use quando vocêÂª quer:

* regras dinêÂ¢micas
* seguranêÂ§a por contexto
* proteêÂ§êÂ£o avanêÂ§ada de sistema
* auditoria (logs)

---

# ê°Å¸Â§Â¾ Resumo direto

Modo 3 = vocêÂª vira o ê¢â¬Åfirewallê¢â¬Â do Claude

ê¢Åâ intercepta tudo
ê¢Åâ analisa o comando
ê¢Åâ decide permitir ou bloquear

--

---

**ARCKHê** êÂ· 2026-04-05

**Modo 2: Modo de permissêÂ£o (defaultMode)** ê°Å¸ââ¡

---

# ê°Å¸ââ ê°Å¸Â§Â± Modo 2 ê¢â¬â ê¢â¬ÅTravar tudo por padrêÂ£oê¢â¬Â

Aqui a lêÂ³gica muda completamente:

ê°Å¸ââ° Em vez de bloquear alguns comandosê¢â¬Â¦
ê°Å¸ââ° vocêÂª **bloqueia TUDO** e sêÂ³ libera o que quiser

---

# ê°Å¸âÂ Exemplo bêÂ¡sico

```{
  "defaultMode": "dontAsk",
  "permissions": {
    "allow": [
      "Bash(ls *)",
      "Bash(cat *)"
    ]
  }
}```

---

# ê°Å¸âÂ O que isso significa

## ê°Å¸Å¡Â« Tudo bloqueado por padrêÂ£o:

* `rm`
* `git`
* `npm`
* qualquer comando

## ê¢Åâ¦ SêÂ³ funciona o que estêÂ¡ em `allow`:

* `ls`
* `cat`

---

# ê°Å¸âÂ¥ Exemplo real

### Se o Claude tentar:

```rm -rf projeto```

ê°Å¸ââ° Resultado:

```ê¢ÂÅ Bloqueado (nêÂ£o estêÂ¡ no allow)```

---

### Se tentar:

```git status```

ê°Å¸ââ° Resultado:

```ê¢ÂÅ Bloqueado```

---

### Se tentar:

```ls -la```

ê°Å¸ââ° Resultado:

```ê¢Åâ¦ Executa```

---

# ê°Å¸Â§Â  DiferenêÂ§a do Modo 1 vs Modo 2

| Modo             | Como funciona                      |
| ---------------- | ---------------------------------- |
| Modo 1 (deny)    | Bloqueia sêÂ³ o que vocêÂª lista       |
| Modo 2 (dontAsk) | Bloqueia tudo e libera manualmente |

ê°Å¸ââ° Modo 2 = MUITO mais seguro

---

# ê°Å¸âºÂ¡ê¯Â¸Â Exemplo mais realista (uso prêÂ¡tico)

```{
  "defaultMode": "dontAsk",
  "permissions": {
    "allow": [
      "Bash(ls *)",
      "Bash(cat *)",
      "Bash(git status)",
      "Bash(git diff)"
    ]
  }
}```

ê°Å¸ââ° Aqui vocêÂª permite:

* leitura de arquivos
* inspeêÂ§êÂ£o do git

ê°Å¸ââ° Mas NêÆO permite:

* deletar
* modificar
* instalar coisas

---

# ê¢Å¡Â ê¯Â¸Â Pegadinha importante

Se vocêÂª esquecer de colocar algo no `allow`:

ê°Å¸ââ° o Claude NêÆO consegue usar

Isso inclui coisas bêÂ¡sicas tipo:

* `pwd`
* `echo`
* etc.

---

# ê°Å¸âÂ¡ Resumo direto

Modo 2 (`dontAsk`):

* ê°Å¸ââ bloqueia tudo por padrêÂ£o
* ê¢Åâ¦ sêÂ³ roda o que vocêÂª liberar
* ê°Å¸âºÂ¡ê¯Â¸Â êÂ© o mais seguro possêÂ­vel

---

**ARCKHê** êÂ· 2026-04-05

**Modo 1 (Regras de permissêÂ£o)** com um exemplo real e claro ê°Å¸ââ¡

---

# ê°Å¸Â§Â± ê°Å¸âÂ Exemplo completo ê¢â¬â `settings.json`

Crie o arquivo:

```.claude/settings.json```

E coloque:

```{
  "permissions": {
    "allow": [
      "Bash(ls *)",
      "Bash(cat *)"
    ],
    "deny": [
      "Bash(rm *)",
      "Bash(rm -*)",
      "Bash(rmdir *)",
      "Bash(dd *)",
      "Bash(mkfs*)"
    ]
  }
}```

---

# ê°Å¸âÂ O que isso faz na prêÂ¡tica

## ê¢Åâ¦ Permitido:

* `ls` ê¢â â listar arquivos
* `cat` ê¢â â ler arquivos

## ê¢ÂÅ Bloqueado:

* `rm` ê¢â â apagar arquivos
* `rm -rf` ê¢â â apagar diretêÂ³rios
* `rmdir` ê¢â â remover pastas
* `dd`, `mkfs` ê¢â â comandos perigosos

---

# ê°Å¸âÂ¥ Exemplo real de comportamento

### Se o Claude tentar:

```rm -rf /projeto```

ê°Å¸ââ° Resultado:

```ê¢ÂÅ Bloqueado pelas regras de permissêÂ£o```

---

### Se tentar:

```ls -la```

ê°Å¸ââ° Resultado:

```ê¢Åâ¦ Executa normalmente```

---

# ê°Å¸Â§Â  Dica importante (muito usada)

VocêÂª pode ser ainda mais especêÂ­fico:

```{
  "permissions": {
    "deny": [
      "Bash(rm -rf /)",
      "Bash(rm -rf ~)",
      "Bash(rm -rf /home/*)"
    ]
  }
}```

ê°Å¸ââ° Isso protege êÂ¡reas crêÂ­ticas do sistema

---

# ê¢Å¡Â ê¯Â¸Â Ordem de prioridade

* `deny` SEMPRE vence
* mesmo que esteja em `allow`

---

# ê°Å¸âÂ¡ VersêÂ£o mêÂ­nima (sêÂ³ pra bloquear delete)

Se quiser algo simples:

```{
  "permissions": {
    "deny": [
      "Bash(rm *)",
      "Bash(rmdir *)"
    ]
  }
}```

---

# ê°Å¸Â§Â¾ Resumo

Modo 1 = **regras diretas no settings.json**

VocêÂª define:

* o que pode (`allow`)
* o que nunca pode (`deny`)

ê°Å¸ââ° êâ° o jeito mais simples e direto de proteger

---

**ARCKHê** êÂ· 2026-04-05

Arquivo de config no Claude Code em 2026** e êÂ© exatamente isso que vocêÂª estava procurando.

---

# ê°Å¸âÂ Arquivo de configuraêÂ§êÂ£o correto

VocêÂª pode usar:

* Global:

```~/.claude/settings.json```

* Por projeto:

```.claude/settings.json```

---

# ê°Å¸ââ Como proibir deletar diretêÂ³rios

VocêÂª coloca regras de **deny** assim:

```{
  "permissions": {
    "deny": [
      "Bash(rm -*)",
      "Bash(rm *)",
      "Bash(rmdir *)"
    ]
  }
}```

ê°Å¸ââ° Isso bloqueia qualquer comando tipo:

* `rm`
* `rm -rf`
* `rmdir`

ê¢Åâ Mesmo que o modelo tente ê¢â â NêÆO executa

---

# ê¢Å¡Â ê¯Â¸Â Importante (muito bom saber)

ê°Å¸ââ° As regras `deny` têÂªm prioridade mêÂ¡xima
Ou seja:

* Mesmo que algo esteja permitido em outro lugar
* O `deny` sempre vence 

---

# ê°Å¸Â§Â± Modo mais seguro ainda

VocêÂª pode travar tudo e sêÂ³ liberar o necessêÂ¡rio:

```{
  "defaultMode": "dontAsk"
}```

ê°Å¸ââ° Nesse modo:

* tudo êÂ© bloqueado por padrêÂ£o
* sêÂ³ roda o que estiver em `allow`

---

# ê°Å¸Â§Â  Controle avanêÂ§ado (hooks)

Se quiser algo mais inteligente (ex: bloquear sêÂ³ certos caminhos):

Crie:

```.claude/hooks/protect-system.sh```

E conecte no config:

```{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": ".claude/hooks/protect-system.sh"
          }
        ]
      }
    ]
  }
}```

ê°Å¸ââ° Esse script pode analisar o comando e bloquear antes de executar 

---

# ê°Å¸âÅ½ Ver o que estêÂ¡ ativo

Dentro do Claude Code:

```/permissions```

---

**ARCKHê** êÂ· 2026-04-05

Claude Code - PermissêÂµes
