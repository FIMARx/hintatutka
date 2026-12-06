/**
 * HintaTutka v10.5 — Decoupled Serverless Edge Proxy & Entity Resolution Hub (Cloudflare Worker)
 *
 * Features:
 * 1. Masks individual user IPs behind Cloudflare's global edge network (prevents per-user 429 / WAF blocks).
 * 2. True Micro-Caching with Stale-While-Revalidate (SWR):
 *    - Serves instantaneous 0ms cached responses.
 *    - Revalidates stale entries silently in background via ctx.waitUntil.
 *    - Store-specific cache profiles (volatile second-hand vs retail).
 * 3. 3-Tier Product Entity Verification (/verify-match) & Open Icecat GTIN Lookup (/icecat):
 *    - Tier 1 (0ms): Deterministic GTIN/EAN + Hard-Conflict Attribute Matrix (SO-DIMM vs UDIMM, DDR4 vs DDR5, 1x32 vs 2x16, 2230 vs 2280, Wi-Fi vs Cellular, runko vs kit, wired vs wireless, brand conflict).
 *    - Tier 2: Open Icecat live GTIN spec grounding (7-day edge cache).
 *    - Tier 3: Optional Cloudflare Workers AI semantic judge for gray-zone non-EAN pairs (24h edge cache).
 * 4. Holt-Winters Triple Exponential Smoothing endpoint (/forecast) at the edge.
 * 5. Strict domain allowlist & header sanitization (prevents SSRF / open-proxy abuse).
 * 6. Serves hot-patchable selectors.json from /selectors with SWR caching.
 * 7. Live telemetry download badge at /stats-card.svg.
 */

const SELECTORS_UPSTREAM_URL = 'https://raw.githubusercontent.com/FIMARx/hintatutka/main/selectors.json';
const ICECAT_API_BASE = 'https://live.icecat.biz/api?UserName=openIcecat-live&Language=en&GTIN=';
const DEFAULT_AI_MODEL = '@cf/meta/llama-3.1-8b-instruct-fast';

const ALLOWED_HOST_SUFFIXES = [
    'hinta.fi',
    'hintaseuranta.fi',
    'tori.fi',
    'vinted.fi',
    'huuto.net',
    'amazon.de',
    'geizhals.eu',
    'idealo.de',
    'prisma.fi',
    'k-rauta.fi',
    'motonet.fi',
    'puuilo.fi',
    'clasohlson.com',
    'tokmanni.fi',
    'algolia.net',
    'ksearchnet.com',
    'cdtapps.com',
    'ruohonjuuri.fi',
    'budgetsport.fi',
    'partioaitta.fi',
    'haglofs.com',
    'duckduckgo.com',
    'live.icecat.biz',
    'rajalacamera.fi',
    'fotonordic.fi',
    'kameraliike.fi',
    'fotomonza.com',
    'scandinavianphoto.fi',
    'jaskamerakauppa.fi',
    'telefoto.fi',
    'kamerastore.com',
    'autotie.fi',
    'autotalli.com',
    'nettimoto.com',
    'nettivene.com',
    'nettikaravaani.com',
    'nettikone.com',
    'amazon.se',
    'mpb.com',
    'thomann.de',
    'karkkainen.com',
    'biltema.fi',
    'bauhaus.fi',
    'jula.fi',
    'xxl.fi',
    'mustijamirri.fi'
];

const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Accept, Accept-Language, Content-Type',
    'Access-Control-Expose-Headers': 'X-Final-Url, X-HT-Cache-Status, X-HT-Cache-Age'
};

function getStoreCachePolicy(hostname) {
    const h = String(hostname || '').toLowerCase();
    if (h.includes('tori.fi') || h.includes('vinted.fi') || h.includes('huuto.net')) {
        // High-volatility second-hand listings: 3 min fresh, 15 min SWR
        return { maxAge: 180, swr: 900, category: 'peer_to_peer' };
    }
    // Standard retail stores & aggregators: 10 min fresh, 1 hour SWR
    return { maxAge: 600, swr: 3600, category: 'retail' };
}

function isAllowedUpstreamHost(hostname) {
    const h = String(hostname || '').toLowerCase().trim();
    if (!h || h === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes(':')) {
        return false;
    }
    return ALLOWED_HOST_SUFFIXES.some(suffix => h === suffix || h.endsWith(`.${suffix}`));
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            ...CORS_HEADERS,
            ...extraHeaders
        }
    });
}

// Holt-Winters Triple Exponential Smoothing Model for Edge Forecasts
export function calculateHoltWintersForecast(prices, seasonalPeriod = 4, alpha = 0.25, beta = 0.15, gamma = 0.35, forecastHorizon = 1) {
    if (!Array.isArray(prices) || prices.length < 3) return null;
    const cleanPrices = prices.filter(p => Number.isFinite(p) && p > 0);
    const n = cleanPrices.length;
    if (n < 3) return null;
    const m = Math.min(seasonalPeriod, Math.max(2, Math.floor(n / 2)));
    let L = cleanPrices[0];
    let b = (cleanPrices[Math.min(m, n - 1)] - cleanPrices[0]) / Math.max(1, m);
    const s = new Array(m).fill(1.0);
    if (n >= m * 2) {
        for (let i = 0; i < m; i++) {
            const avg = (cleanPrices[i] + cleanPrices[i + m]) / 2;
            s[i] = (L > 0) ? (avg / L) : 1.0;
        }
    }
    for (let t = 0; t < n; t++) {
        const y = cleanPrices[t];
        const sIdx = t % m;
        const prevL = L;
        const prevB = b;
        const sFactor = Math.max(0.5, Math.min(1.5, s[sIdx]));
        L = alpha * (y / sFactor) + (1 - alpha) * (prevL + prevB);
        b = beta * (L - prevL) + (1 - beta) * prevB;
        s[sIdx] = gamma * (y / Math.max(1, L)) + (1 - gamma) * sFactor;
    }
    const h = Math.max(1, forecastHorizon);
    const sFutureIdx = (n - 1 + h) % m;
    const futureSeasonal = Math.max(0.65, Math.min(1.35, s[sFutureIdx]));
    const forecastedPrice = Math.max(1, (L + h * b) * futureSeasonal);
    const trendPct = (L > 0) ? ((b * h) / L) * 100 : 0;
    return {
        baselineLevel: Math.round(L * 100) / 100,
        trendPerInterval: Math.round(b * 100) / 100,
        trendPct: Math.round(trendPct * 10) / 10,
        seasonalIndices: s.map(x => Math.round(x * 100) / 100),
        forecastedPrice: Math.round(forecastedPrice * 100) / 100,
        trendDir: trendPct <= -2.0 ? 'falling' : (trendPct >= 2.0 ? 'rising' : 'stable')
    };
}

