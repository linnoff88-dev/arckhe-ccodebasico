# Claude Code 2.0 (Scheduled Tasks)

> TêÂ³pico 3599 êÂ· 4 mensagens êÂºteis de 11 totais

---

**ARCKHê** êÂ· 2026-03-07

https://youtu.be/X-AquUT2L14

---

**ARCKHê** êÂ· 2026-03-07

# Resumo ê¢â¬â Claude Code 2.0 (Scheduled Tasks)

## 1. Novo recurso principal: Scheduled Tasks

* Claude Code agora permite **tarefas automêÂ¡ticas agendadas**.
* O agente pode rodar **automaticamente em horêÂ¡rios definidos** (hora, dia, semana).
* Funciona como um **ê¢â¬ÅfuncionêÂ¡rio de IA 24/7ê¢â¬Â**.

Exemplo:

* Rodar uma tarefa todo dia êÂ s **6:00 da manhêÂ£**.

---

# 2. Como criar uma tarefa agendada

Existem duas formas:

### 1ê¯Â¸Âê¢ÆÂ£ Pela aba Schedule

* Clique em **Schedule ê¢â â New Task**
* Defina:

  * Nome da tarefa
  * DescriêÂ§êÂ£o
  * Prompt
  * Modelo
  * Modo de execuêÂ§êÂ£o
  * Pasta do projeto
  * HorêÂ¡rio (cron)

### 2ê¯Â¸Âê¢ÆÂ£ Pelo comando

```/schedule```

---

# 3. Como a automaêÂ§êÂ£o funciona

Quando chega o horêÂ¡rio:

1. Claude inicia uma nova sessêÂ£o
2. LêÂª o prompt
3. Analisa os arquivos do projeto
4. Executa a tarefa
5. Finaliza automaticamente

---

# 4. DiferenêÂ§a importante: workflow agentic

Ao contrêÂ¡rio de scripts tradicionais:

### Scripts tradicionais

* DeterminêÂ­sticos
* Passo 1 ê¢â â passo 2 ê¢â â passo 3
* Se erro ê¢â â falha

### Claude Agent

* **AutêÂ´nomo**
* Tenta resolver erros
* Testa alternativas
* Pode **melhorar seu prêÂ³prio processo**

---

# 5. AutomaêÂ§êÂ£o determinêÂ­stica ainda êÂ© possêÂ­vel

Se quiser controle total:

* FaêÂ§a Claude executar apenas um **script Python ou TypeScript**
* A tarefa agendada apenas roda esse script.

---

# 6. Exemplo real

Task: **Morning Coffee**

Todo dia êÂ s **6:00 AM**:

Claude:

* Analisa compromissos
* Analisa projetos
* Resume atualizaêÂ§êÂµes
* Planeja o dia

Antes precisava rodar manualmente.

Agora roda automaticamente.

---

# 7. LimitaêÂ§êÂµes atuais

## 1ê¯Â¸Âê¢ÆÂ£ Computador precisa estar ligado

* Desktop app precisa estar aberto
* Se o PC estiver desligado ê¢â â nêÂ£o executa.

Mas:

* Quando abrir o PC, Claude verifica **tarefas perdidas nos êÂºltimos 7 dias**.

---

## 2ê¯Â¸Âê¢ÆÂ£ PermissêÂµes precisam ser controladas

Como roda sozinho:

Pode:

* editar arquivos
* rodar comandos

RecomendaêÂ§êÂ£o:

* bloquear comandos perigosos

Exemplo:

* impedir `delete`
* impedir `rm`

---

## 3ê¯Â¸Âê¢ÆÂ£ Tarefas sêÂ£o stateless

Cada execuêÂ§êÂ£o:

* abre **uma sessêÂ£o nova**
* nêÂ£o lembra da execuêÂ§êÂ£o anterior

---

# 8. Como criar memêÂ³ria entre execuêÂ§êÂµes

Um mêÂ©todo:

Criar um arquivo de estado.

Exemplo:

```task_status.md```

Cada execuêÂ§êÂ£o:

1. LêÂª o arquivo
2. Executa tarefa
3. Atualiza o arquivo

ConteêÂºdo pode incluir:

* êÂºltima execuêÂ§êÂ£o
* duraêÂ§êÂ£o
* problemas
* melhorias
* status

Assim a prêÂ³xima execuêÂ§êÂ£o tem contexto.

---

# 9. EstratêÂ©gia de melhoria automêÂ¡tica

TrêÂªs nêÂ­veis de auto melhoria:

### 1ê¯Â¸Âê¢ÆÂ£ CêÂ³digo

Se erro ê¢â â editar o prêÂ³prio script.

### 2ê¯Â¸Âê¢ÆÂ£ Prompt

Se pode melhorar ê¢â â reescrever prompt.

### 3ê¯Â¸Âê¢ÆÂ£ MemêÂ³ria

Registrar histêÂ³rico em arquivo.

---

# 10. NotificaêÂ§êÂµes quando tarefa termina

OpêÂ§êÂµes:

### Desktop notification

Limitada.

### Hook com som

Pode configurar:

```play sound when task finishes```

### NotificaêÂ§êÂ£o externa

Exemplo sugerido:

* enviar mensagem no **ClickUp**
* enviar mensagem Slack
* enviar email

---

# 11. LimitaêÂ§êÂ£o atual do Desktop App

Scheduled Tasks sêÂ³ funcionam no:

* **Claude Code Desktop App**

Ainda nêÂ£o funciona em:

* terminal
* VS Code extension
* IDE plugins

Mas provavelmente serêÂ¡ liberado em breve.

---

# 12. Onde ficam os arquivos das tarefas

As tarefas sêÂ£o salvas como **arquivos locais**.

Claude pode:

* ler
* editar

Mas **nêÂ£o pode criar novas tarefas**, pois o cron pertence ao app desktop.

---

# 13. Potencial do sistema

Com Claude Code:

êâ° possêÂ­vel automatizar:

* pesquisa
* criaêÂ§êÂ£o de conteêÂºdo
* anêÂ¡lise de projetos
* operaêÂ§êÂµes
* organizaêÂ§êÂ£o de tarefas
* relatêÂ³rios automêÂ¡ticos
* agentes que melhoram com o tempo

---

# ConclusêÂ£o

Claude Code agora permite criar **agentes autêÂ´nomos agendados** que:

* executam tarefas automaticamente
* acessam todo o projeto
* se adaptam a erros
* podem melhorar continuamente.

Isso aproxima a IA de funcionar como um **assistente executivo automatizado**.

---

**ARCKHê** êÂ· 2026-03-07

Claude Code 2.0 (Scheduled Tasks)

---

**ARCKHê** êÂ· 2026-03-07

https://chatgpt.com/c/69abcb7e-c874-8327-8b2b-9d049dda0ed1
