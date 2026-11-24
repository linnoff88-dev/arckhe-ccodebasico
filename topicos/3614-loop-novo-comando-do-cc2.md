# /loop - Novo Comando do CC2

> TÃ³pico 3614 Â· 3 mensagens Ãºteis de 12 totais

---

**ARCKHÉ** Â· 2026-03-07

https://youtu.be/u6zzEFYJvFU

---

**ARCKHÉ** Â· 2026-03-07

# Resumo â€“ Nova feature do Claude Code (Loop + Scheduled Tasks)

## 1. Nova capacidade do Claude Code

O Claude Code agora pode:

* **Criar lembretes automÃ¡ticos**
* **Verificar tarefas ou projetos periodicamente**
* **Executar aÃ§Ãµes automaticamente por atÃ© 3 dias**
* Trabalhar **sem intervenÃ§Ã£o do usuÃ¡rio**

Exemplo:

* â€œMe lembre Ã s 10:23 de verificar meu projetoâ€
* â€œA cada 10 minutos verifique meu ClickUpâ€

---

# 2. Nova funcionalidade: **Loop**

O **Loop** permite criar tarefas repetitivas automaticamente.

### O que ele faz

* Executa comandos em intervalos definidos
* Pode rodar por atÃ© **3 dias**
* Usa **cron jobs** internamente

Exemplos:

* Verificar deploy a cada 5 minutos
* Rodar uma skill a cada 20 minutos
* Checar logs ou progresso de projeto

### Intervalos possÃ­veis

* A cada 5 minutos
* A cada 10 minutos
* A cada hora
* Qualquer intervalo definido pelo usuÃ¡rio

---

# 3. Lembretes Ãºnicos

TambÃ©m Ã© possÃ­vel criar **lembretes de uma vez sÃ³**.

Exemplo:

* â€œÃ€s 15h me lembre de sairâ€
* â€œEm 45 minutos me lembre de revisar algoâ€

Quando executado:

* O cron Ã© criado
* O lembrete dispara
* Depois **Ã© automaticamente removido**

---

# 4. Como funciona tecnicamente

O sistema usa trÃªs ferramentas principais:

### 1ï¸âƒ£ `cron create`

Cria o agendamento.

### 2ï¸âƒ£ `cron list`

Lista tarefas agendadas.

### 3ï¸âƒ£ `cron delete`

Cancela tarefas.

Tudo pode ser feito com **linguagem natural**.

---

# 5. ExecuÃ§Ã£o por sessÃ£o

Os loops sÃ£o **vinculados Ã  sessÃ£o atual**.

Isso significa:

* Cada aba ou terminal tem suas tarefas prÃ³prias
* Uma sessÃ£o **nÃ£o vÃª tarefas de outra**
* Se a sessÃ£o fechar â†’ **as tarefas sÃ£o canceladas**

---

# 6. LimitaÃ§Ãµes do Loop

### â³ ExpiraÃ§Ã£o automÃ¡tica

Loops duram **mÃ¡ximo de 3 dias**.

Motivo:

* evitar loops esquecidos consumindo recursos.

---

### âŒ Sem persistÃªncia

Se quiser continuar depois de 3 dias:

* precisa recriar o loop.

---

### âŒ Sem catch-up

Se a tarefa deveria rodar enquanto o app estava fechado:

* ela **nÃ£o executa depois**.

---

### âŒ Terminal fechado = tarefas canceladas

Se fechar a sessÃ£o:

* todos os cron jobs sÃ£o removidos.

---

# 7. DiferenÃ§a: Loop vs Scheduled Tasks

| Loop                     | Scheduled Tasks             |
| ------------------------ | --------------------------- |
| AtÃ© 3 dias               | Pode durar indefinidamente  |
| SessÃ£o atual             | Persistente                 |
| Sem catch-up             | Tem catch-up                |
| Para tarefas temporÃ¡rias | Para automaÃ§Ãµes permanentes |

---

### Quando usar **Loop**

Para tarefas temporÃ¡rias:

* monitorar deploy
* acompanhar progresso de projeto
* checar logs
* monitorar e-mails urgentes
* sprint de 3 dias

---

### Quando usar **Scheduled Tasks**

Para automaÃ§Ãµes contÃ­nuas:

* tarefas diÃ¡rias
* tarefas semanais
* relatÃ³rios automÃ¡ticos
* rotinas permanentes

---

# 8. Exemplos prÃ¡ticos de uso

Possibilidades citadas no vÃ­deo:

* Checar e-mails importantes a cada 5 minutos
* Monitorar deploy
* Verificar progresso da equipe
* Monitorar logs
* Acompanhar mudanÃ§as em arquivos
* Automatizar revisÃµes de PR
* Criar um **assistente executivo automatizado**

---

# ConclusÃ£o

A nova funÃ§Ã£o **Loop** transforma o Claude Code em algo mais prÃ³ximo de um **agente autÃ´nomo**, capaz de:

* executar tarefas automaticamente
* monitorar projetos
* agir proativamente

Enquanto **Scheduled Tasks** serve para automaÃ§Ãµes permanentes, o **Loop** Ã© ideal para **trabalho intensivo de curto prazo (atÃ© 3 dias)**.

---

**ARCKHÉ** Â· 2026-03-07

https://chatgpt.com/c/69aca868-5ad0-8330-bc97-1c9251b3b151
