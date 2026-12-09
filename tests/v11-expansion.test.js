import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { loadHintaTutka } from './lib/harness.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');

test('v11.0 Store Expansion: detects key new Finnish, Nordic & EU storefronts + subdomain precedence (autot.tori.fi vs tori.fi)', () => {
    const cases = [
        ['autot.tori.fi', 'Tori Autot'],
        ['www.tori.fi', 'Tori.fi (Käytetty)'],
        ['www.rintajouppi.fi', 'J. Rinta-Jouppi'],
        ['www.kiesi.fi', 'Kiesi'],
        ['www.vaihtokaara.fi', 'Vaihtokaara'],
        ['www.lansiauto.fi', 'LänsiAuto'],
        ['www.wetteri.fi', 'Wetteri'],
        ['www.autokeskus.fi', 'Autokeskus'],
        ['www.motored.fi', 'Motored'],
        ['www.bikeworld.fi', 'Bike World'],
        ['www.biketeam.fi', 'Biketeam'],
        ['www.autodoc.fi', 'Autodoc.fi'],
        ['www.trodo.fi', 'Trodo.fi'],
        ['www.skruvat.fi', 'Skruvat.fi'],
        ['www.24mx.fi', '24MX'],
        ['www.xlmoto.fi', 'XLmoto'],
        ['www.storm-motor.fi', 'Storm Motor'],
        ['www.thomann.de', 'Thomann'],
        ['www.f-musiikki.fi', 'F-Musiikki'],
        ['www.stpaulssound.fi', "St. Paul's Sound"],
        ['www.hifistudio.fi', 'HifiStudio'],
        ['www.mareks.fi', 'MarekSound'],
        ['www.kruunuradio.fi', 'Kruunuradio'],
        ['www.zalando.fi', 'Zalando'],
        ['www.boozt.com', 'Boozt'],
        ['www.booztlet.com', 'Booztlet'],
        ['www.aboutyou.fi', 'About You'],
        ['www.ellos.fi', 'Ellos'],
        ['www.marimekko.com', 'Marimekko'],
        ['www.sokos.fi', 'Sokos'],
        ['www.bike-discount.de', 'Bike-Discount'],
        ['www.bike24.com', 'Bike24'],
        ['www.bikeshop.fi', 'Bikeshop.fi'],
        ['www.outnorth.fi', 'Outnorth'],
        ['www.ruoto.fi', 'Ruoto'],
        ['www.retkitukku.fi', 'Retkitukku'],
        ['www.ikh.fi', 'IKH'],
        ['www.halpahalli.fi', 'HalpaHalli'],
        ['www.minimani.fi', 'Minimani'],
        ['www.kodin1.com', 'Kodin1'],
        ['www.coolshop.fi', 'Coolshop'],
        ['www.cdon.fi', 'CDON'],
        ['www.konsolinet.fi', 'Konsolinet'],
        ['www.fitnesstukku.fi', 'Fitnesstukku'],
        ['www.aminoporssi.fi', 'Aminopörssi'],
        ['www.pps-shop.fi', 'PPS-Shop'],
        ['www.oloapteekki.fi', 'Olo-Apteekki'],
        ['www.apple.com', 'Apple Store'],
        ['www.samsung.com', 'Samsung Store'],
        ['www.lenovo.com', 'Lenovo Store'],
        ['www.amazon.se', 'Amazon.se'],
        ['www.mpb.com', 'MPB (Kunnostettu)']
    ];

    for (const [host, expectedName] of cases) {
        const { exports: HT } = loadHintaTutka({ host });
        const detected = HT.detectCurrentStore();
        assert.strictEqual(detected.name, expectedName, `Expected ${host} -> ${expectedName}, got ${detected?.name}`);
    }
});

