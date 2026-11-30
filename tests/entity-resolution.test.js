import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadHintaTutka } from './lib/harness.js';
import workerDefault, {
    evaluateEdgeHardConflicts,
    parseIcecatProduct,
    verifyMatchPairAtEdge
} from '../cloudflare-worker/worker.js';

test('v10.5 Entity Resolution 1: Mobile phones, tablets & laptops NEVER trigger desktop PC Parts ("Osat") bundle tab', () => {
    const { exports: HT } = loadHintaTutka({
        host: 'www.gigantti.fi',
        pathname: '/product/puhelimet-tabletit-ja-alykellot/puhelimet/samsung-galaxy-s25-ultra/900123'
    });

    const phoneHtmlWithBoxContents = `
        <h1>Samsung Galaxy S25 Ultra 5G älypuhelin 12/256 Gt</h1>
        <h3>Paketti sisältää</h3>
        <p>Puhelin, USB-C-kaapeli, SIM-työkalu</p>
        <table>
            <tr><th>Prosessori</th><td>Qualcomm Snapdragon 8 Elite</td></tr>
            <tr><th>Keskusmuisti</th><td>12 GB</td></tr>
            <tr><th>Tallennustila</th><td>256 GB</td></tr>
            <tr><th>Käyttöjärjestelmä</th><td>Android 15</td></tr>
        </table>
    `;
    assert.strictEqual(
        HT.detectAndExtractBundleData({ name: 'Samsung Galaxy S25 Ultra 5G älypuhelin 12/256 Gt', currentPrice: 1299 }, null, 1299, phoneHtmlWithBoxContents),
        null,
        'Smartphone with "Paketti sisältää" + CPU/RAM/Storage spec table MUST return null'
    );

    const genericUnknownPhoneHtml = `
        <h1>Acme Nova X99 5G</h1>
        <h3>Tuotepaketti sisältää</h3>
        <table>
            <tr><th>Prosessori</th><td>Snapdragon 8 Gen 4</td></tr>
            <tr><th>Keskusmuisti</th><td>16 GB</td></tr>
            <tr><th>Tallennustila</th><td>512 GB</td></tr>
            <tr><th>Käyttöjärjestelmä</th><td>Android 16</td></tr>
        </table>
    `;
    const genericCtx = loadHintaTutka({ host: 'www.verkkokauppa.com', pathname: '/fi/product/999999/acme-nova-x99' }).exports;
    assert.strictEqual(
        genericCtx.detectAndExtractBundleData({ name: 'Acme Nova X99 5G', currentPrice: 699 }, null, 699, genericUnknownPhoneHtml),
        null,
        'Unknown phone brand with Snapdragon/Android specs MUST be rejected by Mobile SoC/OS guard'
    );

    const laptopHtml = `
        <h1>Lenovo Legion 5 16" R7-8845HS/16/512GB/RTX 4060 pelikannettava</h1>
        <h3>Paketti sisältää</h3>
        <p>Kannettava tietokone, virtalähde</p>
    `;
    assert.strictEqual(
        genericCtx.detectAndExtractBundleData({ name: 'Lenovo Legion 5 16" R7-8845HS/16/512GB/RTX 4060 pelikannettava', currentPrice: 1199 }, null, 1199, laptopHtml),
        null,
        'Laptop with slash specs R7-8845HS/16/512GB MUST NEVER trigger desktop PC parts tab'
    );

    const tabletHtml = `
        <h1>Apple iPad Pro 13" M4 256 Gt Wi-Fi tabletti</h1>
        <h3>Paketti sisältää</h3>
        <table>
            <tr><th>Prosessori</th><td>Apple M4</td></tr>
            <tr><th>Tallennustila</th><td>256 GB</td></tr>
            <tr><th>Käyttöjärjestelmä</th><td>iPadOS 18</td></tr>
        </table>
    `;
    assert.strictEqual(
        genericCtx.detectAndExtractBundleData({ name: 'Apple iPad Pro 13" M4 256 Gt Wi-Fi tabletti', currentPrice: 1499 }, null, 1499, tabletHtml),
        null,
        'Tablet MUST NEVER trigger desktop PC parts tab'
    );

    // Positive sanity: real desktop prebuilt PC still deconstructs cleanly
    const desktopPcHtml = `
        <h1>Jimm's GtG Pro 5070, pelitietokone</h1>
        <p>
            Prosessori: AMD Ryzen 7 9800X3D<br>
            Emolevy: ASUS TUF GAMING B850-PLUS WIFI<br>
            Näytönohjain: NVIDIA GeForce RTX 5070 12GB<br>
            Keskusmuisti: 32 GB (2 x 16 GB) DDR5 6000 MHz<br>
            Massamuisti: 2 TB M.2 NVMe SSD
        </p>
    `;
    const pcData = genericCtx.detectAndExtractBundleData({ name: "Jimm's GtG Pro 5070, pelitietokone", currentPrice: 1999 }, null, 1999, desktopPcHtml);
    assert.ok(pcData && pcData.isPcBuild && pcData.components.length >= 4, 'Real desktop prebuilt PC MUST still deconstruct');
});

test('v10.5 Entity Resolution 2: Hard-Conflict Attribute Matrix blocks SO-DIMM/UDIMM, DDR4/5, 1x32/2x16, M.2 2230/2280, Wi-Fi/Cellular, runko/kit, wired/wireless & brand mix-ups', () => {
    const { exports: HT } = loadHintaTutka();

    const conflictPairs = [
        ['Crucial 32GB DDR5-5600 SO-DIMM', 'Crucial 32GB DDR5-5600 UDIMM', 'SO-DIMM vs explicit UDIMM'],
        ['Crucial 32GB DDR5-5600 SO-DIMM', 'Crucial 32GB DDR5-5600', 'SO-DIMM laptop RAM vs normal desktop DDR5'],
        ['Kingston FURY Impact 32GB (2x16GB) DDR5 5600MHz SODIMM', 'Kingston FURY Beast 32GB (2x16GB) DDR5 5600MHz', 'Kingston SODIMM vs desktop Beast'],
        ['Corsair Vengeance 32GB DDR4 3200MHz', 'Corsair Vengeance 32GB DDR5 5600MHz', 'DDR4 vs DDR5'],
        ['Kingston FURY Beast 32GB (1x32GB) DDR5 6000MHz CL30', 'Kingston FURY Beast 32GB (2x16GB) DDR5 6000MHz CL30', '1x32GB single stick vs 2x16GB dual kit'],
        ['Kingston FURY Beast 32GB (2x16GB) DDR5 6000MHz CL30', 'Kingston FURY Beast 32GB (2x16GB) DDR5 5200MHz CL40', 'DDR5-6000 CL30 vs DDR5-5200 CL40'],
        ['Kingston FURY Beast 32GB (2x16GB) DDR5 6000MHz CL30', 'Kingston FURY Beast 32GB (2x16GB) DDR5 6000MHz CL36', 'CL30 vs CL36'],
        ['Corsair MP600 MINI 1TB M.2 2230 NVMe SSD', 'Corsair MP600 PRO 1TB M.2 2280 NVMe SSD', 'M.2 2230 handheld vs 2280 desktop SSD'],
        ['WD Black SN770M 1TB M.2 2230 SSD', 'WD Black SN770 1TB M.2 NVMe SSD', 'Asymmetric M.2 2230 vs standard M.2 SSD'],
        ['Samsung 870 EVO 1TB 2.5" SATA SSD', 'Samsung 990 EVO 1TB M.2 NVMe SSD', '2.5" SATA vs M.2 NVMe'],
        ['Samsung 990 PRO 2TB M.2 NVMe PCIe 4.0 SSD', 'Samsung 990 PRO 2TB M.2 NVMe PCIe 4.0 SSD Heatsink', 'Bare SSD vs Heatsink variant'],
        ['Crucial T700 2TB PCIe 5.0 NVMe M.2 SSD', 'Crucial T500 2TB PCIe 4.0 NVMe M.2 SSD', 'PCIe 5.0 vs PCIe 4.0'],
        ['ASUS TUF Gaming B650-PLUS ATX AM5 emolevy', 'ASUS TUF Gaming B650M-PLUS mATX AM5 emolevy', 'ATX vs mATX motherboard'],
        ['MSI PRO B550-A AM4 emolevy', 'MSI PRO B650-A AM5 emolevy', 'AM4 vs AM5 socket'],
        ['Apple iPad Air 11" 256GB Wi-Fi', 'Apple iPad Air 11" 256GB Wi-Fi + Cellular 5G', 'iPad Wi-Fi vs Cellular 5G'],
        ['Apple Watch Series 10 46mm GPS', 'Apple Watch Series 10 46mm GPS + Cellular', 'Watch GPS vs Cellular'],
        ['Ryobi R18DD3-0 18V akkuporakone runko ilman akkua', 'Ryobi R18DD3 18V akkuporakone + 2x2.0Ah akku ja laturi', 'Power tool runko vs battery kit'],
        ['Logitech G502 HERO pelihiiri', 'Logitech G502 LIGHTSPEED langaton pelihiiri', 'Wired vs Lightspeed wireless mouse'],
        ['Apple iPhone 16 Pro 256GB Musta', 'Apple iPhone 16 Pro 256GB Musta Kunnostettu', 'New vs Refurbished'],
        ['Kingston 32GB (2x16GB) DDR5 6000MHz', 'Corsair 32GB (2x16GB) DDR5 6000MHz', 'Cross-brand Kingston vs Corsair']
    ];

    for (const [a, b, label] of conflictPairs) {
        const res = HT.evaluateSpecCompatibility(a, b);
        assert.strictEqual(res.hasHardConflict, true, `MUST hard-conflict (${label}): "${a}" vs "${b}"`);
    }

    // Positive true-match pairs MUST remain compatible
    const validPairs = [
        ['Crucial 32GB (2x16GB) DDR5-5600 SO-DIMM', 'Crucial 32 Gt (2x16 Gt) DDR5 5600MHz SODIMM', 'Matching SO-DIMM across FI/EN notation'],
        ['Kingston FURY Beast 32GB (2x16GB) DDR5 6000MHz CL30 musta', 'Kingston FURY Beast 32 Gt (2 x 16 Gt) DDR5 6000 MHz CL30', 'Matching desktop DDR5'],
        ['ASUS GeForce RTX 5070 Dual 12GB', 'ASUS Dual RTX 5070 12 Gt', 'Matching AIB GPU with/without GeForce'],
        ['Apple iPad Air 11" 256GB Wi-Fi tähtiharmaa', 'Apple iPad Air 11" 256 Gt Wi-Fi sininen', 'Matching Wi-Fi iPad across colors']
    ];

    for (const [a, b, label] of validPairs) {
        const res = HT.evaluateSpecCompatibility(a, b);
        assert.strictEqual(res.hasHardConflict, false, `MUST be compatible (${label}): "${a}" vs "${b}" (conflicts: ${(res.conflictReasons || []).join(',')})`);
    }
});

test('v10.5 Entity Resolution 3: Cloudflare Worker 3-Tier Edge Verifier (Deterministic + Open Icecat + Workers AI)', async () => {
    // Tier 1: Deterministic exact EAN, SO-DIMM veto & high-entropy MPN
    const t1Ean = evaluateEdgeHardConflicts(
        { title: 'Crucial 32GB DDR5', ean: '0649528929815' },
        { title: 'Crucial 32 Gt DDR5 SODIMM', ean: '649528929815' }
    );
    assert.strictEqual(t1Ean.sameProduct, true);
    assert.strictEqual(t1Ean.tier, 'ean_exact');

    const t1Sodimm = evaluateEdgeHardConflicts(
        { title: 'Crucial 32GB DDR5-5600 SO-DIMM' },
        { title: 'Crucial 32GB DDR5-5600' }
    );
    assert.strictEqual(t1Sodimm.decided, true);
    assert.strictEqual(t1Sodimm.sameProduct, false);
    assert.strictEqual(t1Sodimm.tier, 'spec_veto');

    const t1Mpn = evaluateEdgeHardConflicts(
        { title: 'Tefal Pure Force DT8765E0' },
        { title: 'Tefal vaatehöyrystin DT8765E0' }
    );
    assert.strictEqual(t1Mpn.decided, true);
    assert.strictEqual(t1Mpn.sameProduct, true);
    assert.strictEqual(t1Mpn.tier, 'mpn_exact');

    // Tier 2: Open Icecat GTIN spec grounding catches hidden SO-DIMM omitted from store title
    const icecatPayload = {
        data: {
            GeneralInfo: {
                Brand: 'Crucial',
                Title: 'Crucial CT32G56C46S5 32GB DDR5 5600MHz',
                BrandPartCode: 'CT32G56C46S5',
                Category: { Name: { Value: 'Memory Modules' } }
            },
            FeaturesGroups: [{
                Features: [
                    { Feature: { Name: { Value: 'Memory form factor' } }, PresentationValue: '262-pin SO-DIMM' },
                    { Feature: { Name: { Value: 'Internal memory type' } }, PresentationValue: 'DDR5' }
                ]
            }]
        }
    };
    const parsedIce = parseIcecatProduct(icecatPayload, '0649528929815');
    assert.strictEqual(parsedIce.found, true);
    assert.ok(parsedIce.specsText.includes('SO-DIMM'));

    const mockIceFetch = async () => new Response(JSON.stringify(icecatPayload), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
    const t2Verdict = await verifyMatchPairAtEdge(
        { title: 'Crucial 32GB DDR5 5600MHz', ean: '0649528929815' },
        { title: 'Crucial 32GB DDR5 5600MHz UDIMM' },
        {},
        null,
        mockIceFetch
    );
    assert.strictEqual(t2Verdict.sameProduct, false);
    assert.strictEqual(t2Verdict.tier, 'icecat_spec_veto');

    // Tier 3: Cloudflare Workers AI semantic judge resolves gray-zone mismatch
    const mockAiEnv = {
        AI: {
            run: async () => ({
                response: '{"sameProduct":false,"confidence":0.93,"reason":"Replacement brush head accessory vs main vacuum unit"}'
            })
        }
    };
    const t3Verdict = await verifyMatchPairAtEdge(
        { title: 'Dyson V15 Detect' },
        { title: 'Dyson V15 Fluffy Optic Laser Head' },
        mockAiEnv,
        null,
        async () => new Response('{}', { status: 404 })
    );
    assert.strictEqual(t3Verdict.sameProduct, false);
    assert.strictEqual(t3Verdict.tier, 'workers_ai');
    assert.ok(t3Verdict.confidence >= 0.9);

    // Full Worker HTTP routing test: POST /verify-match batch & GET /health
    const healthRes = await workerDefault.fetch(new Request('https://hintatutka-proxy.example.workers.dev/health'), mockAiEnv, {});
    const healthJson = await healthRes.json();
    assert.strictEqual(healthJson.ok, true);
    assert.strictEqual(healthJson.version, '10.5.0');
    assert.strictEqual(healthJson.aiEnabled, true);

    const verifyRes = await workerDefault.fetch(
        new Request('https://hintatutka-proxy.example.workers.dev/verify-match', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source: { title: 'Kingston FURY Impact 32GB DDR5 5600MHz SO-DIMM' },
                candidates: [
                    { title: 'Kingston FURY Beast 32GB DDR5 5600MHz' },
                    { title: 'Kingston FURY Impact 32GB DDR5 5600MHz SODIMM' }
                ]
            })
        }),
        mockAiEnv,
        {}
    );
    const verifyJson = await verifyRes.json();
    assert.strictEqual(verifyJson.ok, true);
    assert.strictEqual(verifyJson.results.length, 2);
    assert.strictEqual(verifyJson.results[0].sameProduct, false);
    assert.strictEqual(verifyJson.results[0].tier, 'spec_veto');
});