// =========================================================================
// 3-TIER PRODUCT ENTITY RESOLUTION (DETERMINISTIC + OPEN ICECAT + WORKERS AI)
// =========================================================================
const EDGE_BRAND_ALIASES = [
    ['apple', /\b(?:apple|iphone|ipad|macbook|airpods)\b/i],
    ['samsung', /\b(?:samsung|galaxy)\b/i],
    ['google', /\b(?:google|pixel\s*(?:\d|fold|watch|buds|tablet))\b/i],
    ['sony', /\b(?:sony|xperia|bravia|playstation|ps[45]\b)\b/i],
    ['lg', /\blg\b/i],
    ['asus', /\b(?:asus|rog\b|tuf\s*gaming|zenbook|vivobook)\b/i],
    ['msi', /\bmsi\b/i],
    ['gigabyte', /\b(?:gigabyte|aorus)\b/i],
    ['asrock', /\basrock\b/i],
    ['kingston', /\b(?:kingston|fury\s*(?:beast|impact|renegade))\b/i],
    ['corsair', /\b(?:corsair|vengeance|dominator)\b/i],
    ['crucial', /\b(?:crucial|ballistix)\b/i],
    ['g.skill', /\b(?:g\.?skill|trident\s*z|ripjaws|flare\s*x)\b/i],
    ['patriot', /\b(?:patriot|viper\s*venom)\b/i],
    ['adata', /\b(?:adata|xpg)\b/i],
    ['teamgroup', /\b(?:teamgroup|team\s*group|t-force)\b/i],
    ['wd', /\b(?:western\s*digital|wd\s*(?:black|blue|red|green)|wd_black)\b/i],
    ['sandisk', /\bsandisk\b/i],
    ['seagate', /\bseagate\b/i],
    ['kioxia', /\bkioxia\b/i],
    ['lexar', /\blexar\b/i],
    ['logitech', /\blogitech\b/i],
    ['razer', /\brazer\b/i],
    ['steelseries', /\bsteelseries\b/i],
    ['bose', /\bbose\b/i],
    ['jbl', /\bjbl\b/i],
    ['sennheiser', /\bsennheiser\b/i],
    ['lenovo', /\b(?:lenovo|thinkpad|ideapad|legion)\b/i],
    ['hp', /\b(?:hp|hewlett-packard|elitebook|probook|victus|omen)\b/i],
    ['dell', /\b(?:dell|alienware|xps\s*\d)\b/i],
    ['acer', /\b(?:acer|predator)\b/i],
    ['oneplus', /\boneplus\b/i],
    ['xiaomi', /\b(?:xiaomi|redmi|poco)\b/i],
    ['honor', /\bhonor\b/i],
    ['motorola', /\b(?:motorola|moto\s*[ge]|razr)\b/i],
    ['garmin', /\bgarmin\b/i],
    ['dji', /\bdji\b/i],
    ['gopro', /\bgopro\b/i],
    ['insta360', /\binsta360\b/i],
    ['canon', /\bcanon\b/i],
    ['nikon', /\b(?:nikon|nikkor)\b/i],
    ['fujifilm', /\b(?:fujifilm|fuji\s*(?:x|gfx))\b/i],
    ['panasonic', /\b(?:panasonic|lumix)\b/i],
    ['om system', /\b(?:om\s*system|olympus|m\.?zuiko)\b/i],
    ['leica', /\bleica\b/i],
    ['hasselblad', /\bhasselblad\b/i],
    ['pentax', /\b(?:pentax|ricoh)\b/i],
    ['sigma', /\bsigma\b/i],
    ['tamron', /\btamron\b/i],
    ['samyang', /\b(?:samyang|rokinon)\b/i],
    ['viltrox', /\bviltrox\b/i],
    ['laowa', /\b(?:laowa|venus\s*optics)\b/i],
    ['zeiss', /\bzeiss\b/i],
    ['voigtlander', /\bvoigtl[äa]nder\b/i],
    ['tokina', /\btokina\b/i],
    ['sirui', /\bsirui\b/i],
    ['nintendo', /\bnintendo\b/i],
    ['xbox', /\bxbox\b/i],
    ['tefal', /\btefal\b/i],
    ['nilfisk', /\bnilfisk\b/i],
    ['lego', /\blego\b/i],
    ['dyson', /\bdyson\b/i],
    ['roborock', /\broborock\b/i],
    ['philips', /\b(?:philips|sonicare|hue)\b/i],
    ['braun', /\bbraun\b/i],
    ['oral-b', /\boral-?b\b/i],
    ['electrolux', /\belectrolux\b/i],
    ['bosch', /\bbosch\b/i],
    ['siemens', /\bsiemens\b/i],
    ['miele', /\bmiele\b/i],
    ['ryobi', /\bryobi\b/i],
    ['makita', /\bmakita\b/i],
    ['dewalt', /\bdewalt\b/i],
    ['milwaukee', /\bmilwaukee\b/i],
    ['einhell', /\beinhell\b/i],
    ['karcher', /\bk[äa]rcher\b/i],
    ['fiskars', /\bfiskars\b/i],
    ['weber', /\bweber\b/i],
    ['moccamaster', /\bmoccamaster\b/i],
    ['green cell', /\bgreen\s*cell\b/i]
];

function normalizeEdgeEan(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 14) return '';
    return /^0\d{13}$/.test(digits) ? digits.slice(1) : digits;
}

