# Times de Agentes

> TÃ³pico 4234 Â· 3 mensagens Ãºteis de 13 totais

---

**ARCKHÉ** Â· 2026-03-25

Direto ao ponto.

**1) Verifique a versÃ£o**
Agent Teams requer **Claude Code v2.1.32 ou superior**. ([Claude][1])

```claude --version```

**2) Habilite o recurso**
A Anthropic diz para ativar `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` no ambiente ou no `settings.json`. ([Claude][1])

OpÃ§Ã£o rÃ¡pida no terminal atual:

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
Dentro do Claude Code, use linguagem natural. Exemplo prÃ¡tico: ([Claude][1])

```Crie um agent team com 3 teammates usando Sonnet.
Objetivo: construir uma landing page de startup de IA.

Teammate 1: Front-end developer
- cuidar de layout, componentes e animaÃ§Ãµes
- entregar interface pronta

Teammate 2: Back-end developer
- cuidar de API mock, estrutura de dados e integraÃ§Ãµes
- entregar serviÃ§os necessÃ¡rios para a UI

Teammate 3: QA agent
- validar fluxo, achar bugs e devolver correÃ§Ãµes para os devs
- sÃ³ marcar como concluÃ­do quando os problemas crÃ­ticos forem resolvidos

EntregÃ¡veis finais:
- app rodando localmente
- relatÃ³rio de testes
- resumo do que foi feito```

**5) ForÃ§ar modo simples no mesmo terminal**
Se quiser evitar split panes:

```claude --teammate-mode in-process```

O modo `in-process` funciona em qualquer terminal; split panes pedem `tmux` ou iTerm2. ([Claude][1])

**6) Usar com tmux**
Se quiser ver cada agente em um painel separado, a doc recomenda `tmux` e cita `tmux -CC` no iTerm2 como entrada sugerida. ([Claude][1])

Exemplo:

```tmux
claude```

Se precisar limpar sessÃ£o travada depois:

```tmux ls
tmux kill-session -t NOME_DA_SESSAO```

([Claude][1])

**7) Comandos Ãºteis em linguagem natural**
Durante a execuÃ§Ã£o, vocÃª pode pedir coisas assim: ([Claude][1])

```Use Sonnet para cada teammate.```

```Exija aprovaÃ§Ã£o de plano antes de implementar.```

```PeÃ§a para o researcher teammate encerrar.```

```Clean up the team```

**8) Quando usar**
Use quando houver trabalho em paralelo, como frontend + backend + testes, pesquisa em paralelo, ou hipÃ³teses concorrentes de debug. Para tarefas sequenciais, simples, ou com muita ediÃ§Ã£o no mesmo arquivo, a prÃ³pria doc recomenda sessÃ£o Ãºnica ou subagents. ([Claude][1])

**Setup mÃ­nimo completo**

```mkdir -p .claude
cat > .claude/settings.local.json <<'EOF'
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
EOF

claude --teammate-mode in-process```

Depois, jÃ¡ dentro do Claude:

```Crie um agent team com 3 teammates usando Sonnet: front-end, back-end e QA. Objetivo: construir uma landing page completa e validar tudo antes de encerrar.```

Posso te passar agora um **template de prompt pronto** para usar em projeto React/Node.

[1]: https://code.claude.com/docs/en/agent-teams "Orchestrate teams of Claude Code sessions - Claude Code Docs"

---

**ARCKHÉ** Â· 2026-03-25

**Agent Teams no Claude Code** para obter resultados melhores do que com um Ãºnico agente ou com subagentes simples.

**Resumo do conteÃºdo:**

Um **agent team** Ã© formado por vÃ¡rios agentes especializados trabalhando juntos sob coordenaÃ§Ã£o de um agente principal. No exemplo, um time com **front-end**, **back-end** e **QA**. Esses agentes trabalham **em paralelo**, compartilham uma lista de tarefas e podem **conversar entre si**, o que permite ciclos de revisÃ£o: os devs entregam para o QA, o QA encontra erros, e o trabalho volta para correÃ§Ã£o atÃ© ficar bom.

