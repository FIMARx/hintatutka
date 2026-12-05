import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { loadHintaTutka } from './lib/harness.js';
import { validateStoreProposal } from '../scripts/validate-store-proposal.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');

test('regression 1: purgeLegacyCaches preserves user settings, watchlist, learned matches & active shared cache while purging legacy caches', () => {
    const initialStorage = {
        'ufhpc_watchlist_items_v70': '[{"name":"RTX 5080"}]',
        'ufhpc_sidebar_lang_v55': 'en',
        'ufhpc_dock_side_v70': 'left',
        'ufhpc_learned_mappings_v77': '{"k":"v"}',
        'ufhpc_learned_aliases_v77': '{"a":"b"}',
        'ufhpc_proxy_url_v90': 'https://proxy.workers.dev',
        'ufhpc_shared_cache_v94': '{"fresh":1}',
        'ufhpc_remote_selectors_v81': '{"data":{}}',
        'ufhpc_mv3_update_state_v91': '{"hasUpdate":false}',
        'ufhpc_shared_cache_v81': '{"stale":1}',
        'ufhpc_v97_stale': '{"old":1}',
        'ufhpc_v98_current': '{"ok":1}',
        'unrelated_key': 'keep'
    };

    const { exports: HT, storage } = loadHintaTutka({ initialStorage });
    HT.purgeLegacyCaches();

    assert.strictEqual(storage.getItem('ufhpc_watchlist_items_v70'), '[{"name":"RTX 5080"}]');
    assert.strictEqual(storage.getItem('ufhpc_sidebar_lang_v55'), 'en');
    assert.strictEqual(storage.getItem('ufhpc_dock_side_v70'), 'left');
    assert.strictEqual(storage.getItem('ufhpc_learned_mappings_v77'), '{"k":"v"}');
    assert.strictEqual(storage.getItem('ufhpc_learned_aliases_v77'), '{"a":"b"}');
    assert.strictEqual(storage.getItem('ufhpc_proxy_url_v90'), 'https://proxy.workers.dev');
    assert.strictEqual(storage.getItem('ufhpc_shared_cache_v94'), '{"fresh":1}');
    assert.strictEqual(storage.getItem('ufhpc_remote_selectors_v81'), '{"data":{}}');
    assert.strictEqual(storage.getItem('ufhpc_mv3_update_state_v91'), '{"hasUpdate":false}');
    assert.strictEqual(storage.getItem('ufhpc_v98_current'), '{"ok":1}');
    assert.strictEqual(storage.getItem('unrelated_key'), 'keep');

    assert.strictEqual(storage.getItem('ufhpc_v97_stale'), null, 'Stale versioned cache key must be purged');
    assert.strictEqual(storage.getItem('ufhpc_shared_cache_v81'), null, 'Stale v81 shared cache must be purged');
});

test('regression 3: isNonProductPath allows valid product URLs across S-kaupat, Verkkokauppa EN, IKEA combos, DNA & Kamux/Saka', () => {
    const validProductPages = [
        { host: 'www.s-kaupat.fi', pathname: '/tuote/paulig-juhla-mokka-kahvi-500g/6411300000493' },
        { host: 'www.verkkokauppa.com', pathname: '/en/product/897711/Sony-WH-1000XM5' },
        { host: 'www.ikea.com', pathname: '/fi/fi/p/billy-kirjahylly-valkoinen-s49017829/' },
        { host: 'kauppa4.dna.fi', pathname: '/DNA-Open/Puhelimet-ja-liittymat/Puhelimet/p/QP00478' },
        { host: 'www.kamux.fi', pathname: '/vaihtoautot/skoda/karoq/abc-123' },
        { host: 'saka.fi', pathname: '/vaihtoauto/abc-123' }
    ];

    for (const p of validProductPages) {
        const { exports: HT } = loadHintaTutka(p);
        assert.strictEqual(HT.isNonProductPath(), false, `Expected product page to be allowed: https://${p.host}${p.pathname}`);
    }

    // Listing/category paths must remain blocked
    const listingPages = [
        { host: 'www.s-kaupat.fi', pathname: '/kategoria/kahvit' },
        { host: 'www.verkkokauppa.com', pathname: '/en/catalog/headphones' },
        { host: 'www.ikea.com', pathname: '/fi/fi/cat/kirjahyllyt-10382/' },
        { host: 'www.kamux.fi', pathname: '/vaihtoautot/skoda/karoq' }
    ];

    for (const p of listingPages) {
        const { exports: HT } = loadHintaTutka(p);
        assert.strictEqual(HT.isNonProductPath(), true, `Expected listing page to be blocked: https://${p.host}${p.pathname}`);
    }
});