function extractEdgeBrands(text) {
    const s = String(text || '');
    const set = new Set();
    for (const [name, rx] of EDGE_BRAND_ALIASES) {
        if (rx.test(s)) set.add(name);
    }
    return set;
}

function extractEdgeHighEntropyMpns(text) {
    const tokens = String(text || '').toUpperCase().match(/(?<![A-Z0-9ÄÖÅÜ])[A-Z0-9ÄÖÅÜ][A-Z0-9ÄÖÅÜ/-]{4,24}(?![A-Z0-9ÄÖÅÜ])/g) || [];
    const nonMpn = /^(?:\d+[-/]?IN[-/]?\d+|\d+(?:IN\d+)?-[A-Z]{2,}|(?:LP)?DDR[345]X?[-/]?\d{4}|\d+[X×]\d+(?:[.,]\d+)?(?:GB|GT|TB|TT|MB|MM|CM|M|ML|L|G|KG|W|V|AH|MAH|KPL|PACK|PCS)?|\d+(?:GB|GT|TB|TT|MB|MHZ|GHZ|W|V|MAH|MM|CM|ML|KG|PACK|KPL)|DDR[345]|GDDR\dX?|PCIE?\d|WIFI\d[A-Z]?|HDMI\d|USB\d|1080P|1440P|2160P|4K\d{2,3}|CL\d{2})$/;
    const out = new Set();
    for (const raw of tokens) {
        const clean = raw.replace(/^[-/]+|[-/]+$/g, '');
        if (/[ÄÖÅÜ]/.test(clean) || nonMpn.test(clean)) continue;
        const alnum = clean.replace(/[^A-Z0-9]/g, '');
        const letters = (alnum.match(/[A-Z]/g) || []).length;
        const digits = (alnum.match(/\d/g) || []).length;
        if (alnum.length >= 6 && letters >= 2 && digits >= 2) {
            out.add(clean);
        }
    }
    return out;
}

