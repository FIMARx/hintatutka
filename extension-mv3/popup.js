(function () {
    'use strict';

    const PROXY_KEY = 'ufhpc_proxy_url_v90';
    const WATCHLIST_KEY = 'ufhpc_watchlist_items_v70';
    const UPDATE_STATE_KEY = 'ufhpc_mv3_update_state_v91';
    const ALERTS_ENABLED_KEY = 'ufhpc_watchlist_alerts_enabled_v110';

    const verBadge = document.getElementById('ver-badge');
    const checkUpdateBtn = document.getElementById('check-update-btn');
    const checkUpdateLabel = document.getElementById('check-update-label');
    const updateCard = document.getElementById('update-card');
    const updateTitle = document.getElementById('update-title');
    const updateSub = updateCard?.querySelector('.update-sub');
    const updateDownloadLink = document.getElementById('update-download-link');
    const FIREFOX_AMO_URL = 'https://addons.mozilla.org/firefox/addon/hintatutka/';
    const isFirefox = typeof browser !== 'undefined' && typeof browser.runtime?.getBrowserInfo === 'function';
    if (isFirefox && updateDownloadLink) {
        updateDownloadLink.href = FIREFOX_AMO_URL;
        updateDownloadLink.textContent = 'Open Firefox Add-ons (AMO) ↗';
        if (updateSub) {
            updateSub.innerHTML = 'Firefox updates HintaTutka automatically via Mozilla Add-ons — or open <code>about:addons</code> → gear icon → <b>Check for Updates</b>.';
        }
    }
    const quickSearchForm = document.getElementById('quick-search-form');
    const quickSearchInput = document.getElementById('quick-search-input');
    const proxyInput = document.getElementById('proxy-input');
    const proxyPill = document.getElementById('proxy-pill');
    const saveProxyBtn = document.getElementById('save-proxy-btn');
    const clearCacheBtn = document.getElementById('clear-cache-btn');
    const cacheStat = document.getElementById('cache-stat');
    const watchListEl = document.getElementById('watch-list');
    const watchCountEl = document.getElementById('watch-count');
    const checkWatchBtn = document.getElementById('check-watch-btn');
    const toggleAlertsBtn = document.getElementById('toggle-alerts-btn');
    const statusMsg = document.getElementById('status-msg');

    let currentWatchlist = [];
    let alertsEnabled = true;

    function renderAlertsToggle(enabled) {
        alertsEnabled = enabled !== false;
        if (!toggleAlertsBtn) return;
        toggleAlertsBtn.textContent = alertsEnabled ? 'Alerts ON' : 'Alerts OFF';
        toggleAlertsBtn.style.color = alertsEnabled ? '#34d399' : '#94a3b8';
    }

    function flashStatus(text) {
        statusMsg.textContent = text;
        setTimeout(() => {
            if (statusMsg.textContent === text) statusMsg.textContent = '';
        }, 3200);
    }

    function formatPrice(val) {
        const num = Number(val);
        if (!Number.isFinite(num) || num <= 0) return '—';
        return `${num.toFixed(2).replace('.', ',')} €`;
    }

    function updateProxyBadge(url) {
        if (url) {
            proxyPill.textContent = 'Edge Proxy ON';
            proxyPill.style.color = '#34d399';
        } else {
            proxyPill.textContent = 'Direct';
            proxyPill.style.color = '#94a3b8';
        }
    }

    function renderUpdateState(state) {
        if (!state || !state.hasUpdate) {
            updateCard.classList.remove('is-visible');
            return;
        }
        updateTitle.textContent = isFirefox
            ? `Update Rolling Out on AMO (v${state.localVersion} → v${state.remoteVersion})`
            : `Update Available (v${state.localVersion} → v${state.remoteVersion})`;
        if (isFirefox) {
            updateDownloadLink.href = FIREFOX_AMO_URL;
        } else if (state.downloadUrl) {
            updateDownloadLink.href = state.downloadUrl;
        }
        updateCard.classList.add('is-visible');
    }

    function renderWatchlist(rawOrArray) {
        let items = [];
        if (Array.isArray(rawOrArray)) {
            items = rawOrArray;
        } else {
            try {
                items = JSON.parse(rawOrArray || '[]');
                if (!Array.isArray(items)) items = [];
            } catch (_) {
                items = [];
            }
        }
        currentWatchlist = items;
        watchCountEl.textContent = String(items.length);

        watchListEl.innerHTML = '';
        if (items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'hint';
            empty.textContent = 'Open any product on Verkkokauppa, Jimm\'s, Gigantti, Power, Prisma or Tori and click the star icon to track it here.';
            watchListEl.appendChild(empty);
            return;
        }

        items.slice(0, 20).forEach((item, idx) => {
            const row = document.createElement('div');
            row.className = 'watch-row';

            const a = document.createElement('a');
            a.className = 'watch-link';
            a.href = item.url || '#';
            a.target = '_blank';
            a.rel = 'noopener noreferrer';

            const metaCol = document.createElement('div');
            metaCol.className = 'watch-meta-col';

            const nameSpan = document.createElement('span');
            nameSpan.className = 'watch-name';
            nameSpan.textContent = item.name || 'Product';

            const subSpan = document.createElement('span');
            subSpan.className = 'watch-sub';
            const subParts = [item.store, item.dateAdded].filter(Boolean);
            subSpan.textContent = subParts.join(' · ') || 'HintaTutka';

            metaCol.appendChild(nameSpan);
            metaCol.appendChild(subSpan);

            const priceCol = document.createElement('div');
            priceCol.className = 'watch-price-col';

            const priceSpan = document.createElement('span');
            priceSpan.className = 'watch-price';
            const initNum = Number(item.initialPrice);
            const latestNum = Number(item.latestPrice);
            const lowNum = Number(item.lowestPrice);
            const displayNum = (Number.isFinite(latestNum) && latestNum > 0)
                ? latestNum
                : ((Number.isFinite(lowNum) && lowNum > 0) ? lowNum : initNum);
            priceSpan.textContent = formatPrice(displayNum);
            priceCol.appendChild(priceSpan);

            const refLow = (Number.isFinite(latestNum) && latestNum > 0) ? latestNum : lowNum;
            if (Number.isFinite(initNum) && Number.isFinite(refLow) && refLow > 0 && refLow < initNum - 1) {
                const delta = document.createElement('span');
                delta.className = 'watch-delta';
                delta.textContent = `-${Math.round(initNum - refLow)} €`;
                delta.title = item.lowestStore
                    ? `Was ${formatPrice(initNum)} · Lowest: ${formatPrice(lowNum || refLow)} (${item.lowestStore})`
                    : `Was ${formatPrice(initNum)} · Lowest: ${formatPrice(lowNum || refLow)}`;
                priceCol.appendChild(delta);
            }

            a.appendChild(metaCol);
            a.appendChild(priceCol);

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'watch-del';
            delBtn.title = 'Remove from watchlist';
            delBtn.innerHTML = '<svg class="ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
            delBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const updated = currentWatchlist.slice();
                updated.splice(idx, 1);
                chrome.storage.local.set({ [WATCHLIST_KEY]: JSON.stringify(updated) }, () => {
                    renderWatchlist(updated);
                    flashStatus('Removed from watchlist');
                });
            });

            row.appendChild(a);
            row.appendChild(delBtn);
            watchListEl.appendChild(row);
        });
    }

    if (quickSearchForm && quickSearchInput) {
        quickSearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const q = quickSearchInput.value.trim();
            if (!q) return;
            const targetUrl = `https://hinta.fi/haku?q=${encodeURIComponent(q)}`;
            if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
                chrome.tabs.create({ url: targetUrl });
            } else {
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
            }
        });
    }

    chrome.storage.local.get([PROXY_KEY, WATCHLIST_KEY, UPDATE_STATE_KEY, ALERTS_ENABLED_KEY], (res) => {
        const savedProxy = String(res?.[PROXY_KEY] || '').trim();
        proxyInput.value = savedProxy;
        updateProxyBadge(savedProxy);
        renderAlertsToggle(res?.[ALERTS_ENABLED_KEY] !== false);
        if (res?.[WATCHLIST_KEY]) {
            renderWatchlist(res[WATCHLIST_KEY]);
        }
        if (res?.[UPDATE_STATE_KEY]) {
            renderUpdateState(res[UPDATE_STATE_KEY]);
        }
    });

    if (toggleAlertsBtn) {
        toggleAlertsBtn.addEventListener('click', () => {
            const nextVal = !alertsEnabled;
            chrome.runtime.sendMessage({ type: 'HT_TOGGLE_ALERTS', enabled: nextVal }, (res) => {
                renderAlertsToggle(res?.enabled ?? nextVal);
                flashStatus(nextVal ? 'Background price alerts enabled (every 3h)' : 'Background price alerts paused');
            });
        });
    }

    if (checkWatchBtn) {
        checkWatchBtn.addEventListener('click', () => {
            checkWatchBtn.textContent = '...';
            chrome.runtime.sendMessage({ type: 'HT_CHECK_WATCHLIST', force: true }, (res) => {
                checkWatchBtn.textContent = 'Check';
                if (res?.items) renderWatchlist(res.items);
                if (res?.dropCount > 0) {
                    flashStatus(`${res.dropCount} price drop${res.dropCount > 1 ? 's' : ''} detected!`);
                } else {
                    flashStatus(`Checked ${res?.checkedCount || 0} tracked item(s) — up to date`);
                }
            });
        });
    }

    chrome.runtime.sendMessage({ type: 'HT_GET_STATS' }, (res) => {
        if (res?.ok) {
            cacheStat.textContent = `${res.bgCachedUrls} cached`;
            if (res.localVersion) verBadge.textContent = `v${res.localVersion}`;
        }
    });

    checkUpdateBtn.addEventListener('click', () => {
        if (checkUpdateLabel) checkUpdateLabel.textContent = '...';
        chrome.runtime.sendMessage({ type: 'HT_CHECK_UPDATE', force: true }, (res) => {
            if (checkUpdateLabel) checkUpdateLabel.textContent = 'Sync';
            if (res?.updateState) {
                renderUpdateState(res.updateState);
                if (res.updateState.hasUpdate) {
                    flashStatus(`New version v${res.updateState.remoteVersion} found!`);
                } else {
                    flashStatus(`Up to date (v${res.updateState.localVersion}) + selectors synced`);
                }
            } else {
                flashStatus('Selectors hot-patched');
            }
        });
    });

    saveProxyBtn.addEventListener('click', () => {
        const cleaned = proxyInput.value.trim().replace(/\/proxy\/?$/i, '').replace(/\/+$/, '');
        if (cleaned && !/^https?:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[^\s]*)?$/i.test(cleaned)) {
            flashStatus('Invalid HTTPS URL');
            return;
        }
        proxyInput.value = cleaned;
        chrome.storage.local.set({ [PROXY_KEY]: cleaned }, () => {
            updateProxyBadge(cleaned);
            flashStatus(cleaned ? 'Serverless Proxy saved' : 'Switched to Direct Mode');
        });
    });

    clearCacheBtn.addEventListener('click', () => {
        chrome.runtime.sendMessage({ type: 'HT_CLEAR_CACHE' }, () => {
            cacheStat.textContent = '0 cached';
            flashStatus('Shared cache cleared');
        });
    });
})();