test('regression 4: parseAmazonDeSearchHtml pairs each card with its own ASIN (not Card N+1)', () => {
    const { exports: HT } = loadHintaTutka();
    const pad = ' '.repeat(2600);
    const mockHtml = `
        <html><body>${pad}
        <div data-asin="B0000CARD1" data-index="2" data-component-type="s-search-result" class="s-result-item">
            <h2><span>Sony</span></h2>
            <h2><a href="/dp/B0000CARD1"><span>Sony WH-1000XM5 Wireless Noise Cancelling Headphones</span></a></h2>
            <span class="a-price"><span class="a-offscreen">289,00 €</span></span>
        </div>
        <div data-asin="B0000CARD2" data-index="3" data-component-type="s-search-result" class="s-result-item">
            <h2><span>Bose</span></h2>
            <h2><a href="/dp/B0000CARD2"><span>Bose QuietComfort Ultra Headphones</span></a></h2>
            <span class="a-price"><span class="a-offscreen">339,00 €</span></span>
        </div>
        </body></html>
    `;

    const res = HT.parseAmazonDeSearchHtml(mockHtml, 'Sony WH-1000XM5 Headphones', false, 349, 'general');
    assert.ok(res, 'Expected Amazon.de card match');
    assert.strictEqual(res.asin, 'B0000CARD1', 'Card 1 must keep its own ASIN B0000CARD1');
    assert.strictEqual(res.url, 'https://www.amazon.de/dp/B0000CARD1?language=en_GB');
});

test('regression 5: cleanTitle preserves hyphenated model codes when stripping store suffixes', () => {
    const { exports: HT } = loadHintaTutka();
    assert.strictEqual(HT.cleanTitle('Sony WH-1000XM5 - Verkkokauppa.com'), 'Sony WH-1000XM5');
    assert.strictEqual(HT.cleanTitle('ASUS TUF B850-PLUS WIFI - Jimms.fi'), 'ASUS TUF B850-PLUS WIFI');
    assert.strictEqual(HT.cleanTitle('LG 27GR95QE-B OLED | Gigantti.fi'), 'LG 27GR95QE-B OLED');
});

test('regression 6: Huuto.net price selectors do not include h1 or h1.title', () => {
    const { exports: HT } = loadHintaTutka();
    const huuto = HT.STORES.find(s => s.match === 'huuto.net');
    assert.ok(huuto, 'Huuto.net store entry must exist');
    assert.ok(!huuto.selectors.includes('h1'), 'Huuto.net selectors must not include h1');
    assert.ok(!huuto.selectors.includes('h1.title'), 'Huuto.net selectors must not include h1.title');
});

test('regression 7: parsePriceNumber parses English comma-thousands integers without truncating to decimals', () => {
    const { exports: HT } = loadHintaTutka();
    assert.strictEqual(HT.parsePriceNumber('€1,299'), 1299);
    assert.strictEqual(HT.parsePriceNumber('€12,990'), 12990);
    assert.strictEqual(HT.parsePriceNumber('€1,181.28'), 1181.28);
    assert.strictEqual(HT.parsePriceNumber('1,50 €'), 1.5);
    assert.strictEqual(HT.parsePriceNumber('1.043,02 €'), 1043.02);
});

