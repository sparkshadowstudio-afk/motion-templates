#!/usr/bin/env node
/**
 * 将单个双轨模板导出为 100% 自包含离线目录（自动补齐共享字体 NotoSansSC.ttf 与相对路径，零外链可直接部署到任何空目录）。
 * 用法：
 *   node scripts/export-standalone.mjs <template-slug> <target-dir>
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

const [slug, outArg] = process.argv.slice(2);
if (!slug || !outArg) {
  console.error('用法：node scripts/export-standalone.mjs <template-slug> <target-dir>');
  process.exit(1);
}

const srcDir = findTemplate(slug);
if (!srcDir) {
  console.error('未找到模板目录：', slug);
  process.exit(1);
}

const outDir = path.resolve(outArg);
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.cpSync(srcDir, outDir, { recursive: true });

// Bundle NotoSansSC.ttf into hyperframes/scene/fonts/ and motion-harness/assets/
const hfFontDest = path.join(outDir, 'hyperframes/scene/fonts/NotoSansSC.ttf');
fs.mkdirSync(path.dirname(hfFontDest), { recursive: true });
fs.copyFileSync(SHARED_FONT, hfFontDest);

const mhFontDest = path.join(outDir, 'motion-harness/assets/NotoSansSC.ttf');
fs.mkdirSync(path.dirname(mhFontDest), { recursive: true });
fs.copyFileSync(SHARED_FONT, mhFontDest);

// Rewrite HTML font URL to standalone local ./fonts/NotoSansSC.ttf
const htmlPath = path.join(outDir, 'hyperframes/scene/index.html');
if (fs.existsSync(htmlPath)) {
  let html = fs.readFileSync(htmlPath, 'utf8');
  html = html.replace(/(?:\.\.\/)+shared\/fonts\/NotoSansSC\.ttf/g, './fonts/NotoSansSC.ttf');
  fs.writeFileSync(htmlPath, html, 'utf8');
}

console.log(`已导出 100% 独立离线模板 ${slug} -> ${outDir}`);
