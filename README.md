<div align="center">

<img src="assets/hero-banner.svg" width="100%" alt="HintaTutka v11.0 — Finnish, Nordic &amp; EU Real-Time Price Intelligence" />

<br />

[![Release](https://img.shields.io/github/v/release/FIMARx/hintatutka?style=for-the-badge&label=RELEASE&labelColor=0f172a&color=10b981)](https://github.com/FIMARx/hintatutka/releases/latest)
[![Tests](https://img.shields.io/github/actions/workflow/status/FIMARx/hintatutka/test.yml?style=for-the-badge&label=TESTS&labelColor=0f172a&color=10b981)](https://github.com/FIMARx/hintatutka/actions/workflows/test.yml)
[![Total Downloads](https://img.shields.io/github/downloads/FIMARx/hintatutka/total?style=for-the-badge&logo=github&label=TOTAL%20DOWNLOADS&labelColor=0f172a&color=38bdf8)](https://github.com/FIMARx/hintatutka/releases)
[![Supported Stores](https://img.shields.io/badge/STORES-161%20SUPPORTED-f59e0b?style=for-the-badge&labelColor=0f172a)](#-supported-stores-161)
[![Core Size](https://img.shields.io/github/size/FIMARx/hintatutka/HintaTutka.user.js?style=for-the-badge&label=CORE%20ENGINE&labelColor=0f172a&color=8b5cf6)](https://github.com/FIMARx/hintatutka/blob/main/HintaTutka.user.js)
[![Stars](https://img.shields.io/github/stars/FIMARx/hintatutka?style=for-the-badge&logo=github&label=STARS&labelColor=0f172a&color=eab308)](https://github.com/FIMARx/hintatutka/stargazers)
[![License](https://img.shields.io/badge/LICENSE-MIT-64748b?style=for-the-badge&labelColor=0f172a)](#-license)

<p>
  <a href="#-quick-install--download-telemetry"><b>📦 Install &amp; Downloads</b></a> •
  <a href="https://fimarx.github.io/hintatutka/"><b>🛍️ Storefront Website</b></a> •
  <a href="https://fimarx.github.io/hintatutka/studio.html"><b>🌾 Harvester Studio</b></a> •
  <a href="#-core-intelligence-engines-v110"><b>✨ v11.0 Engines</b></a> •
  <a href="#-architecture--shield-pipeline"><b>🏗️ Architecture</b></a> •
  <a href="#-supported-stores-161"><b>🏪 161 Stores</b></a> •
  <a href="#-suomenkielinen-pikaopas"><b>🇫🇮 Suomeksi</b></a> •
  <a href="#-changelog"><b>🗺️ Changelog</b></a>
</p>

</div>

---

## 📦 Quick Install & Download Telemetry

<div align="center">

| 📊 Live Download Telemetry | ⚡ Userscript (All Browsers) | 🧩 Chrome / Edge / Brave | 🦊 Firefox / LibreWolf |
| :---: | :---: | :---: | :---: |
| [![Total Downloads](https://img.shields.io/github/downloads/FIMARx/hintatutka/total?style=for-the-badge&logo=github&label=ALL%20DOWNLOADS&labelColor=0f172a&color=10b981)](https://github.com/FIMARx/hintatutka/releases)<br />[![Latest Release Downloads](https://img.shields.io/github/downloads/FIMARx/hintatutka/latest/total?style=for-the-badge&label=LATEST%20RELEASE&labelColor=0f172a&color=38bdf8)](https://github.com/FIMARx/hintatutka/releases/latest)<br /><sub>Tracked live via GitHub Releases API</sub> | [![Install Userscript](https://img.shields.io/badge/INSTALL-HintaTutka.user.js-f43f5e?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka.user.js)<br /><sub>1-click install for <b>Violentmonkey</b> &amp; <b>Tampermonkey</b></sub> | [![Download MV3 ZIP](https://img.shields.io/badge/DOWNLOAD-MV3%20Extension%20(.zip)-8b5cf6?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-MV3-Extension.zip)<br /><sub>Off-main-thread Service Worker + Price-Drop Alerts</sub> | [![Download Firefox XPI](https://img.shields.io/badge/DOWNLOAD-Firefox%20%2F%20LibreWolf%20(.xpi)-f97316?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-Firefox-Extension.xpi)<br /><sub>Native WebExtension for <b>LibreWolf / Firefox / Floorp</b></sub> |

</div>

### Step-by-Step Setup

1. **⚡ Userscript (`Tampermonkey` / `Violentmonkey` — Chrome, Firefox, Edge, Brave, Safari)**
   - Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
   - Click **[Install `HintaTutka.user.js`](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka.user.js)** (or [Direct Raw Mirror](https://raw.githubusercontent.com/FIMARx/hintatutka/main/HintaTutka.user.js)) and confirm **Install**.
   - Open any product or vehicle listing across **161 Finnish, Nordic, and EU stores**!

2. **🧩 Native Chromium MV3 Extension (`extension-mv3/`)**
   - Download **[`HintaTutka-MV3-Extension.zip`](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-MV3-Extension.zip)** and extract it to a folder *(disable any userscript copy first so you don't run two copies at once)*.
   - Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`) and toggle **Developer mode** ON.
   - Click **Load unpacked** and select the extracted folder.
   - **Auto-Updates, Hot-Patches & Price-Drop Alerts**: Store selectors ([`selectors.json`](selectors.json)) auto-sync every 12h, your Watchlist is checked autonomously every 3h via `chrome.alarms` with clickable OS notifications, and new engine releases light up a **`NEW`** badge.

3. **🦊 Native Firefox / LibreWolf / Floorp Extension (`.xpi`)**
   - Download **[`HintaTutka-Firefox-Extension.xpi`](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-Firefox-Extension.xpi)** (or build locally with `node scripts/build-firefox.mjs`).
   - **LibreWolf / Firefox Developer Edition / Nightly / ESR (permanent install)**:
     1. Open `about:config`, search `xpinstall.signatures.required`, and toggle it to `false`.
     2. Open `about:addons` → gear icon (`⚙`) → **Install Add-on From File...** → select `HintaTutka-Firefox-Extension.xpi`.
   - **Temporary test without changing `about:config`**: Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on...** → select `HintaTutka-Firefox-Extension.xpi`.
   - **Store Publishing**: See [`STORE_PUBLISHING.md`](STORE_PUBLISHING.md) for AMO (Mozilla Add-ons), Chrome Web Store, and GreasyFork submission checklists.

4. **☁️ Optional: Self-Hosted Cloudflare Worker Edge Proxy (`cloudflare-worker/`)**
   - Masks your client IP behind Cloudflare's global network, shares a **15-minute edge cache** (`caches.default`), and exposes `/proxy`, `/selectors`, and `/stats-card.svg`:
     ```bash
     cd cloudflare-worker
     npx wrangler deploy
     ```
   - Paste your `https://hintatutka-proxy.<account>.workers.dev` URL into the extension popup (**Advanced**) or Tampermonkey's proxy menu command.

---

## ✨ Core Intelligence Engines (v11.0)

| Engine | What It Does |
| :--- | :--- |
| **🇪🇺 Dual EU Cross-Border (`Amazon.de` + `Amazon.se`)** | Queries **Amazon.de** (`19% → 25.5% ALV`, free FI ship `≥ 99 €`) and **Amazon.se** (`SEK → EUR`, `25% → 25.5% ALV`, free FI ship `≥ 429 SEK`) in parallel, automatically picks the lowest delivered price to Finland, shows the runner-up alongside it, and exposes 1-click **Amazon.de**, **Amazon.se**, **Geizhals.eu**, and **Idealo.de** links. |
| **🚗 Boats, Campers, Machinery, Cars & Motorbikes** | Live comparable-market pricing & Apple-Stocks-style interactive charts (`Hintakäyrä`, `Vuosimallit`, `Arvonalenema`) across **Nettiauto**, **Autotie**, **Autotalli**, **Tori Autot**, **Nettimoto**, **Nettivene** (boats), **Nettikaravaani** (campers), **Nettikone** (machinery), plus 20 major Finnish dealerships — complete with registration plate (`rekkari`) deduplication, mileage/operating-hour filters, tax/running cost estimates, and smooth cursor scrubbing. |
| **🔥 Second-Hand Arbitrage & Camera Recommerce** | Aggregates **Tori.fi**, **Vinted.fi**, **Huuto.net**, and **MPB.com** (used cameras & lenses) in real time, strips `1 €` / accessory noise via **Tukey IQR**, flags underpriced flips (`FLIP +XX €`), and offers a 1-click polite counter-offer Bargaining Advisor. |
| **🏪 Expanded Direct Retailer Scrapers** | Direct live fallbacks when Hinta.fi misses niche categories: **Prisma**, **K-Rauta**, **Motonet**, **Clas Ohlson**, **Rajala**, **Foto Monza**, **Telefoto**, **Kärkkäinen**, **Biltema**, **Bauhaus**, **Jula**, **XXL**, **Musti ja Mirri**, and **Thomann** (Pro Audio). |
| **🔔 Autonomous Background Price-Drop Alerts** | Periodic 3-hour background checks (`chrome.alarms`) across Chrome MV3 and Firefox/LibreWolf monitor up to 12 Watchlist items, fire native clickable OS notifications when prices drop, show a `-N` toolbar badge, and include manual **Check** & **Alerts ON/OFF** controls right in the popup. |
| **🎨 Studio Glass UI (Dark & Light Mode)** | Crisp monochrome/duotone SVG iconography (zero emojis), TradingView-style pointed price flags, luminous Apple-Stocks charts with breathing beacon, brand store logo squircles, proportional price bars, severity-coded delta chips, PC prebuilt component deconstructor, club-price truth audit, and **FI / EN** toggle. |

---

## 🏗️ Architecture & Shield Pipeline

```mermaid
flowchart LR
    A["161 Storefronts<br/>(GS1 EAN + Split-Cent DOM + Vehicle Specs)"] --> B["Zero-CLS 27px Badge<br/>+ Geometry Guard"]
    A --> C{"L1 / L2 Shared<br/>Cross-Store Cache"}
    C -- "Cache Hit (0 ms)" --> G["Studio Glass UI<br/>& Apple-Stocks Charts"]
    C -- "Cache Miss" --> D["Polite Pacer +<br/>Circuit Breaker / Edge Proxy"]
    D --> E["Stage 1 (~300 ms)<br/>Hinta.fi + ATL History / NettiX Comparables"]
    D --> F["Stage 2 (Parallel)<br/>14 Direct Stores • Amazon.de & Amazon.se<br/>Tori.fi • Vinted • Huuto.net • MPB.com"]
    E --> G
    F --> H["v11.0 Intelligence<br/>Club Audit • Flip ROI • Seasonal AI • Alerts"]
    H --> G
```

---

## 🧪 Automated Testing & Real-Time Verification Suite

Built on Node's native `node:test` runner with **zero external dependencies**, verifying 100,000+ concrete products across all 161 stores locally and in GitHub Actions CI:

```bash
# Run all unit, precision, parser, algorithm, UI, v11 & guard tests
npm test

# Run the master verification suite with live real-time store canaries
npm run verify

# Run quick verification (offline tests only)
npm run verify:quick

# Run real-time live store checks against live storefront endpoints
node tests/realtime.mjs --live
```

### Safety Nets & Test Coverage

| Suite | File | What It Protects |
| :--- | :--- | :--- |
| **🛡️ Tripwire Guards** | [`tests/guards.test.js`](tests/guards.test.js) | Enforces **100% SHA-256 byte parity** between `HintaTutka.user.js` and `extension-mv3/hintatutka-core.js`, version sync across manifests, valid `selectors.json`, valid SVG banner, compiled `docs/index.html`, and zero local developer path leaks. |
| **🏪 161-Store Matrix** | [`tests/stores.test.js`](tests/stores.test.js) & [`tests/stress-100k-matrix.test.js`](tests/stress-100k-matrix.test.js) | Validates unique configs, CSS selector syntax, hostname matching, category archetypes, and **100,000 synthetic products** across all 161 stores with 0 failures. |
| **🚀 v11.0 Expansion Suite** | [`tests/v11-expansion.test.js`](tests/v11-expansion.test.js) | Tests all 54 new stores, OEM/EU route gates, `Amazon.se` SEK→EUR 25.5% VAT landed cost, DE-vs-SE best picker, `MPB.com` camera parser, Thomann/DIY/Pet direct scrapers, `Nettivene`/`Nettikaravaani`/`Nettikone` engines, and background price-drop alerts. |
| **🎯 Precision & Entity Resolution** | [`tests/precision.test.js`](tests/precision.test.js) & [`tests/entity-resolution.test.js`](tests/entity-resolution.test.js) | Prevents cross-generation & cross-tier mismatches (iPhones, GPUs, CPUs, micro-ATX vs ATX, storage, cameras/lenses, vehicles & motorcycles). |
| **🎨 UI & Vehicle Charts** | [`tests/ui-v10.test.js`](tests/ui-v10.test.js) & [`tests/vehicles-and-cameras.test.js`](tests/vehicles-and-cameras.test.js) | Guards zero-emoji chrome, monochrome/duotone SVG icons, Light/Dark contrast, Apple-Stocks charts, comparable filtering/sorting, and MV3/Firefox popup controls. |
| **🌐 Real-Time Live Canaries** | [`tests/realtime.mjs`](tests/realtime.mjs) | Fires live queries against Amazon.de and Hinta.fi to catch storefront DOM changes in real time. |

---

## 🏪 Supported Stores (161)

HintaTutka works across localized paths (`/fi/`, `/en/`, `/sv/`) and Single-Page Applications (History API hooks):

| Category | Supported Storefronts |
| :--- | :--- |
| **Electronics, OEM & Appliances** | Verkkokauppa.com, Gigantti, Power, Veikon Kone, Euronics, HobbyHall, Bigbox, Coolshop, CDON, Apple Store, Samsung Store, Lenovo Store, Elisa, Telia, DNA |
| **PC Hardware, Gaming & Cameras** | Jimm's, Proshop, Datatronic, Multitronic, Tietokonekauppa.fi, Data-Systems, Komponenttikauppa.fi, Cruzbroker, MaxGaming, VPD, Puolenkuun Pelit, Konsolinet, Kasuplan, Mikromafia, TeraStore, DigiDreamer, CS Megastore, Rajala Pro Shop, Foto Nordic, Kameraliike.fi, Foto Monza, Scandinavian Photo, JAS Kamerakauppa, Telefoto |
| **Music, Pro Audio & Hi-Fi** | Thomann, F-Musiikki, St. Paul's Sound, HifiStudio, MarekSound, Kruunuradio |
| **Vehicles, Boats, Campers & Machinery** | Nettiauto, Tori Autot, Autotie, Autotalli, Nettimoto, Nettivene, Nettikaravaani, Nettikone, Kamux, Saka, Rinta-Jouppi, J. Rinta-Jouppi, K-Auto, Hedin Automotive, Bilar99e, VaihtoPlus, Autolle.com, Veho, Delta Auto, MS-Auto, Kiesi, Vaihtokaara, LänsiAuto, Wetteri, Autokeskus, Motored, Bike World, Biketeam |
| **Auto & Moto Parts / Gear** | Motonet, Biltema, Autodoc.fi, Trodo.fi, Skruvat.fi, 24MX, XLmoto, Storm Motor |
| **Sports, Cycling, Fishing & Outdoor** | XXL, Intersport, Budget Sport, Varuste.net, Scandinavian Outdoor, Stadium, Partioaitta, Haglöfs, Bike-Discount, Bike24, Bikeshop.fi, Outnorth, Ruoto, Retkitukku |
| **Fashion, Design & Department** | Zalando, Boozt, Booztlet, About You, Ellos, Marimekko, Sokos, Stockmann, Finnish Design Shop |
| **Groceries, Supplements & Pharmacy** | S-kaupat.fi, K-Ruoka.fi, Fiksuruoka, Matsmart, Ruohonjuuri, Fitnesstukku, Aminopörssi, PPS-Shop, Yliopiston Apteekki (`ya.fi`), Olo-Apteekki |
| **Beauty, Pets & Everyday** | Lyko, Kicks, Cocopanda, Musti ja Mirri, Zooplus, Peten Koiratarvike, Prisma, Kärkkäinen, Tokmanni, Puuilo, HalpaHalli, Minimani, Rusta, Clas Ohlson, Adlibris, Suomalainen Kirjakauppa |
| **Furniture, Home & DIY** | IKEA, JYSK, Sotka, Asko, Masku, Isku, Veke, Kodin1, K-Rauta, Taloon.com, Netrauta, Bauhaus, IKH, Stark, Byggmax, Jula, Dustin / DustinHome, e-ville, SatShop |
| **Second-Hand & Refurbished** | Tori.fi, Vinted.fi, Huuto.net, Swappie, Taitonetti, Fonum, Kamerastore, MPB.com |
| **Price Aggregators & EU** | Hinta.fi, Hintaseuranta.fi, Amazon.de, Amazon.se *(+ 1-click Geizhals.eu & Idealo.de)* |

---

## 🇫🇮 Suomenkielinen pikaopas

**HintaTutka v11.0** tuo reaaliaikaisen hintavertailun, ajoneuvojen markkinakäyrät, käytettyjen markkinat, EU-hintalaskurin ja automaattiset hinnanlaskuhälytykset suoraan **161 verkkokaupan** sivuille:

- **Välitön hintatuomio sivulla (0-CLS)**: Näet suoraan hinnan vieressä, onko tuote tai ajoneuvo **Edullinen**, **OK** vai **Kallis** verrattuna markkinan halvimpaan ja mediaaniin.
- **EU-vertailu (`Amazon.de` & `Amazon.se`)**: Muuntaa Saksan `19 %` ja Ruotsin `25 %` ALV:n Suomen `25,5 %` ALV-kantaan ja kruunut euroiksi, huomioi ilmaisen toimituksen rajat ja valitsee automaattisesti halvemman.
- **Autot, moottoripyörät, veneet, karavaanit & työkoneet**: Hakee vastaavat ilmoitukset reaaliajassa (**Autotie, Autotalli, Nettimoto, Nettivene, Nettikaravaani, Nettikone**), karsii duplikaatit rekisterinumerolla ja piirtää interaktiiviset **Hintakäyrä / Vuosimallit / Arvonalenema** -kaaviot.
- **Käytettyjen arbitraasi (`Tori.fi`, `Vinted`, `Huuto.net`, `MPB`)**: Tunnistaa alihinnoitellut löydöt (`FLIP +XX €`) ja kamerapuolella myös Euroopan **MPB.com**-hinnat.
- **Automaattiset hinnanlaskuhälytykset**: Chrome- ja Firefox/LibreWolf-laajennus tarkistaa Seurantalistasi taustalla 3 tunnin välein ja lähettää käyttöjärjestelmäilmoituksen hinnan laskiessa.
- **Asennus 10 sekunnissa**: Asenna [Violentmonkey](https://violentmonkey.github.io/) / [Tampermonkey](https://www.tampermonkey.net/) ja klikkaa **[Asenna `HintaTutka.user.js`](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka.user.js)** — tai lataa natiivi laajennus **[Chrome (.zip)](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-MV3-Extension.zip)** / **[Firefox & LibreWolf (.xpi)](https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-Firefox-Extension.xpi)**.

---

## 🗺️ Changelog

### 🚀 v11.0.0 (Latest)
- **🏪 Massive Store Expansion (`107 → 161` Storefronts)**: Added 54 high-impact Finnish, Nordic & EU stores across vehicles (`Tori Autot`, `J. Rinta-Jouppi`, `Kiesi`, `Vaihtokaara`, `LänsiAuto`, `Wetteri`, `Autokeskus`, `Motored`, `Bike World`, `Biketeam`), auto/moto parts & gear (`Autodoc.fi`, `Trodo.fi`, `Skruvat.fi`, `24MX`, `XLmoto`, `Storm Motor`), pro audio & Hi-Fi (`Thomann`, `F-Musiikki`, `St. Paul's Sound`, `HifiStudio`, `MarekSound`, `Kruunuradio`), fashion & design (`Zalando`, `Boozt`, `Booztlet`, `About You`, `Ellos`, `Marimekko`, `Sokos`), cycling & outdoor (`Bike-Discount`, `Bike24`, `Bikeshop.fi`, `Outnorth`, `Ruoto`, `Retkitukku`), everyday/DIY/gaming/supplements (`IKH`, `HalpaHalli`, `Minimani`, `Stark`, `Byggmax`, `Kodin1`, `Coolshop`, `CDON`, `Konsolinet`, `Cocopanda`, `Fitnesstukku`, `Aminopörssi`, `PPS-Shop`, `Olo-Apteekki`), OEM flagships (`Apple Store`, `Samsung Store`, `Lenovo Store`), `Amazon.se`, and `MPB.com`.
- **🇸🇪 Amazon.se Cross-Border Engine & Best-EU Picker**: Parallel `Amazon.de` + `Amazon.se` landed-cost comparison (`SEK → EUR`, `25% → 25.5% ALV`, free ship `≥ 429 SEK`), displaying both live offers and vector Swedish/German/EU flags.
- **📷 MPB.com Used Camera & 7 New Direct Scrapers**: Live `MPB.com` used camera/lens listings merged into the Used tab + direct live scrapers for `Thomann`, `Kärkkäinen`, `Biltema`, `Bauhaus`, `Jula`, `XXL`, and `Musti ja Mirri`.
- **🚤 Boats, Campers & Machinery Market Engine**: Generalized NettiX parser & live comparable pricing/charts for **Nettivene** (boats), **Nettikaravaani** (campers), and **Nettikone** (tractors/machinery) with operating-hours (`h`) extraction and localized chart badges.
- **🔔 Autonomous Background Price-Drop Alerts**: `chrome.alarms` 3-hour Watchlist price monitor in Chrome MV3 & Firefox/LibreWolf with clickable native OS notifications, `-N` toolbar badge, and popup **Alerts ON/OFF** + **Check** controls.
- **📦 Store Publishing Guide**: Added [`STORE_PUBLISHING.md`](STORE_PUBLISHING.md) for AMO, Chrome Web Store, and GreasyFork submissions.

### 🚀 v10.12
- **📈 Premium Apple-Stocks / TradingView Vehicle Charts**: Unified `.ufhpc-chart-box` with smooth sorted `Hintakäyrä` market curve, evenly spaced `Vuosimallit` curve, `Arvonalenema` forecast, TradingView pointed price flags with AAA contrast, breathing beacon, luminous curve glow, vertical gradient hover beam (`#rank/N · Avaa ↗`), and recessed segmented sub-tabs.
- **🔎 Modern Custom Comparable Filtering & Sorting**: Styled dropdown + quick chips (`Halvin`, `Kallein`, `Vähiten ajettu`, `Uusin`, `≤ km`, `Halvemmat`).

### 🚀 v10.0 – v10.11
- **🎨 Studio Obsidian & Light Mode Glass UI**: Zero-emoji monochrome/duotone SVG icon library, Hero Summary Card with Spectrum Gauge, store logo squircles, proportional price bars, severity-coded delta chips, quick-search popup dashboard, and native **Firefox / LibreWolf `.xpi`** packaging.
- **🚗 Live Car & Motorbike Comparable Engine + Camera Stores**: Real-time **Autotie**, **Autotalli**, and **Nettimoto** scraping with Finnish registration plate (`rekkari`) deduplication, mileage-adjusted valuation, plus Finnish camera/lens retailers (`Rajala`, `Foto Monza`, `Telefoto`, `Kamerastore`).

<details>
<summary><b>📜 View Previous Releases (v7.0 – v9.8)</b></summary>

- **v9.8**: PC Build & Hardware Bundle Deconstruction Engine + DIY vs. Prebuilt math.
- **v9.6**: Automated Resale Arbitrage Bot, Suomi-lisä Index, Holt-Winters seasonal smoothing, Self-Healing Selectors, Cloudflare Worker SWR caching.
- **v9.0 – v9.5**: Amazon.de 25.5% VAT Landed Cost, Flip Arbitrage Engine, Club Price Truth Audit, Predictive Buy/Wait AI, MV3 Extension, `node:test` verification suite.
- **v7.0 – v8.1**: Zero-CLS badge anchoring, GS1 EAN checksums, Split-Cent price parser, Watchlist, Bargaining Advisor, Compare Mode, S-Bonus/K-Plussa & `€/kg` calculators.

</details>

---

## 📄 License

Released under the **MIT License** by [**FIMARx**](https://github.com/FIMARx).