test('v11.0 Route Gates: isNonProductPath separates real product pages from marketing/category pages on OEM, EU & NettiX stores', () => {
    const { exports: HT } = loadHintaTutka();

    // Apple FI: only /shop/buy-* and /shop/product/* are product pages
    assert.strictEqual(HT.isNonProductPath('/fi/iphone-16-pro/', 'www.apple.com'), true);
    assert.strictEqual(HT.isNonProductPath('/fi/shop/buy-iphone/iphone-16-pro', 'www.apple.com'), false);
    assert.strictEqual(HT.isNonProductPath('/fi/shop/product/MTJV3ZM/A/airpods-pro', 'www.apple.com'), false);

    // Samsung FI & Lenovo FI
    assert.strictEqual(HT.isNonProductPath('/fi/smartphones/', 'www.samsung.com'), true);
    assert.strictEqual(HT.isNonProductPath('/fi/smartphones/galaxy-s25-ultra/buy/', 'www.samsung.com'), false);
    assert.strictEqual(HT.isNonProductPath('/fi/fi/laptops/', 'www.lenovo.com'), true);
    assert.strictEqual(HT.isNonProductPath('/fi/fi/p/laptops/thinkpad/thinkpadx1/21kc', 'www.lenovo.com'), false);

    // Tori Autot vs Tori.fi
    assert.strictEqual(HT.isNonProductPath('/vaihtoautot/audi/a4', 'autot.tori.fi'), true);
    assert.strictEqual(HT.isNonProductPath('/vaihtoauto/audi-a4-123456', 'autot.tori.fi'), false);

    // Amazon.se & Amazon.de
    assert.strictEqual(HT.isNonProductPath('/s?k=sony', 'www.amazon.se'), true);
    assert.strictEqual(HT.isNonProductPath('/dp/B09XS7JWHH', 'www.amazon.se'), false);
    assert.strictEqual(HT.isNonProductPath('/dp/B09XS7JWHH', 'www.amazon.de'), false);

    // Thomann, MPB, Zalando, NettiX
    assert.strictEqual(HT.isNonProductPath('/fi/studio_monitors.html', 'www.thomann.de'), false);
    assert.strictEqual(HT.isNonProductPath('/fi/search_dir.html', 'www.thomann.de'), true);
    assert.strictEqual(HT.isNonProductPath('/en-eu/product/sony-alpha-a7-iv/sku-2841921', 'www.mpb.com'), false);
    assert.strictEqual(HT.isNonProductPath('/en-eu/category/used-cameras', 'www.mpb.com'), true);
    assert.strictEqual(HT.isNonProductPath('/nike-air-max-90-12345.html', 'www.zalando.fi'), false);
    assert.strictEqual(HT.isNonProductPath('/miesten-kengat/', 'www.zalando.fi'), true);
    assert.strictEqual(HT.isNonProductPath('/moottorivene/buster/1012345', 'www.nettivene.com'), false);
    assert.strictEqual(HT.isNonProductPath('/moottorivene/buster', 'www.nettivene.com'), true);
    assert.strictEqual(HT.isNonProductPath('/matkailuauto/adria/1654321', 'www.nettikaravaani.com'), false);
    assert.strictEqual(HT.isNonProductPath('/traktori/valtra/2456789', 'www.nettikone.com'), false);
});

test('v11.0 Cross-Border Sweden: calculateSwedenLandedCost converts SEK -> EUR with 25% -> 25.5% ALV & free shipping threshold', () => {
    const { exports: HT } = loadHintaTutka();
    assert.ok(HT.UI_FLAGS.se.includes('ufhpc-flag-ico'), 'Vector Sweden flag SVG missing');

    // High-value item (>= 429 SEK): free shipping, 25% SE Moms -> 25.5% FI ALV
    const high = HT.calculateSwedenLandedCost(2000, 'general', 0.0885);
    assert.ok(high, 'Expected valid landed cost');
    assert.strictEqual(high.sePriceSek, 2000);
    assert.strictEqual(high.shippingEur, 0);
    // 2000 * 0.0885 = 177.00 EUR -> * (1.255/1.25) = 177.708 -> 177.71 EUR
    assert.ok(Math.abs(high.landedTotalEur - 177.71) < 0.05, `Expected ~177.71 EUR, got ${high.landedTotalEur}`);

    // Low-value item (< 429 SEK): adds 69 SEK shipping converted to EUR
    const low = HT.calculateSwedenLandedCost(300, 'general', 0.0885);
    assert.strictEqual(low.isFreeShipping, false);
    assert.ok(low.shippingEur > 5 && low.shippingEur < 7, `Expected ~6.11 EUR shipping, got ${low.shippingEur}`);
    assert.ok(low.landedTotalEur > low.fiVatPrice);
});

test('v11.0 Cross-Border Sweden: parseAmazonSeSearchHtml extracts SEK prices, skips sponsored, and calculates landed EUR', () => {
    const { exports: HT } = loadHintaTutka();
    const pad = '<!-- padding -->'.repeat(180);
    const html = `<!doctype html><html><body>${pad}
        <div data-component-type="s-search-result" data-asin="B09SPONSORED">
            <span class="puis-sponsored-label">Sponsrad</span>
            <h2><span>Sony WH-1000XM5 Hörlurar Svart</span></h2>
            <a class="a-link-normal" href="/dp/B09SPONSORED">link</a>
            <span class="a-price"><span class="a-offscreen">2 490,00 kr</span></span>
        </div>
        <div data-component-type="s-search-result" data-asin="B09XS7JWHH">
            <h2><span>Sony WH-1000XM5 Wireless Noise Cancelling Headphones</span></h2>
            <a class="a-link-normal" href="/dp/B09XS7JWHH">link</a>
            <span class="a-price"><span class="a-offscreen">3 190,00 kr</span></span>
        </div>
    </body></html>`;

    const res = HT.parseAmazonSeSearchHtml(html, 'Sony WH-1000XM5', false, 349, 'general', 0.0885);
    assert.ok(res, 'Expected Amazon.se match');
    assert.strictEqual(res.store, 'Amazon.se');
    assert.strictEqual(res.asin, 'B09XS7JWHH');
    assert.strictEqual(res.sePriceSek, 3190);
    assert.ok(res.landedTotalEur > 270 && res.landedTotalEur < 300, `Unexpected landed EUR: ${res.landedTotalEur}`);
});