test('regression 10: inline used-deal text has single minus sign when passed Math.abs values', () => {
    const { exports: HT } = loadHintaTutka();
    const fiText = HT.I18N.fi.inlineUsedGood('150,00 €', '30.0', '500,00 €', 'Verkkokauppa');
    assert.ok(!fiText.includes('--'), `Must not contain double minus: ${fiText}`);
    const userCode = readFileSync(join(ROOT_DIR, 'HintaTutka.user.js'), 'utf8');
    assert.ok(
        userCode.includes('const absDiffEur = formatEur(Math.abs(diffEur));') &&
        userCode.includes('t.inlineUsedGood(absDiffEur, absDiffPct'),
        'renderInlinePriceBadge must pass Math.abs(diffEur) and Math.abs(diffPct) to inlineUsedGood/inlineUsedOk'
    );
});

test('regression 11: estimateFinnishVehicleRunningCosts classifies PHEV, MHEV, HEV, sähköhybridi, Chevrolet & (engine, fuel) accurately', () => {
    const { exports: HT } = loadHintaTutka();

    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts('1.4 TSI PHEV').fuelTypeLabel, 'Plug-in Hybridi');
    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts('2.0 Sähköhybridi').fuelTypeLabel, 'Plug-in Hybridi');
    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts('1.5 eTSI MHEV').fuelTypeLabel, 'Hybridi');
    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts('1.8 HEV').fuelTypeLabel, 'Hybridi');
    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts('Chevrolet Camaro 6.2 V8').fuelTypeLabel, 'Bensiini');
    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts('2.0 l', 'Diesel').fuelTypeLabel, 'Diesel');
    assert.strictEqual(HT.estimateFinnishVehicleRunningCosts(null, 'Sähkö').fuelTypeLabel, 'Täyssähkö');
});

test('regression 12: detectProductCategory does not misclassify non-vehicles as vehicles on general stores', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.verkkokauppa.com' });
    const store = HT.detectCurrentStore();

    assert.notStrictEqual(HT.detectProductCategory('Diesel Only The Brave 50ml EDT', store), 'vehicles');
    assert.notStrictEqual(HT.detectProductCategory('Sparco Office Seat Black', store), 'vehicles');
    assert.notStrictEqual(HT.detectProductCategory('Tesla Smart Pet Feeder', store), 'vehicles');
    assert.notStrictEqual(HT.detectProductCategory('Plug-in smart socket WiFi', store), 'vehicles');

    // Real vehicles on general/classifieds stores must still classify as vehicles
    assert.strictEqual(HT.detectProductCategory('Skoda Karoq 2.0 TDI 115 Ambition DSG Farmari 2022', store), 'vehicles');
    assert.strictEqual(HT.detectProductCategory('Tesla Model Y Long Range AWD 2023', store), 'vehicles');
});

test('regression 14: fetchAmazonDeCrossBorder preserves cross-language EAN matches in cache and respects disabledScrapers', async () => {
    let fetchCount = 0;
    const { exports: HT } = loadHintaTutka({
        gmFetchHandler: (req) => {
            fetchCount++;
            setTimeout(() => req.onload({ status: 200, finalUrl: req.url, responseText: '' }), 1);
            return { abort: () => {} };
        }
    });

    // Seed cached EAN match whose German title shares no Finnish query words
    const ean = '4006381333931'; // valid EAN-13 checksum
    HT.setCached(`eu_amzde_${ean}`, {
        asin: 'B0000GERM1',
        title: 'Philips Luftreiniger Serie 800',
        store: 'Amazon.de',
        url: 'https://www.amazon.de/dp/B0000GERM1?language=en_GB',
        landedTotalEur: 149.9,
        matchedByEan: true
    });

    const cachedRes = await HT.fetchAmazonDeCrossBorder(
        { name: 'Ilmanpuhdistin kotiin kompakti', ean, currentPrice: 199 },
        null,
        null,
        'general'
    );
    assert.ok(cachedRes, 'Cross-language EAN match must not be rejected on cache hit');
    assert.strictEqual(cachedRes.asin, 'B0000GERM1');
    assert.strictEqual(fetchCount, 0, 'Should return valid cached EAN match without re-fetching');

    // Remote disabledScrapers must block Amazon.de fetches
    HT.applyRemoteSelectorConfig({ disabledScrapers: ['amazon'] });
    const disabledRes = await HT.fetchAmazonDeCrossBorder(
        { name: 'Sony WH-1000XM5', currentPrice: 349 },
        null,
        null,
        'general'
    );
    assert.strictEqual(disabledRes, null);
    assert.strictEqual(fetchCount, 0, 'Disabled amazon scraper must not trigger network fetches');
});

