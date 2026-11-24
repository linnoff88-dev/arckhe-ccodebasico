# Impeccable vs frontend-design

> TÃ³pico 5975 Â· 4 mensagens Ãºteis de 13 totais

---

**ARCKHÉ** Â· 2026-05-20

https://github.com/pbakaus/impeccable

---

**ARCKHÉ** Â· 2026-05-20

https://github.com/nexu-io/open-design

---

**ARCKHÉ** Â· 2026-05-20

â— Impeccable vs frontend-design

  Ã‰ fork enriquecido do frontend-design da Anthropic. O que ele tem a mais:

  Vantagens sobre frontend-design
  - 7 refs de domÃ­nio carregadas sempre: typography, color/contrast (OKLCH), spatial, motion, interaction, responsive, ux-writing â€” frontend-design tem guidance mais genÃ©rico.
  - 23 comandos verbais (/polish, /audit, /critique, /distill, /bolder, /quieter, /harden, /animate, /typeset, /layout, /overdrive, /liveâ€¦) â€” vocabulÃ¡rio compartilhado pra iterar, nÃ£o sÃ³
  "build me a page".
  - Detector determinÃ­stico (CLI + extensÃ£o): 27 regras anti-pattern + 12 crÃ­ticas via LLM. Roda npx impeccable detect src/ sem API key, pega "AI slop" (gradiente purpleâ†’blue, Inter em tudo,
   card-em-card, bounce easing, glow dark, linha longa, padding apertado, touch target pequeno, headings pulados).
  - Brand-vs-product register que ajusta defaults conforme contexto.
  - Comando /teach que gera PRODUCT.md + DESIGN.md na raiz como design system vivo do projeto.
  - /extract puxa tokens/componentes reutilizÃ¡veis pro design system.
  - Apache 2.0, multi-harness (Claude Code, Cursor, Codex, Copilot, Gemini, etc).

  Onde frontend-design ainda ganha: jÃ¡ estÃ¡ no seu kit Anthropic local, sem instalaÃ§Ã£o extra; suficiente pra UI "one-shot" sem precisar de vocabulÃ¡rio de iteraÃ§Ã£o.

  Utilidade no Open Design

  OD Ã© literalmente uma plataforma que gera UIs via skills + design-systems. Impeccable encaixa em trÃªs pontos:

  1. Design systems do OD (apps/daemon serve design-systems). As 7 refs do Impeccable (OKLCH, motion curves, spatial) sÃ£o exatamente o tipo de conteÃºdo curado que OD distribui como
  design-system pros agentes. DÃ¡ pra absorver as 7 refs como um design-system "impeccable" embarcado.
  2. Skills protocol do OD (docs/skills-protocol.md). Os 23 comandos viram skills do catÃ¡logo OD â€” polish, critique, harden, distill sÃ£o verbos de iteraÃ§Ã£o que faltam no OD atual (que Ã© mais
   "gera do zero").
  3. Detector determinÃ­stico como guardrail. O impeccable detect CLI pode rodar como post-generation lint nos artefatos que o daemon salva em .od/artifacts/ â€” fecha o loop "agente gerou â†’
  tem AI slop? â†’ re-polish". Sem API key, sem custo.

  Pra fork pessoal seu: vale instalar global (~/.claude/) jÃ¡ que substitui/estende seu frontend-design atual com vocabulÃ¡rio muito mais granular. Pro repo OD upstream: o Ã¢ngulo mais forte Ã©
  absorver as 7 refs como design-system + o detector como verificador de qualidade, nÃ£o copiar os 23 comandos crus.

---

**ARCKHÉ** Â· 2026-05-20

https://chatgpt.com/c/6a0d4ffd-a53c-832d-a811-275086ece8e4