test('v11.0 Cross-Border Best Picker: fetchEuCrossBorderBest picks cheaper Amazon.se over Amazon.de and preserves runner-up as altOffer', async () => {
    const pad = '<!-- padding -->'.repeat(180);
    const deHtml = `<!doctype html><html><body>${pad}
        <div data-component-type="s-search-result" data-asin="B09XS7JWHH">
            <h2><span>Sony WH-1000XM5 Noise Cancelling Headphones</span></h2>
            <a class="a-link-normal" href="/dp/B09XS7JWHH">link</a>
            <span class="a-price"><span class="a-offscreen">309,00 €</span></span>
        </div>
    </body></html>`;
    const seHtml = `<!doctype html><html><body>${pad}
        <div data-component-type="s-search-result" data-asin="B09XS7JWHH">
            <h2><span>Sony WH-1000XM5 Noise Cancelling Headphones</span></h2>
            <a class="a-link-normal" href="/dp/B09XS7JWHH">link</a>
            <span class="a-price"><span class="a-offscreen">2 990,00 kr</span></span>
        </div>
    </body></html>`;

    const { exports: HT } = loadHintaTutka({
        host: 'www.verkkokauppa.com',
        gmFetchHandler: (req) => {
            const responseText = req.url.includes('amazon.se') ? seHtml : deHtml;
            setTimeout(() => req.onload({ status: 200, finalUrl: req.url, responseText }), 1);
            return { abort: () => {} };
        }
    });

    const best = await HT.fetchEuCrossBorderBest(
        { name: 'Sony WH-1000XM5', currentPrice: 349 },
        null,
        null,
        'general',
        'www.verkkokauppa.com'
    );
    assert.ok(best, 'Expected EU cross-border result');
    assert.strictEqual(best.store, 'Amazon.se', `Expected Amazon.se (~265 €) to beat Amazon.de (~326 €), got ${best.store}`);
    assert.ok(best.altOffer, 'Expected runner-up Amazon.de in altOffer');
    assert.strictEqual(best.altOffer.store, 'Amazon.de');
    assert.ok(best.landedTotalEur < best.altOffer.landedTotalEur);
});

test('v11.0 MPB Used Camera Engine: parseMpbSearchHtml extracts EUR camera listings & detects mpb.com as camera site', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.mpb.com' });
    assert.strictEqual(HT.isCameraOrLensProduct('Sony FE 24-70mm f/2.8 GM II', HT.detectCurrentStore()), true);

    const html = `<!doctype html><html><head>
        <script type="application/ld+json">
        {"@context":"https://schema.org","@type":"ItemList","itemListElement":[
            {"@type":"ListItem","item":{"@type":"Product","name":"Sony Alpha A7 IV Body","url":"/en-eu/product/sony-alpha-a7-iv/sku-2910001","offers":{"price":"1849.00","priceCurrency":"EUR"}}},
            {"@type":"ListItem","item":{"@type":"Product","name":"Sony Alpha A7 IV Body (Like New)","url":"/en-eu/product/sony-alpha-a7-iv/sku-2910002","offers":{"price":"1949.00","priceCurrency":"EUR"}}},
            {"@type":"ListItem","item":{"@type":"Product","name":"Sony A7 IV Battery Grip VG-C4EM","url":"/en-eu/product/sony-vg-c4em/sku-2910003","offers":{"price":"189.00","priceCurrency":"EUR"}}}
        ]}
        </script></head><body><div>MPB Used Camera Catalog</div></body></html>`;

    const items = HT.parseMpbSearchHtml(html, 'Sony Alpha A7 IV', 2399);
    assert.strictEqual(items.length, 2, `Expected 2 matching camera bodies (excluding battery grip), got ${items.length}`);
    assert.strictEqual(items[0].source, 'mpb');
    assert.strictEqual(items[0].price, 1849);
    assert.ok(items[0].url.startsWith('https://www.mpb.com/en-eu/product/'));
});

