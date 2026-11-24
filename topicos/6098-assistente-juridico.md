# Assistente Juridico

> TÃ³pico 6098 Â· 5 mensagens Ãºteis de 15 totais

---

**ARCKHÉ** Â· 2026-05-23

VocÃª coloca o documento **no seu prÃ³prio computador/projeto**, e passa o **caminho do arquivo** no comando.

Exemplo:

```/legal review contrato.pdf```

ou, se estiver em uma pasta:

```/legal review ./documentos/contrato.pdf```

Ele **nÃ£o parece â€œvarrer uma pasta automaticamenteâ€ sozinho**. Pelo que o projeto mostra, os comandos recebem um **arquivo especÃ­fico**, uma **URL** ou texto colado, dependendo do comando. Por exemplo, o skill de comparaÃ§Ã£o Ã© ativado com `/legal compare <file1> <file2>`, onde cada entrada pode ser caminho de arquivo, URL ou texto colado. ([RuleSkill][1])

EntÃ£o o fluxo seria:

1. Instalar o projeto no Claude Code.
2. Abrir o Claude Code dentro da pasta onde estÃ£o seus documentos, ou informar o caminho completo.
3. Rodar algo como:

```/legal review contrato-cliente.pdf```

ou

```/legal risks contrato-cliente.docx```

O README diz que ele instala skills, agentes e scripts para o Claude Code, incluindo revisÃ£o de contratos, anÃ¡lise de riscos e geraÃ§Ã£o de relatÃ³rios PDF. 

Se vocÃª quer que ele analise **todos os PDFs de uma pasta**, provavelmente teria que criar um script ou adaptar o comando para rodar em lote, por exemplo:

```for file in ./contratos/*.pdf; do
  claude "/legal review $file"
done```

Mas isso jÃ¡ seria uma automaÃ§Ã£o extra; o projeto, pelo que aparece, trabalha principalmente com **um documento por comando**.

---

**ARCKHÉ** Â· 2026-05-23

Esse projeto Ã© um **assistente jurÃ­dico para Claude Code**. Ele instala um conjunto de â€œskillsâ€ e agentes para analisar contratos, gerar documentos legais simples e criar relatÃ³rios em PDF. O README descreve o objetivo como: revisar contratos, apontar riscos, gerar NDAs, checar compliance, sugerir estratÃ©gias de negociaÃ§Ã£o e produzir relatÃ³rios prontos para cliente.  

Na prÃ¡tica, ele oferece comandos como:

* `/legal review <file>`: revisÃ£o completa de contrato, com pontuaÃ§Ã£o de seguranÃ§a, anÃ¡lise clÃ¡usula por clÃ¡usula e recomendaÃ§Ãµes.
* `/legal risks <file>`: anÃ¡lise profunda de riscos e possÃ­vel exposiÃ§Ã£o financeira.
* `/legal compare <file1> <file2>`: comparaÃ§Ã£o entre duas versÃµes de contrato.
* `/legal plain <file>`: traduÃ§Ã£o de â€œjuridiquÃªsâ€ para linguagem simples.
* `/legal negotiate <file>`: gera contrapropostas e textos alternativos para clÃ¡usulas desfavorÃ¡veis.
* `/legal nda <description>`: gera NDA.
* `/legal terms <url>` e `/legal privacy <url>`: gera termos de uso e polÃ­tica de privacidade para sites.
* `/legal compliance <url>`: checa lacunas de compliance como GDPR, CCPA, ADA, PCI-DSS, CAN-SPAM e SOC 2.
* `/legal report-pdf`: gera relatÃ³rio profissional em PDF.  

O diferencial anunciado Ã© o comando `/legal review`, que roda **5 agentes em paralelo**: analista de clÃ¡usulas, avaliador de riscos, verificador de compliance, mapeador de obrigaÃ§Ãµes e motor de recomendaÃ§Ãµes. Esses resultados sÃ£o agregados em um relatÃ³rio Ãºnico com um â€œContract Safety Scoreâ€. 

Tecnicamente, o repositÃ³rio tem pastas para `skills`, `agents`, `scripts`, `templates` e um instalador `install.sh`. Ele depende de **Claude Code**, uma chave ativa da Anthropic, Python 3.8+ e `reportlab` para geraÃ§Ã£o de PDF.  

Importante: ele **nÃ£o Ã© um advogado** nem substitui assessoria jurÃ­dica. O prÃ³prio projeto diz que Ã© apenas para fins educacionais/informativos e recomenda revisÃ£o por advogado qualificado antes de assinar qualquer contrato.

---

**ARCKHÉ** Â· 2026-05-23

https://github.com/zubair-trabzada/ai-legal-claude

---

**ARCKHÉ** Â· 2026-05-23

**Assistente jurÃ­dico para Claude Code**

---

**ARCKHÉ** Â· 2026-05-23

https://chatgpt.com/c/6a122ec4-7b40-8327-8915-ea285f085168
