# OTIMIZANDO T1, T2, T3

> TÃ³pico 4537 Â· 3 mensagens Ãºteis de 13 totais

---

**ARCKHÉ** Â· 2026-04-03

# NÃVEL 1

## 1. ComeÃ§ar chats novos

* separa assuntos diferentes
* reduz histÃ³rico acumulado
* evita releitura desnecessÃ¡ria
* baixa custo por mensagem
* prolonga a sessÃ£o

## 2. Desconectar MCPs nÃ£o usados

* corta contexto invisÃ­vel
* reduz definiÃ§Ãµes carregadas
* economiza tokens por turno
* deixa o ambiente mais leve
* evita overhead desnecessÃ¡rio

## 3. Agrupar pedidos em uma mensagem

* evita mÃºltiplos turnos
* reduz releitura do histÃ³rico
* concentra instruÃ§Ãµes no mesmo prompt
* diminui custo acumulado
* melhora eficiÃªncia da sessÃ£o

## 4. Usar Plan Mode antes de executar

* define caminho antes de agir
* evita retrabalho
* reduz erros de direÃ§Ã£o
* economiza cÃ³digo descartado
* aumenta assertividade

## 5. Usar `/context` e `/cost`

* mostra consumo atual
* revela fontes de gasto
* expÃµe peso do histÃ³rico
* ajuda a corrigir excessos
* dÃ¡ visibilidade real

## 6. Configurar status line

/statusline
* acompanha uso em tempo real
* mostra contexto ocupado
* ajuda a prever limite
* melhora monitoramento
* evita surpresas

## 7. Manter o dashboard aberto

* facilita acompanhar o limite
* ajuda a dosar uso
* mostra proximidade do reset
* melhora tomada de decisÃ£o
* evita bloqueio inesperado

## 8. Colar sÃ³ o trecho necessÃ¡rio

* reduz volume de contexto
* evita arquivos inteiros sem necessidade
* deixa o prompt mais preciso
* melhora foco da anÃ¡lise
* economiza tokens

## 9. Observar o Claude trabalhando

* detecta desvios cedo
* interrompe loops inÃºteis
* evita saÃ­das ruins longas
* reduz desperdÃ­cio de sessÃ£o
* melhora controle da execuÃ§Ã£o

---

# NÃVEL 2

## 10. Manter o `claude.md` enxuto

* reduz contexto fixo
* evita instruÃ§Ãµes inchadas
* deixa regras mais claras
* melhora carregamento recorrente
* economiza tokens em todo turno

## 11. Referenciar arquivos com precisÃ£o

* aponta o alvo certo
* evita exploraÃ§Ã£o ampla do projeto
* reduz leitura desnecessÃ¡ria
* acelera a resposta
* melhora a qualidade do foco

## 12. Compactar por volta de 60%

* preserva contexto Ãºtil
* evita degradaÃ§Ã£o tardia
* reduz acÃºmulo excessivo
* melhora continuidade
* prolonga qualidade da sessÃ£o

## 13. Evitar pausas longas sem limpar

* evita perda de cache
* reduz reprocessamento total
* controla picos de custo
* melhora retomada do trabalho
* impede gasto inesperado

## 14. Cuidar de outputs grandes de comandos

* evita inserir muito texto no contexto
* reduz poluiÃ§Ã£o da conversa
* corta custo invisÃ­vel
* melhora legibilidade
* mantÃ©m foco no essencial

---

# NÃVEL 3

## 15. Escolher o modelo certo

* Sonnet para padrÃ£o
* Haiku para tarefas leves
* Opus para profundidade
* reduz custo desnecessÃ¡rio
* equilibra qualidade e gasto

## 16. Usar subagentes com moderaÃ§Ã£o

* eles custam mais
* recarregam contexto prÃ³prio
* sÃ£o Ãºteis em casos pontuais
* funcionam melhor com objetivo claro
* exigem uso estratÃ©gico

## 17. Aproveitar horÃ¡rios fora de pico

* sessÃµes rendem melhor
* uso pesado fica mais eficiente
* reduz drenagem acelerada
* melhora aproveitamento do plano
* ajuda no planejamento de tarefas

## 18. Usar o `claude.md` como constituiÃ§Ã£o

* guarda decisÃµes estÃ¡veis
* reduz repetiÃ§Ã£o futura
* encurta prompts
* mantÃ©m regras importantes salvas
* melhora consistÃªncia entre sessÃµes

---

**ARCKHÉ** Â· 2026-04-03

**Tier 1**

1. **ComeÃ§ar conversas novas** para tarefas nÃ£o relacionadas (`/clear`).
2. **Desconectar servidores MCP** que nÃ£o estiver usando.
3. **Agrupar vÃ¡rios pedidos em uma Ãºnica mensagem**.
4. **Usar plan mode antes de tarefas reais** para evitar retrabalho.
5. **Usar `****/context****` e `****/cost****`** para enxergar de onde vÃªm os tokens.
6. **Configurar uma status line** no terminal para acompanhar uso/contexto.
7. **Manter o dashboard aberto** para monitorar o limite.
8. **Ser inteligente ao colar conteÃºdo**: mandar sÃ³ o trecho necessÃ¡rio.
9. **Observar o Claude trabalhando** para interromper loops ou caminhos errados cedo. 

**Tier 2**
10. **Manter o arquivo `claude.md` enxuto**.
11. **Ser cirÃºrgico nas referÃªncias de arquivos**: apontar funÃ§Ã£o/arquivo exato.
12. **Compactar a conversa por volta de 60% da capacidade**, nÃ£o sÃ³ no automÃ¡tico.
13. **Evitar pausas longas sem limpar/compactar**, porque o cache expira.
14. **Tomar cuidado com saÃ­da de comandos**, porque output grande tambÃ©m vira contexto. 

**Tier 3**
15. **Escolher o modelo certo para cada tarefa**

* Sonnet: padrÃ£o
* Haiku: subtarefas e tarefas simples
* Opus: planejamento profundo

16. **Entender o custo dos subagentes**, que podem gastar muito mais tokens.
17. **Entender os horÃ¡rios de pico e fora de pico** para planejar tarefas pesadas.
18. **Usar o `claude.md` como uma â€œconstituiÃ§Ã£o do sistemaâ€**, guardando decisÃµes estÃ¡veis, regras e resumos de progresso. 

Um **â€œhack 3.5â€** dentro da dica sobre horÃ¡rios:

* **Se estiver perto do reset e ainda tiver saldo, usar pesado.**
* **Se estiver perto do limite e ainda faltar muito tempo, parar e voltar depois.**

---

**ARCKHÉ** Â· 2026-04-03

https://chatgpt.com/c/69cf2814-a7e4-8327-9860-7415a090bac8
