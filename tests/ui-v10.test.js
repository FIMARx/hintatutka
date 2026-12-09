import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadHintaTutka } from './lib/harness.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');

test('v10 UI 1: UI_ICONS provides crisp monochrome SVG icons without emojis', () => {
    const { exports: HT } = loadHintaTutka();
    const requiredKeys = [
        'star', 'starFilled', 'bell', 'columns', 'more', 'close',
        'share', 'dock', 'globe', 'sun', 'moon', 'monitor', 'refresh',
        'store', 'recycle', 'chart', 'cpu', 'car', 'truck', 'box',
        'shield', 'tag', 'trophy', 'crown', 'flame', 'check', 'alert',
        'spark', 'trash', 'pin', 'bolt', 'chevronLeft', 'chevronRight'
    ];
    for (const key of requiredKeys) {
        const svg = HT.UI_ICONS[key];
        assert.strictEqual(typeof svg, 'string', `UI_ICONS.${key} must be a string`);
        assert.ok(svg.startsWith('<svg '), `UI_ICONS.${key} must start with <svg`);
        assert.ok(svg.includes('currentColor'), `UI_ICONS.${key} must use currentColor`);
        assert.ok(svg.includes('</svg>'), `UI_ICONS.${key} must close </svg>`);
    }
});

test('v10 UI 2: getStoreBrandColor returns brand hexes for Finnish stores & deterministic HSL fallback', () => {
    const { exports: HT } = loadHintaTutka();
    assert.strictEqual(HT.getStoreBrandColor("Jimm's PC-Store"), '#f97316');
    assert.strictEqual(HT.getStoreBrandColor('Verkkokauppa.com'), '#ef4444');
    assert.strictEqual(HT.getStoreBrandColor('Gigantti'), '#2563eb');
    assert.strictEqual(HT.getStoreBrandColor('Datatronic'), '#10b981');
    const c1 = HT.getStoreBrandColor('Uusi Pikkukauppa Oy');
    const c2 = HT.getStoreBrandColor('Uusi Pikkukauppa Oy');
    assert.match(c1, /^hsl\(\d+, 65%, 56%\)$/);
    assert.strictEqual(c1, c2);
});

test('v10 UI 3: filterHistoryPointsByRange slices 30d, 90d, 1y, and all ranges accurately', () => {
    const { exports: HT } = loadHintaTutka();
    const points = [
        { rawLabel: '2024-01-01', dateStr: '1.1.24', price: 699 },
        { rawLabel: '2025-01-15', dateStr: '15.1.25', price: 649 },
        { rawLabel: '2026-01-01', dateStr: '1.1.26', price: 599 },
        { rawLabel: '2026-09-01', dateStr: '1.9.26', price: 569 },
        { rawLabel: '2026-10-15', dateStr: '15.10.26', price: 549 },
        { rawLabel: '2026-11-10', dateStr: '10.11.26', price: 529 },
        { rawLabel: '2026-11-28', dateStr: '28.11.26', price: 519 }
    ];
    assert.strictEqual(HT.filterHistoryPointsByRange(points, 'all').length, 7);
    const r1y = HT.filterHistoryPointsByRange(points, '1y');
    assert.ok(r1y.length >= 4 && r1y.length < 7, `expected 1y slice, got ${r1y.length}`);
    const r90d = HT.filterHistoryPointsByRange(points, '90d');
    assert.strictEqual(r90d.length, 4);
    const r30d = HT.filterHistoryPointsByRange(points, '30d');
    assert.strictEqual(r30d.length, 2);
    assert.strictEqual(r30d[0].rawLabel, '2026-11-10');
    assert.strictEqual(r30d[1].rawLabel, '2026-11-28');
});

