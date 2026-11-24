# Claude Code - Permissoes

> TÃ³pico 4678 Â· 5 mensagens Ãºteis de 17 totais

---

**ARCKHÉ** Â· 2026-04-05

# ðŸ§  ðŸ”¥ Modo 3 â€“ Hooks (controle total)

Aqui vocÃª nÃ£o usa sÃ³ regras fixasâ€¦
ðŸ‘‰ vocÃª cria **lÃ³gica inteligente** pra decidir o que pode ou nÃ£o

---

# ðŸ“ Estrutura

Crie:

```.claude/hooks/protect-system.sh```

---

# ðŸ§¾ Exemplo de script (bloqueio inteligente)

```#!/bin/bash

cmd="$1"

# Bloquear remoÃ§Ã£o de diretÃ³rios
if [[ "$cmd" == *"rm -rf"* ]]; then
  echo "âŒ Bloqueado: tentativa de deletar diretÃ³rio"
  exit 2
fi

# Bloquear qualquer rm
if [[ "$cmd" == rm* ]]; then
  echo "âŒ Bloqueado: comando rm nÃ£o permitido"
  exit 2
fi

# Permitir o resto
exit 0```

---

# ðŸ”— Conectar no settings.json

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

# ðŸ” Como funciona na prÃ¡tica

### Claude tenta:

```rm -rf projeto```

ðŸ‘‰ Hook intercepta â†’ bloqueia antes de executar

---

### Claude tenta:

```ls -la```

ðŸ‘‰ Hook deixa passar

---

# ðŸ§  Por que isso Ã© MUITO poderoso

VocÃª pode fazer coisas que os outros modos nÃ£o fazem:

---

## ðŸ”’ Bloquear sÃ³ pastas crÃ­ticas

```if [[ "$cmd" == *"/etc"* ]]; then
  echo "âŒ Ãrea protegida"
  exit 2
fi```

---

## ðŸ‘¤ Permitir sÃ³ certos caminhos

```if [[ "$cmd" == *"/meu-projeto"* ]]; then
  exit 0
else
  echo "âŒ Fora do escopo"
  exit 2
fi```

---

## ðŸ§¾ Logar tudo

```echo "$(date) - $cmd" >> logs.txt```

---

## âš ï¸ Bloquear sudo

```if [[ "$cmd" == *"sudo"* ]]; then
  echo "âŒ sudo proibido"
  exit 2
fi```

---

# âš ï¸ Regra importante

ðŸ‘‰ `exit 2` = bloqueia
ðŸ‘‰ `exit 0` = permite

---

# ðŸ§± DiferenÃ§a dos 3 modos

| Modo        | NÃ­vel          |
| ----------- | -------------- |
| 1 (deny)    | bÃ¡sico         |
| 2 (dontAsk) | seguro         |
| 3 (hooks)   | controle total |

---

# ðŸ’¡ Quando usar hooks

Use quando vocÃª quer:

* regras dinÃ¢micas
* seguranÃ§a por contexto
* proteÃ§Ã£o avanÃ§ada de sistema
* auditoria (logs)

---

# ðŸ§¾ Resumo direto

Modo 3 = vocÃª vira o â€œfirewallâ€ do Claude

âœ” intercepta tudo
âœ” analisa o comando
âœ” decide permitir ou bloquear

--

---

**ARCKHÉ** Â· 2026-04-05

**Modo 2: Modo de permissÃ£o (defaultMode)** ðŸ‘‡

---

# ðŸ”’ ðŸ§± Modo 2 â€“ â€œTravar tudo por padrÃ£oâ€

Aqui a lÃ³gica muda completamente:

ðŸ‘‰ Em vez de bloquear alguns comandosâ€¦
ðŸ‘‰ vocÃª **bloqueia TUDO** e sÃ³ libera o que quiser

---

# ðŸ“ Exemplo bÃ¡sico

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

# ðŸ” O que isso significa

## ðŸš« Tudo bloqueado por padrÃ£o:

* `rm`
* `git`
* `npm`
* qualquer comando

## âœ… SÃ³ funciona o que estÃ¡ em `allow`:

* `ls`
* `cat`

---

# ðŸ’¥ Exemplo real

### Se o Claude tentar:

```rm -rf projeto```

ðŸ‘‰ Resultado:

```âŒ Bloqueado (nÃ£o estÃ¡ no allow)```

---

### Se tentar:

```git status```

ðŸ‘‰ Resultado:

```âŒ Bloqueado```

---

### Se tentar:

```ls -la```

ðŸ‘‰ Resultado:

```âœ… Executa```

---

# ðŸ§  DiferenÃ§a do Modo 1 vs Modo 2

| Modo             | Como funciona                      |
| ---------------- | ---------------------------------- |
| Modo 1 (deny)    | Bloqueia sÃ³ o que vocÃª lista       |
| Modo 2 (dontAsk) | Bloqueia tudo e libera manualmente |