function extractEdgeSpecs(rawText) {
    const s = String(rawText || '').toLowerCase()
        .replace(/\b(\d+)\s*gt\b/gi, '$1gb')
        .replace(/\b(\d+)\s*tt\b/gi, '$1tb');
    const ramGenM = s.match(/\b(lpddr[45]x?|ddr[345])\b/i);
    const ramGen = ramGenM ? ramGenM[1].replace(/x$/, '') : null;
    let ramForm = null;
    if (/\b(?:so-?dimm|sodimm|262-?pin|260-?pin|laptop\s*(?:memory|ram)|kannettavan\s*(?:keskus)?muisti)\b/i.test(s)) ramForm = 'sodimm';
    else if (/\bcudimm\b/i.test(s)) ramForm = 'cudimm';
    else if (/\b(?:r-?dimm|lr-?dimm|registered\s*ecc|ecc\s*rdimm)\b/i.test(s)) ramForm = 'rdimm';
    else if (/\b(?:u-?dimm|udimm|288-?pin|desktop\s*(?:memory|ram)|pöytäkoneen\s*(?:keskus)?muisti)\b/i.test(s)) ramForm = 'udimm';
    const isRam = Boolean(ramGen || ramForm) || /\b(?:dimm|keskusmuisti|muistikampa|fury\s+(?:beast|impact)|vengeance|ripjaws|trident\s*z|viper\s*venom)\b/i.test(s);
    const kitM = s.match(/\b([1248])\s*[x×*]\s*(\d{1,3})\s*gb\b/i);
    const ramKit = kitM ? `${kitM[1]}x${kitM[2]}gb` : null;

    const isSsd = /\b(?:ssd|nvme|m\.?2|massamuisti)\b/i.test(s);
    let ssdForm = null;
    if (isSsd) {
        if (/\b2230\b/.test(s)) ssdForm = '2230';
        else if (/\b2242\b/.test(s)) ssdForm = '2242';
        else if (/\b2280\b/.test(s)) ssdForm = '2280';
        else if (/\b(?:2[.,]5["”']?\s*sata|sata\s*(?:iii|3))\b/i.test(s) && !/\b(?:m\.?2|nvme)\b/i.test(s)) ssdForm = 'sata25';
    }
    const ssdPcieM = isSsd ? s.match(/\b(?:pcie?\s*(?:gen\s*)?([345])(?:\.0)?|gen\s*([345])\b)/i) : null;
    const ssdPcie = ssdPcieM ? (ssdPcieM[1] || ssdPcieM[2]) : null;
    const ssdHeatsink = isSsd && /\b(?:heatsink|jäähdytyssiil\w*)\b/i.test(s);

    const isTabletWatch = /\b(?:ipad|galaxy\s*tab|tabletti|tablet|apple\s*watch|galaxy\s*watch|älykello)\b/i.test(s);
    const isCellular = isTabletWatch && /\b(?:cellular|lte|5g|4g|esim)\b/i.test(s);
    const isBareTool = /\b(?:runko|runkoversio|ilman\s+akkua|solo|bare\s*tool|body\s*only)\b/i.test(s);
    const isBatteryKit = /\b(?:sis\.?\s*(?:akku|laturi)|akku\s*(?:ja|\+)\s*laturi|with\s+battery|\d\s*[x×]\s*\d(?:[.,]\d)?\s*ah|laturilla|akulla)\b/i.test(s);
    const isPeripheral = /\b(?:hiiri|pelihiiri|mouse|näppäimistö|keyboard|kuulokkeet|headset|headphones)\b/i.test(s);
    const isWireless = /\b(?:wireless|langaton|lightspeed|slipstream|hyperspeed|bluetooth)\b/i.test(s);
    const isWired = /\b(?:wired|langallinen)\b/i.test(s);
    const isRefurb = /\b(?:kunnostettu|tehdaskunnostettu|refurbished|renewed|b-?stock|asiakaspalautus|outlet|demolaite)\b/i.test(s);

    const storageSet = new Set();
    const kitNorm = s.replace(/\b(\d{1,2})\s*[x×*]\s*(\d{1,3})\s*(gb|tb)\b/gi, (_, c, sz, u) => ` ${parseInt(c, 10) * parseInt(sz, 10)}${u} `);
    for (const m of kitNorm.matchAll(/\b(\d{1,4})\s*(gb|tb)\b/gi)) {
        const n = parseInt(m[1], 10);
        const u = m[2].toLowerCase();
        if (u === 'gb' && (n === 1000 || n === 1024)) storageSet.add('1tb');
        else if (u === 'gb' && (n === 2000 || n === 2048)) storageSet.add('2tb');
        else if ((u === 'gb' && n >= 2 && n <= 4096) || (u === 'tb' && n >= 1 && n <= 32)) storageSet.add(`${n}${u}`);
    }

    return {
        brands: extractEdgeBrands(s),
        mpns: extractEdgeHighEntropyMpns(rawText),
        ramGen, ramForm, isRam, ramKit,
        isSsd, ssdForm, ssdPcie, ssdHeatsink,
        isTabletWatch, isCellular,
        isBareTool, isBatteryKit,
        isPeripheral, isWireless, isWired,
        isRefurb, storageSet
    };
}

export function evaluateEdgeHardConflicts(source, candidate) {
    const srcText = `${source?.brand || ''} ${source?.title || ''} ${source?.mpn || ''} ${source?.specsText || ''}`.trim();
    const candText = `${candidate?.brand || ''} ${candidate?.title || ''} ${candidate?.mpn || ''} ${candidate?.specsText || ''}`.trim();
    const srcEan = normalizeEdgeEan(source?.ean);
    const candEan = normalizeEdgeEan(candidate?.ean);

    if (srcEan && candEan && srcEan.padStart(14, '0') === candEan.padStart(14, '0')) {
        return { decided: true, sameProduct: true, confidence: 0.99, tier: 'ean_exact', reason: 'Exact GTIN/EAN barcode match' };
    }

    const t = extractEdgeSpecs(srcText);
    const c = extractEdgeSpecs(candText);
    const sharedMpn = [...t.mpns].find(m => c.mpns.has(m)) || null;

    if (t.brands.size > 0 && c.brands.size > 0 && ![...t.brands].some(b => c.brands.has(b))) {
        return { decided: true, sameProduct: false, confidence: 0.98, tier: 'spec_veto', reason: `Brand mismatch (${[...t.brands].join('/')} vs ${[...c.brands].join('/')})` };
    }
    if (!t.isRefurb && c.isRefurb) {
        return { decided: true, sameProduct: false, confidence: 0.95, tier: 'spec_veto', reason: 'Refurbished/outlet candidate vs new target' };
    }
    if (t.ramGen && c.ramGen && t.ramGen !== c.ramGen) {
        return { decided: true, sameProduct: false, confidence: 0.98, tier: 'spec_veto', reason: `RAM generation mismatch (${t.ramGen} vs ${c.ramGen})` };
    }
    if (t.ramForm && c.ramForm && t.ramForm !== c.ramForm) {
        return { decided: true, sameProduct: false, confidence: 0.98, tier: 'spec_veto', reason: `RAM form factor mismatch (${t.ramForm} vs ${c.ramForm})` };
    }
    if (!sharedMpn && (t.isRam || c.isRam)) {
        const special = new Set(['sodimm', 'rdimm', 'cudimm']);
        if ((t.ramForm && special.has(t.ramForm) && c.ramForm !== t.ramForm) ||
            (c.ramForm && special.has(c.ramForm) && t.ramForm !== c.ramForm)) {
            return { decided: true, sameProduct: false, confidence: 0.96, tier: 'spec_veto', reason: 'SO-DIMM/RDIMM/CUDIMM laptop/server RAM vs standard desktop DIMM' };
        }
    }
    if (t.ramKit && c.ramKit && t.ramKit !== c.ramKit) {
        return { decided: true, sameProduct: false, confidence: 0.96, tier: 'spec_veto', reason: `RAM stick layout mismatch (${t.ramKit} vs ${c.ramKit})` };
    }
    if (t.storageSet.size > 0 && c.storageSet.size > 0 && ![...t.storageSet].some(v => c.storageSet.has(v))) {
        return { decided: true, sameProduct: false, confidence: 0.96, tier: 'spec_veto', reason: `Capacity mismatch (${[...t.storageSet].join('/')} vs ${[...c.storageSet].join('/')})` };
    }
    if (t.ssdForm && c.ssdForm && t.ssdForm !== c.ssdForm) {
        return { decided: true, sameProduct: false, confidence: 0.97, tier: 'spec_veto', reason: `SSD form factor mismatch (${t.ssdForm} vs ${c.ssdForm})` };
    }
    if (!sharedMpn && t.isSsd && c.isSsd && ((t.ssdForm === '2230') !== (c.ssdForm === '2230') || (t.ssdForm === 'sata25') !== (c.ssdForm === 'sata25'))) {
        return { decided: true, sameProduct: false, confidence: 0.95, tier: 'spec_veto', reason: 'SSD form factor mismatch (M.2 2230 / SATA vs standard M.2 2280)' };
    }
    if (!sharedMpn && t.ssdPcie && c.ssdPcie && t.ssdPcie !== c.ssdPcie) {
        return { decided: true, sameProduct: false, confidence: 0.94, tier: 'spec_veto', reason: `SSD PCIe Gen mismatch (Gen${t.ssdPcie} vs Gen${c.ssdPcie})` };
    }
    if (!sharedMpn && t.isSsd && c.isSsd && t.ssdHeatsink !== c.ssdHeatsink) {
        return { decided: true, sameProduct: false, confidence: 0.90, tier: 'spec_veto', reason: 'SSD heatsink vs non-heatsink variant' };
    }
    if (!sharedMpn && (t.isTabletWatch || c.isTabletWatch) && t.isCellular !== c.isCellular) {
        return { decided: true, sameProduct: false, confidence: 0.95, tier: 'spec_veto', reason: 'Wi-Fi-only vs Cellular/5G device variant' };
    }
    if ((t.isBareTool && c.isBatteryKit) || (t.isBatteryKit && c.isBareTool)) {
        return { decided: true, sameProduct: false, confidence: 0.96, tier: 'spec_veto', reason: 'Power tool bare unit (runko) vs battery/charger kit' };
    }
    if (!sharedMpn && ((t.isWireless && c.isWired) || (t.isWired && c.isWireless) || ((t.isPeripheral || c.isPeripheral) && t.isWireless !== c.isWireless))) {
        return { decided: true, sameProduct: false, confidence: 0.93, tier: 'spec_veto', reason: 'Wired vs wireless peripheral mismatch' };
    }
    if (sharedMpn && !(srcEan && candEan && srcEan !== candEan)) {
        return { decided: true, sameProduct: true, confidence: 0.95, tier: 'mpn_exact', reason: `Exact high-entropy MPN match (${sharedMpn})` };
    }
    return { decided: false, sameProduct: null, confidence: 0, tier: 'gray_zone', reason: 'Needs enrichment or semantic verification' };
}

export function parseIcecatProduct(rawJson, ean = '') {
    const data = rawJson?.data;
    const general = data?.GeneralInfo;
    if (!general || !general.Title) {
        return { found: false, ean };
    }
    const specs = {};
    const specParts = [];
    for (const group of (data?.FeaturesGroups || [])) {
        for (const feat of (group?.Features || [])) {
            const fName = feat?.Feature?.Name?.Value;
            const fVal = feat?.PresentationValue || feat?.Value;
            if (fName && fVal) {
                if (/form\s*factor|memory\s*type|internal\s*memory|memory\s*layout|ssd\s*form|interface|connectivity|product\s*type/i.test(fName)) {
                    specs[fName] = String(fVal);
                    specParts.push(`${fName}: ${fVal}`);
                }
            }
        }
    }
    return {
        found: true,
        ean: normalizeEdgeEan(ean),
        brand: general.Brand || '',
        title: general.Title || '',
        mpn: general.BrandPartCode || '',
        category: general.Category?.Name?.Value || '',
        specs,
        specsText: specParts.slice(0, 12).join(' ')
    };
}

async function lookupIcecatByEan(ean, cache, fetchImpl = fetch) {
    const cleanEan = normalizeEdgeEan(ean);
    if (!cleanEan || cleanEan.length < 8) return { found: false, ean: cleanEan };
    const cacheKey = new Request(`https://hintatutka-edge.local/icecat-v105?ean=${cleanEan}`, { method: 'GET' });
    if (cache) {
        const hit = await cache.match(cacheKey);
        if (hit) {
            try { return await hit.json(); } catch (_) {}
        }
    }
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2800);
        const res = await fetchImpl(`${ICECAT_API_BASE}${encodeURIComponent(cleanEan)}`, {
            headers: { 'Accept': 'application/json', 'User-Agent': 'HintaTutka-Edge-Worker/10.5' },
            signal: controller.signal
        }).finally(() => clearTimeout(timer));
        if (!res.ok) return { found: false, ean: cleanEan };
        const parsed = parseIcecatProduct(await res.json(), cleanEan);
        if (cache) {
            await cache.put(cacheKey, jsonResponse(parsed, 200, { 'Cache-Control': 'public, max-age=604800' }));
        }
        return parsed;
    } catch (_) {
        return { found: false, ean: cleanEan };
    }
}

async function runWorkersAiMatchJudge(env, source, candidate) {
    if (!env?.AI || typeof env.AI.run !== 'function') {
        return null;
    }
    const model = env.AI_MODEL || DEFAULT_AI_MODEL;
    const prompt = [
        'You are a strict Finnish/EU e-commerce product SKU auditor.',
        'Decide whether Product A and Product B are the EXACT same purchasable product SKU (same brand, model, capacity, form factor, connectivity, kit contents).',
        'CRITICAL REJECTION RULES (answer sameProduct: false):',
        '- Laptop SO-DIMM RAM vs Desktop UDIMM RAM',
        '- DDR4 vs DDR5, or 1x32GB vs 2x16GB, or significantly different MHz/CL',
        '- M.2 2230 vs M.2 2280 vs 2.5" SATA, or heatsink vs bare SSD',
        '- Bare power tool (runko/solo/ilman akkua) vs kit with battery/charger',
        '- Wi-Fi-only tablet/watch vs Cellular/5G/LTE variant',
        '- Wired vs wireless mouse/headset/keyboard',
        '- Different brands, generations, tiers (Pro vs Pro Max, Ti vs Super), or accessories vs main item.',
        'Color/language differences (e.g. Musta vs Black, Gt vs GB) for the exact same SKU ARE allowed (sameProduct: true).',
        `Product A: title="${source.title || ''}" brand="${source.brand || ''}" mpn="${source.mpn || ''}" price=${source.price ?? 'unknown'} specs="${source.specsText || ''}"`,
        `Product B: title="${candidate.title || ''}" brand="${candidate.brand || ''}" mpn="${candidate.mpn || ''}" price=${candidate.price ?? 'unknown'} store="${candidate.store || ''}" specs="${candidate.specsText || ''}"`,
        'Respond ONLY with compact JSON: {"sameProduct":true|false,"confidence":0.0-1.0,"reason":"short reason"}'
    ].join('\n');

    try {
        const aiRes = await env.AI.run(model, {
            messages: [
                { role: 'system', content: 'Return strictly valid JSON only with keys sameProduct (boolean), confidence (number 0..1), reason (string).' },
                { role: 'user', content: prompt }
            ],
            temperature: 0,
            max_tokens: 120
        });
        const rawText = String(aiRes?.response || aiRes?.result?.response || '').trim();
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) return null;
        const parsed = JSON.parse(jsonMatch[0]);
        if (typeof parsed.sameProduct !== 'boolean') return null;
        const conf = Number.isFinite(Number(parsed.confidence)) ? Math.max(0, Math.min(1, Number(parsed.confidence))) : 0.75;
        return {
            decided: true,
            sameProduct: parsed.sameProduct,
            confidence: conf,
            tier: 'workers_ai',
            reason: String(parsed.reason || '').slice(0, 140)
        };
    } catch (_) {
        return null;
    }
}