test('v10 UI 4: buildDualChartSectionHtml renders Apple Stocks range pills, Y-axis, and floating tooltip', () => {
    const { exports: HT } = loadHintaTutka();
    const history = {
        points: [
            { rawLabel: '2025-06-01', dateStr: '1.6.25', fullTitle: '1.6.2025', price: 599 },
            { rawLabel: '2026-10-10', dateStr: '10.10.26', fullTitle: '10.10.2026', price: 549 },
            { rawLabel: '2026-11-10', dateStr: '10.11.26', fullTitle: '10.11.2026', price: 519 },
            { rawLabel: '2026-11-28', dateStr: '28.11.26', fullTitle: '28.11.2026', price: 529 }
        ],
        atl: { price: 519, bestStore: 'Datatronic', dateStr: '10.11.26' }
    };
    const theme = { color: '#10b981', textBright: '#34d399', bgSoft: 'rgba(16,185,129,0.12)', border: '#10b981' };
    const html = HT.buildDualChartSectionHtml(history, null, 529, 519, theme, 'fi', 'new', 'main', '90d');

    assert.ok(html.includes('id="ufhpc-chart-box-main"'));
    assert.ok(html.includes('data-range="90d"'));
    assert.ok(html.includes('data-chart-range="30d"'));
    assert.ok(html.includes('data-chart-range="90d"'));
    assert.ok(html.includes('data-chart-range="1y"'));
    assert.ok(html.includes('data-chart-range="all"'));
    assert.ok(html.includes('class="ufhpc-chart-yaxis-svg"'));
    assert.ok(html.includes('class="ufhpc-chart-xaxis-svg"'));
    assert.ok(html.includes('class="ufhpc-chart-kpis"'));
    assert.ok(html.includes('class="ufhpc-chart-change-pill'));
    assert.ok(html.includes('class="ufhpc-chart-beacon"'));
    assert.ok(html.includes('preserveAspectRatio="xMidYMid meet"'), 'SVG must preserve aspect ratio so circles stay round');
    assert.ok(html.includes('id="ufhpc-chart-tt-main"'));
    assert.ok(html.includes('<path d="M '));
    assert.ok(html.includes('<polyline'));
    assert.ok(html.includes('<circle'));
});

test('v10 UI 5: createSidebarStyles includes v10 floating glass, light mode, hero, spectrum, shimmer & popover rules', () => {
    const { exports: HT } = loadHintaTutka();
    const css = HT.createSidebarStyles();
    for (const token of [
        '--ht-bg:',
        '.ufhpc-wrapper.is-light',
        '.ufhpc-hero-card',
        '.ufhpc-spectrum-track',
        '.ufhpc-spectrum-marker',
        '.ufhpc-popover',
        '.ufhpc-theme-seg',
        '.ufhpc-store-avatar',
        '.ufhpc-store-bar',
        '.ufhpc-store-delta',
        '.ufhpc-skel',
        '@keyframes ufhpc-shimmer',
        '@keyframes ufhpc-pane-in',
        '.ufhpc-chart-tooltip',
        '.ufhpc-chart-yaxis-svg',
        '.ufhpc-kbd'
    ]) {
        assert.ok(css.includes(token), `Missing expected CSS selector/token: ${token}`);
    }
});

