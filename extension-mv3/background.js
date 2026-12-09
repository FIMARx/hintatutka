/**
 * HintaTutka v11.0 — Cross-Browser Background Worker (Chrome MV3 + Firefox/LibreWolf MV2)
 *
 * 1. Off-main-thread cross-origin HTTP fetching with cross-tab deduplication & shared cache.
 * 2. Automatic GitHub version checker + toolbar icon badge (`chrome.action.setBadgeText`).
 * 3. Remote `selectors.json` hot-patch synchronization across all 161 stores.
 * 4. Autonomous periodic Watchlist price-drop monitor (`chrome.alarms` + OS notifications).
 */

const BG_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes raw HTTP cache in Service Worker memory
const BG_CACHE_MAX_ENTRIES = 120;
const UPDATE_CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000; // Check GitHub every 4 hours lazily
const WATCHLIST_ALARM_NAME = 'ht_watchlist_price_check';
const WATCHLIST_CHECK_PERIOD_MIN = 180; // Every 3 hours

const extApi = typeof browser !== 'undefined' ? browser : chrome;
const actionApi = extApi.action || extApi.browserAction;
const IS_FIREFOX = typeof browser !== 'undefined' && typeof browser.runtime?.getBrowserInfo === 'function';

const GITHUB_RAW_SCRIPT_URL = 'https://raw.githubusercontent.com/FIMARx/hintatutka/main/HintaTutka.user.js';
const GITHUB_API_CONTENTS_URL = 'https://api.github.com/repos/FIMARx/hintatutka/contents/HintaTutka.user.js';
const GITHUB_SELECTORS_URL = 'https://raw.githubusercontent.com/FIMARx/hintatutka/main/selectors.json';
const GITHUB_LATEST_MV3_ZIP_URL = 'https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-MV3-Extension.zip';
const FIREFOX_AMO_STORE_URL = 'https://addons.mozilla.org/firefox/addon/hintatutka/';
const LATEST_EXT_DOWNLOAD_URL = IS_FIREFOX ? FIREFOX_AMO_STORE_URL : GITHUB_LATEST_MV3_ZIP_URL;
const UPDATE_STATE_KEY = 'ufhpc_mv3_update_state_v91';
const SELECTORS_STORAGE_KEY = 'ufhpc_remote_selectors_v81';
const WATCHLIST_STORAGE_KEY = 'ufhpc_watchlist_items_v70';
const WATCHLIST_ALERTS_KEY = 'ufhpc_watchlist_alerts_v110';
const WATCHLIST_ALERTS_ENABLED_KEY = 'ufhpc_watchlist_alerts_enabled_v110';
const NOTIFICATION_URLS_STORAGE_KEY = 'ufhpc_notification_urls_v110';
const NOTIFICATION_URL_MAP = new Map();

const bgHttpCache = new Map();
const bgInFlight = new Map();
let lastUpdateCheckTs = 0;
let updateCheckInFlight = false;

function isNewerSemver(remoteVer, localVer) {
    if (!remoteVer || !localVer) return false;
    const r = String(remoteVer).trim().split('.').map(n => parseInt(n, 10) || 0);
    const l = String(localVer).trim().split('.').map(n => parseInt(n, 10) || 0);
    // Normalize 2-part script version (e.g. "9.1") vs 3-part manifest version ("9.1.0")
    const len = Math.max(r.length, l.length);
    for (let i = 0; i < len; i++) {
        const rv = r[i] || 0;
        const lv = l[i] || 0;
        if (rv > lv) return true;
        if (rv < lv) return false;
    }
    return false;
}

function getLocalCoreVersion() {
    try {
        const raw = extApi.runtime.getManifest().version || '11.0.0';
        const parts = raw.split('.');
        return (parts.length === 3 && parts[2] === '0') ? `${parts[0]}.${parts[1]}` : raw;
    } catch (_) {
        return '11.0.0';
    }
}