test('regression 18 & 21: evaluateSpecCompatibility catches RAM/VRAM mismatches < 32GB and exposes packCount', () => {
    const { exports: HT } = loadHintaTutka();

    const ramMismatch = HT.evaluateSpecCompatibility('Corsair Vengeance 16GB DDR5 6000MHz', 'Corsair Vengeance 32GB DDR5 6000MHz');
    assert.strictEqual(ramMismatch.hasHardConflict, true, '16GB vs 32GB RAM must hard-conflict');

    const kitMismatch = HT.evaluateSpecCompatibility('Kingston FURY 16GB (2 x 8GB) DDR5', 'Kingston FURY 32GB (2 x 16GB) DDR5');
    assert.strictEqual(kitMismatch.hasHardConflict, true, '16GB (2x8GB) vs 32GB (2x16GB) must hard-conflict');

    const gpuMismatch = HT.evaluateSpecCompatibility('ASUS GeForce RTX 5060 Ti 8GB', 'ASUS GeForce RTX 5060 Ti 16GB');
    assert.strictEqual(gpuMismatch.hasHardConflict, true, 'RTX 5060 Ti 8GB vs 16GB must hard-conflict');

    const packCompat = HT.evaluateSpecCompatibility('Apple AirTag 4-pack', 'Apple AirTag 4-pack');
    assert.strictEqual(packCompat.packCount, 4, 'packCount must be exposed on evaluateSpecCompatibility result');
});

test('regression 19: vehicle depreciation delta has no -0 €, uses dynamic year, formatKm(0) returns 0 km, and JSON-LD accepts Vehicle', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.nettiauto.com' });

    assert.strictEqual(HT.formatKm(0), '0 km');
    assert.strictEqual(HT.formatKm(null), '—');

    const dep = HT.calculateVehicleDepreciation(22000, 2022, 40000);
    assert.strictEqual(dep.nowYear, new Date().getFullYear());
    const chartHtml = HT.buildVehicleDepreciationChartHtml({ depreciation: dep }, 22000, { color: '#38bdf8' }, 'fi');
    assert.ok(!chartHtml.includes('-0 €'), `Vehicle depreciation table must never show "-0 €": ${chartHtml}`);

    // JSON-LD with "@type": "Vehicle"
    const mockDoc = {
        title: 'Polestar 2 Long Range 2023',
        querySelectorAll: (sel) => {
            if (sel.includes('application/ld+json')) {
                return [{
                    textContent: JSON.stringify({
                        '@type': 'Vehicle',
                        brand: 'Polestar',
                        model: '2',
                        vehicleModelDate: '2023',
                        mileageFromOdometer: { value: 0 },
                        fuelType: 'Sähkö'
                    })
                }];
            }
            return [];
        },
        querySelector: () => null
    };
    const vData = HT.detectAndExtractVehicleData({ name: mockDoc.title, category: 'vehicles' }, mockDoc, 39900);
    assert.strictEqual(vData.brand, 'Polestar');
    assert.strictEqual(vData.year, 2023);
    assert.strictEqual(vData.mileage, 0);
    assert.strictEqual(vData.fuel, 'Sähkö');
});