export async function verifyMatchPairAtEdge(source, candidate, env = {}, cache = null, fetchImpl = fetch) {
    // Tier 1: 0ms deterministic EAN / MPN / Hard-Conflict Attribute Matrix
    const tier1 = evaluateEdgeHardConflicts(source, candidate);
    if (tier1.decided) return tier1;

    // Tier 2: Open Icecat live GTIN spec grounding (resolves hidden specs like SO-DIMM vs UDIMM from barcode)
    let enrichedSource = { ...source };
    let enrichedCand = { ...candidate };
    const [srcIce, candIce] = await Promise.all([
        source?.ean ? lookupIcecatByEan(source.ean, cache, fetchImpl) : Promise.resolve(null),
        candidate?.ean ? lookupIcecatByEan(candidate.ean, cache, fetchImpl) : Promise.resolve(null)
    ]);
    if (srcIce?.found) {
        enrichedSource = {
            ...enrichedSource,
            brand: enrichedSource.brand || srcIce.brand,
            mpn: enrichedSource.mpn || srcIce.mpn,
            specsText: `${enrichedSource.specsText || ''} ${srcIce.title} ${srcIce.category} ${srcIce.specsText}`.trim()
        };
    }
    if (candIce?.found) {
        enrichedCand = {
            ...enrichedCand,
            brand: enrichedCand.brand || candIce.brand,
            mpn: enrichedCand.mpn || candIce.mpn,
            specsText: `${enrichedCand.specsText || ''} ${candIce.title} ${candIce.category} ${candIce.specsText}`.trim()
        };
    }
    if (srcIce?.found || candIce?.found) {
        const tier2 = evaluateEdgeHardConflicts(enrichedSource, enrichedCand);
        if (tier2.decided) {
            return { ...tier2, tier: `icecat_${tier2.tier}` };
        }
    }

    // Tier 3: Optional Cloudflare Workers AI semantic judge for true gray-zone pairs
    const tier3 = await runWorkersAiMatchJudge(env, enrichedSource, enrichedCand);
    if (tier3) return tier3;

    return { decided: false, sameProduct: null, confidence: 0, tier: 'uncertain', reason: 'No decisive signal (Workers AI not bound)' };
}