async function applyToolbarUpdateBadge(hasUpdate) {
    try {
        if (!actionApi?.setBadgeText) return;
        if (hasUpdate) {
            await actionApi.setBadgeBackgroundColor({ color: '#10b981' });
            await actionApi.setBadgeText({ text: 'NEW' });
        } else {
            await actionApi.setBadgeText({ text: '' });
        }
    } catch (_) {}
}

async function getPersistedUpdateState() {
    try {
        const res = await extApi.storage.local.get([UPDATE_STATE_KEY]);
        return res?.[UPDATE_STATE_KEY] || null;
    } catch (_) {
        return null;
    }
}

async function checkExtensionUpdateInBackground(force = false) {
    // Firefox AMO installs auto-update natively via Mozilla Add-ons — never nag AMO users with a "NEW" badge
    // or unsigned GitHub .xpi prompts on background checks; only check GitHub on explicit manual Sync.
    if (IS_FIREFOX && !force) {
        await applyToolbarUpdateBadge(false);
        return null;
    }
    if (!force && updateCheckInFlight) return null;
    const now = Date.now();
    if (!force && lastUpdateCheckTs > 0 && (now - lastUpdateCheckTs) < UPDATE_CHECK_INTERVAL_MS) {
        return null;
    }
    updateCheckInFlight = true;
    try {
    const existingState = await getPersistedUpdateState();
    const persistedTs = Math.max(
        lastUpdateCheckTs,
        Number(existingState?.checkedAt) || 0,
        Number(existingState?.lastAttemptAt) || 0
    );
    if (!force && persistedTs > 0 && (now - persistedTs) < UPDATE_CHECK_INTERVAL_MS) {
        lastUpdateCheckTs = persistedTs;
        return null;
    }
    lastUpdateCheckTs = now;
    try {
        await extApi.storage.local.set({
            [UPDATE_STATE_KEY]: {
                ...(existingState && typeof existingState === 'object' ? existingState : {}),
                lastAttemptAt: now
            }
        });
    } catch (_) {}

    const localVersion = getLocalCoreVersion();
    let remoteVersion = null;

    try {
        const apiRes = await fetch(`${GITHUB_API_CONTENTS_URL}?_t=${now}`, {
            headers: { 'Accept': 'application/vnd.github.v3.raw' },
            cache: 'no-store'
        });
        if (apiRes.ok) {
            const headText = (await apiRes.text()).slice(0, 1200);
            const m = headText.match(/@version\s+([0-9]+(?:\.[0-9]+)*)/i);
            if (m && m[1]) remoteVersion = m[1].trim();
        }
    } catch (_) {}

    if (!remoteVersion) {
        try {
            const rawRes = await fetch(`${GITHUB_RAW_SCRIPT_URL}?_t=${now}`, { cache: 'no-store' });
            if (rawRes.ok) {
                const headText = (await rawRes.text()).slice(0, 1200);
                const m = headText.match(/@version\s+([0-9]+(?:\.[0-9]+)*)/i);
                if (m && m[1]) remoteVersion = m[1].trim();
            }
        } catch (_) {}
    }

    if (!remoteVersion) return null;

    const hasUpdate = isNewerSemver(remoteVersion, localVersion);
    const state = {
        localVersion,
        remoteVersion,
        hasUpdate,
        managedByAmo: IS_FIREFOX,
        checkedAt: now,
        lastAttemptAt: now,
        downloadUrl: LATEST_EXT_DOWNLOAD_URL
    };

    await extApi.storage.local.set({ [UPDATE_STATE_KEY]: state });
    await applyToolbarUpdateBadge(IS_FIREFOX ? false : hasUpdate);
    return state;
    } finally {
        updateCheckInFlight = false;
    }
}

async function syncHotPatchSelectorsNow() {
    try {
        const res = await fetch(`${GITHUB_SELECTORS_URL}?_t=${Date.now()}`, {
            headers: { 'Accept': 'application/json' },
            cache: 'no-store'
        });
        if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
        const json = await res.json();
        if (json && typeof json === 'object' && json.schemaVersion >= 1) {
            const payload = JSON.stringify({ ts: Date.now(), data: json });
            await extApi.storage.local.set({ [SELECTORS_STORAGE_KEY]: payload });
            return { ok: true, updated: json.updated || 'latest' };
        }
        return { ok: false, error: 'Invalid schema' };
    } catch (err) {
        return { ok: false, error: String(err?.message || err) };
    }
}