test('v11.0 Direct Store Scrapers: category detectors and parseDirectSearchHtmlOffers parse Thomann, Kärkkäinen & Bauhaus HTML', () => {
    const { exports: HT } = loadHintaTutka();
    assert.strictEqual(HT.isAudioOrMusicProduct('Genelec 8030C Studio Monitor'), true);
    assert.strictEqual(HT.isAudioOrMusicProduct('Samsung Galaxy S25 256GB'), false);
    assert.strictEqual(HT.isDiyOrAutoPartsProduct('Makita DDF485Z Akkuporakone 18V'), true);
    assert.strictEqual(HT.isPetProduct('Royal Canin Medium Adult 15 kg koiranruoka'), true);

    const thomannHtml = `<!doctype html><html><head>
        <script type="application/ld+json">
        {"@type":"Product","name":"Genelec 8030 CP Dark Grey","url":"https://www.thomann.de/fi/genelec_8030_cp.htm","offers":{"price":"549.00","availability":"https://schema.org/InStock"}}
        </script></head><body><p>Thomann search results for Genelec 8030 CP</p></body></html>`;

    const offers = HT.parseDirectSearchHtmlOffers(
        thomannHtml,
        { storeName: 'Thomann', baseUrl: 'https://www.thomann.de', deliveryFee: 12, freeShipAbove: 199 },
        'Genelec 8030 CP',
        '',
        599
    );
    assert.strictEqual(offers.length, 1);
    assert.strictEqual(offers[0].store, 'Thomann');
    assert.strictEqual(offers[0].price, 549);
    assert.strictEqual(offers[0].deliveryFee, 0, 'Orders >= 199 EUR at Thomann have free FI shipping');
    assert.strictEqual(offers[0].totalPrice, 549);
    assert.strictEqual(offers[0].stockStatus, 'instock');
});

test('v11.0 Boats, Campers & Machinery: detectVehicleKind, NettiX parsers, ranking & chart UI support all 3 portals', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.nettivene.com', pathname: '/moottorivene/buster/1012345' });

    assert.strictEqual(HT.detectVehicleKind({}, 'Buster XL 2022 Yamaha 115hv', 'www.nettivene.com'), 'boat');
    assert.strictEqual(HT.detectVehicleKind({}, 'Adria Matrix 670 SL 2021', 'www.nettikaravaani.com'), 'caravan');
    assert.strictEqual(HT.detectVehicleKind({}, 'Valtra T174 Direct 2019', 'www.nettikone.com'), 'machinery');

    const nettiveneHtml = `<!doctype html><html><body>
        <div class="listingVeneCard" data-datalayer="{&quot;item_id&quot;:&quot;1012001&quot;,&quot;item_brand&quot;:&quot;Buster&quot;,&quot;item_variant&quot;:&quot;XL&quot;,&quot;item_name&quot;:&quot;Buster XL Yamaha F115&quot;,&quot;item_vehicle_price&quot;:34900,&quot;item_year_model&quot;:2022,&quot;item_seller&quot;:&quot;Turun Vene&quot;}">
            <a href="/buster/xl/1012001">Buster XL Yamaha F115</a>
            <span>2022</span><span>240 h</span><span>6,05 m</span><span>115 hv</span><span>34 900 €</span>
        </div>
        <div class="listingVeneCard" data-datalayer="{&quot;item_id&quot;:&quot;1012002&quot;,&quot;item_brand&quot;:&quot;Buster&quot;,&quot;item_variant&quot;:&quot;XL&quot;,&quot;item_name&quot;:&quot;Buster XL Yamaha F115&quot;,&quot;item_vehicle_price&quot;:31500,&quot;item_year_model&quot;:2021,&quot;item_seller&quot;:&quot;Helsinki Boat&quot;}">
            <a href="/buster/xl/1012002">Buster XL Yamaha F115</a>
            <span>2021</span><span>310 h</span><span>6,05 m</span><span>115 hv</span><span>31 500 €</span>
        </div>
        <div class="listingVeneCard" data-datalayer="{&quot;item_id&quot;:&quot;1012003&quot;,&quot;item_brand&quot;:&quot;Buster&quot;,&quot;item_variant&quot;:&quot;XL&quot;,&quot;item_name&quot;:&quot;Buster XL Yamaha F115&quot;,&quot;item_vehicle_price&quot;:38900,&quot;item_year_model&quot;:2023,&quot;item_seller&quot;:&quot;Tampere Marine&quot;}">
            <a href="/buster/xl/1012003">Buster XL Yamaha F115</a>
            <span>2023</span><span>120 h</span><span>6,05 m</span><span>115 hv</span><span>38 900 €</span>
        </div>
    </body></html>`;

    const boats = HT.parseNettiveneListingsHtml(nettiveneHtml);
    assert.strictEqual(boats.length, 3, `Expected 3 boats parsed, got ${boats.length}`);
    assert.strictEqual(boats[0].source, 'Nettivene');
    assert.strictEqual(boats[0].price, 34900);
    assert.strictEqual(boats[0].operatingHours, 240);

    const nettikoneHtml = `<!doctype html><html><head>
        <script type="application/ld+json">
        {"@type":"ItemList","itemListElement":[
            {"@type":"ListItem","item":{"@type":"Product","name":"Valtra T174 Direct 2019 4200 h","url":"https://www.nettikone.com/valtra/t174/20001","offers":{"price":"92000"}}},
            {"@type":"ListItem","item":{"@type":"Product","name":"Valtra T174 Direct 2020 3100 h","url":"https://www.nettikone.com/valtra/t174/20002","offers":{"price":"104000"}}}
        ]}
        </script></head><body></body></html>`;
    const machines = HT.parseNettikoneListingsHtml(nettikoneHtml);
    assert.strictEqual(machines.length, 2);
    assert.strictEqual(machines[0].source, 'Nettikone');
    assert.strictEqual(machines[0].price, 92000);
    assert.strictEqual(machines[0].operatingHours, 4200);

    const boatVData = { make: 'Buster', model: 'XL', year: 2022, price: 33900, vehicleKind: 'boat' };
    const ranked = HT.filterAndRankComparableVehicles(
        boats,
        boatVData,
        33900,
        'https://www.nettivene.com/moottorivene/buster/1012999'
    );
    assert.strictEqual(ranked.offers.length, 3);
    assert.strictEqual(ranked.stats.vehicleKind, 'boat');
    assert.strictEqual(ranked.stats.minPrice, 31500);
    assert.strictEqual(ranked.stats.medianPrice, 34900);

    const links = HT.buildAutomotiveMarketLinks('Buster XL', 33900, 2022);
    assert.ok(links.nettiveneUrl.includes('nettivene.com'));
    assert.ok(links.nettikaravaaniUrl.includes('nettikaravaani.com'));
    assert.ok(links.nettikoneUrl.includes('nettikone.com'));

    const chartHtml = HT.buildVehicleHistorySectionHtml(
        boatVData,
        ranked.offers,
        ranked.stats,
        33900,
        { color: '#10b981', bgSoft: 'rgba(16,185,129,0.12)', textBright: '#34d399', border: '#10b981' },
        'fi'
    );
    assert.ok(chartHtml.includes('Nettivene'), 'Boat chart must credit Nettivene source');
    assert.ok(chartHtml.includes('Tämä vene'), 'Boat chart must use localized boat noun');
});

