#!/usr/bin/env node
/**
 * HintaTutka — GitHub Pages Storefront & Harvester Studio Builder
 * Compiles:
 *   1. scripts/playstore-template.html -> docs/index.html  (Google Play Store-style Storefront)
 *   2. scripts/studio-template.html    -> docs/studio.html (Web Harvester Studio & Store Registry)
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadHintaTutka } from '../tests/lib/harness.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const DOCS_DIR = join(ROOT_DIR, 'docs');

const { exports: HT } = loadHintaTutka();

const storesData = HT.STORES.map(s => ({
    name: s.name,
    match: s.match,
    category: s.categoryHint || (s.isUsedSite ? 'used' : (s.isRefurbishedSite ? 'refurbished' : 'electronics')),
    selectors: s.selectors
}));

const nowDate = new Date();
const buildDate = nowDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
});
const buildDateFi = `${nowDate.getDate()}.${nowDate.getMonth() + 1}.${nowDate.getFullYear()}`;

const replacements = {
    '__SCRIPT_VERSION__': HT.SCRIPT_VERSION,
    '__BUILD_DATE__': buildDate,
    '__BUILD_DATE_FI__': buildDateFi,
    '__TOTAL_STORES__': String(storesData.length),
    '__COUNT_ALL__': String(storesData.length),
    '__COUNT_ELECTRONICS__': String(storesData.filter(s => s.category === 'electronics').length),
    '__COUNT_VEHICLES__': String(storesData.filter(s => s.category === 'vehicles').length),
    '__COUNT_GROCERY__': String(storesData.filter(s => s.category === 'grocery').length),
    '__COUNT_SPORTS__': String(storesData.filter(s => s.category === 'sports').length),
    '__COUNT_FURNITURE__': String(storesData.filter(s => s.category === 'furniture').length),
    '__COUNT_USED__': String(storesData.filter(s => s.category === 'used').length),
    '__COUNT_REFURBISHED__': String(storesData.filter(s => s.category === 'refurbished').length),
    '/* __REGISTERED_STORES_JSON__ */': JSON.stringify(storesData, null, 2)
};

function compileTemplate(templateFile, outputFile, label) {
    let html = readFileSync(join(__dirname, templateFile), 'utf8');
    for (const [key, val] of Object.entries(replacements)) {
        html = html.replaceAll(key, val);
    }
    writeFileSync(join(DOCS_DIR, outputFile), html, 'utf8');
    console.log(`✔ Successfully generated docs/${outputFile} (${label})`);
    console.log(`  File size: ${(html.length / 1024).toFixed(1)} KB`);
}

compileTemplate('playstore-template.html', 'index.html', 'Google Play Store-style Storefront');
compileTemplate('studio-template.html', 'studio.html', 'GitHub Pages Harvester Studio');
console.log(`  Stores embedded: ${storesData.length} (v${HT.SCRIPT_VERSION})`);
