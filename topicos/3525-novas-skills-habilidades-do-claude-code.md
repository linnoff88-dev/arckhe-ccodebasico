# Novas Skills - Habilidades do Claude Code

> TêÂ³pico 3525 êÂ· 11 mensagens êÂºteis de 27 totais

---

**ARCKHê** êÂ· 2026-03-05

https://youtu.be/BSjXJAYWXPw

---

**ARCKHê** êÂ· 2026-03-05

https://github.com/anthropics/skills/tree/main/skills/skill-creator

---

**ARCKHê** êÂ· 2026-03-05

https://github.com/anthropics/skills/tree/main/skills

---

**ARCKHê** êÂ· 2026-03-05

https://github.com/anthropics/skills

---

**ARCKHê** êÂ· 2026-03-05

A Anthropic descreve exatamente isso: escrever evals, rodar benchmarks e guardar resultados localmente/CI.

## Como eu rodo na prêÂ¡tica (Claude Code)

### 1) Instale o Skill Creator (plugin)

* Instale o plugin **Skill Creator** no Claude Code. Ele êÂ© ê¢â¬ÅAnthropic Verifiedê¢â¬Â e funciona por **modos**: Create, Eval, Improve, Benchmark. 

### 2) Rode o Skill Creator via comando

No Claude Code, vocêÂª usa:

* **`****/skill****-creator`** e escolhe o modo (Eval / Benchmark / Improve). 

> Dica: qualquer skill pode ser chamada manualmente com **`****/nome****-da-skill`**. 

---

## Validar uma skill (fluxo recomendado)

### A) Rodar **Evals** (validaêÂ§êÂ£o funcional)

1. Digite: **`****/skill****-creator`**
2. Escolha **Eval**
3. PeêÂ§a algo do tipo: **ê¢â¬ÅRun evals on my <nome-da-skill>ê¢â¬Â** (o plugin sugere esse exemplo) 
4. O fluxo te guia para:

   * definir **prompts de teste** (e arquivos, se precisar)
   * dizer **ê¢â¬Åo que êÂ© bomê¢â¬Â** (critêÂ©rios)
   * rodar e ver se passa/falha 

O plugin faz isso com agentes internos (Executor/Grader/Comparator/Analyzer) para executar e julgar os resultados. 

### B) Rodar **Benchmark** (validaêÂ§êÂ£o com nêÂºmeros)

Depois que os evals existem, faêÂ§a:

1. **`****/skill****-creator` ê¢â â Benchmark**
2. PeêÂ§a: **ê¢â¬ÅBenchmark my skill across 10 runs and show variance.ê¢â¬Â** 

O benchmark mede:

* **pass rate**
* **tempo**
* **tokens** 

---

## ê¢â¬ÅO creator skill fica ativo e ele avalia?ê¢â¬Â

* **Ele nêÂ£o fica avaliando ê¢â¬Åem backgroundê¢â¬Â automaticamente.** VocêÂª **chama** o Skill Creator quando quer avaliar/otimizar. 
* O que dêÂ¡ pra fazer êÂ©: depois de criar seus evals, vocêÂª pode **guardar os evals/resultados localmente, integrar num dashboard ou plugar em CI** (a prêÂ³pria notêÂ­cia sugere isso).

---

## Quando vale a pena rodar?

* **Sempre que vocêÂª editar a skill** ê¢â â rode evals + benchmark.
* **Quando sair modelo novo** (ou atualizar infra) ê¢â â rode benchmark para pegar regressêÂµes. 
* Se for ê¢â¬Åcapability upliftê¢â¬Â, rode evals **sem a skill** tambêÂ©m: se o modelo base passar, talvez a skill ficou redundante.

---

**ARCKHê** êÂ· 2026-03-05

## O que a Anthropic melhorou no **skill-creator**

A ideia central êÂ©: **skills agora podem ser tratadas como software**, com **testes, mêÂ©tricas e iteraêÂ§êÂ£o**, sem vocêÂª precisar programar. A prêÂ³pria Anthropic diz que isso ajuda autores a **verificar que a skill funciona**, **pegar regressêÂµes** e **melhorar descriêÂ§êÂµes** para disparar melhor. ([Claude][1])

---

## 1) Dois tipos de skills (e por que isso importa)

A Anthropic separa skills em duas categorias: ([Claude][1])

### A) **Capability uplift**

êâ° quando a skill ê¢â¬Åensina têÂ©cnicaê¢â¬Â para o Claude fazer algo **melhor do que sêÂ³ no prompt** (ex.: skills de criaêÂ§êÂ£o de documentos). ([Claude][1])
**Risco:** com modelos novos, isso pode virar desnecessêÂ¡rio (o modelo ê¢â¬Åaprende sozinhoê¢â¬Â).

