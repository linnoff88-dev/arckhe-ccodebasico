#!/usr/bin/env node
/**
 * Processa conteÃºdo do grupo Claude Code (ARCKHÉ) â†’ ccodebasico/
 * Fonte: telegramtopicosindex/out2/3012468959/
 * Adaptado de codexbasico/processar.js (domÃ­nio Claude Code).
 */

const fs = require('fs');
const path = require('path');

const BASE_IN  = '/home/nmaldaner/projetos/telegramtopicosindex/out2/3012468959';
const BASE_OUT = '/home/nmaldaner/projetos/ccodebasico';
const CANAL    = 'https://t.me/c/3012468959';
const META     = JSON.parse(fs.readFileSync(path.join(BASE_IN, 'grupo_metadata.json')));

// ---------------------------------------------------------------------------
// Parse
// ---------------------------------------------------------------------------
function parseTopic(topicId, title) {
  const file = path.join(BASE_IN, String(topicId), 'content.txt');
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf8');

  const msgs = [];
  // Split on MENSAGEM N header (works regardless of separator style)
  const blocks = raw.split(/\nMENSAGEM \d+\n/);

  for (const block of blocks) {
    const autorM = block.match(/^Autor:\s*(.+)$/m);
    const dataM  = block.match(/^Data:\s*(.+)$/m);
    const textoM = block.match(/Texto:\n([\s\S]*)/m);

    if (!autorM) continue;

    const autor = (autorM[1] || '').trim();
    const data  = (dataM  ? dataM[1]  : '').trim().slice(0, 10);
    // Texto vai atÃ© o prÃ³ximo separador de traÃ§os ou fim do bloco
    let texto = (textoM ? textoM[1] : '')
      .replace(/-{10,}\s*$/, '')                 // separador de traÃ§os final
      .replace(/\nMidia:\s*MessageMedia\w+\s*$/i, '') // artefato do extrator
      .replace(/\nMidia:\s*MessageMedia\w+\s*\n/gi, '\n')
      .trim();

    if (!texto || texto === '[Sem texto]') continue;

    msgs.push({ autor, data, texto, topicId, title });
  }

  return msgs;
}

// ---------------------------------------------------------------------------
// ClassificaÃ§Ã£o: Ãºtil vs chatter
// ---------------------------------------------------------------------------
const CHATTER_PATTERNS = [
  /^[\s\S]{0,30}$/,              // muito curto (<30 chars)
  /^(ok|oi|ðŸ‘|ðŸ˜€|ðŸ™|âœ…|â¤ï¸|ðŸ”¥|ðŸ‘|obrigad|valeu|vlw|kkkk|rsrs|muito bom|show|top|boa|ðŸ‘‹|olÃ¡|bom dia|boa tarde|boa noite|perfeito|isso|exato|sim|nÃ£o|nao|hahaha)\s*[!.]*$/i,
];

// DomÃ­nio Claude Code: comandos shell + slash-commands + termos do ecossistema
const USEFUL_HINT = /\b(npm|npx|pip3?|python3?|git|claude|cc|codex|install|export|chmod|curl)\b|\/(model|clear|compact|agents?|init|config|review|resume|cost|memory|hooks?|mcp|add-dir|terminal-setup|vim|help|login|logout|status|skills?|plugin)|\b(mcp|skill|plugin|subagent|hook|claude\.md|claude_?code|anthropic)\b/i;

