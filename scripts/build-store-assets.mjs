// Generates high-resolution store icon (512x512 transparent PNG) and 6 widescreen
// promotional screenshots (2400x1500 @2x Retina, 16:10) for Mozilla Add-ons (AMO).
// Uses local Chromium/Edge headless for razor-sharp native vector + typography rendering.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const root = resolve(__dirname, '..');
const outDir = join(root, 'store-assets');
const tmpDir = join(root, '.tmp', 'store-assets-html');

function findBrowser() {
    const candidates = [
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser'
    ];
    for (const c of candidates) {
        if (existsSync(c)) return c;
    }
    throw new Error('No Chromium/Edge executable found for high-DPI PNG rendering.');
}

function getVersion() {
    const manifest = JSON.parse(readFileSync(join(root, 'extension-mv3', 'manifest.json'), 'utf8'));
    return manifest.version || '11.0.1';
}

function extractSidebarSvg(svgPath, version) {
    let raw = readFileSync(svgPath, 'utf8');
    // Update stale version text if present
    raw = raw.replace(/v11\.0\.0/g, `v${version}`);
    // Strip the outer vertical card backgrounds
    raw = raw.replace(/<rect width="360" height="620"[^>]*\/>\s*/g, '');
    // Strip the vertical card promotional header <g ... text-anchor="middle">...</g>
    raw = raw.replace(/<!--\s*Promotional Header\s*-->\s*/g, '');
    raw = raw.replace(/<g font-family="[^"]*" text-anchor="middle">[\s\S]*?<\/g>\s*/, '');
    // Crop viewBox neatly around the 320x476 sidebar panel at (20, 122) with 2px stroke margin
    raw = raw.replace(
        /viewBox="0 0 360 620"\s+width="360"\s+height="620"/,
        'viewBox="18 120 324 480" width="100%" height="100%"'
    );
    return raw;
}