### B) **Encoded preference**

êâ° quando o Claude jêÂ¡ sabe fazer as partes, mas a skill **organiza o workflow no jeito do seu time** (sequêÂªncia, critêÂ©rios, formato, fontes de dados). ([Claude][1])
**Risco:** nêÂ£o êÂ© ê¢â¬Åobsoletaê¢â¬Â têÂ£o fêÂ¡cil, mas pode parar de refletir seu processo real.

ê¢Å¾Â¡ê¯Â¸Â Por isso os testes (evals) sêÂ£o êÂºteis para **motivos diferentes** em cada tipo: ver quando o modelo ê¢â¬Åultrapassouê¢â¬Â a uplift, ou checar fidelidade do workflow na encoded preference. ([Claude][1])

---

## 2) ê¢â¬ÅEvalsê¢â¬Â: testes para saber se a skill funciona mesmo

O **skill-creator agora ajuda vocêÂª a escrever evals**, que sêÂ£o testes do tipo: ([Claude][1])

* **defina prompts de teste** (e arquivos, se precisar)
* **descreva o que êÂ© um resultado bom**
* rode e veja se a skill passa/falha

### Dois usos principais dos evals

* **Pegar regressêÂµes:** algo que funcionava mêÂªs passado pode mudar com modelo/infra e comeêÂ§ar a falhar ê¢â¬â eval te dêÂ¡ sinal cedo. ([Claude][1])
* **Saber quando a skill ficou desnecessêÂ¡ria:** se o **modelo base** comeêÂ§a a passar nos testes **sem** a skill, a skill nêÂ£o estêÂ¡ quebrada ê¢â¬â sêÂ³ ficou redundante. ([Claude][1])

### Exemplo do post: **PDF skill**

Eles citam que a skill de PDF tinha dificuldade em formulêÂ¡rios ê¢â¬ÅnêÂ£o preenchêÂ­veisê¢â¬Â (sem campos), porque precisava colocar texto em coordenadas. Com evals, isolaram a falha e corrigiram ancorando posiêÂ§êÂ£o em coordenadas extraêÂ­das do texto. ([Claude][1])

---

## 3) ê¢â¬ÅBenchmark modeê¢â¬Â: medir com nêÂºmeros (nêÂ£o sêÂ³ ê¢â¬Åparece melhorê¢â¬Â)

AlêÂ©m de testar, agora dêÂ¡ para rodar **benchmark padronizado** usando seus evals, e medir: 

* **pass rate** (quantos testes passaram)
* **tempo total**
* **tokens**

Isso êÂ© êÂ³timo quando:

* saiu um **modelo novo**
* vocêÂª editou a skill e quer provar que melhorou

---

## 4) Multi-agent evals: mais rêÂ¡pido e mais ê¢â¬Ålimpoê¢â¬Â

Rodar eval um por um pode:

* ser lento
* ê¢â¬Åvazar contextoê¢â¬Â (um teste influenciar o outro)

Agora o skill-creator pode **rodar evals em paralelo**, cada um com contexto limpo, com mêÂ©tricas de tokens e tempo por agente.

E tem **comparators** para A/B:

* versêÂ£o A vs versêÂ£o B
* com skill vs sem skill
  Eles julgam sem saber qual êÂ© qual, para evitar viêÂ©s. 

---

## 5) Trigger tuning: fazer a skill disparar na hora certa

Mesmo uma skill perfeita êÂ© inêÂºtil se nêÂ£o dispara.

O post diz que, conforme vocêÂª tem muitas skills, a descriêÂ§êÂ£o precisa ser calibrada:

* **muito ampla** ê¢â â dispara errado (false triggers)
* **muito estreita** ê¢â â nunca dispara (false negatives)

O skill-creator agora analisa a descriêÂ§êÂ£o com prompts de exemplo e sugere ajustes para reduzir ambos. Eles testaram em skills pêÂºblicas de criaêÂ§êÂ£o de documentos e viram melhoria em 5 de 6. 

---

## 6) ê¢â¬ÅO futuroê¢â¬Â: skill vs especificaêÂ§êÂ£o pode virar a mesma coisa

A Anthropic sugere que hoje um `SKILL.md` êÂ© quase um ê¢â¬Åplano de implementaêÂ§êÂ£oê¢â¬Â com passos detalhados.
No futuro, **uma descriêÂ§êÂ£o em linguagem natural** pode ser suficiente e o modelo ê¢â¬Ådescobre como fazerê¢â¬Â. E eles dizem que o framework de evals êÂ© um passo nessa direêÂ§êÂ£o.

