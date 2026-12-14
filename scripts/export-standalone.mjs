#!/usr/bin/env node
/**
 * 将单个双轨模板导出为 100% 自包含离线目录（自动补齐共享字体 NotoSansSC.ttf 与相对路径，零外链可直接部署到任何空目录）。
 * 安全保护：默认拒绝覆盖非空目录，且严禁指向仓库根目录、源模板目录、其祖先目录或磁盘根目录。
 * 用法：
 *   node scripts/export-standalone.mjs <template-slug> <target-dir> [--force]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHARED_FONT = path.join(ROOT, 'shared', 'fonts', 'NotoSansSC.ttf');
const TEMPLATES_DIR = path.join(ROOT, 'templates');

function findTemplate(slug) {
  for (const cat of fs.readdirSync(TEMPLATES_DIR)) {
    const catPath = path.join(TEMPLATES_DIR, cat);
    if (!fs.statSync(catPath).isDirectory()) continue;
    const cand = path.join(catPath, slug);
    if (fs.existsSync(cand) && fs.statSync(cand).isDirectory()) return cand;
  }
  return null;
}

function isSameOrAncestor(candidate, target) {
  const rel = path.relative(candidate, target);
  return rel === '' || (rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel));
}

const rawArgs = process.argv.slice(2);
const force = rawArgs.includes('--force');
const positional = rawArgs.filter((a) => !a.startsWith('--'));
const [slug, outArg] = positional;

if (!slug || !outArg) {
  console.error('用法：node scripts/export-standalone.mjs <template-slug> <target-dir> [--force]');
  process.exit(1);
}

const srcDir = findTemplate(slug);
if (!srcDir) {
  console.error('未找到模板目录：', slug);
  process.exit(1);
}

const outDir = path.resolve(outArg);
const parsedRoot = path.parse(outDir).root;

// Safety guard: never allow filesystem root, repo root, source dir, or any ancestor of repo/source
if (
  outDir === parsedRoot ||
  isSameOrAncestor(outDir, ROOT) ||
  isSameOrAncestor(outDir, srcDir) ||
  isSameOrAncestor(srcDir, outDir)
) {
  console.error('安全拦截：禁止导出到磁盘根目录、仓库目录、源模板目录或其父/子重叠路径：', outDir);
  process.exit(1);
}

// Non-empty directory guard
if (fs.existsSync(outDir)) {
  const stat = fs.statSync(outDir);
  if (!stat.isDirectory()) {
    console.error('安全拦截：目标路径已存在且不是目录：', outDir);
    process.exit(1);
  }
  const existing = fs.readdirSync(outDir);
  if (existing.length > 0 && !force) {
    console.error(`安全拦截：目标目录非空（已有 ${existing.length} 项），为避免误删用户文件已中止；如确认覆盖请显式传入 --force：${outDir}`);
    process.exit(1);
  }
  if (existing.length > 0 && force) {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.cpSync(srcDir, outDir, { recursive: true });

// Bundle NotoSansSC.ttf into hyperframes/scene/fonts/ and motion-harness/assets/
const hfFontDest = path.join(outDir, 'hyperframes/scene/fonts/NotoSansSC.ttf');
fs.mkdirSync(path.dirname(hfFontDest), { recursive: true });
fs.copyFileSync(SHARED_FONT, hfFontDest);

const mhFontDest = path.join(outDir, 'motion-harness/assets/NotoSansSC.ttf');
fs.mkdirSync(path.dirname(mhFontDest), { recursive: true });
fs.copyFileSync(SHARED_FONT, mhFontDest);

// Remove repo-relative FONT_DEDUP.json inside standalone bundle (fonts are already self-contained)
const dedupInOut = path.join(outDir, 'motion-harness/FONT_DEDUP.json');
if (fs.existsSync(dedupInOut)) fs.unlinkSync(dedupInOut);

// Rewrite HTML font URL to standalone local ./fonts/NotoSansSC.ttf
const htmlPath = path.join(outDir, 'hyperframes/scene/index.html');
if (fs.existsSync(htmlPath)) {
  let html = fs.readFileSync(htmlPath, 'utf8');
  html = html.replace(/(?:\.\.\/)+shared\/fonts\/NotoSansSC\.ttf/g, './fonts/NotoSansSC.ttf');
  fs.writeFileSync(htmlPath, html, 'utf8');
}

console.log(`已导出 100% 独立离线模板 ${slug} -> ${outDir}`);