test('v10 UI 6: PriceCheckerSidebar renders Hero Summary Card, Spectrum Gauge, Popover, Monograms & Keycap Hint', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.jimms.fi', pathname: '/fi/Product/Show/218450/test' });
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

    const productInfo = {
        name: 'v-color 32GB Manta XSky DDR5 6000MHz CL30',
        currentPrice: 519.90,
        isUsedSite: false,
        category: 'electronics'
    };
    const comparison = {
        matchedQuery: { type: 'EAN', value: '4711658486424' },
        product: {
            title: 'v-color 32GB Manta XSky DDR5 6000MHz CL30',
            url: 'https://hinta.fi/12345',
            offers: [
                { store: 'Datatronic', price: 489.00, deliveryFee: 0, totalPrice: 489.00, stockStatus: 'instock', stockLabel: 'Varastossa', url: 'https://datatronic.fi/1' },
                { store: "Jimm's", price: 519.90, deliveryFee: 0, totalPrice: 519.90, stockStatus: 'instock', stockLabel: 'Varastossa', url: 'https://jimms.fi/1' },
                { store: 'Verkkokauppa.com', price: 569.90, deliveryFee: 4.90, totalPrice: 574.80, stockStatus: 'order', stockLabel: 'Tilattavissa', url: 'https://verkkokauppa.com/1' }
            ]
        },
        tori: { query: 'v-color 32GB DDR5', items: [], stats: null }
    };
    const verdict = HT.evaluatePriceVerdict(519.90, 489.00, 'fi', false, null, null, null, productInfo, null);

    sidebar.renderResult(productInfo, comparison, verdict);
    const html = sidebar.wrapperEl.innerHTML;

    assert.ok(html.includes('class="ufhpc-hero-card"'), 'Unified Hero Summary Card missing');
    assert.ok(html.includes('class="ufhpc-spectrum"'), 'Price Position Spectrum Gauge missing');
    assert.ok(html.includes('class="ufhpc-spectrum-marker"'), 'Spectrum marker dot missing');
    assert.ok(html.includes('id="ufhpc-more-btn"'), 'Header overflow settings button missing');
    assert.ok(html.includes('id="ufhpc-settings-popover"'), 'Settings popover missing');
    assert.ok(html.includes('data-theme-mode="auto"') && html.includes('data-theme-mode="dark"') && html.includes('data-theme-mode="light"'), 'Theme segmented toggle missing');
    assert.ok(html.includes('class="ufhpc-handle-dot"'), 'Compact floating handle status dot missing');
    assert.ok(html.includes('class="ufhpc-store-logo-tile"'), 'Store logo tile missing');
    assert.ok(html.includes('class="ufhpc-store-logo-img"'), 'Real store logo image missing');
    assert.ok(html.includes('class="ufhpc-store-logo-tile is-header"'), 'Header store logo missing');
    assert.ok(!html.includes('onerror='), 'Must not use inline onerror attributes (CSP compliance)');
    assert.ok(html.includes('class="ufhpc-store-bar"'), 'Proportional store price bar missing');
    assert.ok(html.includes('class="ufhpc-store-delta '), 'Relative store delta chip missing');
    assert.ok(html.includes('<span class="ufhpc-kbd"'), 'Search / keyboard shortcut keycap hint missing');
    assert.ok(html.includes('ufhpc-flag-ico'), 'Crisp vector circular EU/DE flags missing');
});

test('v10 UI 7: purgeLegacyCaches preserves v10 theme and chart range preferences', () => {
    const initialStorage = {
        'ufhpc_sidebar_theme_v100': 'light',
        'ufhpc_chart_range_v100': '90d',
        'ufhpc_v97_stale': 'delete-me'
    };
    const { exports: HT, storage } = loadHintaTutka({ initialStorage });
    HT.purgeLegacyCaches();
    assert.strictEqual(storage.getItem('ufhpc_sidebar_theme_v100'), 'light');
    assert.strictEqual(storage.getItem('ufhpc_chart_range_v100'), '90d');
    assert.strictEqual(storage.getItem('ufhpc_v97_stale'), null);
});

test('v10 UI 8: MV3 Popup has Quick Search, Watchlist Dashboard with delete/delta/alerts, collapsible Advanced drawer & synced version badge', () => {
    const manifest = JSON.parse(readFileSync(join(ROOT_DIR, 'extension-mv3/manifest.json'), 'utf8'));
    const popupHtml = readFileSync(join(ROOT_DIR, 'extension-mv3/popup.html'), 'utf8');
    const popupJs = readFileSync(join(ROOT_DIR, 'extension-mv3/popup.js'), 'utf8');

    assert.ok(!popupHtml.includes('MV3 v9.4'), 'Stale MV3 v9.4 badge must be removed');
    assert.ok(popupHtml.includes(`v${manifest.version}`), `Popup must display v${manifest.version}`);
    assert.ok(popupHtml.includes('id="quick-search-form"'), 'Quick Hinta.fi search bar missing');
    assert.ok(popupHtml.includes('id="quick-search-input"'), 'Quick search input missing');
    assert.ok(popupHtml.includes('<details class="adv-drawer"'), 'Collapsible Advanced drawer missing');
    for (const id of ['ver-badge', 'cache-stat', 'check-update-btn', 'update-card', 'proxy-input', 'proxy-pill', 'save-proxy-btn', 'clear-cache-btn', 'watch-list', 'watch-count', 'toggle-alerts-btn', 'check-watch-btn', 'status-msg']) {
        assert.ok(popupHtml.includes(`id="${id}"`), `Required popup element #${id} missing`);
    }
    assert.ok(popupJs.includes('quickSearchForm'), 'popup.js must wire Quick Hinta.fi Search');
    assert.ok(popupJs.includes('watch-del'), 'popup.js must support per-item watchlist deletion');
    assert.ok(popupJs.includes('watch-delta'), 'popup.js must render price delta badges');
    assert.ok(popupJs.includes('HT_CHECK_WATCHLIST'), 'popup.js must trigger background watchlist check');
    assert.ok(popupJs.includes('HT_TOGGLE_ALERTS'), 'popup.js must toggle autonomous price-drop alerts');
});