async function fetchAndCacheUpstream(targetUrl, accept, cache, cacheKey, policy) {
    try {
        const upstreamRes = await fetch(targetUrl.toString(), {
            method: 'GET',
            redirect: 'follow',
            headers: {
                'Accept': accept,
                'Accept-Language': 'fi-FI,fi;q=0.9,en-GB;q=0.8,en;q=0.7',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
            }
        });

        const bodyBuffer = await upstreamRes.arrayBuffer();
        const contentType = upstreamRes.headers.get('Content-Type') || 'text/html; charset=utf-8';
        const nowMs = Date.now();

        const outHeaders = new Headers({
            'Content-Type': contentType,
            'X-Final-Url': upstreamRes.url || targetUrl.toString(),
            'X-HT-Cache-Status': 'MISS',
            'X-HT-Cached-At': String(nowMs),
            'X-HT-Cache-Policy': policy.category,
            ...CORS_HEADERS
        });

        if (upstreamRes.status >= 200 && upstreamRes.status < 300) {
            outHeaders.set('Cache-Control', `public, max-age=${policy.maxAge}, stale-while-revalidate=${policy.swr}`);
            const responseToCache = new Response(bodyBuffer, { status: upstreamRes.status, headers: outHeaders });
            await cache.put(cacheKey, responseToCache.clone());
            return responseToCache;
        }

        outHeaders.set('Cache-Control', 'no-store');
        return new Response(bodyBuffer, { status: upstreamRes.status, headers: outHeaders });
    } catch (err) {
        return jsonResponse({ error: 'Upstream fetch failed', detail: String(err?.message || err) }, 502);
    }
}

