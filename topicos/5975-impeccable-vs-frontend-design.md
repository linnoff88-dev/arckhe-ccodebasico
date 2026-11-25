# Impeccable vs frontend-design

> TêÂ³pico 5975 êÂ· 4 mensagens êÂºteis de 13 totais

---

**ARCKHê** êÂ· 2026-05-20

https://github.com/pbakaus/impeccable

---

**ARCKHê** êÂ· 2026-05-20

https://github.com/nexu-io/open-design

---

**ARCKHê** êÂ· 2026-05-20

ê¢âÂ Impeccable vs frontend-design

  êâ° fork enriquecido do frontend-design da Anthropic. O que ele tem a mais:

  Vantagens sobre frontend-design
  - 7 refs de domêÂ­nio carregadas sempre: typography, color/contrast (OKLCH), spatial, motion, interaction, responsive, ux-writing ê¢â¬â frontend-design tem guidance mais genêÂ©rico.
  - 23 comandos verbais (/polish, /audit, /critique, /distill, /bolder, /quieter, /harden, /animate, /typeset, /layout, /overdrive, /liveê¢â¬Â¦) ê¢â¬â vocabulêÂ¡rio compartilhado pra iterar, nêÂ£o sêÂ³
  "build me a page".
  - Detector determinêÂ­stico (CLI + extensêÂ£o): 27 regras anti-pattern + 12 crêÂ­ticas via LLM. Roda npx impeccable detect src/ sem API key, pega "AI slop" (gradiente purpleê¢â âblue, Inter em tudo,
   card-em-card, bounce easing, glow dark, linha longa, padding apertado, touch target pequeno, headings pulados).
  - Brand-vs-product register que ajusta defaults conforme contexto.
  - Comando /teach que gera PRODUCT.md + DESIGN.md na raiz como design system vivo do projeto.
  - /extract puxa tokens/componentes reutilizêÂ¡veis pro design system.
  - Apache 2.0, multi-harness (Claude Code, Cursor, Codex, Copilot, Gemini, etc).

  Onde frontend-design ainda ganha: jêÂ¡ estêÂ¡ no seu kit Anthropic local, sem instalaêÂ§êÂ£o extra; suficiente pra UI "one-shot" sem precisar de vocabulêÂ¡rio de iteraêÂ§êÂ£o.

  Utilidade no Open Design

  OD êÂ© literalmente uma plataforma que gera UIs via skills + design-systems. Impeccable encaixa em trêÂªs pontos:

  1. Design systems do OD (apps/daemon serve design-systems). As 7 refs do Impeccable (OKLCH, motion curves, spatial) sêÂ£o exatamente o tipo de conteêÂºdo curado que OD distribui como
  design-system pros agentes. DêÂ¡ pra absorver as 7 refs como um design-system "impeccable" embarcado.
  2. Skills protocol do OD (docs/skills-protocol.md). Os 23 comandos viram skills do catêÂ¡logo OD ê¢â¬â polish, critique, harden, distill sêÂ£o verbos de iteraêÂ§êÂ£o que faltam no OD atual (que êÂ© mais
   "gera do zero").
  3. Detector determinêÂ­stico como guardrail. O impeccable detect CLI pode rodar como post-generation lint nos artefatos que o daemon salva em .od/artifacts/ ê¢â¬â fecha o loop "agente gerou ê¢â â
  tem AI slop? ê¢â â re-polish". Sem API key, sem custo.

  Pra fork pessoal seu: vale instalar global (~/.claude/) jêÂ¡ que substitui/estende seu frontend-design atual com vocabulêÂ¡rio muito mais granular. Pro repo OD upstream: o êÂ¢ngulo mais forte êÂ©
  absorver as 7 refs como design-system + o detector como verificador de qualidade, nêÂ£o copiar os 23 comandos crus.

---

**ARCKHê** êÂ· 2026-05-20

https://chatgpt.com/c/6a0d4ffd-a53c-832d-a811-275086ece8e4
