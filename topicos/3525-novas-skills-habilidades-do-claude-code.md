# Novas Skills - Habilidades do Claude Code

> TÃ³pico 3525 Â· 11 mensagens Ãºteis de 27 totais

---

**ARCKHÉ** Â· 2026-03-05

https://youtu.be/BSjXJAYWXPw

---

**ARCKHÉ** Â· 2026-03-05

https://github.com/anthropics/skills/tree/main/skills/skill-creator

---

**ARCKHÉ** Â· 2026-03-05

https://github.com/anthropics/skills/tree/main/skills

---

**ARCKHÉ** Â· 2026-03-05

https://github.com/anthropics/skills

---

**ARCKHÉ** Â· 2026-03-05

A Anthropic descreve exatamente isso: escrever evals, rodar benchmarks e guardar resultados localmente/CI.

## Como eu rodo na prÃ¡tica (Claude Code)

### 1) Instale o Skill Creator (plugin)

* Instale o plugin **Skill Creator** no Claude Code. Ele Ã© â€œAnthropic Verifiedâ€ e funciona por **modos**: Create, Eval, Improve, Benchmark. 

### 2) Rode o Skill Creator via comando

No Claude Code, vocÃª usa:

* **`****/skill****-creator`** e escolhe o modo (Eval / Benchmark / Improve). 

> Dica: qualquer skill pode ser chamada manualmente com **`****/nome****-da-skill`**. 

---

## Validar uma skill (fluxo recomendado)

### A) Rodar **Evals** (validaÃ§Ã£o funcional)

1. Digite: **`****/skill****-creator`**
2. Escolha **Eval**
3. PeÃ§a algo do tipo: **â€œRun evals on my <nome-da-skill>â€** (o plugin sugere esse exemplo) 
4. O fluxo te guia para:

   * definir **prompts de teste** (e arquivos, se precisar)
   * dizer **â€œo que Ã© bomâ€** (critÃ©rios)
   * rodar e ver se passa/falha 

O plugin faz isso com agentes internos (Executor/Grader/Comparator/Analyzer) para executar e julgar os resultados. 

### B) Rodar **Benchmark** (validaÃ§Ã£o com nÃºmeros)

Depois que os evals existem, faÃ§a:

1. **`****/skill****-creator` â†’ Benchmark**
2. PeÃ§a: **â€œBenchmark my skill across 10 runs and show variance.â€** 

O benchmark mede:

* **pass rate**
* **tempo**
* **tokens** 

---

## â€œO creator skill fica ativo e ele avalia?â€

* **Ele nÃ£o fica avaliando â€œem backgroundâ€ automaticamente.** VocÃª **chama** o Skill Creator quando quer avaliar/otimizar. 
* O que dÃ¡ pra fazer Ã©: depois de criar seus evals, vocÃª pode **guardar os evals/resultados localmente, integrar num dashboard ou plugar em CI** (a prÃ³pria notÃ­cia sugere isso).

---

## Quando vale a pena rodar?

* **Sempre que vocÃª editar a skill** â†’ rode evals + benchmark.
* **Quando sair modelo novo** (ou atualizar infra) â†’ rode benchmark para pegar regressÃµes. 
* Se for â€œcapability upliftâ€, rode evals **sem a skill** tambÃ©m: se o modelo base passar, talvez a skill ficou redundante.

---

**ARCKHÉ** Â· 2026-03-05

## O que a Anthropic melhorou no **skill-creator**

A ideia central Ã©: **skills agora podem ser tratadas como software**, com **testes, mÃ©tricas e iteraÃ§Ã£o**, sem vocÃª precisar programar. A prÃ³pria Anthropic diz que isso ajuda autores a **verificar que a skill funciona**, **pegar regressÃµes** e **melhorar descriÃ§Ãµes** para disparar melhor. ([Claude][1])

---

## 1) Dois tipos de skills (e por que isso importa)

A Anthropic separa skills em duas categorias: ([Claude][1])

### A) **Capability uplift**