test('v11.0 Background Price-Drop Alerts: manifest permissions, background.js syntax & HTML price extractor', () => {
    const manifest = JSON.parse(readFileSync(join(ROOT_DIR, 'extension-mv3/manifest.json'), 'utf8'));
    assert.ok(manifest.permissions.includes('alarms'), 'MV3 manifest must request alarms permission');
    assert.ok(manifest.permissions.includes('notifications'), 'MV3 manifest must request notifications permission');
    assert.ok(manifest.host_permissions.includes('https://*.amazon.se/*'), 'MV3 manifest must allow amazon.se');
    assert.ok(manifest.host_permissions.includes('https://*.mpb.com/*'), 'MV3 manifest must allow mpb.com');
    assert.ok(manifest.host_permissions.includes('https://*.thomann.de/*'), 'MV3 manifest must allow thomann.de');

    const bgCode = readFileSync(join(ROOT_DIR, 'extension-mv3/background.js'), 'utf8');
    // Verify clean syntax + test extractObservedPriceFromHtml in an isolated sandbox
    const notificationsCreated = [];
    const storageMap = new Map();
    const sandbox = {
        console,
        Map,
        Set,
        Date,
        Math,
        URL,
        Headers,
        AbortController,
        setTimeout,
        clearTimeout,
        fetch: async () => ({ ok: true, status: 200, statusText: 'OK', url: '', headers: new Headers(), text: async () => '' }),
        chrome: {
            runtime: {
                getManifest: () => ({ version: '11.0.0' }),
                onInstalled: { addListener: () => {} },
                onStartup: { addListener: () => {} },
                onMessage: { addListener: () => {} }
            },
            storage: {
                local: {
                    get: async (keys) => {
                        const out = {};
                        for (const k of (Array.isArray(keys) ? keys : [keys])) {
                            if (storageMap.has(k)) out[k] = storageMap.get(k);
                        }
                        return out;
                    },
                    set: async (obj) => {
                        for (const [k, v] of Object.entries(obj)) storageMap.set(k, v);
                    }
                }
            },
            action: { setBadgeText: async () => {}, setBadgeBackgroundColor: async () => {} },
            alarms: { create: () => {}, onAlarm: { addListener: () => {} } },
            notifications: {
                create: (id, opts) => { notificationsCreated.push({ id, opts }); },
                onClicked: { addListener: () => {} }
            },
            tabs: { create: () => {} }
        }
    };
    vm.runInNewContext(`${bgCode}\nglobalThis.__BG__ = { extractObservedPriceFromHtml, isNewerSemver };`, sandbox);
    const { extractObservedPriceFromHtml, isNewerSemver } = sandbox.__BG__;

    assert.strictEqual(extractObservedPriceFromHtml('<meta itemprop="lowPrice" content="489.90">'), 489.90);
    assert.strictEqual(extractObservedPriceFromHtml('<meta property="product:price:amount" content="1 299,00">'), 1299);
    assert.strictEqual(extractObservedPriceFromHtml('{"item_vehicle_price":"24900"}'), 24900);
    assert.strictEqual(extractObservedPriceFromHtml('<div>No price here</div>'), null);
    assert.strictEqual(isNewerSemver('11.1.0', '11.0.0'), true);
    assert.strictEqual(isNewerSemver('11.0.0', '11.0.0'), false);
});