test('regression 20: findPrimaryPriceElement safely catches invalid selectors without throwing', () => {
    const { exports: HT } = loadHintaTutka({
        host: 'www.verkkokauppa.com',
        document: {
            querySelectorAll: (sel) => {
                if (sel.includes(':::invalid')) throw new SyntaxError('Invalid selector');
                return [];
            }
        }
    });
    HT.applyRemoteSelectorConfig({
        storeOverrides: {
            'verkkokauppa.com': { prependSelectors: ['div:::invalid[selector'] }
        }
    });
    assert.doesNotThrow(() => HT.findPrimaryPriceElement());
});

test('regression 22: fetchProductByUrl rejects non-Hinta/Hintaseuranta URLs and empty pages', async () => {
    let called = false;
    const { exports: HT } = loadHintaTutka({
        gmFetchHandler: (req) => {
            called = true;
            setTimeout(() => req.onload({ status: 200, finalUrl: req.url, responseText: '<html><body>404</body></html>' }), 1);
            return { abort: () => {} };
        }
    });

    const nonHinta = await HT.fetchProductByUrl('https://www.verkkokauppa.com/fi/tuote/12345/test');
    assert.strictEqual(nonHinta, null, 'Non-Hinta/Hintaseuranta learned URL must return null');
    assert.strictEqual(called, false, 'Should not fetch arbitrary external store URLs as Hinta.fi docs');

    const emptyHinta = await HT.fetchProductByUrl('https://hinta.fi/9999999/missing');
    assert.strictEqual(emptyHinta, null, 'Empty Hinta.fi 404 doc with 0 offers must return null');
});

test('regression 23: evaluateItemFlipArbitrage never silently swaps newLowestPrice and usedMedianPrice', () => {
    const { exports: HT } = loadHintaTutka();
    // Retail promo drops brand-new price (100 €) below used median (130 €): resale target must cap at 100 * 0.78 = 78 €, NOT swap to 100 €!
    const arb = HT.evaluateItemFlipArbitrage(80, 100, 130);
    assert.strictEqual(arb, null, 'Buying used at 80 € when brand-new promo is 100 € must not appear profitable');
});

test('regression 24: inStockOnly filter does not silently fall back to out-of-stock offers when 0 match', () => {
    const { exports: HT } = loadHintaTutka();
    const marketProd = {
        lowestPrice: 499,
        lowestDelivered: 505,
        offers: [
            { store: 'Gigantti', price: 499, totalPrice: 505, deliveryFee: 6, stockStatus: 'outofstock', url: 'https://hinta.fi/o1' },
            { store: 'Power', price: 519, totalPrice: 519, deliveryFee: 0, stockStatus: 'outofstock', url: 'https://hinta.fi/o2' }
        ]
    };
    const res = HT.getFilteredOffersAndLowest(marketProd, false, true);
    assert.strictEqual(res.offers.length, 0, 'inStockOnly with 0 in-stock offers must return 0 offers');
    assert.strictEqual(res.totalOfferCount, 2, 'totalOfferCount must preserve unfiltered count');
    assert.strictEqual(res.lowestPrice, null, 'lowestPrice must be null when 0 offers match inStockOnly');
});

