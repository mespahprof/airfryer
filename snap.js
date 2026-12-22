#!/usr/bin/env node
/**
 * snap.js — لقطة سريعة للمشروع بالكامل في ملف واحد جاهز للمشاركة مع Gemini
 *
 * الاستخدام:
 *   node snap.js
 *   node snap.js --out my-snap.md
 *   node snap.js --no-icons
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const OUTPUT_FILE = outIdx !== -1 && args[outIdx + 1] ? args[outIdx + 1] : 'project-snapshot.md';
const SKIP_ICONS = args.includes('--no-icons');

const IGNORE_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  '.vscode',
  '.idea',
  'Source',
  'raw'
]);

const IGNORE_FILES = new Set([
  '.DS_Store',
  'Thumbs.db',
  'desktop.ini',
  OUTPUT_FILE,
  path.basename(__filename)
]);

const IGNORE_EXTS = new Set([
  '.log', '.tmp', '.bak',
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.pdf',
  '.zip', '.rar', '.7z', '.woff', '.woff2', '.ttf', '.eot',
  '.mp3', '.mp4', '.wav'
]);

const LANG_MAP = {
  '.html': 'html',
  '.css': 'css',
  '.js': 'javascript',
  '.json': 'json',
  '.md': 'markdown',
  '.svg': 'xml',
  '.txt': 'text',
  '.gitignore': 'text',
  '.yml': 'yaml',
  '.yaml': 'yaml'
};

function shouldIgnoreFile(name) {
  if (IGNORE_FILES.has(name)) return true;
  if (name === '.env' || name.startsWith('.env.')) return true;
  const ext = path.extname(name).toLowerCase();
  if (IGNORE_EXTS.has(ext)) return true;
  if (SKIP_ICONS && ext === '.svg') return true;
  return false;
}

function collectFiles(dir, relBase = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name));

  const results = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      if (SKIP_ICONS && entry.name === 'icons') continue;
      const fullSub = path.join(dir, entry.name);
      const relSub = relBase ? `${relBase}/${entry.name}` : entry.name;
      results.push(...collectFiles(fullSub, relSub));
    } else if (entry.isFile()) {
      if (shouldIgnoreFile(entry.name)) continue;
      const fullPath = path.join(dir, entry.name);
      const relPath = relBase ? `${relBase}/${entry.name}` : entry.name;
      results.push({ fullPath, relPath });
    }
  }
  return results;
}

function buildTree(paths) {
  const root = {};
  for (const p of paths) {
    const parts = p.split('/');
    let cur = root;
    for (const part of parts) {
      if (!cur[part]) cur[part] = {};
      cur = cur[part];
    }
  }

  const lines = [`${path.basename(ROOT)}/`];
  function walk(node, prefix) {
    const keys = Object.keys(node).sort((a, b) => {
      const aDir = Object.keys(node[a]).length > 0;
      const bDir = Object.keys(node[b]).length > 0;
      if (aDir !== bDir) return aDir ? -1 : 1;
      return a.localeCompare(b);
    });
    keys.forEach((key, idx) => {
      const isLast = idx === keys.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      const isDir = Object.keys(node[key]).length > 0;
      lines.push(`${prefix}${connector}${key}${isDir ? '/' : ''}`);
      if (isDir) {
        walk(node[key], prefix + (isLast ? '    ' : '│   '));
      }
    });
  }
  walk(root, '');
  return lines.join('\n');
}

function main() {
  const start = Date.now();
  const files = collectFiles(ROOT);
  const tree = buildTree(files.map(f => f.relPath));

  const sections = [
    `# Project Snapshot: ${path.basename(ROOT)}`,
    `Generated: ${new Date().toISOString()}`,
    `Files included: ${files.length}`,
    '',
    '## Directory Tree',
    '```text',
    tree,
    '```',
    '',
    '## Files'
  ];

  let totalBytes = 0;

  for (const file of files) {
    const content = fs.readFileSync(file.fullPath, 'utf8');
    totalBytes += Buffer.byteLength(content, 'utf8');
    const ext = path.extname(file.relPath).toLowerCase();
    const base = path.basename(file.relPath);
    const lang = LANG_MAP[base] || LANG_MAP[ext] || '';
    const fence = content.includes('```') ? '````' : '```';

    sections.push(
      '',
      `### \`${file.relPath}\``,
      `${fence}${lang}`,
      content.replace(/\r\n/g, '\n').trimEnd(),
      fence
    );
  }

  const output = sections.join('\n') + '\n';
  const outPath = path.join(ROOT, OUTPUT_FILE);
  fs.writeFileSync(outPath, output, 'utf8');

  const kb = (totalBytes / 1024).toFixed(1);
  const ms = Date.now() - start;
  console.log(`✅ تم إنشاء اللقطة بنجاح: ${OUTPUT_FILE}`);
  console.log(`📁 الملفات: ${files.length} | الحجم: ${kb} KB | الزمن: ${ms}ms`);
  console.log(`💡 ارفع الملف أو انسخ محتواه مباشرة في محادثة Gemini.`);
}

main();
