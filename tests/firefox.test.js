import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { buildFirefoxManifest } from '../scripts/build-firefox.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');

test('firefox/librewolf 1: buildFirefoxManifest produces valid Gecko MV2 manifest with merged host permissions & gecko ID', () => {
    const mv3 = JSON.parse(readFileSync(join(ROOT_DIR, 'extension-mv3/manifest.json'), 'utf8'));
    const ff = buildFirefoxManifest(mv3);

    assert.strictEqual(ff.manifest_version, 2);
    assert.strictEqual(ff.version, mv3.version);
    assert.strictEqual(ff.browser_specific_settings?.gecko?.id, 'hintatutka@fimarx.github.io');
    assert.strictEqual(ff.browser_specific_settings?.gecko?.strict_min_version, '109.0');
    assert.deepStrictEqual(ff.browser_specific_settings?.gecko?.data_collection_permissions, { required: ['none'] });

    assert.ok(ff.browser_action && ff.browser_action.default_popup === 'popup.html');
    assert.strictEqual(ff.action, undefined, 'MV2 manifest must use browser_action, not action');
    assert.deepStrictEqual(ff.background, { scripts: ['background.js'], persistent: false });

    assert.ok(ff.permissions.includes('storage'));
    assert.ok(ff.permissions.includes('https://*.hinta.fi/*'));
    assert.ok(ff.permissions.includes('https://*.tori.fi/*'));
    assert.ok(ff.permissions.includes('https://*.amazon.de/*'));
    assert.strictEqual(ff.host_permissions, undefined, 'MV2 merges host_permissions into permissions');

    assert.ok(ff.content_scripts[0].matches.includes('https://*.csmegastore.fi/*'));
    assert.ok(ff.content_scripts[0].matches.includes('https://*.proshop.fi/*'));
});

test('firefox/librewolf 2: background.js runs cleanly under Firefox browser.* MV2 APIs (browserAction + Promise storage)', async () => {
    const bgSrc = readFileSync(join(ROOT_DIR, 'extension-mv3/background.js'), 'utf8');
    const store = new Map();
    const badgeCalls = [];
    let msgListener = null;

    const mockBrowser = {
        runtime: {
            getManifest: () => ({ version: '10.2.0' }),
            getBrowserInfo: async () => ({ name: 'LibreWolf', version: '132.0' }),
            onInstalled: { addListener: () => {} },
            onStartup: { addListener: () => {} },
            onMessage: { addListener: (fn) => { msgListener = fn; } }
        },
        browserAction: {
            setBadgeBackgroundColor: async (arg) => badgeCalls.push(['bg', arg]),
            setBadgeText: async (arg) => badgeCalls.push(['text', arg])
        },
        storage: {
            local: {
                get: async (keys) => {
                    const out = {};
                    for (const k of (Array.isArray(keys) ? keys : [keys])) {
                        if (store.has(k)) out[k] = store.get(k);
                    }
                    return out;
                },
                set: async (obj) => {
                    for (const [k, v] of Object.entries(obj)) store.set(k, v);
                },
                remove: async (keys) => {
                    for (const k of (Array.isArray(keys) ? keys : [keys])) store.delete(k);
                }
            }
        }
    };

    const sandbox = {
        console,
        setTimeout,
        clearTimeout,
        AbortController,
        Headers,
        fetch: async () => ({ ok: false, status: 404, text: async () => '', json: async () => ({}), headers: new Headers() }),
        browser: mockBrowser,
        chrome: mockBrowser
    };
    vm.runInNewContext(bgSrc, sandbox);
    assert.strictEqual(typeof msgListener, 'function');

    const statsRes = await new Promise((resolveRes) => {
        msgListener({ type: 'HT_GET_STATS' }, {}, resolveRes);
    });
    assert.strictEqual(statsRes.ok, true);
    assert.strictEqual(statsRes.localVersion, '10.2');

    const clearRes = await new Promise((resolveRes) => {
        msgListener({ type: 'HT_CLEAR_CACHE' }, {}, resolveRes);
    });
    assert.strictEqual(clearRes.ok, true);
});