test('v11.0.2 Regression: boats, campers & machinery preserve vehicleKind and localized labels in evaluatePriceVerdict', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.nettivene.com', pathname: '/moottorivene/buster/1012345' });
    for (const [kind, fiPlural, enPlural, fiUpper, portal] of [
        ['boat', 'veneeseen', 'boats', 'TÄMÄ VENE', 'Nettivene'],
        ['caravan', 'matkailuajoneuvoon', 'campers', 'TÄMÄ KARAVAANI', 'Nettikaravaani'],
        ['machinery', 'työkoneeseen', 'machines', 'TÄMÄ TYÖKONE', 'Nettikone']
    ]) {
        const labelsFi = HT.getVehicleKindLabels(kind, 'fi');
        assert.strictEqual(labelsFi.thisUpper, fiUpper);
        assert.strictEqual(labelsFi.portalName, portal);

        const productInfo = {
            name: 'Test Listing',
            category: 'vehicles',
            isVehicle: true,
            currentPrice: 30000,
            vehicleData: { vehicleKind: kind, year: 2022 }
        };
        const vStats = { count: 8, medianPrice: 35000, minPrice: 28000, maxPrice: 42000, vehicleKind: kind };
        const verdictFi = HT.evaluatePriceVerdict(30000, 28000, 'fi', false, null, null, null, productInfo, null, vStats);
        assert.strictEqual(verdictFi.vehicleKind, kind, `Expected vehicleKind=${kind}, got ${verdictFi.vehicleKind}`);
        assert.ok(verdictFi.theme.sublabel.includes(fiPlural), `FI sublabel should mention ${fiPlural}: ${verdictFi.theme.sublabel}`);

        const verdictEn = HT.evaluatePriceVerdict(30000, 28000, 'en', false, null, null, null, productInfo, null, vStats);
        assert.strictEqual(verdictEn.vehicleKind, kind);
        assert.ok(verdictEn.theme.sublabel.includes(enPlural), `EN sublabel should mention ${enPlural}: ${verdictEn.theme.sublabel}`);

        const emptyVerdictFi = HT.evaluatePriceVerdict(30000, null, 'fi', false, null, null, null, productInfo, null, null);
        assert.strictEqual(emptyVerdictFi.vehicleKind, kind);
        assert.ok(emptyVerdictFi.theme.sublabel.includes(labelsFi.dealersFi), `Empty FI sublabel should mention ${labelsFi.dealersFi}`);
    }
});

test('v11.0.2 Regression: content-bridge syncs authoritative cross-domain Watchlist & clears deleted items on storage.onChanged', () => {
    const bridgeCode = readFileSync(join(ROOT_DIR, 'extension-mv3/content-bridge.js'), 'utf8');
    const WATCHLIST_KEY = 'ufhpc_watchlist_items_v70';
    const localMap = new Map([[WATCHLIST_KEY, JSON.stringify([{ name: 'Stale Item A' }])]]);
    const extStore = new Map([[WATCHLIST_KEY, JSON.stringify([{ name: 'Item A' }, { name: 'Item B' }])]]);
    const changeListeners = [];

    class FakeStorage {
        getItem(k) { return localMap.has(k) ? localMap.get(k) : null; }
        setItem(k, v) { localMap.set(k, String(v)); }
        removeItem(k) { localMap.delete(k); }
    }
    const fakeLocalStorage = new FakeStorage();
    const sandbox = {
        Storage: FakeStorage,
        localStorage: fakeLocalStorage,
        chrome: {
            runtime: { lastError: null, sendMessage: () => {} },
            storage: {
                local: {
                    get: (_keys, cb) => cb(Object.fromEntries(extStore.entries())),
                    set: (obj) => { for (const [k, v] of Object.entries(obj)) extStore.set(k, v); },
                    remove: (k) => extStore.delete(k)
                },
                onChanged: { addListener: (fn) => changeListeners.push(fn) }
            }
        }
    };
    vm.runInNewContext(bridgeCode, sandbox);

    // Authoritative chrome.storage.local [A, B] must replace stale localStorage [Stale Item A]
    assert.strictEqual(localMap.get(WATCHLIST_KEY), JSON.stringify([{ name: 'Item A' }, { name: 'Item B' }]));
    assert.strictEqual(sandbox.GM_getValue(WATCHLIST_KEY, '[]'), JSON.stringify([{ name: 'Item A' }, { name: 'Item B' }]));

    // Deleting all items in popup fires storage.onChanged -> must overwrite localStorage with '[]' (no resurrection)
    for (const fn of changeListeners) {
        fn({ [WATCHLIST_KEY]: { oldValue: extStore.get(WATCHLIST_KEY), newValue: '[]' } }, 'local');
    }
    assert.strictEqual(localMap.get(WATCHLIST_KEY), '[]');
    assert.strictEqual(sandbox.GM_getValue(WATCHLIST_KEY, '[]'), '[]');
});