test('regression 2, 8, 9, 15, 25: userscript sidebar safeguards, MV3 manifest/background/bridge & updateCheckTtlMs', () => {
    const { exports: HT } = loadHintaTutka();
    assert.ok(HT.CONFIG.updateCheckTtlMs >= 30 * 60 * 1000, 'updateCheckTtlMs must be >= 30 minutes to avoid GitHub API rate limiting');

    const manifest = JSON.parse(readFileSync(join(ROOT_DIR, 'extension-mv3', 'manifest.json'), 'utf8'));
    assert.strictEqual(manifest.action.default_title, `HintaTutka v${manifest.version}`, 'manifest action.default_title must match manifest.version');

    const bgJs = readFileSync(join(ROOT_DIR, 'extension-mv3', 'background.js'), 'utf8');
    assert.ok(bgJs.includes("'ufhpc_shared_cache_v94'"), 'MV3 HT_CLEAR_CACHE must clear active v94 shared cache');
    assert.ok(bgJs.includes('getPersistedUpdateState'), 'MV3 update checker must persist throttle timestamp across SW restarts');

    const bridgeJs = readFileSync(join(ROOT_DIR, 'extension-mv3', 'content-bridge.js'), 'utf8');
    assert.ok(bridgeJs.includes('__HT_MV3_STORAGE_READY__'), 'MV3 content bridge must expose storage hydration readiness promise');
    assert.ok(bridgeJs.includes('GM_listValues') && bridgeJs.includes('GM_deleteValue'), 'MV3 content bridge must bridge GM_listValues and GM_deleteValue');

    const userJs = readFileSync(join(ROOT_DIR, 'HintaTutka.user.js'), 'utf8');
    assert.ok(userJs.includes('!c._historyAttempted'), 'Prebuilt PC Historia tab must mark attempted components to avoid infinite loop');
    assert.ok(userJs.includes('unmount()'), 'PriceCheckerSidebar must implement unmount() to detach focus listeners');
    assert.ok(userJs.includes('hasMainNewChart || hasMainToriChart'), 'Used/Tori chart events must bind even without Hinta.fi history');
});

test('regression 17: Studio template & built docs/studio.html escape untrusted scraped HTML fields', () => {
    const docsHtml = readFileSync(join(ROOT_DIR, 'docs', 'studio.html'), 'utf8');
    assert.ok(docsHtml.includes("escapeHtml(jsonLd.ean)"), 'Studio must escape jsonLd.ean');
    assert.ok(docsHtml.includes("escapeHtml(rejectedInstallment)"), 'Studio must escape rejectedInstallment');
    assert.ok(docsHtml.includes("escapeHtml(c.raw)"), 'Studio must escape hardware component raw text');
    assert.ok(docsHtml.includes("escapeHtml(vehicleData.regPlate"), 'Studio must escape vehicleData fields');
    assert.ok(!docsHtml.includes("onclick=\"deleteCustomPreset("), 'Custom preset buttons must not interpolate raw keys into inline onclick');
});

test('regression 26: validate-store-proposal escapes regex metacharacters and enforces STORES categoryHint schema', () => {
    const sampleHtml = '<div data-testid="product-price-now">199,90 €</div>';
    const res = validateStoreProposal({
        domain: 'example-shop.fi',
        selectors: ['[data-testid*="price"]'],
        categoryHint: 'sports',
        sampleHtml
    });
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.extractedPrice, 199.90, 'Attribute substring selector [data-testid*="price"] must extract price cleanly');
    assert.strictEqual(res.warnings.length, 0);

    const badCat = validateStoreProposal({
        domain: 'example-shop.fi',
        selectors: ['.price'],
        categoryHint: 'used'
    });
    assert.ok(badCat.warnings.some(w => w.includes('Unsupported categoryHint')), 'Unsupported categoryHint must warn');
});