function buildIconHtml() {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 256px;
    height: 256px;
    background: transparent;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  svg {
    width: 256px;
    height: 256px;
    display: block;
  }
</style>
</head>
<body>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
    <defs>
      <linearGradient id="iconBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#057a55"/>
        <stop offset="50%" stop-color="#0b293a"/>
        <stop offset="100%" stop-color="#070d1a"/>
      </linearGradient>
      <radialGradient id="iconGlow" cx="50%" cy="28%" r="64%">
        <stop offset="0%" stop-color="#34d399" stop-opacity="0.45"/>
        <stop offset="60%" stop-color="#10b981" stop-opacity="0.12"/>
        <stop offset="100%" stop-color="#070d1a" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="iconBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#6ee7b7" stop-opacity="0.72"/>
        <stop offset="45%" stop-color="#10b981" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.6"/>
      </linearGradient>
      <linearGradient id="boltFill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="42%" stop-color="#a7f3d0"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
      <filter id="boltGlow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="7" flood-color="#10b981" flood-opacity="0.55"/>
      </filter>
    </defs>

    <!-- Squircle Icon Base -->
    <rect x="4" y="4" width="248" height="248" rx="56" fill="url(#iconBg)"/>
    <rect x="4" y="4" width="248" height="248" rx="56" fill="url(#iconGlow)"/>
    <rect x="5.5" y="5.5" width="245" height="245" rx="54.5" fill="none" stroke="url(#iconBorder)" stroke-width="3"/>

    <!-- Subtle Radar Rings -->
    <circle cx="128" cy="128" r="92" fill="none" stroke="#34d399" stroke-opacity="0.24" stroke-width="2.6" stroke-dasharray="12 10"/>
    <circle cx="128" cy="128" r="65" fill="none" stroke="#6ee7b7" stroke-opacity="0.20" stroke-width="2"/>

    <!-- Iconic Lightning Bolt -->
    <path d="M142 46L81 136H130L112 210L179 116H130L142 46Z" fill="url(#boltFill)" filter="url(#boltGlow)"/>
  </svg>
</body>
</html>`;
}

const SLIDES = [
    {
        outName: '01-instant-price-verdict.png',
        svgFile: '01-price-verdict.svg',
        accent: '#10b981',
        accentSoft: '#6ee7b7',
        accentRgb: '16, 185, 129',
        bgFrom: '#042624',
        bgMid: '#081322',
        bgTo: '#050912',
        eyebrow: '161 FINNISH, NORDIC & EU STORES',
        titleLine1: 'Instant Price Verdict',
        titleLine2: 'in 0.3 Seconds',
        subtitle: 'Compare any product automatically against competing retailers, 30-day lows, and full price history — right on the page.',
        bullets: [
            'Zero-CLS floating sidebar — never shifts the webpage',
            'Exact EAN & MPN barcode verification across 161 shops',
            'Exposes fake club discounts and inflated "sale" prices'
        ],
        pills: ['Verkkokauppa', 'Gigantti', 'Power', "Jimm's", 'Prisma', '+156 more']
    },
    {
        outName: '02-vehicle-market-curves.png',
        svgFile: '02-vehicle-charts.svg',
        accent: '#38bdf8',
        accentSoft: '#7dd3fc',
        accentRgb: '56, 189, 248',
        bgFrom: '#062840',
        bgMid: '#091224',
        bgTo: '#050912',
        eyebrow: 'CARS · MOTORBIKES · BOATS · CAMPERS · MACHINERY',
        titleLine1: 'Live Vehicle',
        titleLine2: 'Market Curves',
        subtitle: 'Interactive Apple-Stocks style price curves, model-year medians, and mileage depreciation directly on Finland’s vehicle portals.',
        bullets: [
            'Hover any point on the curve & click straight to the listing',
            'Cross-portal comparables filtered by year, km & reg plate',
            'Instant mileage-adjusted fair market valuation'
        ],
        pills: ['Nettiauto', 'Autotalli', 'Autotie', 'Nettimoto', 'Nettivene', 'Nettikone']
    },
    {
        outName: '03-eu-vat-calculator.png',
        svgFile: '03-eu-crossborder.svg',
        accent: '#60a5fa',
        accentSoft: '#93c5fd',
        accentRgb: '96, 165, 250',
        bgFrom: '#12204a',
        bgMid: '#091326',
        bgTo: '#050912',
        eyebrow: 'AMAZON.DE + AMAZON.SE CROSS-BORDER',
        titleLine1: 'Beat the',
        titleLine2: 'Suomi-lisä',
        subtitle: 'Calculates true landed cost to Finland with exact 25.5% Finnish VAT adjustment, live SEK→EUR conversion, and shipping.',
        bullets: [
            'Side-by-side Germany (19%→25.5%) & Sweden (25%→25.5%) math',
            'Automatically flags free-shipping thresholds to Finland',
            'Shows exact net € savings vs the cheapest Finnish store'
        ],
        pills: ['Amazon.de', 'Amazon.se', 'Thomann.de', 'Bike24', 'MPB.com', '25.5% ALV']
    },
    {
        outName: '04-used-market-arbitrage.png',
        svgFile: '04-used-arbitrage.svg',
        accent: '#fbbf24',
        accentSoft: '#fde68a',
        accentRgb: '245, 158, 11',
        bgFrom: '#3b1806',
        bgMid: '#130e20',
        bgTo: '#050912',
        eyebrow: 'TORI.FI · VINTED · HUUTO.NET · MPB',
        titleLine1: 'Used Market &',
        titleLine2: 'Flip Arbitrage',
        subtitle: 'Spot underpriced second-hand gear immediately with real-time used medians, IQR spam filtering, and resale ROI estimates.',
        bullets: [
            'Tukey IQR filter removes 1 € noise and accessory listings',
            'Compares lowest new retail price vs verified used median',
            'Dedicated camera body & lens valuation via MPB.com'
        ],
        pills: ['Tori.fi', 'Vinted.fi', 'Huuto.net', 'MPB.com', 'Swappie', 'Kamerastore']
    },
    {
        outName: '05-pc-deconstructor.png',
        svgFile: '05-pc-deconstructor.svg',
        accent: '#c084fc',
        accentSoft: '#e9d5ff',
        accentRgb: '168, 85, 247',
        bgFrom: '#2e0a52',
        bgMid: '#0d1324',
        bgTo: '#050912',
        eyebrow: 'PREBUILT VS DIY COMPONENT ENGINE',
        titleLine1: 'Gaming PC',
        titleLine2: 'Deconstructor',
        subtitle: 'Splits prebuilt gaming PCs component-by-component and checks every part live against the cheapest Finnish DIY price.',
        bullets: [
            'Automatic CPU, GPU, Motherboard, RAM, SSD & PSU breakdown',
            'Tells you immediately if the bundle saves or overcharges',
            'One-click Hinta.fi lookup for every individual component'
        ],
        pills: ["Jimm's", 'Datatronic', 'Proshop', 'Verkkokauppa', 'Gigantti', 'Hinta.fi']
    },
    {
        outName: '06-price-drop-alerts.png',
        svgFile: '06-price-alerts.svg',
        accent: '#34d399',
        accentSoft: '#a7f3d0',
        accentRgb: '52, 211, 153',
        bgFrom: '#063d30',
        bgMid: '#0b1424',
        bgTo: '#050912',
        eyebrow: '100% LOCAL · ZERO TELEMETRY · OPEN SOURCE',
        titleLine1: 'Automatic',
        titleLine2: 'Price-Drop Alerts',
        subtitle: 'Star any product or vehicle to track it privately in your browser — get clickable desktop alerts whenever prices drop.',
        bullets: [
            'Autonomous 3-hour background checks with native OS alerts',
            'Zero accounts, zero analytics, zero third-party tracking',
            'MIT open source — built natively for Firefox & LibreWolf'
        ],
        pills: ['Firefox', 'LibreWolf', '100% Local Storage', 'MIT License', 'Zero Telemetry']
    }
];

function buildSlideHtml(slide, version) {
    const svgMarkup = extractSidebarSvg(join(root, 'docs', 'screenshots', slide.svgFile), version);
    const bulletsHtml = slide.bullets.map(b => `
        <li class="bullet">
            <span class="bullet-check">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                    <path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="${slide.accentSoft}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </span>
            <span>${b}</span>
        </li>
    `).join('');

    const pillsHtml = slide.pills.map(p => `<span class="pill">${p}</span>`).join('');

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 750px;
    overflow: hidden;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Inter, Roboto, sans-serif;
    color: #f8fafc;
    -webkit-font-smoothing: antialiased;
    background: linear-gradient(135deg, ${slide.bgFrom} 0%, ${slide.bgMid} 52%, ${slide.bgTo} 100%);
  }

  .canvas {
    position: relative;
    width: 1200px;
    height: 750px;
    display: grid;
    grid-template-columns: 1fr 446px;
    align-items: center;
    gap: 54px;
    padding: 50px 68px;
    overflow: hidden;
  }

  /* Ambient radial glows */
  .glow-top {
    position: absolute;
    top: -190px;
    left: -120px;
    width: 680px;
    height: 680px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(${slide.accentRgb}, 0.24) 0%, rgba(${slide.accentRgb}, 0) 68%);
    pointer-events: none;
  }

  .glow-right {
    position: absolute;
    top: 40px;
    right: -40px;
    width: 660px;
    height: 660px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(${slide.accentRgb}, 0.28) 0%, rgba(${slide.accentRgb}, 0) 66%);
    pointer-events: none;
  }

  /* Subtle technical dot grid */
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px);
    background-size: 28px 28px;
    mask-image: linear-gradient(125deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.12) 65%, rgba(0,0,0,0.5) 100%);
    -webkit-mask-image: linear-gradient(125deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.12) 65%, rgba(0,0,0,0.5) 100%);
    pointer-events: none;
  }

  .left {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 24px;
  }

  .brand-row {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    align-self: flex-start;
    padding: 8px 14px 8px 9px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.68);
    border: 1px solid rgba(${slide.accentRgb}, 0.34);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
  }

  .brand-mark {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: linear-gradient(135deg, #057a55, #0a2536);
    border: 1px solid rgba(110, 231, 183, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .brand-name {
    font-size: 15px;
    font-weight: 800;
    letter-spacing: -0.01em;
    color: #f8fafc;
  }

  .brand-sep {
    color: rgba(148, 163, 184, 0.55);
    font-weight: 600;
  }

  .brand-ver {
    font-size: 13px;
    font-weight: 700;
    color: ${slide.accentSoft};
  }

  .eyebrow {
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.14em;
    color: ${slide.accentSoft};
    text-transform: uppercase;
    margin-bottom: -10px;
  }

  h1 {
    font-size: 56px;
    line-height: 1.05;
    font-weight: 900;
    letter-spacing: -0.03em;
    color: #ffffff;
  }

  h1 .accent {
    display: block;
    background: linear-gradient(95deg, ${slide.accentSoft} 0%, ${slide.accent} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .subtitle {
    font-size: 19px;
    line-height: 1.5;
    color: #cbd5e1;
    max-width: 560px;
    font-weight: 450;
  }

  .bullets {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 13px;
    margin-top: 4px;
  }

  .bullet {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 16px;
    font-weight: 600;
    color: #e2e8f0;
  }

  .bullet-check {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    background: rgba(${slide.accentRgb}, 0.16);
    border: 1px solid rgba(${slide.accentRgb}, 0.42);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: 6px;
  }

  .pill {
    font-size: 12.5px;
    font-weight: 700;
    color: #cbd5e1;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.72);
    border: 1px solid rgba(148, 163, 184, 0.22);
  }

  .right {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .device-shell {
    position: relative;
    width: 440px;
    height: 652px;
    border-radius: 26px;
    padding: 1px;
    background: linear-gradient(160deg, rgba(${slide.accentRgb}, 0.65) 0%, rgba(148, 163, 184, 0.22) 45%, rgba(15, 23, 42, 0.6) 100%);
    box-shadow:
      0 32px 72px rgba(0, 0, 0, 0.65),
      0 0 60px rgba(${slide.accentRgb}, 0.18);
  }

  .device-inner {
    width: 100%;
    height: 100%;
    border-radius: 25px;
    background: #0a101d;
    padding: 6px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .device-inner svg {
    width: 100%;
    height: 100%;
    display: block;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="glow-top"></div>
    <div class="glow-right"></div>
    <div class="grid-overlay"></div>

    <div class="left">
      <div class="brand-row">
        <span class="brand-mark">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <path d="M13.4 2.5L6.5 13H12L10.3 21.5L17.8 10.6H12.2L13.4 2.5Z" fill="#a7f3d0"/>
          </svg>
        </span>
        <span class="brand-name">HintaTutka</span>
        <span class="brand-sep">·</span>
        <span class="brand-ver">v${version}</span>
      </div>

      <div class="eyebrow">${slide.eyebrow}</div>

      <h1>
        ${slide.titleLine1}
        <span class="accent">${slide.titleLine2}</span>
      </h1>

      <p class="subtitle">${slide.subtitle}</p>

      <ul class="bullets">
        ${bulletsHtml}
      </ul>

      <div class="pills">
        ${pillsHtml}
      </div>
    </div>

    <div class="right">
      <div class="device-shell">
        <div class="device-inner">
          ${svgMarkup}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function renderHtmlToPng(browserPath, htmlPath, pngPath, width, height, scale = 2, transparent = false) {
    const args = [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-sandbox',
        '--disable-extensions',
        '--force-color-profile=srgb',
        `--force-device-scale-factor=${scale}`,
        `--window-size=${width},${height}`,
        `--screenshot=${pngPath}`
    ];
    if (transparent) {
        args.push('--default-background-color=00000000');
    }
    args.push(pathToFileURL(htmlPath).href);
    execFileSync(browserPath, args, { stdio: 'pipe' });
}

function main() {
    const browser = findBrowser();
    const version = getVersion();
    mkdirSync(outDir, { recursive: true });
    mkdirSync(tmpDir, { recursive: true });

    try {
        // 1. Render 512x512 transparent high-res Add-on Icon
        const iconHtmlPath = join(tmpDir, 'icon.html');
        const iconPngPath = join(outDir, 'hintatutka-icon-512.png');
        writeFileSync(iconHtmlPath, buildIconHtml(), 'utf8');
        renderHtmlToPng(browser, iconHtmlPath, iconPngPath, 256, 256, 2, true);
        console.log(`✔ Icon rendered (512x512 PNG):       ${iconPngPath}`);

        // 2. Render 6 widescreen Retina (2400x1500 @2x, 16:10) Store Screenshots
        for (const slide of SLIDES) {
            const slideHtmlPath = join(tmpDir, slide.outName.replace(/\.png$/, '.html'));
            const slidePngPath = join(outDir, slide.outName);
            writeFileSync(slideHtmlPath, buildSlideHtml(slide, version), 'utf8');
            renderHtmlToPng(browser, slideHtmlPath, slidePngPath, 1200, 750, 2, false);
            console.log(`✔ Screenshot rendered (2400x1500):   ${slidePngPath}`);
        }
    } finally {
        rmSync(tmpDir, { recursive: true, force: true });
    }
}

main();