function pruneBgCache() {
    const now = Date.now();
    for (const [k, entry] of bgHttpCache.entries()) {
        if (now - entry.ts > BG_CACHE_TTL_MS) {
            bgHttpCache.delete(k);
        }
    }
    while (bgHttpCache.size > BG_CACHE_MAX_ENTRIES) {
        const oldestKey = bgHttpCache.keys().next().value;
        if (!oldestKey) break;
        bgHttpCache.delete(oldestKey);
    }
}

function serializeHeaders(headers) {
    const lines = [];
    try {
        headers.forEach((value, key) => {
            lines.push(`${key}: ${value}`);
        });
    } catch (_) {}
    return lines.join('\r\n');
}

async function performBackgroundFetch({ url, method = 'GET', headers = {}, data = undefined, timeout = 8500 }) {
    // Piggyback periodic non-blocking GitHub update + selector hot-patch check every 4h
    if ((Date.now() - lastUpdateCheckTs) >= UPDATE_CHECK_INTERVAL_MS) {
        checkExtensionUpdateInBackground(false).catch(() => {});
    }

    const bodyKey = (method !== 'GET' && method !== 'HEAD' && data !== undefined) ? `::${String(data).slice(0, 180)}` : '';
    const cacheKey = `${method}::${url}::${headers.Accept || ''}${bodyKey}`;
    if (method === 'GET') {
        const hit = bgHttpCache.get(cacheKey);
        if (hit && (Date.now() - hit.ts) < BG_CACHE_TTL_MS) {
            return { ...hit.payload, fromBgCache: true };
        }
    }

    const existing = bgInFlight.get(cacheKey);
    if (existing) return existing;

    const task = (async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), Math.max(1500, Number(timeout) || 8500));
        try {
            const safeHeaders = new Headers();
            if (headers && typeof headers === 'object') {
                for (const [k, v] of Object.entries(headers)) {
                    const low = k.toLowerCase();
                    if (low === 'user-agent' || low === 'host' || low === 'cookie' || low === 'origin') continue;
                    if (v !== undefined && v !== null) safeHeaders.set(k, String(v));
                }
            }
            if (!safeHeaders.has('Accept-Language')) {
                safeHeaders.set('Accept-Language', 'fi-FI,fi;q=0.9,en;q=0.8');
            }

            const fetchOpts = {
                method,
                headers: safeHeaders,
                redirect: 'follow',
                credentials: 'omit',
                signal: controller.signal
            };
            if (method !== 'GET' && method !== 'HEAD' && data !== undefined) {
                fetchOpts.body = typeof data === 'string' ? data : JSON.stringify(data);
            }

            const res = await fetch(url, fetchOpts);

            const responseText = await res.text();
            const payload = {
                ok: true,
                status: res.status,
                statusText: res.statusText || '',
                finalUrl: res.url || url,
                responseHeaders: serializeHeaders(res.headers),
                responseText
            };

            if (method === 'GET' && res.status >= 200 && res.status < 300 && responseText.length < 950000) {
                pruneBgCache();
                bgHttpCache.set(cacheKey, { ts: Date.now(), payload });
            }
            return payload;
        } catch (err) {
            const isTimeout = err?.name === 'AbortError';
            return {
                ok: false,
                isTimeout,
                error: String(err?.message || err || 'Network error')
            };
        } finally {
            clearTimeout(timer);
        }
    })().finally(() => {
        bgInFlight.delete(cacheKey);
    });

    bgInFlight.set(cacheKey, task);
    return task;
}