test('v11.0.2 Regression: background.js persists price-drop notification URLs across worker sleep and computes exact dropEur', async () => {
    const bgCode = readFileSync(join(ROOT_DIR, 'extension-mv3/background.js'), 'utf8');
    const storageMap = new Map([
        ['ufhpc_watchlist_items_v70', JSON.stringify([{
            name: 'Genelec 8030C',
            url: 'https://www.thomann.de/fi/genelec_8030_cp.htm',
            initialPrice: 500,
            lowestPrice: 560
        }])]
    ]);
    const notificationsCreated = [];
    const openedTabs = [];
    let onClickedHandler = null;

    const makeSandbox = () => ({
        console,
        Map,
        Set,
        Date,
        Math,
        URL,
        Headers,
        AbortController,
        setTimeout,
        clearTimeout,
        fetch: async () => ({
            ok: true,
            status: 200,
            statusText: 'OK',
            url: 'https://www.thomann.de/fi/genelec_8030_cp.htm',
            headers: new Headers(),
            text: async () => '<meta property="product:price:amount" content="510.00">'
        }),
        chrome: {
            runtime: {
                getManifest: () => ({ version: '11.0.2' }),
                onInstalled: { addListener: () => {} },
                onStartup: { addListener: () => {} },
                onMessage: { addListener: () => {} }
            },
            storage: {
                local: {
                    get: async (keys) => {
                        const out = {};
                        for (const k of (Array.isArray(keys) ? keys : [keys])) {
                            if (storageMap.has(k)) out[k] = storageMap.get(k);
                        }
                        return out;
                    },
                    set: async (obj) => {
                        for (const [k, v] of Object.entries(obj)) storageMap.set(k, v);
                    }
                }
            },
            action: { setBadgeText: async () => {}, setBadgeBackgroundColor: async () => {} },
            alarms: { create: () => {}, onAlarm: { addListener: () => {} } },
            notifications: {
                create: (id, opts) => { notificationsCreated.push({ id, opts }); },
                onClicked: { addListener: (fn) => { onClickedHandler = fn; } }
            },
            tabs: { create: (opts) => { openedTabs.push(opts.url); } }
        }
    });

    // Run checkWatchlistPriceDrops in worker instance #1
    const sb1 = makeSandbox();
    vm.runInNewContext(`${bgCode}\nglobalThis.__BG__ = { checkWatchlistPriceDrops };`, sb1);
    const res = await sb1.__BG__.checkWatchlistPriceDrops(true);
    assert.strictEqual(res.dropCount, 1);
    assert.strictEqual(notificationsCreated.length, 1);
    assert.ok(notificationsCreated[0].opts.title.includes('-50 €'), `Expected -50 € in title, got: ${notificationsCreated[0].opts.title}`);

    // Simulate MV3 Service Worker restart (fresh worker instance #2 with empty in-memory Map, shared storageMap)
    const sb2 = makeSandbox();
    vm.runInNewContext(bgCode, sb2);
    await onClickedHandler(notificationsCreated[0].id);
    assert.deepStrictEqual(openedTabs, ['https://www.thomann.de/fi/genelec_8030_cp.htm']);
});

test('v11.0.2 Regression: Cloudflare Worker allowlist permits all v11 Nordic/EU & NettiX hosts', () => {
    const workerCode = readFileSync(join(ROOT_DIR, 'cloudflare-worker/worker.js'), 'utf8');
    for (const host of [
        'amazon.se', 'mpb.com', 'nettivene.com', 'nettikaravaani.com', 'nettikone.com',
        'thomann.de', 'karkkainen.com', 'biltema.fi', 'bauhaus.fi', 'jula.fi', 'xxl.fi', 'mustijamirri.fi'
    ]) {
        assert.ok(workerCode.includes(`'${host}'`), `worker.js ALLOWED_HOST_SUFFIXES missing ${host}`);
    }
});