test('regression 27: 3in1 / Finnish compounds are never treated as model codes, preventing K-Rauta Nilfisk & Prisma LEGO false matches on Tefal steamer', async () => {
    const queriesSent = [];
    const { exports: HT } = loadHintaTutka({
        host: 'www.power.fi',
        pathname: '/tefal-pure-force-3in1-vaatehoyrystin/p-4307466/',
        gmFetchHandler: (req) => {
            queriesSent.push(req.url);
            let responseText = '';
            if (req.url.includes('prisma.fi')) {
                responseText = `<ul><li data-cnstrc-item-id="111335339" data-cnstrc-item-name="LEGO DUPLO Town 10478 Luovat rampit ja ajoneuvot 3in1"><a data-test-id="product-card-link" href="/tuotteet/111335339/lego-duplo-town-10478-luovat-rampit-ja-ajoneuvot-3in1-111335339"></a><span>52,45 €</span></li></ul>`;
            } else if (req.url.includes('k-rauta.fi')) {
                const state = {
                    search: { results: [{ id: '501196662', ean: '5703887118190', name: 'Monitoimiharja Nilfisk Multi Brush 3in1 kit' }] },
                    prices: { ecom: { '5703887118190': { price: 49.95 } } }
                };
                responseText = `<script>window.__PRELOADED_STATE__ = ${JSON.stringify(state)};</script>`;
            }
            setTimeout(() => req.onload?.({ status: 200, finalUrl: req.url, responseText }), 1);
            return { abort: () => {} };
        }
    });

    assert.deepStrictEqual([...HT.extractModelCodes('Tefal Pure Force 3in1-vaatehöyrystin')], []);
    assert.deepStrictEqual([...HT.extractModelCodes('Tefal Pure Force 3in1 -vaatehöyrystin')], []);
    assert.deepStrictEqual([...HT.extractModelCodes('4-osainen 2-in-1 24-tuumainen 6-hengen 2026-malli 3-pack 1800W 1080p WiFi6E')], []);
    assert.deepStrictEqual([...HT.extractModelCodes('Tefal Pure Force DT8765E0')], ['DT8765E0']);
    assert.ok(HT.extractModelCodes('Ryobi R18ALF-0 työvalaisin').includes('R18ALF-0'));
    assert.ok(HT.extractModelCodes('Philips HX3886/43').includes('HX3886/43'));

    const targetName = 'Tefal Pure Force 3in1 -vaatehöyrystin';
    const krautaCand = {
        name: 'Monitoimiharja Nilfisk Multi Brush 3in1 kit',
        ean: '5703887118190',
        price: 49.95,
        url: 'https://www.k-rauta.fi/tuote/monitoimiharja-nilfisk-multi-brush-3in1-kit/5703887118190'
    };
    const prismaCand = {
        name: 'LEGO DUPLO Town 10478 Luovat rampit ja ajoneuvot 3in1',
        price: 52.45,
        url: 'https://www.prisma.fi/tuotteet/111335339/lego-duplo-town-10478-luovat-rampit-ja-ajoneuvot-3in1-111335339'
    };
    const realTefalCand = {
        name: 'Tefal Pure Force DT8765E0 vaatehöyrystin',
        price: 74.90,
        url: 'https://www.prisma.fi/tuotteet/tefal-dt8765e0'
    };

    assert.strictEqual(HT.isSameExactProduct(krautaCand, targetName, '3121040094259', 79.9), false);
    assert.strictEqual(HT.isSameExactProduct(prismaCand, targetName, '3121040094259', 79.9), false);
    assert.strictEqual(HT.doesItemMatchQueryWords(krautaCand.name, targetName), false);
    assert.strictEqual(HT.doesItemMatchQueryWords(prismaCand.name, targetName), false);
    assert.strictEqual(HT.isSameExactProduct(realTefalCand, `${targetName} DT8765E0`, '3121040094259', 79.9), true);
    assert.strictEqual(HT.isSameExactProduct({ name: 'Samsung G502 virtalähde', price: 99, url: 'https://x.fi/g502' }, 'Logitech G502 X Plus pelihiiri', null, 129), false);
    assert.strictEqual(HT.isSameExactProduct({ name: 'Logitech G502 X Plus pelihiiri', price: 119, url: 'https://x.fi/g502' }, 'Logitech G502 X Plus pelihiiri', null, 129), true);

    const directOffers = await HT.fetchDirectFinnishRetailers(
        { name: targetName, ean: '3121040094259', mpn: '1830009425', currentPrice: 79.90 },
        { title: 'Tefal Pure Force DT8765E0', lowestPrice: 79.90 }
    );
    assert.deepStrictEqual([...directOffers], [], 'Direct retailer search must reject unrelated K-Rauta Nilfisk & Prisma LEGO 3in1 items');
    assert.ok(queriesSent.some(u => u.includes('DT8765E0')), 'Direct retailer fallback must use real MPN DT8765E0 from marketProduct.title');
    assert.strictEqual(queriesSent.some(u => /[?&](?:search|query|q|term|text)=3in1(?:&|$)/i.test(u)), false, 'Direct retailer search must never query bare 3in1');
});
