import fs from 'fs';
import path from 'path';

const requiredLangs = ['en', 'ar', 'fr', 'es', 'de', 'tr', 'pt', 'zh'];
const allowedIdentical = new Set([
  'Terra Intelligence AI',
  'Terra AI',
  'Terra Intelligence v1.0',
  'NDVI',
  'EVI',
  'Dashboard',
  'Projects',
  'Modules',
  'Settings',
  'Solar PV',
  'Wind',
  'Online',
  'Stop',
  'OK',
  'Satellite',
  'Latitude',
  'Longitude',
  'Hectares',
  'Feddans',
]);

const filesToAudit = [
  'src/localization/module_translations.ts',
  'src/localization/shell_and_home_translations.ts',
  'src/localization/pages_translations.ts',
];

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
let totalStrings = 0;

for (const relPath of filesToAudit) {
  const fullPath = path.resolve(relPath);
  const text = fs.readFileSync(fullPath, 'utf-8');
  const enBlock = getLangBlock(text, 'en');
  const enMap = extractKeyValues(enBlock || '');
  totalStrings += Object.keys(enMap).length;

  for (const lang of requiredLangs) {
    const block = getLangBlock(text, lang);
    if (!block) {
      console.error(`ERROR: [${relPath}] Missing '${lang}' block`);
      errors++;
      continue;
    }
    const map = extractKeyValues(block);
    for (const [k, enVal] of Object.entries(enMap)) {
      const val = map[k];
      if (val === undefined) {
        console.error(`ERROR: [${relPath}] '${lang}' missing key '${k}'`);
        errors++;
      } else if (!val.trim()) {
        console.error(`ERROR: [${relPath}] '${lang}' has empty value for '${k}'`);
        errors++;
      } else if (lang !== 'en' && val === enVal && !allowedIdentical.has(val)) {
        console.error(`ERROR: [${relPath}] '${lang}.${k}' is identical to English: "${val}"`);
        errors++;
      }
    }
  }
}

// Check translations.ts core blocks
const transText = fs.readFileSync(path.resolve('src/localization/translations.ts'), 'utf-8');
const enMainBlock = getLangBlock(transText, 'en');
const enMainMap = extractKeyValues(enMainBlock || '');
totalStrings += Object.keys(enMainMap).length;

for (const lang of requiredLangs) {
  const block = getLangBlock(transText, lang);
  if (!block) {
    console.error(`ERROR: [translations.ts] Missing '${lang}' block`);
    errors++;
    continue;
  }
  const map = extractKeyValues(block);
  for (const [k] of Object.entries(enMainMap)) {
    const val = map[k];
    if (val === undefined) {
      console.error(`ERROR: [translations.ts] '${lang}' missing key '${k}'`);
      errors++;
    } else if (!val.trim()) {
      console.error(`ERROR: [translations.ts] '${lang}' has empty value for '${k}'`);
      errors++;
    }
  }
}

console.log(`Audit complete: ${totalStrings} base keys audited across ${requiredLangs.length} languages (${errors} errors, ${warnings} warnings).`);
if (errors > 0) {
  process.exit(1);
}
console.log('ALL STRICT 8-LANGUAGE LOCALIZATION CHECKS PASSED.');