test('v10.1 UI 9: Store logo resolver maps Finnish merchants & builds CSP-safe squircle tiles with monogram fallback', () => {
    const { exports: HT } = loadHintaTutka();
    assert.strictEqual(HT.getStoreDomain('Proshop'), 'proshop.fi');
    assert.strictEqual(HT.getStoreDomain('CS MEGASTORE'), 'csmegastore.fi');
    assert.strictEqual(HT.getStoreDomain("Jimm's PC-Store"), 'jimms.fi');
    assert.strictEqual(HT.getStoreDomain('Verkkokauppa.com'), 'verkkokauppa.com');
    assert.strictEqual(HT.getStoreDomain('Unknown Shop', 'https://www.customshop.fi/item/1'), 'customshop.fi');

    const urls = HT.getStoreLogoUrls('CS MEGASTORE', 'https://hinta.fi/go/123');
    assert.strictEqual(urls.domain, 'csmegastore.fi');
    assert.ok(urls.primary.includes('csmegastore.fi'));
    assert.ok(urls.fallback.includes('csmegastore.fi'));

    const tile = HT.renderStoreLogoHtml('Proshop', 'https://www.proshop.fi/item/1', 'instock', '', 'row');
    assert.ok(tile.includes('ufhpc-store-logo-tile'));
    assert.ok(tile.includes('ufhpc-store-monogram'));
    assert.ok(tile.includes('ufhpc-store-logo-img'));
    assert.ok(tile.includes('ufhpc-stock-dot instock'));
    assert.ok(!tile.includes('onerror='));
});

test('csmegastore.fi support: matches both .fi and .com with live .v-product-details__price selector & manifest/userscript patterns', () => {
    const fi = loadHintaTutka({
        host: 'www.csmegastore.fi',
        pathname: '/i/6249828/green-cell-hp163-ht03xl-kannettavan-akku-3400-mah-hp-240-245-250-255-g7'
    }).exports;
    const com = loadHintaTutka({ host: 'www.csmegastore.com', pathname: '/i/6249828/test' }).exports;

    const detectedFi = fi.detectCurrentStore();
    assert.strictEqual(detectedFi.name, 'CS MEGASTORE');
    assert.ok(detectedFi.selectors.includes('.v-product-details__price'));
    assert.strictEqual(fi.isNonProductPath('/i/6249828/green-cell-hp163-ht03xl-kannettavan-akku-3400-mah-hp-240-245-250-255-g7', 'www.csmegastore.fi'), false);
    assert.strictEqual(com.detectCurrentStore().name, 'CS MEGASTORE');

    const userJs = readFileSync(join(ROOT_DIR, 'HintaTutka.user.js'), 'utf8');
    const manifest = JSON.parse(readFileSync(join(ROOT_DIR, 'extension-mv3/manifest.json'), 'utf8'));
    assert.ok(userJs.includes('@match        https://*.csmegastore.fi/*'));
    assert.ok(manifest.content_scripts[0].matches.includes('https://*.csmegastore.fi/*'));
});

test('v10.1 UI 10: Duotone SVG icons, vector flags, and Light Mode hover contrast safeguards', () => {
    const { exports: HT } = loadHintaTutka();
    assert.ok(HT.UI_ICONS.store.includes('fill-opacity='), 'Store icon must use duotone fill-opacity layer');
    assert.ok(HT.UI_ICONS.trophy.includes('fill-opacity='), 'Trophy icon must use duotone fill-opacity layer');
    assert.ok(HT.UI_ICONS.trendDown.includes('<svg'), 'Trend down SVG icon missing');
    assert.ok(HT.UI_FLAGS.eu.includes('ufhpc-flag-ico') && HT.UI_FLAGS.de.includes('ufhpc-flag-ico'), 'Vector EU/DE flags missing');

    const css = HT.createSidebarStyles();
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-metric-timing:hover'), 'Light mode metric-timing hover fix missing');
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-btn.is-secondary:hover'), 'Light mode secondary button hover fix missing');
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-eu-hub-btn:hover'), 'Light mode EU hub button hover fix missing');
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-search-btn:hover'), 'Light mode search button hover fix missing');
    assert.ok(css.includes('.ufhpc-spectrum-track.is-narrow-good'), 'Narrow-spread harmonious green spectrum track missing');
    assert.ok(css.includes('.ufhpc-tab-pane > *') && css.includes('min-height: 46px;'), 'Store row non-shrinking spacing safeguard missing');
});

