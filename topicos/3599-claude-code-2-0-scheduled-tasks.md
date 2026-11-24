# Claude Code 2.0 (Scheduled Tasks)

> TÃ³pico 3599 Â· 4 mensagens Ãºteis de 11 totais

---

**ARCKHÉ** Â· 2026-03-07

https://youtu.be/X-AquUT2L14

---

**ARCKHÉ** Â· 2026-03-07

# Resumo â€“ Claude Code 2.0 (Scheduled Tasks)

## 1. Novo recurso principal: Scheduled Tasks

* Claude Code agora permite **tarefas automÃ¡ticas agendadas**.
* O agente pode rodar **automaticamente em horÃ¡rios definidos** (hora, dia, semana).
* Funciona como um **â€œfuncionÃ¡rio de IA 24/7â€**.

Exemplo:

* Rodar uma tarefa todo dia Ã s **6:00 da manhÃ£**.

---

# 2. Como criar uma tarefa agendada

Existem duas formas:

### 1ï¸âƒ£ Pela aba Schedule

* Clique em **Schedule â†’ New Task**
* Defina:

  * Nome da tarefa
  * DescriÃ§Ã£o
  * Prompt
  * Modelo
  * Modo de execuÃ§Ã£o
  * Pasta do projeto
  * HorÃ¡rio (cron)

### 2ï¸âƒ£ Pelo comando

```/schedule```

---

# 3. Como a automaÃ§Ã£o funciona

Quando chega o horÃ¡rio:

1. Claude inicia uma nova sessÃ£o
2. LÃª o prompt
3. Analisa os arquivos do projeto
4. Executa a tarefa
5. Finaliza automaticamente

---

# 4. DiferenÃ§a importante: workflow agentic

Ao contrÃ¡rio de scripts tradicionais:

### Scripts tradicionais

* DeterminÃ­sticos
* Passo 1 â†’ passo 2 â†’ passo 3
* Se erro â†’ falha

### Claude Agent

* **AutÃ´nomo**
* Tenta resolver erros
* Testa alternativas
* Pode **melhorar seu prÃ³prio processo**

---

# 5. AutomaÃ§Ã£o determinÃ­stica ainda Ã© possÃ­vel

Se quiser controle total:

* FaÃ§a Claude executar apenas um **script Python ou TypeScript**
* A tarefa agendada apenas roda esse script.

---

# 6. Exemplo real

Task: **Morning Coffee**

Todo dia Ã s **6:00 AM**:

Claude:

* Analisa compromissos
* Analisa projetos
* Resume atualizaÃ§Ãµes
* Planeja o dia

Antes precisava rodar manualmente.

Agora roda automaticamente.

---

# 7. LimitaÃ§Ãµes atuais

## 1ï¸âƒ£ Computador precisa estar ligado

* Desktop app precisa estar aberto
* Se o PC estiver desligado â†’ nÃ£o executa.

Mas:

* Quando abrir o PC, Claude verifica **tarefas perdidas nos Ãºltimos 7 dias**.

---

## 2ï¸âƒ£ PermissÃµes precisam ser controladas

Como roda sozinho:

Pode:

* editar arquivos
* rodar comandos

RecomendaÃ§Ã£o:

* bloquear comandos perigosos

Exemplo:

* impedir `delete`
* impedir `rm`

---

## 3ï¸âƒ£ Tarefas sÃ£o stateless

Cada execuÃ§Ã£o:

* abre **uma sessÃ£o nova**
* nÃ£o lembra da execuÃ§Ã£o anterior

---

# 8. Como criar memÃ³ria entre execuÃ§Ãµes

Um mÃ©todo:

Criar um arquivo de estado.

Exemplo:

```task_status.md```

Cada execuÃ§Ã£o:

1. LÃª o arquivo
2. Executa tarefa
3. Atualiza o arquivo

ConteÃºdo pode incluir:

* Ãºltima execuÃ§Ã£o
* duraÃ§Ã£o
* problemas
* melhorias
* status

Assim a prÃ³xima execuÃ§Ã£o tem contexto.

---

# 9. EstratÃ©gia de melhoria automÃ¡tica

TrÃªs nÃ­veis de auto melhoria:

### 1ï¸âƒ£ CÃ³digo

Se erro â†’ editar o prÃ³prio script.

### 2ï¸âƒ£ Prompt

Se pode melhorar â†’ reescrever prompt.

### 3ï¸âƒ£ MemÃ³ria

Registrar histÃ³rico em arquivo.

---

# 10. NotificaÃ§Ãµes quando tarefa termina

OpÃ§Ãµes:

### Desktop notification

Limitada.

### Hook com som

Pode configurar:

```play sound when task finishes```

### NotificaÃ§Ã£o externa

Exemplo sugerido:

* enviar mensagem no **ClickUp**
* enviar mensagem Slack
* enviar email

---

# 11. LimitaÃ§Ã£o atual do Desktop App

Scheduled Tasks sÃ³ funcionam no:

* **Claude Code Desktop App**

Ainda nÃ£o funciona em:

* terminal
* VS Code extension
* IDE plugins

Mas provavelmente serÃ¡ liberado em breve.

---

# 12. Onde ficam os arquivos das tarefas

As tarefas sÃ£o salvas como **arquivos locais**.

Claude pode:

* ler
* editar

Mas **nÃ£o pode criar novas tarefas**, pois o cron pertence ao app desktop.

---

# 13. Potencial do sistema

Com Claude Code:

Ã‰ possÃ­vel automatizar:

* pesquisa
* criaÃ§Ã£o de conteÃºdo
* anÃ¡lise de projetos
* operaÃ§Ãµes
* organizaÃ§Ã£o de tarefas
* relatÃ³rios automÃ¡ticos
* agentes que melhoram com o tempo

---

# ConclusÃ£o

Claude Code agora permite criar **agentes autÃ´nomos agendados** que:

* executam tarefas automaticamente
* acessam todo o projeto
* se adaptam a erros
* podem melhorar continuamente.

Isso aproxima a IA de funcionar como um **assistente executivo automatizado**.

---

**ARCKHÉ** Â· 2026-03-07

Claude Code 2.0 (Scheduled Tasks)

---

**ARCKHÉ** Â· 2026-03-07

https://chatgpt.com/c/69abcb7e-c874-8327-8b2b-9d049dda0ed1