test('v10.5 Entity Resolution 4: Client verifyCandidatesAtEdge stays 0ms no-op without proxy and vetoes AI-rejected offers when Worker is configured', async () => {
    // Without proxy: returns null immediately
    const noProxy = loadHintaTutka().exports;
    const noopRes = await noProxy.verifyCandidatesAtEdge({ title: 'Test' }, [{ title: 'Test' }]);
    assert.strictEqual(noopRes, null);

    // With proxy configured: sends POST /verify-match and returns verdicts
    let postedUrl = '';
    let postedMethod = '';
    const withProxy = loadHintaTutka({
        gmFetchHandler: (req) => {
            postedUrl = req.url;
            postedMethod = req.method;
            const body = JSON.stringify({
                ok: true,
                results: [{ sameProduct: false, confidence: 0.91, tier: 'workers_ai', reason: 'Accessory mismatch' }]
            });
            setTimeout(() => req.onload?.({ status: 200, finalUrl: req.url, responseText: body }), 1);
            return { abort: () => {} };
        }
    }).exports;
    withProxy.setConfiguredProxyUrl('https://hintatutka-proxy.test.workers.dev');

    const verdicts = await withProxy.verifyCandidatesAtEdge(
        { title: 'Dyson V15 Detect', price: 699 },
        [{ title: 'Dyson V15 Laser Head', price: 149, store: 'Prisma' }]
    );
    assert.strictEqual(postedMethod, 'POST');
    assert.strictEqual(postedUrl, 'https://hintatutka-proxy.test.workers.dev/verify-match');
    assert.strictEqual(verdicts[0].sameProduct, false);
    assert.strictEqual(verdicts[0].tier, 'workers_ai');
});

test('v10.6 X-Ray 5: Hinta.fi .hv--features spec subtitle, .hv--group category veto & price-ratio outlier gate', () => {
    const { exports: HT } = loadHintaTutka();

    // Trick 1: Hinta.fi search row hides SO-DIMM in .hv--features while .hv--name only says "Crucial 32GB DDR5 5600MHz"
    const mockHintaRamHtml = `
        <table class="hv-prt"><tbody>
            <tr class="hv-prt-tr" data-id="1001" data-price="99,00 €" data-price-total="99,00 €">
                <td>
                    <a href="/1001/crucial-32gb-sodimm" class="hv-prt_product-a">
                        <strong class="hv--name">Crucial 32GB DDR5 5600MHz</strong>
                        <div class="hv--features">32 GB, 1 x 32 GB, DDR5, 5600 MHz, 262-pin SO-DIMM</div>
                    </a>
                    <span class="hv--group">Keskusmuistit</span>
                </td>
            </tr>
            <tr class="hv-prt-tr" data-id="1002" data-price="105,00 €" data-price-total="105,00 €">
                <td>
                    <a href="/1002/crucial-32gb-udimm" class="hv-prt_product-a">
                        <strong class="hv--name">Crucial 32GB DDR5 5600MHz</strong>
                        <div class="hv--features">32 GB, 2 x 16 GB, DDR5, 5600 MHz, 288-pin UDIMM</div>
                    </a>
                    <span class="hv--group">Keskusmuistit</span>
                </td>
            </tr>
        </tbody></table>
    `;
    const parsedRam = HT.parseHintaSearchHtml(mockHintaRamHtml, 'Crucial 32GB (2x16GB) DDR5 5600MHz', 109);
    assert.strictEqual(parsedRam.candidates[0].id, '1002', 'Desktop 2x16GB UDIMM must beat SO-DIMM 1x32GB using .hv--features');
    const sodimmRow = parsedRam.candidates.find(c => c.id === '1001');
    assert.strictEqual(sodimmRow.hasSpecConflict, true, 'SO-DIMM row detected via .hv--features MUST be flagged hasSpecConflict');

    // Trick 2: .hv--group accessory & toy category veto
    assert.strictEqual(
        HT.evaluateCategoryCompatibility('Apple iPhone 16 Pro 256GB', 'Suojakuoret ja kotelot', 'Apple iPhone 16 Pro suojakuori').hasCategoryConflict,
        true,
        'Phone target must reject Suojakuoret category'
    );
    assert.strictEqual(
        HT.evaluateCategoryCompatibility('Apple iPhone 16 Pro suojakuori', 'Suojakuoret ja kotelot', 'Apple iPhone 16 Pro suojakuori').hasCategoryConflict,
        false,
        'Case target MUST allow Suojakuoret category'
    );
    assert.strictEqual(
        HT.evaluateCategoryCompatibility('Tefal Pure Force 3in1', 'Rakennuslelut', 'LEGO DUPLO 3in1').hasCategoryConflict,
        true,
        'Appliance target must reject toy category'
    );

    // Trick 6: Price-ratio outlier gate (1299 € phone vs 24 € case)
    const outlierCand = { name: 'Apple iPhone 16 Pro 256GB', lowestPrice: 24, storeCount: 3 };
    HT.scoreSearchCandidate(outlierCand, 'Apple iPhone 16 Pro 256GB', 1299);
    assert.strictEqual(outlierCand.hasPriceOutlier, true, '24 € candidate for 1299 € product MUST be flagged as price outlier');
});

test('v10.6 X-Ray 6: Self-Store Echo Verification confirms matching store offers and rejects conflicting store offers', () => {
    const { exports: HT } = loadHintaTutka();

    const wrongHintaProd = {
        title: 'Kingston FURY Beast 32GB DDR5',
        offers: [
            { store: 'Verkkokauppa.com', price: 89.90, productTitle: 'Kingston FURY Beast 32GB DDR5 UDIMM' },
            { store: 'Datatronic', price: 87.90, productTitle: 'Kingston FURY Beast 32GB DDR5' }
        ]
    };
    const conflictEcho = HT.verifySelfStoreEcho(
        wrongHintaProd,
        'Verkkokauppa.com',
        'Kingston FURY Impact 32GB DDR5 SO-DIMM',
        129.90
    );
    assert.strictEqual(conflictEcho.status, 'conflict', 'Conflicting self-store spec/price on Hinta.fi MUST trigger echo conflict');

    const rightHintaProd = {
        title: 'Kingston FURY Impact 32GB DDR5 SO-DIMM',
        offers: [
            { store: 'Verkkokauppa.com', price: 129.90, productTitle: 'Kingston FURY Impact 32GB DDR5 SO-DIMM' },
            { store: 'Datatronic', price: 119.90, productTitle: 'Kingston FURY Impact 32GB DDR5 SODIMM' }
        ]
    };
    const okEcho = HT.verifySelfStoreEcho(
        rightHintaProd,
        'Verkkokauppa.com',
        'Kingston FURY Impact 32GB DDR5 SO-DIMM',
        129.90
    );
    assert.strictEqual(okEcho.status, 'confirmed', 'Matching self-store price + title MUST confirm via echo');
});

test('v10.6 X-Ray 7: Hinta.fi EAN/MPN back-extraction & Page Breadcrumb/Spec Table X-Ray Hint Harvesting', () => {
    const { exports: HT } = loadHintaTutka();

    // Trick 4: Back-extract official EAN-13 & MPN from Hinta.fi product document
    const mockHintaProdDoc = {
        title: 'Tefal Pure Force DT8765E0 - Hinta 79,90 €',
        body: { textContent: 'Tefal Pure Force DT8765E0 Tuotetiedot Valmistajan tuotekoodi: DT8765E0 EAN-koodi: 3121040094259' },
        querySelector: (s) => s.includes('h1') ? { textContent: 'Tefal Pure Force DT8765E0' } : null,
        querySelectorAll: () => []
    };
    const parsedProd = HT.parseHintaProductDoc(mockHintaProdDoc, 'https://hinta.fi/555555/tefal-dt8765e0');
    assert.strictEqual(parsedProd.ean, '3121040094259', 'Must back-extract valid EAN-13 from Hinta.fi product page');
    assert.strictEqual(parsedProd.mpn, 'DT8765E0', 'Must back-extract MPN from Hinta.fi product page');

    // Trick 5: Harvest SO-DIMM + 1x32GB from page breadcrumbs & spec table when store H1 omits them
    const mockSloppyPageDoc = {
        querySelectorAll: (sel) => {
            if (sel.includes('breadcrumb')) {
                return [{ textContent: 'Etusivu / Komponentit / Muistit / Kannettavien muistit (SO-DIMM)' }];
            }
            if (sel.includes('table tr')) {
                return [
                    { textContent: 'Muistityyppi: 262-pin SO-DIMM DDR5' },
                    { textContent: 'Muistiasettelu: 1 x 32 GB' }
                ];
            }
            return [];
        }
    };
    const hints = HT.extractPageSpecHints(mockSloppyPageDoc, 'Crucial 32GB DDR5 5600MHz');
    assert.ok(hints.includes('SO-DIMM'), `Expected SO-DIMM hint, got: "${hints}"`);
    assert.ok(hints.includes('1x32GB'), `Expected 1x32GB hint, got: "${hints}"`);
    // Feeding enrichedTargetName into evaluateSpecCompatibility now catches SO-DIMM vs Desktop DIMM even though H1 omitted SO-DIMM!
    const enriched = `Crucial 32GB DDR5 5600MHz ; ${hints}`;
    assert.strictEqual(
        HT.evaluateSpecCompatibility(enriched, 'Crucial 32GB (2x16GB) DDR5 5600MHz').hasHardConflict,
        true,
        'Breadcrumb/spec-enriched target MUST conflict with desktop 2x16GB UDIMM'
    );
});

test('v10.6 X-Ray 8: Match-Confidence Pill (EAN/Echo/~Haku), 1-Click Wrong? button & Negative Rejection Memory', () => {
    const { exports: HT, storage } = loadHintaTutka({ host: 'www.proshop.fi', pathname: '/RAM/32GB/3312345' });
    const prodInfo = { name: 'Crucial 32GB DDR5 5600MHz SO-DIMM', currentPrice: 99, isUsedSite: false, category: 'electronics' };

    // Persist negative rejection & verify purgeLegacyCaches preserves it
    HT.rejectMatchedUrlForProduct(prodInfo, 'https://hinta.fi/1001/wrong-udimm');
    HT.purgeLegacyCaches();
    const rejected = HT.getRejectedUrlsForProduct(prodInfo);
    assert.strictEqual(rejected.has('https://hinta.fi/1001/wrong-udimm'), true, 'Rejected Hinta.fi URL must persist across reloads and cache purges');
    assert.ok(storage.getItem('ufhpc_rejected_matches_v106'), 'Negative rejection key must survive purgeLegacyCaches');

    // Verify Match-Confidence Pill + 1-Click Wrong? button render cleanly in sidebar header
    const sidebar = new HT.PriceCheckerSidebar();
    sidebar.isCollapsed = false;
    sidebar.wrapperEl = {
        innerHTML: '',
        style: { setProperty() {} },
        classList: { toggle() {}, add() {}, remove() {} }
    };
    sidebar.shadow = {
        activeElement: null,
        getElementById: () => null,
        querySelector: () => null,
        querySelectorAll: () => []
    };
    const compFuzzy = {
        matchedQuery: { type: 'Model', value: 'Crucial 32GB DDR5' },
        matchConfidence: 'fuzzy',
        product: {
            title: 'Crucial 32GB DDR5 SO-DIMM',
            url: 'https://hinta.fi/1002/crucial-sodimm',
            offers: [{ store: 'Proshop', price: 99, deliveryFee: 0, totalPrice: 99, stockStatus: 'instock', stockLabel: 'Varastossa', url: 'https://proshop.fi/1' }]
        },
        tori: { query: 'Crucial 32GB', items: [], stats: null }
    };
    const verdict = HT.evaluatePriceVerdict(99, 99, 'fi', false, null, null, null, prodInfo, null);
    sidebar.renderResult(prodInfo, compFuzzy, verdict);
    assert.ok(sidebar.wrapperEl.innerHTML.includes('ufhpc-match-badge is-fuzzy'), 'Fuzzy match must render amber ~Haku confidence pill');
    assert.ok(sidebar.wrapperEl.innerHTML.includes('id="ufhpc-wrong-match-btn"'), '1-click Wrong? reject button must render');

    const compEcho = { ...compFuzzy, matchConfidence: 'echo' };
    sidebar.renderResult(prodInfo, compEcho, verdict);
    assert.ok(sidebar.wrapperEl.innerHTML.includes('ufhpc-match-badge is-verified'), 'Echo-confirmed match must render green verified confidence pill');
    assert.ok(sidebar.wrapperEl.innerHTML.includes('>Echo<'), 'Echo confidence pill label missing');
});

