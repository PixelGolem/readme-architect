#!/usr/bin/env node
// Zero-dependency offline README linter for readme-architect.
// Usage: node scripts/lint-readme.mjs <path-to-readme.md> [--root <repo-dir>]
// Exit 1 on Hard Floor failures; exit 0 otherwise (warnings still printed).

import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';

const args = process.argv.slice(2);
let target = '';
let rootOverride = '';
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--root' && args[i + 1]) {
    rootOverride = args[++i];
  } else if (args[i] === '--root') {
    console.error('Usage: node scripts/lint-readme.mjs <path-to-readme.md> [--root <repo-dir>]');
    process.exit(1);
  } else if (!target) {
    target = args[i];
  }
}
if (!target) {
  console.error('Usage: node scripts/lint-readme.mjs <path-to-readme.md> [--root <repo-dir>]');
  process.exit(1);
}

const readmePath = resolve(target);
if (!existsSync(readmePath) || !statSync(readmePath).isFile()) {
  console.error(`FAIL [io] File not found: ${readmePath}`);
  process.exit(1);
}

const raw = readFileSync(readmePath, 'utf8');
const baseDir = rootOverride ? resolve(rootOverride) : dirname(readmePath);
const basePrefix = baseDir.endsWith(sep) ? baseDir : baseDir + sep;
const errors = [];
const warnings = [];

// Replace fenced code block contents with empty lines so line numbers stay exact.
let inFence = false;
let fenceMarker = '';
let fenceLen = 0;
const unfencedLines = raw.split(/\r?\n/).map((line) => {
  const m = line.match(/^\s*(`{3,}|~{3,})/);
  if (m) {
    if (!inFence) {
      inFence = true;
      fenceMarker = m[1][0];
      fenceLen = m[1].length;
    } else if (m[1][0] === fenceMarker && m[1].length >= fenceLen) {
      inFence = false;
    }
    return '';
  }
  return inFence ? '' : line;
});

// Strip HTML comments while preserving newlines so line numbers remain accurate.
const body = unfencedLines.join('\n').replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ''));
const scanLines = body.split('\n');
const lineAt = (index) => body.slice(0, index).split('\n').length;

const placeholders = [
  { re: /\bTODO\b/i, label: 'TODO' },
  { re: /YOUR_USERNAME/i, label: 'YOUR_USERNAME' },
  { re: /<your-repo>/i, label: '<your-repo>' },
  { re: /\bexample\.com\b/i, label: 'example.com' },
];
const cliches = [
  /welcome to my profile/i,
  /passionate developer/i,
  /don'?t forget to star/i,
  /building scalable solutions/i,
  /smash that follow/i,
  /hi there[!,.\s]+i'?m\b/i,
  /(?:don'?t forget|remember) to add (?:a )?licen[cs]e/i,
];

// Reject schemes (http:, file:, data:, mailto:), anchors, root paths, and UNC/backslash paths.
const isLocalRef = (src) =>
  src && !/^(?:[a-z][a-z0-9+.-]*:|#|\/|\\)/i.test(src) && !src.startsWith('{');

const checkLocalPath = (src, lineNo, kind = 'image') => {
  const cleaned = src.trim().replace(/^<|>$/g, '').split(/[?#]/)[0];
  if (!isLocalRef(cleaned)) return;
  let decoded = cleaned;
  try {
    decoded = decodeURIComponent(cleaned);
  } catch {
    // Keep raw path when percent-encoding is malformed.
  }
  const full = resolve(baseDir, decoded);
  if (full !== baseDir && !full.startsWith(basePrefix)) {
    errors.push(`L${lineNo} [hard-floor] Local ${kind} escapes README root: ${cleaned}`);
    return;
  }
  if (!existsSync(full)) {
    errors.push(`L${lineNo} [hard-floor] Missing local ${kind}: ${cleaned}`);
  }
};

// Treat ZWJ-joined emoji sequences (e.g. family emoji) as one visible emoji.
const emojiCluster = String.raw`\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*`;
const emojiRunRe = new RegExp(`(?:${emojiCluster}){3,}`, 'u');
const badgeUrlRe = /https?:\/\/(?:img\.shields\.io|badgen\.net|forthebadge\.com)\/[^\s)"'>]+/gi;
const mdImgRe = /!\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g;
const mdLinkRe = /(?<!!)\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g;
const htmlImgRe = /<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
const htmlSourceRe = /<source\b[^>]*\bsrcset\s*=\s*["']([^"']+)["'][^>]*>/gi;
const badgeStyles = new Set();
let badgeCount = 0;

scanLines.forEach((line, idx) => {
  const lineNo = idx + 1;
  // Ignore inline code spans when checking prose placeholders so docs examples don't false-fail.
  const outsideCode = line.replace(/`[^`]*`/g, '');
  for (const p of placeholders) {
    if (p.re.test(outsideCode)) errors.push(`L${lineNo} [hard-floor] Unreplaced placeholder: ${p.label}`);
  }
  for (const c of cliches) {
    if (c.test(line)) warnings.push(`L${lineNo} [reflex] Cliché phrase matched: ${line.trim().slice(0, 72)}`);
  }
  if (emojiRunRe.test(line)) warnings.push(`L${lineNo} [reflex] 3+ consecutive emojis`);

  for (const m of line.matchAll(mdImgRe)) checkLocalPath(m[1], lineNo, 'image');
  for (const m of line.matchAll(mdLinkRe)) checkLocalPath(m[1], lineNo, 'link');
  for (const m of line.matchAll(badgeUrlRe)) {
    badgeCount += 1;
    const styleMatch = m[0].match(/[?&]style=([a-z-]+)/i);
    if (styleMatch) badgeStyles.add(styleMatch[1].toLowerCase());
  }
});

// Scan multiline HTML tags across body so wrapped <img> and <source srcset> paths are verified.
for (const m of body.matchAll(htmlImgRe)) checkLocalPath(m[1], lineAt(m.index), 'image');
for (const m of body.matchAll(htmlSourceRe)) {
  const lineNo = lineAt(m.index);
  for (const entry of m[1].split(',')) {
    const candidate = entry.trim().split(/\s+/)[0];
    if (candidate) checkLocalPath(candidate, lineNo, 'image');
  }
}

if (badgeCount >= 6) warnings.push(`[reflex] Heavy badge wall detected (${badgeCount} badges)`);
if (badgeStyles.size > 1) {
  warnings.push(`[finish] Mixed badge styles: ${[...badgeStyles].join(', ')}`);
}

// Remind when banner/SVG <img> tags sit outside a <picture> prefers-color-scheme wrapper.
const pictureBlocks = [...body.matchAll(/<picture\b[\s\S]*?<\/picture>/gi)].filter((m) =>
  /prefers-color-scheme/i.test(m[0]),
);
let masked = body;
for (const m of pictureBlocks) masked = masked.replace(m[0], '');
for (const m of masked.matchAll(htmlImgRe)) {
  const src = m[1];
  if (!/(?:\.svg|banner|hero|header)/i.test(src)) continue;
  if (/shields\.io|badgen\.net|skillicons\.dev/i.test(src)) continue;
  warnings.push(`[finish] Banner/SVG <img> lacks <picture> prefers-color-scheme wrapper: ${src}`);
}

for (const e of errors) console.error(`FAIL ${e}`);
for (const w of warnings) console.warn(`WARN ${w}`);
console.log(`Checked ${readmePath}: ${errors.length} failure(s), ${warnings.length} warning(s).`);
process.exit(errors.length > 0 ? 1 : 0);
