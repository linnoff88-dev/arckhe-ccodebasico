# Times de Agentes

> TêÂ³pico 4234 êÂ· 3 mensagens êÂºteis de 13 totais

---

**ARCKHê** êÂ· 2026-03-25

Direto ao ponto.

**1) Verifique a versêÂ£o**
Agent Teams requer **Claude Code v2.1.32 ou superior**. ([Claude][1])

```claude --version```

**2) Habilite o recurso**
A Anthropic diz para ativar `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` no ambiente ou no `settings.json`. ([Claude][1])

OpêÂ§êÂ£o rêÂ¡pida no terminal atual:

```export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1```

Para deixar no projeto, crie/edite o arquivo de config:

```mkdir -p .claude
cat > .claude/settings.local.json <<'EOF'
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
EOF```

**3) Rodar o Claude**

```claude```

**4) Pedir um time de agentes**
Dentro do Claude Code, use linguagem natural. Exemplo prêÂ¡tico: ([Claude][1])

```Crie um agent team com 3 teammates usando Sonnet.
Objetivo: construir uma landing page de startup de IA.

Teammate 1: Front-end developer
- cuidar de layout, componentes e animaêÂ§êÂµes
- entregar interface pronta

Teammate 2: Back-end developer
- cuidar de API mock, estrutura de dados e integraêÂ§êÂµes
- entregar serviêÂ§os necessêÂ¡rios para a UI

Teammate 3: QA agent
- validar fluxo, achar bugs e devolver correêÂ§êÂµes para os devs
- sêÂ³ marcar como concluêÂ­do quando os problemas crêÂ­ticos forem resolvidos

EntregêÂ¡veis finais:
- app rodando localmente
- relatêÂ³rio de testes
- resumo do que foi feito```

**5) ForêÂ§ar modo simples no mesmo terminal**
Se quiser evitar split panes:

```claude --teammate-mode in-process```

O modo `in-process` funciona em qualquer terminal; split panes pedem `tmux` ou iTerm2. ([Claude][1])

**6) Usar com tmux**
Se quiser ver cada agente em um painel separado, a doc recomenda `tmux` e cita `tmux -CC` no iTerm2 como entrada sugerida. ([Claude][1])

Exemplo:

```tmux
claude```

Se precisar limpar sessêÂ£o travada depois:

```tmux ls
tmux kill-session -t NOME_DA_SESSAO```

([Claude][1])

**7) Comandos êÂºteis em linguagem natural**
Durante a execuêÂ§êÂ£o, vocêÂª pode pedir coisas assim: ([Claude][1])

```Use Sonnet para cada teammate.```

```Exija aprovaêÂ§êÂ£o de plano antes de implementar.```

```PeêÂ§a para o researcher teammate encerrar.```

```Clean up the team```

**8) Quando usar**
Use quando houver trabalho em paralelo, como frontend + backend + testes, pesquisa em paralelo, ou hipêÂ³teses concorrentes de debug. Para tarefas sequenciais, simples, ou com muita ediêÂ§êÂ£o no mesmo arquivo, a prêÂ³pria doc recomenda sessêÂ£o êÂºnica ou subagents. ([Claude][1])

**Setup mêÂ­nimo completo**

```mkdir -p .claude
cat > .claude/settings.local.json <<'EOF'
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
EOF

claude --teammate-mode in-process```

Depois, jêÂ¡ dentro do Claude:

```Crie um agent team com 3 teammates usando Sonnet: front-end, back-end e QA. Objetivo: construir uma landing page completa e validar tudo antes de encerrar.```

Posso te passar agora um **template de prompt pronto** para usar em projeto React/Node.

[1]: https://code.claude.com/docs/en/agent-teams "Orchestrate teams of Claude Code sessions - Claude Code Docs"

---

**ARCKHê** êÂ· 2026-03-25

**Agent Teams no Claude Code** para obter resultados melhores do que com um êÂºnico agente ou com subagentes simples.

**Resumo do conteêÂºdo:**

Um **agent team** êÂ© formado por vêÂ¡rios agentes especializados trabalhando juntos sob coordenaêÂ§êÂ£o de um agente principal. No exemplo, um time com **front-end**, **back-end** e **QA**. Esses agentes trabalham **em paralelo**, compartilham uma lista de tarefas e podem **conversar entre si**, o que permite ciclos de revisêÂ£o: os devs entregam para o QA, o QA encontra erros, e o trabalho volta para correêÂ§êÂ£o atêÂ© ficar bom.

