import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const linter = fileURLToPath(new URL('./lint-readme.mjs', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'readme-arch-test-'));
const repoDir = join(dir, 'repo');
mkdirSync(join(repoDir, 'assets'), { recursive: true });
writeFileSync(join(repoDir, 'assets', 'ok.png'), '');
writeFileSync(join(repoDir, 'GUIDE.md'), '# Guide\n');

const run = (mdPath, extra = []) =>
  spawnSync(process.execPath, [linter, mdPath, ...extra], { encoding: 'utf8' });

try {
  // 1. Hard-floor, multiline <img>, <source srcset>, traversal, comments, inline code, ZWJ, fences.
  const bad = join(repoDir, 'README.md');
  writeFileSync(bad, [
    '# Demo',
    'Welcome to my profile! 🚀🔥✨',
    'Don\'t forget to add a license later.',
    'Single family emoji 👨‍👩‍👧‍👦 stays clean.',
    '<!-- TODO: hidden comment ignored -->',
    'Inline doc `TODO` `YOUR_USERNAME` `<your-repo>` `example.com` ignored.',
    'Real TODO and YOUR_USERNAME and <your-repo> and https://example.com',
    '![shot](./missing-asset.png)',
    '![escape](../../outside.png)',
    '![unc](\\\\evil.host\\share\\x.png)',
    '[bad](./missing-doc.md)',
    '[good](./GUIDE.md)',
    '![ok](./assets/ok.png)',
    '````md',
    '```js',
    'TODO inside nested fence ignored',
    '```',
    'Welcome to my profile inside nested fence',
    '````',
    '<img',
    '  src="./multiline-missing.png"',
    '  alt="wrapped">',
    '<picture><source media="(prefers-color-scheme: dark)" srcset="./missing-dark.svg 1x, ./assets/ok.png 2x"><img src="./assets/ok.png" alt="ok"></picture>',
    '![b1](https://img.shields.io/badge/a-1-blue?style=flat)',
    '![b2](https://img.shields.io/badge/b-2-blue?style=flat)',
    '![b3](https://img.shields.io/badge/c-3-blue?style=flat)',
    '![b4](https://img.shields.io/badge/d-4-blue?style=for-the-badge)',
    '![b5](https://img.shields.io/badge/e-5-blue?style=for-the-badge)',
    '![b6](https://img.shields.io/badge/f-6-blue?style=for-the-badge)',
    '<img src="./hero.svg" alt="hero">',
  ].join('\n'));

  const res = run(bad);
  assert.equal(res.status, 1);
  assert.doesNotMatch(res.stderr, /L4\b/); // ZWJ family emoji is 1 cluster
  assert.doesNotMatch(res.stderr, /L5\b/); // HTML comment ignored
  assert.doesNotMatch(res.stderr, /L6\b/); // Inline code ignored
  assert.doesNotMatch(res.stderr, /L10\b/); // UNC path ignored (no SMB probe!)
  assert.doesNotMatch(res.stderr, /L12|L13/); // Valid local link/image
  assert.doesNotMatch(res.stderr, /L16|L18/); // Nested fence ignored
  assert.match(res.stderr, /L2 \[reflex\] Cliché phrase/);
  assert.match(res.stderr, /L2 \[reflex\] 3\+ consecutive emojis/);
  assert.match(res.stderr, /L3 \[reflex\] Cliché phrase/);
  assert.match(res.stderr, /L7 \[hard-floor\] Unreplaced placeholder: TODO/);
  assert.match(res.stderr, /L7 \[hard-floor\] Unreplaced placeholder: YOUR_USERNAME/);
  assert.match(res.stderr, /L7 \[hard-floor\] Unreplaced placeholder: <your-repo>/);
  assert.match(res.stderr, /L7 \[hard-floor\] Unreplaced placeholder: example\.com/);
  assert.match(res.stderr, /L8 \[hard-floor\] Missing local image: \.\/missing-asset\.png/);
  assert.match(res.stderr, /L9 \[hard-floor\] Local image escapes README root: \.\.\/\.\.\/outside\.png/);
  assert.match(res.stderr, /L11 \[hard-floor\] Missing local link: \.\/missing-doc\.md/);
  assert.match(res.stderr, /L20 \[hard-floor\] Missing local image: \.\/multiline-missing\.png/);
  assert.match(res.stderr, /L23 \[hard-floor\] Missing local image: \.\/missing-dark\.svg/);
  assert.match(res.stderr, /Heavy badge wall detected \(6 badges\)/);
  assert.match(res.stderr, /Mixed badge styles: flat, for-the-badge/);
  assert.match(res.stderr, /Banner\/SVG <img> lacks <picture>.*hero\.svg/);

  // 2. --root lets drafts outside repo resolve real repo assets cleanly.
  const draft = join(dir, 'draft.md');
  writeFileSync(draft, '# Clean\n\n![ok](./assets/ok.png)\n[guide](./GUIDE.md)\n');
  const clean = run(draft, ['--root', repoDir]);
  assert.equal(clean.status, 0, clean.stderr);
  assert.match(clean.stdout, /0 failure\(s\), 0 warning\(s\)/);

  console.log('ALL LINT TESTS PASSED');
} finally {
  rmSync(dir, { recursive: true, force: true });
}
