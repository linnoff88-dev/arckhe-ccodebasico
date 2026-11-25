# Assistente Juridico

> TêÂ³pico 6098 êÂ· 5 mensagens êÂºteis de 15 totais

---

**ARCKHê** êÂ· 2026-05-23

VocêÂª coloca o documento **no seu prêÂ³prio computador/projeto**, e passa o **caminho do arquivo** no comando.

Exemplo:

```/legal review contrato.pdf```

ou, se estiver em uma pasta:

```/legal review ./documentos/contrato.pdf```

Ele **nêÂ£o parece ê¢â¬Åvarrer uma pasta automaticamenteê¢â¬Â sozinho**. Pelo que o projeto mostra, os comandos recebem um **arquivo especêÂ­fico**, uma **URL** ou texto colado, dependendo do comando. Por exemplo, o skill de comparaêÂ§êÂ£o êÂ© ativado com `/legal compare <file1> <file2>`, onde cada entrada pode ser caminho de arquivo, URL ou texto colado. ([RuleSkill][1])

EntêÂ£o o fluxo seria:

1. Instalar o projeto no Claude Code.
2. Abrir o Claude Code dentro da pasta onde estêÂ£o seus documentos, ou informar o caminho completo.
3. Rodar algo como:

```/legal review contrato-cliente.pdf```

ou

```/legal risks contrato-cliente.docx```

O README diz que ele instala skills, agentes e scripts para o Claude Code, incluindo revisêÂ£o de contratos, anêÂ¡lise de riscos e geraêÂ§êÂ£o de relatêÂ³rios PDF. 

Se vocêÂª quer que ele analise **todos os PDFs de uma pasta**, provavelmente teria que criar um script ou adaptar o comando para rodar em lote, por exemplo:

```for file in ./contratos/*.pdf; do
  claude "/legal review $file"
done```

Mas isso jêÂ¡ seria uma automaêÂ§êÂ£o extra; o projeto, pelo que aparece, trabalha principalmente com **um documento por comando**.

---

**ARCKHê** êÂ· 2026-05-23

Esse projeto êÂ© um **assistente jurêÂ­dico para Claude Code**. Ele instala um conjunto de ê¢â¬Åskillsê¢â¬Â e agentes para analisar contratos, gerar documentos legais simples e criar relatêÂ³rios em PDF. O README descreve o objetivo como: revisar contratos, apontar riscos, gerar NDAs, checar compliance, sugerir estratêÂ©gias de negociaêÂ§êÂ£o e produzir relatêÂ³rios prontos para cliente.  

Na prêÂ¡tica, ele oferece comandos como:

* `/legal review <file>`: revisêÂ£o completa de contrato, com pontuaêÂ§êÂ£o de seguranêÂ§a, anêÂ¡lise clêÂ¡usula por clêÂ¡usula e recomendaêÂ§êÂµes.
* `/legal risks <file>`: anêÂ¡lise profunda de riscos e possêÂ­vel exposiêÂ§êÂ£o financeira.
* `/legal compare <file1> <file2>`: comparaêÂ§êÂ£o entre duas versêÂµes de contrato.
* `/legal plain <file>`: traduêÂ§êÂ£o de ê¢â¬ÅjuridiquêÂªsê¢â¬Â para linguagem simples.
* `/legal negotiate <file>`: gera contrapropostas e textos alternativos para clêÂ¡usulas desfavorêÂ¡veis.
* `/legal nda <description>`: gera NDA.
* `/legal terms <url>` e `/legal privacy <url>`: gera termos de uso e polêÂ­tica de privacidade para sites.
* `/legal compliance <url>`: checa lacunas de compliance como GDPR, CCPA, ADA, PCI-DSS, CAN-SPAM e SOC 2.
* `/legal report-pdf`: gera relatêÂ³rio profissional em PDF.  

O diferencial anunciado êÂ© o comando `/legal review`, que roda **5 agentes em paralelo**: analista de clêÂ¡usulas, avaliador de riscos, verificador de compliance, mapeador de obrigaêÂ§êÂµes e motor de recomendaêÂ§êÂµes. Esses resultados sêÂ£o agregados em um relatêÂ³rio êÂºnico com um ê¢â¬ÅContract Safety Scoreê¢â¬Â. 

Tecnicamente, o repositêÂ³rio tem pastas para `skills`, `agents`, `scripts`, `templates` e um instalador `install.sh`. Ele depende de **Claude Code**, uma chave ativa da Anthropic, Python 3.8+ e `reportlab` para geraêÂ§êÂ£o de PDF.  

Importante: ele **nêÂ£o êÂ© um advogado** nem substitui assessoria jurêÂ­dica. O prêÂ³prio projeto diz que êÂ© apenas para fins educacionais/informativos e recomenda revisêÂ£o por advogado qualificado antes de assinar qualquer contrato.

---

**ARCKHê** êÂ· 2026-05-23

https://github.com/zubair-trabzada/ai-legal-claude

---

**ARCKHê** êÂ· 2026-05-23

**Assistente jurêÂ­dico para Claude Code**

---

**ARCKHê** êÂ· 2026-05-23

https://chatgpt.com/c/6a122ec4-7b40-8327-8915-ea285f085168
