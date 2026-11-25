# /loop - Novo Comando do CC2

> TêÂ³pico 3614 êÂ· 3 mensagens êÂºteis de 12 totais

---

**ARCKHê** êÂ· 2026-03-07

https://youtu.be/u6zzEFYJvFU

---

**ARCKHê** êÂ· 2026-03-07

# Resumo ê¢â¬â Nova feature do Claude Code (Loop + Scheduled Tasks)

## 1. Nova capacidade do Claude Code

O Claude Code agora pode:

* **Criar lembretes automêÂ¡ticos**
* **Verificar tarefas ou projetos periodicamente**
* **Executar aêÂ§êÂµes automaticamente por atêÂ© 3 dias**
* Trabalhar **sem intervenêÂ§êÂ£o do usuêÂ¡rio**

Exemplo:

* ê¢â¬ÅMe lembre êÂ s 10:23 de verificar meu projetoê¢â¬Â
* ê¢â¬ÅA cada 10 minutos verifique meu ClickUpê¢â¬Â

---

# 2. Nova funcionalidade: **Loop**

O **Loop** permite criar tarefas repetitivas automaticamente.

### O que ele faz

* Executa comandos em intervalos definidos
* Pode rodar por atêÂ© **3 dias**
* Usa **cron jobs** internamente

Exemplos:

* Verificar deploy a cada 5 minutos
* Rodar uma skill a cada 20 minutos
* Checar logs ou progresso de projeto

### Intervalos possêÂ­veis

* A cada 5 minutos
* A cada 10 minutos
* A cada hora
* Qualquer intervalo definido pelo usuêÂ¡rio

---

# 3. Lembretes êÂºnicos

TambêÂ©m êÂ© possêÂ­vel criar **lembretes de uma vez sêÂ³**.

Exemplo:

* ê¢â¬Åêâ¬s 15h me lembre de sairê¢â¬Â
* ê¢â¬ÅEm 45 minutos me lembre de revisar algoê¢â¬Â

Quando executado:

* O cron êÂ© criado
* O lembrete dispara
* Depois **êÂ© automaticamente removido**

---

# 4. Como funciona tecnicamente

O sistema usa trêÂªs ferramentas principais:

### 1ê¯Â¸Âê¢ÆÂ£ `cron create`

Cria o agendamento.

### 2ê¯Â¸Âê¢ÆÂ£ `cron list`

Lista tarefas agendadas.

### 3ê¯Â¸Âê¢ÆÂ£ `cron delete`

Cancela tarefas.

Tudo pode ser feito com **linguagem natural**.

---

# 5. ExecuêÂ§êÂ£o por sessêÂ£o

Os loops sêÂ£o **vinculados êÂ  sessêÂ£o atual**.

Isso significa:

* Cada aba ou terminal tem suas tarefas prêÂ³prias
* Uma sessêÂ£o **nêÂ£o vêÂª tarefas de outra**
* Se a sessêÂ£o fechar ê¢â â **as tarefas sêÂ£o canceladas**

---

# 6. LimitaêÂ§êÂµes do Loop

### ê¢ÂÂ³ ExpiraêÂ§êÂ£o automêÂ¡tica

Loops duram **mêÂ¡ximo de 3 dias**.

Motivo:

* evitar loops esquecidos consumindo recursos.

---

### ê¢ÂÅ Sem persistêÂªncia

Se quiser continuar depois de 3 dias:

* precisa recriar o loop.

---

### ê¢ÂÅ Sem catch-up

Se a tarefa deveria rodar enquanto o app estava fechado:

* ela **nêÂ£o executa depois**.

---

### ê¢ÂÅ Terminal fechado = tarefas canceladas

Se fechar a sessêÂ£o:

* todos os cron jobs sêÂ£o removidos.

---

# 7. DiferenêÂ§a: Loop vs Scheduled Tasks

| Loop                     | Scheduled Tasks             |
| ------------------------ | --------------------------- |
| AtêÂ© 3 dias               | Pode durar indefinidamente  |
| SessêÂ£o atual             | Persistente                 |
| Sem catch-up             | Tem catch-up                |
| Para tarefas temporêÂ¡rias | Para automaêÂ§êÂµes permanentes |

---

### Quando usar **Loop**

Para tarefas temporêÂ¡rias:

* monitorar deploy
* acompanhar progresso de projeto
* checar logs
* monitorar e-mails urgentes
* sprint de 3 dias

---

### Quando usar **Scheduled Tasks**

Para automaêÂ§êÂµes contêÂ­nuas:

* tarefas diêÂ¡rias
* tarefas semanais
* relatêÂ³rios automêÂ¡ticos
* rotinas permanentes

---

# 8. Exemplos prêÂ¡ticos de uso

Possibilidades citadas no vêÂ­deo:

* Checar e-mails importantes a cada 5 minutos
* Monitorar deploy
* Verificar progresso da equipe
* Monitorar logs
* Acompanhar mudanêÂ§as em arquivos
* Automatizar revisêÂµes de PR
* Criar um **assistente executivo automatizado**

---

# ConclusêÂ£o

A nova funêÂ§êÂ£o **Loop** transforma o Claude Code em algo mais prêÂ³ximo de um **agente autêÂ´nomo**, capaz de:

* executar tarefas automaticamente
* monitorar projetos
* agir proativamente

Enquanto **Scheduled Tasks** serve para automaêÂ§êÂµes permanentes, o **Loop** êÂ© ideal para **trabalho intensivo de curto prazo (atêÂ© 3 dias)**.

---

**ARCKHê** êÂ· 2026-03-07

https://chatgpt.com/c/69aca868-5ad0-8330-bc97-1c9251b3b151