function extractObservedPriceFromHtml(html) {
    if (!html || typeof html !== 'string') return null;
    const parseNum = (raw) => {
        if (raw === null || raw === undefined) return null;
        const cleaned = String(raw).replace(/[\u00A0\u202F\s]/g, '').replace(/€/g, '').replace(',', '.');
        const n = parseFloat(cleaned);
        return (Number.isFinite(n) && n >= 1 && n <= 2500000) ? Math.round(n * 100) / 100 : null;
    };
    // 1. Hinta.fi lowPrice / hv-price-min
    const lowM = html.match(/itemprop=["']lowPrice["'][^>]*content=["']([\d.,\s]+)["']/i)
        || html.match(/class=["'][^"']*hv-price-min[^"']*["'][^>]*>([^<]{1,24})</i);
    if (lowM) {
        const p = parseNum(lowM[1]);
        if (p) return p;
    }
    // 2. Meta price tags (product:price:amount / og:price:amount / itemprop="price")
    const metaM = html.match(/(?:property|name)=["'](?:product|og):price:amount["'][^>]*content=["']([\d.,\s]+)["']/i)
        || html.match(/content=["']([\d.,\s]+)["'][^>]*(?:property|name)=["'](?:product|og):price:amount["']/i)
        || html.match(/itemprop=["']price["'][^>]*content=["']([\d.,\s]+)["']/i);
    if (metaM) {
        const p = parseNum(metaM[1]);
        if (p) return p;
    }
    // 3. Alma NettiX vehicle price / JSON-LD "price"
    const vehM = html.match(/"item_vehicle_price"\s*:\s*"?(\d+(?:\.\d+)?)"?/i)
        || html.match(/"lowPrice"\s*:\s*"?(\d+(?:\.\d+)?)"?/i)
        || html.match(/"price"\s*:\s*"?(\d+(?:\.\d+)?)"?/i);
    if (vehM) {
        const p = parseNum(vehM[1]);
        if (p) return p;
    }
    return null;
}

async function applyPriceDropBadge(dropCount) {
    try {
        if (!actionApi?.setBadgeText) return;
        const upd = await getPersistedUpdateState();
        if (upd?.hasUpdate) return; // Don't overwrite "NEW" extension update badge
        if (dropCount > 0) {
            await actionApi.setBadgeBackgroundColor({ color: '#10b981' });
            await actionApi.setBadgeText({ text: `-${Math.min(99, dropCount)}` });
        } else {
            await actionApi.setBadgeText({ text: '' });
        }
    } catch (_) {}
}

let watchlistCheckInFlight = false;
async function checkWatchlistPriceDrops(force = false) {
    if (watchlistCheckInFlight) return { ok: true, skipped: true };
    watchlistCheckInFlight = true;
    try {
        const stored = await extApi.storage.local.get([WATCHLIST_STORAGE_KEY, WATCHLIST_ALERTS_ENABLED_KEY]);
        const enabled = stored?.[WATCHLIST_ALERTS_ENABLED_KEY] !== false;
        if (!force && !enabled) {
            return { ok: true, disabled: true, checkedCount: 0, dropCount: 0, drops: [] };
        }
        let items = [];
        try {
            const raw = stored?.[WATCHLIST_STORAGE_KEY];
            items = Array.isArray(raw) ? raw : JSON.parse(raw || '[]');
            if (!Array.isArray(items)) items = [];
        } catch (_) {
            items = [];
        }
        if (items.length === 0) {
            await applyPriceDropBadge(0);
            return { ok: true, checkedCount: 0, dropCount: 0, drops: [], items: [] };
        }

        const now = Date.now();
        const drops = [];
        let checkedCount = 0;
        const maxToCheck = Math.min(12, items.length);

        for (let i = 0; i < maxToCheck; i++) {
            const item = items[i];
            const targetUrl = item?.hintaUrl || item?.url;
            if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) continue;
            try {
                const res = await performBackgroundFetch({ url: targetUrl, method: 'GET', timeout: 6500 });
                if (!res?.ok || !res.responseText) continue;
                const freshPrice = extractObservedPriceFromHtml(res.responseText);
                if (!freshPrice) continue;

                checkedCount++;
                const prevBest = Number(item.lowestPrice) || Number(item.initialPrice) || freshPrice;
                const initPrice = Number(item.initialPrice) || freshPrice;
                item.latestPrice = freshPrice;
                item.lastCheckedAt = now;
                if (!Number.isFinite(Number(item.lowestPrice)) || freshPrice < Number(item.lowestPrice)) {
                    item.lowestPrice = freshPrice;
                }

                const hitTarget = Number.isFinite(Number(item.targetPrice)) && Number(item.targetPrice) > 0 && freshPrice <= Number(item.targetPrice);
                const droppedMeaningfully = freshPrice < (prevBest - Math.max(1, prevBest * 0.015));
                if (droppedMeaningfully || hitTarget) {
                    const dropEur = Math.round(Math.max(0, prevBest - freshPrice));
                    drops.push({
                        name: item.name || 'Tuote',
                        url: item.url || targetUrl,
                        oldPrice: prevBest,
                        newPrice: freshPrice,
                        dropEur
                    });
                }
            } catch (_) {}
            // Polite spacing between watchlist checks
            if (i + 1 < maxToCheck) {
                await new Promise(r => setTimeout(r, 250));
            }
        }

        const alertState = {
            checkedAt: now,
            checkedCount,
            dropCount: drops.length,
            drops
        };
        await extApi.storage.local.set({
            [WATCHLIST_STORAGE_KEY]: JSON.stringify(items),
            [WATCHLIST_ALERTS_KEY]: alertState
        });

        await applyPriceDropBadge(drops.length);

        // Fire crisp OS notification for price drops
        if (drops.length > 0 && extApi.notifications?.create) {
            const first = drops[0];
            const notifId = `ht_drop_${now}`;
            NOTIFICATION_URL_MAP.set(notifId, first.url);
            // Persist mapping so clicks still open the deal after MV3 Service Worker / MV2 event-page sleep
            try {
                const prevNotifStore = await extApi.storage.local.get([NOTIFICATION_URLS_STORAGE_KEY]);
                const persistedMap = (prevNotifStore?.[NOTIFICATION_URLS_STORAGE_KEY] && typeof prevNotifStore[NOTIFICATION_URLS_STORAGE_KEY] === 'object')
                    ? { ...prevNotifStore[NOTIFICATION_URLS_STORAGE_KEY] }
                    : {};
                persistedMap[notifId] = first.url;
                const keys = Object.keys(persistedMap);
                if (keys.length > 20) {
                    for (const oldKey of keys.slice(0, keys.length - 20)) delete persistedMap[oldKey];
                }
                await extApi.storage.local.set({ [NOTIFICATION_URLS_STORAGE_KEY]: persistedMap });
            } catch (_) {}
            const dropTag = first.dropEur > 0 ? ` (-${first.dropEur} €)` : '';
            const title = drops.length === 1
                ? `HintaTutka: Hinta laski${dropTag}!`
                : `HintaTutka: ${drops.length} seurattua tuotetta halpeni!`;
            const message = drops.length === 1
                ? `${first.name} — nyt ${first.newPrice.toFixed(2).replace('.', ',')} € (oli ${first.oldPrice.toFixed(2).replace('.', ',')} €)`
                : `${first.name} (${first.newPrice.toFixed(0)} €) + ${drops.length - 1} muuta`;
            try {
                extApi.notifications.create(notifId, {
                    type: 'basic',
                    iconUrl: 'icons/icon128.png',
                    title,
                    message
                });
            } catch (_) {}
        }

        return { ok: true, ...alertState, items };
    } finally {
        watchlistCheckInFlight = false;
    }
}

function scheduleWatchlistAlarm() {
    try {
        if (extApi.alarms?.create) {
            extApi.alarms.create(WATCHLIST_ALARM_NAME, {
                delayInMinutes: 15,
                periodInMinutes: WATCHLIST_CHECK_PERIOD_MIN
            });
        }
    } catch (_) {}
}

if (extApi.alarms?.onAlarm) {
    extApi.alarms.onAlarm.addListener((alarm) => {
        if (alarm?.name === WATCHLIST_ALARM_NAME) {
            checkWatchlistPriceDrops(false).catch(() => {});
        }
    });
}

if (extApi.notifications?.onClicked) {
    extApi.notifications.onClicked.addListener(async (notifId) => {
        let targetUrl = NOTIFICATION_URL_MAP.get(notifId);
        if (!targetUrl) {
            try {
                const stored = await extApi.storage.local.get([NOTIFICATION_URLS_STORAGE_KEY]);
                const persistedMap = stored?.[NOTIFICATION_URLS_STORAGE_KEY];
                if (persistedMap && typeof persistedMap === 'object' && persistedMap[notifId]) {
                    targetUrl = persistedMap[notifId];
                    const nextMap = { ...persistedMap };
                    delete nextMap[notifId];
                    await extApi.storage.local.set({ [NOTIFICATION_URLS_STORAGE_KEY]: nextMap });
                }
            } catch (_) {}
        } else {
            NOTIFICATION_URL_MAP.delete(notifId);
            try {
                const stored = await extApi.storage.local.get([NOTIFICATION_URLS_STORAGE_KEY]);
                const persistedMap = stored?.[NOTIFICATION_URLS_STORAGE_KEY];
                if (persistedMap && typeof persistedMap === 'object' && persistedMap[notifId]) {
                    const nextMap = { ...persistedMap };
                    delete nextMap[notifId];
                    await extApi.storage.local.set({ [NOTIFICATION_URLS_STORAGE_KEY]: nextMap });
                }
            } catch (_) {}
        }
        if (targetUrl && extApi.tabs?.create) {
            extApi.tabs.create({ url: targetUrl });
        }
    });
}

chrome.runtime.onInstalled.addListener(() => {
    checkExtensionUpdateInBackground(true).catch(() => {});
    syncHotPatchSelectorsNow().catch(() => {});
    scheduleWatchlistAlarm();
});

chrome.runtime.onStartup.addListener(() => {
    checkExtensionUpdateInBackground(false).catch(() => {});
    scheduleWatchlistAlarm();
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg || typeof msg !== 'object') return false;

    if (msg.type === 'HT_BG_FETCH') {
        performBackgroundFetch(msg).then(sendResponse);
        return true;
    }

    if (msg.type === 'HT_CHECK_WATCHLIST') {
        checkWatchlistPriceDrops(Boolean(msg.force)).then(sendResponse);
        return true;
    }

    if (msg.type === 'HT_TOGGLE_ALERTS') {
        const nextEnabled = Boolean(msg.enabled);
        Promise.resolve(extApi.storage.local.set({ [WATCHLIST_ALERTS_ENABLED_KEY]: nextEnabled }))
            .then(() => {
                if (nextEnabled) scheduleWatchlistAlarm();
                sendResponse({ ok: true, enabled: nextEnabled });
            })
            .catch(() => sendResponse({ ok: false }));
        return true;
    }

    if (msg.type === 'HT_CHECK_UPDATE') {
        Promise.all([
            checkExtensionUpdateInBackground(Boolean(msg.force)),
            syncHotPatchSelectorsNow()
        ]).then(([updateState, selectorSync]) => {
            sendResponse({ ok: true, updateState, selectorSync });
        });
        return true;
    }

    if (msg.type === 'HT_CLEAR_CACHE') {
        bgHttpCache.clear();
        Promise.resolve(extApi.storage.local.remove([
            'ufhpc_shared_cache_v94',
            'ufhpc_circuit_breakers_v94',
            'ufhpc_host_pacing_v94',
            'ufhpc_shared_cache_v81',
            'ufhpc_circuit_breakers_v81',
            'ufhpc_host_pacing_v81'
        ])).then(() => {
            sendResponse({ ok: true });
        }).catch(() => {
            sendResponse({ ok: true });
        });
        return true;
    }

    if (msg.type === 'HT_GET_STATS') {
        pruneBgCache();
        sendResponse({
            ok: true,
            localVersion: getLocalCoreVersion(),
            bgCachedUrls: bgHttpCache.size,
            inFlightCount: bgInFlight.size
        });
        return false;
    }

    return false;
});