export default {
    async fetch(request, env, ctx) {
        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: CORS_HEADERS });
        }

        const reqUrl = new URL(request.url);

        if (reqUrl.pathname === '/health' || reqUrl.pathname === '/') {
            return jsonResponse({
                ok: true,
                service: 'hintatutka-serverless-proxy',
                version: '10.5.0',
                aiEnabled: Boolean(env?.AI),
                endpoints: [
                    '/proxy?url=<encoded_https_url>',
                    '/verify-match (POST JSON or GET ?source=...&candidate=...)',
                    '/icecat?ean=<gtin>',
                    '/selectors',
                    '/forecast?prices=p1,p2,p3...',
                    '/stats-card.svg',
                    '/health'
                ],
                features: [
                    'SWR micro-caching (stale-while-revalidate)',
                    '3-tier product entity verification (Hard-Conflict Matrix + Open Icecat + Workers AI)',
                    'Open Icecat GTIN spec lookup',
                    'Holt-Winters edge forecasting'
                ]
            });
        }

        // Open Icecat GTIN/EAN Canonical Spec Lookup (7-day Edge Cache)
        if (reqUrl.pathname === '/icecat') {
            const ean = normalizeEdgeEan(reqUrl.searchParams.get('ean') || reqUrl.searchParams.get('gtin'));
            if (!ean) {
                return jsonResponse({ error: 'Valid 8-14 digit ?ean= parameter required' }, 400);
            }
            const cache = typeof caches !== 'undefined' ? caches.default : null;
            const result = await lookupIcecatByEan(ean, cache);
            return jsonResponse({ ok: true, ...result }, 200, {
                'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800'
            });
        }

        // 3-Tier Edge Product Match Verifier (Single or Batch up to 5 candidates, 24h Edge Cache)
        if (reqUrl.pathname === '/verify-match') {
            let source = null;
            let candidates = [];
            let isBatch = false;

            if (request.method === 'POST') {
                try {
                    const body = await request.json();
                    source = body?.source || null;
                    if (Array.isArray(body?.candidates)) {
                        candidates = body.candidates.slice(0, 5);
                        isBatch = true;
                    } else if (body?.candidate) {
                        candidates = [body.candidate];
                    }
                } catch (_) {
                    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
                }
            } else {
                const sTitle = reqUrl.searchParams.get('source');
                const cTitle = reqUrl.searchParams.get('candidate');
                if (sTitle && cTitle) {
                    source = { title: sTitle, ean: reqUrl.searchParams.get('sourceEan') || '' };
                    candidates = [{ title: cTitle, ean: reqUrl.searchParams.get('candidateEan') || '' }];
                }
            }

            if (!source?.title || candidates.length === 0) {
                return jsonResponse({ error: 'Required: source.title and candidate (or candidates[])' }, 400);
            }

            const cache = typeof caches !== 'undefined' ? caches.default : null;
            const verifyOne = async (cand) => {
                const keyStr = [
                    String(source.title || '').toLowerCase().trim(),
                    normalizeEdgeEan(source.ean),
                    String(cand?.title || '').toLowerCase().trim(),
                    normalizeEdgeEan(cand?.ean)
                ].join('||');
                const pairCacheKey = new Request(`https://hintatutka-edge.local/verify-v105?k=${encodeURIComponent(keyStr.slice(0, 420))}`, { method: 'GET' });
                if (cache) {
                    const cachedPair = await cache.match(pairCacheKey);
                    if (cachedPair) {
                        try {
                            const parsed = await cachedPair.json();
                            return { ...parsed, cached: true };
                        } catch (_) {}
                    }
                }
                const verdict = await verifyMatchPairAtEdge(source, cand, env, cache);
                if (cache && verdict.decided) {
                    const putPromise = cache.put(pairCacheKey, jsonResponse(verdict, 200, { 'Cache-Control': 'public, max-age=86400' }));
                    if (ctx?.waitUntil) ctx.waitUntil(putPromise);
                    else await putPromise;
                }
                return { ...verdict, cached: false };
            };

            const results = await Promise.all(candidates.map(verifyOne));
            if (isBatch) {
                return jsonResponse({ ok: true, version: '10.5.0', results }, 200, {
                    'Cache-Control': 'public, max-age=3600'
                });
            }
            return jsonResponse({ ok: true, version: '10.5.0', ...results[0] }, 200, {
                'Cache-Control': 'public, max-age=3600'
            });
        }

        // Holt-Winters Seasonal Price Forecast API endpoint
        if (reqUrl.pathname === '/forecast') {
            let prices = [];
            let seasonalPeriod = 4;
            if (request.method === 'POST') {
                try {
                    const body = await request.json();
                    if (Array.isArray(body?.prices)) prices = body.prices;
                    if (Number.isFinite(body?.seasonalPeriod)) seasonalPeriod = body.seasonalPeriod;
                } catch (_) {}
            } else {
                const pParam = reqUrl.searchParams.get('prices');
                if (pParam) {
                    prices = pParam.split(',').map(x => parseFloat(x.trim())).filter(x => Number.isFinite(x) && x > 0);
                }
                const spParam = reqUrl.searchParams.get('period');
                if (spParam) seasonalPeriod = parseInt(spParam, 10) || 4;
            }

            if (!prices || prices.length < 3) {
                return jsonResponse({ error: 'At least 3 valid price points required in prices array/query' }, 400);
            }

            const forecast = calculateHoltWintersForecast(prices, seasonalPeriod);
            return jsonResponse({
                ok: true,
                model: 'Holt-Winters Triple Exponential Smoothing',
                inputPointsCount: prices.length,
                forecast
            }, 200, {
                'Cache-Control': 'public, max-age=600, stale-while-revalidate=3600'
            });
        }

        // Dynamic Download Telemetry Card
        if (reqUrl.pathname === '/stats-card.svg') {
            const cache = caches.default;
            const cacheKey = new Request('https://hintatutka-edge.local/stats-card-v96', { method: 'GET' });
            const cached = await cache.match(cacheKey);
            if (cached) return cached;

            let totalDownloads = 0;
            let scriptDownloads = 0;
            let extDownloads = 0;
            let latestTag = 'v9.6';
            try {
                const relRes = await fetch('https://api.github.com/repos/FIMARx/hintatutka/releases?per_page=30', {
                    headers: { 'Accept': 'application/vnd.github+json', 'User-Agent': 'HintaTutka-Edge-Worker/9.6' }
                });
                if (relRes.ok) {
                    const releases = await relRes.json();
                    if (Array.isArray(releases) && releases.length > 0) {
                        latestTag = releases[0].tag_name || latestTag;
                        for (const rel of releases) {
                            for (const asset of (rel.assets || [])) {
                                const c = Number(asset.download_count) || 0;
                                totalDownloads += c;
                                if (String(asset.name).endsWith('.user.js')) scriptDownloads += c;
                                else if (String(asset.name).endsWith('.zip')) extDownloads += c;
                            }
                        }
                    }
                }
            } catch (_) {}

            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="148" viewBox="0 0 520 148" role="img" aria-label="HintaTutka Downloads: ${totalDownloads}">
  <rect width="520" height="148" rx="14" fill="#0b1324" stroke="#1e293b" stroke-width="2"/>
  <text x="22" y="32" font-family="Inter,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#f8fafc">⚡ HintaTutka Live Download Telemetry (${latestTag})</text>
  <rect x="22" y="48" width="148" height="78" rx="10" fill="#064e3b" fill-opacity="0.38" stroke="#10b981" stroke-opacity="0.5"/>
  <text x="36" y="72" font-family="Inter,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#a7f3d0">TOTAL DOWNLOADS</text>
  <text x="36" y="108" font-family="Inter,Segoe UI,sans-serif" font-size="28" font-weight="900" fill="#6ee7b7">${totalDownloads}</text>
  <rect x="186" y="48" width="148" height="78" rx="10" fill="#1e293b" stroke="#334155"/>
  <text x="200" y="72" font-family="Inter,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#fda4af">USERSCRIPT (.JS)</text>
  <text x="200" y="108" font-family="Inter,Segoe UI,sans-serif" font-size="26" font-weight="900" fill="#f8fafc">${scriptDownloads}</text>
  <rect x="350" y="48" width="148" height="78" rx="10" fill="#1e293b" stroke="#334155"/>
  <text x="364" y="72" font-family="Inter,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#c4b5fd">MV3 EXTENSION</text>
  <text x="364" y="108" font-family="Inter,Segoe UI,sans-serif" font-size="26" font-weight="900" fill="#f8fafc">${extDownloads}</text>
</svg>`;
            const res = new Response(svg, {
                status: 200,
                headers: {
                    'Content-Type': 'image/svg+xml; charset=utf-8',
                    'Cache-Control': 'public, max-age=180, s-maxage=300',
                    ...CORS_HEADERS
                }
            });
            ctx.waitUntil(cache.put(cacheKey, res.clone()));
            return res;
        }

        // Hot-Patchable Selectors Registry with Stale-While-Revalidate
        if (reqUrl.pathname === '/selectors') {
            const cache = caches.default;
            const cacheKey = new Request('https://hintatutka-edge.local/selectors-v96', { method: 'GET' });
            let cached = await cache.match(cacheKey);

            if (cached) {
                const cachedAt = Number(cached.headers.get('X-HT-Cached-At') || 0);
                const ageSecs = (Date.now() - cachedAt) / 1000;
                const headers = new Headers(cached.headers);
                Object.entries(CORS_HEADERS).forEach(([k, v]) => headers.set(k, v));

                if (ageSecs > 1800) {
                    // Stale: serve cached immediately (0ms) and revalidate upstream in background
                    headers.set('X-HT-Cache-Status', 'STALE_REVALIDATING');
                    headers.set('X-HT-Cache-Age', Math.round(ageSecs).toString());
                    ctx.waitUntil((async () => {
                        try {
                            const up = await fetch(SELECTORS_UPSTREAM_URL, {
                                headers: { 'Accept': 'application/json', 'User-Agent': 'HintaTutka-Edge-Worker/9.6' }
                            });
                            if (up.ok) {
                                const body = await up.text();
                                const freshHeaders = {
                                    'Content-Type': 'application/json; charset=utf-8',
                                    'Cache-Control': 'public, max-age=1800, stale-while-revalidate=7200',
                                    'X-HT-Cached-At': String(Date.now()),
                                    'X-HT-Cache-Status': 'MISS',
                                    ...CORS_HEADERS
                                };
                                await cache.put(cacheKey, new Response(body, { status: 200, headers: freshHeaders }));
                            }
                        } catch (_) {}
                    })());
                    return new Response(cached.body, { status: cached.status, headers });
                }

                headers.set('X-HT-Cache-Status', 'HIT');
                headers.set('X-HT-Cache-Age', Math.round(ageSecs).toString());
                return new Response(cached.body, { status: cached.status, headers });
            }

            const upstream = await fetch(SELECTORS_UPSTREAM_URL, {
                headers: { 'Accept': 'application/json', 'User-Agent': 'HintaTutka-Edge-Worker/9.6' }
            });
            if (!upstream.ok) {
                return jsonResponse({ error: `Upstream selectors HTTP ${upstream.status}` }, 502);
            }
            const bodyText = await upstream.text();
            const outHeaders = {
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'public, max-age=1800, stale-while-revalidate=7200',
                'X-HT-Cached-At': String(Date.now()),
                'X-HT-Cache-Status': 'MISS',
                ...CORS_HEADERS
            };
            const res = new Response(bodyText, { status: 200, headers: outHeaders });
            ctx.waitUntil(cache.put(cacheKey, res.clone()));
            return res;
        }

        // Real-Time Store E-Commerce Edge Proxy with True SWR Micro-Caching
        if (reqUrl.pathname === '/proxy') {
            const rawTarget = reqUrl.searchParams.get('url');
            if (!rawTarget) {
                return jsonResponse({ error: 'Missing ?url= parameter' }, 400);
            }

            let targetUrl;
            try {
                targetUrl = new URL(rawTarget);
            } catch (_) {
                return jsonResponse({ error: 'Invalid target URL' }, 400);
            }

            if (targetUrl.protocol !== 'https:' || !isAllowedUpstreamHost(targetUrl.hostname)) {
                return jsonResponse({ error: `Host not in allowlist: ${targetUrl.hostname}` }, 403);
            }

            const accept = request.headers.get('Accept') || 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8';
            const cache = caches.default;
            const policy = getStoreCachePolicy(targetUrl.hostname);

            const normalizedCacheUrl = `https://hintatutka-edge.local/proxy-cache-v96?u=${encodeURIComponent(targetUrl.toString())}&a=${encodeURIComponent(accept.slice(0, 60))}`;
            const cacheKey = new Request(normalizedCacheUrl, { method: 'GET' });

            const cachedRes = await cache.match(cacheKey);
            if (cachedRes) {
                const cachedAt = Number(cachedRes.headers.get('X-HT-Cached-At') || 0);
                const ageSecs = (Date.now() - cachedAt) / 1000;
                const headers = new Headers(cachedRes.headers);
                Object.entries(CORS_HEADERS).forEach(([k, v]) => headers.set(k, v));

                // If cache is older than store maxAge but within SWR window:
                // Return cached response instantly (0ms latency) and revalidate upstream in background!
                if (ageSecs > policy.maxAge && ageSecs < (policy.maxAge + policy.swr)) {
                    headers.set('X-HT-Cache-Status', 'STALE_REVALIDATING');
                    headers.set('X-HT-Cache-Age', Math.round(ageSecs).toString());
                    ctx.waitUntil(fetchAndCacheUpstream(targetUrl, accept, cache, cacheKey, policy));
                    return new Response(cachedRes.body, { status: cachedRes.status, headers });
                }

                if (ageSecs <= policy.maxAge) {
                    headers.set('X-HT-Cache-Status', 'HIT');
                    headers.set('X-HT-Cache-Age', Math.round(ageSecs).toString());
                    return new Response(cachedRes.body, { status: cachedRes.status, headers });
                }
            }

            // Cold cache MISS or completely expired past SWR window
            return await fetchAndCacheUpstream(targetUrl, accept, cache, cacheKey, policy);
        }

        return jsonResponse({ error: 'Not found' }, 404);
    }
};