test('v10.7 Bulletproof 9: Cross-Variant Cache Poisoning Guard isolates & re-validates cached hits', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.jimms.fi', pathname: '/fi/Product/Show/123456' });

    const sodimmSuffix = HT.getSpecCacheKeySuffix('Kingston FURY 32GB DDR5 5600MHz ; SO-DIMM');
    const udimmSuffix = HT.getSpecCacheKeySuffix('Kingston FURY 32GB DDR5 5600MHz ; UDIMM');
    assert.notStrictEqual(sodimmSuffix, udimmSuffix, 'SO-DIMM and UDIMM must never share the same spec cache suffix');

    const s128 = HT.getSpecCacheKeySuffix('Apple iPhone 16 Pro 128GB');
    const s256 = HT.getSpecCacheKeySuffix('Apple iPhone 16 Pro 256GB');
    assert.notStrictEqual(s128, s256, '128GB and 256GB variants must have distinct spec cache suffixes');

    const cachedSodimmHit = {
        product: {
            title: 'Kingston FURY Impact 32GB DDR5-5600 SO-DIMM',
            url: 'https://hinta.fi/5501/kingston-sodimm',
            lowestPrice: 109,
            offers: [{ store: "Jimm's", price: 109, productTitle: 'Kingston FURY Impact 32GB SO-DIMM' }]
        }
    };
    assert.strictEqual(
        HT.isCachedMarketHitCompatible(cachedSodimmHit, 'Kingston FURY Beast 32GB DDR5-5600 ; UDIMM', 119, "Jimm's", true, false),
        false,
        'Cached SO-DIMM hit MUST be rejected when viewing desktop UDIMM'
    );

    const cachedOutlierHit = {
        product: {
            title: 'Apple iPhone 16 Pro 256GB',
            url: 'https://hinta.fi/5502/iphone',
            lowestPrice: 49,
            offers: []
        }
    };
    assert.strictEqual(
        HT.isCachedMarketHitCompatible(cachedOutlierHit, 'Apple iPhone 16 Pro 256GB', 1199, 'Gigantti', true, false),
        false,
        'Cached severe price outlier hit must be rejected on read'
    );

    const cachedValidHit = {
        product: {
            title: 'Kingston FURY Beast 32GB DDR5-5600 UDIMM',
            url: 'https://hinta.fi/5503/kingston-udimm',
            lowestPrice: 115,
            offers: [{ store: "Jimm's", price: 119, productTitle: 'Kingston FURY Beast 32GB DDR5 UDIMM' }]
        }
    };
    assert.strictEqual(
        HT.isCachedMarketHitCompatible(cachedValidHit, 'Kingston FURY Beast 32GB DDR5-5600 ; UDIMM', 119, "Jimm's", true, false),
        true,
        'Valid matching cached hit with matching store echo must be accepted'
    );
});

test('v10.7 Bulletproof 10: Used Market (Tori/Vinted/Huuto) enforces Hard-Conflict Matrix & multilingual broken/wanted guards', async () => {
    const mockVintedHtml = `
        <a href="/items/101" title="Kingston Fury 32GB DDR5 SO-DIMM, Tuotemerkki: Kingston, Kunto: Hyvä, 75,00 €"></a>
        <a href="/items/102" title="Kingston Fury 32GB DDR5 uszkodzony na części, Tuotemerkki: Kingston, Kunto: Tyydyttävä, 60,00 €"></a>
        <a href="/items/103" title="Kingston Fury 32GB DDR5 pelikone, Tuotemerkki: Kingston, Kunto: Hyvä, 85,00 €"></a>
        <a href="/items/104" title="Kingston Fury 32GB DDR5 UDIMM, Tuotemerkki: Kingston, Kunto: Hyvä, 80,00 €"></a>
    `;
    const mockHuutoJson = JSON.stringify({
        items: [
            { id: 201, title: 'Kingston Fury 32GB DDR5 rikki varaosiksi', buyNowPrice: 55 },
            { id: 202, title: 'Ostetaan Kingston Fury 32GB DDR5', buyNowPrice: 80 },
            { id: 203, title: 'Kingston Fury 32GB DDR5 SO-DIMM', buyNowPrice: 78 },
            { id: 204, title: 'Kingston Fury 32GB DDR5 desktop UDIMM', buyNowPrice: 82 }
        ]
    });

    const { exports: HT } = loadHintaTutka({
        host: 'www.jimms.fi',
        pathname: '/fi/Product/Show/999',
        gmFetchHandler: (req) => {
            setTimeout(() => {
                if (req.url.includes('vinted.fi')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: mockVintedHtml });
                } else if (req.url.includes('api.huuto.net')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: mockHuutoJson });
                } else {
                    req.onload({ status: 200, finalUrl: req.url, responseText: '{"docs":[]}' });
                }
            }, 1);
            return { abort() {} };
        }
    });

    // Direct Hard-Conflict Matrix assertions in doesToriHeadingMatchQuery
    assert.strictEqual(
        HT.doesToriHeadingMatchQuery('Kingston Fury 32GB DDR5 SO-DIMM', 'Kingston Fury 32GB DDR5', 'Kingston Fury 32GB DDR5 ; UDIMM'),
        false,
        'Used market must reject SO-DIMM laptop RAM when target is desktop UDIMM'
    );
    assert.strictEqual(
        HT.doesToriHeadingMatchQuery('Apple iPhone 16 Pro 128GB', 'iPhone 16 Pro', 'Apple iPhone 16 Pro 256GB'),
        false,
        'Used market must reject 128GB phone when target is 256GB'
    );
    assert.strictEqual(
        HT.doesToriHeadingMatchQuery('Apple iPad Air M2 11 Wi-Fi', 'iPad Air M2', 'Apple iPad Air M2 11 Cellular 5G'),
        false,
        'Used market must reject Wi-Fi iPad when target is Cellular 5G'
    );
    assert.strictEqual(
        HT.doesToriHeadingMatchQuery('Makita DDF484 runko', 'Makita DDF484', 'Makita DDF484 2x5.0Ah akkupaketti laturi'),
        false,
        'Used market must reject bare tool when target is battery kit'
    );
    assert.strictEqual(
        HT.doesToriHeadingMatchQuery('Kunnostettu Apple iPhone 16 Pro 256GB', 'iPhone 16 Pro 256GB', 'Apple iPhone 16 Pro 256GB'),
        true,
        'Used market must still allow refurbished/used condition wording on matching variant'
    );

    const prodInfo = {
        name: 'Kingston Fury 32GB DDR5',
        pageSpecHints: 'UDIMM',
        currentPrice: 115,
        isUsedSite: false,
        category: 'electronics'
    };
    const vintedRes = await HT.fetchVintedUsedListings(prodInfo, { title: 'Kingston Fury 32GB DDR5', lowestPrice: 115 });
    assert.strictEqual(vintedRes.items.length, 1, 'Vinted must filter out SO-DIMM, Polish broken listing, and pelikone');
    assert.strictEqual(vintedRes.items[0].id, 'vinted_104');

    const huutoRes = await HT.fetchHuutoUsedListings(prodInfo, { title: 'Kingston Fury 32GB DDR5', lowestPrice: 115 });
    assert.strictEqual(huutoRes.items.length, 1, 'Huuto must filter out broken/varaosiksi, ostetaan, and SO-DIMM');
    assert.strictEqual(huutoRes.items[0].id, 'huuto_204');
});

test('v10.7 Bulletproof 11: JSON-LD related-carousel overwrite shield, ProductGroup hasVariant & anchored hydration EAN', () => {
    // 1. Multiple Product JSON-LD blocks (main product + related product carousel after it) must NOT let related item overwrite main EAN/price
    const ldScripts = [
        {
            textContent: JSON.stringify([
                {
                    '@type': 'Product',
                    name: 'Sony WH-1000XM5 Vastamelukuulokkeet',
                    gtin13: '4548736132580',
                    mpn: 'WH1000XM5B',
                    brand: { name: 'Sony' },
                    url: 'https://www.verkkokauppa.com/fi/product/777111/sony-wh-1000xm5',
                    offers: { price: 329, priceCurrency: 'EUR' }
                },
                {
                    '@type': 'Product',
                    name: 'Bose QuietComfort Ultra Headphones',
                    gtin13: '0017817846172',
                    mpn: 'QCULTRA-BLK',
                    brand: { name: 'Bose' },
                    url: 'https://www.verkkokauppa.com/fi/product/888222/bose-qc-ultra',
                    offers: { price: 449, priceCurrency: 'EUR' }
                }
            ])
        }
    ];
    const { exports: HT1 } = loadHintaTutka({
        host: 'www.verkkokauppa.com',
        pathname: '/fi/product/777111/sony-wh-1000xm5',
        document: {
            querySelector: (sel) => {
                if (sel.includes('h1')) return { innerText: 'Sony WH-1000XM5 Vastamelukuulokkeet', textContent: 'Sony WH-1000XM5 Vastamelukuulokkeet' };
                return null;
            },
            querySelectorAll: (sel) => (sel.includes('application/ld+json') ? ldScripts : [])
        }
    });
    const info1 = HT1.extractProductInfo();
    assert.strictEqual(info1.ean, '4548736132580', 'Related Bose JSON-LD product must NOT overwrite main Sony EAN');
    assert.strictEqual(info1.brand, 'Sony', 'Related Bose JSON-LD product must NOT overwrite main Sony brand');
    assert.strictEqual(info1.schemaPrice, 329, 'Related Bose JSON-LD product must NOT overwrite main Sony price');

    // 2. ProductGroup hasVariant selects the variant matching the current URL path
    const pgScripts = [
        {
            textContent: JSON.stringify({
                '@type': 'ProductGroup',
                name: 'Apple iPhone 16 Pro',
                brand: { name: 'Apple' },
                hasVariant: [
                    {
                        '@type': 'Product',
                        name: 'Apple iPhone 16 Pro 128GB',
                        url: 'https://www.store.fi/product/iphone-16-pro-128gb',
                        gtin13: '0195949722165',
                        offers: { price: 1199, priceCurrency: 'EUR' }
                    },
                    {
                        '@type': 'Product',
                        name: 'Apple iPhone 16 Pro 256GB',
                        url: 'https://www.store.fi/product/iphone-16-pro-256gb',
                        gtin13: '0195949722295',
                        offers: { price: 1329, priceCurrency: 'EUR' }
                    }
                ]
            })
        }
    ];
    const { exports: HT2 } = loadHintaTutka({
        host: 'www.store.fi',
        pathname: '/product/iphone-16-pro-256gb',
        document: {
            querySelector: (sel) => (sel.includes('h1') ? { innerText: 'Apple iPhone 16 Pro 256GB', textContent: 'Apple iPhone 16 Pro 256GB' } : null),
            querySelectorAll: (sel) => (sel.includes('application/ld+json') ? pgScripts : [])
        }
    });
    const info2 = HT2.extractProductInfo();
    assert.strictEqual(info2.name, 'Apple iPhone 16 Pro 256GB', 'ProductGroup must select active 256GB variant');
    assert.strictEqual(info2.schemaPrice, 1329, 'ProductGroup must select active 256GB price');

    // 3. Multi-EAN __NEXT_DATA__ hydration script selects the EAN anchored near the active SKU/URL, NOT a carousel item's EAN
    const hydrationPayload = JSON.stringify({
        promoCarousel: [{ sku: '999000', title: 'Random Kettle', ean: '5703887118190' }],
        padding: 'x'.repeat(1200),
        activeProduct: { sku: '4307466', title: 'Tefal Pure Force DT8765E0', ean: '3121040092613' }
    });
    const { exports: HT3 } = loadHintaTutka({
        host: 'www.power.fi',
        pathname: '/tefal-pure-force/p-4307466/',
        document: {
            querySelector: (sel) => (sel.includes('h1') ? { innerText: 'Tefal Pure Force DT8765E0', textContent: 'Tefal Pure Force DT8765E0' } : null),
            querySelectorAll: (sel) => (sel === 'script:not([src])' ? [{ textContent: hydrationPayload }] : [])
        }
    });
    const info3 = HT3.extractProductInfo();
    assert.strictEqual(info3.ean, '3121040092613', 'Hydration script scanner must pick the EAN anchored to active SKU/URL, not the first promo carousel EAN');
});

test('v10.7 Bulletproof 12: Same-URL variant signature detects capacity/EAN/spec changes cleanly', () => {
    const { exports: HT } = loadHintaTutka();
    const sig128 = HT.buildVariantSignature({ name: 'Apple iPhone 16 Pro 128GB', ean: '111', mpn: 'A1', pageSpecHints: '128GB' });
    const sig256 = HT.buildVariantSignature({ name: 'Apple iPhone 16 Pro 256GB', ean: '222', mpn: 'A2', pageSpecHints: '256GB' });
    const sig128Same = HT.buildVariantSignature({ name: 'Apple iPhone 16 Pro   128GB', ean: '111', mpn: 'A1', pageSpecHints: '128GB' });
    assert.notStrictEqual(sig128, sig256, 'Variant switch must produce a different signature');
    assert.strictEqual(sig128, sig128Same, 'Whitespace normalization must keep identical variant signature stable');
});

test('v10.7 Bulletproof 13: Amazon.de rejects loose unrelated EAN recommendations & Warehouse/Resale/Used cards', () => {
    const { exports: HT } = loadHintaTutka();
    const pad = ' '.repeat(2600);

    // 1. Loose unrelated recommendation returned on an EAN search without "No results" banner must be rejected!
    const looseEanHtml = `${pad}
        <div data-component-type="s-search-result" data-asin="B0WRONG001">
            <h2><span>Philips</span></h2>
            <h2><a href="/dp/B0WRONG001"><span>Philips Series 3000 Handheld Steamer</span></a></h2>
            <span class="a-price"><span class="a-offscreen">69,99 €</span></span>
        </div>
    `;
    assert.strictEqual(
        HT.parseAmazonDeSearchHtml(looseEanHtml, 'Tefal Pure Force DT8765E0 Vaatehöyrystin', true, 79, 'general'),
        null,
        'Amazon.de EAN search must reject unrelated brand/product card when Amazon silently serves loose recommendations'
    );

    // 2. German-localized matching brand + MPN EAN card MUST still be accepted!
    const validDeEanHtml = `${pad}
        <div data-component-type="s-search-result" data-asin="B0TEFAL001">
            <h2><span>Tefal</span></h2>
            <h2><a href="/dp/B0TEFAL001"><span>Tefal DT8765E0 Dampfbürste 1800W</span></a></h2>
            <span class="a-price"><span class="a-offscreen">64,90 €</span></span>
        </div>
    `;
    const validRes = HT.parseAmazonDeSearchHtml(validDeEanHtml, 'Tefal Pure Force DT8765E0 Vaatehöyrystin', true, 79, 'general');
    assert.ok(validRes && validRes.asin === 'B0TEFAL001', 'Valid cross-language German EAN card with brand/MPN corroboration must pass');

    // 3. Amazon Resale / Warehouse / Gebraucht card must be rejected for brand-new target!
    const warehouseHtml = `${pad}
        <div data-component-type="s-search-result" data-asin="B0RESALE01">
            <h2><span>Sony</span></h2>
            <h2><a href="/dp/B0RESALE01"><span>Sony WH-1000XM5 Wireless Headphones</span></a></h2>
            <span class="a-badge-text">Amazon Resale · Gebraucht - Wie neu</span>
            <span class="a-price"><span class="a-offscreen">229,00 €</span></span>
        </div>
    `;
    assert.strictEqual(
        HT.parseAmazonDeSearchHtml(warehouseHtml, 'Sony WH-1000XM5', false, 329, 'general'),
        null,
        'Amazon.de Resale / Gebraucht card must be rejected for brand-new product comparison'
    );
});

