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