Ã‰ quando a skill â€œensina tÃ©cnicaâ€ para o Claude fazer algo **melhor do que sÃ³ no prompt** (ex.: skills de criaÃ§Ã£o de documentos). ([Claude][1])
**Risco:** com modelos novos, isso pode virar desnecessÃ¡rio (o modelo â€œaprende sozinhoâ€).

### B) **Encoded preference**

Ã‰ quando o Claude jÃ¡ sabe fazer as partes, mas a skill **organiza o workflow no jeito do seu time** (sequÃªncia, critÃ©rios, formato, fontes de dados). ([Claude][1])
**Risco:** nÃ£o Ã© â€œobsoletaâ€ tÃ£o fÃ¡cil, mas pode parar de refletir seu processo real.

âž¡ï¸ Por isso os testes (evals) sÃ£o Ãºteis para **motivos diferentes** em cada tipo: ver quando o modelo â€œultrapassouâ€ a uplift, ou checar fidelidade do workflow na encoded preference. ([Claude][1])

---

## 2) â€œEvalsâ€: testes para saber se a skill funciona mesmo

O **skill-creator agora ajuda vocÃª a escrever evals**, que sÃ£o testes do tipo: ([Claude][1])

* **defina prompts de teste** (e arquivos, se precisar)
* **descreva o que Ã© um resultado bom**
* rode e veja se a skill passa/falha

### Dois usos principais dos evals

* **Pegar regressÃµes:** algo que funcionava mÃªs passado pode mudar com modelo/infra e comeÃ§ar a falhar â€” eval te dÃ¡ sinal cedo. ([Claude][1])
* **Saber quando a skill ficou desnecessÃ¡ria:** se o **modelo base** comeÃ§a a passar nos testes **sem** a skill, a skill nÃ£o estÃ¡ quebrada â€” sÃ³ ficou redundante. ([Claude][1])

### Exemplo do post: **PDF skill**

Eles citam que a skill de PDF tinha dificuldade em formulÃ¡rios â€œnÃ£o preenchÃ­veisâ€ (sem campos), porque precisava colocar texto em coordenadas. Com evals, isolaram a falha e corrigiram ancorando posiÃ§Ã£o em coordenadas extraÃ­das do texto. ([Claude][1])

---

## 3) â€œBenchmark modeâ€: medir com nÃºmeros (nÃ£o sÃ³ â€œparece melhorâ€)

AlÃ©m de testar, agora dÃ¡ para rodar **benchmark padronizado** usando seus evals, e medir: 

* **pass rate** (quantos testes passaram)
* **tempo total**
* **tokens**

Isso Ã© Ã³timo quando:

* saiu um **modelo novo**
* vocÃª editou a skill e quer provar que melhorou

---

## 4) Multi-agent evals: mais rÃ¡pido e mais â€œlimpoâ€

Rodar eval um por um pode:

* ser lento
* â€œvazar contextoâ€ (um teste influenciar o outro)

Agora o skill-creator pode **rodar evals em paralelo**, cada um com contexto limpo, com mÃ©tricas de tokens e tempo por agente.

E tem **comparators** para A/B:

* versÃ£o A vs versÃ£o B
* com skill vs sem skill
  Eles julgam sem saber qual Ã© qual, para evitar viÃ©s. 

---

## 5) Trigger tuning: fazer a skill disparar na hora certa

Mesmo uma skill perfeita Ã© inÃºtil se nÃ£o dispara.

O post diz que, conforme vocÃª tem muitas skills, a descriÃ§Ã£o precisa ser calibrada:

* **muito ampla** â†’ dispara errado (false triggers)
* **muito estreita** â†’ nunca dispara (false negatives)

O skill-creator agora analisa a descriÃ§Ã£o com prompts de exemplo e sugere ajustes para reduzir ambos. Eles testaram em skills pÃºblicas de criaÃ§Ã£o de documentos e viram melhoria em 5 de 6. 

---

## 6) â€œO futuroâ€: skill vs especificaÃ§Ã£o pode virar a mesma coisa

A Anthropic sugere que hoje um `SKILL.md` Ã© quase um â€œplano de implementaÃ§Ã£oâ€ com passos detalhados.
No futuro, **uma descriÃ§Ã£o em linguagem natural** pode ser suficiente e o modelo â€œdescobre como fazerâ€. E eles dizem que o framework de evals Ã© um passo nessa direÃ§Ã£o.

