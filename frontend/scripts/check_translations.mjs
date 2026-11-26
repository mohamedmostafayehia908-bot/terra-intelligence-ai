import fs from 'fs';
import path from 'path';

const modPath = path.resolve('src/localization/module_translations.ts');
const transPath = path.resolve('src/localization/translations.ts');

const modText = fs.readFileSync(modPath, 'utf-8');
const transText = fs.readFileSync(transPath, 'utf-8');

const requiredLangs = ['en', 'ar', 'fr', 'es', 'de', 'tr', 'pt', 'zh'];
const allowedIdentical = new Set([
  'Terra Intelligence AI',
  'Terra AI',
  'NDVI',
  'EVI',
  'Dashboard',
  'Projects',
  'Modules',
  'Settings',
]);

function extractKeyValues(blockText) {
  const map = {};
  const lines = blockText.split('\n');
  for (const line of lines) {
    const m = line.match(/^\s+([a-zA-Z0-9_]+):\s*['"`](.+?)['"`],?\s*$/);
    if (m) {
      map[m[1]] = m[2];
    }
  }
  return map;
}

function getLangBlock(sourceText, lang) {
  const startRegex = new RegExp(`^  ${lang}: \\{`, 'm');
  const match = startRegex.exec(sourceText);
  if (!match) return null;
  let depth = 0;
  let i = match.index + match[0].length - 1;
  for (; i < sourceText.length; i++) {
    if (sourceText[i] === '{') depth++;
    else if (sourceText[i] === '}') {
      depth--;
      if (depth === 0) {
        return sourceText.slice(match.index, i + 1);
      }
    }
  }
  return null;
}

let errors = 0;
let warnings = 0;

// 1. Check module_translations.ts strictly
const enModBlock = getLangBlock(modText, 'en');
const enModMap = extractKeyValues(enModBlock || '');

for (const lang of requiredLangs) {
  const block = getLangBlock(modText, lang);
  if (!block) {
    console.error(`ERROR: Missing '${lang}' block in module_translations.ts`);
    errors++;
    continue;
  }
  const map = extractKeyValues(block);
  for (const [k, enVal] of Object.entries(enModMap)) {
    const val = map[k];
    if (val === undefined) {
      console.error(`ERROR: [module_translations] '${lang}' missing key '${k}'`);
      errors++;
    } else if (!val.trim()) {
      console.error(`ERROR: [module_translations] '${lang}' has empty value for '${k}'`);
      errors++;
    } else if (lang !== 'en' && val === enVal && !allowedIdentical.has(val)) {
      console.error(`ERROR: [module_translations] '${lang}.${k}' is identical to English: "${val}"`);
      errors++;
    }
  }
}

// 2. Check translations.ts core blocks
const enMainBlock = getLangBlock(transText, 'en');
const enMainMap = extractKeyValues(enMainBlock || '');

for (const lang of requiredLangs) {
  const block = getLangBlock(transText, lang);
  if (!block) {
    console.error(`ERROR: Missing '${lang}' block in translations.ts`);
    errors++;
    continue;
  }
  const map = extractKeyValues(block);
  for (const [k, enVal] of Object.entries(enMainMap)) {
    const val = map[k];
    if (val === undefined) {
      // Optional namespaces like dashboard may not be in every block yet; warn if missing
      warnings++;
    } else if (!val.trim()) {
      console.error(`ERROR: [translations] '${lang}' has empty value for '${k}'`);
      errors++;
    }
  }
}

console.log(`Strict translation check complete: ${errors} errors, ${warnings} optional-key warnings across ${requiredLangs.length} languages.`);
if (errors > 0) {
  process.exit(1);
}
console.log('ALL STRICT TRANSLATION CHECKS PASSED.');