---

**ARCKHê** êÂ· 2026-03-05

A **notêÂ­cia oficial** no blog da Anthropic/Claude, publicada em **3 de marêÂ§o de 2026**. 

### Resumo da notêÂ­cia (o que mudou no Skill Creator)

* O **skill-creator** agora ajuda autores a **escrever evals**, **rodar benchmarks** e **manter skills funcionando** conforme os modelos evoluem. As atualizaêÂ§êÂµes jêÂ¡ estêÂ£o disponêÂ­veis no **Claude.ai** e **Cowork**, e tambêÂ©m como **plugin para Claude Code** e no **repo oficial**. 

* A Anthropic percebeu que a maioria dos autores de skills sêÂ£o **especialistas no assunto (SMEs)**, nêÂ£o engenheiros, e por isso faltavam ferramentas para saber se a skill **ainda funciona**, **se dispara na hora certa**, e **se melhorou apêÂ³s uma ediêÂ§êÂ£o**. 

* A notêÂ­cia reforêÂ§a os **dois tipos de skills**:

  * **Capability uplift** (melhora uma capacidade do modelo; pode ficar desnecessêÂ¡ria conforme o modelo melhora)

  * **Encoded preference** (documenta um workflow/processo do time; tende a ser mais durêÂ¡vel)

* **Evals**: agora o skill-creator ajuda a criar testes (prompts + critêÂ©rios do que êÂ© ê¢â¬Åbomê¢â¬Â) para verificar se a skill estêÂ¡ correta. O post cita o caso da **PDF skill**, que melhorou ao ê¢â¬Åancorarê¢â¬Â posicionamento em coordenadas extraêÂ­das de texto.

* **Benchmarks**: modo que roda uma avaliaêÂ§êÂ£o padronizada e mede **taxa de sucesso (pass rate)**, **tempo decorrido** e **tokens** ê¢â¬â êÂºtil apêÂ³s updates do modelo ou iteraêÂ§êÂµes da skill. 

* **Multi-agent evals**: para acelerar e evitar ê¢â¬ÅcontaminaêÂ§êÂ£oê¢â¬Â de contexto, o skill-creator roda evals **em paralelo** com agentes independentes; e adiciona agentes ê¢â¬Åcomparadoresê¢â¬Â para **A/B** (ex.: versêÂ£o A vs versêÂ£o B, ou com skill vs sem skill).

* **Trigger tuning**: como disparar a skill na hora certa depende muito da descriêÂ§êÂ£o, o skill-creator agora ajuda a ajustar descriêÂ§êÂµes para reduzir **falsos positivos** e **falsos negativos** (disparar errado vs nêÂ£o disparar). 

* **VisêÂ£o de futuro**: a Anthropic sugere que a linha entre ê¢â¬Åskillê¢â¬Â e ê¢â¬ÅespecificaêÂ§êÂ£oê¢â¬Â pode se misturar; no futuro, uma descriêÂ§êÂ£o em linguagem natural pode bastar, e os **evals** seriam um passo nessa direêÂ§êÂ£o.

---

**ARCKHê** êÂ· 2026-03-05

https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills

---

**ARCKHê** êÂ· 2026-03-05

**As habilidades do Claude Code ficaram ainda melhores**

O Claude Code acabou de lanêÂ§ar uma grande atualizaêÂ§êÂ£o na forma como as habilidades (skills) funcionam. O novo **Skill Creator** ajuda vocêÂª a criar habilidades melhores do zero, executar **avaliaêÂ§êÂµes (evals)** para testar o desempenho delas, **otimizar habilidades existentes** para maior precisêÂ£o e **acionêÂ¡-las de forma mais confiêÂ¡vel**.

 Olha  **tudo o que mudou** e  uma **a criaêÂ§êÂ£o completa de uma nova habilidade **, para que vocêÂª possa ver exatamente como funciona.

Se vocêÂª estêÂ¡ **comeêÂ§ando agora no Claude Code** ou **jêÂ¡ vem criando habilidades**, essa atualizaêÂ§êÂ£o torna **todo o fluxo de trabalho muito melhor**. ê°Å¸Å¡â¬

---

**ARCKHê** êÂ· 2026-03-05

Novas Skills - Habilidades do Claude Code

---

**ARCKHê** êÂ· 2026-03-05

https://chatgpt.com/c/69a9e40d-eb9c-832f-91a3-b34876c364c4
