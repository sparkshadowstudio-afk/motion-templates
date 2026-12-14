#!/usr/bin/env node
/**
 * 将 shared/fonts/NotoSansSC.ttf 按需补齐到指定或全部模板的 Motion Harness 与 HyperFrames 目录。
 * 用法：
 *   node scripts/restore-fonts.mjs --slug <template-slug>
 *   node scripts/restore-fonts.mjs --all
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHARED_FONT = path.join(ROOT, 'shared', 'fonts', 'NotoSansSC.ttf');
const TEMPLATES_DIR = path.join(ROOT, 'templates');

async function walkTemplates(dir, out = []) {
  for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
    if (!ent.isDirectory()) continue;
    const full = path.join(dir, ent.name);
    const dedup = path.join(full, 'motion-harness', 'FONT_DEDUP.json');
    try {
      const raw = await fs.readFile(dedup, 'utf8');
      const meta = JSON.parse(raw);
      out.push({ slug: ent.name, mhDir: path.join(full, 'motion-harness'), meta });
    } catch {
      await walkTemplates(full, out);
    }
  }
  return out;
}

async function ensureFont(dest) {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  try {
    await fs.access(dest);
    return false;
  } catch {
    try {
      await fs.link(SHARED_FONT, dest);
    } catch {
      await fs.copyFile(SHARED_FONT, dest);
    }
    return true;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf('--slug');
  const targetSlug = slugIdx !== -1 ? args[slugIdx + 1] : null;
  const doAll = args.includes('--all');
  if (!targetSlug && !doAll) {
    console.log('用法：node scripts/restore-fonts.mjs --slug <template-slug>  或  --all');
    process.exit(0);
  }
  const list = await walkTemplates(TEMPLATES_DIR);
  const matched = doAll ? list : list.filter((x) => x.slug === targetSlug || x.slug.includes(targetSlug));
  let restored = 0;
  for (const item of matched) {
    const mhDest = path.join(item.mhDir, item.meta?.restoreTarget || 'assets/NotoSansSC.ttf');
    if (await ensureFont(mhDest)) restored++;
    if (item.meta?.hyperframesRestoreTarget) {
      const hfDest = path.resolve(item.mhDir, item.meta.hyperframesRestoreTarget);
      if (await ensureFont(hfDest)) restored++;
    }
  }
  console.log(`已为 ${matched.length} 个模板检查并补齐 ${restored} 处 NotoSansSC.ttf。`);
}

main().catch((err) => { console.error(err); process.exit(1); });