test('v10.3 UI 11: Monotone smooth cubic curve, date localization, Light Mode update banner & EU delta contrast fixes', () => {
    const { exports: HT } = loadHintaTutka();
    const path = HT.buildMonotoneSmoothPath([
        { x: 6, y: 80 },
        { x: 100, y: 40 },
        { x: 200, y: 65 },
        { x: 286, y: 20 }
    ]);
    assert.ok(path.startsWith('M 6 80 C '), `Expected smooth cubic Bézier path, got: ${path}`);
    assert.ok(path.includes('286 20'), 'Smooth path must end at final point');
    assert.strictEqual(HT.localizeChartDateLabel('Nyt / Now', 'fi'), 'Nyt');
    assert.strictEqual(HT.localizeChartDateLabel('Nyt / Now', 'en'), 'Now');

    const css = HT.createSidebarStyles();
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-update-banner.is-pending'), 'Light Mode pending update banner contrast fix missing');
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-update-banner-title'), 'Light Mode update banner title contrast fix missing');
    assert.ok(css.includes('.ufhpc-wrapper.is-light .ufhpc-eu-delta'), 'Light Mode EU delta badge contrast fix missing');
    assert.ok(css.includes('.ufhpc-store-ext'), 'Hover-reveal external link arrow styling missing');
});

test('v10.4 UI 12: Zero-emoji UI chrome, severity color-coded store deltas, single-star watchlist, frosted tooltips & Firefox scrollbars', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.proshop.fi', pathname: '/Naytto/ASUS-ROG/3300001' });
    const emojiRe = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u;

    for (const lang of ['fi', 'en']) {
        const dict = HT.I18N[lang];
        for (const [k, v] of Object.entries(dict)) {
            if (typeof v === 'string') {
                assert.strictEqual(emojiRe.test(v), false, `I18N.${lang}.${k} must not contain emojis (got: ${v})`);
            }
        }
    }

    const sidebar = new HT.PriceCheckerSidebar();
    sidebar.isCollapsed = false;
    sidebar.showWatchlistDrawer = true;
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

    const productInfo = { name: 'ASUS ROG Strix OLED XG27AQDMGR', currentPrice: 399, isUsedSite: false, category: 'electronics' };
    const comparison = {
        matchedQuery: { type: 'EAN', value: '4711387000000' },
        product: {
            title: 'ASUS ROG Strix OLED XG27AQDMGR',
            url: 'https://hinta.fi/999999',
            offers: [
                { store: 'Proshop', price: 399.00, deliveryFee: 0, totalPrice: 399.00, stockStatus: 'instock', stockLabel: 'Varastossa', url: 'https://proshop.fi/1' },
                { store: 'StoreMild', price: 420.00, deliveryFee: 0, totalPrice: 420.00, stockStatus: 'instock', stockLabel: 'Varastossa', url: 'https://a.fi/1' },
                { store: 'StoreMid', price: 460.00, deliveryFee: 0, totalPrice: 460.00, stockStatus: 'instock', stockLabel: 'Varastossa', url: 'https://b.fi/1' },
                { store: 'StoreHigh', price: 566.50, deliveryFee: 4.90, totalPrice: 571.40, stockStatus: 'order', stockLabel: 'Tilattavissa', url: 'https://c.fi/1' }
            ]
        },
        tori: { query: 'ASUS ROG Strix OLED', items: [], stats: null }
    };
    const verdict = HT.evaluatePriceVerdict(399, 399, 'fi', false, null, null, null, productInfo, null);
    sidebar.renderResult(productInfo, comparison, verdict);
    const html = sidebar.wrapperEl.innerHTML;

    assert.ok(html.includes('ufhpc-store-delta is-delta-mild'), 'Mild (<10%) amber delta class missing');
    assert.ok(html.includes('ufhpc-store-delta is-delta-mid'), 'Medium (10-25%) orange delta class missing');
    assert.ok(html.includes('ufhpc-store-delta is-delta-high'), 'High (>=25%) rose/red delta class missing');
    assert.ok(html.includes('data-tip="Vertaa"'), 'Clean instant frosted Compare tooltip missing');
    assert.ok(!html.includes('⚔️'), 'Sword emoji must not appear in Compare tooltip');
    assert.ok(!html.includes('📋'), 'Clipboard emoji must not appear in Settings popover');
    assert.ok(!html.includes('⭐'), 'Star emoji must not duplicate SVG star in Watchlist drawer');

    const css = HT.createSidebarStyles();
    for (const token of [
        '.ufhpc-store-delta.is-delta-mild',
        '.ufhpc-store-delta.is-delta-mid',
        '.ufhpc-store-delta.is-delta-high',
        '.ufhpc-wrapper.is-light .ufhpc-store-delta.is-delta-high',
        '.ufhpc-icon-btn[data-tip]::after',
        '.ufhpc-wrapper.is-light .ufhpc-theme-opt.is-active',
        '.ufhpc-wrapper.is-light .ufhpc-watchlist-header',
        'scrollbar-width: thin;'
    ]) {
        assert.ok(css.includes(token), `Missing expected v10.4 CSS token: ${token}`);
    }
});

