# OTIMIZANDO T1, T2, T3

> TêÂ³pico 4537 êÂ· 3 mensagens êÂºteis de 13 totais

---

**ARCKHê** êÂ· 2026-04-03

# NêÂVEL 1

## 1. ComeêÂ§ar chats novos

* separa assuntos diferentes
* reduz histêÂ³rico acumulado
* evita releitura desnecessêÂ¡ria
* baixa custo por mensagem
* prolonga a sessêÂ£o

## 2. Desconectar MCPs nêÂ£o usados

* corta contexto invisêÂ­vel
* reduz definiêÂ§êÂµes carregadas
* economiza tokens por turno
* deixa o ambiente mais leve
* evita overhead desnecessêÂ¡rio

## 3. Agrupar pedidos em uma mensagem

* evita mêÂºltiplos turnos
* reduz releitura do histêÂ³rico
* concentra instruêÂ§êÂµes no mesmo prompt
* diminui custo acumulado
* melhora eficiêÂªncia da sessêÂ£o

## 4. Usar Plan Mode antes de executar

* define caminho antes de agir
* evita retrabalho
* reduz erros de direêÂ§êÂ£o
* economiza cêÂ³digo descartado
* aumenta assertividade

## 5. Usar `/context` e `/cost`

* mostra consumo atual
* revela fontes de gasto
* expêÂµe peso do histêÂ³rico
* ajuda a corrigir excessos
* dêÂ¡ visibilidade real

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
* melhora tomada de decisêÂ£o
* evita bloqueio inesperado

## 8. Colar sêÂ³ o trecho necessêÂ¡rio

* reduz volume de contexto
* evita arquivos inteiros sem necessidade
* deixa o prompt mais preciso
* melhora foco da anêÂ¡lise
* economiza tokens

## 9. Observar o Claude trabalhando

* detecta desvios cedo
* interrompe loops inêÂºteis
* evita saêÂ­das ruins longas
* reduz desperdêÂ­cio de sessêÂ£o
* melhora controle da execuêÂ§êÂ£o

---

# NêÂVEL 2

## 10. Manter o `claude.md` enxuto

* reduz contexto fixo
* evita instruêÂ§êÂµes inchadas
* deixa regras mais claras
* melhora carregamento recorrente
* economiza tokens em todo turno

## 11. Referenciar arquivos com precisêÂ£o

* aponta o alvo certo
* evita exploraêÂ§êÂ£o ampla do projeto
* reduz leitura desnecessêÂ¡ria
* acelera a resposta
* melhora a qualidade do foco

## 12. Compactar por volta de 60%

* preserva contexto êÂºtil
* evita degradaêÂ§êÂ£o tardia
* reduz acêÂºmulo excessivo
* melhora continuidade
* prolonga qualidade da sessêÂ£o

## 13. Evitar pausas longas sem limpar

* evita perda de cache
* reduz reprocessamento total
* controla picos de custo
* melhora retomada do trabalho
* impede gasto inesperado

## 14. Cuidar de outputs grandes de comandos

* evita inserir muito texto no contexto
* reduz poluiêÂ§êÂ£o da conversa
* corta custo invisêÂ­vel
* melhora legibilidade
* mantêÂ©m foco no essencial

---

# NêÂVEL 3

## 15. Escolher o modelo certo

* Sonnet para padrêÂ£o
* Haiku para tarefas leves
* Opus para profundidade
* reduz custo desnecessêÂ¡rio
* equilibra qualidade e gasto

## 16. Usar subagentes com moderaêÂ§êÂ£o

* eles custam mais
* recarregam contexto prêÂ³prio
* sêÂ£o êÂºteis em casos pontuais
* funcionam melhor com objetivo claro
* exigem uso estratêÂ©gico

## 17. Aproveitar horêÂ¡rios fora de pico

* sessêÂµes rendem melhor
* uso pesado fica mais eficiente
* reduz drenagem acelerada
* melhora aproveitamento do plano
* ajuda no planejamento de tarefas

## 18. Usar o `claude.md` como constituiêÂ§êÂ£o

* guarda decisêÂµes estêÂ¡veis
* reduz repetiêÂ§êÂ£o futura
* encurta prompts
* mantêÂ©m regras importantes salvas
* melhora consistêÂªncia entre sessêÂµes

---

**ARCKHê** êÂ· 2026-04-03

**Tier 1**

1. **ComeêÂ§ar conversas novas** para tarefas nêÂ£o relacionadas (`/clear`).
2. **Desconectar servidores MCP** que nêÂ£o estiver usando.
3. **Agrupar vêÂ¡rios pedidos em uma êÂºnica mensagem**.
4. **Usar plan mode antes de tarefas reais** para evitar retrabalho.
5. **Usar `****/context****` e `****/cost****`** para enxergar de onde vêÂªm os tokens.
6. **Configurar uma status line** no terminal para acompanhar uso/contexto.
7. **Manter o dashboard aberto** para monitorar o limite.
8. **Ser inteligente ao colar conteêÂºdo**: mandar sêÂ³ o trecho necessêÂ¡rio.
9. **Observar o Claude trabalhando** para interromper loops ou caminhos errados cedo. 

**Tier 2**
10. **Manter o arquivo `claude.md` enxuto**.
11. **Ser cirêÂºrgico nas referêÂªncias de arquivos**: apontar funêÂ§êÂ£o/arquivo exato.
12. **Compactar a conversa por volta de 60% da capacidade**, nêÂ£o sêÂ³ no automêÂ¡tico.
13. **Evitar pausas longas sem limpar/compactar**, porque o cache expira.
14. **Tomar cuidado com saêÂ­da de comandos**, porque output grande tambêÂ©m vira contexto. 

**Tier 3**
15. **Escolher o modelo certo para cada tarefa**

* Sonnet: padrêÂ£o
* Haiku: subtarefas e tarefas simples
* Opus: planejamento profundo

16. **Entender o custo dos subagentes**, que podem gastar muito mais tokens.
17. **Entender os horêÂ¡rios de pico e fora de pico** para planejar tarefas pesadas.
18. **Usar o `claude.md` como uma ê¢â¬ÅconstituiêÂ§êÂ£o do sistemaê¢â¬Â**, guardando decisêÂµes estêÂ¡veis, regras e resumos de progresso. 

Um **ê¢â¬Åhack 3.5ê¢â¬Â** dentro da dica sobre horêÂ¡rios:

* **Se estiver perto do reset e ainda tiver saldo, usar pesado.**
* **Se estiver perto do limite e ainda faltar muito tempo, parar e voltar depois.**

---

**ARCKHê** êÂ· 2026-04-03

https://chatgpt.com/c/69cf2814-a7e4-8327-9860-7415a090bac8