ðŸ‘‰ Modo 2 = MUITO mais seguro

---

# ðŸ›¡ï¸ Exemplo mais realista (uso prÃ¡tico)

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

ðŸ‘‰ Aqui vocÃª permite:

* leitura de arquivos
* inspeÃ§Ã£o do git

ðŸ‘‰ Mas NÃƒO permite:

* deletar
* modificar
* instalar coisas

---

# âš ï¸ Pegadinha importante

Se vocÃª esquecer de colocar algo no `allow`:

ðŸ‘‰ o Claude NÃƒO consegue usar

Isso inclui coisas bÃ¡sicas tipo:

* `pwd`
* `echo`
* etc.

---

# ðŸ’¡ Resumo direto

Modo 2 (`dontAsk`):

* ðŸ”’ bloqueia tudo por padrÃ£o
* âœ… sÃ³ roda o que vocÃª liberar
* ðŸ›¡ï¸ Ã© o mais seguro possÃ­vel

---

**ARCKHÉ** Â· 2026-04-05

**Modo 1 (Regras de permissÃ£o)** com um exemplo real e claro ðŸ‘‡

---

# ðŸ§± ðŸ“ Exemplo completo â€“ `settings.json`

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

# ðŸ” O que isso faz na prÃ¡tica

## âœ… Permitido:

* `ls` â†’ listar arquivos
* `cat` â†’ ler arquivos

## âŒ Bloqueado:

* `rm` â†’ apagar arquivos
* `rm -rf` â†’ apagar diretÃ³rios
* `rmdir` â†’ remover pastas
* `dd`, `mkfs` â†’ comandos perigosos

---

# ðŸ’¥ Exemplo real de comportamento

### Se o Claude tentar:

```rm -rf /projeto```

ðŸ‘‰ Resultado:

```âŒ Bloqueado pelas regras de permissÃ£o```

---

### Se tentar:

```ls -la```

ðŸ‘‰ Resultado:

```âœ… Executa normalmente```

---

# ðŸ§  Dica importante (muito usada)

VocÃª pode ser ainda mais especÃ­fico:

```{
  "permissions": {
    "deny": [
      "Bash(rm -rf /)",
      "Bash(rm -rf ~)",
      "Bash(rm -rf /home/*)"
    ]
  }
}```

ðŸ‘‰ Isso protege Ã¡reas crÃ­ticas do sistema

---

# âš ï¸ Ordem de prioridade

* `deny` SEMPRE vence
* mesmo que esteja em `allow`

---

# ðŸ’¡ VersÃ£o mÃ­nima (sÃ³ pra bloquear delete)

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

# ðŸ§¾ Resumo

Modo 1 = **regras diretas no settings.json**

VocÃª define:

* o que pode (`allow`)
* o que nunca pode (`deny`)

ðŸ‘‰ Ã‰ o jeito mais simples e direto de proteger

---

**ARCKHÉ** Â· 2026-04-05

Arquivo de config no Claude Code em 2026** e Ã© exatamente isso que vocÃª estava procurando.

---

# ðŸ“ Arquivo de configuraÃ§Ã£o correto

VocÃª pode usar:

* Global:

```~/.claude/settings.json```

* Por projeto:

```.claude/settings.json```

---

# ðŸ”’ Como proibir deletar diretÃ³rios

VocÃª coloca regras de **deny** assim:

```{
  "permissions": {
    "deny": [
      "Bash(rm -*)",
      "Bash(rm *)",
      "Bash(rmdir *)"
    ]
  }
}```

ðŸ‘‰ Isso bloqueia qualquer comando tipo:

* `rm`
* `rm -rf`
* `rmdir`

âœ” Mesmo que o modelo tente â†’ NÃƒO executa

---

# âš ï¸ Importante (muito bom saber)

ðŸ‘‰ As regras `deny` tÃªm prioridade mÃ¡xima
Ou seja:

* Mesmo que algo esteja permitido em outro lugar
* O `deny` sempre vence 

---

# ðŸ§± Modo mais seguro ainda

VocÃª pode travar tudo e sÃ³ liberar o necessÃ¡rio:

```{
  "defaultMode": "dontAsk"
}```

ðŸ‘‰ Nesse modo:

* tudo Ã© bloqueado por padrÃ£o
* sÃ³ roda o que estiver em `allow`

---

# ðŸ§  Controle avanÃ§ado (hooks)

Se quiser algo mais inteligente (ex: bloquear sÃ³ certos caminhos):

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

ðŸ‘‰ Esse script pode analisar o comando e bloquear antes de executar 

---

# ðŸ”Ž Ver o que estÃ¡ ativo

Dentro do Claude Code:

```/permissions```

---

**ARCKHÉ** Â· 2026-04-05

Claude Code - PermissÃµes