test('v10.7 Bulletproof 14: Hinta.fi offer table strips B-stock/demo rows, enriched-spec conflicts & single-store feed glitches', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.proshop.fi', pathname: '/RAM/32GB/12345' });
    const prodInfo = {
        name: 'Kingston FURY 32GB DDR5',
        enrichedTargetName: 'Kingston FURY 32GB DDR5 ; UDIMM',
        currentPrice: 129,
        isUsedSite: false
    };
    const marketProd = {
        title: 'Kingston FURY 32GB DDR5',
        lowestPrice: 15,
        lowestDelivered: 15,
        offers: [
            { store: 'GlitchShop', price: 15, totalPrice: 15, deliveryFee: 0, stockStatus: 'instock', productTitle: 'Kingston FURY 32GB DDR5' },
            { store: 'OutletStore', price: 79, totalPrice: 79, deliveryFee: 0, stockStatus: 'instock', productTitle: 'Kingston FURY 32GB DDR5 - Asiakaspalautus / Esittelylaite' },
            { store: 'WrongRamShop', price: 95, totalPrice: 95, deliveryFee: 0, stockStatus: 'instock', productTitle: 'Kingston FURY 32GB DDR5 SO-DIMM Kannettavan muisti' },
            { store: 'Datatronic', price: 119, totalPrice: 124, deliveryFee: 5, stockStatus: 'instock', productTitle: 'Kingston FURY 32GB DDR5 UDIMM' },
            { store: 'Proshop', price: 129, totalPrice: 129, deliveryFee: 0, stockStatus: 'instock', productTitle: 'Kingston FURY 32GB DDR5 UDIMM' },
            { store: "Jimm's", price: 134, totalPrice: 134, deliveryFee: 0, stockStatus: 'instock', productTitle: 'Kingston FURY 32GB DDR5 UDIMM' }
        ]
    };

    const res = HT.getFilteredOffersAndLowest(marketProd, false, false, prodInfo);
    assert.strictEqual(res.lowestPrice, 119, 'B-stock (79€), SO-DIMM mis-map (95€), and €15 feed glitch must all be stripped so Datatronic 119€ is lowest');
    assert.strictEqual(res.cheapestOffer.store, 'Datatronic');
    assert.strictEqual(res.offers.some(o => o.store === 'GlitchShop' || o.store === 'OutletStore' || o.store === 'WrongRamShop'), false);
});

test('v10.7 Bulletproof 15: Direct retailers extract Prisma EAN, ignore unit/old prices, flag OOS & respect rejected URLs', async () => {
    const mockPrismaHtml = `
        <ul>
            <li data-cnstrc-item-id="3121040092613" data-cnstrc-item-name="Tefal Pure Force DT8765E0 vaatehöyrystin">
                <a data-test-id="product-card-link" href="/tuotteet/111222/tefal-pure-force-dt8765e0"></a>
                <span>Normaalihinta</span><del>99,90 €</del>
                <span>19,98 €/kg</span>
                <span class="active-price">74,90 €</span>
                <span class="stock">Loppuunmyyty verkossa</span>
            </li>
        </ul>
    `;
    const { exports: HT } = loadHintaTutka({
        host: 'www.power.fi',
        pathname: '/tefal-pure-force/p-4307466/',
        gmFetchHandler: (req) => {
            setTimeout(() => {
                if (req.url.includes('prisma.fi')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: mockPrismaHtml });
                } else {
                    req.onload({ status: 200, finalUrl: req.url, responseText: '' });
                }
            }, 1);
            return { abort() {} };
        }
    });

    const prismaOffers = await HT.fetchPrismaDirectOffers('3121040092613', 'Tefal Pure Force DT8765E0', '3121040092613', 79);
    assert.strictEqual(prismaOffers.length, 1, 'Prisma direct offer should match cleanly via extracted EAN');
    assert.strictEqual(prismaOffers[0].price, 74.9, 'Prisma must skip <del> Normaalihinta (99.90) & €/kg unit price (19.98) and pick active 74.90 €');
    assert.strictEqual(prismaOffers[0].stockStatus, 'outofstock', 'Prisma Loppuunmyyty card must be marked outofstock');

    // Verify fetchDirectFinnishRetailers respects user-rejected URLs
    const prodInfo = { name: 'Tefal Pure Force DT8765E0', ean: '3121040092613', currentPrice: 79, isUsedSite: false };
    HT.rejectMatchedUrlForProduct(prodInfo, 'https://www.prisma.fi/tuotteet/111222/tefal-pure-force-dt8765e0');
    const directRes = await HT.fetchDirectFinnishRetailers(prodInfo, null);
    assert.strictEqual(
        directRes.some(o => o.url === 'https://www.prisma.fi/tuotteet/111222/tefal-pure-force-dt8765e0'),
        false,
        'Rejected direct retailer URL must be excluded by fetchDirectFinnishRetailers'
    );
});

test('v10.8 Power.fi Banner Escape & Chromatic Contrast Guard: escapes red promo box and preserves white text', () => {
    const { exports: HT, sandbox } = loadHintaTutka({ host: 'www.power.fi', pathname: '/some-product/p-123456/' });

    const pageSection = { tagName: 'SECTION', className: 'pdp-main', parentElement: sandbox.document.body };
    const redCampaignBanner = {
        tagName: 'DIV',
        className: 'campaign-price-banner',
        parentElement: pageSection,
        getBoundingClientRect: () => ({ width: 280, height: 86, top: 200, bottom: 286 })
    };
    const pwrPriceEl = {
        tagName: 'PWR-PRICE',
        className: 'price-val',
        parentElement: redCampaignBanner,
        closest: (sel) => (sel.includes('pwr-price') ? pwrPriceEl : null),
        getBoundingClientRect: () => ({ width: 120, height: 48, top: 220, bottom: 268 })
    };
    redCampaignBanner.closest = () => null;

    sandbox.window.getComputedStyle = (el) => {
        if (el === redCampaignBanner) {
            return {
                display: 'flex',
                flexDirection: 'column',
                flexWrap: 'nowrap',
                overflow: 'visible',
                overflowY: 'visible',
                position: 'relative',
                backgroundColor: 'rgb(255, 60, 20)',
                backgroundImage: 'none',
                clipPath: 'none',
                transform: 'skewX(-8deg)'
            };
        }
        return {
            display: 'block',
            flexDirection: 'row',
            flexWrap: 'wrap',
            overflow: 'visible',
            overflowY: 'visible',
            position: 'static',
            backgroundColor: 'rgba(0, 0, 0, 0)',
            backgroundImage: 'none',
            clipPath: 'none',
            transform: 'none'
        };
    };

    // Even if remote selectors.json returns inner pwr-price, findBestPriceAnchor must still step outside the painted red campaign banner!
    HT.applyRemoteSelectorConfig({ storeOverrides: { 'power.fi': { anchorSelectors: ['pwr-price'] } } });
    const anchor = HT.findBestPriceAnchor(pwrPriceEl);
    assert.strictEqual(anchor, redCampaignBanner, 'Anchor on Power.fi must escape OUTSIDE the red skewed campaign banner');
    assert.strictEqual(HT.hasChromaticOrPaintedBannerBg(pwrPriceEl), true, 'Chromatic red promo background must be detected so native white price text is NOT overwritten');
});

test('v10.8 Camera & Lens Precision Matrix: Mount, Focal Length, Aperture, Body vs Kit, Mark Gen & Third-Party Brand Isolation', () => {
    const { exports: HT } = loadHintaTutka();

    // 1. Lens Mount Parity (Sony E vs Nikon Z vs Canon RF vs L-Mount vs Canon EF vs Nikon F)
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sigma 24-70mm f/2.8 DG DN II Sony E', 'Sigma 24-70mm f/2.8 DG DN II L-Mount').hasHardConflict,
        true,
        'Sony E lens MUST conflict with L-Mount lens'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Tokina opera 50mm F1.4 FF, Canon EF', 'Tokina opera 50mm F1.4 FF, Nikon FX').hasHardConflict,
        true,
        'Canon EF mount lens MUST conflict with Nikon FX mount lens'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Tamron 28-75mm f/2.8 Di III VXD G2 Sony E', 'Tamron 28-75mm f/2.8 Di III VXD G2 Nikon Z').hasHardConflict,
        true,
        'Sony E Tamron MUST conflict with Nikon Z Tamron'
    );

    // 2. Third-party lens brand isolation: Sigma lens for Sony E MUST NEVER match native Sony FE lens!
    const sigmaVsSony = HT.evaluateSpecCompatibility('Sigma 50mm f/1.4 DG DN Art Sony E', 'Sony FE 50mm f/1.4 GM');
    assert.strictEqual(sigmaVsSony.hasHardConflict, true, 'Sigma 50mm Sony E must NOT match Sony FE 50mm GM');
    assert.ok(sigmaVsSony.conflictReasons.includes('brand_mismatch'), 'Sigma vs Sony 50mm must trigger brand_mismatch');

    // 3. Focal length & Maximum Aperture parity
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony FE 50mm f/1.4 GM', 'Sony FE 35mm f/1.4 GM').hasHardConflict,
        true,
        '50mm lens must conflict with 35mm lens'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony FE 50mm f/1.2 GM', 'Sony FE 50mm f/1.4 GM').hasHardConflict,
        true,
        'f/1.2 lens must conflict with f/1.4 lens'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony FE 50mm f/1.4 GM', 'Sony FE 50mm f/1.8').hasHardConflict,
        true,
        'f/1.4 lens must conflict with f/1.8 lens'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony FE 70-200mm f/2.8 GM OSS II', 'Sony FE 70-200mm f/4 Macro G OSS II').hasHardConflict,
        true,
        'f/2.8 telephoto must conflict with f/4 telephoto'
    );

    // 4. Camera Body Only vs Camera+Lens Kit & Mark Generation parity
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony Alpha 7 IV runko', 'Sony Alpha 7 IV + FE 28-70mm kit').hasHardConflict,
        true,
        'Camera body only (runko) MUST conflict with camera+lens kit'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony Alpha 7 IV + FE 28-70mm', 'Sony Alpha 7 IV 28-70mm kit').hasHardConflict,
        false,
        'Same camera+lens kit formatted with + vs "kit" must remain compatible'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Canon EOS R6 Mark II runko', 'Canon EOS R6 runko').hasHardConflict,
        true,
        'Canon R6 Mark II MUST conflict with Canon R6 Mark I'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony FE 24-70mm f/2.8 GM II', 'Sony FE 24-70mm f/2.8 GM').hasHardConflict,
        true,
        'GM II MUST conflict with GM I'
    );
    assert.strictEqual(
        HT.evaluateSpecCompatibility('Sony FE 50mm f/1.4 GM -objektiivi', 'Sony FE 50mm f/1.4 GM -objektiivi - 200 € cashback').hasHardConflict,
        false,
        'Identical Sony FE 50mm f/1.4 GM with promotional cashback suffix must match cleanly'
    );

    // 5. Spec-table mount harvesting & Non-Desktop PC Parts shield for cameras/lenses
    const mockLensDoc = {
        querySelectorAll: (sel) => {
            if (sel.includes('breadcrumb')) return [{ textContent: 'Etusivu / Objektiivit / Sony E -objektiivit' }];
            if (sel.includes('table tr')) return [{ textContent: 'Objektiivikiinnitys: Sony E-mount' }];
            return [];
        }
    };
    const mountHint = HT.extractPageSpecHints(mockLensDoc, 'Sigma 24-70mm f/2.8 DG DN II');
    assert.ok(mountHint.includes('Sony E'), `Expected Sony E mount hint harvested from spec table, got "${mountHint}"`);

    const camBundle = HT.detectAndExtractBundleData(
        { name: 'Sony Alpha 7 IV + FE 28-70mm järjestelmäkamera kit' },
        { body: { innerText: 'Paketti sisältää: runko, objektiivi, akku, laturi', innerHTML: '<h3>Paketti sisältää</h3><ul><li>Runko</li><li>Objektiivi</li></ul>' } },
        2499
    );
    assert.strictEqual(camBundle, null, 'Camera kits must NEVER trigger desktop PC Parts ("Osat") bundle tab');
});

test('v10.8 Camera Shops Registry, Route Gates, Store Logos & Used Trade-In Detection', () => {
    const cameraShops = [
        ['www.rajalacamera.fi', 'Rajala Pro Shop', '/tuotteet/kamerat', '/sony-fe-50mm-f-1-4-gm'],
        ['www.fotonordic.fi', 'Foto Nordic', '/category/kamerat', '/product/sony-a7-iv'],
        ['www.kameraliike.fi', 'Kameraliike', '/fi/category/jarjestelmakamerat/100', '/fi/product/sony-a7-iv/12345'],
        ['www.fotomonza.com', 'Foto Monza', '/tuote-osasto/kamerat/', '/kauppa/sony-fe-50mm-f-1-4-gm/'],
        ['www.scandinavianphoto.fi', 'Scandinavian Photo', '/kamerat/jarjestelmakamerat', '/kamerat/sony/a7-iv-1054284'],
        ['jaskamerakauppa.fi', 'JAS Kamerakauppa', '/tuote-osasto/kamerat/', '/9313-sony-a7-iv.html'],
        ['telefoto.fi', 'Telefoto', '/tuote-osasto/kamerat/', '/tuote/sony-fe-50mm-f-1-4-gm/'],
        ['kamerastore.com', 'Kamerastore (Kunnostettu)', '/en-fi/collections/digital-cameras', '/en-fi/products/sony-a7-iv-t1234']
    ];

    for (const [host, expectedName, catPath, prodPath] of cameraShops) {
        const { exports: HTcat } = loadHintaTutka({ host, pathname: catPath });
        assert.strictEqual(HTcat.detectCurrentStore().name, expectedName, `${host} must resolve to ${expectedName}`);
        assert.strictEqual(HTcat.isNonProductPath(), true, `${host}${catPath} must be gated as non-product category page`);

        const { exports: HTprod } = loadHintaTutka({ host, pathname: prodPath });
        assert.strictEqual(HTprod.isNonProductPath(), false, `${host}${prodPath} must be allowed as product page`);
    }

    // Verify Rajala Pro Shop & Foto Monza used/trade-in item automatically sets isUsedSite = true
    const { exports: HTused } = loadHintaTutka({
        host: 'www.fotomonza.com',
        pathname: '/kauppa/sony-fe-50mm-f-1-8-kaytetty-22/',
        document: {
            querySelector: (sel) => (sel.includes('h1') ? { innerText: 'Sony FE 50mm f/1.8 - Käytetty', textContent: 'Sony FE 50mm f/1.8 - Käytetty' } : null),
            querySelectorAll: () => []
        }
    });
    const usedInfo = HTused.extractProductInfo();
    assert.ok(usedInfo && usedInfo.isUsedSite === true, 'Used camera gear on Foto Monza must automatically activate used-deal mode');
});