test('v11.0.3 Regression: parsePriceNumber rejects savings/discount/Omnibus/carrier-subsidy text and extracts real price from multi-line store containers', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.gigantti.fi', pathname: '/product/puhelimet/samsung-galaxy-a37/1059795' });

    // Standalone non-primary prices MUST return null across FI, SV, EN, DE
    for (const bad of [
        'SÄÄSTÄ 80 €',
        'Säästät 120,00 €',
        'LIITTYMÄALENNUS 50 €',
        'Alennus 40 €',
        'Etusi 80 €',
        'Vaihtohyvitys 150 €',
        'Norm. 379 €',
        'Normaalihinta 379,00 €',
        'Ovh. 399 €',
        'Alin 30 pv hinta 349 €',
        '30 pv alin 349 €',
        'Liittymällä alkaen 249 €',
        '-80 €',
        'Save 80 €',
        'You save 50 €',
        'Spara 500 kr',
        'Sie sparen 80 €',
        'UVP 379 €',
        'Was 379 €',
        '35,50 €/kk'
    ]) {
        assert.strictEqual(HT.parsePriceNumber(bad), null, `Expected null for non-main price "${bad}"`);
    }

    // Legitimate sale/current prices MUST still parse accurately
    assert.strictEqual(HT.parsePriceNumber('299 €'), 299);
    assert.strictEqual(HT.parsePriceNumber('Tarjoushinta 299 €'), 299);
    assert.strictEqual(HT.parsePriceNumber('Kampanjahinta 299,00 €'), 299);
    assert.strictEqual(HT.parsePriceNumber('Alennettu hinta 299 €'), 299);

    // Gigantti-style multi-line & inline price-container text MUST return 299, never 80 or 379
    assert.strictEqual(HT.parsePriceNumber('SÄÄSTÄ 80 €\n299 €\nNorm. 379 €'), 299);
    assert.strictEqual(HT.parsePriceNumber('SÄÄSTÄ 80 € 299 € Norm. 379 €'), 299);
    assert.strictEqual(HT.parsePriceNumber('Spara 500 kr\n299,90 €\nOrd. pris 349,90 €'), 299.9);
});

test('v11.0.3 Regression: extractPriceFromElement strips savings & Norm. badges inside multi-child store price containers', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.gigantti.fi', pathname: '/product/puhelimet/samsung-galaxy-a37/1059795' });

    const makeEl = (text, opts = {}) => ({
        textContent: text,
        innerText: text,
        children: opts.children || [],
        className: opts.className || '',
        parentElement: null,
        getAttribute: () => null,
        closest: (sel) => (opts.matchesExcluded ? {} : null),
        querySelector: (sel) => (opts.hasExcluded ? {} : null),
        querySelectorAll: (sel) => {
            if (sel === '*') return opts.children || [];
            return opts.excludedChildren || [];
        },
        cloneNode: () => {
            const clonedChildren = (opts.children || []).map(c => ({
                ...c,
                removed: false,
                remove() { this.removed = true; this.textContent = ''; this.innerText = ''; }
            }));
            return {
                get textContent() { return clonedChildren.filter(c => !c.removed).map(c => c.textContent).join('\n'); },
                get innerText() { return clonedChildren.filter(c => !c.removed).map(c => c.innerText).join('\n'); },
                querySelectorAll: (sel) => sel === '*' ? clonedChildren : clonedChildren.filter(c => c.isExcluded)
            };
        }
    });

    const saveBadge = makeEl('SÄÄSTÄ 80 €', { matchesExcluded: true });
    saveBadge.isExcluded = true;
    const mainPrice = makeEl('299 €');
    const normPrice = makeEl('Norm. 379 €', { matchesExcluded: true });
    normPrice.isExcluded = true;

    const container = makeEl('SÄÄSTÄ 80 €\n299 €\nNorm. 379 €', {
        children: [saveBadge, mainPrice, normPrice],
        hasExcluded: true,
        excludedChildren: [saveBadge, normPrice]
    });

    assert.strictEqual(HT.extractPriceFromElement(container), 299);
    assert.strictEqual(HT.extractPriceFromElement(saveBadge), null);
    assert.strictEqual(HT.extractPriceFromElement(normPrice), null);
});

test('v11.0.3 Regression: Samsung regional SKU base extraction, 6/128 GB query normalization & Galaxy A37 Hinta.fi scoring', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.gigantti.fi', pathname: '/product/puhelimet/samsung-galaxy-a37/1059795' });

    const codes = HT.extractModelCodes('Samsung Galaxy A37 5G SM-A376BZABEUB');
    assert.ok(codes.includes('SM-A376BZABEUB'), 'Full Samsung SKU preserved');
    assert.ok(codes.includes('SM-A376B'), `Expected Samsung base code SM-A376B in ${JSON.stringify(codes)}`);

    const concise = HT.extractConciseModelQuery('Samsung Galaxy A37 5G älypuhelin 6/128 GB (Charcoal)');
    assert.strictEqual(concise, 'Samsung Galaxy A37 128GB');

    const cand = {
        name: 'Samsung Galaxy A37 5G',
        features: '128 GB, 6,7 ", Puuhiili',
        category: 'Älypuhelimet',
        lowestPrice: 299
    };
    const score = HT.scoreSearchCandidate(cand, 'Samsung Galaxy A37 5G älypuhelin 6/128 GB (Charcoal)', 299);
    assert.ok(score >= 140, `Expected strong match score >= 140, got ${score}`);
    assert.ok(!cand.hasPriceOutlier, 'Valid 299 EUR match must not trigger price outlier veto');
    assert.ok(!cand.hasSpecConflict, '6/128 GB must match 128 GB with zero spec conflict');
});