test('v11.0.1 UI 13: PC hardware components render distinct role-specific SVG icons & hero pill prevents mid-letter clipping', () => {
    const { exports: HT } = loadHintaTutka({ host: 'www.jimms.fi', pathname: '/fi/Product/Show/218450/test' });
    const roles = ['cpu', 'mobo', 'gpu', 'ram', 'storage', 'cooler', 'case', 'psu', 'os', 'part'];
    const icons = new Set();
    for (const r of roles) {
        const svg = HT.getComponentRoleIcon(r);
        assert.ok(svg.startsWith('<svg ') && svg.includes('</svg>'), `Role ${r} must return valid SVG`);
        icons.add(svg);
    }
    assert.strictEqual(icons.size, roles.length, 'Every PC hardware component role must have a unique SVG icon');

    const bundleHtml = HT.buildBundleBreakdownHtml({
        isPcBuild: true,
        marketDiyTotal: 1138.64,
        components: [
            { roleKey: 'cpu', roleLabel: 'Prosessori', name: 'AMD Ryzen 5 5500', cleanQuery: 'AMD Ryzen 5 5500', marketLowest: 93.90 },
            { roleKey: 'mobo', roleLabel: 'Emolevy', name: 'AMD A520', cleanQuery: 'A520', marketLowest: 69.22 },
            { roleKey: 'gpu', roleLabel: 'Näytönohjain', name: 'NVIDIA GeForce RTX 5050', cleanQuery: 'RTX 5050', marketLowest: 419.80 },
            { roleKey: 'ram', roleLabel: 'Keskusmuisti', name: '16 GB DDR4 3200 MHz', cleanQuery: '16GB DDR4', marketLowest: 109.50 },
            { roleKey: 'storage', roleLabel: 'Massamuisti', name: '1 TB NVMe SSD', cleanQuery: '1TB NVMe', marketLowest: 119.90 }
        ]
    }, { currentPrice: 1199.00 }, HT.I18N.fi, 'fi');

    assert.ok(bundleHtml.includes('is-role-cpu') && bundleHtml.includes('is-role-mobo') && bundleHtml.includes('is-role-gpu') && bundleHtml.includes('is-role-ram') && bundleHtml.includes('is-role-storage'));
    assert.ok(bundleHtml.includes(HT.UI_ICONS.mobo), 'Emolevy card must use distinct mobo SVG icon');
    assert.ok(bundleHtml.includes(HT.UI_ICONS.gpu), 'Näytönohjain card must use distinct gpu SVG icon');
    assert.ok(bundleHtml.includes(HT.UI_ICONS.ram), 'Keskusmuisti card must use distinct ram SVG icon');
    assert.ok(bundleHtml.includes(HT.UI_ICONS.storage), 'Massamuisti card must use distinct storage SVG icon');
    assert.ok(HT.createSidebarStyles().includes('.ufhpc-hero-pill-text'), 'Hero pill text overflow wrapper CSS missing');
});