test('v10.8 Direct Camera Store Scrapers: Rajala GraphQL, Foto Monza & Telefoto live-schema verification', async () => {
    const rajalaGqlResp = JSON.stringify({
        data: {
            products: {
                items: [
                    {
                        name: 'Sony FE 50mm f/1.4 GM -objektiivi - Käytetty',
                        sku: '44USED50',
                        url_key: 'sony-fe-50mm-kaytetty',
                        stock_status: 'IN_STOCK',
                        price_range: { minimum_price: { final_price: { value: 1190 }, regular_price: { value: 1190 } } }
                    },
                    {
                        name: 'Sony FE 50mm f/1.4 GM -objektiivi',
                        sku: '44SEL50F14GMSYX',
                        url_key: 'sony-fe-50mm-f-1-4-gm',
                        stock_status: 'IN_STOCK',
                        price_range: { minimum_price: { final_price: { value: 1599 }, regular_price: { value: 1799 } } }
                    }
                ]
            }
        }
    });
    const fotoMonzaResp = JSON.stringify([
        {
            name: 'Sony FE 50mm f/1.4 GM - Käytetty',
            slug: 'sony-fe-50mm-f-1-4-gm-kaytetty',
            permalink: 'https://www.fotomonza.com/kauppa/sony-fe-50mm-kaytetty/',
            sku: 'USED-1',
            prices: { price: '115000', regular_price: '115000', currency_minor_unit: 2 },
            is_in_stock: true
        },
        {
            name: 'Sony FE 50mm f/1.4 GM -objektiivi - 200 € cashback',
            slug: 'sony-fe-50mm-f-1-4-gm',
            permalink: 'https://www.fotomonza.com/kauppa/sony-fe-50mm-f-1-4-gm/',
            sku: 'SEL50F14GM.SYX',
            prices: { price: '159890', regular_price: '179900', currency_minor_unit: 2 },
            is_in_stock: true
        }
    ]);
    const telefotoResp = JSON.stringify([
        {
            name: 'Tokina opera 50mm F1.4 FF, Nikon FX',
            slug: 'tokina-opera-50mm-f1-4-ff-nikon-fx',
            permalink: 'https://telefoto.fi/tuote/tokina-opera-50mm-f1-4-ff-nikon-fx/',
            sku: 'T4150110',
            prices: { price: '105900', regular_price: '105900', currency_minor_unit: 2 },
            is_in_stock: true
        },
        {
            name: 'Tokina opera 50mm F1.4 FF, Canon EF',
            slug: 'tokina-opera-50mm-f1-4-ff-canon-ef',
            permalink: 'https://telefoto.fi/tuote/tokina-opera-50mm-f1-4-ff-canon-ef/',
            sku: 'T4150100',
            prices: { price: '105900', regular_price: '105900', currency_minor_unit: 2 },
            is_in_stock: true
        }
    ]);

    const { exports: HT } = loadHintaTutka({
        host: 'www.verkkokauppa.com',
        pathname: '/fi/product/999000/sony-fe-50mm',
        gmFetchHandler: (req) => {
            setTimeout(() => {
                if (req.url.includes('rajalacamera.fi/graphql')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: rajalaGqlResp });
                } else if (req.url.includes('fotomonza.com/wp-json')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: fotoMonzaResp });
                } else if (req.url.includes('telefoto.fi/wp-json')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: telefotoResp });
                } else {
                    req.onload({ status: 200, finalUrl: req.url, responseText: '' });
                }
            }, 1);
            return { abort() {} };
        }
    });

    const rajOffers = await HT.fetchRajalaDirectOffers('Sony FE 50mm f/1.4 GM', 'Sony FE 50mm f/1.4 GM', null, 1699);
    assert.strictEqual(rajOffers.length, 1, 'Rajala GraphQL must skip Käytetty and return brand-new 1599 € offer');
    assert.strictEqual(rajOffers[0].store, 'Rajala Pro Shop');
    assert.strictEqual(rajOffers[0].price, 1599);

    const fmOffers = await HT.fetchFotoMonzaDirectOffers('Sony FE 50mm f/1.4 GM', 'Sony FE 50mm f/1.4 GM', null, 1699);
    assert.strictEqual(fmOffers.length, 1, 'Foto Monza WC Store API must skip Käytetty and parse 1598.90 € minor units cleanly');
    assert.strictEqual(fmOffers[0].store, 'Foto Monza');
    assert.strictEqual(fmOffers[0].price, 1598.9);

    const tfOffers = await HT.fetchTelefotoDirectOffers('Tokina opera 50mm F1.4 Canon EF', 'Tokina opera 50mm F1.4 FF, Canon EF', null, 1059);
    assert.strictEqual(tfOffers.length, 1, 'Telefoto WC Store API must skip Nikon FX and return exact Canon EF mount');
    assert.ok(tfOffers[0].url.includes('canon-ef'));

    // End-to-end check inside fetchDirectFinnishRetailers
    const allDirect = await HT.fetchDirectFinnishRetailers(
        { name: 'Sony FE 50mm f/1.4 GM -objektiivi', currentPrice: 1699, isUsedSite: false },
        null
    );
    assert.ok(allDirect.some(o => o.store === 'Rajala Pro Shop' && o.price === 1599), 'fetchDirectFinnishRetailers must include Rajala Pro Shop for cameras/lenses');
    assert.ok(allDirect.some(o => o.store === 'Foto Monza' && o.price === 1598.9), 'fetchDirectFinnishRetailers must include Foto Monza for cameras/lenses');
});

test('v10.9 Vehicle Comparable Parsers (Autotie.fi + Autotalli.com) & Strict Same-Rekkari / Cross-Portal Dedup', async () => {
    const mockAutotieHtml = `
        <html><body>
        <a data-robot="vaihtoautoLinkki" href="/vaihtoautot/hyundai/i40/self123%3d?leasing=0"><img data-src="https://img/ILX895_1.jpg"></a>
        <a data-robot="vaihtoautoLinkki" href="/vaihtoautot/hyundai/i40/auct456%3d?leasing=0"><img data-src="https://img/TZG168_1.jpg"></a>
        <a data-robot="vaihtoautoLinkki" href="/vaihtoautot/hyundai/i40/comp789%3d?leasing=0"><img data-src="https://img/NJI817_1.jpg"></a>
        <a data-robot="vaihtoautoLinkki" href="/vaihtoautot/hyundai/i40/dup000%3d?leasing=0"><img data-src="https://img/ZKX857_1.jpg"></a>
        <script>
        window.autot = ${JSON.stringify([
            { Hinta: 4900, Vuosimalli: 2015, Mittarilukema: 276000, Tunniste: 'ILX895', TunnisteValiviivalla: 'ILX-895', Valmistenumero: 'KMHLC81UAFU000001', YritysNimi: 'Kamux Pori', Sijainti: 'Pori', KayttovoimaSelite: 'Diesel', VaihteistoSelite: 'Manuaali', MerkkiMalliTyyppi: 'HYUNDAI I40 1,7 CRDi Classic' },
            { Hinta: 8900, Vuosimalli: 2014, Mittarilukema: 263000, Tunniste: 'TZG168', TunnisteValiviivalla: 'TZG-168', Valmistenumero: 'KMHLC81UADU075612', YritysNimi: 'SAKA Tuusula', Sijainti: 'Tuusula', KayttovoimaSelite: 'Diesel', VaihteistoSelite: 'Manuaali', MerkkiMalliTyyppi: 'HYUNDAI I40 Wagon 1,7 CRDi ** MYYDÄÄN HUUTOKAUPAT.COM **' },
            { Hinta: 6800, Vuosimalli: 2015, Mittarilukema: 215000, Tunniste: 'NJI817', TunnisteValiviivalla: 'NJI-817', Valmistenumero: 'KMHLC81UAFU000002', YritysNimi: 'Kamux Espoo', Sijainti: 'Espoo', KayttovoimaSelite: 'Diesel', VaihteistoSelite: 'Manuaali', MerkkiMalliTyyppi: 'HYUNDAI I40 1,7 CRDi Comfort' },
            { Hinta: 7900, Vuosimalli: 2016, Mittarilukema: 192000, Tunniste: 'ZKX857', TunnisteValiviivalla: 'ZKX-857', Valmistenumero: 'KMHLC81UAGU000003', YritysNimi: 'KIESI Espoo Koskelo', Sijainti: 'Espoo', KayttovoimaSelite: 'Diesel', VaihteistoSelite: 'Automaatti', MerkkiMalliTyyppi: 'HYUNDAI I40 1,7 CRDi Style' }
        ])};
        </script>
        </body></html>
    `;

    const mockAutotalliHtml = `
        <html><head><script type="application/ld+json">${JSON.stringify([
            { '@type': 'BreadcrumbList', itemListElement: [] },
            {
                '@type': 'CollectionPage',
                mainEntity: {
                    '@type': 'ItemList',
                    itemListElement: [
                        {
                            '@type': 'ListItem',
                            item: {
                                '@type': ['Product', 'Car'],
                                name: 'Hyundai i40 1,7 CRDi Classic (2015)',
                                url: 'https://www.autotalli.com/vaihtoauto/40500001/hyundai/i40/2015/pori',
                                image: 'https://cdn.example/used_cars2/kamux/ILX-895/00.jpg',
                                fuelType: 'Diesel',
                                vehicleTransmission: 'Manuaali',
                                mileageFromOdometer: { value: 276000 },
                                offers: { price: 4900, seller: { name: 'Kamux Pori' } }
                            }
                        },
                        {
                            '@type': 'ListItem',
                            item: {
                                '@type': ['Product', 'Car'],
                                name: 'Hyundai i40 1,7 CRDi Style (2016)',
                                url: 'https://www.autotalli.com/vaihtoauto/40556866/hyundai/i40/2016/espoo',
                                image: 'https://cdn.example/used_cars2/kiesi/ZKX-857/00.jpg',
                                fuelType: 'Diesel',
                                vehicleTransmission: 'Automaatti',
                                mileageFromOdometer: { value: 192000 },
                                offers: { price: 7850, seller: { name: 'KIESI Espoo Koskelo' } }
                            }
                        },
                        {
                            '@type': 'ListItem',
                            item: {
                                '@type': ['Product', 'Car'],
                                name: 'Hyundai i40 1,7 CRDi Wagon (2015)',
                                url: 'https://www.autotalli.com/vaihtoauto/40533309/hyundai/i40/2015/raisio',
                                image: 'https://cdn.example/used_cars2/alkali/OTK-379/00.jpg',
                                fuelType: 'Diesel',
                                vehicleTransmission: 'Manuaali',
                                mileageFromOdometer: { value: 198000 },
                                offers: { price: 6900, seller: { name: 'J. Rinta-Jouppi Raisio' } }
                            }
                        },
                        {
                            '@type': 'ListItem',
                            item: {
                                '@type': ['Product', 'Car'],
                                name: 'Hyundai i40 1,7 CRDi Wagon (2014)',
                                url: 'https://www.autotalli.com/vaihtoauto/40533310/hyundai/i40/2014/vantaa',
                                image: 'https://cdn.example/used_cars2/kamux/RRA-751/00.jpg',
                                fuelType: 'Diesel',
                                vehicleTransmission: 'Manuaali',
                                mileageFromOdometer: { value: 240000 },
                                offers: { price: 6400, seller: { name: 'Kamux Vantaa' } }
                            }
                        }
                    ]
                }
            }
        ])}</script></head><body></body></html>
    `;

    const { exports: HT } = loadHintaTutka({
        host: 'www.nettiauto.com',
        pathname: '/hyundai/i40/16011494',
        gmFetchHandler: (req) => {
            setTimeout(() => {
                if (req.url.includes('autotie.fi')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: mockAutotieHtml });
                } else if (req.url.includes('autotalli.com')) {
                    req.onload({ status: 200, finalUrl: req.url, responseText: mockAutotalliHtml });
                } else {
                    req.onload({ status: 200, finalUrl: req.url, responseText: '' });
                }
            }, 1);
            return { abort() {} };
        }
    });

    const autotieParsed = HT.parseAutotieListingsHtml(mockAutotieHtml);
    assert.strictEqual(autotieParsed.length, 4);
    assert.strictEqual(autotieParsed[0].url, 'https://www.autotie.fi/vaihtoautot/hyundai/i40/self123%3d?leasing=0');
    assert.strictEqual(autotieParsed[1].isAuction, true, 'Huutokaupat.com listing must be flagged as auction');

    const autotalliParsed = HT.parseAutotalliListingsHtml(mockAutotalliHtml);
    assert.strictEqual(autotalliParsed.length, 4);
    assert.strictEqual(autotalliParsed[2].regPlate, 'OTK-379');
    assert.strictEqual(autotalliParsed[2].dealer, 'J. Rinta-Jouppi Raisio');

    const currentCar = {
        brand: 'Hyundai',
        model: 'i40',
        makeModel: 'Hyundai i40',
        year: 2015,
        mileage: 276000,
        fuel: 'Diesel',
        regPlate: 'ILX-895',
        seller: 'Kamux Pori'
    };

    const cmp = await HT.fetchComparableVehicles(currentCar, 4900, true);
    assert.strictEqual(cmp.offers.length, 4, 'Must exclude ILX-895 (on both portals), exclude TZG-168 auction, and deduplicate ZKX-857 across Autotie+Autotalli');
    assert.ok(!cmp.offers.some(o => o.regPlate === 'ILX-895'), 'Same rekkari ILX-895 MUST NEVER appear in comparables');
    assert.ok(!cmp.offers.some(o => o.regPlate === 'TZG-168'), 'Huutokaupat.com auction dummy must be excluded');
    assert.strictEqual(cmp.offers.filter(o => o.regPlate === 'ZKX-857').length, 1, 'ZKX-857 cross-listed on Autotie & Autotalli must appear only once');
    assert.strictEqual(cmp.offers.find(o => o.regPlate === 'ZKX-857').price, 7850, 'Cross-portal dedup must keep the lower price (7850 €)');
    assert.strictEqual(cmp.stats.samePlateFilteredCount, 2, 'Must count both ILX-895 exclusions across Autotie & Autotalli');
    assert.strictEqual(cmp.stats.minPrice, 6400);
    assert.strictEqual(cmp.stats.medianPrice, 6850); // sorted [6400, 6800, 6900, 7850] -> avg(6800, 6900) = 6850

    // Verify getFilteredOffersAndLowest preserves BOTH Kamux Espoo & Kamux Vantaa (distinct cars!) and NEVER injects Nettiauto/4900
    const filtered = HT.getFilteredOffersAndLowest(
        { isVehicle: true, offers: cmp.offers, lowestPrice: cmp.stats.minPrice, vehicleMarketStats: cmp.stats },
        false,
        false,
        { category: 'vehicles', isVehicle: true, currentPrice: 4900, vehicleData: currentCar }
    );
    assert.strictEqual(filtered.offers.length, 4, 'Vehicle getFilteredOffersAndLowest must NOT collapse Kamux Espoo + Kamux Vantaa and must NOT inject self');
    assert.strictEqual(filtered.lowestPrice, 6400, 'Vehicle lowestPrice must be cheapest comparable (6400 €), NEVER current car (4900 €)');
});

