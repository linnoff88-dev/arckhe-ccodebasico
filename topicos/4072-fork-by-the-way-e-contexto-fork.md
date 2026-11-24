# /fork /by-the-way e Contexto fork

> TÃ³pico 4072 Â· 3 mensagens Ãºteis de 11 totais

---

**ARCKHÉ** Â· 2026-03-21

terminais ao mesmo tempo,
* tarefas paralelas,
* cada uma com seu prÃ³prio gerenciamento de contexto.

A ideia Ã© combinar:

* paralelismo,
* forks,
* e separaÃ§Ã£o de contexto
  para obter o mÃ¡ximo do Claude Code.

---

### 7. Boas prÃ¡ticas adicionais

AlÃ©m desses 3 recursos, ele recomenda:

* manter o **`claude.md` enxuto**,
* evitar colocar informaÃ§Ã£o demais nesse arquivo,
* usar regras para evitar inflar desnecessariamente o contexto.

Ou seja, os trÃªs recursos ajudam muito, mas fazem parte de uma disciplina maior de **higiene de contexto**.

---

### ConclusÃ£o 

A mensagem central Ã©:

> Para usar bem o Claude Code em tarefas longas, vocÃª precisa gerenciar contexto ativamente.

Os **3 hÃ¡bitos principais** que recomenda sÃ£o:

* usar **`context fork`** em skills pesadas,
* usar **`****/by****-the-way`** para perguntas secundÃ¡rias,
* usar **`****/fork****`** para explorar caminhos alternativos sem bagunÃ§ar a conversa principal.

O resultado Ã©:

* menos ruÃ­do,
* menos desperdÃ­cio de contexto,
* melhores respostas,
* mais controle sobre projetos longos.

---

**ARCKHÉ** Â· 2026-03-21

Em sessÃµes longas no **Claude Code**, a qualidade percebida tende a cair nÃ£o porque o modelo â€œfica piorâ€, mas porque o **contexto vai ficando poluÃ­do**. Leituras de arquivos, buscas, perguntas paralelas e tentativas sem sucesso ocupam espaÃ§o na janela de contexto e reduzem a clareza do modelo.

A soluÃ§Ã£o apresentada Ã© combinar **3 recursos** para manter o foco:

1. **`****/by****-the-way`**
2. **`****/fork****`**
3. **`context fork` em arquivos `skill.md`**

---

### 1. O problema central: excesso de contexto

Ao longo de uma sessÃ£o longa, o Claude acumula:

* leituras de arquivos,
* resultados de busca,
* perguntas secundÃ¡rias,
* tentativas que deram errado.

Isso gera â€œruÃ­doâ€ dentro da janela de contexto. O modelo continua sendo o mesmo, mas passa a ter **menos espaÃ§o Ãºtil** para raciocinar sobre a tarefa principal.

---

### 2. `context fork` em `skill.md`

Esse Ã© o recurso mais novo e o destaque 

#### Ideia principal

Ao adicionar **uma linha** no `skill.md`, uma skill pode rodar em **uma janela de contexto separada**.

#### O que isso resolve

Sem `context fork`:

* a skill faz pesquisas,
* usa ferramentas,
* traz notas brutas,
* e todo esse material vai parar no contexto principal.

Com `context fork`:

* outra instÃ¢ncia do Claude faz o trabalho pesado em separado,
* executa buscas e tool calls fora do contexto principal,
* e devolve apenas **um resumo limpo**.

#### BenefÃ­cio

Isso reduz o desperdÃ­cio de tokens e evita que tarefas pesadas contaminem o fluxo principal.

---

###  Exemplo prÃ¡tico: criar uma apresentaÃ§Ã£o

Ele usa um prompt para pedir ao Claude:

* buscar notas sobre **automaÃ§Ã£o de workflow com IA para pequenos times**,
* e com isso montar uma **apresentaÃ§Ã£o em PowerPoint**.

#### O que acontece

A skill roda em contexto separado, faz suas buscas e sÃ³ devolve o necessÃ¡rio. Depois o Claude usa esse resultado para gerar os slides.

#### Vantagem observada

Se comparar o uso de `/context` antes e depois, ainda haverÃ¡ consumo de tokens, mas **bem menor** do que seria sem `context fork`, especialmente em skills pesadas.

---

### 3. `/by-the-way` para perguntas paralelas

Esse comando serve para fazer perguntas auxiliares sem poluir a tarefa principal.

#### Exemplos do vÃ­deo

* â€œQuantos slides usei no meu Ãºltimo workshop?â€
* â€œQual costuma ser a duraÃ§Ã£o padrÃ£o do workshop?â€
* â€œQual Ã© o link do Calendly que quero mandar para o cliente?â€

#### BenefÃ­cio

Essas perguntas:

* nÃ£o desviam a conversa principal,
* nÃ£o enchem o contexto com detalhes irrelevantes,
* ajudam a recuperar informaÃ§Ã£o Ãºtil â€œde passagemâ€.

Isso funciona bem para dados guardados em arquivos como o `claude.md`.

---


### 4. `/fork` para criar uma ramificaÃ§Ã£o da conversa

Esse comando cria uma **subconversa** a partir do ponto atual.

#### Como funciona

* vocÃª executa `/fork`,
* o sistema cria um novo caminho da conversa,
* fornece um identificador/oneliner para retornar ao estado anterior em outro terminal, se quiser.

#### Para que serve

Permite explorar uma nova direÃ§Ã£o sem estragar o fluxo principal.

No exemplo:

* a apresentaÃ§Ã£o V1 existe,
* ele quer experimentar uma **V2 completamente diferente**,
* entÃ£o cria um fork e segue por esse caminho novo.

---

###  Refazer a apresentaÃ§Ã£o em uma nova direÃ§Ã£o

Dentro do fork, ele pede uma nova versÃ£o:

* com o mesmo nÃºmero de slides,
* mas com abordagem visual e conceitual diferente.

No comeÃ§o ele Ã© vago, o Claude pede mais clareza, e entÃ£o ele explica melhor que quer reimaginar tudo mantendo a estrutura geral.

#### Resultado

A **V2** pode ficar:

* muito melhor,
* mais limpa,
* mais clara,
* mais polida,
* com mais impacto visual.

---

### 5. Valor prÃ¡tico do `/fork`

O ponto nÃ£o Ã© sÃ³ criar versÃµes alternativas, mas permitir **exploraÃ§Ã£o segura**.

Com o fork, vocÃª pode:

* testar caminhos arriscados,
* experimentar ideias,
* evitar que tentativas malsucedidas contaminem a conversa principal.

Se a nova versÃ£o for boa, vocÃª continua nela.
Se nÃ£o for, a conversa original continua intacta.

---

### 6. Uso em mÃºltiplos terminais e paralelo

Isso fica ainda mais poderoso quando vocÃª usa:

* vÃ¡rios

---

**ARCKHÉ** Â· 2026-03-21

https://chatgpt.com/c/69bddf83-97a4-8326-8e36-1835b450ad36