A principal diferenêÂ§a em relaêÂ§êÂ£o a **subagentes** êÂ© que subagentes trabalham mais isolados e retornam resultados ao agente principal, enquanto **agent teams colaboram entre si diretamente**, como uma equipe real com funêÂ§êÂµes complementares.

**Como ativar a funêÂ§êÂ£o**, jêÂ¡ que ela êÂ© experimental: basta adicionar uma variêÂ¡vel/configuraêÂ§êÂ£o no `settings.local.json` do projeto. Depois disso, recomenda-se criar uma **documentaêÂ§êÂ£o local de referêÂªncia** sobre agent teams dentro do projeto, para que o Claude consulte esse material com mais rapidez no futuro.

Na parte de **prompting**, sugere-se uma estrutura clara:

* definir primeiro o **objetivo geral**;
* informar **quantos agentes** haverêÂ¡;
* escolher o **modelo**;
* descrever o papel de cada agente;
* dizer com quem cada um deve falar;
* e deixar explêÂ­citos os **entregêÂ¡veis finais**.

Algumas boas prêÂ¡ticas:

* cada agente deve ter **responsabilidade sobre arquivos ou entregas especêÂ­ficas**;
* êÂ© importante dar **contexto completo**, porque os agentes nêÂ£o comeêÂ§am com histêÂ³rico;
* vale manter equipes pequenas, em geral **de 3 a 5 agentes**;
* e êÂ© melhor evitar agentes demais, porque isso aumenta custo e lentidêÂ£o.

No terminal com **tmux**, fica mais fêÂ¡cil acompanhar visualmente o que cada agente estêÂ¡ fazendo e atêÂ© interagir com agentes especêÂ­ficos individualmente. Isso ajuda muito no monitoramento e correêÂ§êÂ£o de rumo.

Regras prêÂ¡ticas para melhorar o uso:

* agentes devem ter **territêÂ³rios bem definidos**;
* comunicaêÂ§êÂ£o direta entre agentes êÂ© uma das maiores vantagens;
* o trabalho deve acontecer em **paralelo**, nêÂ£o apenas em sequêÂªncia;
* todos herdam permissêÂµes, arquivos, skills e MCPs da sessêÂ£o principal;
* e êÂ© possêÂ­vel usar um modo de **aprovaêÂ§êÂ£o de planos** antes da execuêÂ§êÂ£o.

Lista problemas comuns e soluêÂ§êÂµes:

* muitas interrupêÂ§êÂµes por permissêÂ£o ê¢â â prêÂ©-aprovar ferramentas/comandos;
* entregas confusas ê¢â â definir donos de arquivos;
* agente ocioso ê¢â â atribuir tarefas e dependêÂªncias mais claras;
* custo alto ê¢â â usar menos agentes;
* perda de trabalho ê¢â â salvar resultados em arquivos temporêÂ¡rios;
* aprovaêÂ§êÂµes ruins ê¢â â deixar o humano aprovar atêÂ© entender melhor o fluxo.

Por fim,  **quando usar agent teams**:

* quando o projeto êÂ© **complexo**;
* quando hêÂ¡ êÂ¡reas especializadas diferentes;
* quando tarefas precisam ser feitas **ao mesmo tempo**;
* quando agentes precisam **reagir uns aos outros**;
* e quando se busca maior qualidade.

E quando **nêÂ£o usar**:

* em tarefas simples;
* quando tudo êÂ© sequencial;
* quando todos precisam mexer no mesmo arquivo;
* ou quando o custo/tokens importa muito.

**Ideia central:**
Agent Teams sêÂ£o muito poderosos para trabalhos complexos e colaborativos, mas sêÂ³ entregam bem quando vocêÂª define claramente **papêÂ©is, contexto, comunicaêÂ§êÂ£o e entregêÂ¡veis**. Eles custam mais e sêÂ£o mais lentos, entêÂ£o devem ser usados com critêÂ©rio.

---

**ARCKHê** êÂ· 2026-03-25

https://chatgpt.com/c/69c35600-82d0-8325-b55d-4b3af3f1e35c