test('v10.9 Nettiauto Fuel vs Polttoaineen kulutus Fix, Depreciation 0 km New Math & Non-Overlapping SVG Ticks', () => {
    const makeBox = (k, v) => ({
        querySelector: (sel) => {
            if (sel.includes('vehicle-info-box__vehicle-info')) return { textContent: k };
            if (sel.includes('vehicle-info-box__vehicle-det')) return { textContent: v };
            return null;
        }
    });
    const mockDoc = {
        title: 'Hyundai i40 1,7 CRDi 85kW 6MT ISG Classic Farmari 2015 - Nettiauto',
        body: { innerText: 'Myydään huutokaupalla kohdenumero:6737367 Rekisterinumero: ILX-895' },
        querySelector: () => null,
        querySelectorAll: (sel) => {
            if (sel.includes('.vehicle-info-box')) {
                return [
                    makeBox('Vuosimalli', '2015'),
                    makeBox('Mittarilukema', '276 000 km'),
                    makeBox('Moottori', '1,7 l, Diesel'),
                    makeBox('Polttoaineen kulutus', 'Kaupunki: 5,3Maantie: 3,7Yhdistetty: 4,3'),
                    makeBox('Vaihteisto', 'Manuaali'),
                    makeBox('Vetotapa', 'Etuveto'),
                    makeBox('Teho', '85 kW / 116 Hv'),
                    makeBox('Rekisterinumero', 'ILX-895')
                ];
            }
            return [];
        }
    };

    const { exports: HT } = loadHintaTutka({ host: 'www.nettiauto.com', pathname: '/hyundai/i40/16011494' });
    const vData = HT.detectAndExtractVehicleData({ name: mockDoc.title, category: 'vehicles' }, mockDoc, 4900);

    assert.strictEqual(vData.fuel, 'Diesel', 'vData.fuel must resolve cleanly to Diesel — NEVER Polttoaineen kulutus text');
    assert.strictEqual(vData.consumption, '4,3 l/100km', 'Polttoaineen kulutus must extract combined consumption cleanly');
    assert.strictEqual(vData.regPlate, 'ILX-895');
    assert.strictEqual(vData.isAuctionListing, true, 'Must detect Myydään huutokaupalla notice');

    // Depreciation mileage trajectory: 0 km when new (2015), monotonically rising to 276,000 km at current year!
    const dep = HT.calculateVehicleDepreciation(4900, 2015, 276000);
    const newPt = dep.points.find(p => p.year === 2015);
    const curPt = dep.points.find(p => p.isCurrent);
    assert.strictEqual(newPt.mileage, 0, 'A brand-new 2015 car must start at 0 km, NEVER 78 000 km');
    assert.strictEqual(curPt.mileage, 276000, 'Current year mileage must equal exact 276 000 km');
    for (let i = 1; i < dep.points.length; i++) {
        assert.ok(dep.points[i].mileage >= dep.points[i - 1].mileage, `Mileage must never decrease (${dep.points[i - 1].year} -> ${dep.points[i].year})`);
    }

    // Depreciation SVG chart: non-overlapping X-axis year labels + non-wrapping header pill + scrollable table body
    const chartHtml = HT.buildVehicleDepreciationChartHtml(vData, 4900, {}, 'fi');
    const axisLabels = chartHtml.match(/class="ufhpc-veh-axis-lbl/g) || [];
    assert.ok(axisLabels.length >= 3 && axisLabels.length <= 7, `Expected 3..7 non-overlapping X-axis year ticks over 16 yrs, got ${axisLabels.length}`);
    assert.ok(chartHtml.includes('class="ufhpc-veh-chart-head"'), 'Chart header must use flexbox .ufhpc-veh-chart-head');
    assert.ok(chartHtml.includes('class="ufhpc-veh-new-pill"'), 'As-new price pill must prevent orphan € wrapping');
    assert.ok(chartHtml.includes('class="ufhpc-veh-table-body"'), 'Depreciation table must have scrollable .ufhpc-veh-table-body');
});

test('v10.9 Vehicle Verdict & Redesigned Sidebar GUI (No Fake EDULLINEN, No ~HAKU, No Empty Käytetyt 0 Tab)', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.nettiauto.com', pathname: '/hyundai/i40/16011494' });

    const vData = {
        brand: 'Hyundai',
        model: 'i40',
        makeModel: 'Hyundai i40',
        year: 2015,
        mileage: 276000,
        engine: '1,7 l, Diesel',
        fuel: 'Diesel',
        consumption: '4,3 l/100km',
        transmission: 'Manuaali',
        driveType: 'Etuveto',
        regPlate: 'ILX-895',
        seller: 'Kamux Pori',
        depreciation: HT.calculateVehicleDepreciation(4900, 2015, 276000)
    };
    const productInfo = {
        name: 'Hyundai i40 1,7 CRDi 85kW 6MT ISG Classic Farmari 2015',
        currentPrice: 4900,
        isUsedSite: false,
        category: 'vehicles',
        isVehicle: true,
        vehicleData: vData
    };

    // 1. With 0 comparables -> MUST be neutral (NEVER fake green EDULLINEN!)
    const zeroVerdict = HT.evaluatePriceVerdict(4900, null, 'fi', false, null, null, null, productInfo, null, { count: 0, medianPrice: null, minPrice: null });
    assert.strictEqual(zeroVerdict.theme.id, 'neutral', 'Vehicle with 0 comparables must be neutral, NEVER fake EDULLINEN');
    assert.strictEqual(zeroVerdict.isVehicleVerdict, true);

    // 2. With real comparables (median 6850 €) -> 4900 € is -28.5% -> green EDULLINEN with concrete median sublabel
    const vStats = { count: 4, minPrice: 6400, medianPrice: 6850, maxPrice: 7850, samePlateFilteredCount: 1 };
    const goodVerdict = HT.evaluatePriceVerdict(4900, 6400, 'fi', false, null, null, null, productInfo, null, vStats);
    assert.strictEqual(goodVerdict.theme.id, 'green');
    assert.ok(goodVerdict.theme.sublabel.includes('4 vastaavaan'), 'Sublabel must reference real comparable car count');

    const okVerdict = HT.evaluatePriceVerdict(6900, 6400, 'fi', false, null, null, null, productInfo, null, vStats);
    assert.strictEqual(okVerdict.theme.id, 'yellow', '6900 € vs 6850 € median must be OK HINTA (yellow)');

    const priceyVerdict = HT.evaluatePriceVerdict(8500, 6400, 'fi', false, null, null, null, productInfo, null, vStats);
    assert.strictEqual(priceyVerdict.theme.id, 'red', '8500 € vs 6850 € median must be KALLIS (red)');

    // 3. Sidebar rendering audit
    const sidebar = new HT.PriceCheckerSidebar();
    sidebar.isCollapsed = false;
    sidebar.wrapperEl = {
        innerHTML: '',
        style: { setProperty() {} },
        classList: { toggle() {}, add() {}, remove() {} }
    };
    sidebar.shadow = {
        activeElement: null,
        getElementById: () => null,
        querySelector: () => null,
        querySelectorAll: () => []
    };

    const comparison = {
        matchedQuery: { type: 'Ajoneuvo', value: 'Hyundai i40' },
        matchConfidence: 'vehicle_market',
        product: {
            title: productInfo.name,
            url: 'https://www.nettiauto.com/hyundai/i40/16011494',
            isVehicle: true,
            vehicleData: vData,
            vehicleMarketStats: vStats,
            marketLinks: HT.buildAutomotiveMarketLinks('Hyundai i40', 'ILX-895'),
            lowestPrice: 6400,
            offers: [
                { store: 'Kamux Vantaa', price: 6400, totalPrice: 6400, year: 2014, mileage: 240000, fuel: 'Diesel', transmission: 'Manuaali', regPlate: 'RRA-751', source: 'Autotalli', url: 'https://www.autotalli.com/vaihtoauto/1' },
                { store: 'J. Rinta-Jouppi Raisio', price: 6900, totalPrice: 6900, year: 2015, mileage: 198000, fuel: 'Diesel', transmission: 'Manuaali', regPlate: 'OTK-379', source: 'Autotalli', url: 'https://www.autotalli.com/vaihtoauto/2' }
            ]
        },
        tori: { query: 'Hyundai i40', items: [], stats: null }
    };

    sidebar.renderResult(productInfo, comparison, goodVerdict);
    const html = sidebar.wrapperEl.innerHTML;

    assert.ok(!html.includes('~Haku') && !html.includes('~Match'), 'Vehicle header must NEVER show misleading ~Haku pill');
    assert.ok(html.includes('Auto · 2'), 'Vehicle header must display clean compact verified Auto count pill');
    assert.ok(!html.includes('data-main-tab="used"'), 'Empty Käytetyt 0 tab must be hidden for vehicles');
    assert.ok(html.includes('Vastaavat') && html.includes('Historia'), 'Vehicle tabs must show Vastaavat and Historia');
    assert.ok(html.includes('MARKKINAMEDIAANI'), 'Hero card must show real MARKKINAMEDIAANI when comparables exist');
    assert.ok(html.includes('class="ufhpc-spectrum"'), 'Hero card must display Market Price Spectrum Gauge for comparable cars');
    assert.ok(html.includes('class="ufhpc-veh-comp-row'), 'Live comparable dealer car cards must be rendered');
    assert.ok(html.includes('RRA-751') && html.includes('OTK-379'), 'Comparable car plates must be visible so user verifies different cars');
    assert.ok(html.includes('ILX-895 suodatettu'), 'Must show shield badge indicating current car plate was excluded');
    assert.ok(html.includes('class="ufhpc-veh-quick-grid"'), 'Compact 2-column dealer quick-search grid must be rendered');
    assert.ok(!html.includes('class="ufhpc-actions"'), 'Must not render redundant duplicate bottom action buttons for vehicles');
});

test('v10.10 Bulletproof Car Series Slugs & Strict Returned-Model Verification (Zero Cross-Model Leaks)', () => {
    const { exports: HT } = loadHintaTutka();

    // 1. Canonical car portal slug normalization across tricky European/EV series
    const bmw = HT.buildVehiclePortalSlugs(null, 'BMW 320d xDrive Touring M-Sport 2019');
    assert.strictEqual(bmw.rawMake, 'bmw');
    assert.strictEqual(bmw.rawModel, '320');
    assert.ok(bmw.fallbackModelSlugs.some(f => f.rawModel === '3-sarja'), 'BMW 320d must provide 3-sarja fallback');

    const mb = HT.buildVehiclePortalSlugs(null, 'Mercedes-Benz C 220 d T A Business 2018');
    assert.strictEqual(mb.rawMake, 'mercedes-benz');
    assert.strictEqual(mb.rawModel, 'c');

    const vwId4 = HT.buildVehiclePortalSlugs(null, 'Volkswagen ID.4 Pro Performance 2022');
    assert.strictEqual(vwId4.rawMake, 'volkswagen');
    assert.strictEqual(vwId4.rawModel, 'id.4');

    const volvoV60 = HT.buildVehiclePortalSlugs(null, 'Volvo V60 T6 TwE AWD Inscription 2021');
    assert.strictEqual(volvoV60.rawMake, 'volvo');
    assert.strictEqual(volvoV60.rawModel, 'v60');

    const polestar2 = HT.buildVehiclePortalSlugs(null, 'Polestar 2 Long Range Dual Motor 2023');
    assert.strictEqual(polestar2.rawMake, 'polestar');
    assert.strictEqual(polestar2.rawModel, '2');

    // 2. Strict Returned-Model Verification: reject silent portal fallback listings (e.g. Amarok/Touareg on ID.4, S/GLE/Sprinter on C-class, X5/520 on 320d!)
    const targetId4 = { brand: 'Volkswagen', model: 'ID.4 Pro', makeModel: 'Volkswagen ID.4 Pro', vehicleKind: 'car' };
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Volkswagen', model: 'ID.4', title: 'Volkswagen ID.4 Pro 2022' }, targetId4), true);
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Volkswagen', model: 'Amarok', title: 'Volkswagen Amarok 2022' }, targetId4), false, 'Amarok must NEVER match ID.4');
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Volkswagen', model: 'ID.3', title: 'Volkswagen ID.3 2022' }, targetId4), false, 'ID.3 must NEVER match ID.4');

    const targetMbC = { brand: 'Mercedes-Benz', model: 'C 220', makeModel: 'Mercedes-Benz C 220', vehicleKind: 'car' };
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Mercedes-Benz', model: 'C', title: 'Mercedes-Benz C 200 d 2018' }, targetMbC), true);
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Mercedes-Benz', model: 'CLA', title: 'Mercedes-Benz CLA 200 2018' }, targetMbC), false, 'CLA must NEVER match C-class');
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Mercedes-Benz', model: 'Sprinter', title: 'Mercedes-Benz Sprinter 316' }, targetMbC), false, 'Sprinter must NEVER match C-class');
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Mercedes-Benz', model: 'GLE', title: 'Mercedes-Benz GLE 350' }, targetMbC), false, 'GLE must NEVER match C-class');

    const targetBmw320 = { brand: 'BMW', model: '320d', makeModel: 'BMW 320d', vehicleKind: 'car' };
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'BMW', model: '320', title: 'BMW 320d xDrive 2019' }, targetBmw320), true);
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'BMW', model: '3-sarja', title: 'BMW 3-sarja 320i 2019' }, targetBmw320), true);
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'BMW', model: 'X5', title: 'BMW X5 xDrive45e 2021' }, targetBmw320), false, 'X5 must NEVER match BMW 320d');
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'BMW', model: '520', title: 'BMW 520d Touring 2019' }, targetBmw320), false, '520d must NEVER match BMW 320d');

    const targetTesla3 = { brand: 'Tesla', model: 'Model 3', makeModel: 'Tesla Model 3', vehicleKind: 'car' };
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Tesla', model: 'Model 3', title: 'Tesla Model 3 Long Range' }, targetTesla3), true);
    assert.strictEqual(HT.doesVehicleListingMatchTargetModel({ brand: 'Tesla', model: 'Model Y', title: 'Tesla Model Y Long Range' }, targetTesla3), false, 'Model Y must NEVER match Model 3');
});