A principal diferenÃ§a em relaÃ§Ã£o a **subagentes** Ã© que subagentes trabalham mais isolados e retornam resultados ao agente principal, enquanto **agent teams colaboram entre si diretamente**, como uma equipe real com funÃ§Ãµes complementares.

**Como ativar a funÃ§Ã£o**, jÃ¡ que ela Ã© experimental: basta adicionar uma variÃ¡vel/configuraÃ§Ã£o no `settings.local.json` do projeto. Depois disso, recomenda-se criar uma **documentaÃ§Ã£o local de referÃªncia** sobre agent teams dentro do projeto, para que o Claude consulte esse material com mais rapidez no futuro.

Na parte de **prompting**, sugere-se uma estrutura clara:

* definir primeiro o **objetivo geral**;
* informar **quantos agentes** haverÃ¡;
* escolher o **modelo**;
* descrever o papel de cada agente;
* dizer com quem cada um deve falar;
* e deixar explÃ­citos os **entregÃ¡veis finais**.

Algumas boas prÃ¡ticas:

* cada agente deve ter **responsabilidade sobre arquivos ou entregas especÃ­ficas**;
* Ã© importante dar **contexto completo**, porque os agentes nÃ£o comeÃ§am com histÃ³rico;
* vale manter equipes pequenas, em geral **de 3 a 5 agentes**;
* e Ã© melhor evitar agentes demais, porque isso aumenta custo e lentidÃ£o.

No terminal com **tmux**, fica mais fÃ¡cil acompanhar visualmente o que cada agente estÃ¡ fazendo e atÃ© interagir com agentes especÃ­ficos individualmente. Isso ajuda muito no monitoramento e correÃ§Ã£o de rumo.

Regras prÃ¡ticas para melhorar o uso:

* agentes devem ter **territÃ³rios bem definidos**;
* comunicaÃ§Ã£o direta entre agentes Ã© uma das maiores vantagens;
* o trabalho deve acontecer em **paralelo**, nÃ£o apenas em sequÃªncia;
* todos herdam permissÃµes, arquivos, skills e MCPs da sessÃ£o principal;
* e Ã© possÃ­vel usar um modo de **aprovaÃ§Ã£o de planos** antes da execuÃ§Ã£o.

Lista problemas comuns e soluÃ§Ãµes:

* muitas interrupÃ§Ãµes por permissÃ£o â†’ prÃ©-aprovar ferramentas/comandos;
* entregas confusas â†’ definir donos de arquivos;
* agente ocioso â†’ atribuir tarefas e dependÃªncias mais claras;
* custo alto â†’ usar menos agentes;
* perda de trabalho â†’ salvar resultados em arquivos temporÃ¡rios;
* aprovaÃ§Ãµes ruins â†’ deixar o humano aprovar atÃ© entender melhor o fluxo.

Por fim,  **quando usar agent teams**:

* quando o projeto Ã© **complexo**;
* quando hÃ¡ Ã¡reas especializadas diferentes;
* quando tarefas precisam ser feitas **ao mesmo tempo**;
* quando agentes precisam **reagir uns aos outros**;
* e quando se busca maior qualidade.

E quando **nÃ£o usar**:

* em tarefas simples;
* quando tudo Ã© sequencial;
* quando todos precisam mexer no mesmo arquivo;
* ou quando o custo/tokens importa muito.

**Ideia central:**
Agent Teams sÃ£o muito poderosos para trabalhos complexos e colaborativos, mas sÃ³ entregam bem quando vocÃª define claramente **papÃ©is, contexto, comunicaÃ§Ã£o e entregÃ¡veis**. Eles custam mais e sÃ£o mais lentos, entÃ£o devem ser usados com critÃ©rio.

---

**ARCKHÉ** Â· 2026-03-25

https://chatgpt.com/c/69c35600-82d0-8325-b55d-4b3af3f1e35c
