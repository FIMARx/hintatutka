# HintaTutka — Official Store Publishing Guide (AMO, Chrome Web Store & GreasyFork)

This guide covers everything required to publish **HintaTutka v11.0.0** to Mozilla Add-ons (AMO), the Chrome Web Store (CWS), and GreasyFork using the pre-built release packages in this repository.

---

## 1. Build Verified Packages Locally

Run from the repository root (ensures 100% SHA-256 parity between Userscript, MV3 Chrome, and Firefox/LibreWolf builds):

```bash
cp HintaTutka.user.js extension-mv3/hintatutka-core.js
node scripts/build-docs.mjs
node scripts/build-zip.mjs
node scripts/build-firefox.mjs
node --test "tests/**/*.test.js"
```

Generated artifacts:
- **Userscript (GreasyFork / OpenUserJS)**: `HintaTutka.user.js`
- **Chrome / Edge / Brave (CWS)**: `HintaTutka-MV3-Extension.zip`
- **Firefox / LibreWolf / Floorp (AMO)**: `HintaTutka-Firefox-Extension.xpi`

---

## 2. Mozilla Add-ons (AMO — Firefox & LibreWolf Signed Release)

- **Official AMO Listing URL**: `https://addons.mozilla.org/firefox/addon/hintatutka/`

Publishing to AMO gives Firefox and LibreWolf users automatic **Mozilla-signed installs** without touching `about:config`.

1. Sign in to [Mozilla Add-on Developer Hub](https://addons.mozilla.org/developers/).
2. Choose **Submit a New Add-on** → select **"On this site"** (public listing) or **"On your own"** (self-distributed signed `.xpi` for GitHub Releases).
3. Upload **`HintaTutka-Firefox-Extension.xpi`**.
   - Manifest already includes `browser_specific_settings.gecko`:
     - `id`: `hintatutka@fimarx.github.io`
     - `strict_min_version`: `109.0`
     - `data_collection_permissions`: `{ "required": ["none"] }`
4. **Source Code Prompt**: Select **"No"** (HintaTutka is unminified, human-readable JavaScript with zero build obfuscation).
5. **Reviewer Notes** (paste verbatim):
   > HintaTutka is a 100% open-source, unminified price-comparison overlay for 161 Finnish, Nordic, and EU storefronts. All cross-origin fetches happen locally from the user's browser (or an optional user-configured Cloudflare Worker URL) strictly to query public price-comparison and marketplace pages (Hinta.fi, Amazon.de, Amazon.se, Tori.fi, Vinted.fi, Huuto.net, Autotie, Autotalli, NettiX portals, and direct store searches). Zero telemetry, zero analytics, zero third-party tracking, and zero personal data collection.

---

## 3. Chrome Web Store (Chrome, Edge, Brave, Opera, Vivaldi)

1. Open the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) (one-time $5 USD developer registration).
2. Click **New Item** and upload **`HintaTutka-MV3-Extension.zip`**.
3. **Store Listing Copy**:
   - **Name**: `HintaTutka — Finnish & EU Real-Time Price Intelligence`
   - **Short Description** (≤132 chars):
     `Real-time Finnish, Nordic & EU price comparison across 161 stores, cars/boats/machinery, Amazon.de/.se VAT landed cost & price alerts.`
   - **Category**: `Shopping`
   - **Languages**: `Finnish`, `English`
4. **Privacy Practices & Permission Justifications**:
   - **Single Purpose**: Real-time price comparison, price history charting, used-market valuation, and watchlist price-drop alerts on supported shopping and vehicle sites.
   - **`storage`**: Stores local cache, user preferences (theme, language, dock side), and the user's local Watchlist.
   - **`alarms`**: Schedules 3-hour background price checks for items the user explicitly added to their Watchlist.
   - **`notifications`**: Displays an OS notification when a watched item drops in price.
   - **`host_permissions`**: Required to fetch public retail/marketplace search results across the 161 supported storefronts and price aggregators from the MV3 Service Worker without CORS blockage.
   - **Data Usage Disclosure**: Certify that HintaTutka collects **zero** personal or browsing data, sells no data, and transmits no analytics to any developer server.

---

## 4. GreasyFork (Userscript Distribution)

1. Sign in to [GreasyFork](https://greasyfork.org/) → **Post a script**.
2. Choose **Sync from URL** (recommended so every GitHub commit auto-updates GreasyFork):
   - Source URL: `https://raw.githubusercontent.com/FIMARx/hintatutka/main/HintaTutka.user.js`
   - Sync type: **Automatic**
3. Set License to **MIT** and add screenshots of the sidebar, Apple-Stocks vehicle charts, and Amazon.de/se cross-border card.

---

## 5. Privacy Policy Summary (for Store Listing Forms)

> **HintaTutka Privacy Policy**
> HintaTutka runs entirely inside your browser. It does not collect, store, transmit, or sell personally identifiable information, browsing history, or analytics. Watchlist entries, UI preferences, and short-lived price caches are stored exclusively in your browser's local extension storage (`chrome.storage.local` / `GM_setValue`). Network requests are made directly from your browser to public retail and price-comparison websites solely to retrieve product pricing, unless you explicitly configure your own self-hosted proxy URL.