test('v10.10 Motorbike Support: Finnish Bike Plates (44-CCV), Nettimoto Parser, Displacement Guard, 0€ Tax & Moto UI', async () => {
    // 1. Finnish motorbike license plate normalization & formatting
    const { exports: baseHT } = loadHintaTutka({ host: 'www.nettimoto.com', pathname: '/yamaha/mt-07/3454660' });
    assert.strictEqual(baseHT.normalizeRegPlate('44-CCV'), '44CCV');
    assert.strictEqual(baseHT.formatRegPlate('44ccv'), '44-CCV');
    assert.strictEqual(baseHT.normalizeRegPlate('123-AB'), '123AB');
    assert.strictEqual(baseHT.formatRegPlate('123ab'), '123-AB');
    assert.strictEqual(baseHT.normalizeRegPlate('ILX-895'), 'ILX895');
    assert.strictEqual(baseHT.formatRegPlate('ilx895'), 'ILX-895');

    // 2. Motorbike kind detection (including dual brands BMW, Honda, Suzuki) & zero annual vehicle tax in Finland
    assert.strictEqual(baseHT.detectVehicleKind({ brand: 'Yamaha', model: 'MT-07' }, 'Yamaha MT-07 680 cm³ 2015', 'www.nettimoto.com'), 'motorcycle');
    assert.strictEqual(baseHT.detectVehicleKind({ brand: 'BMW', model: 'R 1250 GS' }, 'BMW R 1250 GS Adventure 2021', 'www.tori.fi'), 'motorcycle');
    assert.strictEqual(baseHT.detectVehicleKind({ brand: 'BMW', model: '320d' }, 'BMW 320d Touring 2019', 'www.nettiauto.com'), 'car');
    const motoCosts = baseHT.estimateFinnishVehicleRunningCosts('680 cm³, 4-tahti', 'Bensiini', true);
    assert.strictEqual(motoCosts.totalTaxAnnual, 0, 'Finnish motorcycles must have 0 €/v annual ajoneuvovero');

    // 3. Nettimoto detail DOM extraction (44-CCV plate, Motorcycle JSON-LD, listingId, portalPathSlugs, engineCc)
    const makeBox = (k, v) => ({
        querySelector: (sel) => {
            if (sel.includes('vehicle-info-box__vehicle-info')) return { textContent: k };
            if (sel.includes('vehicle-info-box__vehicle-det')) return { textContent: v };
            return null;
        }
    });
    const mockMotoDoc = {
        title: 'Yamaha MT-07 A 680 cm³ 2015 - Nettimoto',
        body: { innerText: 'Rekisterinumero: 44-CCV' },
        querySelector: () => null,
        querySelectorAll: (sel) => {
            if (sel.includes('ld+json')) {
                return [{ textContent: JSON.stringify({ '@type': ['Product', 'Motorcycle'], brand: { name: 'Yamaha' }, offers: { price: 5490, seller: { name: 'Rinta-Joupin Autoliike, Oulu' } } }) }];
            }
            if (sel.includes('.vehicle-info-box')) {
                return [
                    makeBox('Rekisterinumero', '44-CCV'),
                    makeBox('Vuosimalli', '2015 (ensirek. 4/2015)'),
                    makeBox('Mittarilukema', '8 000 km'),
                    makeBox('Moottori', '680 cm³, 4-tahti'),
                    makeBox('Ajoneuvolaji', 'Moottoripyörä'),
                    makeBox('Vetotapa', 'Ketjuveto'),
                    makeBox('Vaihteisto', 'Manuaali')
                ];
            }
            return [];
        }
    };
    const vMoto = baseHT.detectAndExtractVehicleData({ name: mockMotoDoc.title, category: 'vehicles' }, mockMotoDoc, 5490);
    assert.strictEqual(vMoto.vehicleKind, 'motorcycle');
    assert.strictEqual(vMoto.regPlate, '44-CCV');
    assert.strictEqual(vMoto.engineCc, 680);
    assert.strictEqual(vMoto.listingId, '3454660');
    assert.strictEqual(vMoto.portalPathSlugs.rawMake, 'yamaha');
    assert.strictEqual(vMoto.portalPathSlugs.rawModel, 'mt-07');

    // 4. Nettimoto live search parser + self-exclusion by listingId + displacement mismatch guard (reject 125cc on 680cc bike!)
    const mkCard = (dl, href, extra) =>
        `<div class="product-card" data-datalayer="${JSON.stringify(dl).replace(/"/g, '&quot;')}"><a href="${href}">${dl.item_name}</a> ${extra}</div>`;
    const mockNettimotoHtml = [
        mkCard({ item_id: 3454660, item_brand: 'Yamaha', item_variant: 'MT-07', item_name: 'Yamaha MT-07', item_seller: 'Rinta-Joupin Autoliike, Oulu', item_year_model: 2015, item_vehicle_price: 5490, item_mileage: 8000 }, '/yamaha/mt-07/3454660', '680 cm³ 44-CCV'),
        mkCard({ item_id: 3452559, item_brand: 'Yamaha', item_variant: 'MT-07', item_name: 'Yamaha MT-07', item_seller: 'Motored Vantaa', item_year_model: 2016, item_vehicle_price: 5990, item_mileage: 19000 }, '/yamaha/mt-07/3452559', '689 cm³'),
        mkCard({ item_id: 3434152, item_brand: 'Yamaha', item_variant: 'MT-07', item_name: 'Yamaha MT-07', item_seller: 'Bike World Helsinki', item_year_model: 2017, item_vehicle_price: 6490, item_mileage: 14000 }, '/yamaha/mt-07/3434152', '689 cm³'),
        mkCard({ item_id: 9999999, item_brand: 'Yamaha', item_variant: 'MT-07', item_name: 'Yamaha MT-07 125cc Wrong', item_seller: 'Bad Listing', item_year_model: 2016, item_vehicle_price: 2990, item_mileage: 15000 }, '/yamaha/mt-125/9999999', '125 cm³'),
        mkCard({ item_id: 8888888, item_brand: 'Yamaha', item_variant: 'MT-09', item_name: 'Yamaha MT-09', item_seller: 'Other Dealer', item_year_model: 2016, item_vehicle_price: 7900, item_mileage: 22000 }, '/yamaha/mt-09/8888888', '847 cm³')
    ].join('\n');

    const { exports: netHT } = loadHintaTutka({
        host: 'www.nettimoto.com',
        pathname: '/yamaha/mt-07/3454660',
        gmFetchHandler: (req) => {
            setTimeout(() => {
                req.onload({ status: 200, finalUrl: req.url, responseText: mockNettimotoHtml });
            }, 1);
            return { abort() {} };
        }
    });

    const cmp = await netHT.fetchComparableVehicles(vMoto, 5490, true);
    assert.strictEqual(cmp.offers.length, 2, 'Must exclude self (3454660/44-CCV), reject 125cc mismatch, reject MT-09, and keep 2 genuine MT-07s');
    assert.strictEqual(cmp.stats.samePlateFilteredCount, 1, 'Must count current bike exclusion');
    assert.strictEqual(cmp.stats.wrongModelFilteredCount, 2, 'Must reject both 125cc displacement mismatch and MT-09 model mismatch');
    assert.strictEqual(cmp.stats.medianPrice, 6240);
    assert.strictEqual(cmp.stats.vehicleKind, 'motorcycle');

    // 5. Motorbike sidebar UI renders MP badge, TÄMÄ PYÖRÄ, 0 €/v vero, and motorbike dealers (NOT Kamux/Saka!)
    const sidebar = new netHT.PriceCheckerSidebar();
    sidebar.isCollapsed = false;
    sidebar.wrapperEl = { innerHTML: '', style: { setProperty() {} }, classList: { toggle() {}, add() {}, remove() {} } };
    sidebar.shadow = { activeElement: null, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
    const prodInfo = { name: 'Yamaha MT-07 A 680 cm³ 2015', currentPrice: 5490, isUsedSite: false, category: 'vehicles', isVehicle: true, vehicleData: vMoto };
    const verdict = netHT.evaluatePriceVerdict(5490, cmp.stats.minPrice, 'fi', false, null, null, null, prodInfo, null, cmp.stats);
    assert.strictEqual(verdict.theme.id, 'green');
    assert.ok(verdict.theme.sublabel.includes('vastaavaan pyörään'), 'Motorbike verdict must say vastaavaan pyörään');

    sidebar.renderResult(prodInfo, {
        matchedQuery: { type: 'Ajoneuvo', value: 'Yamaha MT-07' },
        matchConfidence: 'vehicle_market',
        product: {
            title: prodInfo.name,
            url: 'https://www.nettimoto.com/yamaha/mt-07/3454660',
            isVehicle: true,
            vehicleData: vMoto,
            vehicleMarketStats: cmp.stats,
            marketLinks: netHT.buildAutomotiveMarketLinks('Yamaha MT-07', '44-CCV', 'motorcycle'),
            lowestPrice: cmp.stats.minPrice,
            offers: cmp.offers
        },
        tori: { query: 'Yamaha MT-07', items: [], stats: null }
    }, verdict);
    const html = sidebar.wrapperEl.innerHTML;
    assert.ok(html.includes('MP · 2'), 'Header pill must show compact MP · 2 for motorbikes');
    assert.ok(html.includes('TÄMÄ PYÖRÄ'), 'Hero card must say TÄMÄ PYÖRÄ');
    assert.ok(html.includes('0 €/v vero'), 'Motorbike cost bar must display 0 €/v vero');
    assert.ok(html.includes('Motored') && html.includes('R.M. Heino') && html.includes('Bike World'), 'Quick-search grid must show Finnish motorbike dealers');
    assert.ok(!html.includes('Kamux') && !html.includes('Hedin'), 'Motorbike quick-search grid must NOT show car-only dealers');
});

test('v10.11 Vehicle Sort & Filter Engine: All 7 Sort Modes, Quick Filters, Accurate Halvin Trophy & Show-All UI', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.nettiauto.com', pathname: '/polestar/4/12345678' });

    const sampleCars = [
        { store: 'Dealer A', price: 45400, year: 2024, mileage: 19000, fuel: 'Sähkö', transmission: 'Automaatti', regPlate: 'GRS-939', source: 'Autotie', url: 'https://a' },
        { store: 'Dealer B', price: 46699, year: 2025, mileage: 21000, fuel: 'Sähkö', transmission: 'Automaatti', regPlate: 'YMY-108', source: 'Autotie', url: 'https://b' },
        { store: 'Dealer C', price: 47890, year: 2025, mileage: 52000, fuel: 'Sähkö', transmission: 'Automaatti', regPlate: 'GRX-583', source: 'Autotie', url: 'https://c' },
        { store: 'Dealer D', price: 79900, year: 2026, mileage: 2000, fuel: 'Sähkö', transmission: 'Automaatti', regPlate: 'NEW-001', source: 'Autotalli', url: 'https://d' },
        { store: 'Dealer E', price: 35500, year: 2023, mileage: 185000, fuel: 'Diesel', transmission: 'Manuaali', regPlate: 'OLD-999', source: 'Autotalli', url: 'https://e' },
        { store: 'Dealer F', price: 51000, year: 2024, mileage: null, fuel: 'Sähkö', transmission: 'Automaatti', regPlate: 'NKM-111', source: 'Autotalli', url: 'https://f' }
    ];
    const targetCar = { brand: 'Polestar', model: '4', makeModel: 'Polestar 4', year: 2024, mileage: 50000, fuel: 'Sähkö', transmission: 'Automaatti', regPlate: 'CRZ-134', vehicleKind: 'car' };

    // 1. All 7 sort modes
    assert.strictEqual(HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'price_asc' }, targetCar, 37890).items[0].price, 35500, 'price_asc must put cheapest first');
    assert.strictEqual(HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'price_desc' }, targetCar, 37890).items[0].price, 79900, 'price_desc must put most expensive first');
    const kmAsc = HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'km_asc' }, targetCar, 37890);
    assert.strictEqual(kmAsc.items[0].mileage, 2000, 'km_asc must put lowest mileage first');
    assert.strictEqual(kmAsc.items[kmAsc.items.length - 1].mileage, null, 'km_asc must push null mileage to end');
    const kmDesc = HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'km_desc' }, targetCar, 37890);
    assert.strictEqual(kmDesc.items[0].mileage, 185000, 'km_desc must put highest mileage first');
    assert.strictEqual(kmDesc.items[kmDesc.items.length - 1].mileage, null, 'km_desc must push null mileage to end');
    assert.strictEqual(HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'year_desc' }, targetCar, 37890).items[0].year, 2026, 'year_desc must put newest first');
    assert.strictEqual(HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'year_asc' }, targetCar, 37890).items[0].year, 2023, 'year_asc must put oldest first');
    assert.strictEqual(HT.applyVehicleComparablesFilterAndSort(sampleCars, { sortBy: 'best_match' }, targetCar, 37890).items[0].regPlate, 'GRS-939', 'best_match must prioritize same year + close mileage + same fuel/gearbox');

    // 2. Filters: lowerKmOnly, cheaperOnly, transmission, fuel
    const lowerKm = HT.applyVehicleComparablesFilterAndSort(sampleCars, { lowerKmOnly: true }, targetCar, 37890);
    assert.strictEqual(lowerKm.items.length, 3, 'lowerKmOnly (<= 50,000 km) must keep 2k, 19k, 21k only');
    const cheaper = HT.applyVehicleComparablesFilterAndSort(sampleCars, { cheaperOnly: true }, targetCar, 37890);
    assert.strictEqual(cheaper.items.length, 1);
    assert.strictEqual(cheaper.items[0].price, 35500);
    const manualOnly = HT.applyVehicleComparablesFilterAndSort(sampleCars, { transmission: 'manual' }, targetCar, 37890);
    assert.strictEqual(manualOnly.items.length, 1);
    assert.strictEqual(manualOnly.items[0].regPlate, 'OLD-999');
    const electricOnly = HT.applyVehicleComparablesFilterAndSort(sampleCars, { fuel: 'electric' }, targetCar, 37890);
    assert.strictEqual(electricOnly.items.length, 5);

    // 3. Sidebar toolbar rendering + accurate Halvin trophy when sorted price_desc + Show-All expander for > 12 cars
    const bigList = Array.from({ length: 15 }, (_, i) => ({
        store: `Autoliike ${i + 1}`,
        price: 45000 + i * 1500,
        totalPrice: 45000 + i * 1500,
        year: 2024 + (i % 2),
        mileage: 10000 + i * 12000,
        fuel: 'Sähkö',
        transmission: i % 2 === 0 ? 'Automaatti' : 'Manuaali',
        regPlate: `POL-${100 + i}`,
        source: 'Autotie',
        url: `https://www.autotie.fi/vaihtoautot/polestar/4/${i}`
    }));
    const sidebar = new HT.PriceCheckerSidebar();
    sidebar.isCollapsed = false;
    sidebar.vehSortBy = 'price_desc';
    sidebar.wrapperEl = { innerHTML: '', style: { setProperty() {} }, classList: { toggle() {}, add() {}, remove() {} } };
    sidebar.shadow = { activeElement: null, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
    const prodInfo = { name: 'Polestar 4', currentPrice: 48000, isUsedSite: false, category: 'vehicles', isVehicle: true, vehicleData: targetCar };
    const vStats = { count: 15, minPrice: 45000, medianPrice: 55500, maxPrice: 66000, samePlateFilteredCount: 1, vehicleKind: 'car' };
    const verdict = HT.evaluatePriceVerdict(48000, 45000, 'fi', false, null, null, null, prodInfo, null, vStats);
    sidebar.renderResult(prodInfo, {
        matchedQuery: { type: 'Ajoneuvo', value: 'Polestar 4' },
        matchConfidence: 'vehicle_market',
        product: { title: 'Polestar 4', url: 'https://www.nettiauto.com/polestar/4/12345678', isVehicle: true, vehicleData: targetCar, vehicleMarketStats: vStats, marketLinks: HT.buildAutomotiveMarketLinks('Polestar 4', 'CRZ-134'), lowestPrice: 45000, offers: bigList },
        tori: { query: 'Polestar 4', items: [], stats: null }
    }, verdict);
    const html = sidebar.wrapperEl.innerHTML;
    assert.ok(html.includes('id="ufhpc-veh-sort-select"'), 'Custom glass sort trigger must render');
    assert.ok(html.includes('id="ufhpc-veh-sort-menu"') && html.includes('role="listbox"'), 'Custom frosted-glass listbox menu must render');
    assert.ok(html.includes('data-veh-sort="year_desc"') && html.includes('class="ufhpc-veh-sort-sep"'), 'Grouped custom sort options must render');
    assert.ok(!html.includes('<select class="ufhpc-veh-sort-select"'), 'Must use bespoke frosted-glass menu instead of clunky native <select>');
    assert.ok(html.includes('id="ufhpc-veh-flip-price"'), 'Quick Hinta flip button must render');
    assert.ok(html.includes('id="ufhpc-veh-flip-km"'), 'Quick km flip button must render');
    assert.ok(html.includes('id="ufhpc-veh-filter-km"'), 'Lower-mileage quick filter chip must render');
    assert.ok(html.includes('data-veh-trans="auto"') && html.includes('data-veh-trans="manual"'), 'Automaatti/Manuaali filter chips must render when both exist');
    assert.ok(html.includes('id="ufhpc-veh-show-all-btn"') && html.includes('Näytä kaikki 15 vastaavaa'), 'Show-all expander must render when > 12 comparable vehicles');
    // When sorted price_desc, the first card is 66 000 € — it must NOT have the Halvin trophy!
    const firstCard = html.match(/<a class="ufhpc-veh-comp-row[\s\S]*?<\/a>/)?.[0] || '';
    assert.ok(firstCard.includes('66'), 'First card in price_desc sort must be the 66 000 € car');
    assert.ok(!firstCard.includes('Halvin'), 'Most expensive card in price_desc sort must NOT wear the Halvin badge');
});

