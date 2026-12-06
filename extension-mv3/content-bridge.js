/**
 * HintaTutka v9.0 — MV3 Content-Script Bridge
 *
 * Hydrates cross-domain extension storage (`chrome.storage.local`) and exposes
 * synchronous `GM_getValue` / `GM_setValue` plus off-main-thread `GM_xmlhttpRequest`
 * so `hintatutka-core.js` runs natively in Manifest V3 with zero UI-thread blocking.
 */
(function () {
    'use strict';

    globalThis.__HT_MV3_EXTENSION__ = true;
    const WATCHLIST_KEY = 'ufhpc_watchlist_items_v70';
    const PROXY_URL_KEY = 'ufhpc_proxy_url_v90';
    const memStore = Object.create(null);

    // Keep reference to native Storage.prototype.setItem before patching so extension->local sync never loops
    let origSetItem = null;
    try {
        origSetItem = Storage.prototype.setItem;
    } catch (_) {}

    function writeLocalQuietly(key, value) {
        try {
            if (value === undefined || value === null || value === '') {
                localStorage.removeItem(key);
            } else if (origSetItem) {
                origSetItem.call(localStorage, key, String(value));
            } else {
                localStorage.setItem(key, String(value));
            }
        } catch (_) {}
    }

    // Pre-hydrate all persisted HintaTutka keys from chrome.storage.local immediately
    let resolveStorageReady = null;
    globalThis.__HT_MV3_STORAGE_READY__ = new Promise((resolve) => {
        resolveStorageReady = resolve;
    });

    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        chrome.storage.local.get(null, (items) => {
            try {
                if (chrome.runtime?.lastError || !items) return;
                for (const [k, v] of Object.entries(items)) {
                    memStore[k] = v;
                }
                // Sync authoritative global proxy URL & cross-domain watchlist into page-isolated localStorage
                try {
                    if (typeof items[PROXY_URL_KEY] === 'string') {
                        writeLocalQuietly(PROXY_URL_KEY, items[PROXY_URL_KEY]);
                    }
                    if (typeof items[WATCHLIST_KEY] === 'string') {
                        // Authoritative cross-domain state (including '[]' after popup deletions) always wins
                        writeLocalQuietly(WATCHLIST_KEY, items[WATCHLIST_KEY]);
                    } else {
                        // First-run migration: lift any pre-existing page localStorage watchlist up to extension storage
                        const localRaw = localStorage.getItem(WATCHLIST_KEY);
                        if (localRaw && localRaw !== '[]' && localRaw.length > 2) {
                            memStore[WATCHLIST_KEY] = localRaw;
                            chrome.storage.local.set({ [WATCHLIST_KEY]: localRaw });
                        }
                    }
                } catch (_) {}
            } finally {
                if (resolveStorageReady) resolveStorageReady();
            }
        });

        chrome.storage.onChanged.addListener((changes, area) => {
            if (area !== 'local' || !changes) return;
            for (const [k, change] of Object.entries(changes)) {
                if (change.newValue === undefined) {
                    delete memStore[k];
                } else {
                    memStore[k] = change.newValue;
                }
                if (k === PROXY_URL_KEY) {
                    writeLocalQuietly(PROXY_URL_KEY, change.newValue ? String(change.newValue) : '');
                } else if (k === WATCHLIST_KEY) {
                    writeLocalQuietly(WATCHLIST_KEY, change.newValue !== undefined ? String(change.newValue) : '');
                }
            }
        });
    } else if (resolveStorageReady) {
        resolveStorageReady();
    }

    // Mirror localStorage Watchlist/Proxy updates up to chrome.storage.local so the toolbar popup & other domains stay synced
    try {
        if (origSetItem) {
            Storage.prototype.setItem = function (key, value) {
                origSetItem.call(this, key, value);
                if ((key === WATCHLIST_KEY || key === PROXY_URL_KEY) && typeof chrome !== 'undefined' && chrome.storage?.local) {
                    const strVal = String(value ?? '');
                    memStore[key] = strVal;
                    chrome.storage.local.set({ [key]: strVal });
                }
            };
        }
    } catch (_) {}

    globalThis.GM_getValue = function (key, defaultValue) {
        if (Object.prototype.hasOwnProperty.call(memStore, key)) {
            return memStore[key];
        }
        try {
            const ls = localStorage.getItem(key);
            if (ls !== null) return ls;
        } catch (_) {}
        return defaultValue;
    };

    globalThis.GM_setValue = function (key, value) {
        memStore[key] = value;
        if (key === WATCHLIST_KEY || key === PROXY_URL_KEY) {
            writeLocalQuietly(key, value);
        }
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
            chrome.storage.local.set({ [key]: value });
        }
    };

    globalThis.GM_deleteValue = function (key) {
        delete memStore[key];
        if (key === WATCHLIST_KEY || key === PROXY_URL_KEY) {
            writeLocalQuietly(key, '');
        }
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
            chrome.storage.local.remove(key);
        }
    };

    globalThis.GM_listValues = function () {
        return Object.keys(memStore);
    };

    globalThis.GM_registerMenuCommand = function () {
        // Handled natively via the Manifest V3 Extension Toolbar Popup (popup.html)
    };

    globalThis.GM_xmlhttpRequest = function (details) {
        if (!details || !details.url) return;

        chrome.runtime.sendMessage(
            {
                type: 'HT_BG_FETCH',
                url: details.url,
                method: details.method || 'GET',
                headers: details.headers || {},
                data: details.data !== undefined ? details.data : undefined,
                timeout: details.timeout || 8500
            },
            (res) => {
                if (chrome.runtime?.lastError || !res) {
                    if (typeof details.onerror === 'function') {
                        details.onerror(new Error(chrome.runtime?.lastError?.message || 'Extension worker unavailable'));
                    }
                    return;
                }

                if (!res.ok) {
                    if (res.isTimeout && typeof details.ontimeout === 'function') {
                        details.ontimeout();
                    } else if (typeof details.onerror === 'function') {
                        details.onerror(new Error(res.error || 'Network error'));
                    }
                    return;
                }

                if (typeof details.onload === 'function') {
                    details.onload({
                        status: res.status,
                        statusText: res.statusText,
                        finalUrl: res.finalUrl || details.url,
                        responseHeaders: res.responseHeaders || '',
                        responseText: res.responseText || ''
                    });
                }
            }
        );
    };
})();