---

**ARCKHÉ** Â· 2026-03-05

A **notÃ­cia oficial** no blog da Anthropic/Claude, publicada em **3 de marÃ§o de 2026**. 

### Resumo da notÃ­cia (o que mudou no Skill Creator)

* O **skill-creator** agora ajuda autores a **escrever evals**, **rodar benchmarks** e **manter skills funcionando** conforme os modelos evoluem. As atualizaÃ§Ãµes jÃ¡ estÃ£o disponÃ­veis no **Claude.ai** e **Cowork**, e tambÃ©m como **plugin para Claude Code** e no **repo oficial**. 

* A Anthropic percebeu que a maioria dos autores de skills sÃ£o **especialistas no assunto (SMEs)**, nÃ£o engenheiros, e por isso faltavam ferramentas para saber se a skill **ainda funciona**, **se dispara na hora certa**, e **se melhorou apÃ³s uma ediÃ§Ã£o**. 

* A notÃ­cia reforÃ§a os **dois tipos de skills**:

  * **Capability uplift** (melhora uma capacidade do modelo; pode ficar desnecessÃ¡ria conforme o modelo melhora)

  * **Encoded preference** (documenta um workflow/processo do time; tende a ser mais durÃ¡vel)

* **Evals**: agora o skill-creator ajuda a criar testes (prompts + critÃ©rios do que Ã© â€œbomâ€) para verificar se a skill estÃ¡ correta. O post cita o caso da **PDF skill**, que melhorou ao â€œancorarâ€ posicionamento em coordenadas extraÃ­das de texto.

* **Benchmarks**: modo que roda uma avaliaÃ§Ã£o padronizada e mede **taxa de sucesso (pass rate)**, **tempo decorrido** e **tokens** â€” Ãºtil apÃ³s updates do modelo ou iteraÃ§Ãµes da skill. 

* **Multi-agent evals**: para acelerar e evitar â€œcontaminaÃ§Ã£oâ€ de contexto, o skill-creator roda evals **em paralelo** com agentes independentes; e adiciona agentes â€œcomparadoresâ€ para **A/B** (ex.: versÃ£o A vs versÃ£o B, ou com skill vs sem skill).

* **Trigger tuning**: como disparar a skill na hora certa depende muito da descriÃ§Ã£o, o skill-creator agora ajuda a ajustar descriÃ§Ãµes para reduzir **falsos positivos** e **falsos negativos** (disparar errado vs nÃ£o disparar). 

* **VisÃ£o de futuro**: a Anthropic sugere que a linha entre â€œskillâ€ e â€œespecificaÃ§Ã£oâ€ pode se misturar; no futuro, uma descriÃ§Ã£o em linguagem natural pode bastar, e os **evals** seriam um passo nessa direÃ§Ã£o.

---

**ARCKHÉ** Â· 2026-03-05

https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills

---

**ARCKHÉ** Â· 2026-03-05

**As habilidades do Claude Code ficaram ainda melhores**

O Claude Code acabou de lanÃ§ar uma grande atualizaÃ§Ã£o na forma como as habilidades (skills) funcionam. O novo **Skill Creator** ajuda vocÃª a criar habilidades melhores do zero, executar **avaliaÃ§Ãµes (evals)** para testar o desempenho delas, **otimizar habilidades existentes** para maior precisÃ£o e **acionÃ¡-las de forma mais confiÃ¡vel**.

 Olha  **tudo o que mudou** e  uma **a criaÃ§Ã£o completa de uma nova habilidade **, para que vocÃª possa ver exatamente como funciona.

Se vocÃª estÃ¡ **comeÃ§ando agora no Claude Code** ou **jÃ¡ vem criando habilidades**, essa atualizaÃ§Ã£o torna **todo o fluxo de trabalho muito melhor**. ðŸš€

---

**ARCKHÉ** Â· 2026-03-05

Novas Skills - Habilidades do Claude Code

---

**ARCKHÉ** Â· 2026-03-05

https://chatgpt.com/c/69a9e40d-eb9c-832f-91a3-b34876c364c4
