# /fork /by-the-way e Contexto fork

> TêÂ³pico 4072 êÂ· 3 mensagens êÂºteis de 11 totais

---

**ARCKHê** êÂ· 2026-03-21

terminais ao mesmo tempo,
* tarefas paralelas,
* cada uma com seu prêÂ³prio gerenciamento de contexto.

A ideia êÂ© combinar:

* paralelismo,
* forks,
* e separaêÂ§êÂ£o de contexto
  para obter o mêÂ¡ximo do Claude Code.

---

### 7. Boas prêÂ¡ticas adicionais

AlêÂ©m desses 3 recursos, ele recomenda:

* manter o **`claude.md` enxuto**,
* evitar colocar informaêÂ§êÂ£o demais nesse arquivo,
* usar regras para evitar inflar desnecessariamente o contexto.

Ou seja, os trêÂªs recursos ajudam muito, mas fazem parte de uma disciplina maior de **higiene de contexto**.

---

### ConclusêÂ£o 

A mensagem central êÂ©:

> Para usar bem o Claude Code em tarefas longas, vocêÂª precisa gerenciar contexto ativamente.

Os **3 hêÂ¡bitos principais** que recomenda sêÂ£o:

* usar **`context fork`** em skills pesadas,
* usar **`****/by****-the-way`** para perguntas secundêÂ¡rias,
* usar **`****/fork****`** para explorar caminhos alternativos sem bagunêÂ§ar a conversa principal.

O resultado êÂ©:

* menos ruêÂ­do,
* menos desperdêÂ­cio de contexto,
* melhores respostas,
* mais controle sobre projetos longos.

---

**ARCKHê** êÂ· 2026-03-21

Em sessêÂµes longas no **Claude Code**, a qualidade percebida tende a cair nêÂ£o porque o modelo ê¢â¬Åfica piorê¢â¬Â, mas porque o **contexto vai ficando poluêÂ­do**. Leituras de arquivos, buscas, perguntas paralelas e tentativas sem sucesso ocupam espaêÂ§o na janela de contexto e reduzem a clareza do modelo.

A soluêÂ§êÂ£o apresentada êÂ© combinar **3 recursos** para manter o foco:

1. **`****/by****-the-way`**
2. **`****/fork****`**
3. **`context fork` em arquivos `skill.md`**

---

### 1. O problema central: excesso de contexto

Ao longo de uma sessêÂ£o longa, o Claude acumula:

* leituras de arquivos,
* resultados de busca,
* perguntas secundêÂ¡rias,
* tentativas que deram errado.

Isso gera ê¢â¬ÅruêÂ­doê¢â¬Â dentro da janela de contexto. O modelo continua sendo o mesmo, mas passa a ter **menos espaêÂ§o êÂºtil** para raciocinar sobre a tarefa principal.

---

### 2. `context fork` em `skill.md`

Esse êÂ© o recurso mais novo e o destaque 

#### Ideia principal

Ao adicionar **uma linha** no `skill.md`, uma skill pode rodar em **uma janela de contexto separada**.

#### O que isso resolve

Sem `context fork`:

* a skill faz pesquisas,
* usa ferramentas,
* traz notas brutas,
* e todo esse material vai parar no contexto principal.

Com `context fork`:

* outra instêÂ¢ncia do Claude faz o trabalho pesado em separado,
* executa buscas e tool calls fora do contexto principal,
* e devolve apenas **um resumo limpo**.

#### BenefêÂ­cio

Isso reduz o desperdêÂ­cio de tokens e evita que tarefas pesadas contaminem o fluxo principal.

---

###  Exemplo prêÂ¡tico: criar uma apresentaêÂ§êÂ£o

Ele usa um prompt para pedir ao Claude:

* buscar notas sobre **automaêÂ§êÂ£o de workflow com IA para pequenos times**,
* e com isso montar uma **apresentaêÂ§êÂ£o em PowerPoint**.

#### O que acontece

A skill roda em contexto separado, faz suas buscas e sêÂ³ devolve o necessêÂ¡rio. Depois o Claude usa esse resultado para gerar os slides.

#### Vantagem observada

Se comparar o uso de `/context` antes e depois, ainda haverêÂ¡ consumo de tokens, mas **bem menor** do que seria sem `context fork`, especialmente em skills pesadas.

---

### 3. `/by-the-way` para perguntas paralelas

Esse comando serve para fazer perguntas auxiliares sem poluir a tarefa principal.

#### Exemplos do vêÂ­deo

* ê¢â¬ÅQuantos slides usei no meu êÂºltimo workshop?ê¢â¬Â
* ê¢â¬ÅQual costuma ser a duraêÂ§êÂ£o padrêÂ£o do workshop?ê¢â¬Â
* ê¢â¬ÅQual êÂ© o link do Calendly que quero mandar para o cliente?ê¢â¬Â

#### BenefêÂ­cio

Essas perguntas:

* nêÂ£o desviam a conversa principal,
* nêÂ£o enchem o contexto com detalhes irrelevantes,
* ajudam a recuperar informaêÂ§êÂ£o êÂºtil ê¢â¬Åde passagemê¢â¬Â.

Isso funciona bem para dados guardados em arquivos como o `claude.md`.

---


### 4. `/fork` para criar uma ramificaêÂ§êÂ£o da conversa

Esse comando cria uma **subconversa** a partir do ponto atual.

#### Como funciona

* vocêÂª executa `/fork`,
* o sistema cria um novo caminho da conversa,
* fornece um identificador/oneliner para retornar ao estado anterior em outro terminal, se quiser.

#### Para que serve

Permite explorar uma nova direêÂ§êÂ£o sem estragar o fluxo principal.

No exemplo:

* a apresentaêÂ§êÂ£o V1 existe,
* ele quer experimentar uma **V2 completamente diferente**,
* entêÂ£o cria um fork e segue por esse caminho novo.

---

###  Refazer a apresentaêÂ§êÂ£o em uma nova direêÂ§êÂ£o

Dentro do fork, ele pede uma nova versêÂ£o:

* com o mesmo nêÂºmero de slides,
* mas com abordagem visual e conceitual diferente.

No comeêÂ§o ele êÂ© vago, o Claude pede mais clareza, e entêÂ£o ele explica melhor que quer reimaginar tudo mantendo a estrutura geral.

#### Resultado

A **V2** pode ficar:

* muito melhor,
* mais limpa,
* mais clara,
* mais polida,
* com mais impacto visual.

---

### 5. Valor prêÂ¡tico do `/fork`

O ponto nêÂ£o êÂ© sêÂ³ criar versêÂµes alternativas, mas permitir **exploraêÂ§êÂ£o segura**.

Com o fork, vocêÂª pode:

* testar caminhos arriscados,
* experimentar ideias,
* evitar que tentativas malsucedidas contaminem a conversa principal.

Se a nova versêÂ£o for boa, vocêÂª continua nela.
Se nêÂ£o for, a conversa original continua intacta.

---

### 6. Uso em mêÂºltiplos terminais e paralelo

Isso fica ainda mais poderoso quando vocêÂª usa:

* vêÂ¡rios

---

**ARCKHê** êÂ· 2026-03-21

https://chatgpt.com/c/69bddf83-97a4-8326-8e36-1835b450ad36