function isUseful(msg) {
  const t = msg.texto;
  if (t.length > 150) return true;                     // textos longos = conteÃºdo
  if (/https?:\/\//.test(t)) return true;              // tem link
  if (/```/.test(t)) return true;                       // tem cÃ³digo
  if (/^\d+\.|^-\s|^#{1,3}\s/m.test(t)) return true;  // lista ou heading
  if (USEFUL_HINT.test(t)) return true;                 // comando/termo do domÃ­nio
  for (const p of CHATTER_PATTERNS) {
    if (p.test(t)) return false;
  }
  return t.length > 60;
}

// ---------------------------------------------------------------------------
// DeduplicaÃ§Ã£o por texto normalizado
// ---------------------------------------------------------------------------
function normalize(t) {
  return t.toLowerCase().replace(/\s+/g, ' ').trim();
}

function dedup(msgs) {
  const seen = new Set();
  return msgs.filter(m => {
    const key = normalize(m.texto).slice(0, 200);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ---------------------------------------------------------------------------
// Formata mensagem em markdown
// ---------------------------------------------------------------------------
function fmtMsg(m) {
  const lines = [`**${m.autor}** Â· ${m.data}`, '', m.texto, ''];
  return lines.join('\n');
}

function slugify(id, title) {
  return String(id).padStart(3, '0') + '-' + (title || 'sem-titulo').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
}

// ---------------------------------------------------------------------------
// Escreve arquivo garantindo diretÃ³rio
// ---------------------------------------------------------------------------
function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
const TOPIC_ORDER = META.topicos.slice().sort((a, b) => a.id - b.id);

let allMsgs = [];
const topicStats = [];

for (const t of TOPIC_ORDER) {
  const msgs = parseTopic(t.id, t.title);
  const useful = dedup(msgs.filter(isUseful));
  const total  = msgs.length;

  topicStats.push({ id: t.id, title: t.title, total, useful: useful.length });
  allMsgs = allMsgs.concat(msgs.map(m => ({ ...m, useful: isUseful(m) })));

  // Arquivo por tÃ³pico (apenas Ãºteis)
  if (useful.length > 0) {
    const slug  = slugify(t.id, t.title);
    const body  = `# ${t.title}\n\n> TÃ³pico ${t.id} Â· ${useful.length} mensagens Ãºteis de ${total} totais\n\n---\n\n`
      + useful.map(fmtMsg).join('\n---\n\n');
    write(path.join(BASE_OUT, 'topicos', slug + '.md'), body);
  }
}

// ---------------------------------------------------------------------------
// Links Ãºnicos
// ---------------------------------------------------------------------------
const linkMap = new Map(); // url â†’ {titulo, topico, data}
for (const m of allMsgs) {
  const matches = m.texto.match(/https?:\/\/[^\s\)>\]"]+/g) || [];
  for (const url of matches) {
    if (!linkMap.has(url)) {
      const lines = m.texto.split('\n');
      let titulo = '';
      for (const line of lines) {
        if (line.includes(url)) {
          const before = line.split(url)[0].trim().replace(/^\s*[-*â€¢]\s*/, '').replace(/\[/, '');
          const after  = line.split(url).slice(1).join('').trim().replace(/^\].*/, '');
          titulo = (before.length > 3 ? before : after).slice(0, 80);
          break;
        }
      }
      if (!titulo) titulo = m.title;
      linkMap.set(url, { titulo: titulo || 'â€”', topico: m.title, data: m.data });
    }
  }
}

const linksContent = `# Links Ãšnicos â€” Claude Code (ARCKHÉ)\n\n> ${linkMap.size} links Ãºnicos extraÃ­dos\n\n`
  + [...linkMap.entries()].map(([url, info]) =>
      `- [${info.titulo.slice(0, 80) || url}](${url})\n  > TÃ³pico: ${info.topico} Â· ${info.data}`
    ).join('\n\n');

write(path.join(BASE_OUT, 'curado', 'links-uteis.md'), linksContent);

// ---------------------------------------------------------------------------
// Comandos extraÃ­dos â€” apenas linhas que parecem shell/CLI real
// ---------------------------------------------------------------------------
const CMD_RE = /^(claude\s+(mcp|config|doctor|update|install|migrate|resume|commit|login|logout|setup-token|--\S|-p\b)|npm\s+(install|i\b|run|start|build|init|update|audit)|npx\s+(@anthropic|\S)|pnpm\s+\S|pip3?\s+install|python3?\s+-[mcef]\s|git\s+(clone|commit|push|pull|config|init|add|status|remote|checkout)|winget\s+install|brew\s+(install|update)|sudo\s+(apt|npm)|curl\s+-|export\s+[A-Z_]+=|chmod\s+[0-9]|\/(model|clear|compact|agents?|init|config|review|resume|cost|mcp|hooks?|skills?|plugin|loop|fork|memory|context|add-dir|vim|terminal-setup)\b)/i;
const cmdSet = new Set();
for (const m of allMsgs) {
  const lines = m.texto.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (CMD_RE.test(trimmed) && trimmed.length < 200 && !trimmed.includes('?')) {
      cmdSet.add(trimmed.replace(/```\s*$/, '').trim());
    }
  }
}

const cmdsContent = `# Comandos ExtraÃ­dos â€” Claude Code (ARCKHÉ)\n\n> ${cmdSet.size} comandos Ãºnicos\n\n`
  + [...cmdSet].map(c => '```bash\n' + c + '\n```').join('\n\n');

write(path.join(BASE_OUT, 'curado', 'comandos.md'), cmdsContent);

// ---------------------------------------------------------------------------
// Index principal
// ---------------------------------------------------------------------------
const indexContent = `# Claude Code (ARCKHÉ) â€” Base de Conhecimento

> Canal: ${CANAL}
> ExtraÃ§Ã£o: ${(META.extraction_date || '').slice(0, 10)}
> Total mensagens: ${allMsgs.length}
> Mensagens Ãºteis (dedup): ${allMsgs.filter(m => m.useful).length}

## TÃ³picos

| ID | TÃ­tulo | Total | Ãšteis |
|----|--------|-------|-------|
${topicStats.map(t => `| ${t.id} | ${t.title} | ${t.total} | ${t.useful} |`).join('\n')}

## Curadoria

- [Links Ãšteis](curado/links-uteis.md) â€” ${linkMap.size} links Ãºnicos
- [Comandos](curado/comandos.md) â€” ${cmdSet.size} comandos extraÃ­dos

## TÃ³picos individuais

${topicStats.filter(t => t.useful > 0).map(t =>
  `- [${t.title}](topicos/${slugify(t.id, t.title)}.md) (${t.useful} msgs Ãºteis)`
).join('\n')}
`;

write(path.join(BASE_OUT, 'index.md'), indexContent);

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------
console.log('\nâœ… PROCESSADO');
console.log(`   TÃ³picos: ${TOPIC_ORDER.length}`);
console.log(`   Mensagens totais: ${allMsgs.length}`);
console.log(`   Ãšteis (apÃ³s dedup): ${allMsgs.filter(m => m.useful).length}`);
console.log(`   Links Ãºnicos: ${linkMap.size}`);
console.log(`   Comandos: ${cmdSet.size}`);
console.log(`\n   SaÃ­da: ${BASE_OUT}/`);

topicStats.sort((a, b) => b.useful - a.useful).slice(0, 30).forEach(t => {
  const pct = t.total ? Math.round(100 * t.useful / t.total) : 0;
  console.log(`   [${t.id}] ${String(t.title).slice(0, 42).padEnd(43)} ${t.useful}/${t.total} (${pct}%)`);
});