test('v10.12 Interactive Vehicle Price Charts (Hintapilvi km/€, Vuosimallit Band, OLS Fair Value & Price-Drop Snapshot Tracker)', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.nettiauto.com', pathname: '/skoda/octavia/16055555' });

    const targetCar = {
        brand: 'Skoda',
        model: 'Octavia',
        makeModel: 'Skoda Octavia',
        year: 2017,
        mileage: 190000,
        fuel: 'Bensiini',
        regPlate: 'NKS-151',
        previousPrice: 9900,
        vehicleKind: 'car'
    };

    const rawMultiYear = [
        { source: 'Autotie', brand: 'Skoda', model: 'Octavia', title: 'Skoda Octavia 2014', dealer: 'Dealer 1', price: 6500, year: 2014, mileage: 250000, fuel: 'Bensiini', regPlate: 'AAA-101', url: 'https://a/1' },
        { source: 'Autotie', brand: 'Skoda', model: 'Octavia', title: 'Skoda Octavia 2016', dealer: 'Dealer 2', price: 10900, year: 2016, mileage: 210000, fuel: 'Bensiini', regPlate: 'AAA-102', url: 'https://a/2' },
        { source: 'Autotalli', brand: 'Skoda', model: 'Octavia', title: 'Skoda Octavia 2017', dealer: 'SAKA Oulu', price: 8900, year: 2017, mileage: 270000, fuel: 'Bensiini', regPlate: 'YKE-276', url: 'https://a/3' },
        { source: 'Autotalli', brand: 'Skoda', model: 'Octavia', title: 'Skoda Octavia 2017', dealer: 'Kamux', price: 13500, year: 2017, mileage: 140000, fuel: 'Bensiini', regPlate: 'AAA-104', url: 'https://a/4' },
        { source: 'Autotie', brand: 'Skoda', model: 'Octavia', title: 'Skoda Octavia 2018', dealer: 'K-Auto', price: 15900, year: 2018, mileage: 95000, fuel: 'Bensiini', regPlate: 'AAA-105', url: 'https://a/5' },
        { source: 'Autotalli', brand: 'Skoda', model: 'Octavia', title: 'Skoda Octavia 2021', dealer: 'Hedin', price: 21900, year: 2021, mileage: 65000, fuel: 'Bensiini', regPlate: 'AAA-106', url: 'https://a/6' }
    ];

    const ranked = HT.filterAndRankComparableVehicles(rawMultiYear, targetCar, 8950);
    assert.ok(Array.isArray(ranked.stats.marketByYear) && ranked.stats.marketByYear.length === 5, 'marketByYear must preserve all 5 model years (2014..2021) BEFORE ±3 yr cohort filter');
    assert.strictEqual(ranked.stats.marketByYear[0].year, 2014);
    assert.strictEqual(ranked.stats.marketByYear[ranked.stats.marketByYear.length - 1].year, 2021);
    assert.ok(ranked.stats.mileageFairPrice && ranked.stats.mileageFairPrice > 9000 && ranked.stats.mileageFairPrice < 16000, `OLS mileage-adjusted fair price for 190k km should be realistic, got ${ranked.stats.mileageFairPrice}`);

    // Local listing price-drop snapshot tracker
    const snap1 = HT.recordVehiclePriceSnapshot(targetCar, 8950);
    assert.strictEqual(snap1.firstPrice, 9900, 'Must capture on-page previousPrice (9 900 €) as earlier point');
    assert.strictEqual(snap1.lowestSeen, 8950);
    assert.strictEqual(snap1.priceDropEur, 950);

    // 1. Hintakäyrä (Sorted Market Price Curve — zero overlapping dots even when 18 cars have 0 km)
    const cloudHtml = HT.buildVehicleHistorySectionHtml(targetCar, ranked.offers, ranked.stats, 8950, { color: '#10b981' }, 'fi', 'cloud', snap1);
    assert.ok(cloudHtml.includes('class="ufhpc-chart-box ufhpc-vhc-card"'), 'Vehicle history must share unified Apple-Stocks .ufhpc-chart-box card');
    assert.ok(cloudHtml.includes('data-chart-mode="cloud"'), 'Market curve mode must render smooth price curve');
    assert.ok(cloudHtml.includes('Hintakäyrä'), 'Tab 1 must be cleanly labeled Hintakäyrä');
    assert.ok(cloudHtml.includes('Markkinakäyrä') && !cloudHtml.includes('Hintahistoria &amp; Markkinakäyrä') && !cloudHtml.includes('ufhpc-chart-change-pill'), 'Header must stay crisp without duplicating the verdict delta pill');
    assert.ok(cloudHtml.includes('class="ufhpc-chart-kpis ufhpc-vhc-kpis-slim"') && cloudHtml.includes('Alin myynnissä') && cloudHtml.includes('ufhpc-chart-kpi-val is-atl') && cloudHtml.includes('Mediaani') && cloudHtml.includes('Ylin myynnissä'), 'Must render slim unified Alin (emerald is-atl) / Mediaani / Ylin stat strip');
    assert.ok(cloudHtml.includes('aspect-ratio:332/158'), 'SVG must use generous fluid 332x158 aspect-ratio without horizontal letterboxing');
    assert.ok(cloudHtml.includes('class="ufhpc-vhc-price-flag"') && cloudHtml.includes('id="ufhpc-veh-xhair-beam"'), 'Must render pointed TradingView price flag and soft vertical hover beam');
    assert.ok(cloudHtml.includes('url(#ufhpc-vhc-curve-grad)') && cloudHtml.includes('id="ufhpc-veh-hover-dot"'), 'Must render smooth area gradient and Apple-Stocks scrub hover dot');
    assert.ok(cloudHtml.includes('class="ufhpc-vhc-pt-grp"'), 'Must render scrubbable sorted comparable targets');
    assert.ok(cloudHtml.includes('ufhpc-vhc-current-beacon ufhpc-vhc-this-grp') && cloudHtml.includes('class="ufhpc-chart-beacon"'), 'Must highlight current car with breathing interactive beacon');
    assert.ok(cloudHtml.includes('id="ufhpc-veh-chart-tt"'), 'Must render interactive floating hover tooltip');
    assert.ok(cloudHtml.includes('Hinta laskenut') && cloudHtml.includes('950'), 'Must render price-drop tracking banner');
    // Verify amber TradingView price flag uses high-contrast dark ink (#0f172a)
    const amberCloudHtml = HT.buildVehicleHistorySectionHtml(targetCar, ranked.offers, ranked.stats, 12000, { color: '#f59e0b' }, 'fi', 'cloud', snap1);
    assert.ok(amberCloudHtml.includes('fill="#0f172a"'), 'Amber price flag must use crisp dark ink for AAA contrast');
    // Verify clean rounded whole-thousand right-aligned Y-axis ticks (no jagged decimals)
    const yTickMatches = [...cloudHtml.matchAll(/class="ufhpc-chart-yaxis-svg"[^>]*>([^<]+)</g)].map(m => m[1]);
    assert.ok(yTickMatches.length >= 2, 'Must render right-aligned Y-axis price ticks');
    assert.ok(yTickMatches.every(lbl => /^(\d+\s+t€|0\s*€)$/.test(lbl)), `Expected clean whole-thousand Y ticks, got: ${yTickMatches.join(', ')}`);
    // Verify sparse 2-point listings auto-default to Vuosimallit when activeSubTab is null
    const autoDefaultHtml = HT.buildVehicleHistorySectionHtml(targetCar, ranked.offers.slice(0, 2), ranked.stats, 8950, { color: '#10b981' }, 'fi', null, snap1);
    assert.ok(autoDefaultHtml.includes('data-chart-mode="years"'), 'When only 2 same-year comparables exist, auto-default must open rich Vuosimallit view');

    // 2. Vuosimallit (By Year) — clean single median curve with evenly spaced years & tight median-based Y scale
    const yearsHtml = HT.buildVehicleHistorySectionHtml(targetCar, ranked.offers, ranked.stats, 8950, { color: '#10b981' }, 'fi', 'years', snap1);
    assert.ok(yearsHtml.includes('data-chart-mode="years"'), 'Years mode must render clean model-year median curve');
    assert.ok(yearsHtml.includes('class="ufhpc-vhc-yr-grp"'), 'Must render interactive scrubbable model-year targets');
    assert.ok(yearsHtml.includes('url(#ufhpc-vhc-med-grad)'), 'Years chart must render smooth vertical area gradient');
    assert.ok(!yearsHtml.includes('rgba(14, 165, 233, 0.10)'), 'Years chart must NOT render noisy shark-fin maxPrice band polygon');
    assert.ok(!yearsHtml.includes('text-anchor="start"'), 'All year X-axis labels must be centered directly beneath evenly-spaced slots');
    const css = HT.createSidebarStyles();
    assert.ok(css.includes('.ufhpc-chart-tooltip.ufhpc-vhc-tt'), 'Vehicle chart tooltip override must out-specify base .ufhpc-chart-tooltip');
    assert.ok(css.includes('.ufhpc-chart-tabs.ufhpc-vhc-subtabs') && css.includes('.ufhpc-vhc-kpis-slim'), 'Must include recessed segmented sub-tabs and slim KPI strip CSS');

    // 3. Arvonalenema (5-Yr Forecast) view inside Historia tab with interactive hover scrub
    const depHtml = HT.buildVehicleHistorySectionHtml(targetCar, ranked.offers, ranked.stats, 8950, { color: '#10b981' }, 'fi', 'depreciation', snap1);
    assert.ok(depHtml.includes('class="ufhpc-veh-table-body"'), 'Depreciation sub-tab must render scrollable trajectory table');
    assert.ok(depHtml.includes('aspect-ratio:332/144') && depHtml.includes('data-chart-mode="depreciation"'), 'Depreciation chart must be interactive with fluid 332x144 aspect ratio');
});
