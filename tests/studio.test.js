import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const INDEX_PATH = join(ROOT_DIR, 'docs', 'index.html');
const STUDIO_PATH = join(ROOT_DIR, 'docs', 'studio.html');

function verifyDocsPage(pagePath, label) {
    assert.ok(existsSync(pagePath), `${label} must exist`);
    const html = readFileSync(pagePath, 'utf8');
    assert.ok(html.includes('<!DOCTYPE html>'), `${label}: Must start with doctype`);
    assert.ok(html.includes('<html'), `${label}: Must contain html tag`);
    assert.ok(html.includes('</html>'), `${label}: Must close html tag`);

    const scriptM = html.match(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/i);
    assert.ok(scriptM, `${label}: Must contain a <script> block`);
    const scriptCode = scriptM[1];
    assert.doesNotThrow(() => {
        new vm.Script(scriptCode);
    }, `${label}: Embedded script must be 100% syntactically valid JavaScript`);

    const onclickRegex = /onclick="([a-zA-Z0-9_]+)\(/g;
    const calledFunctions = new Set();
    const BROWSER_BUILTINS = new Set(['alert', 'confirm', 'prompt']);
    let m;
    while ((m = onclickRegex.exec(html)) !== null) {
        if (!BROWSER_BUILTINS.has(m[1])) {
            calledFunctions.add(m[1]);
        }
    }
    assert.ok(calledFunctions.size >= 5, `${label}: Expected multiple onclick functions, found ${calledFunctions.size}`);
    for (const fnName of calledFunctions) {
        const fnDefRegex = new RegExp(`function\\s+${fnName}\\b`);
        assert.ok(
            fnDefRegex.test(scriptCode),
            `${label}: Button onclick calls "${fnName}()" but it is not defined in the embedded script!`
        );
    }

    const getElemRegex = /getElementById\(['"]([a-zA-Z0-9_-]+)['"]\)/g;
    const referencedIds = new Set();
    while ((m = getElemRegex.exec(scriptCode)) !== null) {
        referencedIds.add(m[1]);
    }
    for (const id of referencedIds) {
        if (id.includes('+')) continue;
        const idRegex = new RegExp(`id=["']${id}["']`);
        assert.ok(
            idRegex.test(html),
            `${label}: Script references document.getElementById("${id}") but id="${id}" is missing from HTML!`
        );
    }
    return html;
}

test('storefront: docs/index.html is a well-formed Google Play Store landing page with valid script, handlers & DOM IDs', () => {
    const html = verifyDocsPage(INDEX_PATH, 'docs/index.html');
    assert.ok(html.includes('HintaTutka'), 'Storefront must feature HintaTutka title');
    assert.ok(html.includes('HintaTutka-Firefox-Extension.xpi'), 'Must include Firefox/LibreWolf .xpi download');
    assert.ok(html.includes('HintaTutka-MV3-Extension.zip'), 'Must include Chrome MV3 .zip download');
    assert.ok(html.includes('HintaTutka.user.js'), 'Must include Tampermonkey/Violentmonkey .user.js download');
    assert.ok(html.includes('https://github.com/FIMARx/hintatutka'), 'Must link to GitHub source code');
    assert.ok(html.includes('studio.html'), 'Must link to Web Harvester Studio');
    assert.ok(!html.includes('__SCRIPT_VERSION__') && !html.includes('__TOTAL_STORES__'), 'All build placeholders must be replaced');
});

test('storefront: all 6 EN and 6 FI promotional showcase SVG screenshots exist and are valid XML', () => {
    const expectedShots = [
        '01-price-verdict.svg',
        '02-vehicle-charts.svg',
        '03-eu-crossborder.svg',
        '04-used-arbitrage.svg',
        '05-pc-deconstructor.svg',
        '06-price-alerts.svg'
    ];
    for (const dir of ['', 'fi']) {
        for (const file of expectedShots) {
            const p = dir ? join(ROOT_DIR, 'docs', 'screenshots', dir, file) : join(ROOT_DIR, 'docs', 'screenshots', file);
            assert.ok(existsSync(p), `Missing showcase screenshot: docs/screenshots/${dir ? dir + '/' : ''}${file}`);
            const svg = readFileSync(p, 'utf8');
            assert.ok(svg.includes('<svg') && svg.includes('</svg>'), `${file} must be valid SVG`);
            assert.ok(!svg.includes('NaN') && !svg.includes('undefined'), `${file} must not contain NaN/undefined`);
        }
    }
});

test('studio: docs/studio.html exists, compiles cleanly, and wires all handlers & DOM IDs', () => {
    verifyDocsPage(STUDIO_PATH, 'docs/studio.html');
});
