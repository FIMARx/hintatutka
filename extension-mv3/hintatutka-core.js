// ==UserScript==
// @name         HintaTutka
// @namespace    https://github.com/FIMARx/hintatutka
// @version      10.8.0
// @description  Suomen älykkäin hintatutka (v10.8.0): 106 kauppaa sis. kamerat & objektiivit (Rajala, Foto Nordic, Kameraliike ym.), X-Ray-tunnistus & Firefox/LibreWolf
// @author       FIMARx
// @icon         https://raw.githubusercontent.com/FIMARx/hintatutka/main/extension-mv3/icons/icon128.png
// @homepageURL  https://github.com/FIMARx/hintatutka
// @supportURL   https://github.com/FIMARx/hintatutka/issues
// @downloadURL  https://raw.githubusercontent.com/FIMARx/hintatutka/main/HintaTutka.user.js
// @updateURL    https://raw.githubusercontent.com/FIMARx/hintatutka/main/HintaTutka.user.js
// @match        https://*.hinta.fi/*
// @match        https://hinta.fi/*
// @match        https://*.hintaseuranta.fi/*
// @match        https://hintaseuranta.fi/*
// @match        https://*.verkkokauppa.com/*
// @match        https://*.gigantti.fi/*
// @match        https://*.power.fi/*
// @match        https://*.proshop.fi/*
// @match        https://*.jimms.fi/*
// @match        https://*.datatronic.fi/*
// @match        https://*.multitronic.fi/*
// @match        https://*.tietokonekauppa.fi/*
// @match        https://*.data-systems.fi/*
// @match        https://*.komponenttikauppa.fi/*
// @match        https://*.cruzbroker.fi/*
// @match        https://*.maxgaming.fi/*
// @match        https://*.vpd.fi/*
// @match        https://*.puolenkuunpelit.com/*
// @match        https://*.veikonkone.fi/*
// @match        https://*.euronics.fi/*
// @match        https://*.karkkainen.com/*
// @match        https://*.prisma.fi/*
// @match        https://*.telia.fi/*
// @match        https://*.elisa.fi/*
// @match        https://*.dna.fi/*
// @match        https://*.hobbyhall.fi/*
// @match        https://*.bigbox.fi/*
// @match        https://*.kasuplan.fi/*
// @match        https://*.mikromafia.fi/*
// @match        https://*.terastore.fi/*
// @match        https://*.digidreamer.fi/*
// @match        https://*.csmegastore.fi/*
// @match        https://*.csmegastore.com/*
// @match        https://*.e-ville.com/*
// @match        https://*.satshop.fi/*
// @match        https://*.dustinhome.fi/*
// @match        https://*.dustin.fi/*
// @match        https://*.amazon.de/*
// @match        https://*.tori.fi/*
// @match        https://*.vinted.fi/*
// @match        https://vinted.fi/*
// @match        https://*.huuto.net/*
// @match        https://huuto.net/*
// @match        https://*.swappie.com/*
// @match        https://swappie.com/*
// @match        https://*.taitonetti.fi/*
// @match        https://*.fonum.fi/*
// @match        https://*.xxl.fi/*
// @match        https://*.varuste.net/*
// @match        https://*.intersport.fi/*
// @match        https://*.budgetsport.fi/*
// @match        https://budgetsport.fi/*
// @match        https://*.haglofs.com/*
// @match        https://haglofs.com/*
// @match        https://*.partioaitta.fi/*
// @match        https://partioaitta.fi/*
// @match        https://*.scandinavianoutdoor.fi/*
// @match        https://*.stadium.fi/*
// @match        https://*.ya.fi/*
// @match        https://*.lyko.com/*
// @match        https://*.kicks.fi/*
// @match        https://*.mustijamirri.fi/*
// @match        https://*.zooplus.fi/*
// @match        https://*.petenkoiratarvike.com/*
// @match        https://*.adlibris.com/*
// @match        https://*.suomalainen.com/*
// @match        https://*.taloon.com/*
// @match        https://*.netrauta.fi/*
// @match        https://*.s-kaupat.fi/*
// @match        https://*.k-ruoka.fi/*
// @match        https://*.fiksuruoka.fi/*
// @match        https://*.matsmart.fi/*
// @match        https://*.ruohonjuuri.fi/*
// @match        https://*.tokmanni.fi/*
// @match        https://*.puuilo.fi/*
// @match        https://*.ikea.com/*
// @match        https://*.jysk.fi/*
// @match        https://*.sotka.fi/*
// @match        https://*.asko.fi/*
// @match        https://*.masku.com/*
// @match        https://*.isku.fi/*
// @match        https://*.veke.fi/*
// @match        https://*.finnishdesignshop.fi/*
// @match        https://*.k-rauta.fi/*
// @match        https://*.bauhaus.fi/*
// @match        https://*.motonet.fi/*
// @match        https://*.biltema.fi/*
// @match        https://*.clasohlson.com/*
// @match        https://*.jula.fi/*
// @match        https://*.rusta.com/*
// @match        https://*.stockmann.com/*
// @match        https://*.nettiauto.com/*
// @match        https://*.kamux.fi/*
// @match        https://*.saka.fi/*
// @match        https://*.rinta-jouppi.com/*
// @match        https://*.autotie.fi/*
// @match        https://*.k-auto.fi/*
// @match        https://*.hedinautomotive.fi/*
// @match        https://*.bilar99e.fi/*
// @match        https://*.vaihtoplus.fi/*
// @match        https://*.autolle.com/*
// @match        https://*.veho.fi/*
// @match        https://*.delta.fi/*
// @match        https://*.ms-auto.fi/*
// @match        https://*.nettimoto.com/*
// @match        https://*.nettikaravaani.com/*
// @match        https://*.nettivene.com/*
// @match        https://*.nettikone.com/*
// @match        https://*.rajalacamera.fi/*
// @match        https://rajalacamera.fi/*
// @match        https://*.fotonordic.fi/*
// @match        https://fotonordic.fi/*
// @match        https://*.kameraliike.fi/*
// @match        https://kameraliike.fi/*
// @match        https://*.fotomonza.com/*
// @match        https://fotomonza.com/*
// @match        https://*.scandinavianphoto.fi/*
// @match        https://scandinavianphoto.fi/*
// @match        https://*.jaskamerakauppa.fi/*
// @match        https://jaskamerakauppa.fi/*
// @match        https://*.telefoto.fi/*
// @match        https://telefoto.fi/*
// @match        https://*.kamerastore.com/*
// @match        https://kamerastore.com/*
// @connect      hinta.fi
// @connect      www.hinta.fi
// @connect      hintaseuranta.fi
// @connect      www.hintaseuranta.fi
// @connect      budgetsport.fi
// @connect      www.budgetsport.fi
// @connect      haglofs.com
// @connect      www.haglofs.com
// @connect      partioaitta.fi
// @connect      www.partioaitta.fi
// @connect      www.tori.fi
// @connect      tori.fi
// @connect      www.vinted.fi
// @connect      vinted.fi
// @connect      api.huuto.net
// @connect      www.huuto.net
// @connect      huuto.net
// @connect      www.prisma.fi
// @connect      prisma.fi
// @connect      www.k-rauta.fi
// @connect      k-rauta.fi
// @connect      www.motonet.fi
// @connect      motonet.fi
// @connect      www.puuilo.fi
// @connect      puuilo.fi
// @connect      www.clasohlson.com
// @connect      clasohlson.com
// @connect      html.duckduckgo.com
// @connect      hh40esw4ph-dsn.algolia.net
// @connect      eucs11.ksearchnet.com
// @connect      sik.search.blue.cdtapps.com
// @connect      ruohonjuuri.fi
// @connect      www.ruohonjuuri.fi
// @connect      www.amazon.de
// @connect      amazon.de
// @connect      www.rajalacamera.fi
// @connect      rajalacamera.fi
// @connect      www.fotomonza.com
// @connect      fotomonza.com
// @connect      telefoto.fi
// @connect      www.telefoto.fi
// @connect      www.fotonordic.fi
// @connect      www.kameraliike.fi
// @connect      www.scandinavianphoto.fi
// @connect      jaskamerakauppa.fi
// @connect      kamerastore.com
// @connect      workers.dev
// @connect      raw.githubusercontent.com
// @connect      api.github.com
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // =========================================================================
    // CONFIGURATION & THRESHOLDS
    // =========================================================================
    const SCRIPT_VERSION = '10.8.0';
    const BRAND_LOGO_SVG_MINI = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58 58" width="16" height="16" style="flex-shrink:0;display:block;"><defs><linearGradient id="htMiniBg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#065f46"/><stop offset="100%" stop-color="#0f172a"/></linearGradient><linearGradient id="htMiniBolt" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#a7f3d0"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs><rect x="1.5" y="1.5" width="55" height="55" rx="14.5" fill="url(#htMiniBg)" stroke="#10b981" stroke-opacity="0.78" stroke-width="2.4"/><circle cx="29" cy="29" r="19.5" fill="none" stroke="#34d399" stroke-opacity="0.36" stroke-width="1.8" stroke-dasharray="4 3"/><path d="M32.5 11L18.5 31H29.5L25.5 47L40.5 26.5H29.5L32.5 11Z" fill="url(#htMiniBolt)"/></svg>`;
    const uiSvg = (paths, size = 14) => `<svg class="ufhpc-svg-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    // Sculpted Apple SF Symbols / Linear Duotone SVG Icon System (translucent inner tint + precision stroke)
    const UI_ICONS = {
        star: uiSvg('<polygon points="12 2.4 15.05 8.58 21.85 9.57 16.92 14.37 18.08 21.14 12 17.94 5.92 21.14 7.08 14.37 2.15 9.57 8.95 8.58 12 2.4" fill="currentColor" fill-opacity="0.14"/>', 14.5),
        starFilled: '<svg class="ufhpc-svg-ico" width="14.5" height="14.5" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.4 15.05 8.58 21.85 9.57 16.92 14.37 18.08 21.14 12 17.94 5.92 21.14 7.08 14.37 2.15 9.57 8.95 8.58 12 2.4"/></svg>',
        bell: uiSvg('<path d="M6 8.2a6 6 0 0 1 12 0c0 6.8 2.8 8.8 2.8 8.8H3.2S6 15 6 8.2Z" fill="currentColor" fill-opacity="0.16"/><path d="M10.2 21a2 2 0 0 0 3.6 0"/>', 14.5),
        compare: uiSvg('<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15 21 21"/><path d="M4 4l5 5"/>', 14),
        columns: uiSvg('<rect width="18" height="18" x="3" y="3" rx="3" fill="currentColor" fill-opacity="0.12"/><path d="M12 3v18"/>', 14.5),
        more: uiSvg('<circle cx="12" cy="12" r="1.55" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.55" fill="currentColor" stroke="none"/><circle cx="5.5" cy="12" r="1.55" fill="currentColor" stroke="none"/>', 15),
        close: uiSvg('<path d="M17.5 6.5 6.5 17.5"/><path d="m6.5 6.5 11 11"/>', 14),
        share: uiSvg('<path d="M4 12v7a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 20 19v-7" fill="currentColor" fill-opacity="0.10"/><polyline points="16 6.5 12 2.5 8 6.5"/><line x1="12" x2="12" y1="2.5" y2="15"/>', 14),
        dock: uiSvg('<rect width="18" height="18" x="3" y="3" rx="3"/><path d="M9.5 3v18"/><rect width="6.5" height="18" x="3" y="3" rx="2.5" fill="currentColor" fill-opacity="0.22" stroke="none"/>', 14),
        globe: uiSvg('<circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.13"/><path d="M12 2.5a14 14 0 0 0 0 19 14 14 0 0 0 0-19"/><path d="M2.5 12h19"/>', 14),
        sun: uiSvg('<circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity="0.22"/><path d="M12 2.2v2"/><path d="M12 19.8v2"/><path d="m5.05 5.05 1.4 1.4"/><path d="m17.55 17.55 1.4 1.4"/><path d="M2.2 12h2"/><path d="M19.8 12h2"/><path d="m6.45 17.55-1.4 1.4"/><path d="m18.95 5.05-1.4 1.4"/>', 13.5),
        moon: uiSvg('<path d="M12.2 3a6.4 6.4 0 0 0 8.8 8.8A9 9 0 1 1 12.2 3Z" fill="currentColor" fill-opacity="0.22"/>', 13.5),
        monitor: uiSvg('<rect width="19" height="13" x="2.5" y="3" rx="2.5" fill="currentColor" fill-opacity="0.16"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><line x1="12" x2="12" y1="16" y2="20.5"/>', 13.5),
        refresh: uiSvg('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>', 13.5),
        store: uiSvg('<path d="m2.5 7.5 3.6-4.2A2 2 0 0 1 7.6 2.5h8.8a2 2 0 0 1 1.5.8l3.6 4.2" fill="currentColor" fill-opacity="0.18"/><path d="M4.5 11.5v8A2 2 0 0 0 6.5 21.5h11a2 2 0 0 0 2-2v-8" fill="currentColor" fill-opacity="0.10"/><path d="M2.5 7.5h19v1.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-7 0V7.5Z"/><path d="M14.5 21.5v-4.5a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v4.5"/>', 13.5),
        recycle: uiSvg('<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.8 1.8 0 0 0 0-1.79l-1.22-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>', 13.5),
        chart: uiSvg('<path d="M3 18.5 8.5 12l4.5 4 8-9.5V19H3Z" fill="currentColor" fill-opacity="0.16" stroke="none"/><polyline points="21 6.5 13 15.5 8.5 11.5 3 18"/><polyline points="15.5 6.5 21 6.5 21 12"/>', 13.5),
        trendDown: uiSvg('<polyline points="21 17 13 9 8.5 13.5 3 8"/><polyline points="15.5 17 21 17 21 11.5"/>', 11.5),
        trendUp: uiSvg('<polyline points="21 7 13 15 8.5 10.5 3 16"/><polyline points="15.5 7 21 7 21 12.5"/>', 11.5),
        trendFlat: uiSvg('<path d="M4 12h15"/><polyline points="14.5 7.5 19.5 12 14.5 16.5"/>', 11.5),
        cpu: uiSvg('<rect width="16" height="16" x="4" y="4" rx="2.5" fill="currentColor" fill-opacity="0.14"/><rect width="6" height="6" x="9" y="9" rx="1" fill="currentColor" fill-opacity="0.28"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>', 13.5),
        car: uiSvg('<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" fill="currentColor" fill-opacity="0.16"/><circle cx="7" cy="17" r="2" fill="currentColor" fill-opacity="0.22"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2" fill="currentColor" fill-opacity="0.22"/>', 13.5),
        truck: uiSvg('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" fill="currentColor" fill-opacity="0.16"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" fill="currentColor" fill-opacity="0.10"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>', 12),
        box: uiSvg('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" fill="currentColor" fill-opacity="0.16"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>', 12),
        shield: uiSvg('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" fill="currentColor" fill-opacity="0.18"/>', 12),
        tag: uiSvg('<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" fill="currentColor" fill-opacity="0.18"/><circle cx="7.5" cy="7.5" r=".9" fill="currentColor"/>', 12),
        trophy: uiSvg('<path d="M18 2.5H6v6.8a6 6 0 0 0 12 0V2.5Z" fill="currentColor" fill-opacity="0.22"/><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M5 21.5h14"/><path d="M10 14.8V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 21.5"/><path d="M14 14.8V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 21.5"/>', 11),
        crown: uiSvg('<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" fill="currentColor" fill-opacity="0.22"/><path d="M5 21h14"/>', 11),
        flame: uiSvg('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" fill="currentColor" fill-opacity="0.22"/>', 12.5),
        check: uiSvg('<circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.16" stroke="none"/><polyline points="17.5 8.5 10.2 15.8 6.5 12.2" stroke-width="2.1"/>', 13),
        alert: uiSvg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" fill="currentColor" fill-opacity="0.18"/><path d="M12 9v4"/><path d="M12 17h.01"/>', 13),
        spark: uiSvg('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" fill="currentColor" fill-opacity="0.22"/>', 12.5),
        trash: uiSvg('<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" fill="currentColor" fill-opacity="0.14"/><path d="M3 6h18"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>', 13),
        pin: uiSvg('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" fill="currentColor" fill-opacity="0.18"/><circle cx="12" cy="10" r="3"/>', 11.5),
        bolt: uiSvg('<path d="M13 2 3.5 13.8h8.2L10.8 22 20.5 10.2h-8.2L13 2z" fill="currentColor" fill-opacity="0.24"/>', 12),
        clock: uiSvg('<circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.16"/><polyline points="12 6.5 12 12 15.8 14"/>', 12),
        wrench: uiSvg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="currentColor" fill-opacity="0.16"/>', 12),
        chevronRight: uiSvg('<path d="m9 18 6-6-6-6"/>', 12),
        chevronLeft: uiSvg('<path d="m15 18-6-6 6-6"/>', 12),
        external: uiSvg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>', 11)
    };

    // Crisp Vector Circular Flags (eliminates ugly/boxy Windows Chrome system flag emojis)
    const UI_FLAGS = {
        eu: '<svg class="ufhpc-svg-ico ufhpc-flag-ico" width="13.5" height="13.5" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#1d4ed8" stroke="rgba(255,255,255,0.3)" stroke-width="1"/><g fill="#facc15"><circle cx="12" cy="5.4" r="1.05"/><circle cx="15.3" cy="6.3" r="1.05"/><circle cx="17.7" cy="8.7" r="1.05"/><circle cx="18.6" cy="12" r="1.05"/><circle cx="17.7" cy="15.3" r="1.05"/><circle cx="15.3" cy="17.7" r="1.05"/><circle cx="12" cy="18.6" r="1.05"/><circle cx="8.7" cy="17.7" r="1.05"/><circle cx="6.3" cy="15.3" r="1.05"/><circle cx="5.4" cy="12" r="1.05"/><circle cx="6.3" cy="8.7" r="1.05"/><circle cx="8.7" cy="6.3" r="1.05"/></g></svg>',
        de: '<svg class="ufhpc-svg-ico ufhpc-flag-ico" width="13.5" height="13.5" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="htDeClip"><circle cx="12" cy="12" r="10.2"/></clipPath></defs><g clip-path="url(#htDeClip)"><rect x="1" y="1" width="22" height="7.4" fill="#18181b"/><rect x="1" y="8.4" width="22" height="7.2" fill="#dc2626"/><rect x="1" y="15.6" width="22" height="7.4" fill="#facc15"/></g><circle cx="12" cy="12" r="10.2" fill="none" stroke="rgba(148,163,184,0.38)" stroke-width="1"/></svg>'
    };

    const STORE_BRAND_COLORS = {
        jimms: '#f97316', verkkokauppa: '#ef4444', gigantti: '#2563eb', power: '#f97316',
        proshop: '#06b6d4', datatronic: '#10b981', multitronic: '#8b5cf6', prisma: '#22c55e',
        telia: '#a855f7', elisa: '#3b82f6', dna: '#ec4899', amazon: '#f59e0b',
        tori: '#f43f5e', vinted: '#14b8a6', huuto: '#eab308', ikea: '#2563eb',
        xxl: '#22c55e', motonet: '#ef4444', tokmanni: '#dc2626', puuilo: '#eab308',
        karkkainen: '#3b82f6', hobbyhall: '#8b5cf6', euronics: '#0284c7', veikonkone: '#f59e0b',
        maxgaming: '#14b8a6', tietokonekauppa: '#6366f1', dustin: '#0ea5e9', swappie: '#10b981',
        csmegastore: '#0ea5e9', compusat: '#2563eb', beesting: '#f59e0b', komplett: '#eab308',
        cdon: '#10b981', computersalg: '#2563eb', fcomputer: '#0284c7', goblini: '#16a34a',
        rajala: '#e30613', fotonordic: '#1d4ed8', kameraliike: '#0f766e', fotomonza: '#dc2626',
        scandinavianphoto: '#111827', jaskamerakauppa: '#b91c1c', telefoto: '#0369a1', kamerastore: '#1e293b'
    };

    const STORE_DOMAIN_MAP = {
        jimms: 'jimms.fi', verkkokauppa: 'verkkokauppa.com', gigantti: 'gigantti.fi', power: 'power.fi',
        proshop: 'proshop.fi', datatronic: 'datatronic.fi', multitronic: 'multitronic.fi',
        tietokonekauppa: 'tietokonekauppa.fi', datasystems: 'data-systems.fi',
        komponenttikauppa: 'komponenttikauppa.fi', cruzbroker: 'cruzbroker.fi',
        maxgaming: 'maxgaming.fi', vpd: 'vpd.fi', puolenkuunpelit: 'puolenkuunpelit.com',
        veikonkone: 'veikonkone.fi', euronics: 'euronics.fi', karkkainen: 'karkkainen.com',
        prisma: 'prisma.fi', telia: 'telia.fi', elisa: 'elisa.fi', dna: 'dna.fi',
        hobbyhall: 'hobbyhall.fi', bigbox: 'bigbox.fi', kasuplan: 'kasuplan.fi',
        mikromafia: 'mikromafia.fi', terastore: 'terastore.fi', digidreamer: 'digidreamer.fi',
        csmegastore: 'csmegastore.fi', eville: 'e-ville.com', satshop: 'satshop.fi',
        dustinhome: 'dustinhome.fi', dustin: 'dustin.fi', amazon: 'amazon.de',
        geizhals: 'geizhals.eu', idealo: 'idealo.de', tori: 'tori.fi', vinted: 'vinted.fi',
        huuto: 'huuto.net', swappie: 'swappie.com', taitonetti: 'taitonetti.fi', fonum: 'fonum.fi',
        xxl: 'xxl.fi', varuste: 'varuste.net', intersport: 'intersport.fi', budgetsport: 'budgetsport.fi',
        haglofs: 'haglofs.com', partioaitta: 'partioaitta.fi', scandinavianoutdoor: 'scandinavianoutdoor.fi',
        stadium: 'stadium.fi', yliopistonapteekki: 'ya.fi', ya: 'ya.fi', lyko: 'lyko.com',
        kicks: 'kicks.fi', mustijamirri: 'mustijamirri.fi', zooplus: 'zooplus.fi',
        petenkoiratarvike: 'petenkoiratarvike.com', adlibris: 'adlibris.com', suomalainen: 'suomalainen.com',
        taloon: 'taloon.com', netrauta: 'netrauta.fi', skaupat: 's-kaupat.fi', kruoka: 'k-ruoka.fi',
        fiksuruoka: 'fiksuruoka.fi', matsmart: 'matsmart.fi', ruohonjuuri: 'ruohonjuuri.fi',
        tokmanni: 'tokmanni.fi', puuilo: 'puuilo.fi', ikea: 'ikea.com', jysk: 'jysk.fi',
        sotka: 'sotka.fi', asko: 'asko.fi', masku: 'masku.com', isku: 'isku.fi', veke: 'veke.fi',
        finnishdesignshop: 'finnishdesignshop.fi', krauta: 'k-rauta.fi', bauhaus: 'bauhaus.fi',
        motonet: 'motonet.fi', biltema: 'biltema.fi', clasohlson: 'clasohlson.com', jula: 'jula.fi',
        rusta: 'rusta.com', stockmann: 'stockmann.com', nettiauto: 'nettiauto.com', kamux: 'kamux.fi',
        saka: 'saka.fi', rintajouppi: 'rinta-jouppi.com', autotie: 'autotie.fi', kauto: 'k-auto.fi',
        hedin: 'hedinautomotive.fi', bilar99e: 'bilar99e.fi', vaihtoplus: 'vaihtoplus.fi',
        autolle: 'autolle.com', veho: 'veho.fi', delta: 'delta.fi', msauto: 'ms-auto.fi',
        compusat: 'compusat.fi', beesting: 'beesting.fi', komplett: 'komplett.fi', cdon: 'cdon.fi',
        computersalg: 'computersalg.fi', fcomputer: 'fcomputer.fi', goblini: 'goblini.fi',
        rde: 'rde.fi', galaxus: 'galaxus.de', netonnet: 'netonnet.se', hinta: 'hinta.fi',
        hintaseuranta: 'hintaseuranta.fi', hintaopas: 'hintaopas.fi', mobilede: 'mobile.de',
        autoscout24: 'autoscout24.com', traficom: 'traficom.fi', '1a': '1a.fi',
        rajaville: 'rajaville.fi', turatek: 'turatek.fi', tietokone: 'tietokonekauppa.fi',
        rajala: 'rajalacamera.fi', rajalaproshop: 'rajalacamera.fi', rajalacamera: 'rajalacamera.fi',
        fotonordic: 'fotonordic.fi', kameraliike: 'kameraliike.fi', fotomonza: 'fotomonza.com',
        scandinavianphoto: 'scandinavianphoto.fi', jaskamerakauppa: 'jaskamerakauppa.fi',
        jas: 'jaskamerakauppa.fi', telefoto: 'telefoto.fi', kamerastore: 'kamerastore.com'
    };

    function getStoreBrandColor(storeName) {
        const key = String(storeName || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        for (const [k, hex] of Object.entries(STORE_BRAND_COLORS)) {
            if (key.includes(k)) return hex;
        }
        let hash = 0;
        for (let i = 0; i < key.length; i++) hash = ((hash << 5) - hash) + key.charCodeAt(i);
        const hue = Math.abs(hash) % 360;
        return `hsl(${hue}, 65%, 56%)`;
    }

    function getStoreDomain(storeName, offerUrl = '') {
        if (offerUrl) {
            try {
                const u = new URL(offerUrl);
                const host = u.hostname.replace(/^www\./i, '').toLowerCase();
                if (host && !host.includes('hinta.fi') && !host.includes('hintaseuranta.fi') && !host.includes('hintaopas.fi')) {
                    return host;
                }
            } catch (_) {}
        }
        const raw = String(storeName || '').trim().toLowerCase();
        const domainInName = raw.match(/\b([a-z0-9-]+\.(?:fi|com|eu|de|se|net|org|nu|dk))\b/i);
        if (domainInName) return domainInName[1].toLowerCase();

        const norm = raw
            .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/å/g, 'a')
            .replace(/[^a-z0-9]/g, '');
        if (!norm) return null;
        if (STORE_DOMAIN_MAP[norm]) return STORE_DOMAIN_MAP[norm];
        for (const [k, dom] of Object.entries(STORE_DOMAIN_MAP)) {
            if (k.length >= 3 && (norm.includes(k) || k.includes(norm))) return dom;
        }
        if (typeof STORES !== 'undefined' && Array.isArray(STORES)) {
            for (const s of STORES) {
                const sKey = String(s.name || '').toLowerCase()
                    .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/å/g, 'a')
                    .replace(/[^a-z0-9]/g, '');
                if (sKey && (norm === sKey || norm.includes(sKey) || sKey.includes(norm))) {
                    return s.match;
                }
            }
        }
        return null;
    }

    function getStoreLogoUrls(storeName, offerUrl = '', hintaLogoUrl = '') {
        const domain = getStoreDomain(storeName, offerUrl);
        const primary = domain
            ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`
            : (hintaLogoUrl || '');
        const fallback = domain
            ? (hintaLogoUrl || `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`)
            : '';
        return { domain, primary, fallback };
    }

    function getCurrentPageStoreLogoUrls(storeName) {
        let pageIcon = '';
        try {
            if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
                const links = Array.from(document.querySelectorAll('link[rel*="apple-touch-icon" i], link[rel*="icon" i]'));
                const scored = links
                    .map(el => {
                        const href = el.getAttribute('href') || '';
                        if (!href || href.startsWith('data:image/gif')) return null;
                        const rel = (el.getAttribute('rel') || '').toLowerCase();
                        const sizes = (el.getAttribute('sizes') || '').toLowerCase();
                        let score = rel.includes('apple-touch-icon') ? 40 : 10;
                        if (/\.svg(\?|$)/i.test(href)) score += 30;
                        else if (/\.png(\?|$)/i.test(href)) score += 20;
                        const szM = sizes.match(/(\d+)/);
                        if (szM) {
                            const sz = parseInt(szM[1], 10);
                            if (sz >= 48 && sz <= 192) score += 25;
                            else if (sz >= 32) score += 15;
                        }
                        try {
                            return { url: new URL(href, location.href).href, score };
                        } catch (_) {
                            return null;
                        }
                    })
                    .filter(Boolean)
                    .sort((a, b) => b.score - a.score);
                if (scored.length > 0) pageIcon = scored[0].url;
            }
        } catch (_) {}
        const byDomain = getStoreLogoUrls(storeName, typeof location !== 'undefined' ? location.href : '');
        return {
            primary: pageIcon || byDomain.primary,
            fallback: pageIcon ? (byDomain.primary || byDomain.fallback) : byDomain.fallback
        };
    }

    function renderStoreLogoHtml(storeName, offerUrl = '', stockStatus = '', hintaLogoUrl = '', variant = 'row') {
        const initial = escapeHtml((storeName || '?').trim().charAt(0).toUpperCase() || '?');
        const brandCol = getStoreBrandColor(storeName);
        const urls = variant === 'header'
            ? getCurrentPageStoreLogoUrls(storeName)
            : getStoreLogoUrls(storeName, offerUrl, hintaLogoUrl);
        const tileClass = variant === 'header'
            ? 'ufhpc-store-logo-tile is-header'
            : (variant === 'hub' ? 'ufhpc-store-logo-tile is-hub' : 'ufhpc-store-logo-tile');
        const imgHtml = urls.primary
            ? `<img class="ufhpc-store-logo-img" src="${escapeHtml(urls.primary)}" ${urls.fallback ? `data-fallback-src="${escapeHtml(urls.fallback)}"` : ''} referrerpolicy="no-referrer" loading="lazy" alt="" />`
            : '';
        const dotHtml = stockStatus ? `<span class="ufhpc-stock-dot ${escapeHtml(stockStatus)}"></span>` : '';
        return `<span class="${tileClass}"><span class="ufhpc-store-monogram" style="background:${brandCol};">${initial}</span>${imgHtml}${dotHtml}</span>`;
    }

    function stripLeadingEmoji(str) {
        return String(str || '').replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\uFE0F\u200D✓●⚠◈⚖\s]+/u, '').trim();
    }

    function detectPageIsLightTheme() {
        try {
            if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') return false;
            const els = [document.body, document.documentElement];
            for (const el of els) {
                if (!el) continue;
                const bg = window.getComputedStyle(el).backgroundColor || '';
                const m = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
                if (!m) continue;
                const alpha = m[4] !== undefined ? parseFloat(m[4]) : 1;
                if (alpha < 0.15) continue;
                const lum = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
                return lum > 165;
            }
        } catch (_) {}
        return false;
    }
    const IS_MV3_EXTENSION = Boolean(
        globalThis.__HT_MV3_EXTENSION__ ||
        (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id && typeof GM_info === 'undefined')
    );
    const IS_FIREFOX_EXTENSION = Boolean(
        IS_MV3_EXTENSION &&
        typeof browser !== 'undefined' &&
        typeof navigator !== 'undefined' &&
        /firefox|librewolf|gecko\//i.test(navigator.userAgent || '')
    );
    const GITHUB_RAW_SCRIPT_URL = 'https://raw.githubusercontent.com/FIMARx/hintatutka/main/HintaTutka.user.js';
    const GITHUB_LATEST_MV3_ZIP_URL = 'https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-MV3-Extension.zip';
    const GITHUB_LATEST_FIREFOX_XPI_URL = 'https://github.com/FIMARx/hintatutka/releases/latest/download/HintaTutka-Firefox-Extension.xpi';
    const PRIMARY_UPDATE_URL = IS_FIREFOX_EXTENSION
        ? GITHUB_LATEST_FIREFOX_XPI_URL
        : (IS_MV3_EXTENSION ? GITHUB_LATEST_MV3_ZIP_URL : GITHUB_RAW_SCRIPT_URL);
    const GITHUB_SELECTORS_URL = 'https://raw.githubusercontent.com/FIMARx/hintatutka/main/selectors.json';
    const GITHUB_API_CONTENTS_URL = 'https://api.github.com/repos/FIMARx/hintatutka/contents/HintaTutka.user.js';
    const GITHUB_REPO_URL = 'https://github.com/FIMARx/hintatutka';

    const CONFIG = {
        cheapMaxPct: 2.5,
        cheapMaxEur: 3.0,
        okMaxPct: 8.5,
        usedCheapDiscountPct: 18.0,
        usedOkDiscountPct: 5.0,
        cacheTtlMs: 15 * 60 * 1000,
        remoteSelectorsTtlMs: 12 * 60 * 60 * 1000,
        updateCheckTtlMs: 60 * 60 * 1000,
        storageKeyUpdateCheck: 'ufhpc_github_update_v70',
        storageKeyRemoteSelectors: 'ufhpc_remote_selectors_v81',
        storageKeySharedCache: 'ufhpc_shared_cache_v94',
        storageKeyCircuitBreakers: 'ufhpc_circuit_breakers_v94',
        storageKeyHostPacing: 'ufhpc_host_pacing_v94',
        storageKeyProxyUrl: 'ufhpc_proxy_url_v90',
        storageKeyObservedOffers: 'ufhpc_observed_offers_v70',
        storageKeyCollapsed: 'ufhpc_sidebar_collapsed_v55',
        storageKeyExpanded: 'ufhpc_sidebar_expanded_v55',
        storageKeyLang: 'ufhpc_sidebar_lang_v55',
        storageKeyTopPct: 'ufhpc_sidebar_top_pct_v55',
        storageKeyIncShip: 'ufhpc_filter_ship_v55',
        storageKeyInStock: 'ufhpc_filter_stock_v55',
        storageKeyToriDiili: 'ufhpc_filter_toridiili_v55',
        storageKeyVintedOnly: 'ufhpc_filter_vinted_v66',
        storageKeyHuutoOnly: 'ufhpc_filter_huuto_v70',
        storageKeyDockSide: 'ufhpc_dock_side_v70',
        storageKeyTheme: 'ufhpc_sidebar_theme_v100',
        storageKeyChartRange: 'ufhpc_chart_range_v100',
        storageKeyWatchlist: 'ufhpc_watchlist_items_v70',
        storageKeyChartTab: 'ufhpc_chart_tab_v55',
        storageKeyMainTab: 'ufhpc_main_tab_v73',
        storageKeyPendingUpdate: 'ufhpc_pending_update_ver_v74',
        storageKeyPendingUpdateTime: 'ufhpc_pending_update_time_v74',
        storageKeyLearnedMappings: 'ufhpc_learned_mappings_v77',
        storageKeyLearnedAliases: 'ufhpc_learned_aliases_v77',
        storageKeyRejectedMatches: 'ufhpc_rejected_matches_v106',
        maxStoresShown: 8,
        maxToriShown: 4
    };

    // =========================================================================
    // SUPPORTED STORES REGISTRY (77 SITES: TECH, GROCERIES, FURNITURE, DIY, SPORTS, REFURB & SECOND-HAND)
    // =========================================================================
    const STORES = [
        { match: 'tori.fi', name: 'Tori.fi (Käytetty)', isUsedSite: true, selectors: ['main .h2', '[data-testid="object-title"] ~ div .h2', 'div.h2'] },
        { match: 'vinted.fi', name: 'Vinted (Käytetty)', isUsedSite: true, selectors: ['[data-testid="item-price"] p', '[data-testid="item-price"]', '[data-testid="item-sidebar-price-container"]', 'p.web_ui__Text__subtitle', 'h1 ~ div span'] },
        { match: 'huuto.net', name: 'Huuto.net (Käytetty)', isUsedSite: true, selectors: ['[data-testid*="price" i]', '.item-price-container .price', '.price-now', '[class*="price" i]', '.price', '[itemprop="price"]'] },
        // Refurbished Tech Specialists (12-24 mo warranty)
        { match: 'swappie.com', name: 'Swappie (Kunnostettu)', isRefurbishedSite: true, selectors: ['[data-testid*="price" i]', '.price', '[class*="Price" i]', '[itemprop="price"]'] },
        { match: 'taitonetti.fi', name: 'Taitonetti (Kunnostettu)', isRefurbishedSite: true, selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'fonum.fi', name: 'Fonum (Kunnostettu)', isRefurbishedSite: true, selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'kamerastore.com', name: 'Kamerastore (Kunnostettu)', isRefurbishedSite: true, selectors: ['.price__sale .price-item--sale', '.price__regular .price-item--regular', '.product__info-container .price-item', '.price', '[itemprop="price"]'] },
        { match: 'hinta.fi', name: 'Hinta.fi', selectors: ['.hv-price-min', '[itemprop="lowPrice"]', '[itemprop="price"]'] },
        { match: 'verkkokauppa.com', name: 'Verkkokauppa.com', selectors: ['[data-price="current"]', 'ins[data-price]', '[class*="Price-sc"] ins', '[class*="ProductPrice"] [data-price]'] },
        { match: 'gigantti.fi', name: 'Gigantti', selectors: ['[data-testid="price-container"]', '[data-testid="price-container"] span', '[class*="price-box"] [class*="price"]', '.product-price-container'] },
        { match: 'power.fi', name: 'Power', selectors: ['pwr-price', '.product-price', 'pwr-price [class*="price"]'] },
        { match: 'proshop.fi', name: 'Proshop', selectors: ['#site-product-price .site-currency-attention', '.site-currency-attention'] },
        { match: 'jimms.fi', name: "Jimm's", selectors: ['.price--pdp', '.price--pdp [itemprop="price"]', '.price.price--sale-colored', '.price__amount', '.product-box-price [itemprop="price"]', '[itemprop="price"]'] },
        { match: 'datatronic.fi', name: 'Datatronic', selectors: ['.current-price span[itemprop="price"]', '.current-price .price', '.product-price'] },
        { match: 'multitronic.fi', name: 'Multitronic', selectors: ['#product-price', '.price-box .price', '[itemprop="price"]'] },
        { match: 'tietokonekauppa.fi', name: 'Tietokonekauppa.fi', selectors: ['.product-price', '[itemprop="price"]', '.price-new'] },
        { match: 'data-systems.fi', name: 'Data-Systems', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'komponenttikauppa.fi', name: 'Komponenttikauppa.fi', selectors: ['.price-item--regular', '.product__price', '.price'] },
        { match: 'cruzbroker.fi', name: 'Cruzbroker', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'maxgaming.fi', name: 'MaxGaming', selectors: ['.Prisrea', '.Prisord', '[itemprop="price"]', '.product-price'] },
        { match: 'vpd.fi', name: 'VPD Pelikauppa', selectors: ['.product-info-main .price', '.price-box .price', '[itemprop="price"]'] },
        { match: 'puolenkuunpelit.com', name: 'Puolenkuun Pelit', selectors: ['.productSpecialPrice', '#productPrices', '.productPrice'] },
        { match: 'veikonkone.fi', name: 'Veikon Kone', selectors: ['.product-info-price .price', '[data-price-type="finalPrice"]', '[itemprop="price"]'] },
        { match: 'euronics.fi', name: 'Euronics', selectors: ['.price-box .price', '.product-price', '[itemprop="price"]'] },
        { match: 'karkkainen.com', name: 'Kärkkäinen', selectors: ['.product-price', '[itemprop="price"]', '.price'] },
        { match: 'prisma.fi', name: 'Prisma', selectors: ['[data-test-id*="price"]', '[class*="ProductMainInfo"] [class*="price"]', '[itemprop="price"]'] },
        { match: 'telia.fi', name: 'Telia', selectors: ['[data-test*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'elisa.fi', name: 'Elisa', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'dna.fi', name: 'DNA', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'hobbyhall.fi', name: 'HobbyHall', selectors: ['.c-price__new', '.c-price', '[itemprop="price"]'] },
        { match: 'bigbox.fi', name: 'Bigbox', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'kasuplan.fi', name: 'Kasuplan', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'mikromafia.fi', name: 'Mikromafia', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'terastore.fi', name: 'TeraStore', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'digidreamer.fi', name: 'DigiDreamer', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'csmegastore', name: 'CS MEGASTORE', selectors: ['.v-product-details__price', '.v-product-details__price-wrap [itemprop="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'e-ville.com', name: 'e-ville.com', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'satshop.fi', name: 'SatShop.fi', selectors: ['.price-box .price', '.product-price', '[itemprop="price"]'] },
        { match: 'dustin', name: 'Dustin', selectors: ['[data-testid*="price"]', '.c-price', '[itemprop="price"]'] },
        {
            match: 'amazon.de',
            name: 'Amazon.de',
            selectors: [
                '#corePriceDisplay_desktop_feature_div .priceToPay',
                '#corePrice_feature_div .priceToPay',
                '#corePriceDisplay_desktop_feature_div .apex-pricetopay-value',
                '#apex_desktop .priceToPay',
                '#corePriceDisplay_desktop_feature_div .a-price:not(.a-text-price)',
                '#corePrice_feature_div .a-price:not(.a-text-price)',
                '.a-price.priceToPay'
            ]
        },
        // Cameras, Lenses, Optics & Video Specialists
        { match: 'rajalacamera.fi', name: 'Rajala Pro Shop', selectors: ['[data-price-type="finalPrice"] .price', '.price-final_price [data-price-type="finalPrice"]', '.product-info-price .price', '.price-wrapper .price', '[itemprop="price"]'] },
        { match: 'fotonordic.fi', name: 'Foto Nordic', selectors: ['.product-price', '.price-final_price .price', '[data-price-type="finalPrice"]', '[itemprop="price"]', '.price'] },
        { match: 'kameraliike.fi', name: 'Kameraliike', selectors: ['.product-price', '[itemprop="price"]', '[class*="product-price"]', '.price-current', '.price'] },
        { match: 'fotomonza.com', name: 'Foto Monza', selectors: ['.summary .price ins .woocommerce-Price-amount', '.summary .price > .woocommerce-Price-amount', '.entry-summary .woocommerce-Price-amount', '.woocommerce-Price-amount', '[itemprop="price"]'] },
        { match: 'scandinavianphoto.fi', name: 'Scandinavian Photo', selectors: ['.sp-pdp-product-price', '[class*="sp-pdp-product-price"]', '[itemprop="price"]', '.product-price'] },
        { match: 'jaskamerakauppa.fi', name: 'JAS Kamerakauppa', selectors: ['.current-price [itemprop="price"]', '.current-price span', '.product-price .current-price', '.product-price', '[itemprop="price"]'] },
        { match: 'telefoto.fi', name: 'Telefoto', selectors: ['.tf-pp-pricebox .woocommerce-Price-amount', '.summary .price ins .woocommerce-Price-amount', '.summary .price > .woocommerce-Price-amount', '.woocommerce-Price-amount', '[itemprop="price"]'] },
        // Sports & Outdoor Equipment
        { match: 'xxl.fi', name: 'XXL', categoryHint: 'sports', selectors: ['[data-testid*="price" i]', '.price-item', '.product-price', '[itemprop="price"]'] },
        { match: 'varuste.net', name: 'Varuste.net', categoryHint: 'sports', selectors: ['.item_price', '.price', '[itemprop="price"]'] },
        { match: 'intersport.fi', name: 'Intersport', categoryHint: 'sports', selectors: ['[data-testid*="price" i]', '.product-price', '[itemprop="price"]'] },
        { match: 'budgetsport.fi', name: 'Budget Sport', categoryHint: 'sports', selectors: ['[data-testid*="price" i]', '.product-price', '.price-current', '.current-price', '.price', '[itemprop="price"]'] },
        { match: 'scandinavianoutdoor.fi', name: 'Scandinavian Outdoor', categoryHint: 'sports', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'stadium.fi', name: 'Stadium', categoryHint: 'sports', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'partioaitta.fi', name: 'Partioaitta', categoryHint: 'sports', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'haglofs.com', name: 'Haglöfs', categoryHint: 'sports', selectors: ['[data-testid*="price" i]', '.product-price', '.sales .value', '.price .value', '[itemprop="price"]'] },
        { match: 'hintaseuranta.fi', name: 'Hintaseuranta', selectors: ['.price', '.cheapest-price', '[itemprop="price"]', '.product-details-price'] },
        // Pharmacies, Health & Beauty
        { match: 'ya.fi', name: 'Yliopiston Apteekki', categoryHint: 'grocery', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'lyko.com', name: 'Lyko', selectors: ['[data-test*="price" i]', '.product-price', '[itemprop="price"]'] },
        { match: 'kicks.fi', name: 'Kicks', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        // Pet Supplies & Veterinary Food
        { match: 'mustijamirri.fi', name: 'Musti ja Mirri', categoryHint: 'grocery', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'zooplus.fi', name: 'Zooplus', categoryHint: 'grocery', selectors: ['[data-testid*="price" i]', '.product-price', '[itemprop="price"]'] },
        { match: 'petenkoiratarvike.com', name: 'Peten Koiratarvike', categoryHint: 'grocery', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        // Books & Stationery
        { match: 'adlibris.com', name: 'Adlibris', selectors: ['[data-testid*="price" i]', '.product-price', '[itemprop="price"]'] },
        { match: 'suomalainen.com', name: 'Suomalainen Kirjakauppa', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        // Groceries, Supermarkets & Everyday Discount Stores
        { match: 's-kaupat.fi', name: 'S-kaupat', categoryHint: 'grocery', selectors: ['[data-test-id="product-price__unit-price"]', '[data-test-id*="price"]', '[class*="ProductPrice"]'] },
        { match: 'k-ruoka.fi', name: 'K-Ruoka', categoryHint: 'grocery', selectors: ['[data-testid="product-unit-price"]', '[data-testid*="price"]', '[class*="price-value"]', '[class*="ProductPrice"]'] },
        { match: 'fiksuruoka.fi', name: 'Fiksuruoka', categoryHint: 'grocery', selectors: ['.product__price', '.price-item--sale', '.price-item--regular', '[itemprop="price"]'] },
        { match: 'matsmart.fi', name: 'Matsmart', categoryHint: 'grocery', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'ruohonjuuri.fi', name: 'Ruohonjuuri', selectors: ['.product__price', '.price-item--regular', '[itemprop="price"]'] },
        { match: 'tokmanni.fi', name: 'Tokmanni', selectors: ['[data-price-type="finalPrice"]', '.price-box .price', '[itemprop="price"]'] },
        { match: 'puuilo.fi', name: 'Puuilo', selectors: ['[data-price-type="finalPrice"]', '.price-box .price', '[itemprop="price"]'] },
        // Furniture, Tables, Home & Renovation Stores
        { match: 'ikea.com', name: 'IKEA', categoryHint: 'furniture', selectors: ['[data-testid="pip-price"]', '.pip-temp-price', '.pip-price', '.pip-temp-price__integer', '.pip-price__integer'] },
        { match: 'jysk.fi', name: 'JYSK', categoryHint: 'furniture', selectors: ['.ssr-product-price__value', '.product-price-value', '[itemprop="price"]'] },
        { match: 'sotka.fi', name: 'Sotka', categoryHint: 'furniture', selectors: ['.product-price', '.price-now', '[itemprop="price"]'] },
        { match: 'asko.fi', name: 'Asko', categoryHint: 'furniture', selectors: ['.product-price', '.price-now', '[itemprop="price"]'] },
        { match: 'masku.com', name: 'Masku', categoryHint: 'furniture', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'isku.fi', name: 'Isku', categoryHint: 'furniture', selectors: ['.price-item--sale', '.price-item--regular', '.product__price', '[itemprop="price"]'] },
        { match: 'veke.fi', name: 'Veke', categoryHint: 'furniture', selectors: ['[data-price-type="finalPrice"]', '.product-price', '[itemprop="price"]'] },
        { match: 'finnishdesignshop.fi', name: 'Finnish Design Shop', categoryHint: 'furniture', selectors: ['.product-price', '[itemprop="price"]', '.price'] },
        { match: 'k-rauta.fi', name: 'K-Rauta', selectors: ['[data-testid*="price"]', '.price-view', '[itemprop="price"]'] },
        { match: 'bauhaus.fi', name: 'Bauhaus', selectors: ['[data-price-type="finalPrice"]', '.price-box .price', '[itemprop="price"]'] },
        { match: 'taloon.com', name: 'Taloon.com', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'netrauta.fi', name: 'Netrauta', selectors: ['.product-price', '.price', '[itemprop="price"]'] },
        { match: 'motonet.fi', name: 'Motonet', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'biltema.fi', name: 'Biltema', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'clasohlson.com', name: 'Clas Ohlson', selectors: ['.product-price', '.price-value', '[class*="product-price" i]', '[class*="ProductPrice" i]', '[class*="price-box" i]', '[data-testid*="price" i]', '[itemprop="price"]', '.price'] },
        { match: 'jula.fi', name: 'Jula', selectors: ['[data-testid*="price"]', '.product-price', '[itemprop="price"]'] },
        { match: 'rusta.com', name: 'Rusta', selectors: ['.product-price', '[itemprop="price"]', '.price'] },
        { match: 'stockmann.com', name: 'Stockmann', selectors: ['.price .value', '.product-price', '[itemprop="price"]'] },
        { match: 'nettiauto.com', name: 'Nettiauto', categoryHint: 'vehicles', selectors: ['.details-page-header__item-price-main', '[data-price]', '.details-page-header__item-price'] },
        { match: 'kamux.fi', name: 'Kamux', categoryHint: 'vehicles', selectors: ['.car-price__current', '.car-price', '[data-price]'] },
        { match: 'saka.fi', name: 'Saka', categoryHint: 'vehicles', selectors: ['.car-price', '.price-tag', '[data-price]'] },
        { match: 'rinta-jouppi.com', name: 'Rinta-Jouppi', categoryHint: 'vehicles', selectors: ['.vehicle-price__value', '.vehicle-price', '[data-price]'] },
        { match: 'autotie.fi', name: 'Autotie', categoryHint: 'vehicles', selectors: ['.vehicle-price', '.price', '[data-price]'] },
        { match: 'k-auto.fi', name: 'K-Auto', categoryHint: 'vehicles', selectors: ['.price__amount', '[data-testid*="price"]', '.vehicle-price', '.price'] },
        { match: 'hedinautomotive.fi', name: 'Hedin Automotive', categoryHint: 'vehicles', selectors: ['.price-current', '.car-price', '.vehicle-price', '.price'] },
        { match: 'bilar99e.fi', name: 'Bilar99e', categoryHint: 'vehicles', selectors: ['.car-price', '[data-price]', '.price-current', '.price'] },
        { match: 'vaihtoplus.fi', name: 'VaihtoPlus', categoryHint: 'vehicles', selectors: ['.price-value', '.vehicle-price', '.car-price', '.price'] },
        { match: 'autolle.com', name: 'Autolle.com', categoryHint: 'vehicles', selectors: ['.price-tag', '.car-price', '.vehicle-price', '.price'] },
        { match: 'veho.fi', name: 'Veho', categoryHint: 'vehicles', selectors: ['.vehicle-price', '[data-price]', '.price-current', '.price'] },
        { match: 'delta.fi', name: 'Delta Auto', categoryHint: 'vehicles', selectors: ['.price-main', '.vehicle-price', '.car-price', '.price'] },
        { match: 'ms-auto.fi', name: 'MS-Auto', categoryHint: 'vehicles', selectors: ['.car-price', '.vehicle-price', '.price-tag', '.price'] },
        { match: 'nettimoto.com', name: 'Nettimoto', categoryHint: 'vehicles', selectors: ['.details-page-header__item-price-main', '[data-price]', '.details-page-header__item-price', '.price'] },
        { match: 'nettikaravaani.com', name: 'Nettikaravaani', categoryHint: 'vehicles', selectors: ['.details-page-header__item-price-main', '[data-price]', '.details-page-header__item-price', '.price'] },
        { match: 'nettivene.com', name: 'Nettivene', categoryHint: 'vehicles', selectors: ['.details-page-header__item-price-main', '[data-price]', '.details-page-header__item-price', '.price'] },
        { match: 'nettikone.com', name: 'Nettikone', categoryHint: 'vehicles', selectors: ['.details-page-header__item-price-main', '[data-price]', '.details-page-header__item-price', '.price'] }
    ];

    // =========================================================================
    // LOCALIZATION (FI / EN)
    // =========================================================================
    const I18N = {
        fi: {
            greenLabel: 'EDULLINEN',
            greenSub: 'Halvin tai lähes markkinoiden halvin hinta',
            yellowLabel: 'OK HINTA',
            yellowSub: 'Kohtuullinen hinta, mutta halvemmallakin löytyy',
            redLabel: 'KALLIS',
            redSub: 'Selvästi kalliimpi kuin halvin kilpailija',
            usedGreenLabel: 'HYVÄ LÖYTÖ (KÄYTETTY)',
            usedGreenSub: 'Selvästi edullisempi kuin uutena kaupassa',
            usedYellowLabel: 'OK KÄYTETYN HINTA',
            usedYellowSub: 'Kohtuullinen, mutta melko lähellä uuden hintaa (tinkivaraa)',
            usedRedLabel: 'YLIHINTAINEN KÄYTETYKSI',
            usedRedSub: 'Lähes uuden hintainen tai kalliimpi kuin uutena kaupasta!',
            neutralLabel: 'VERTAA HINTOJA',
            neutralSub: 'Automaattista hintaosumaa ei löytynyt — tarkenna hakua tai käytä pikahakuja alta.',
            checking: 'Tarkistetaan...',
            headerTag: 'Hinta-analyysi',
            fetchingBadge: 'HAETAAN HINTOJA...',
            fetchingSub: (price) => `Verrataan hintaa (${price}) Hinta.fi-, Tori.fi- ja Vinted-tietokantoihin.`,
            cheapestBadge: 'Halvin hinta!',
            handleCheapest: 'HALVIN',
            thisStore: 'Tämä sivu',
            marketLowest: 'Uutena halvin',
            low30d: (p) => `30 pv alin: ${p}`,
            delivered: (p) => `Toim. ${p}`,
            freeShipping: 'Ilmainen toimitus',
            cheapestStores: (n) => `Uutena kaupoissa (${n})`,
            filterShip: '+Toimitus',
            filterStock: 'Varastossa',
            nowTag: ' (Nyt)',
            emptyResult: 'Tuotetta ei löytynyt automaattisesti Hinta.fi-haulla. Voit tarkentaa hakua alta.',
            searchPlaceholder: 'Tarkenna hakua (esim. DJI Mini 5 Pro)...',
            searchBtn: 'Hae',
            variantLabel: 'Vaihda osumaa:',
            learnedMatchBadge: 'Opittu osuma',
            learnedMatchTooltip: 'HintaTutka oppi tämän osuman aiemmasta hausta tai valinnasta ja löysi tuotteen automaattisesti.',
            forgetLearnedTooltip: 'Unohda opittu osuma ja hae uudelleen',
            learnedToastSaved: 'Opittu osuma tallennettu — HintaTutka muistaa valinnan jatkossa.',
            learnedToastForgot: 'Opittu hakumuisti unohdettu tälle tuotteelle',
            chartTabNew: 'Uutena',
            chartTabTori: 'Käytettynä',
            chartTitle: 'Hintahistoria',
            chartAtl: (price, store, date) => `Alin koskaan: ${price}${store ? ` (${store}, ${date})` : ''}`,
            toriChartTitle: (n) => `Käytettyjen hintajakauma (${n} kpl)`,
            toriChartStats: (min, avg, med) => `Halvin: ${min} · Keskiarvo: ${avg} · Mediaani: ${med}`,
            toriChartClickHint: 'Klikkaa pistettä avataksesi ilmoituksen (Tori / Vinted)',
            toriTitle: (n) => `Käytetyt (${n})`,
            toriEmpty: 'Ei vastaavia käytettyjä ilmoituksia Torissa tai Vintedissä juuri nyt.',
            toriSavings: (pct) => `-${pct}% vs. uusi`,
            toriCompany: 'Yritys',
            tabStores: (n) => `Kaupat (${n})`,
            tabUsed: (n) => `Käytetyt (${n})`,
            tabHistory: 'Historia',
            compareBtn: 'Vertaa',
            compareCloseBtn: 'Sulje vertailu',
            compareHeader: 'Vertaa toiseen malliin',
            compareInputPlaceholder: 'Kirjoita verrattava malli (esim. DJI Mini 4 Pro)...',
            compareActionBtn: 'Vertaa',
            compareLoading: 'Haetaan vertailutuotetta...',
            compareNewLowest: 'Uutena halvin',
            compareToriLowest: 'Käytettynä halvin',
            compareToriMedian: 'Käytettynä mediaani',
            clubBadgeLabel: (clubName) => `${clubName || 'KLUBI'}-TARJOUS`,
            clubCheapestSub: (normPrice, nonClubLow, nonClubStore) =>
                `Halvin vain jäsenille! Normaalihinta ${normPrice}${nonClubLow ? ` · Ilman klubia halvin: ${nonClubLow} (${nonClubStore})` : ''}`,
            clubTag: 'KLUBI',
            nonClubCheapestTag: 'Ilman klubia halvin',
            inlineClubCheapest: (clubName, clubPrice, nonClubLow, nonClubStore) =>
                `${clubName || 'Klubihinta'} halvin (${clubPrice})${nonClubLow ? ` · Ilman klubia: ${nonClubLow} (${nonClubStore})` : ''}`,
            inlineClubNormalWarn: (diff, pct, low, store) =>
                `Ilman klubia kalliimpi (+${diff} / +${pct}% vs. ${store} ${low})`,
            inlineCheapest: (low) => `Markkinoiden halvin hinta`,
            inlineCheap: (diff, low) => `Edullinen hinta (+${diff} vs. halvin ${low})`,
            inlineOk: (diff, pct, store, low) => `Kohtuullinen hinta (+${diff} · Halvin: ${low} ${store})`,
            inlineExpensive: (diff, pct, low, store) => `Kalliimpi: +${diff} (+${pct}%) · Halvin: ${low} (${store})`,
            inlineUsedGood: (saveEur, savePct, newLow, store) => `Hyvä löytö: -${saveEur} (-${savePct}%) vs. uusi (${newLow} @ ${store})`,
            inlineUsedOk: (saveEur, savePct, newLow, store) => `Kohtuullinen hinta (${saveEur} alle uuden: ${newLow} @ ${store})`,
            inlineUsedBad: (newLow, store) => `Kallis käytetyksi · Uutena kaupasta: ${newLow} (${store})`,
            inlineUsedMedianGood: (diff, pct, med) => `Hyvä hinta käytetyksi: -${diff} (-${pct}%) alle mediaanin (${med})`,
            inlineUsedMedianOk: (med) => `Kohtuullinen käytetyn hinta (~mediaani: ${med})`,
            inlineUsedMedianBad: (diff, pct, med) => `Kallis käytetyksi: +${diff} (+${pct}%) yli mediaanin (${med})`,
            toriSavingsVsThis: (pct) => `-${pct}% vs. tämä`,
            similarListingsHint: 'Samankaltaiset & vastaavat',
            watchlistBtn: 'Tallenna seurantalistaan',
            watchlistAdded: 'Tuote lisätty hintavahtiin',
            watchlistRemoved: 'Poista seurantalistalta',
            watchlistTitle: 'Seurantalista',
            watchlistEmpty: 'Ei seurattavia tuotteita vielä. Klikkaa tähtikuvaketta yläreunasta lisätäksesi tuotteen seurantaan.',
            watchlistClear: 'Tyhjennä lista',
            bargainAdvisor: 'Tinkausapuri',
            bargainFairOffer: 'Reilu vastatarjous',
            bargainMsgText: (prod, offer) => `Moi! Olen kiinnostunut tuotteesta "${prod}". Voisitko myydä sen hintaan ${offer} noudolla tai postituksella? Terveisin!`,
            copyOfferBtn: 'Kopioi tarjousviesti',
            offerCopied: 'Tarjousviesti kopioitu leikepöydälle',
            shareBtn: 'Jaa raportti',
            shareCopied: 'Hintaraportti kopioitu leikepöydälle',
            dockSwitch: 'Sijainti',
            huutoTitle: 'Huuto.net'
        },
        en: {
            greenLabel: 'CHEAP / GREAT DEAL',
            greenSub: 'Lowest or near-lowest price on the Finnish market',
            yellowLabel: 'OK PRICE',
            yellowSub: 'Fair price, though cheaper options exist',
            redLabel: 'TOO EXPENSIVE',
            redSub: 'Significantly pricier than the cheapest competitor',
            usedGreenLabel: 'GREAT USED DEAL',
            usedGreenSub: 'Well below brand-new retail price',
            usedYellowLabel: 'OK USED PRICE',
            usedYellowSub: 'Fair, though close to brand-new retail price',
            usedRedLabel: 'OVERPRICED USED',
            usedRedSub: 'Almost the same price or pricier than buying brand new!',
            neutralLabel: 'COMPARE PRICES',
            neutralSub: 'No automatic price match found — refine search or use quick links below.',
            checking: 'Checking...',
            headerTag: 'Price Analyzer',
            fetchingBadge: 'CHECKING MARKET...',
            fetchingSub: (price) => `Comparing price (${price}) against Hinta.fi, Tori.fi & Vinted.`,
            cheapestBadge: 'Best price!',
            handleCheapest: 'CHEAPEST',
            thisStore: 'This Page',
            marketLowest: 'Lowest New',
            low30d: (p) => `30d low: ${p}`,
            delivered: (p) => `Ship. ${p}`,
            freeShipping: 'Free shipping',
            cheapestStores: (n) => `New in Stores (${n})`,
            filterShip: '+Shipping',
            filterStock: 'In Stock',
            nowTag: ' (Here)',
            emptyResult: 'Product not found automatically on Hinta.fi. Refine the search query below.',
            searchPlaceholder: 'Refine search (e.g. DJI Mini 5 Pro)...',
            searchBtn: 'Search',
            variantLabel: 'Switch match:',
            learnedMatchBadge: 'Learned match',
            learnedMatchTooltip: 'HintaTutka learned this match from a previous search or selection.',
            forgetLearnedTooltip: 'Forget learned match and search again',
            learnedToastSaved: 'Learned match saved — HintaTutka will remember this selection.',
            learnedToastForgot: 'Learned search memory forgotten for this product',
            chartTabNew: 'New History',
            chartTabTori: 'Used Market',
            chartTitle: 'Price History',
            chartAtl: (price, store, date) => `All-time low: ${price}${store ? ` (${store}, ${date})` : ''}`,
            toriChartTitle: (n) => `Used Market Prices (${n} listings)`,
            toriChartStats: (min, avg, med) => `Min: ${min} · Avg: ${avg} · Median: ${med}`,
            toriChartClickHint: 'Click any point to open that listing (Tori / Vinted)',
            toriTitle: (n) => `Used (${n})`,
            toriEmpty: 'No matching used listings found on Tori.fi or Vinted right now.',
            toriSavings: (pct) => `-${pct}% vs. new`,
            toriCompany: 'Refurb/Shop',
            tabStores: (n) => `Stores (${n})`,
            tabUsed: (n) => `Used (${n})`,
            tabHistory: 'History',
            compareBtn: 'Compare',
            compareCloseBtn: 'Close compare',
            compareHeader: 'Compare Side-by-Side',
            compareInputPlaceholder: 'Enter model to compare (e.g. DJI Mini 4 Pro)...',
            compareActionBtn: 'Compare',
            compareLoading: 'Fetching comparison product...',
            compareNewLowest: 'Lowest New',
            compareToriLowest: 'Lowest Used',
            compareToriMedian: 'Median Used',
            clubBadgeLabel: (clubName) => `${clubName || 'CLUB'} SPECIAL DEAL`,
            clubCheapestSub: (normPrice, nonClubLow, nonClubStore) =>
                `Cheapest for members only! Regular ${normPrice}${nonClubLow ? ` · Best non-club: ${nonClubLow} (${nonClubStore})` : ''}`,
            clubTag: 'CLUB',
            nonClubCheapestTag: 'Best non-club',
            inlineClubCheapest: (clubName, clubPrice, nonClubLow, nonClubStore) =>
                `${clubName || 'Club deal'} best price (${clubPrice})${nonClubLow ? ` · Non-club best: ${nonClubLow} (${nonClubStore})` : ''}`,
            inlineClubNormalWarn: (diff, pct, low, store) =>
                `Pricier without club (+${diff} / +${pct}% vs. ${low} ${store})`,
            inlineCheapest: (low) => `Best market price`,
            inlineCheap: (diff, low) => `Great price (+${diff} vs. lowest ${low})`,
            inlineOk: (diff, pct, store, low) => `Fair price (+${diff} · Lowest: ${low} ${store})`,
            inlineExpensive: (diff, pct, low, store) => `Pricier: +${diff} (+${pct}%) · Lowest: ${low} (${store})`,
            inlineUsedGood: (saveEur, savePct, newLow, store) => `Great deal: -${saveEur} (-${savePct}%) vs. new (${newLow} @ ${store})`,
            inlineUsedOk: (saveEur, savePct, newLow, store) => `Fair price (${saveEur} below new: ${newLow} @ ${store})`,
            inlineUsedBad: (newLow, store) => `Pricey for used · Brand new in store: ${newLow} (${store})`,
            inlineUsedMedianGood: (diff, pct, med) => `Great second-hand price: -${diff} (-${pct}%) vs. median (${med})`,
            inlineUsedMedianOk: (med) => `Fair second-hand price (~median: ${med})`,
            inlineUsedMedianBad: (diff, pct, med) => `Pricey for second-hand: +${diff} (+${pct}%) vs. median (${med})`,
            toriSavingsVsThis: (pct) => `-${pct}% vs. this`,
            similarListingsHint: 'Similar & matching',
            watchlistBtn: 'Save to Watchlist',
            watchlistAdded: 'Added to Price Watchlist',
            watchlistRemoved: 'Remove from Watchlist',
            watchlistTitle: 'Price Watchlist',
            watchlistEmpty: 'No tracked products yet. Click the star button above to track this item.',
            watchlistClear: 'Clear Watchlist',
            bargainAdvisor: 'Bargaining Advisor',
            bargainFairOffer: 'Fair Counter-Offer',
            bargainMsgText: (prod, offer) => `Hi! I am interested in "${prod}". Would you be willing to sell it for ${offer} with pickup or shipping? Best regards!`,
            copyOfferBtn: 'Copy Offer Message',
            offerCopied: 'Offer message copied to clipboard',
            shareBtn: 'Share report',
            shareCopied: 'Price summary copied to clipboard',
            dockSwitch: 'Dock side',
            huutoTitle: 'Huuto.net'
        }
    };

    function detectLanguage() {
        const saved = localStorage.getItem(CONFIG.storageKeyLang);
        if (saved === 'en' || saved === 'fi') return saved;
        if (/\/(en|en-gb|en-us|-\/en)\b/i.test(location.pathname)) return 'en';
        const htmlLang = (document.documentElement.lang || '').toLowerCase();
        if (htmlLang.startsWith('en')) return 'en';
        return 'fi';
    }

    function getStatusThemes(lang = detectLanguage(), isUsedSite = false) {
        const t = I18N[lang] || I18N.fi;
        return {
            green: {
                id: 'green',
                label: isUsedSite ? t.usedGreenLabel : t.greenLabel,
                sublabel: isUsedSite ? t.usedGreenSub : t.greenSub,
                icon: '✓',
                color: '#10b981',
                textBright: '#34d399',
                bgSoft: 'rgba(16, 185, 129, 0.14)',
                border: 'rgba(16, 185, 129, 0.45)',
                glow: '0 0 20px rgba(16, 185, 129, 0.28)'
            },
            club: {
                id: 'club',
                label: t.clubBadgeLabel('KLUBI'),
                sublabel: '',
                icon: '👑',
                color: '#a855f7',
                textBright: '#d8b4fe',
                bgSoft: 'rgba(168, 85, 247, 0.16)',
                border: 'rgba(192, 132, 252, 0.5)',
                glow: '0 0 22px rgba(168, 85, 247, 0.34)'
            },
            yellow: {
                id: 'yellow',
                label: isUsedSite ? t.usedYellowLabel : t.yellowLabel,
                sublabel: isUsedSite ? t.usedYellowSub : t.yellowSub,
                icon: '●',
                color: '#f59e0b',
                textBright: '#fbbf24',
                bgSoft: 'rgba(245, 158, 11, 0.14)',
                border: 'rgba(245, 158, 11, 0.45)',
                glow: '0 0 20px rgba(245, 158, 11, 0.25)'
            },
            red: {
                id: 'red',
                label: isUsedSite ? t.usedRedLabel : t.redLabel,
                sublabel: isUsedSite ? t.usedRedSub : t.redSub,
                icon: '⚠',
                color: '#ef4444',
                textBright: '#f87171',
                bgSoft: 'rgba(239, 68, 68, 0.15)',
                border: 'rgba(239, 68, 68, 0.5)',
                glow: '0 0 22px rgba(239, 68, 68, 0.32)'
            },
            neutral: {
                id: 'neutral',
                label: t.neutralLabel,
                sublabel: t.neutralSub,
                icon: '◈',
                color: '#6366f1',
                textBright: '#818cf8',
                bgSoft: 'rgba(99, 102, 241, 0.14)',
                border: 'rgba(99, 102, 241, 0.4)',
                glow: '0 0 18px rgba(99, 102, 241, 0.22)'
            }
        };
    }

    // =========================================================================
    // IDLE SCHEDULER, REMOTE HOT-PATCH SELECTORS & L1/L2 CROSS-DOMAIN CACHE
    // =========================================================================
    const CACHE_PREFIX = 'ufhpc_v98_';
    const PRESERVED_STORAGE_KEYS = new Set([
        ...Object.entries(CONFIG)
            .filter(([k, v]) => k.startsWith('storageKey') && typeof v === 'string')
            .map(([, v]) => v),
        'ufhpc_mv3_update_state_v91'
    ]);
    const memoryCache = new Map();
    const pendingSharedCacheWrites = new Map();
    let sharedCacheFlushScheduled = false;
    let gmCacheSnapshot = null;
    let gmCacheSnapshotTs = 0;

    function isLegacyCacheKey(k) {
        if (!k || typeof k !== 'string') return false;
        if (k.startsWith(CACHE_PREFIX) || PRESERVED_STORAGE_KEYS.has(k)) return false;
        return /^ufhpc_v\d+_/i.test(k) || /^ufhpc_(?:shared_cache|circuit_breakers|host_pacing)_v\d+$/i.test(k);
    }

    function purgeLegacyCaches() {
        try {
            if (typeof GM_listValues === 'function' && typeof GM_deleteValue === 'function') {
                for (const k of GM_listValues()) {
                    if (isLegacyCacheKey(k)) {
                        GM_deleteValue(k);
                    }
                }
            }
        } catch (_) {}
        try {
            if (typeof localStorage !== 'undefined') {
                for (let i = localStorage.length - 1; i >= 0; i--) {
                    const k = localStorage.key(i);
                    if (isLegacyCacheKey(k)) {
                        localStorage.removeItem(k);
                    }
                }
            }
            if (typeof sessionStorage !== 'undefined') {
                for (let i = sessionStorage.length - 1; i >= 0; i--) {
                    const k = sessionStorage.key(i);
                    if (isLegacyCacheKey(k)) {
                        sessionStorage.removeItem(k);
                    }
                }
            }
        } catch (_) {}
    }
    purgeLegacyCaches();

    function scheduleIdleTask(fn, timeoutMs = 450) {
        if (typeof window.requestIdleCallback === 'function') {
            return window.requestIdleCallback(() => {
                try { fn(); } catch (_) {}
            }, { timeout: timeoutMs });
        }
        return setTimeout(() => {
            try { fn(); } catch (_) {}
        }, 16);
    }

    function waitForVisibleTab() {
        if (!document.hidden && document.visibilityState !== 'hidden') {
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            let settled = false;
            const onWake = () => {
                if (settled) return;
                if (!document.hidden && document.visibilityState !== 'hidden') {
                    settled = true;
                    document.removeEventListener('visibilitychange', onWake);
                    window.removeEventListener('focus', onWake);
                    // Stagger wakeups slightly (60-220ms) when user flips rapidly through tabs
                    const staggerMs = 60 + Math.floor(Math.random() * 160);
                    setTimeout(resolve, staggerMs);
                }
            };
            document.addEventListener('visibilitychange', onWake, { passive: true });
            window.addEventListener('focus', onWake, { passive: true });
        });
    }

    // Remote Hot-Patchable Store Selector & Scraper Registry (updates from GitHub without script reinstall)
    let remoteSelectorConfig = {
        schemaVersion: 1,
        storeOverrides: {},
        globalAnchorSelectors: [],
        disabledScrapers: []
    };

    function applyRemoteSelectorConfig(cfg) {
        if (!cfg || typeof cfg !== 'object') return;
        remoteSelectorConfig = {
            schemaVersion: cfg.schemaVersion || 1,
            storeOverrides: (cfg.storeOverrides && typeof cfg.storeOverrides === 'object') ? cfg.storeOverrides : {},
            globalAnchorSelectors: Array.isArray(cfg.globalAnchorSelectors) ? cfg.globalAnchorSelectors.filter(s => typeof s === 'string' && s.trim()) : [],
            disabledScrapers: Array.isArray(cfg.disabledScrapers) ? cfg.disabledScrapers : []
        };

        for (const store of STORES) {
            const override = remoteSelectorConfig.storeOverrides[store.match];
            if (override && Array.isArray(override.prependSelectors) && override.prependSelectors.length > 0) {
                const validPrepends = override.prependSelectors.filter(s => typeof s === 'string' && s.trim());
                store.selectors = Array.from(new Set([...validPrepends, ...(store.selectors || [])]));
            }
        }
    }

    function initCachedRemoteSelectors() {
        try {
            if (typeof GM_getValue !== 'function') return;
            const raw = GM_getValue(CONFIG.storageKeyRemoteSelectors, '');
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (parsed?.data) {
                applyRemoteSelectorConfig(parsed.data);
            }
        } catch (_) {}
    }

    function isScraperDisabled(scraperId) {
        return Array.isArray(remoteSelectorConfig.disabledScrapers) &&
            remoteSelectorConfig.disabledScrapers.includes(scraperId);
    }

    initCachedRemoteSelectors();
    if (globalThis.__HT_MV3_STORAGE_READY__ && typeof globalThis.__HT_MV3_STORAGE_READY__.then === 'function') {
        globalThis.__HT_MV3_STORAGE_READY__.then(() => {
            gmCacheSnapshot = null;
            gmCacheSnapshotTs = 0;
            purgeLegacyCaches();
            initCachedRemoteSelectors();
        }).catch(() => {});
    }

    function normalizeQueryForCache(q) {
        return String(q || '').toLowerCase().replace(/\s+/g, ' ').trim().slice(0, 80);
    }

    function readSharedGmCacheObject(forceReload = false) {
        if (typeof GM_getValue !== 'function') return null;
        const now = Date.now();
        if (!forceReload && gmCacheSnapshot && (now - gmCacheSnapshotTs) < 2500) {
            return gmCacheSnapshot;
        }
        try {
            const raw = GM_getValue(CONFIG.storageKeySharedCache, '{}');
            const parsed = JSON.parse(raw || '{}');
            gmCacheSnapshot = (parsed && typeof parsed === 'object') ? parsed : {};
            gmCacheSnapshotTs = now;
            return gmCacheSnapshot;
        } catch (_) {
            gmCacheSnapshot = {};
            gmCacheSnapshotTs = now;
            return gmCacheSnapshot;
        }
    }

    function flushSharedGmCacheWrites() {
        sharedCacheFlushScheduled = false;
        if (pendingSharedCacheWrites.size === 0 || typeof GM_setValue !== 'function') return;
        try {
            const now = Date.now();
            const current = readSharedGmCacheObject(true) || {};
            for (const [k, entry] of pendingSharedCacheWrites.entries()) {
                current[k] = entry;
            }
            pendingSharedCacheWrites.clear();

            // Prune expired entries & enforce compact 85-entry LRU cap across all domains
            const validEntries = Object.entries(current).filter(([, v]) => v && Number.isFinite(v.ts) && (now - v.ts) <= CONFIG.cacheTtlMs);
            if (validEntries.length > 85) {
                validEntries.sort((a, b) => b[1].ts - a[1].ts);
                validEntries.length = 85;
            }
            const nextObj = Object.fromEntries(validEntries);
            gmCacheSnapshot = nextObj;
            gmCacheSnapshotTs = now;
            GM_setValue(CONFIG.storageKeySharedCache, JSON.stringify(nextObj));
        } catch (_) {
            pendingSharedCacheWrites.clear();
        }
    }

    function getCached(key) {
        const storageKey = `${CACHE_PREFIX}${key}`;
        const now = Date.now();

        // L1: Zero-serialization in-tab memory cache
        const memHit = memoryCache.get(storageKey);
        if (memHit) {
            if (now - memHit.ts <= CONFIG.cacheTtlMs) return memHit.data;
            memoryCache.delete(storageKey);
        }

        // L2: Cross-tab & cross-domain GM shared cache (prevents re-scraping same product across stores)
        const sharedObj = readSharedGmCacheObject(false);
        if (sharedObj && sharedObj[storageKey]) {
            const entry = sharedObj[storageKey];
            if (now - entry.ts <= CONFIG.cacheTtlMs) {
                memoryCache.set(storageKey, entry);
                return entry.data;
            }
        }

        // L3 Fallback: per-origin sessionStorage
        try {
            const raw = sessionStorage.getItem(storageKey);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (now - parsed.ts > CONFIG.cacheTtlMs) {
                sessionStorage.removeItem(storageKey);
                return null;
            }
            memoryCache.set(storageKey, parsed);
            return parsed.data;
        } catch (_) {
            return null;
        }
    }

    function setCached(key, data) {
        const storageKey = `${CACHE_PREFIX}${key}`;
        const entry = { ts: Date.now(), data };

        // Update L1 memory cache (bounded to 120 items)
        if (memoryCache.size >= 120) {
            const oldestKey = memoryCache.keys().next().value;
            if (oldestKey) memoryCache.delete(oldestKey);
        }
        memoryCache.set(storageKey, entry);

        // Queue non-blocking L2 cross-domain GM cache write (skip oversized payloads > 45KB)
        try {
            const serialized = JSON.stringify(entry);
            if (typeof GM_setValue === 'function' && serialized.length <= 45000) {
                if (gmCacheSnapshot) gmCacheSnapshot[storageKey] = entry;
                pendingSharedCacheWrites.set(storageKey, entry);
                if (!sharedCacheFlushScheduled) {
                    sharedCacheFlushScheduled = true;
                    scheduleIdleTask(flushSharedGmCacheWrites, 600);
                }
                return;
            }

            // Fallback to sessionStorage with automatic quota eviction
            try {
                sessionStorage.setItem(storageKey, serialized);
            } catch (_) {
                const entries = [];
                for (let i = 0; i < sessionStorage.length; i++) {
                    const k = sessionStorage.key(i);
                    if (k && k.startsWith('ufhpc_')) {
                        let ts = 0;
                        try {
                            ts = JSON.parse(sessionStorage.getItem(k) || '{}').ts || 0;
                        } catch (_) {}
                        entries.push({ k, ts });
                    }
                }
                entries.sort((a, b) => a.ts - b.ts);
                const removeCount = Math.max(8, Math.ceil(entries.length * 0.35));
                for (let i = 0; i < Math.min(removeCount, entries.length); i++) {
                    sessionStorage.removeItem(entries[i].k);
                }
                sessionStorage.setItem(storageKey, serialized);
            }
        } catch (_) {
            // Ignore serialization or storage errors
        }
    }

    // GS1 Mod-10 check digit verifier for EAN-8, UPC-12, EAN-13, and GTIN-14 barcodes
    // Prevents random 8-14 digit internal product/article IDs from being mistaken for real EANs
    function isValidBarcodeChecksum(code) {
        const digits = String(code || '').trim();
        if (!/^(?:\d{8}|\d{12}|\d{13}|\d{14})$/.test(digits)) return false;
        if (/^0+$/.test(digits)) return false;
        let sum = 0;
        const len = digits.length;
        for (let i = 0; i < len - 1; i++) {
            const num = digits.charCodeAt(i) - 48;
            // Counting from right (excluding check digit): odd positions * 3, even positions * 1
            const weight = ((len - 2 - i) % 2 === 0) ? 3 : 1;
            sum += num * weight;
        }
        const expectedCheck = (10 - (sum % 10)) % 10;
        return expectedCheck === (digits.charCodeAt(len - 1) - 48);
    }

    function normalizeBarcodeVariants(rawCode) {
        const clean = String(rawCode || '').trim();
        if (!/^\d{8,14}$/.test(clean)) return [];
        const variants = [];
        const add = (v) => {
            if (v && !variants.includes(v)) variants.push(v);
        };
        // GTIN-14 with leading 0 -> standard 13-digit European EAN-13
        if (/^0\d{13}$/.test(clean)) {
            add(clean.slice(1));
        }
        add(clean);
        // 13-digit EAN starting with 0 -> 12-digit UPC fallback
        if (/^0\d{12}$/.test(clean)) {
            add(clean.slice(1));
        }
        // 12-digit UPC -> 13-digit EAN-13 with leading 0
        if (/^\d{12}$/.test(clean)) {
            add(`0${clean}`);
        }
        return variants;
    }

    function normalizeStoreIdentity(storeName) {
        return String(storeName || '')
            .toLowerCase()
            .replace(/\s*\((?:nyt|here|käytetty|kunnostettu)\).*$/i, '')
            .replace(/\b(?:oy|ab|oyj|as|gmbh|verkkokauppa\s+oy|pc-store)\b/gi, '')
            .replace(/\.(?:fi|com|de|net|se|eu)\b/gi, '')
            .replace(/^elisan\s+verkkokauppa$/i, 'elisa')
            .replace(/^telia\s+kauppa$/i, 'telia')
            .replace(/karkkainen/g, 'kärkkäinen')
            .replace(/[^a-z0-9äöå]+/gi, '')
            .trim();
    }

    function parsePriceNumber(str) {
        if (typeof str === 'number') return Number.isFinite(str) ? str : null;
        if (!str || typeof str !== 'string') return null;

        // Reject obvious non-price strings: installment rate schedules, SVG paths, cart quantities
        if (/(?:\/\s*kk\b|\bkk\s*[x*]|\bkk-erä\b|\bluottohinta\b|\bluottokorko\b|\bkk-maksu\b|\balkaen\s*\d+[,.]\d+\s*€?\s*\/|\b\d+\s*kk\b|\bkuukaudessa\b|\bkuukausimaksu\b)/i.test(str)) return null;
        if (/\b(?:d\s*=\s*["']?[MLHVCSQTAZ\d]|\bsvg\b|\bpath\b)/i.test(str)) return null;
        if (/\b(?:ostoskori|kori|kpl\b|tuotetta\b|kappaletta\b)/i.test(str)) return null;

        const cleaned = str
            .replace(/\(sis\.?\s*alv[^)]*\)/gi, ' ')
            .replace(/\bsis\.?\s*alv\s*\d*(?:[,.]\d+)?\s*%?/gi, ' ')
            .replace(/\bvat\s*\d+(?:[,.]\d+)?\s*%/gi, ' ')
            .replace(/[\u00A0\u202F\r\n\t]+/g, ' ')
            .replace(/€/g, '')
            .replace(/eur/gi, '')
            .replace(/,-/g, ',00')
            .replace(/,–/g, ',00')
            .replace(/\s+/g, ' ')
            .trim()
            // Collapse spaces around comma/dot decimals FIRST (e.g. Amazon split spans "1,043 . 02" -> "1,043.02", Clas Ohlson "94 , 90" -> "94,90")
            .replace(/(\d)\s*([,.])\s*(\d{2})(?!\d)/g, '$1$2$3')
            // Normalize US/UK comma-thousands with dot-cents (e.g. Amazon.de en-GB "€1,181.28" -> "1181,28")
            .replace(/\b(\d{1,3}(?:,\d{3})+)\.(\d{2})\b/g, (_, intPart, decPart) => `${intPart.replace(/,/g, '')},${decPart}`)
            // Normalize US/UK comma-thousands integers (e.g. Amazon.de en-GB "€1,299" -> "1299") without touching decimal commas
            .replace(/\b([1-9]\d{0,2}(?:,\d{3})+)(?!\d|[,.]\d)/g, (m) => m.replace(/,/g, ''))
            // Handle superscript/split cents separated by space (e.g. Power "270 30", HobbyHall "819 00", "1 295 39")
            .replace(/^(\d{1,3}(?:[ .]\d{3})*|\d{1,4})\s+(\d{2})$/, '$1,$2');

        const match = cleaned.match(/(\d{1,3}(?:[ .]\d{3})+|\d+)(?:[.,](\d{1,2}))?/);
        if (!match) return null;

        const integerPart = match[1].replace(/[ .]/g, '');
        const decimalPart = match[2] ? match[2].padEnd(2, '0') : '00';
        const val = parseFloat(`${integerPart}.${decimalPart}`);
        return Number.isFinite(val) && val > 0 ? val : null;
    }

    function extractPriceFromElement(node) {
        if (!node) return null;
        const attrVal = node.getAttribute?.('content') || node.getAttribute?.('data-price');
        if (attrVal) {
            const p = parsePriceNumber(attrVal);
            if (p) return p;
        }
        // 0b. Amazon.de / Reinvent split price (.a-price-whole + .a-price-fraction where .a-offscreen may be blank)
        const amzWhole = node.querySelector?.('.a-price-whole');
        const amzFrac = node.querySelector?.('.a-price-fraction');
        if (amzWhole) {
            const wholeDigits = (amzWhole.textContent || '').replace(/[^\d]/g, '');
            const fracDigits = amzFrac ? (amzFrac.textContent || '').replace(/[^\d]/g, '') : '00';
            if (wholeDigits) {
                const amzVal = parseFloat(`${wholeDigits}.${(fracDigits || '00').slice(0, 2).padEnd(2, '0')}`);
                if (Number.isFinite(amzVal) && amzVal > 0) return amzVal;
            }
        }
        // 1. Explicit semantic cent/decimal/superscript child elements (e.g. 819<sup>00</sup>, .pip-price__decimals, [class*="cent"])
        const supSelector = 'sup, small, [class*="cent" i], [class*="decimal" i], [class*="fraction" i], [class*="superscript" i]';
        const supEl = node.querySelector?.(supSelector);
        if (supEl && /^\s*[,.]?\s*\d{2}\s*€?\s*$/.test(supEl.textContent || '')) {
            const digits = (supEl.textContent || '').replace(/\D/g, '');
            const clone = node.cloneNode(true);
            const cloneSup = clone.querySelector?.(supSelector);
            if (cloneSup) {
                if (typeof cloneSup.remove === 'function') cloneSup.remove();
                else cloneSup.textContent = '';
                const baseIntText = (clone.textContent || '')
                    .replace(/(?:€|eur)\b/gi, '')
                    .replace(/[.,-\s]+$/, '')
                    .trim();
                if (baseIntText && /^\d[\d\s.\u00A0\u202F]*$/.test(baseIntText)) {
                    const parsedClone = parsePriceNumber(`${baseIntText},${digits}`);
                    if (parsedClone) return parsedClone;
                }
            }
        }

        // 2. Flex / custom web-component split spans without explicit class names (e.g. Power <pwr-price>: <span>270</span><span>30</span>)
        if (node.children && node.children.length >= 2 && node.children.length <= 6) {
            const leafParts = [];
            const collectLeaves = (el, depth) => {
                if (!el || depth > 4) return;
                if (el.children && el.children.length > 0) {
                    for (const ch of el.children) collectLeaves(ch, depth + 1);
                } else {
                    const t = (el.textContent || '').replace(/[\u00A0\u202F\s]+/g, ' ').trim();
                    if (t && !/^(?:€|eur|:-|-)$/i.test(t)) {
                        leafParts.push({ text: t, el });
                    }
                }
            };
            collectLeaves(node, 0);

            if (leafParts.length === 2) {
                const intClean = leafParts[0].text.replace(/[.,-\s]+$/, '');
                const decClean = leafParts[1].text.replace(/^[.,\s]+/, '').replace(/\s*€.*$/, '');
                if (/^(?:\d{1,3}(?:[ .]\d{3})*|\d{1,4})$/.test(intClean) && /^\d{2}$/.test(decClean)) {
                    let isSplitCents = /[.,]/.test(leafParts[0].text + leafParts[1].text);
                    if (!isSplitCents && typeof window.getComputedStyle === 'function') {
                        try {
                            const sInt = window.getComputedStyle(leafParts[0].el);
                            const sDec = window.getComputedStyle(leafParts[1].el);
                            const fInt = parseFloat(sInt.fontSize) || 0;
                            const fDec = parseFloat(sDec.fontSize) || 0;
                            const rInt = leafParts[0].el.getBoundingClientRect?.();
                            const rDec = leafParts[1].el.getBoundingClientRect?.();
                            if ((fInt > 0 && fDec > 0 && fDec < fInt * 0.88) ||
                                (rInt && rDec && rInt.height > 0 && rDec.height < rInt.height * 0.85)) {
                                isSplitCents = true;
                            }
                        } catch (_) {}
                    }
                    if (isSplitCents) {
                        const combined = parsePriceNumber(`${intClean},${decClean}`);
                        if (combined) return combined;
                    }
                }
            }
        }

        // Prefer innerText (preserves whitespace/newlines between block/flex children) before falling back to textContent
        return parsePriceNumber(node.innerText || node.textContent || '');
    }

    function formatEur(num, decimals = 2) {
        if (!Number.isFinite(num)) return '—';
        return num.toLocaleString('fi-FI', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }) + ' €';
    }

    function formatShortDate(rawLabel, customTitle) {
        if (customTitle && /Hinta nyt/i.test(customTitle)) {
            return 'Nyt / Now';
        }
        const m = String(rawLabel || '').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
        if (m) {
            return `${m[2]}/${m[1]}`;
        }
        return customTitle || rawLabel || '';
    }

    function formatTimestampDate(ms) {
        if (!ms || !Number.isFinite(ms)) return '';
        const d = new Date(ms);
        if (isNaN(d.getTime())) return '';
        return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.`;
    }

    function detectCurrentStore() {
        const host = location.hostname.toLowerCase();
        for (const s of STORES) {
            if (host.includes(s.match)) return s;
        }
        return { match: host, name: location.hostname.replace(/^www\./, ''), isUsedSite: false, selectors: [] };
    }

    function normalizeSwappedModelOrder(str) {
        if (!str) return '';
        // Fix human seller swaps on Tori.fi like "DJI Mini Pro 4" -> "DJI Mini 4 Pro" or "iPhone Pro 15" -> "iPhone 15 Pro"
        return str.replace(
            /\b(Mini|Air|Mavic|iPhone|Pixel|iPad|Watch)\s+(Pro\s*Max|Pro|Ultra|Plus|Max)\s+(\d{1,2}[A-Za-z]?)\b/gi,
            '$1 $3 $2'
        );
    }

    function cleanTitle(str) {
        if (!str) return '';
        return normalizeSwappedModelOrder(str)
            .replace(/(?:\s+[-–—]\s*|\s*[|•–—]\s*)(?:(?:Osta|Tilaa|Hae)\s+)?(?:www\.)?(?:Jula|Hinta(?:\.fi)?|CS(?:\s*MEGASTORE)?|Verkkokauppa(?:\.com)?|Gigantti(?:\.fi|\s+verkkokauppa)?|Power(?:\.fi)?|Proshop(?:\.fi)?|Jimm(?:'s|s)?(?:\.fi)?|Datatronic(?:\.fi)?|Multitronic(?:\.fi)?|Tietokonekauppa|Data-Systems|Komponenttikauppa|Cruzbroker|MaxGaming|VPD|Puolenkuun(?:\s+Pelit)?|Veikon(?:\s+Kone)?|Euronics|Kärkkäinen|Prisma|Telia(?:\.fi)?|Elisa(?:\.fi)?|DNA(?:\.fi)?|HobbyHall|Bigbox|Kasuplan|Mikromafia|TeraStore|DigiDreamer|MEGASTORE|e-ville|SatShop|Dustin|Amazon(?:\.de)?|Tori(?:\.fi)?(?:\s*\([^)]*\))?|Vinted(?:\s*\([^)]*\))?|Huuto(?:\.net)?(?:\s*\([^)]*\))?|Swappie(?:\s*\([^)]*\))?|Taitonetti(?:\s*\([^)]*\))?|Fonum(?:\s*\([^)]*\))?|XXL|Varuste(?:\.net)?|Intersport|Budget\s*Sport|Scandinavian\s*Outdoor|Stadium|Partioaitta|Haglöfs|Hintaseuranta|Yliopiston\s*Apteekki|Lyko|Kicks|Musti\s*ja\s*Mirri|Zooplus|Peten\s*Koiratarvike|Adlibris|Suomalainen(?:\s*Kirjakauppa)?|Taloon(?:\.com)?|Netrauta|S-kaupat|K-Ruoka|Fiksuruoka|Matsmart|Ruohonjuuri|Tokmanni(?:\.fi)?|Puuilo|IKEA(?:\.fi)?|JYSK|Sotka|Asko|Masku|Isku|Veke|Finnish\s*Design\s*Shop|K-Rauta|Bauhaus|Motonet(?:\.fi)?|Biltema|Clas\s*Ohlson|Rusta|Stockmann|Nettiauto|Kamux|Saka|Rinta-Jouppi|Autotie|K-Auto|Hedin(?:\s*Automotive)?|Bilar99e|VaihtoPlus|Autolle(?:\.com)?|Veho|Delta(?:\s*Auto)?|MS-Auto|Nettimoto|Nettikaravaani|Nettivene|Nettikone|Rajala(?:\s+Pro\s+Shop|\s+Camera)?|Foto\s+Nordic|Kameraliike(?:\.fi)?|Foto\s+Monza|Scandinavian\s+Photo|JAS\s+Kamerakauppa|Telefoto|Kamerastore(?:\s*\([^)]*\))?).*$/i, '')
            .replace(/^(Myydään|M:|ALE)\s+/i, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function detectProductCategory(title, store = detectCurrentStore()) {
        const norm = (title || '').toLowerCase();

        // 1. Explicitly check for Home Appliances, Electronics, Personal Care, PC Hardware & Tools FIRST (FI / EN / SV)
        // so "pyykinpesukone ... 8kg" or "washing machine 8kg" is NEVER misclassified as a grocery item!
        if (/\b(pyykinpesukone|pesukone|kuivausrumpu|kuivaava|astianpesukone|jääkaappi|pakastin|kylmiö|liesi|uuni|keittotaso|induktiokeittotaso|mikroaaltouuni|airfryer|kiertoilmakypsennin|kahvinkeitin|espressokeitin|vedenkeitin|leivänpaahdin|imuri|robotti-imuri|varsi-imuri|ilmanpuhdistin|ilmankuivain|ilmankostutin|sähköhammasharja|hammasvälipuhdistin|partakone|kotiparturi|hiustenkuivaaja|televisio|älytelevisio|näyttö|pelinäyttö|kannettava|tietokone|pelikone|puhelin|älypuhelin|tabletti|älykello|urheilukello|kuulokkeet|vastamelukuulokkeet|nappikuulokkeet|kaiutin|soundbar|kamera|järjestelmäkamera|drone|drooni|tulostin|reititin|näytönohjain|prosessori|emolevy|keskusmuisti|virtalähde|kovalevy|ssd|pelikonsoli|akkuporakone|iskuväännin|käsipaino|kahvakuula|levypaino|washing\s+machine|tumble\s+dryer|dishwasher|refrigerator|fridge|microwave|air\s+fryer|coffee\s+maker|espresso\s+machine|vacuum\s+cleaner|robot\s+vacuum|air\s+purifier|dehumidifier|humidifier|electric\s+toothbrush|interdental\s+cleaner|power\s+flosser|shaver|hair\s+dryer|television|smart\s+tv|monitor|laptop|smartphone|smartwatch|headphones|earbuds|tvättmaskin|diskmaskin|dammsugare|luftrenare|eltandborste)\b/i.test(norm)) {
            return 'electronics';
        }

        if (store?.categoryHint === 'grocery') return 'grocery';
        if (store?.categoryHint === 'furniture') return 'furniture';
        if (store?.categoryHint === 'sports') return 'sports';
        if (store?.categoryHint === 'vehicles') return 'vehicles';

        // Check for automotive / vehicles (strictly avoid false positives on non-vehicle products like Diesel EDT, Office Seat, Tesla Smart Pet Feeder, Plug-in socket)
        const nonVehicleExclusionRx = /(?<![a-z0-9äöå])(?:edt|edp|eau\s+de|parfyymi|perfume|hajuvesi|tuoksu|deodorant\w*|farkut|jeans|office\s+seat|gaming\s+chair|pelituoli|työtuoli|tuoli|pet\s+feeder|smart\s+socket|smart\s+plug|pistorasia|älypistorasia|laturi|charger|kaapeli|cable|lego|pienoismalli|lelu|rc\s+auto|suojakuori|avainkotelo|pyyhkijä|sulka|moottoriöljy|suodatin|renkaat|talvirenkaat|kesärenkaat|vanne|vanteet)(?![a-z0-9äöå])/i;
        if (!nonVehicleExclusionRx.test(norm)) {
            const strongVehicleTypeRx = /(?<![a-z0-9äöå])(?:vaihtoauto|henkilöauto|pakettiauto|ajoneuvo|moottoripyörä|mopoauto|mönkijä|traktori|matkailuauto|asuntoauto|farmari|sedan|viistoperä|katumaasturi|tila-auto|cabriolet|sähköauto)(?![a-z0-9äöå])/i;
            const vehicleBrandOrSpecRx = /(?<![a-z0-9äöå])(?:skoda|volkswagen|toyota|volvo|mercedes-benz|bmw|audi|ford|kia|hyundai|nissan|opel|peugeot|renault|seat|tesla|porsche|cupra|polestar|mazda|mitsubishi|subaru|honda|suzuki|citroen|dacia|fiat|alfa\s*romeo|lexus|land\s*rover|jaguar|bensiini|sähköhybridi|lataushybridi|neliveto|etuveto|takaveto|coupe|suv|vene)(?![a-z0-9äöå])/i;
            const vehicleContextRx = /(?<![a-z0-9äöå])(?:199\d|20[0-3]\d|\d+[.,]\d+\s*l|\d+\s*(?:hv|kw|hp|km|tkm)|tdi|tsi|tfsi|t-gdi|gdi|cdi|dci|ecoboost|dsg|awd|4wd|xdrive|quattro|4matic|model\s+[3syx]|katsastettu|rek\.?\s*nro|automaatti|manuaali|farmari|sedan|viistoperä|katumaasturi|bensiini|diesel|hybridi?|plug-in|phev|mhev|sähköauto|neliveto|etuveto|takaveto)(?![a-z0-9äöå])/i;
            if (strongVehicleTypeRx.test(norm) || (vehicleBrandOrSpecRx.test(norm) && vehicleContextRx.test(norm))) {
                return 'vehicles';
            }
        }

        if (/\b(pipo|lippis|hattu|päähine|takki|kuoritakki|untuvatakki|toppatakki|hiihtotakki|juoksutakki|housut|kuorihousut|toppahousut|trikoot|kengät|juoksukengät|vaelluskengät|maastokengät|lenkkarit|sukset|sauvat|monot|rinkka|reppu|makuupussi|teltta|retkikeitin|sukellusmaski|pyörä|polkupyörä|kypärä|hanskat|rukkaset|lapaset|sormikkaat|beanie|cap|shell\s+jacket|down\s+jacket|jacket|pants|trousers|running\s+shoes|hiking\s+boots|shoes|boots|backpack|sleeping\s+bag|tent|helmet|gloves)\b/i.test(norm)) {
            return 'sports';
        }

        if (/\b(ruokapöytä|työpöytä|sohvapöytä|sivupöytä|yöpöytä|sähköpöytä|kirjoituspöytä|pöytäryhmä|pöytä|ruokatuoli|työtuoli|nojatuoli|baarijakkara|jakkara|sohva|kulmasohva|vuodesohva|divaanisohva|sänky|jenkkisänky|runkopatja|patja|petauspatja|vaatekaappi|senkki|lipasto|vitriini|kirjahylly|hyllykkö|tv-taso|nukkamatto|villamatto|kattovalaisin|pöytävalaisin|lattiavalaisin|puutarhapöytä|parvekeryhmä|dining\s+table|desk|standing\s+desk|coffee\s+table|office\s+chair|armchair|sofa|couch|mattress|wardrobe|bookshelf|artek|ikea\s+\w+|jysk)\b/i.test(norm)) {
            return 'furniture';
        }

        // Only classify as grocery on general stores (like Prisma/Tokmanni/Ruohonjuuri) if an explicit food/drink/supplement word is present!
        if (/\b(kahvi|suodatinkahvi|pikakahvi|papukahvi|tee|maito|kaurajuoma|mantelijuoma|juusto|leipä|voi|margariini|jogurtti|rahka|kana|broileri|jauheliha|lohi|makkara|nakki|leikkele|suklaa|karkki|makeispussi|lakritsi|salmiakki|sipsit|perunalastut|pähkinä|virvoitusjuoma|energiajuoma|kivennäisvesi|lähdevesi|mehu|smoothie|pasta|makaroni|spagetti|nuudeli|riisi|kaurahiutale|puuro|mysli|granola|oliiviöljy|ruokaöljy|ketsuppi|sinappi|majoneesi|proteiinijauhe|heraproteiini|proteiinipatukka|kreatiini|monivitamiini|juhla\s*mokka|kulta\s*katriina|paulig|fazer|valio|arla|atria|snellman)\b/i.test(norm)) {
            return 'grocery';
        }
        return 'electronics';
    }

    // Extracts or calculates Unit Price (€/kg or €/l) ONLY for groceries, foods, beverages & supplements
    function extractUnitPriceInfo(title, currentPrice, category = null) {
        // Robust argument handling: support (title, price) or (price, title)
        if (typeof title === 'number' || (typeof title === 'string' && /^\s*\d+([.,]\d+)?\s*€?\s*$/.test(title) && typeof currentPrice === 'string' && !/^\s*\d+([.,]\d+)?\s*€?\s*$/.test(currentPrice))) {
            const temp = title;
            title = currentPrice;
            currentPrice = temp;
        }
        if (typeof currentPrice === 'string') {
            currentPrice = parsePriceNumber(currentPrice);
        }
        if (!category) {
            category = detectProductCategory(title);
        }
        if (category !== 'grocery') return null;

        // 1. Check if the store DOM explicitly displays a unit price (e.g. "11,90 €/kg" or "3,50 €/l")
        const rootArea = document.querySelector('main') || document.body;
        const unitRegex = /(\d{1,4}(?:[.,]\d{1,2})?)\s*€\s*\/\s*(kg|l|kpl)\b/i;
        const unitEls = rootArea.querySelectorAll(
            '[data-test-id*="unit-price" i], [data-testid*="unit-price" i], [data-testid*="comparison-price" i], [class*="unit-price" i], [class*="comparison-price" i], [class*="unitPrice" i], [class*="kilohinta" i]'
        );
        for (const el of unitEls) {
            const txt = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
            const m = txt.match(unitRegex);
            if (m) {
                const val = parsePriceNumber(m[1]);
                const unit = m[2].toLowerCase();
                if (val && val > 0) {
                    return {
                        unitPrice: val,
                        unit,
                        quantityStr: null,
                        formatted: `${formatEur(val)}/${unit}`
                    };
                }
            }
        }

        // 2. Parse weight or volume from the product title (supports multipacks like "6 x 330 ml", "24x0,33l", "500 g", "1,5 l")
        if (!title || !currentPrice || currentPrice <= 0) return null;
        const norm = title.replace(/,/g, '.');

        let totalKg = null;
        let totalL = null;
        let quantityStr = null;

        const multiMatch = norm.match(/\b(\d{1,2})\s*[xX*]\s*(\d+(?:\.\d+)?)\s*(kg|g|l|dl|cl|ml)\b/i);
        if (multiMatch) {
            const count = parseInt(multiMatch[1], 10);
            const amount = parseFloat(multiMatch[2]);
            const unit = multiMatch[3].toLowerCase();
            quantityStr = `${count} x ${multiMatch[2].replace('.', ',')} ${unit}`;
            if (unit === 'kg') totalKg = count * amount;
            else if (unit === 'g') totalKg = (count * amount) / 1000;
            else if (unit === 'l') totalL = count * amount;
            else if (unit === 'dl') totalL = (count * amount) / 10;
            else if (unit === 'cl') totalL = (count * amount) / 100;
            else if (unit === 'ml') totalL = (count * amount) / 1000;
        } else {
            const singleMatch = norm.match(/\b(\d+(?:\.\d+)?)\s*(kg|g|l|dl|cl|ml)\b/i);
            if (singleMatch) {
                const amount = parseFloat(singleMatch[1]);
                const unit = singleMatch[2].toLowerCase();
                if (amount > 0) {
                    quantityStr = `${singleMatch[1].replace('.', ',')} ${unit}`;
                    if (unit === 'kg' && amount <= 25) totalKg = amount;
                    else if (unit === 'g' && amount >= 5 && amount <= 10000) totalKg = amount / 1000;
                    else if (unit === 'l' && amount <= 30) totalL = amount;
                    else if (unit === 'dl' && amount <= 100) totalL = amount / 10;
                    else if (unit === 'cl' && amount >= 2 && amount <= 500) totalL = amount / 100;
                    else if (unit === 'ml' && amount >= 5 && amount <= 5000) totalL = amount / 1000;
                }
            }
        }

        if (totalKg && totalKg > 0) {
            const unitPrice = currentPrice / totalKg;
            return {
                unitPrice,
                unit: 'kg',
                quantityStr,
                formatted: `${formatEur(unitPrice)}/kg`
            };
        }
        if (totalL && totalL > 0) {
            const unitPrice = currentPrice / totalL;
            return {
                unitPrice,
                unit: 'l',
                quantityStr,
                formatted: `${formatEur(unitPrice)}/l`
            };
        }

        return null;
    }

    function simplifyProductNameForSearch(name) {
        if (!name) return '';
        return normalizeSwappedModelOrder(name)
            .replace(/\s+[-–—]\s*\d+\s*€\s*cashback\b.*$/i, '')
            .replace(/\s+-\s*[^\s]*(näytönohjain|prosessori|suoritin|emolevy|muisti|keskusmuisti|kovalevy|kiintolevy|ssd|virtalähde|kotelo|jäähdytin|prosessorijäähdytin|pelinäyttö|näyttö|pelituoli|pelihiiri|hiiri|pelinäppäimistö|näppäimistö|pelikuulokkeet|vastamelukuulokkeet|nappikuulokkeet|kuulokkeet|kannettava|pelikannettava|puhelin|älypuhelin|tabletti|reititin|verkkokortti|äänikortti|webkamera|mikrofoni|kaiuttimet|kaiutin|soundbar|televisio|älytelevisio|älykello|urheilukello|pelikonsoli|drone|drooni|nelikopteri|kuvauskopteri|järjestelmäkamera|kompaktikamera|kamerarunko|objektiivi|teleobjektiivi|laajakulmaobjektiivi|makro-?objektiivi|zoom-?objektiivi|salamalaite|pyykinpesukone|pesukone|kuivausrumpu|astianpesukone|jääkaappi|pakastin|ilmanpuhdistin|ilmankuivain|ilmankostutin|sähköhammasharja|hammasvälipuhdistin|kahvinkeitin|espressokeitin|vedenkeitin|leivänpaahdin|kiertoilmakypsennin|robotti-imuri|varsi-imuri|pölynimuri|imuri|partakone|hiustenkuivaaja|akkuporakone|työvalaisin)(?![^+]*\+).*$/i, '')
            .replace(/,\s*[^,]*(näytönohjain|prosessori|suoritin|emolevy|keskusmuisti|ssd-levy|virtalähde|kotelo|pelinäyttö|älypuhelin|puhelin|kannettava|pelikannettava|drone|drooni|järjestelmäkamera|kompaktikamera|objektiivi|pyykinpesukone|pesukone|kuivausrumpu|astianpesukone|ilmanpuhdistin|sähköhammasharja|robotti-imuri|varsi-imuri|kahvinkeitin|vastamelukuulokkeet)(?![^+]*\+).*$/i, '')
            .replace(/\b(edestä\s+täytettävä|päältä\s+täytettävä|kuivaava\s+pyykinpesukone|pyykinpesukone|pesukone|kuivausrumpu|astianpesukone|jääkaappipakastin|ilmanpuhdistin|ilmankuivain|ilmankostutin|sähköhammasharja|hammasvälipuhdistin|robotti-imuri|varsi-imuri|pölynimuri|kiertoilmakypsennin|kahvinkeitin|espressokeitin|vedenkeitin|vastamelukuulokkeet|langattomat\s+kuulokkeet|nappikuulokkeet|peilitön\s+järjestelmäkamera|järjestelmäkamera|kompaktikamera|objektiivi)\b/gi, ' ')
            .replace(/\b(Graphics Card|Video Card|Processor|CPU|Motherboard|Mainboard|Gaming Monitor|Monitor|Internal SSD|Solid State Drive|Hard Drive|Power Supply|PSU|PC Case|Computer Case|Chassis|Liquid Cooler|CPU Cooler|Gaming Mouse|Wireless Mouse|Gaming Keyboard|Mechanical Keyboard|Gaming Headset|Noise[- ]Cancelling Headphones|Wireless Headphones|Wireless Earbuds|True Wireless|Headphones|Earbuds|Gaming Chair|Gaming Laptop|Laptop|Notebook|Smartphone|Mobile Phone|Tablet|Wi-?Fi Router|Mesh Router|Router|Smartwatch|Sports Watch|Quadcopter|Drone|Drooni|Kuvauskopteri|Nelikopteri|Mirrorless Camera|Digital Camera|Camera Lens|Zoom Lens|Prime Lens|Air Purifier|Dehumidifier|Humidifier|Electric Toothbrush|Interdental Cleaner|Robot Vacuum Cleaner|Robot Vacuum|Cordless Vacuum Cleaner|Cordless Vacuum|Stick Vacuum|Vacuum Cleaner|Washing Machine|Tumble Dryer|Dishwasher|Coffee Maker|Espresso Machine|Air Fryer|Electric Kettle|Hair Dryer|Electric Shaver)\b/gi, ' ')
            .replace(/\b(Grafikkort|Processor|Moderkort|Bildskärm|Gamingskärm|Nätaggregat|Chassi|Datorchassi|Processorkylare|Gamingmus|Tangentbord|Hörlurar|Bärbar dator|Mobiltelefon|Surfplatta|Smartklocka|Drönare|Luftrenare|Eltandborste|Robotdammsugare|Skaftdammsugare|Dammsugare|Tvättmaskin|Torktumlare|Diskmaskin|Kaffebryggare)\b/gi, ' ')
            .replace(/\((?:Boxed|Tray|WOF|Bulk|Retail)\)/gi, '')
            .replace(/[-–,|]+\s*$/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Bidirectional multilingual (FI <-> EN <-> SV) concept equivalence groups for cross-language store matching
    const BILINGUAL_CONCEPT_GROUPS = [
        ['ilmanpuhdistin', 'purifier', 'airpurifier', 'luftrenare'],
        ['ilmankostutin', 'humidifier', 'luftfuktare'],
        ['ilmankuivain', 'dehumidifier', 'luftavfuktare'],
        ['sähköhammasharja', 'hammasharja', 'toothbrush', 'eltandborste'],
        ['hammasvälipuhdistin', 'flosser', 'interdental', 'mundusch'],
        ['imuri', 'pölynimuri', 'robotti-imuri', 'varsi-imuri', 'vacuum', 'dammsugare'],
        ['pesukone', 'pyykinpesukone', 'washer', 'washing', 'tvättmaskin'],
        ['kuivausrumpu', 'dryer', 'torktumlare'],
        ['astianpesukone', 'dishwasher', 'diskmaskin'],
        ['kahvinkeitin', 'espressokeitin', 'coffee', 'espresso', 'kaffebryggare'],
        ['vedenkeitin', 'kettle', 'vattenkokare'],
        ['kuulokkeet', 'vastamelukuulokkeet', 'nappikuulokkeet', 'headphones', 'earbuds', 'headset', 'hörlurar'],
        ['kaiutin', 'kaiuttimet', 'speaker', 'speakers', 'högtalare'],
        ['näyttö', 'pelinäyttö', 'monitor', 'bildskärm'],
        ['televisio', 'älytelevisio', 'tv', 'television'],
        ['älykello', 'urheilukello', 'smartwatch', 'watch', 'smartklocka'],
        ['puhelin', 'älypuhelin', 'smartphone', 'phone', 'mobiltelefon'],
        ['kannettava', 'pelikannettava', 'laptop', 'notebook'],
        ['pipo', 'päähine', 'beanie', 'mössa'],
        ['takki', 'kuoritakki', 'untuvatakki', 'toppatakki', 'jacket', 'jacka'],
        ['kengät', 'vaelluskengät', 'juoksukengät', 'shoes', 'boots', 'skor'],
        ['reppu', 'rinkka', 'backpack', 'ryggsäck'],
        ['työvalaisin', 'valaisin', 'worklight', 'light', 'lamp', 'arbetslampa'],
        ['näppäimistö', 'keyboard', 'tastatur', 'tangentbord'],
        ['näytönohjain', 'gpu', 'graphics card', 'videocard', 'grafikkarte', 'grafikkort'],
        ['emolevy', 'motherboard', 'mainboard', 'hauptplatine', 'moderkort'],
        ['prosessori', 'processor', 'cpu', 'prozessor'],
        ['virtalähde', 'power supply', 'psu', 'netzteil', 'nätaggregat'],
        ['kotelo', 'case', 'chassis', 'gehäuse', 'datorchassi'],
        ['hiiri', 'pelihiiri', 'mouse', 'maus', 'gamingmus'],
        ['objektiivi', 'lens', 'objektiv', 'linssi'],
        ['järjestelmäkamera', 'kamera', 'camera', 'kamerarunko', 'runko', 'body'],
        ['jalusta', 'kolmijalka', 'tripod', 'stativ'],
        ['salama', 'salamalaite', 'flash', 'speedlight', 'speedlite', 'blitz']
    ];

    const BILINGUAL_SYNONYM_LOOKUP = (() => {
        const map = new Map();
        for (const grp of BILINGUAL_CONCEPT_GROUPS) {
            for (const word of grp) {
                const existing = map.get(word) || new Set();
                for (const syn of grp) existing.add(syn);
                map.set(word, existing);
            }
        }
        return map;
    })();

    function tokenMatchesTextOrSynonym(token, normText, normTextTokensSet) {
        if (!token || !normText) return false;
        if (normTextTokensSet && normTextTokensSet.has(token)) return true;
        const esc = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`(?<![a-z0-9äöå])${esc}(?![a-z0-9äöå])`, 'i').test(normText)) {
            return true;
        }
        const syns = BILINGUAL_SYNONYM_LOOKUP.get(token.toLowerCase());
        if (syns) {
            for (const syn of syns) {
                if (syn === token) continue;
                if (normTextTokensSet && normTextTokensSet.has(syn)) return true;
                const synEsc = syn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                if (new RegExp(`(?<![a-z0-9äöå])${synEsc}(?![a-z0-9äöå])`, 'i').test(normText)) {
                    return true;
                }
            }
        }
        return false;
    }

    function extractCoreProductTitle(rawStr) {
        let s = normalizeSwappedModelOrder(rawStr || '')
            .replace(/^(?:Myydään|M|O|Ostetaan|Tuote|ALE)\s*:\s*/i, '');

        // Strip store name suffix (e.g. " - Verkkokauppa.com", " | Jimm's", " - Tori.fi (Käytetty)")
        s = s.replace(/\s+[-|•–]\s*(?:Jula|Hinta(?:\.fi)?|CS(?:\s*MEGASTORE)?|Verkkokauppa(?:\.com)?|Gigantti(?:\.fi|\s+verkkokauppa)?|Power(?:\.fi)?|Proshop(?:\.fi)?|Jimm(?:'s|s)?(?:\.fi)?|Datatronic(?:\.fi)?|Multitronic(?:\.fi)?|Tietokonekauppa|Data-Systems|Komponenttikauppa|Cruzbroker|MaxGaming|VPD|Puolenkuun(?:\s+Pelit)?|Veikon(?:\s+Kone)?|Euronics|Kärkkäinen|Prisma|Telia(?:\.fi)?|Elisa(?:\.fi)?|DNA(?:\.fi)?|HobbyHall|Bigbox|Kasuplan|Mikromafia|TeraStore|DigiDreamer|MEGASTORE|e-ville|SatShop|Dustin|Amazon(?:\.de)?|Tori(?:\.fi)?(?:\s*\([^)]*\))?|Vinted(?:\s*\([^)]*\))?|Huuto(?:\.net)?(?:\s*\([^)]*\))?|Swappie(?:\s*\([^)]*\))?|Taitonetti(?:\s*\([^)]*\))?|Fonum(?:\s*\([^)]*\))?|XXL|Varuste(?:\.net)?|Intersport|Budget\s*Sport|Scandinavian\s*Outdoor|Stadium|Partioaitta|Haglöfs|Hintaseuranta|Yliopiston\s*Apteekki|Lyko|Kicks|Musti\s*ja\s*Mirri|Zooplus|Peten\s*Koiratarvike|Adlibris|Suomalainen(?:\s*Kirjakauppa)?|Taloon(?:\.com)?|Netrauta|S-kaupat|K-Ruoka|Fiksuruoka|Matsmart|Ruohonjuuri|Tokmanni(?:\.fi)?|Puuilo|IKEA(?:\.fi)?|JYSK|Sotka|Asko|Masku|Isku|Veke|Finnish\s*Design\s*Shop|K-Rauta|Bauhaus|Motonet(?:\.fi)?|Biltema|Clas\s*Ohlson|Rusta|Stockmann|Nettiauto|Kamux|Saka|Rinta-Jouppi|Autotie|K-Auto|Hedin(?:\s*Automotive)?|Bilar99e|VaihtoPlus|Autolle(?:\.com)?|Veho|Delta(?:\s*Auto)?|MS-Auto|Nettimoto|Nettikaravaani|Nettivene|Nettikone|Rajala(?:\s+Pro\s+Shop|\s+Camera)?|Foto\s+Nordic|Kameraliike(?:\.fi)?|Foto\s+Monza|Scandinavian\s+Photo|JAS\s+Kamerakauppa|Telefoto|Kamerastore(?:\s*\([^)]*\))?).*$/i, '');

        // Strip Amazon / marketplace marketing description clauses after ':' or ';' when prefix has >= 2 words
        const colonIdx = s.search(/\s*[:;]\s*/);
        if (colonIdx >= 6) {
            const prefix = s.slice(0, colonIdx).trim();
            if (prefix.split(/\s+/).length >= 2) {
                s = prefix;
            }
        }
        return s;
    }

    const KNOWN_BRAND_ALIASES = [
        ['apple', /\b(?:apple|iphone|ipad|macbook|airpods|imac|mac\s*mini|mac\s*studio)\b/i],
        ['samsung', /\b(?:samsung|galaxy)\b/i],
        ['google', /\b(?:google|pixel\s*(?:\d|fold|watch|buds|tablet))\b/i],
        ['sony', /\b(?:sony|xperia|bravia|playstation|ps[45]\b)\b/i],
        ['lg', /\blg\b/i],
        ['asus', /\b(?:asus|rog\b|tuf\s*gaming|zenbook|vivobook|proart)\b/i],
        ['msi', /\bmsi\b/i],
        ['gigabyte', /\b(?:gigabyte|aorus)\b/i],
        ['asrock', /\basrock\b/i],
        ['kingston', /\b(?:kingston|fury\s*(?:beast|impact|renegade))\b/i],
        ['corsair', /\b(?:corsair|vengeance|dominator)\b/i],
        ['crucial', /\b(?:crucial|ballistix)\b/i],
        ['g.skill', /\b(?:g\.?skill|trident\s*z|ripjaws|flare\s*x)\b/i],
        ['patriot', /\b(?:patriot|viper\s*venom)\b/i],
        ['adata', /\b(?:adata|xpg)\b/i],
        ['teamgroup', /\b(?:teamgroup|team\s*group|t-force|t-create)\b/i],
        ['v-color', /\bv-color\b/i],
        ['lexar', /\blexar\b/i],
        ['wd', /\b(?:western\s*digital|wd\s*(?:black|blue|red|green|gold)|wd_black)\b/i],
        ['sandisk', /\bsandisk\b/i],
        ['seagate', /\b(?:seagate|barracuda|ironwolf|firecuda)\b/i],
        ['toshiba', /\btoshiba\b/i],
        ['kioxia', /\bkioxia\b/i],
        ['sk hynix', /\b(?:sk\s*hynix|hynix)\b/i],
        ['sabrent', /\bsabrent\b/i],
        ['transcend', /\btranscend\b/i],
        ['goodram', /\bgoodram\b/i],
        ['sapphire', /\bsapphire\b/i],
        ['powercolor', /\bpowercolor\b/i],
        ['xfx', /\bxfx\b/i],
        ['pny', /\bpny\b/i],
        ['zotac', /\bzotac\b/i],
        ['palit', /\bpalit\b/i],
        ['gainward', /\bgainward\b/i],
        ['inno3d', /\binno3d\b/i],
        ['noctua', /\bnoctua\b/i],
        ['be quiet', /\bbe\s*quiet!?\b/i],
        ['seasonic', /\bseasonic\b/i],
        ['fractal', /\bfractal(?:\s*design)?\b/i],
        ['nzxt', /\bnzxt\b/i],
        ['lian li', /\blian\s*li\b/i],
        ['cooler master', /\bcooler\s*master\b/i],
        ['arctic', /\barctic\b/i],
        ['deepcool', /\bdeepcool\b/i],
        ['thermalright', /\bthermalright\b/i],
        ['phanteks', /\bphanteks\b/i],
        ['montech', /\bmontech\b/i],
        ['antec', /\bantec\b/i],
        ['thermaltake', /\bthermaltake\b/i],
        ['logitech', /\blogitech\b/i],
        ['razer', /\brazer\b/i],
        ['steelseries', /\bsteelseries\b/i],
        ['hyperx', /\bhyperx\b/i],
        ['bose', /\bbose\b/i],
        ['jbl', /\bjbl\b/i],
        ['sennheiser', /\bsennheiser\b/i],
        ['marshall', /\bmarshall\b/i],
        ['sonos', /\bsonos\b/i],
        ['lenovo', /\b(?:lenovo|thinkpad|ideapad|legion)\b/i],
        ['hp', /\b(?:hp|hewlett-packard|elitebook|probook|victus|omen)\b/i],
        ['dell', /\b(?:dell|alienware|xps\s*\d|inspiron|latitude)\b/i],
        ['acer', /\b(?:acer|predator)\b/i],
        ['oneplus', /\boneplus\b/i],
        ['xiaomi', /\b(?:xiaomi|redmi|poco)\b/i],
        ['honor', /\bhonor\b/i],
        ['motorola', /\b(?:motorola|moto\s*[ge]|razr)\b/i],
        ['nokia', /\bnokia\b/i],
        ['nothing', /\bnothing\s*(?:phone|ear|cmf)\b/i],
        ['huawei', /\bhuawei\b/i],
        ['garmin', /\bgarmin\b/i],
        ['polar', /\bpolar\b/i],
        ['suunto', /\bsuunto\b/i],
        ['dji', /\bdji\b/i],
        ['gopro', /\bgopro\b/i],
        ['insta360', /\binsta360\b/i],
        ['canon', /\bcanon\b/i],
        ['nikon', /\b(?:nikon|nikkor)\b/i],
        ['fujifilm', /\b(?:fujifilm|fuji\s*(?:x|gfx))\b/i],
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
        ['ttartisan', /\bttartisan\b/i],
        ['7artisans', /\b7artisans\b/i],
        ['tokina', /\btokina\b/i],
        ['sirui', /\bsirui\b/i],
        ['blackmagic', /\bblackmagic\b/i],
        ['godox', /\bgodox\b/i],
        ['profoto', /\bprofoto\b/i],
        ['manfrotto', /\bmanfrotto\b/i],
        ['peak design', /\bpeak\s*design\b/i],
        ['smallrig', /\bsmallrig\b/i],
        ['zhiyun', /\bzhiyun\b/i],
        ['aputure', /\baputure\b/i],
        ['nanlite', /\bnanlite\b/i],
        ['angelbird', /\bangelbird\b/i],
        ['prograde', /\bprograde\b/i],
        ['hoya', /\bhoya\b/i],
        ['nisi', /\bnisi\b/i],
        ['nintendo', /\bnintendo\b/i],
        ['xbox', /\bxbox\b/i],
        ['tefal', /\btefal\b/i],
        ['nilfisk', /\bnilfisk\b/i],
        ['lego', /\blego\b/i],
        ['dyson', /\bdyson\b/i],
        ['roborock', /\broborock\b/i],
        ['dreame', /\bdreame\b/i],
        ['irobot', /\b(?:irobot|roomba)\b/i],
        ['philips', /\b(?:philips|sonicare|hue)\b/i],
        ['braun', /\bbraun\b/i],
        ['oral-b', /\boral-?b\b/i],
        ['electrolux', /\belectrolux\b/i],
        ['bosch', /\bbosch\b/i],
        ['siemens', /\bsiemens\b/i],
        ['miele', /\bmiele\b/i],
        ['whirlpool', /\bwhirlpool\b/i],
        ['aeg', /\baeg\b/i],
        ['ryobi', /\bryobi\b/i],
        ['makita', /\bmakita\b/i],
        ['dewalt', /\bdewalt\b/i],
        ['milwaukee', /\bmilwaukee\b/i],
        ['einhell', /\beinhell\b/i],
        ['hikoki', /\bhikoki\b/i],
        ['husqvarna', /\bhusqvarna\b/i],
        ['stihl', /\bstihl\b/i],
        ['karcher', /\bk[äa]rcher\b/i],
        ['fiskars', /\bfiskars\b/i],
        ['weber', /\bweber\b/i],
        ['obh nordica', /\bobh\s*nordica\b/i],
        ['moccamaster', /\bmoccamaster\b/i],
        ['wilfa', /\bwilfa\b/i],
        ['smeg', /\bsmeg\b/i],
        ['kitchenaid', /\bkitchenaid\b/i],
        ['delonghi', /\bde'?longhi\b/i],
        ['ninja', /\bninja\b/i],
        ['shark', /\bshark\b/i],
        ['sage', /\bsage\b/i],
        ['iittala', /\biittala\b/i],
        ['arabia', /\barabia\b/i],
        ['marimekko', /\bmarimekko\b/i],
        ['ikea', /\bikea\b/i],
        ['jysk', /\bjysk\b/i],
        ['green cell', /\bgreen\s*cell\b/i],
        ['anker', /\banker\b/i],
        ['ugreen', /\bugreen\b/i],
        ['tp-link', /\b(?:tp-?link|deco|archer)\b/i],
        ['netgear', /\bnetgear\b/i],
        ['ubiquiti', /\b(?:ubiquiti|unifi)\b/i],
        ['synology', /\bsynology\b/i],
        ['qnap', /\bqnap\b/i],
        ['epson', /\bepson\b/i],
        ['brother', /\bbrother\b/i],
        ['elgato', /\belgato\b/i],
        ['rode', /\br[øo]de\b/i],
        ['shure', /\bshure\b/i],
        ['benq', /\bbenq\b/i],
        ['aoc', /\baoc\b/i],
        ['viewsonic', /\bviewsonic\b/i],
        ['iiyama', /\biiyama\b/i],
        ['eizo', /\beizo\b/i],
        ['hisense', /\bhisense\b/i],
        ['tcl', /\btcl\b/i],
        ['panasonic', /\b(?:panasonic|lumix)\b/i]
    ];

    const THIRD_PARTY_LENS_MAKERS = new Set(['sigma', 'tamron', 'samyang', 'viltrox', 'laowa', 'zeiss', 'voigtlander', 'ttartisan', '7artisans', 'tokina', 'sirui']);
    const CAMERA_MOUNT_HOST_BRANDS = new Set(['sony', 'canon', 'nikon', 'fujifilm', 'leica', 'panasonic', 'pentax', 'om system']);

    function extractKnownBrands(str) {
        const brands = new Set();
        const chipMakers = new Set();
        const s = String(str || '');
        if (!s) return { brands, chipMakers };
        for (const [canonical, rx] of KNOWN_BRAND_ALIASES) {
            if (rx.test(s)) brands.add(canonical);
        }
        // For third-party lenses (e.g. "Sigma 24-70mm f/2.8 DG DN II Sony E" or "Tokina 50mm Canon EF"),
        // strip mount-host camera brands from the brand set so a Sigma lens for Sony E NEVER overlaps with a native Sony lens!
        const hasThirdPartyLensMaker = [...brands].some(b => THIRD_PARTY_LENS_MAKERS.has(b));
        if (hasThirdPartyLensMaker && /\b(?:\d{1,3}(?:-\d{1,3})?\s*mm|f\/?\s*\d|1:\d|objektiivi|lens|dg\s+dn|di\s+iii|mount|bajonetti|kiinnitys)\b/i.test(s)) {
            for (const hostB of CAMERA_MOUNT_HOST_BRANDS) {
                brands.delete(hostB);
            }
        }
        if (/\b(?:nvidia|geforce|rtx\s*\d|gtx\s*\d)\b/i.test(s)) chipMakers.add('nvidia');
        if (/\b(?:amd|ryzen|radeon|threadripper)\b/i.test(s)) chipMakers.add('amd');
        if (/\b(?:intel|core\s*(?:i[3579]|ultra)|xeon|celeron|pentium)\b/i.test(s)) chipMakers.add('intel');
        return { brands, chipMakers };
    }

    // Extracts structured hardware/product specs so variants (SO-DIMM vs UDIMM, DDR4 vs DDR5, 1x32GB vs 2x16GB, M.2 2230 vs 2280, Wi-Fi vs Cellular, runko vs kit, wired vs wireless, iPhone 18 vs 17, Pro vs Pro Max, 128GB vs 256GB, 55" vs 65", 1-pack vs 2-pack) never collide
    function extractStructuredSpecs(str) {
        const norm = normalizeSwappedModelOrder(str || '')
            .toLowerCase()
            .replace(/\b(\d+)\s*gt\b/gi, '$1gb')
            .replace(/\b(\d+)\s*tt\b/gi, '$1tb');

        const coreNorm = extractCoreProductTitle(str || '')
            .toLowerCase()
            .replace(/\b(\d+)\s*gt\b/gi, '$1gb')
            .replace(/\b(\d+)\s*tt\b/gi, '$1tb')
            // Normalize "Galaxy S25+" -> "galaxy s25 plus" without touching combo "+" bundles
            .replace(/\b([a-z]{1,4}\d{1,3})\+(?![a-z0-9])/gi, '$1 plus')
            .replace(/\bps\s*([45])\b/gi, 'playstation $1')
            .replace(/\b(\d{1,2})(?:st|nd|rd|th)\s*(?:gen|generation)\b/gi, '$1')
            .replace(/\b(\d{1,2})\.\s*sukupolv\w*\b/gi, '$1')
            .replace(/\bgen(?:eration)?\s*(\d{1,2})\b/gi, '$1');

        const { brands, chipMakers } = extractKnownBrands(coreNorm);

        const normalizeStorageToken = (num, unit) => {
            if (unit === 'gb' && (num === 1000 || num === 1024)) return '1tb';
            if (unit === 'gb' && (num === 2000 || num === 2048)) return '2tb';
            if (unit === 'gb' && (num === 4000 || num === 4096)) return '4tb';
            return `${num}${unit}`;
        };

        const collectStorageFrom = (src) => {
            const set = new Set();
            // Normalize multi-stick kit notation (e.g. "2 x 16GB" -> "32gb", "2 x 8GB" -> "16gb") so per-stick values never falsely overlap total capacities
            const kitNormalized = src.replace(/\b(\d{1,2})\s*[x×*]\s*(\d{1,3})\s*(gb|tb)\b/gi, (_, cnt, sz, u) => ` ${parseInt(cnt, 10) * parseInt(sz, 10)}${u} `);
            // Handle "8/256gb" or "12/512gb" RAM/Storage notation (capture storage part, ignore RAM prefix)
            const ramStorCleaned = kitNormalized.replace(/\b(\d{1,2})\s*\/\s*(\d{2,4})\s*(gb|tb)\b/gi, (_, _ram, stor, u) => ` ${stor}${u} `);
            for (const m of ramStorCleaned.matchAll(/\b(\d{1,4})\s*(gb|tb)\b/gi)) {
                const num = parseInt(m[1], 10);
                const unit = m[2].toLowerCase();
                if ((unit === 'gb' && num >= 2 && num <= 4096) || (unit === 'tb' && num >= 1 && num <= 32)) {
                    set.add(normalizeStorageToken(num, unit));
                }
            }
            return set;
        };

        let storageSet = collectStorageFrom(coreNorm);
        if (storageSet.size === 0) {
            storageSet = collectStorageFrom(norm);
        }

        // --- RAM Hardware Attributes (SO-DIMM vs UDIMM/CUDIMM/RDIMM, DDR3/4/5, 1x32GB vs 2x16GB, Speed, CL) ---
        const ramGenMatch = norm.match(/\b(lpddr[45]x?|ddr[345])\b/i);
        const ramGen = ramGenMatch ? ramGenMatch[1].toLowerCase().replace(/x$/, '') : null;

        let ramFormFactor = null;
        if (/\b(?:so-?dimm|sodimm|small\s*outline\s*dimm|262-?pin|260-?pin|laptop\s*(?:memory|ram)|notebook\s*(?:memory|ram)|kannettavan\s*(?:keskus)?muisti)\b/i.test(norm)) {
            ramFormFactor = 'sodimm';
        } else if (/\bcudimm\b/i.test(norm)) {
            ramFormFactor = 'cudimm';
        } else if (/\b(?:r-?dimm|lr-?dimm|registered\s*ecc|ecc\s*reg|ecc\s*rdimm|server\s*(?:memory|ram))\b/i.test(norm)) {
            ramFormFactor = 'rdimm';
        } else if (/\b(?:u-?dimm|udimm|288-?pin|desktop\s*(?:memory|ram)|pöytäkoneen\s*(?:keskus)?muisti)\b/i.test(norm)) {
            ramFormFactor = 'udimm';
        }

        const isRamContext = Boolean(ramGen || ramFormFactor) ||
            (/\b(?:dimm|keskusmuisti|muistikampa|muistimoduli|ram\b|fury\s+(?:beast|impact|renegade)|vengeance|ripjaws|trident\s*z|viper\s*venom|dominator|ballistix|valueram)\b/i.test(norm) &&
             !/\b(?:pelitietokone|pöytätietokone|kannettava|laptop|puhelin|smartphone|iphone|galaxy\s*s\d|emolevy|motherboard)\b/i.test(norm));

        let ramKitLayout = null;
        const kitLayoutMatch = norm.match(/\b([1248])\s*[x×*]\s*(\d{1,3})\s*(gb)\b/i);
        if (kitLayoutMatch && (isRamContext || parseInt(kitLayoutMatch[2], 10) <= 128)) {
            ramKitLayout = `${kitLayoutMatch[1]}x${kitLayoutMatch[2]}gb`;
        }

        let ramSpeedMhz = null;
        let ramCas = null;
        if (isRamContext) {
            const ddrSpeedM = norm.match(/\bddr[345][-\s]*(2133|2400|2666|2933|3000|3200|3600|4000|4800|5200|5600|6000|6200|6400|6600|6800|7000|7200|7600|8000|8200|8400)\b/i)
                || norm.match(/\b(2133|2400|2666|2933|3000|3200|3600|4000|4800|5200|5600|6000|6200|6400|6600|6800|7000|7200|7600|8000|8200|8400)\s*(?:mhz|mt\/s)\b/i);
            if (ddrSpeedM) ramSpeedMhz = parseInt(ddrSpeedM[1], 10);
            const clMatch = norm.match(/\bcl\s*(\d{2})\b/i);
            if (clMatch) {
                const clVal = parseInt(clMatch[1], 10);
                if (clVal >= 14 && clVal <= 52) ramCas = clVal;
            }
        }

        // --- SSD Attributes (M.2 2230 vs 2242 vs 2280 vs 2.5" SATA, PCIe Gen 3/4/5, Heatsink) ---
        const isSsdContext = /\b(?:ssd|nvme|m\.?2|solid\s*state|massamuisti)\b/i.test(norm) &&
            !/\b(?:pelitietokone|pöytätietokone|kannettava|laptop|emolevy|motherboard|kotelo)\b/i.test(norm);
        let ssdFormFactor = null;
        let ssdPcieGen = null;
        let ssdHeatsink = false;
        if (isSsdContext) {
            if (/\b2230\b/.test(norm)) ssdFormFactor = '2230';
            else if (/\b2242\b/.test(norm)) ssdFormFactor = '2242';
            else if (/\b2280\b/.test(norm)) ssdFormFactor = '2280';
            else if (/\b(?:2[.,]5["”']?\s*sata|sata\s*(?:iii|3|6\s*gb)|2[.,]5-?(?:inch|tuuma))\b/i.test(norm) && !/\b(?:m\.?2|nvme)\b/i.test(norm)) {
                ssdFormFactor = 'sata25';
            }
            const pcieM = norm.match(/\b(?:pcie?\s*(?:gen\s*)?([345])(?:\.0)?|gen\s*([345])\b)/i);
            if (pcieM) ssdPcieGen = pcieM[1] || pcieM[2];
            ssdHeatsink = /\b(?:heatsink|jäähdytyssiil\w*)\b/i.test(norm);
        }

        // --- Motherboard Form Factor & CPU Socket ---
        const isPsuLike = /\b(?:virtalähde|power\s*supply|psu\b|80\+|80\s*plus|atx\s*3(?:\.[01])?)\b/i.test(norm);
        let moboFormFactor = null;
        if (!isPsuLike) {
            if (/\be-?atx\b/i.test(norm)) moboFormFactor = 'eatx';
            else if (/\b(?:m-?atx|micro-?atx|µatx|uatx)\b/i.test(norm)) moboFormFactor = 'matx';
            else if (/\b(?:mini-?itx|m-?itx|\bitx\b)\b/i.test(norm)) moboFormFactor = 'itx';
            else if (/(?<![a-z-])atx(?![a-z0-9])/i.test(norm)) moboFormFactor = 'atx';
        }
        const socketM = norm.match(/\b(am[45]|lga\s*1700|lga\s*1851|lga\s*1200)\b/i);
        const cpuSocket = socketM ? socketM[1].toLowerCase().replace(/\s+/g, '') : null;

        // --- Tablet / Watch Cellular vs Wi-Fi-Only ---
        const isTabletOrWatch = /\b(?:ipad|galaxy\s*tab|lenovo\s*tab|xiaomi\s*pad|tabletti|tablet|apple\s*watch|galaxy\s*watch|pixel\s*watch|älykello)\b/i.test(norm);
        const isCellular = isTabletOrWatch && /\b(?:cellular|lte|5g|4g|esim|gps\s*\+\s*cellular)\b/i.test(norm);

        // --- Camera & Lens Optics Attributes (Mount, Focal Length, Max Aperture, Body-Only vs Kit, Mark Generation) ---
        const isCameraOrLensContext = /\b(?:objektiivi|järjestelmäkamera|peilitön|kompaktikamera|kamerarunko|teleobjektiivi|laajakulma|makro-?objektiivi|zoom-?objektiivi|mirrorless|dslr|camera|lens|objektiv|nikkor|lumix|zuiko|nokton|eos\s*r\d|alpha\s*\d|a7\s*(?:ii|iii|iv|r|s|c)|a6[0-9]{3}|zv-[e1]|fx30?|x-t\d|x-s\d|x100v|gfx\d|g\s*master|dg\s+dn|di\s+iii|sel\d{2}[a-z0-9]{2,}|rf-?s?\s+\d{2,3}|fe\s+\d{2,3}(?:-\d{2,3})?\s*mm|ef-?[sm]?\s+\d{2,3}|\bxf\s+\d{2,3}(?:-\d{2,3})?\s*mm|sigma|tamron|samyang|viltrox|laowa|voigtl[äa]nder|ttartisan|7artisans|tokina|leica|hasselblad|pentax|ricoh|om\s*system|olympus|canon|nikon|fujifilm)\b/i.test(norm) &&
            !/\b(?:tulostin|printer|monitoimitulostin|skanneri|scanner|mustekasetti|värikasetti|toner|webkamera|webcam|valvontakamera|riistakamera|kojelautakamera|dashcam|älypuhelin|puhelin|smartphone|iphone|galaxy\s*s\d)\b/i.test(norm);

        let cameraMount = null;
        let lensFocalMm = null;
        let lensAperture = null;
        let isCameraBodyOnly = false;
        let isCameraLensKit = false;
        let cameraMark = null;

        if (isCameraOrLensContext) {
            if (/\b(?:sony\s*f?e(?:-?mount)?|fe\s+\d{1,3}(?:-\d{1,3})?\s*mm|e-?mount|e-(?:kiinnitys|bajonetti)|sony\s+e\b|sel\d{2}[a-z0-9]{2,})\b/i.test(norm)) {
                cameraMount = 'sony-e';
            } else if (/\b(?:canon\s*rf(?:-?s)?|rf(?:-?s)?\s+\d{1,3}(?:-\d{1,3})?\s*mm|rf-?mount|rf-(?:kiinnitys|bajonetti)|eos\s*r\d)\b/i.test(norm)) {
                cameraMount = 'canon-rf';
            } else if (/\b(?:canon\s*ef(?:-?[sm])?|ef(?:-?[sm])?\s+\d{1,3}(?:-\d{1,3})?\s*mm|ef-?mount|ef-(?:kiinnitys|bajonetti))\b/i.test(norm)) {
                cameraMount = 'canon-ef';
            } else if (/\b(?:nikon\s*z(?:-?mount)?|nikkor\s*z\b|z-?mount|z-(?:kiinnitys|bajonetti))\b/i.test(norm)) {
                cameraMount = 'nikon-z';
            } else if (/\b(?:nikon\s*f[x]?(?:-?mount)?|f-?mount|f-(?:kiinnitys|bajonetti)|af-?s\s+nikkor)\b/i.test(norm)) {
                cameraMount = 'nikon-f';
            } else if (/\b(?:fuji(?:film)?\s*gfx|\bgfx\b|\bgf\s+\d{1,3}(?:-\d{1,3})?\s*mm|g-?mount)\b/i.test(norm)) {
                cameraMount = 'fuji-gfx';
            } else if (/\b(?:fuji(?:film)?\s*x(?:-?mount)?|\bxf\s+\d{1,3}(?:-\d{1,3})?\s*mm|\bxc\s+\d{1,3}(?:-\d{1,3})?\s*mm|x-?mount|x-(?:kiinnitys|bajonetti))\b/i.test(norm)) {
                cameraMount = 'fuji-x';
            } else if (/\b(?:l-?mount|leica\s*l\b|panasonic\s*l\b|lumix\s*s\s+\d{1,3}(?:-\d{1,3})?\s*mm|l-(?:kiinnitys|bajonetti))\b/i.test(norm)) {
                cameraMount = 'l-mount';
            } else if (/\b(?:micro\s*(?:four\s*thirds|4\/3)|\bmft\b|\bm4\/3\b|m\.?zuiko)\b/i.test(norm)) {
                cameraMount = 'mft';
            } else if (/\b(?:leica\s*m\b|m-?mount|\bvm[,\s]+leica\s*m)\b/i.test(norm)) {
                cameraMount = 'leica-m';
            } else if (/\b(?:pentax\s*k\b|k-?mount)\b/i.test(norm)) {
                cameraMount = 'pentax-k';
            }

            const focalM = norm.match(/\b(\d{1,3}(?:\s*-\s*\d{1,3})?)\s*mm\b/i);
            if (focalM) {
                const rawFocal = focalM[1].replace(/\s+/g, '');
                const firstNum = parseInt(rawFocal.split('-')[0], 10);
                if (firstNum >= 4 && firstNum <= 1200) {
                    lensFocalMm = `${rawFocal}mm`;
                }
            }

            const apM = norm.match(/(?:\bf\s*\/?\s*|1:)(\d(?:[.,]\d)?(?:\s*-\s*\d(?:[.,]\d)?)?)(?!\d)/i);
            if (apM) {
                const normAp = apM[1]
                    .replace(/,/g, '.')
                    .replace(/\s+/g, '')
                    .replace(/\.0\b/g, '');
                const firstAp = parseFloat(normAp.split('-')[0]);
                if (firstAp >= 0.9 && firstAp <= 11) {
                    lensAperture = normAp;
                }
            }

            const isStandaloneLens = /\b(?:objektiivi|teleobjektiivi|laajakulma|makro-?objektiivi|zoom-?objektiivi|\blens\b|\bobjektiv\b|g\s*master|dg\s+dn|di\s+iii|nokton|sel\d{2}[a-z0-9]{2,})\b/i.test(norm) &&
                !/\b(?:järjestelmäkamera|peilitön|kamerarunko|mirrorless\s+camera|camera\s+body|\bkit\b|\bkitti\b|objektiivilla|objektiivipaketti)\b/i.test(norm);

            if (!isStandaloneLens) {
                const hasKitMarker = /\b(?:kit|kitti|objektiivipaketti|objektiivilla|tuplakitti|double\s*zoom)\b/i.test(norm) ||
                    (Boolean(lensFocalMm) && /\b(?:järjestelmäkamera|peilitön|kamera|camera|eos\s*r\d|alpha|a7|a6\d{3}|z[56789]|z50|zfc|x-t\d|x-s\d|s5|gh\d|om-1|\+)/i.test(norm));
                const hasBodyWord = /\b(?:runko|kamerarunko|pelkkä\s+runko|body(?:\s+only)?|gehäuse)\b/i.test(norm);
                if (hasKitMarker) {
                    isCameraLensKit = true;
                } else if (hasBodyWord) {
                    isCameraBodyOnly = true;
                }
            }

            const romanToInt = { ii: 2, iii: 3, iv: 4, v: 5, vi: 6 };
            const markM = coreNorm.match(/\b(?:mark|mk\.?)\s*(ii|iii|iv|v|vi|[2-6])\b/i)
                || coreNorm.match(/\b(?:gm|dn|usm|stm|oss|vr|is|a7[rsc]?|a9|a1|z[56789]|r[135678]|x-t\d|x-s\d|x-h\d|s5|gh\d|om-1|alpha\s*7[rsc]?)\s+(ii|iii|iv|v|vi)\b/i)
                || coreNorm.match(/\bg([23])\b/i);
            if (markM) {
                const rawM = markM[1].toLowerCase();
                cameraMark = romanToInt[rawM] || parseInt(rawM, 10) || null;
            }
        }

        // --- Power Tools Bare Tool (Runko/Solo) vs Battery Kit ---
        const isPowerToolContext = !isCameraOrLensContext && /\b(?:ryobi|makita|bosch|dewalt|milwaukee|hikoki|einhell|metabo|festool|worx|stihl|husqvarna|porakone|ruuvinväännin|pyörösaha|pistosaha|kulmahiomakone|lehtipuhallin|ruohonleikkuri|trimmeri|moottorisaha|työvalaisin|18v|36v|40v)\b/i.test(norm);
        const isBareTool = !isCameraOrLensContext && /\b(?:runko|runkoversio|ilman\s+akkua|solo|bare\s*tool|body\s*only|ei\s+sisällä\s+akkua)\b/i.test(norm);
        const isBatteryKit = !isCameraOrLensContext && (/\b(?:sis\.?\s*(?:akku|laturi)|akku\s*(?:ja|\+)\s*laturi|with\s+battery|\d\s*[x×]\s*\d(?:[.,]\d)?\s*ah|laturilla|akulla)\b/i.test(norm) ||
            (isPowerToolContext && !isBareTool && /\b\d(?:[.,]\d)?\s*ah\b/i.test(norm)));

        // --- Wired vs Wireless Peripherals ---
        const isPeripheralContext = /\b(?:hiiri|pelihiiri|mouse|näppäimistö|keyboard|kuulokkeet|pelikuulokkeet|headset|headphones|ohjain|controller)\b/i.test(norm);
        const isWireless = /\b(?:wireless|langaton|lightspeed|slipstream|hyperspeed|bluetooth|2[.,]4\s*ghz)\b/i.test(norm);
        const isWired = /\b(?:wired|langallinen)\b/i.test(norm);

        // --- Retail Refurbished / Outlet / Demo Condition ---
        const isRefurb = /\b(?:kunnostettu|tehdaskunnostettu|refurbished|renewed|b-?stock|asiakaspalautus|outlet|demolaite|reconditioned)\b/i.test(norm);

        const screenInches = new Set();
        for (const m of coreNorm.matchAll(/(?:^|\s)(\d{2}(?:[.,]\d)?)\s*(?:"|''|”|tuumaa|tuuman|inch|-inch)(?!\w)/gi)) {
            const val = parseFloat(m[1].replace(',', '.'));
            if (val >= 11 && val <= 100) screenInches.add(String(val));
        }

        let packCount = 1;
        const packMatch = coreNorm.match(/\b([2-9]|1[0-6])\s*(?:-?\s*pack|\s*kpl|\s*pkt|-pakkaus)\b/i)
            || norm.match(/\b([2-9]|1[0-6])\s*(?:-?\s*pack|\s*kpl|\s*pkt|-pakkaus)\b/i);
        if (packMatch) {
            packCount = parseInt(packMatch[1], 10);
        } else if (/\b(?:tuplapakkaus|twin\s*pack|duo\s*pack|2\s*x\s+[a-z])/i.test(coreNorm)) {
            packCount = 2;
        }

        // Detect multi-device '+' combo bundles or PC builds (e.g. "Motherboard + CPU + RAM -tuotepaketti", "Sonicare 9000 + Power Flosser 3000", "Pelitietokone")
        const isComboBundle = /\s\+\s+[a-z0-9]{2,}/i.test(coreNorm) ||
            /\b(?:fly\s+more\s+combo|creator\s+combo|bundle\s+pack|-tuotepaketti|\btuotepaketti\b|\bpäivityspaketti\b|\bupgrade\s*kit\b|\bkomponenttipaketti\b)\b/i.test(coreNorm) ||
            /\b(?:fly\s+more\s+combo|creator\s+combo|bundle\s+pack|-tuotepaketti|\btuotepaketti\b|\bpäivityspaketti\b|\bupgrade\s*kit\b|\bkomponenttipaketti\b)\b/i.test(norm) ||
            /\b(?:pelitietokone|konepaketti|gaming\s*pc|pelikone)\b/i.test(norm);

        // Strip non-SKU display & appliance category phrases before tier & generation extraction (e.g. "air purifier" != "iPhone Air")
        const tierScanStr = coreNorm
            .replace(/\b(?:super\s+retina|super\s*speed|ultra\s+wide|ultra\s+hd|ultra[-\s]+short|pro\s*motion|pro-ject|a\d{2}\s+pro|one\s*\+|oneplus|air\s+(?:purifiers?|fryers?|conditioners?|conditioning|coolers?|compressors?|humidifiers?|filters?|dusters?|pumps?)|hot\s+air|compressed\s+air|mini[-\s]*(?:itx|pc|led|dp|displayport|hdmi|usb|jack|pci)|max\.?\s*\d+\s*(?:w|bar|kg|l|mm|cm|rpm|db))\b/gi, ' ');

        const tierSet = new Set();
        for (const mod of ['pro', 'max', 'ultra', 'plus', 'mini', 'air', 'fe', 'lite', 'ti', 'super', 'xtx', 'xt', 'x3d']) {
            if (new RegExp(`(?<![a-z0-9])${mod}(?![a-z0-9])`, 'i').test(tierScanStr)) {
                tierSet.add(mod);
            }
        }
        // Console-specific OLED tier (Switch OLED vs Switch, Steam Deck OLED vs LCD)
        if (/\b(?:switch|steam\s*deck)\b/i.test(coreNorm) && /\boled\b/i.test(coreNorm)) {
            tierSet.add('oled');
        }
        // Pixel Pro XL tier (Pixel 9 Pro XL vs Pixel 9 Pro)
        if (/\bpixel\b/i.test(coreNorm) && /\bxl\b/i.test(coreNorm)) {
            tierSet.add('xl');
        }

        // Extract clean model/generation identifiers (e.g. "18" vs "17" vs "17e", "9" vs "9a", "s25" vs "s24", "5080" vs "4080", "9800x3d" vs "7800x3d")
        const genScanStr = tierScanStr
            .replace(/\b\d+\s*€\s*cashback\b/gi, ' ')
            .replace(/\b\d{1,3}\s*-\s*\d{1,3}\s*mm\b/gi, ' ')
            .replace(/(?:\bf\s*\/?\s*|1:)\d(?:[.,]\d)?(?:\s*-\s*\d(?:[.,]\d)?)?/gi, ' ')
            .replace(/\b\d{1,2}\s*\/\s*\d{2,4}\s*(?:gb|tb)\b/gi, ' ')
            .replace(/\b\d{1,2}\s*[x×*]\s*\d+(?:[.,]\d+)?\s*(?:gb|tb|mb|kg|g|l|dl|cl|ml|cm|mm|m|kpl|w)\b/gi, ' ')
            .replace(/\b\d{2,3}\s*[x×]\s*\d{2,3}(?:\s*[x×]\s*\d{2,3})?\s*(?:cm|mm)?\b/gi, ' ')
            .replace(/(?:^|\s)\d{1,2}(?:[.,]\d)?\s*(?:"|''|”|tuumaa|tuuman|inch|-inch)(?!\w)/gi, ' ')
            .replace(/\b(?:[2-9]|1[0-6])\s*(?:-?\s*pack|\s*kpl|\s*pkt|-pakkaus)\b/gi, ' ')
            .replace(/\b(?:wi-?fi\s*\d[a-z]?|bt\s*\d(?:\.\d)?|bluetooth\s*\d(?:\.\d)?|pcie?\s*\d(?:\.\d)?|usb[-\s]*[abc234]?(?:\.\d)?(?:x\d)?|thunderbolt\s*\d|tb[345]|hdmi\s*\d(?:\.\d[a-z]?)?|dp\s*[12](?:\.\d[a-z]?)?|sata\s*[236]|rj-?45|m\.?2|u\.?2|am[45]|fm2\+?|s?tr[45]x?|lga[-\s]*\d{3,4}|atx\s*\d(?:\.\d)?|ddr[345]x?|lpddr\d+x?|gddr\d+x?|cl\d{2}|ipx?\d{1,2}|cat\s*\d[a-z]?|[45]g|[48]k|(?:koko|size|eu)\s*\d{2,3})\b/gi, ' ')
            .replace(/\b\d+(?:[.,]\d+)?\s*(?:gb|tb|mb|v|w|kw|hz|mhz|ghz|kg|g|mm|cm|m|ml|cl|dl|l|mah|ah|lm|lux|db|rpm|fps|mp|mpx|nits?|%|pack|kpl|pkt)\b/gi, ' ')
            .replace(/\b(?:199\d|20[0-3]\d)\b/g, ' ');

        const genTokens = new Set();
        for (const rawTok of genScanStr.split(/[\s/\-,()+:;|[\]_]+/)) {
            const tok = rawTok.trim();
            if (!tok) continue;
            // 1. Pure 1-4 digit model/generation numbers (e.g. 17, 18, 4, 5, 300, 990, 4080, 5080)
            if (/^\d{1,4}$/.test(tok)) {
                const n = parseInt(tok, 10);
                if (n >= 1 && n <= 9999) genTokens.add(String(n));
                continue;
            }
            // 2. Number + 1-letter subvariant (e.g. 16e, 17e, 8a, 9a, 13t, 14t, 12r)
            if (/^\d{1,3}[a-z]$/.test(tok) && !/^(?:\d+[vwhgmklp]|[23]d|[45]g|[48]k)$/i.test(tok)) {
                genTokens.add(tok);
                continue;
            }
            // 3. Short series prefix + 1-3 digit gen + optional subvariant (e.g. s24, s25, a56, a57, b850, b850m, x870e, z890, m3, m4, g8, c4, io9, io10)
            if (/^[a-z]{1,2}\d{1,3}[a-z]?$/.test(tok) && !/^(?:v\d+|x\d+|ip\d+|bt\d+|m2|u2|am[45]|tb[345]|dp[12]|eu\d+)$/i.test(tok)) {
                genTokens.add(tok);
                continue;
            }
            // 4. CPU / Audio / GPU series tokens (e.g. 7800x3d, 9800x3d, 14700k, 14900k, 1000xm4, 1000xm5, rtx4080, rtx5080)
            if (/^(?:\d{3,5}(?:x3d|x|xt|k|kf|ks|f|g|hx|hs|u|h|xm\d)|(?:rtx|gtx|rx)\d{3,4})$/.test(tok)) {
                genTokens.add(tok);
            }
        }

        return {
            brands, chipMakers,
            storageSet, screenInches, packCount, isComboBundle, isBundle: isComboBundle, tierSet, genTokens,
            ramGen, ramFormFactor, isRamContext, ramKitLayout, ramSpeedMhz, ramCas,
            isSsdContext, ssdFormFactor, ssdPcieGen, ssdHeatsink,
            moboFormFactor, cpuSocket,
            isTabletOrWatch, isCellular,
            isPowerToolContext, isBareTool, isBatteryKit,
            isCameraOrLensContext, cameraMount, lensFocalMm, lensAperture, isCameraBodyOnly, isCameraLensKit, cameraMark,
            isPeripheralContext, isWireless, isWired,
            isRefurb
        };
    }

    function isAppleRegionalPartNumber(code) {
        return /^[MNPF][A-Z0-9]{4}(?:QN|ZD|ZM|DN|LL|TY|NF|KN|KS)(?:\/[A-Z])?$/i.test(String(code || '').trim());
    }

    function evaluateSpecCompatibility(targetStr, candStr) {
        const t = extractStructuredSpecs(targetStr);
        const c = extractStructuredSpecs(candStr);
        let delta = 0;
        let hasHardConflict = false;
        const conflictReasons = [];
        const addConflict = (reason, penalty) => {
            hasHardConflict = true;
            delta -= penalty;
            conflictReasons.push(reason);
        };

        const tCodes = extractModelCodes(targetStr).filter(x => !isAppleRegionalPartNumber(x));
        const cCodes = extractModelCodes(candStr).filter(x => !isAppleRegionalPartNumber(x));
        const sharesExactMpn = tCodes.length > 0 && cCodes.length > 0 &&
            tCodes.some(tc => cCodes.some(cc => (tc === cc && isHighEntropyModelCode(tc)) || (tc.split(/[-/]/)[0].length >= 6 && tc.split(/[-/]/)[0] === cc.split(/[-/]/)[0])));
        const sharesGenericChipsetCode = t.brands.size === 0 && tCodes.length > 0 && cCodes.length > 0 &&
            tCodes.some(tc => cCodes.some(cc => tc === cc));

        // 0. Explicit Cross-Brand & Silicon-Maker Veto (e.g. Tefal vs Nilfisk/LEGO, Kingston vs Corsair, AMD vs Intel)
        if (t.brands.size > 0 && c.brands.size > 0) {
            const brandOverlap = [...t.brands].some(b => c.brands.has(b));
            if (!brandOverlap) {
                addConflict('brand_mismatch', 200);
            } else {
                delta += 18;
            }
        } else if (t.chipMakers.size > 0 && c.chipMakers.size > 0) {
            const chipOverlap = [...t.chipMakers].some(ch => c.chipMakers.has(ch));
            if (!chipOverlap) {
                addConflict('chipmaker_mismatch', 180);
            }
        }

        // 0b. Retail Refurbished / Outlet / Demo vs Brand New guard
        if (!t.isRefurb && c.isRefurb) {
            addConflict('condition_refurb', 130);
        }

        // 1. Storage capacity check (e.g. 128GB vs 256GB vs 512GB vs 1TB/1000GB)
        if (t.storageSet.size > 0 && c.storageSet.size > 0) {
            const overlap = [...t.storageSet].some(s => c.storageSet.has(s));
            if (overlap) {
                delta += 24;
            } else {
                addConflict('storage_mismatch', 95);
            }
        }

        // 1b. RAM Form Factor (SO-DIMM laptop vs UDIMM desktop vs CUDIMM vs RDIMM/ECC), Generation (DDR4 vs DDR5), Kit Layout (1x32 vs 2x16), Speed & CAS
        if (t.ramGen && c.ramGen && t.ramGen !== c.ramGen) {
            addConflict('ram_gen_mismatch', 140);
        }
        if (t.ramFormFactor && c.ramFormFactor && t.ramFormFactor !== c.ramFormFactor) {
            addConflict('ram_form_factor_mismatch', 150);
        } else if (!sharesExactMpn && (t.isRamContext || c.isRamContext)) {
            const specialForms = new Set(['sodimm', 'rdimm', 'cudimm']);
            if ((t.ramFormFactor && specialForms.has(t.ramFormFactor) && c.ramFormFactor !== t.ramFormFactor) ||
                (c.ramFormFactor && specialForms.has(c.ramFormFactor) && t.ramFormFactor !== c.ramFormFactor)) {
                addConflict('ram_sodimm_vs_desktop', 145);
            }
        }
        if (t.ramKitLayout && c.ramKitLayout && t.ramKitLayout !== c.ramKitLayout) {
            addConflict('ram_kit_layout_mismatch', 115);
        }
        if (!sharesExactMpn && t.ramSpeedMhz && c.ramSpeedMhz && Math.abs(t.ramSpeedMhz - c.ramSpeedMhz) >= 200) {
            addConflict('ram_speed_mismatch', 95);
        }
        if (!sharesExactMpn && t.ramCas && c.ramCas) {
            const clDiff = Math.abs(t.ramCas - c.ramCas);
            if (clDiff >= 4) addConflict('ram_cas_mismatch', 85);
            else if (clDiff >= 2) delta -= 25;
        }

        // 1c. SSD Form Factor (M.2 2230 handheld vs 2280 desktop vs 2.5" SATA), PCIe Gen (4.0 vs 5.0), and Heatsink
        if (t.ssdFormFactor && c.ssdFormFactor && t.ssdFormFactor !== c.ssdFormFactor) {
            addConflict('ssd_form_factor_mismatch', 125);
        } else if (!sharesExactMpn && t.isSsdContext && c.isSsdContext) {
            if ((t.ssdFormFactor === '2230' && c.ssdFormFactor !== '2230') ||
                (c.ssdFormFactor === '2230' && t.ssdFormFactor !== '2230') ||
                (t.ssdFormFactor === 'sata25' && c.ssdFormFactor !== 'sata25') ||
                (c.ssdFormFactor === 'sata25' && t.ssdFormFactor !== 'sata25')) {
                addConflict('ssd_form_factor_asymmetric', 120);
            }
        }
        if (!sharesExactMpn && t.ssdPcieGen && c.ssdPcieGen && t.ssdPcieGen !== c.ssdPcieGen) {
            addConflict('ssd_pcie_gen_mismatch', 105);
        }
        if (!sharesExactMpn && t.isSsdContext && c.isSsdContext && t.ssdHeatsink !== c.ssdHeatsink) {
            addConflict('ssd_heatsink_mismatch', 85);
        }

        // 1d. Motherboard Form Factor (ATX vs mATX vs Mini-ITX) & CPU Socket (AM4 vs AM5 vs LGA1700 vs LGA1851)
        if (t.moboFormFactor && c.moboFormFactor && t.moboFormFactor !== c.moboFormFactor) {
            addConflict('mobo_form_factor_mismatch', 115);
        }
        if (t.cpuSocket && c.cpuSocket && t.cpuSocket !== c.cpuSocket) {
            addConflict('cpu_socket_mismatch', 125);
        }

        // 1e. Tablet & Smartwatch Connectivity (Wi-Fi vs Cellular / 5G / LTE)
        if (!sharesExactMpn && (t.isTabletOrWatch || c.isTabletOrWatch) && t.isCellular !== c.isCellular) {
            addConflict('cellular_vs_wifi', 115);
        }

        // 1f. Power Tool Bare Tool (Runko/Solo) vs Battery+Charger Kit
        if ((t.isBareTool && c.isBatteryKit) || (t.isBatteryKit && c.isBareTool)) {
            addConflict('tool_bare_vs_kit', 130);
        }

        // 1f-cam. Camera & Lens Optics Parity (Mount, Focal Length, Max Aperture, Body vs Kit, Mark II/III/IV Generation)
        if (t.cameraMount && c.cameraMount && t.cameraMount !== c.cameraMount) {
            addConflict('camera_mount_mismatch', 160);
        }
        if (t.lensFocalMm && c.lensFocalMm && t.lensFocalMm !== c.lensFocalMm) {
            addConflict('lens_focal_mismatch', 150);
        }
        if (t.lensAperture && c.lensAperture && t.lensAperture !== c.lensAperture) {
            addConflict('lens_aperture_mismatch', 140);
        }
        if ((t.isCameraBodyOnly && c.isCameraLensKit) || (t.isCameraLensKit && c.isCameraBodyOnly)) {
            addConflict('camera_body_vs_kit', 145);
        }
        if (!sharesExactMpn && (t.isCameraOrLensContext || c.isCameraOrLensContext) && (t.cameraMark || c.cameraMark)) {
            const tMark = t.cameraMark || 1;
            const cMark = c.cameraMark || 1;
            if (tMark !== cMark) {
                addConflict('camera_mark_mismatch', 135);
            }
        }

        // 1g. Wired vs Wireless Peripherals (e.g. G502 wired vs G502 Lightspeed wireless)
        if (!sharesExactMpn) {
            if ((t.isWireless && c.isWired) || (t.isWired && c.isWireless)) {
                addConflict('wired_vs_wireless', 110);
            } else if ((t.isPeripheralContext || c.isPeripheralContext) && t.isWireless !== c.isWireless) {
                addConflict('wireless_asymmetric', 95);
            }
        }

        // 2. Screen size check (e.g. 55" vs 65" TV / 27" vs 32" Monitor)
        if (t.screenInches.size > 0 && c.screenInches.size > 0) {
            const overlap = [...t.screenInches].some(s => c.screenInches.has(s));
            if (overlap) {
                delta += 22;
            } else {
                addConflict('screen_size_mismatch', 95);
            }
        }

        // 2b. Power supply wattage check (e.g. 1200W vs 850W / 750W)
        const tWattM = targetStr.match(/\b(\d{3,4})\s*w\b/i);
        const cWattM = candStr.match(/\b(\d{3,4})\s*w\b/i);
        if (tWattM && cWattM) {
            if (tWattM[1] === cWattM[1]) {
                delta += 26;
            } else {
                addConflict('wattage_mismatch', 95);
            }
        }

        // 3. Multi-pack conflict (e.g. single item vs 2-pack / 4-pack)
        if (t.packCount !== c.packCount && (t.packCount > 1 || c.packCount > 1)) {
            addConflict('pack_count_mismatch', 75);
        }

        // 4. Multi-device / Hardware Bundle / Prebuilt PC vs standalone device conflict
        if (t.isComboBundle !== c.isComboBundle && !(t.isCameraLensKit && c.isCameraLensKit)) {
            addConflict('combo_bundle_mismatch', 160);
        } else if (t.isComboBundle && c.isComboBundle) {
            delta += 25;
        }

        // 5. Tier modifier parity (Pro vs Pro Max vs Plus vs Ultra vs Air vs Mini vs Base; Ti vs Super)
        const isGenericSpec = !tCodes.length &&
            !/(?:iphone|ipad|galaxy|pixel|geforce|radeon|ryzen|intel|core\s+i[3579]|thinkpad|macbook)\b/i.test(targetStr);

        if (!sharesExactMpn && !sharesGenericChipsetCode && !isGenericSpec) {
            const tTierOnly = [...t.tierSet].filter(m => !c.tierSet.has(m));
            const cTierOnly = [...c.tierSet].filter(m => !t.tierSet.has(m));
            if (tTierOnly.length > 0 || cTierOnly.length > 0) {
                addConflict('tier_mismatch', 105);
            } else if (t.tierSet.size > 0) {
                delta += 24;
            }
        }

        // 6. Generation & sub-variant number parity (iPhone 18 vs 17 vs 17e, Pixel 9 vs 9a, S25 vs S24, 5080 vs 4080, 9800X3D vs 7800X3D)
        if (!sharesExactMpn && !sharesGenericChipsetCode) {
            const tGenOnly = [...t.genTokens].filter(g => !c.genTokens.has(g));
            const cGenOnly = [...c.genTokens].filter(g => !t.genTokens.has(g));
            const sharedGen = [...t.genTokens].filter(g => c.genTokens.has(g));

            const candWords = extractCoreProductTitle(candStr || '').trim().split(/\s+/).filter(Boolean);
            const targWords = extractCoreProductTitle(targetStr || '').trim().split(/\s+/).filter(Boolean);
            const isPureMpnCand = candWords.length <= 3 && cCodes.length > 0 && tCodes.length === 0;
            const isPureMpnTarg = targWords.length <= 3 && tCodes.length > 0 && cCodes.length === 0;

            if (tGenOnly.length > 0 && cGenOnly.length > 0) {
                addConflict('gen_mismatch', 115);
            } else if (!isGenericSpec && (((t.genTokens.size > 0 && c.genTokens.size === 0 && !isPureMpnCand) ||
                       (c.genTokens.size > 0 && t.genTokens.size === 0 && !isPureMpnTarg)))) {
                addConflict('gen_missing', 105);
            } else if (sharedGen.length > 0) {
                delta += 28;
            }
        }

        return { delta, bonusScore: Math.max(0, delta), hasHardConflict, conflictReasons, packCount: t.packCount };
    }

    function extractConciseModelQuery(name) {
        const coreInput = extractCoreProductTitle(name);
        const simplified = simplifyProductNameForSearch(coreInput)
            .replace(/\b(\d+)\s*Gt\b/gi, '$1GB')
            .replace(/\b(\d+)\s*Tt\b/gi, '$1TB')
            // Collapse "256 GB" -> "256GB" so storage stays a single compact token
            .replace(/\b(\d{2,4})\s+(GB|TB)\b/gi, '$1$2');
        if (!simplified) return '';
        const cat = detectProductCategory(name);
        // Strip regional color Apple SKUs (e.g. "- MJXN4QN/A") before building universal search queries
        const withoutAppleSku = simplified.replace(/\s*-\s*[MNPF][A-Z0-9]{4}(?:QN|ZD|ZM|DN|LL|TY|NF|KN|KS)(?:\/[A-Z])?\b/gi, ' ');
        const words = withoutAppleSku
            .replace(/[,/()[\]]/g, ' ')
            // Strip furniture dimensions like "140x65 cm" or "120 x 80 cm" when building concise model query
            .replace(/\b\d{2,3}\s*[xX×]\s*\d{2,3}(?:\s*[xX×]\s*\d{2,3})?\s*(?:cm|mm)?\b/gi, ' ')
            .split(/\s+/)
            .filter(w => {
                if (!(w.length >= 2 || /^\d+$/.test(w))) return false;
                if (cat === 'grocery') {
                    // For groceries, keep brand, product name, and weight/volume (e.g. "Juhla Mokka 500 g")
                    return !/^(laktoositon|gluteeniton|luomu|suomalainen|kotimainen|uutuus|tarjous|erä)$/i.test(w);
                }
                return !/^(GDDR\dX?|PCIe|AM4|AM5|LGA\d+|ATX|mATX|ITX|Wi-?Fi|Bluetooth|5G|4G|LTE|Dual|SIM|RGB|ARGB|Black|White|Silver|Gold|Blue|Green|Pink|Purple|Gray|Grey|Red|Wine|Burgundy|Glacier|Polar|Midnight|Starlight|Sage|Lavender|Orange|Desert|Titanium|Natural|Alpine|Space|Graphite|Sierra|Cosmic|Aura|Phantom|Obsidian|Hazel|Porcelain|Bay|Mint|Lilac|Coral|Amber|Onyx|Marble|Sandstone|Titaani|Aavikko|Musta|Valkoinen|Hopea|Sininen|Vihreä|Harmaa|Punainen|Viininpunainen|Jäätikkö|Salvia|Laventeli|Oranssi|kultainen|mustatitaani|luonnontitaani|valkotitaani|tammi|koivu|mänty|valkolakattu|petsattu|Phone|Edition|Series|Gaming|OC|Takuu|Takuulla|Kuitti|Uudenveroinen|Hyväkuntoinen|Uutuus|Uutuus!|Tarjous|Tarjouksessa|Kampanja|Kampanjaerä|Erä|Ale|Drone|Drooni|\d+kg|\d+kpl)$/i.test(w);
            });

        const mCodes = extractModelCodes(coreInput).filter(c => !isAppleRegionalPartNumber(c));
        if (mCodes.length > 0) {
            const code = mCodes[0];
            const hasCode = words.slice(0, 6).some(w => w.toUpperCase().includes(code.toUpperCase().split(/[-/]/)[0]));
            if (!hasCode) {
                // Retain brand/line/tier prefix (up to 5 words) and guarantee model code is preserved
                return words.slice(0, 5).concat(code).join(' ').trim();
            }
        }

        return words.slice(0, 6).join(' ').trim();
    }

    // Generates smart sibling/previous-gen model suggestions for Side-by-Side Compare (e.g. "DJI Mini 5 Pro" -> "DJI Mini 4 Pro", or furniture/grocery alternatives)
    function suggestComparisonQueries(title) {
        const clean = extractConciseModelQuery(title);
        if (!clean) return [];
        const suggestions = [];
        const addSug = (s) => {
            const v = (s || '').trim();
            if (v && v.toLowerCase() !== clean.toLowerCase() && !suggestions.some(x => x.toLowerCase() === v.toLowerCase())) {
                suggestions.push(v);
            }
        };

        const cat = detectProductCategory(title);
        if (cat === 'furniture') {
            if (/työpöytä|kirjoituspöytä|sähköpöytä|malm|bekant|mittzon|lagkapten/i.test(title)) {
                addSug('IKEA MALM työpöytä');
                addSug('IKEA MITTZON työpöytä');
                addSug('Sähköpöytä');
            } else if (/ruokapöytä|pöytä/i.test(title)) {
                addSug('Ruokapöytä tammi');
                addSug('Artek pöytä');
                addSug('IKEA ruokapöytä');
            } else if (/sohva/i.test(title)) {
                addSug('IKEA KIVIK sohva');
                addSug('IKEA SÖDERHAMN');
                addSug('Divani sohva');
            }
            return suggestions.slice(0, 4);
        }

        if (cat === 'grocery') {
            if (/kahvi|juhla\s*mokka|kultakatriina|presidentti|löfbergs/i.test(title)) {
                addSug('Juhla Mokka 500g');
                addSug('Paulig Presidentti 500g');
                addSug('Kulta Katriina 500g');
            }
            return suggestions.slice(0, 4);
        }

        // Look for a standalone generation number (2..25) and suggest N-1 and N+1
        const tokens = clean.split(/\s+/);
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (/^\d{1,2}$/.test(tok)) {
                const num = parseInt(tok, 10);
                if (num >= 2 && num <= 25) {
                    const prev = [...tokens];
                    prev[i] = String(num - 1);
                    addSug(prev.join(' '));

                    const next = [...tokens];
                    next[i] = String(num + 1);
                    addSug(next.join(' '));
                    break;
                }
            }
            // Also handle S24 -> S23, M3 -> M2, etc.
            const prefixMatch = tok.match(/^([A-Za-z]{1,2})(\d{1,2})$/);
            if (prefixMatch) {
                const num = parseInt(prefixMatch[2], 10);
                if (num >= 2 && num <= 30) {
                    const prev = [...tokens];
                    prev[i] = `${prefixMatch[1]}${num - 1}`;
                    addSug(prev.join(' '));
                    break;
                }
            }
        }

        // Also suggest DJI Mini 4K if viewing DJI Mini 4 Pro or Mini 3 Pro
        if (/^dji\s+mini\b/i.test(clean)) {
            addSug('DJI Mini 4 Pro');
            addSug('DJI Mini 3 Pro');
            addSug('DJI Mini 4K');
        }

        return suggestions.slice(0, 4);
    }

    function buildToriSearchQueries(productInfo, marketProduct) {
        const candidates = [];
        const add = (str) => {
            if (!str) return;
            const isRam = /\bDDR[345]\b/i.test(str);
            let cleaned = normalizeSwappedModelOrder(str)
                .replace(/\b(\d+)\s*Gt\b/gi, '$1GB')
                .replace(/\b(\d+)\s*Tt\b/gi, '$1TB')
                .replace(/\([^)]*\)/g, ' ')
                .replace(/\b\d{2,3}\s*[xX×]\s*\d{2,3}(?:\s*[xX×]\s*\d{2,3})?\s*(?:cm|mm)?\b/gi, ' ');
            if (isRam) {
                cleaned = cleaned.replace(/\b\d+\s*(?:MHz|MT\/s|GHz|W|mm|cm|inch|tuumaa)\b/gi, ' ')
                    .replace(/\bCL\d+\b/gi, ' ');
            } else {
                cleaned = cleaned.replace(/\b\d+\s*(?:GB|Gt|TB|Tt|MHz|MT\/s|GHz|W|mm|cm|inch|tuumaa)\b/gi, ' ');
            }
            cleaned = cleaned
                .replace(/\b(?:musta|valkoinen|hopea|harmaa|sininen|vihreä|punainen|kulta|titaani|mustatitaani|luonnontitaani|tammi|koivu|mänty|black|white|silver|grey|gray|space gray|midnight|starlight|natural titanium|blue|oc|edition|gaming|wifi|5g|4g|dual sim|takuu|takuulla|kuitti|drone|drooni)\b/gi, ' ')
                .replace(/[,/|-]+/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
            if (cleaned.length >= 3 && !candidates.some(c => c.toLowerCase() === cleaned.toLowerCase())) {
                candidates.push(cleaned);
            }
        };

        const sourceTitle = normalizeSwappedModelOrder(marketProduct?.title || productInfo?.name || '');
        const modelRegexes = [
            // Require digit after Mini/Air/Mavic/Avata if followed by Pro/4K/Classic so "DJI Mini Pro 4" doesn't get truncated to "DJI Mini Pro"
            /\b(DJI\s+(?:Mini|Air|Mavic|Avata|Flip|Neo)(?:\s+\d+[A-Za-z]*)?(?:\s+(?:Pro|Classic|Enterprise|SE))?)\b/i,
            /\b(iPhone\s+\d+\s*(?:Pro\s*Max|Pro|Plus|Mini|e)?)\b/i,
            /\b(Galaxy\s+(?:S|Z\s*Fold|Z\s*Flip|A)\d+\s*(?:Ultra|Plus|\+|FE)?)\b/i,
            /\b(Pixel\s+\d+\s*(?:Pro\s*XL|Pro|a)?)\b/i,
            /\b(OnePlus\s+\d+[RT]?|OnePlus\s+Open|OnePlus\s+Nord\s*\d*)\b/i,
            /\b(MacBook\s+(?:Air|Pro)\s*(?:M\d\s*(?:Pro|Max)?)?)\b/i,
            /\b(iPad\s+(?:Pro|Air|mini)?\s*(?:M\d|\d+)?)\b/i,
            /\b((?:RTX|GTX|RX)\s*\d{4}\s*(?:Ti\s*SUPER|Ti|SUPER|XTX|XT|GRE)?)\b/i,
            /\b(Ryzen\s+[3579]\s+\d{4}[A-Z0-9]*)\b/i,
            /\b(Core\s+(?:Ultra\s+[579]\s+\d{3}[A-Z]*|i[3579]-\d{4,5}[A-Z]*))\b/i,
            /\b(PlayStation\s*5\s*(?:Pro|Slim)?|PS5\s*(?:Pro|Slim)?|Xbox\s+Series\s+[XS]|Switch\s+OLED|Steam\s+Deck(?:\s+OLED)?)\b/i,
            // Furniture & Home series on IKEA / Artek / Finnish Design
            /\b((?:IKEA\s+)?(?:MALM|KALLAX|BILLY|HEMNES|PAX|BESTÅ|POÄNG|STRANDMON|KIVIK|SÖDERHAMN|EKTORP|VIMLE|FRIHETEN|BEKANT|MITTZON|LAGKAPTEN|ALEX|TROFAST|BRIMNES|NORDLI|SONGESAND|IDANÄS|HAUGA|TONSTAD)\s*(?:työpöytä|ruokapöytä|sohvapöytä|pöytä|lipasto|hylly|sohva|sänky|nojatuoli|kaappi)?)\b/i,
            /\b(Artek\s+(?:pöytä|tuoli|jakkara)?\s*[0-9A-Za-z]*)\b/i
        ];
        for (const rx of modelRegexes) {
            const m = sourceTitle.match(rx);
            if (m && m[1]) {
                add(m[1]);
            }
        }

        if (marketProduct?.title) {
            add(extractConciseModelQuery(marketProduct.title));
            add(simplifyProductNameForSearch(marketProduct.title));
        }
        if (productInfo?.name) {
            add(extractConciseModelQuery(productInfo.name));
            add(simplifyProductNameForSearch(productInfo.name));
        }

        return candidates.slice(0, 3);
    }

    // =========================================================================
    // ADAPTIVE SELF-LEARNING SEARCH MEMORY BRAIN (CROSS-STORE LEARNING)
    // =========================================================================
    function normalizeProductUrlKey(rawUrl) {
        try {
            const u = new URL(rawUrl || location.href);
            const host = u.hostname.toLowerCase().replace(/^www\./, '');
            const p = u.pathname.toLowerCase().replace(/\/+$/, '');
            const vkMatch = p.match(/\/product\/(\d+)\b/);
            if (vkMatch) return `${host}/product/${vkMatch[1]}`;
            const pMatch = p.match(/\/p-(\d+)\b/);
            if (pMatch) return `${host}/p-${pMatch[1]}`;
            const gMatch = p.match(/\/product\/.*\/(\d+)$/);
            if (gMatch) return `${host}/product/${gMatch[1]}`;
            const xxlMatch = p.match(/\/p\/([0-9a-z_]+)\b/);
            if (xxlMatch) return `${host}/p/${xxlMatch[1]}`;
            const jimmsMatch = p.match(/\/product\/show\/(\d+)\b/);
            if (jimmsMatch) return `${host}/product/show/${jimmsMatch[1]}`;
            return `${host}${p}`;
        } catch (_) {
            return null;
        }
    }

    function getLearnedMappings() {
        try {
            const raw = localStorage.getItem(CONFIG.storageKeyLearnedMappings);
            return raw ? JSON.parse(raw) : {};
        } catch (_) {
            return {};
        }
    }

    function getLearnedAliases() {
        try {
            const raw = localStorage.getItem(CONFIG.storageKeyLearnedAliases);
            return raw ? JSON.parse(raw) : {};
        } catch (_) {
            return {};
        }
    }

    function saveLearnedMapping(productInfo, query, resolvedProduct) {
        if (!productInfo || (!resolvedProduct && !query)) return;
        try {
            const mappings = getLearnedMappings();
            const aliases = getLearnedAliases();
            const entry = {
                targetUrl: resolvedProduct?.url || null,
                targetName: resolvedProduct?.title || null,
                query: query || resolvedProduct?.title || null,
                updatedAt: Date.now(),
                store: location.hostname.replace(/^www\./, '')
            };

            // 1. By URL Key
            const urlKey = normalizeProductUrlKey(location.href);
            if (urlKey) {
                mappings[`url:${urlKey}`] = entry;
            }

            // 2. By EAN if present
            if (productInfo.ean && /^\d{8,14}$/.test(productInfo.ean)) {
                mappings[`ean:${productInfo.ean}`] = entry;
            }

            // 3. By cleaned product title
            if (productInfo.name) {
                const cleanTitleKey = productInfo.name.toLowerCase().replace(/[^a-z0-9äöå]/gi, ' ').trim().replace(/\s+/g, ' ').slice(0, 60);
                if (cleanTitleKey.length >= 6) {
                    mappings[`title:${cleanTitleKey}`] = entry;
                }
            }

            // Cross-store Model Alias Learning: If resolved product has a concise model code, associate it with this product title!
            const learnedTitle = resolvedProduct?.title || query;
            if (learnedTitle) {
                const codes = extractModelCodes(learnedTitle);
                if (codes.length > 0 && productInfo.name) {
                    const code = codes[0];
                    const key = (productInfo.brand ? `${productInfo.brand.toLowerCase()} ` : '') + productInfo.name.toLowerCase().slice(0, 40);
                    aliases[key] = code;
                    const aliasKeys = Object.keys(aliases);
                    if (aliasKeys.length > 150) {
                        delete aliases[aliasKeys[0]];
                    }
                    localStorage.setItem(CONFIG.storageKeyLearnedAliases, JSON.stringify(aliases));
                }
            }

            // Limit storage to 250 most recently updated entries
            const entries = Object.entries(mappings);
            if (entries.length > 250) {
                entries.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
                const pruned = Object.fromEntries(entries.slice(0, 200));
                localStorage.setItem(CONFIG.storageKeyLearnedMappings, JSON.stringify(pruned));
            } else {
                localStorage.setItem(CONFIG.storageKeyLearnedMappings, JSON.stringify(mappings));
            }
        } catch (_) {}
    }

    function getLearnedMapping(productInfo) {
        if (!productInfo) return null;
        try {
            const mappings = getLearnedMappings();

            // 1. By exact Product URL
            const urlKey = normalizeProductUrlKey(location.href);
            if (urlKey && mappings[`url:${urlKey}`]) {
                return { ...mappings[`url:${urlKey}`], matchType: 'url' };
            }

            // 2. By EAN
            if (productInfo.ean && mappings[`ean:${productInfo.ean}`]) {
                return { ...mappings[`ean:${productInfo.ean}`], matchType: 'ean' };
            }

            // 3. By product title
            if (productInfo.name) {
                const cleanTitleKey = productInfo.name.toLowerCase().replace(/[^a-z0-9äöå]/gi, ' ').trim().replace(/\s+/g, ' ').slice(0, 60);
                if (cleanTitleKey && mappings[`title:${cleanTitleKey}`]) {
                    return { ...mappings[`title:${cleanTitleKey}`], matchType: 'title' };
                }
            }
        } catch (_) {}
        return null;
    }

    function forgetLearnedMapping(productInfo) {
        if (!productInfo) return;
        try {
            const mappings = getLearnedMappings();
            const urlKey = normalizeProductUrlKey(location.href);
            if (urlKey) delete mappings[`url:${urlKey}`];
            if (productInfo.ean) delete mappings[`ean:${productInfo.ean}`];
            if (productInfo.name) {
                const cleanTitleKey = productInfo.name.toLowerCase().replace(/[^a-z0-9äöå]/gi, ' ').trim().replace(/\s+/g, ' ').slice(0, 60);
                if (cleanTitleKey) delete mappings[`title:${cleanTitleKey}`];
            }
            localStorage.setItem(CONFIG.storageKeyLearnedMappings, JSON.stringify(mappings));
        } catch (_) {}
    }

    function getRejectedMatchMap() {
        try {
            const raw = localStorage.getItem(CONFIG.storageKeyRejectedMatches);
            return raw ? JSON.parse(raw) : {};
        } catch (_) {
            return {};
        }
    }

    function buildProductMemoryKeys(productInfo) {
        const keys = [];
        if (!productInfo) return keys;
        const urlKey = typeof location !== 'undefined' ? normalizeProductUrlKey(location.href) : null;
        if (urlKey) keys.push(`url:${urlKey}`);
        if (productInfo.ean && /^\d{8,14}$/.test(String(productInfo.ean))) {
            keys.push(`ean:${productInfo.ean}`);
        }
        if (productInfo.name) {
            const cleanTitleKey = String(productInfo.name).toLowerCase().replace(/[^a-z0-9äöå]/gi, ' ').trim().replace(/\s+/g, ' ').slice(0, 60);
            if (cleanTitleKey.length >= 6) keys.push(`title:${cleanTitleKey}`);
        }
        return keys;
    }

    function getRejectedUrlsForProduct(productInfo) {
        const out = new Set();
        try {
            const map = getRejectedMatchMap();
            for (const key of buildProductMemoryKeys(productInfo)) {
                const arr = map[key];
                if (Array.isArray(arr)) {
                    for (const u of arr) {
                        if (typeof u === 'string' && u) out.add(u);
                    }
                }
            }
        } catch (_) {}
        return out;
    }

    function rejectMatchedUrlForProduct(productInfo, rejectedUrl) {
        if (!productInfo || !rejectedUrl) return;
        try {
            const cleanUrl = String(rejectedUrl).split('#')[0].trim();
            if (!cleanUrl) return;
            const map = getRejectedMatchMap();
            for (const key of buildProductMemoryKeys(productInfo)) {
                const existing = Array.isArray(map[key]) ? map[key] : [];
                if (!existing.includes(cleanUrl)) {
                    existing.unshift(cleanUrl);
                }
                map[key] = existing.slice(0, 10);
            }
            const entries = Object.entries(map);
            const trimmed = entries.length > 200 ? Object.fromEntries(entries.slice(-180)) : map;
            localStorage.setItem(CONFIG.storageKeyRejectedMatches, JSON.stringify(trimmed));
            // Also clear any positive learned mapping pointing to this rejected URL
            const learned = getLearnedMapping(productInfo);
            if (learned?.targetUrl && learned.targetUrl.split('#')[0].trim() === cleanUrl) {
                forgetLearnedMapping(productInfo);
            }
        } catch (_) {}
    }

    // =========================================================================
    // SMART PRODUCT PAGE DETECTION & METADATA EXTRACTION
    // =========================================================================
    function isNonProductPath() {
        const host = location.hostname.toLowerCase();
        const p = location.pathname.toLowerCase();

        if (host.includes('jimms.fi')) {
            return !/\/product\/show\//i.test(p);
        }
        if (host.includes('verkkokauppa.com')) {
            return !/\/(?:fi|sv|en)?\/?(?:tuote|product)\/\d+/i.test(p);
        }
        if (host.includes('gigantti.fi')) {
            return !/\/product\//i.test(p);
        }
        if (host.includes('power.fi')) {
            return !/\/p-\d+/i.test(p);
        }
        if (host.includes('proshop.fi')) {
            return !/\/\d{7,}\b/i.test(p) && !/\/product/i.test(p);
        }
        if (host.includes('multitronic.fi')) {
            return !/\/products\/\d+/i.test(p);
        }
        if (host.includes('telia.fi')) {
            return !/\/kauppa\/(?:tuote|laite|laitteet)\//i.test(p);
        }
        if (host.includes('elisa.fi')) {
            return !/\/kauppa\/tuote\//i.test(p);
        }
        if (host.includes('dna.fi')) {
            return !/\/(?:fi|sv|en)?\/?tuote\/\d+/i.test(p) && !/\/yrityksille\/tuote\//i.test(p) && !/\/p\/[a-z0-9-]+/i.test(p);
        }
        if (host.includes('ikea.com')) {
            return !/\/p\/[a-z0-9-]+-s?\d+\/?$/i.test(p);
        }
        if (host.includes('s-kaupat.fi')) {
            return !/\/tuote\/(?:[^/]+\/)?\d+/i.test(p);
        }
        if (host.includes('k-ruoka.fi')) {
            return !/\/kauppa\/tuote\//i.test(p);
        }
        if (host.includes('xxl.fi')) {
            return !/\/p\/\d+/i.test(p);
        }
        if (host.includes('stadium.fi')) {
            return !/\/tuote\/\d+/i.test(p) && !/\/\d{7,}\b/i.test(p);
        }
        if (host.includes('motonet.fi')) {
            return !/\/tuote\//i.test(p);
        }
        if (host.includes('tokmanni.fi')) {
            return !/\/[a-z0-9-]+-\d{10,}\b/i.test(p);
        }
        if (host.includes('nettiauto.com')) {
            return !/\/\d{7,}\b/i.test(p) && !/\/auto\//i.test(p);
        }
        if (host.includes('kamux.fi') || host.includes('saka.fi')) {
            return !/\/vaihtoautot?\/(?:.*?\d{4,}|.*?[a-zåäö]{2,3}-\d{1,3}(?:\/|$))/i.test(p);
        }
        if (host.includes('tori.fi')) {
            return !/\/recommerce\/forsale\/item\/\d+/i.test(p);
        }
        if (host.includes('vinted.fi')) {
            return !/\/items\/\d+/i.test(p);
        }
        if (host.includes('huuto.net')) {
            return !/\/kohteet\//i.test(p);
        }
        if (host.includes('hinta.fi')) {
            return !/^\/\d+\b/.test(p);
        }
        if (host.includes('hintaseuranta.fi')) {
            return !/\/tuote\//i.test(p);
        }
        if (host.includes('rajalacamera.fi')) {
            return /^\/(?:tuotteet|kaytetyt|vaihtolaitteet|outlet|tuotemerkit|kampanjat|palvelut|myymalat|blogi|swap-it|b2b|black-friday|catalogsearch|asiakaspalvelu|yhteystiedot)(?:\/|$)/i.test(p);
        }
        if (host.includes('kameraliike.fi')) {
            return !/\/(?:fi|en|sv)?\/?product\//i.test(p);
        }
        if (host.includes('fotomonza.com')) {
            return !/\/(?:kauppa|tuote)\/[^/]+/i.test(p);
        }
        if (host.includes('telefoto.fi')) {
            return !/\/tuote\/[^/]+/i.test(p);
        }
        if (host.includes('kamerastore.com')) {
            return !/\/products\/[^/]+/i.test(p);
        }
        if (host.includes('scandinavianphoto.fi')) {
            return !/-\d{5,}(?:\/|$)/i.test(p);
        }

        if (p === '/' || /^\/(fi|en|sv)\/?$/.test(p)) return true;
        if (/\/(cart|ostoskori|varukorg|checkout|kassa|search|haku|sok|login|account|asiakastili|customer|wishlist|vertailu|compare|category|kategoriat?|list|tuotelista|collection|collections|osasto|osastot|tuote-osasto|valikoima|brand|brands|merkit|tuotemerkit|catalogsearch|campaign|kampanja|kampanjat|tarjoukset|club|klubi|asiakaspalvelu|info|oppaat|contact|yhteystiedot)\b/i.test(p)) {
            return true;
        }
        return false;
    }

    function extractPageSpecHints(doc, title = '') {
        if (!doc || typeof doc.querySelectorAll !== 'function') return '';
        const titleLow = String(title || '').toLowerCase();
        const hints = [];
        const addHint = (h) => {
            if (!h) return;
            const low = h.toLowerCase();
            if (!titleLow.includes(low) && !hints.some(x => x.toLowerCase() === low)) {
                hints.push(h);
            }
        };

        // 1. Compact breadcrumb text (high-signal category/form-factor disambiguation, e.g. "Kannettavien muistit (SO-DIMM)")
        const crumbChunks = [];
        try {
            const crumbEls = doc.querySelectorAll('nav[aria-label*="breadcrumb" i], [class*="breadcrumb" i], [itemtype*="BreadcrumbList"]');
            crumbEls.forEach(el => {
                const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
                if (txt && txt.length <= 280) crumbChunks.push(txt);
            });
        } catch (_) {}
        const crumbText = crumbChunks.join(' ').slice(0, 400);

        // 2. Targeted technical spec rows (first 45 rows max, only high-signal hardware/variant keys)
        const specChunks = [];
        const wantedKeyRx = /(?:muistityyppi|muistimoduuli|muoto|form\s*factor|rakenne|kannettava|muistiasettelu|moduulien|layout|kanta|socket|liitäntä|interface|väylä|pcie|jäähdytyssiil|heatsink|yhteydet|matkapuhelinverkko|cellular|toimitussisältö|pakkauksen\s*sisältö|akku|bajonetti|kiinnitys|mount|objektiivikiinnitys|polttoväli|aukko|valovoima)/i;
        try {
            const rows = doc.querySelectorAll('table tr, dl');
            let count = 0;
            for (const row of rows) {
                if (count++ >= 45) break;
                const txt = (row.textContent || '').replace(/\s+/g, ' ').trim();
                if (!txt || txt.length > 180) continue;
                if (wantedKeyRx.test(txt)) specChunks.push(txt);
            }
        } catch (_) {}
        const contextText = `${crumbText} ${specChunks.join(' ')}`;
        if (!contextText.trim()) return '';

        const isRamTitle = /\b(?:ddr[345]|dimm|so-?dimm|keskusmuisti|muistikampa|ram\b|fury\s+(?:beast|impact|renegade)|vengeance|ripjaws|trident|viper|crucial|kingston|corsair)\b/i.test(`${titleLow} ${crumbText.toLowerCase()}`) &&
            !/\b(?:pelitietokone|pöytätietokone|kannettava\s+tietokone|laptop|puhelin|smartphone|iphone|galaxy\s*s\d|emolevy|motherboard)\b/i.test(titleLow);
        if (isRamTitle) {
            if (/\b(?:so-?dimm|sodimm|262-?pin|260-?pin|kannettavien\s*muisti|laptop\s*(?:memory|ram))\b/i.test(contextText) && !/\b(?:u-?dimm|udimm|288-?pin)\b/i.test(titleLow)) {
                addHint('SO-DIMM');
            } else if (/\b(?:u-?dimm|udimm|288-?pin|pöytäkoneiden\s*muisti|desktop\s*(?:memory|ram))\b/i.test(contextText) && !/\b(?:so-?dimm|sodimm)\b/i.test(titleLow)) {
                addHint('UDIMM');
            } else if (/\bcudimm\b/i.test(contextText)) {
                addHint('CUDIMM');
            } else if (/\b(?:r-?dimm|registered\s*ecc|ecc\s*rdimm)\b/i.test(contextText)) {
                addHint('RDIMM');
            }
            const genM = contextText.match(/\b(DDR[345])\b/i);
            if (genM && !/\bddr[345]\b/i.test(titleLow)) addHint(genM[1].toUpperCase());
            const kitM = contextText.match(/\b([1248])\s*[x×*]\s*(\d{1,3})\s*(?:GB|Gt)\b/i);
            if (kitM && !/\b[1248]\s*[x×*]\s*\d{1,3}\s*(?:gb|gt)\b/i.test(titleLow)) {
                addHint(`${kitM[1]}x${kitM[2]}GB`);
            }
        }

        const isSsdTitle = /\b(?:ssd|nvme|m\.?2|massamuisti)\b/i.test(`${titleLow} ${crumbText.toLowerCase()}`) &&
            !/\b(?:pelitietokone|kannettava|laptop|emolevy|motherboard)\b/i.test(titleLow);
        if (isSsdTitle) {
            if (/\b2230\b/.test(contextText) && !/\b22[348]0\b/.test(titleLow)) addHint('M.2 2230');
            else if (/\b2242\b/.test(contextText) && !/\b22[348]0\b/.test(titleLow)) addHint('M.2 2242');
            else if (/\b2280\b/.test(contextText) && !/\b22[348]0\b/.test(titleLow)) addHint('M.2 2280');
            else if (/\b2[.,]5["”']?\s*sata\b/i.test(contextText) && !/\b(?:m\.?2|nvme)\b/i.test(titleLow)) addHint('2.5" SATA');
            if (/\b(?:heatsink|jäähdytyssiil\w*)\b/i.test(contextText) && !/\b(?:heatsink|jäähdytyssiil\w*)\b/i.test(titleLow)) {
                addHint('Heatsink');
            }
        }

        const isMoboTitle = /\b(?:emolevy|motherboard|mainboard)\b/i.test(`${titleLow} ${crumbText.toLowerCase()}`);
        if (isMoboTitle) {
            if (/\b(?:m-?atx|micro-?atx)\b/i.test(contextText) && !/\b(?:e-?atx|m-?atx|micro-?atx|itx|\batx\b)\b/i.test(titleLow)) addHint('mATX');
            else if (/\b(?:mini-?itx|m-?itx)\b/i.test(contextText) && !/\b(?:e-?atx|m-?atx|micro-?atx|itx|\batx\b)\b/i.test(titleLow)) addHint('Mini-ITX');
            const sockM = contextText.match(/\b(AM[45]|LGA\s*1700|LGA\s*1851|LGA\s*1200)\b/i);
            if (sockM && !/\b(?:am[45]|lga\s*\d{4})\b/i.test(titleLow)) addHint(sockM[1].replace(/\s+/g, '').toUpperCase());
        }

        if (/\b(?:runkokone|runkoversio|ilman\s+akkua|bare\s*tool|ei\s+sisällä\s+akkua)\b/i.test(contextText) &&
            !/\b(?:runko|ilman\s+akkua|solo|sis\.\s*akku|akku\s*ja\s*laturi)\b/i.test(titleLow)) {
            addHint('runko');
        }

        const isCameraHintCtx = /\b(?:objektiivi|järjestelmäkamera|peilitön|kamera|lens|camera|sigma|tamron|samyang|viltrox|laowa|tokina|voigtl[äa]nder|nikkor|lumix|zuiko|\d{1,3}(?:-\d{1,3})?\s*mm)\b/i.test(`${titleLow} ${crumbText.toLowerCase()}`);
        if (isCameraHintCtx) {
            const titleSpecs = extractStructuredSpecs(titleLow);
            if (!titleSpecs.cameraMount) {
                if (/\b(?:sony\s*f?e|e-?mount|e-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('Sony E');
                else if (/\b(?:canon\s*rf|rf-?mount|rf-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('Canon RF');
                else if (/\b(?:canon\s*ef|ef-?mount|ef-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('Canon EF');
                else if (/\b(?:nikon\s*z|z-?mount|z-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('Nikon Z');
                else if (/\b(?:nikon\s*f[x]?|f-?mount|f-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('Nikon F');
                else if (/\b(?:fuji(?:film)?\s*gfx|g-?mount)\b/i.test(contextText)) addHint('Fujifilm GFX');
                else if (/\b(?:fuji(?:film)?\s*x|x-?mount|x-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('Fujifilm X');
                else if (/\b(?:l-?mount|leica\s*l|panasonic\s*l|l-(?:kiinnitys|bajonetti))\b/i.test(contextText)) addHint('L-Mount');
                else if (/\b(?:micro\s*(?:four\s*thirds|4\/3)|\bmft\b|\bm4\/3\b)\b/i.test(contextText)) addHint('MFT');
                else if (/\b(?:leica\s*m|m-?mount)\b/i.test(contextText)) addHint('Leica M');
                else if (/\b(?:pentax\s*k|k-?mount)\b/i.test(contextText)) addHint('Pentax K');
            }
        }

        return hints.join(' ');
    }

    function extractProductInfo() {
        if (isNonProductPath()) return null;

        const currentStore = detectCurrentStore();
        const info = {
            ean: null,
            mpn: null,
            sku: null,
            brand: null,
            name: null,
            schemaPrice: null,
            hasProductSchema: false,
            isUsedSite: Boolean(currentStore.isUsedSite)
        };

        const ikeaH1 = document.querySelector('.pip-header-section h1, [data-testid="pip-product-information-section"] h1');
        const h1 = ikeaH1 || document.querySelector('h1[data-testid="object-title"], h1');
        const rawH1 = h1 ? (h1.innerText || h1.textContent || '').replace(/\s+/g, ' ').trim() : '';
        const ogTitle = document.querySelector('meta[property="og:title"]')?.content?.trim() || '';
        const docTitle = document.title ? document.title.replace(/\s+/g, ' ').trim() : '';
        const refDomTitle = cleanTitle(rawH1 || ogTitle || '');
        const refDomTokens = refDomTitle ? extractMeaningfulTokens(refDomTitle) : [];
        const refDomBrands = refDomTitle ? extractKnownBrands(refDomTitle) : new Set();
        const curPathLower = (location.pathname || '').toLowerCase().replace(/\/+$/, '');

        const jsonLdCandidates = [];
        const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
        for (const script of jsonLdScripts) {
            try {
                const raw = JSON.parse(script.textContent);
                const queue = Array.isArray(raw) ? [...raw] : [raw];

                while (queue.length > 0) {
                    const item = queue.shift();
                    if (!item || typeof item !== 'object') continue;

                    if (Array.isArray(item['@graph'])) {
                        queue.push(...item['@graph']);
                    }

                    const type = item['@type'];
                    const typeList = Array.isArray(type) ? type : (type ? [type] : []);
                    const isProductGroup = typeList.includes('ProductGroup');
                    if (isProductGroup && Array.isArray(item.hasVariant)) {
                        for (const variant of item.hasVariant) {
                            if (variant && typeof variant === 'object') {
                                queue.push({
                                    brand: item.brand,
                                    ...variant,
                                    name: variant.name || item.name
                                });
                            }
                        }
                    }

                    const isProduct = typeList.includes('Product');
                    if (isProduct) {
                        jsonLdCandidates.push(item);
                    }
                }
            } catch (_) {
                // Ignore malformed JSON-LD blocks
            }
        }

        if (jsonLdCandidates.length > 0) {
            info.hasProductSchema = true;
            let bestItem = null;
            let bestScore = -Infinity;

            jsonLdCandidates.forEach((item, idx) => {
                let score = idx === 0 ? 25 : Math.max(0, 12 - idx * 3);
                const offersRaw = item.offers;
                const offerArr = Array.isArray(offersRaw) ? offersRaw : (offersRaw ? [offersRaw] : []);
                const itemUrls = [item.url, item['@id'], ...offerArr.map(o => o?.url)].filter(Boolean).map(u => String(u).toLowerCase());
                if (curPathLower.length > 4 && itemUrls.some(u => u.includes(curPathLower))) {
                    score += 140;
                }

                const candName = item.name ? cleanTitle(String(item.name)) : '';
                if (refDomTitle && candName) {
                    const normRef = refDomTitle.toLowerCase();
                    const normCand = candName.toLowerCase();
                    if (normCand === normRef || normCand.includes(normRef) || normRef.includes(normCand)) {
                        score += 95;
                    } else if (refDomTokens.length >= 2) {
                        const candBrands = extractKnownBrands(candName);
                        if (refDomBrands.size > 0 && candBrands.size > 0 && ![...refDomBrands].some(b => candBrands.has(b))) {
                            score -= 150;
                        } else {
                            const candTokSet = new Set(extractMeaningfulTokens(candName));
                            const shared = refDomTokens.filter(t => candTokSet.has(t)).length;
                            const ratio = shared / refDomTokens.length;
                            if (ratio >= 0.45) score += 80;
                            else if (shared === 0) score -= 85;
                        }
                    }
                }

                const eanC = item.gtin13 || item.gtin || item.ean || item.gtin12 || item.gtin14;
                if (eanC && /^\d{8,14}$/.test(String(eanC).trim())) score += 8;
                if (offerArr.length > 0) score += 5;

                if (score > bestScore) {
                    bestScore = score;
                    bestItem = item;
                }
            });

            // Only adopt chosen JSON-LD Product if it does not strongly contradict the page H1 (prevents related-carousel hijack)
            if (bestItem && (!refDomTitle || bestScore > -40)) {
                const eanCandidate = bestItem.gtin13 || bestItem.gtin || bestItem.ean || bestItem.gtin12 || bestItem.gtin14;
                if (eanCandidate && /^\d{8,14}$/.test(String(eanCandidate).trim())) {
                    info.ean = String(eanCandidate).trim();
                }
                if (bestItem.mpn && String(bestItem.mpn).trim().length >= 4) {
                    info.mpn = String(bestItem.mpn).trim();
                }
                if (bestItem.sku && String(bestItem.sku).trim().length >= 4) {
                    info.sku = String(bestItem.sku).trim();
                }
                if (bestItem.brand) {
                    const b = typeof bestItem.brand === 'string' ? bestItem.brand : bestItem.brand?.name;
                    if (b && String(b).trim().length >= 2) {
                        info.brand = String(b).trim();
                    }
                }
                if (bestItem.name) {
                    info.name = cleanTitle(String(bestItem.name));
                }

                const offers = bestItem.offers;
                const offerList = Array.isArray(offers) ? offers : (offers ? [offers] : []);
                const eurOffers = offerList.filter(offer => {
                    const currency = String(offer?.priceCurrency || offer?.currency || '').trim().toUpperCase();
                    return !currency || /^(EUR|€)$/i.test(currency);
                });
                const preferredOffer = (eurOffers.length > 1 && curPathLower.length > 4)
                    ? (eurOffers.find(o => String(o?.url || '').toLowerCase().includes(curPathLower)) || eurOffers[0])
                    : eurOffers[0];
                if (preferredOffer) {
                    const p = parsePriceNumber(String(preferredOffer.price ?? preferredOffer.lowPrice ?? ''));
                    if (p && p > 0) {
                        info.schemaPrice = p;
                    }
                }
            }
        }

        // On Vinted, sellers list in their original local currencies (PLN, SEK, DKK, etc.) while the page
        // displays the buyer-facing converted EUR price in the DOM. Always extract EUR price directly from DOM on Vinted!
        if (currentStore.match === 'vinted.fi') {
            info.schemaPrice = null;
        }

        if (!info.brand) {
            const brandMeta = document.querySelector('meta[property="product:brand"], meta[property="og:brand"], meta[name="brand"]');
            if (brandMeta && brandMeta.content) {
                info.brand = brandMeta.content.trim();
            }
        }
        if (!info.brand) {
            // Check brand element near or above H1 (e.g. XXL, Intersport, Scandinavian Outdoor, Stadium, Zalando, Kärkkäinen)
            const brandEl = document.querySelector(
                '[data-testid*="brand" i], [class*="brand" i], a[href*="/b/"], a[href*="/brand/"], a[href*="/tuotemerkit/"], .product-brand, .pdp-brand, [itemprop="brand"]'
            );
            if (brandEl) {
                const bText = (brandEl.getAttribute('title') || brandEl.innerText || brandEl.textContent || '').trim();
                if (bText && bText.length >= 2 && bText.length <= 40 && !/\n/.test(bText)) {
                    info.brand = bText;
                } else {
                    const imgAlt = brandEl.querySelector('img[alt]')?.getAttribute('alt')?.trim();
                    if (imgAlt && imgAlt.length >= 2 && imgAlt.length <= 40) {
                        info.brand = imgAlt;
                    }
                }
            }
        }

        const isCameraStoreHost = /^(?:rajalacamera\.fi|fotonordic\.fi|kameraliike\.fi|fotomonza\.com|scandinavianphoto\.fi|jaskamerakauppa\.fi|telefoto\.fi|kamerastore\.com)$/i.test(currentStore.match);
        const hasProductUrlPattern = /\/(product|products|tuote|tuotteet|produkt|produkter|dp|gp\/product|p|recommerce\/forsale\/item|items|kohteet|varuste|mallit|item)\b/i.test(location.pathname) ||
            /\/Product\/Show\//i.test(location.pathname) ||
            /\.html$/i.test(location.pathname) ||
            Boolean(currentStore?.categoryHint === 'vehicles') ||
            /\/(auto|vaihtoauto|vaihtoautot|ajoneuvo|ajoneuvot)\b/i.test(location.pathname) ||
            (isCameraStoreHost && (/\/kauppa\/[^/]+/i.test(location.pathname) || /^\/[a-z0-9][a-z0-9-]{4,}\/?$/i.test(location.pathname) || /-\d{5,}(?:\/|$)/i.test(location.pathname)));
        const hasProductMeta = Boolean(
            document.querySelector('meta[property="og:type"][content*="product" i], meta[property="product:price:amount"], [itemtype*="schema.org/Product"]')
        );

        if (!info.hasProductSchema && !hasProductUrlPattern && !hasProductMeta) {
            return null;
        }

        if (!info.name) {
            if (rawH1) {
                info.name = cleanTitle(rawH1);
            } else if (ogTitle) {
                info.name = cleanTitle(ogTitle);
            } else if (docTitle) {
                info.name = cleanTitle(docTitle);
            }
        }

        // Treat certified used/trade-in camera gear (Kamerastore or Rajala/Foto Monza/Kameraliike "Käytetty"/"Vaihtolaite") as used for accurate vs-new verdicts
        if (isCameraStoreHost && (
            currentStore.match === 'kamerastore.com' ||
            /\b(?:käytetty|kaytetty|vaihtolaite|second[\s-]?hand)\b/i.test(`${info.name || ''} ${location.pathname || ''}`)
        )) {
            info.isUsedSite = true;
        }

        // If brand was found (e.g. "Haglöfs"), ensure it is prepended to info.name if missing from title!
        if (info.brand && info.name) {
            const lowerBrand = info.brand.toLowerCase();
            if (!info.name.toLowerCase().includes(lowerBrand)) {
                info.name = `${info.brand} ${info.name}`;
            }
        } else if (info.name && rawH1) {
            // Reconcile missing brand from docTitle / ogTitle prefix (e.g. XXL: "Haglöfs Aze Beanie, pipo - Musta | XXL")
            const fullTitle = cleanTitle(ogTitle || docTitle);
            const cleanH1 = cleanTitle(rawH1);
            const lowerFull = fullTitle.toLowerCase();
            const lowerH1 = cleanH1.toLowerCase();
            const idx = lowerFull.indexOf(lowerH1);
            if (idx > 0) {
                const prefixBrand = fullTitle.slice(0, idx).trim();
                if (prefixBrand && prefixBrand.length >= 2 && prefixBrand.length <= 30 && !/\b(verkkokauppa|xxl|k-rauta|prisma|tuote)\b/i.test(prefixBrand)) {
                    info.brand = prefixBrand;
                    info.name = `${prefixBrand} ${cleanH1}`;
                }
            }
        }

        if (!info.schemaPrice && currentStore.match !== 'vinted.fi') {
            const currencyMeta = document.querySelector('meta[property="product:price:currency"], meta[property="og:price:currency"]');
            const metaCurr = currencyMeta?.getAttribute('content')?.trim().toUpperCase();
            if (!metaCurr || /^(EUR|€)$/i.test(metaCurr)) {
                const priceMeta = document.querySelector(
                    'meta[property="product:price:amount"], meta[property="og:price:amount"], [itemprop="price"][content]'
                );
                if (priceMeta) {
                    const val = parsePriceNumber(priceMeta.getAttribute('content') || '');
                    if (val) info.schemaPrice = val;
                }
            }
        }

        const priceDom = findPrimaryPriceElement(info.schemaPrice);
        const clubOffer = !info.isUsedSite ? detectClubOfferOnPage(priceDom, info.schemaPrice) : null;
        const currentPrice = clubOffer?.clubPrice || priceDom?.price || info.schemaPrice || null;

        const isPrivateLabelStore = /^(ikea\.com|jysk\.fi|sotka\.fi|asko\.fi|masku\.com|isku\.fi|veke\.fi|ruohonjuuri\.fi|s-kaupat\.fi|k-ruoka\.fi|fiksuruoka\.fi|matsmart\.fi)$/i.test(currentStore.match);

        if (!info.sku) {
            const sMeta = document.querySelector('meta[itemprop="sku"], [itemprop="sku"]');
            if (sMeta) {
                const sVal = (sMeta.getAttribute('content') || sMeta.innerText || sMeta.textContent || '').trim();
                if (sVal) info.sku = sVal;
            }
        }
        if (!info.sku) {
            const urlSkuMatch = location.pathname.match(/\/p\/([0-9]{2}-[0-9]{3,6})\b/i) || location.pathname.match(/\/Product\/Show\/(\d+)/i);
            if (urlSkuMatch) info.sku = urlSkuMatch[1];
        }

        if (!isPrivateLabelStore) {
            const bodyText = (!info.mpn || !info.ean)
                ? ((document.querySelector('main') || document.body)?.innerText || '')
                : '';

            if (!info.mpn) {
                const mpnMeta = document.querySelector('meta[property="product:mfr_part_no"], meta[name="mpn"], meta[property="product:mpn"]');
                if (mpnMeta && mpnMeta.content && mpnMeta.content.trim().length >= 3) {
                    info.mpn = mpnMeta.content.trim();
                }
            }
            if (!info.mpn) {
                const mpnMatch = bodyText.match(/(?:Valmistajan\s+tuotekoodi|Valmistajan\s+koodi|Tuotekoodi|Malli|Manufacturer\s+Part\s+Number|Model\s+Number|MPN)\s*[:\n\t]+\s*([A-Z0-9][A-Z0-9._/-]{3,24})/i);
                if (mpnMatch && mpnMatch[1] && /[A-Z]/i.test(mpnMatch[1]) && /\d/.test(mpnMatch[1])) {
                    info.mpn = mpnMatch[1].trim();
                } else if (info.name) {
                    const nameCodes = extractModelCodes(info.name);
                    if (nameCodes.length > 0) {
                        info.mpn = nameCodes[0];
                    }
                }
            }

            // Always attempt EAN/GTIN extraction independently of MPN (fixes nested-if bug when MPN was already found!)
            if (!info.ean || !isValidBarcodeChecksum(info.ean)) {
                let verifiedEan = (info.ean && isValidBarcodeChecksum(info.ean)) ? info.ean : null;

                // 1. Check explicit microdata / data-ean attributes
                if (!verifiedEan) {
                    const eanAttrEl = document.querySelector('[itemprop="gtin13"], [itemprop="gtin"], [itemprop="gtin12"], [itemprop="gtin14"], [itemprop="ean"], [data-ean], [data-gtin], meta[property="product:ean"], meta[name="ean"], meta[property="og:ean"]');
                    const attrCand = (
                        eanAttrEl?.getAttribute('content') ||
                        eanAttrEl?.getAttribute('data-ean') ||
                        eanAttrEl?.getAttribute('data-gtin') ||
                        eanAttrEl?.textContent || ''
                    ).trim();
                    if (isValidBarcodeChecksum(attrCand)) {
                        verifiedEan = attrCand;
                    }
                }

                // 2. Check visible specification table / body text
                if (!verifiedEan && bodyText) {
                    for (const m of bodyText.matchAll(/(?:EAN(?:-koodi)?|GTIN(?:-13|-14)?|Viivakoodi|Barcode)\s*[:\n\t ]+\s*(\d{8,14})\b/gi)) {
                        if (isValidBarcodeChecksum(m[1])) {
                            verifiedEan = m[1].trim();
                            break;
                        }
                    }
                }

                // 3. Check inline hydration state scripts (__NEXT_DATA__, __INITIAL_STATE__, etc.) for valid GS1 barcodes
                // When multiple EANs appear in a hydration payload (e.g. main product + related carousel), anchor strictly to the active SKU/MPN/URL/title!
                if (!verifiedEan) {
                    const strongAnchors = [];
                    if (info.sku && info.sku.length >= 4) strongAnchors.push(info.sku.toLowerCase());
                    if (info.mpn && info.mpn.length >= 4) strongAnchors.push(info.mpn.toLowerCase());
                    const pathTokens = (location.pathname || '').split(/[/?#&=]+/).filter(seg => seg.length >= 5 && /\d/.test(seg));
                    for (const pt of pathTokens) strongAnchors.push(pt.toLowerCase());
                    const titleAnchors = extractMeaningfulTokens(rawH1 || info.name || '').filter(t => t.length >= 4).slice(0, 3);

                    const scriptEanHits = [];
                    for (const sc of document.querySelectorAll('script:not([src])')) {
                        const txt = sc.textContent || '';
                        if (txt.length < 20 || txt.length > 650000) continue;
                        if (!/ean|gtin|barcode/i.test(txt)) continue;
                        const eanRx = /"(?:ean|eanCode|gtin|gtin13|gtin14|barcode)"\s*:\s*"(\d{8,14})"/gi;
                        let sm;
                        let scanCount = 0;
                        while ((sm = eanRx.exec(txt)) !== null && scanCount < 40) {
                            scanCount++;
                            const candEan = sm[1];
                            if (!isValidBarcodeChecksum(candEan)) continue;
                            const winStart = Math.max(0, sm.index - 450);
                            const winEnd = Math.min(txt.length, sm.index + 450);
                            const ctx = txt.slice(winStart, winEnd).toLowerCase();
                            let anchorScore = 0;
                            for (const a of strongAnchors) {
                                if (ctx.includes(a)) anchorScore += 10;
                            }
                            let titleHits = 0;
                            for (const ta of titleAnchors) {
                                if (ctx.includes(ta)) titleHits++;
                            }
                            if (titleAnchors.length > 0 && titleHits >= Math.min(2, titleAnchors.length)) {
                                anchorScore += 6;
                            } else if (titleHits >= 1) {
                                anchorScore += 2;
                            }
                            scriptEanHits.push({ ean: candEan, anchorScore });
                        }
                    }

                    if (scriptEanHits.length > 0) {
                        const distinctEans = new Set(scriptEanHits.map(h => /^0\d{13}$/.test(h.ean) ? h.ean.slice(1) : h.ean));
                        if (distinctEans.size === 1) {
                            verifiedEan = scriptEanHits[0].ean;
                        } else {
                            scriptEanHits.sort((a, b) => b.anchorScore - a.anchorScore);
                            if (scriptEanHits[0].anchorScore >= 6) {
                                verifiedEan = scriptEanHits[0].ean;
                            }
                        }
                    }
                }

                // 4. Fallback to product:ean meta tag if present
                if (!verifiedEan) {
                    const eMeta = document.querySelector('meta[property="product:ean"], meta[name="ean"], meta[property="og:ean"]');
                    const c = eMeta?.getAttribute('content')?.trim();
                    if (c && /^\d{8,14}$/.test(c)) {
                        verifiedEan = c;
                    }
                }

                if (verifiedEan) {
                    // Canonicalize GTIN-14 leading zero (0 + 13 digits) to standard 13-digit EAN-13
                    info.ean = /^0\d{13}$/.test(verifiedEan) ? verifiedEan.slice(1) : verifiedEan;
                } else if (info.ean && !/^\d{8,14}$/.test(info.ean)) {
                    info.ean = null;
                }
            }
        }

        if (!info.hasProductSchema && !currentPrice && !info.ean && !info.mpn && !(hasProductUrlPattern && info.name)) {
            return null;
        }

        const category = detectProductCategory(info.name, currentStore);
        const unitPriceInfo = extractUnitPriceInfo(info.name, currentPrice, category);

        const queries = [];
        const seen = new Set();
        const addQuery = (type, value) => {
            const v = (value || '').trim();
            if (v.length >= 3 && !seen.has(v.toLowerCase())) {
                seen.add(v.toLowerCase());
                queries.push({ type, value: v });
            }
        };

        const modelCodes = extractModelCodes(`${info.name || ''} ${info.mpn || ''}`);

        // Inject learned model aliases if known from previous user searches across stores
        const learnedAliases = getLearnedAliases();
        const lowerName = (info.name || '').toLowerCase();
        for (const [aliasPhrase, code] of Object.entries(learnedAliases)) {
            if (lowerName.includes(aliasPhrase.toLowerCase())) {
                if (!modelCodes.includes(code)) {
                    modelCodes.unshift(code);
                }
            }
        }

        // If this product or page was previously learned, prioritize learned search query!
        const learnedMapping = getLearnedMapping(info);
        if (learnedMapping?.query) {
            addQuery('Learned', learnedMapping.query);
        }

        if (info.ean && !isPrivateLabelStore) {
            for (const eanVar of normalizeBarcodeVariants(info.ean)) {
                addQuery('EAN', eanVar);
            }
        }

        // High-precision Brand + Model Code queries (e.g. "Philips HX3886/43" and "Philips HX3886")
        if (info.brand && !isPrivateLabelStore) {
            for (const code of modelCodes) {
                addQuery('Model', `${info.brand} ${code}`);
                if (code.includes('/')) {
                    addQuery('Model', `${info.brand} ${code.split('/')[0]}`);
                }
            }
        }

        // Standalone MPN / Model Code queries (e.g. "HX3886/43", "HX3886", "WH-1000XM5")
        if (!isPrivateLabelStore) {
            if (info.mpn) addQuery('MPN', info.mpn);
            for (const code of modelCodes) {
                addQuery('MPN', code);
                if (code.includes('/')) {
                    addQuery('MPN', code.split('/')[0]);
                }
            }
        }

        if (info.name) {
            const simplified = simplifyProductNameForSearch(extractCoreProductTitle(info.name));
            const simplifiedGb = simplified
                .replace(/\b(\d+)\s*Gt\b/gi, '$1GB')
                .replace(/\b(\d+)\s*Tt\b/gi, '$1TB');
            const concise = extractConciseModelQuery(info.name);
            if (concise && concise.split(/\s+/).length >= 2 && (simplifiedGb.split(/\s+/).length > 7 || /[:;]/.test(info.name))) {
                addQuery('Model', concise);
            }
            addQuery('Model', simplifiedGb);
            if (concise && concise.split(/\s+/).length >= 2) {
                addQuery('Model', concise);
            }
            const modelQueries = buildToriSearchQueries(info, null);
            for (const mq of modelQueries) {
                addQuery('Model', mq);
            }
            addQuery('Model', simplified);
            addQuery('Title', extractCoreProductTitle(info.name));
        }

        const bundleData = detectAndExtractBundleData(info, typeof document !== 'undefined' ? document : null, currentPrice);
        if (bundleData) {
            info.isBundle = bundleData.isBundle;
            info.isPcBuild = bundleData.isPcBuild;
            info.bundleData = bundleData;
            if (bundleData.isBundle && bundleData.components.length >= 2) {
                queries.length = 0;
                if (info.mpn) queries.push({ type: 'MPN', value: info.mpn });
                if (info.name) queries.push({ type: 'Bundle', value: extractCoreProductTitle(info.name) });
            }
        }

        const vehicleData = (category === 'vehicles')
            ? detectAndExtractVehicleData(info, typeof document !== 'undefined' ? document : null, currentPrice)
            : null;
        if (vehicleData) {
            info.vehicleData = vehicleData;
            if (vehicleData.makeModel) {
                queries.unshift({ type: 'Ajoneuvo', value: vehicleData.makeModel });
            }
        }

        const pageSpecHints = extractPageSpecHints(typeof document !== 'undefined' ? document : null, info.name || '');
        const enrichedTargetName = (pageSpecHints && info.name) ? `${info.name} ; ${pageSpecHints}` : (info.name || '');

        return {
            ...info,
            pageSpecHints,
            enrichedTargetName,
            category,
            unitPriceInfo,
            currentPrice,
            priceElement: clubOffer?.clubElement || priceDom?.element || null,
            clubOffer,
            queries,
            isBundle: Boolean(bundleData?.isBundle),
            isPcBuild: Boolean(bundleData?.isPcBuild),
            bundleData: bundleData || null,
            isVehicle: Boolean(vehicleData),
            vehicleData: vehicleData || null
        };
    }

    // =========================================================================
    // AUTOMOTIVE & VEHICLE INTELLIGENCE ENGINE (NETTIAUTO, KAMUX, SAKA, HEDIN)
    // =========================================================================
    function formatKm(km) {
        if (km === null || km === undefined || typeof km === 'boolean' || !Number.isFinite(Number(km)) || Number(km) < 0) return '—';
        return `${Math.round(Number(km)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} km`;
    }

    function extractConciseVehicleQuery(rawTitle, explicitBrand = null, explicitModel = null) {
        const title = (rawTitle || '').replace(/\s+/g, ' ').trim();
        if (!title) return { brand: explicitBrand, model: explicitModel, makeModel: '' };

        const KNOWN_MAKES = [
            'Alfa Romeo', 'Aston Martin', 'Audi', 'Bentley', 'BMW', 'BYD', 'Cadillac', 'Chevrolet', 'Chrysler',
            'Citroen', 'Cupra', 'Dacia', 'Daewoo', 'Dodge', 'DS', 'Ferrari', 'Fiat', 'Ford', 'Genesis',
            'GMC', 'Honda', 'Hummer', 'Hyundai', 'Infiniti', 'Isuzu', 'Iveco', 'Jaguar', 'Jeep', 'Kia',
            'Lada', 'Lamborghini', 'Lancia', 'Land Rover', 'Lexus', 'Lincoln', 'Lotus', 'Maserati', 'Maybach',
            'Mazda', 'McLaren', 'Mercedes-Benz', 'Mercedes', 'MG', 'Mini', 'Mitsubishi', 'Nio', 'Nissan',
            'Opel', 'Peugeot', 'Polestar', 'Pontiac', 'Porsche', 'Renault', 'Rolls-Royce', 'Rover', 'Saab',
            'Seat', 'Skoda', 'Smart', 'SsangYong', 'Subaru', 'Suzuki', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo',
            'Voyah', 'Xpeng'
        ];

        let foundBrand = explicitBrand || null;
        let foundModel = explicitModel || null;

        if (!foundBrand) {
            for (const make of KNOWN_MAKES) {
                const re = new RegExp(`\\b${make.replace(/[-]/g, '[- ]')}\\b`, 'i');
                if (re.test(title)) {
                    foundBrand = make;
                    break;
                }
            }
        }

        if (foundBrand && !foundModel) {
            const bMatch = title.match(new RegExp(`\\b${foundBrand.replace(/[-]/g, '[- ]')}\\b`, 'i'));
            if (bMatch) {
                const rest = title.slice(bMatch.index + bMatch[0].length).trim();
                const cutoff = /\b(?:\d+[.,]\d+|\d+\s*(?:hv|kw|pk|hp)|Touring(?:\s+Sports)?|Variant|Avant|Combi|Sportback|Shooting\s+Brake|Farmari|Sedan|Viistoperä|Katumaasturi|SUV|Crossover|Cabriolet|Coupe|Autom\.?|Automaatti|Manuaali|DSG|DCT|EDC|CVT|S\s*Tronic|Tiptronic|AWD|4WD|4x4|4Motion|Quattro|xDrive|sDrive|Etuveto|Takaveto|Neliveto|Mild-Hybrid|MHEV|PHEV|Hybrid|Plug-in|eTSI|TDI|TSI|TFSI|T-GDI|GDI|CDI|DMS|dCi|BlueHDi|EcoBoost|PureTech|SkyActiv|Twin\s*Engine|Recharge|EQ\s*Boost|EV|Electric|Long\s+Range|Standard\s+Range|Performance|Active|Ambition|Style|Life|Business|Comfort|Premium|Inscription|R-Line|S-Line|M\s+Sport|AMG|Alltrack|GT-Line|N-Line|Cross|[345]D|19\d{2}|20\d{2})\b/i;
                const idx = rest.search(cutoff);
                const rawModel = (idx !== -1 ? rest.slice(0, idx) : rest).trim();
                const model = rawModel.split(/\s+/).slice(0, 2).join(' ').trim();
                if (model) foundModel = model;
            }
        }

        const makeModel = (foundBrand && foundModel)
            ? `${foundBrand} ${foundModel}`.trim()
            : (foundBrand || title.split(/\s+/).slice(0, 2).join(' '));

        return {
            brand: foundBrand,
            model: foundModel,
            makeModel: makeModel.trim()
        };
    }

    function buildAutomotiveMarketLinks(makeModel, regPlate = null) {
        const q = encodeURIComponent(makeModel || '');
        const qPlus = q.replace(/%20/g, '+');
        const reg = (typeof regPlate === 'string') ? encodeURIComponent(regPlate.trim().toUpperCase()) : '';
        return {
            hedinUrl: `https://www.hedinautomotive.fi/vaihtoautot/?search=${q}`,
            auto1Url: `https://www.auto1.fi/haku/${qPlus}`,
            kamuxUrl: `https://www.kamux.fi/vaihtoautot?q=${q}`,
            sakaUrl: `https://saka.fi/fi/vaihtoautot/?search=${q}`,
            rintaJouppiUrl: `https://www.rintajouppi.fi/vaihtoautot/?q=${q}`,
            kAutoUrl: `https://www.k-auto.fi/vaihtoautot/haku/?query=${q}`,
            nettiautoUrl: `https://www.nettiauto.com/vaihtoautot?q=${q}`,
            toriAutotUrl: `https://www.tori.fi/recommerce/forsale/search?q=${q}&category=car`,
            mobileDeUrl: `https://suchen.mobile.de/fahrzeuge/search.html?dam=0&isSearchRequest=true&vc=Car&sb=rel&q=${q}`,
            autoScoutUrl: `https://www.autoscout24.com/lst?query=${q}`,
            motonetUrl: reg ? `https://www.motonet.fi/rekisterihaku?reg=${reg}` : null,
            biltemaUrl: reg ? `https://www.biltema.fi/etsi-rekisterinumerolla/?registrationNumber=${reg}` : null,
            traficomUrl: reg ? `https://asiointi.traficom.fi/omaliikenne/fi/ajoneuvot/tarkastus` : null
        };
    }

    function estimateFinnishVehicleRunningCosts(engineOrFuel, maybeFuel = null) {
        const textParts = [];
        if (typeof engineOrFuel === 'string' && engineOrFuel.trim()) textParts.push(engineOrFuel.trim());
        if (typeof maybeFuel === 'string' && maybeFuel.trim()) textParts.push(maybeFuel.trim());
        const text = (textParts.length > 0 ? textParts.join(' ') : String(engineOrFuel || '')).toLowerCase();

        const isPhev = /(?<![a-z0-9äöå])(?:plug-in|phev|lataushybridi|ladattava\s*hybridi|sähköhybridi|twin\s*engine|recharge)(?![a-z0-9äöå])/i.test(text) ||
            (/(?<![a-z0-9äöå])sähkö(?![a-z0-9äöå])/i.test(text) && /(?<![a-z0-9äöå])(?:bensiini|diesel|hybridi?)(?![a-z0-9äöå])/i.test(text));
        const isHybrid = !isPhev && /(?<![a-z0-9äöå])(?:hybridi?|mhev|hev|mild[-\s]*hybrid|kevyt\s*hybridi)(?![a-z0-9äöå])/i.test(text);
        const isDiesel = /(?<![a-z0-9äöå])diesel(?![a-z0-9äöå])/i.test(text);
        const isElectric = !isPhev && !isHybrid && !isDiesel &&
            /(?<![a-z0-9äöå])(?:täyssähkö[a-zäöå]*|sähköauto|sähkö|electric|bev|ev|full\s*electric)(?![a-z0-9äöå])/i.test(text);

        let basicTax = 190;
        let powerSourceTax = 0;
        let fuelCostPer100km = 11.50;
        let fuelTypeLabel = 'Bensiini';

        if (isPhev) {
            basicTax = 95;
            powerSourceTax = 45;
            fuelCostPer100km = 6.50;
            fuelTypeLabel = 'Plug-in Hybridi';
        } else if (isElectric) {
            basicTax = 65;
            powerSourceTax = 120;
            fuelCostPer100km = 2.70;
            fuelTypeLabel = 'Täyssähkö';
        } else if (isDiesel) {
            basicTax = 220;
            powerSourceTax = 460;
            fuelCostPer100km = 9.70;
            fuelTypeLabel = 'Diesel';
        } else if (isHybrid) {
            basicTax = 135;
            powerSourceTax = 0;
            fuelCostPer100km = 8.40;
            fuelTypeLabel = 'Hybridi';
        }

        const totalTaxAnnual = basicTax + powerSourceTax;
        const annualKm = 18000;
        const annualFuelCost = Math.round((fuelCostPer100km / 100) * annualKm);

        return {
            fuelTypeLabel,
            basicTax,
            powerSourceTax,
            totalTaxAnnual,
            annualAjoneuvovero: totalTaxAnnual,
            fuelCostPer100km: +fuelCostPer100km.toFixed(2),
            annualFuelCost,
            annualTotalOperating: totalTaxAnnual + annualFuelCost
        };
    }

    function calculateVehicleDepreciation(currentPrice, year, mileage) {
        if (!currentPrice || currentPrice <= 0) return null;
        const nowYear = new Date().getFullYear();
        const carYear = (year && year >= 1990 && year <= nowYear + 1) ? year : (nowYear - 2);
        const carMileage = (mileage !== null && mileage !== undefined && Number.isFinite(mileage) && mileage >= 0) ? mileage : Math.max(5000, (nowYear - carYear) * 18000);
        const carAge = Math.max(0, nowYear - carYear);

        const cumFactors = [1.0, 0.84, 0.722, 0.636, 0.566, 0.509, 0.463, 0.424, 0.390, 0.360];
        const ageFactor = carAge < cumFactors.length ? cumFactors[carAge] : Math.max(0.18, 0.36 * Math.pow(0.92, carAge - 9));

        const estimatedNewPrice = Math.round(currentPrice / ageFactor);
        const startYear = Math.min(carYear, nowYear);
        const endYear = Math.max(nowYear + 4, carYear + 5);
        const points = [];

        for (let y = startYear; y <= endYear; y++) {
            const pointAge = y - carYear;
            let ptPrice;
            if (y === nowYear) {
                ptPrice = currentPrice;
            } else if (pointAge <= 0) {
                ptPrice = estimatedNewPrice;
            } else {
                const f = pointAge < cumFactors.length ? cumFactors[pointAge] : Math.max(0.15, 0.36 * Math.pow(0.92, pointAge - 9));
                ptPrice = Math.round(estimatedNewPrice * f);
            }

            const ptMileage = (y === nowYear)
                ? carMileage
                : Math.max(0, carMileage + (y - nowYear) * 18000);

            points.push({
                year: y,
                age: pointAge,
                price: ptPrice,
                mileage: ptMileage,
                isCurrent: (y === nowYear)
            });
        }

        const nextPt = points.find(p => p.year === nowYear + 1);
        const annualDepreciation = nextPt ? Math.max(400, currentPrice - nextPt.price) : Math.round(currentPrice * 0.12);
        const monthlyDepreciation = Math.round(annualDepreciation / 12);
        const perKmDepreciation = +(annualDepreciation / 18000).toFixed(2);
        const savingsVsNew = Math.max(0, estimatedNewPrice - currentPrice);
        const savingsVsNewPct = Math.round((savingsVsNew / estimatedNewPrice) * 100);

        return {
            estimatedNewPrice,
            annualDepreciation,
            monthlyDepreciation,
            perKmDepreciation,
            savingsVsNew,
            savingsVsNewPct,
            points,
            trajectory: points,
            carYear,
            carMileage,
            carAge,
            nowYear
        };
    }

    function detectAndExtractVehicleData(info, doc, currentPrice) {
        const documentRef = doc || (typeof document !== 'undefined' ? document : null);
        if (!documentRef) return null;

        const rawTitle = info?.name || documentRef.title || '';
        const currentStore = detectCurrentStore();
        const isVehicleContext = Boolean(currentStore?.categoryHint === 'vehicles') ||
            (info?.category === 'vehicles') ||
            detectProductCategory(rawTitle, currentStore) === 'vehicles';

        if (!isVehicleContext) return null;

        const vData = {
            isVehicle: true,
            brand: info?.brand || null,
            model: null,
            makeModel: null,
            regPlate: null,
            mileage: null,
            year: null,
            engine: null,
            transmission: null,
            driveType: null,
            fuel: null,
            power: null,
            bodyType: null,
            vin: null,
            seller: null,
            depreciation: null
        };

        // 1. JSON-LD Schema
        const jsonLdScripts = documentRef.querySelectorAll('script[type="application/ld+json"]');
        for (const sc of jsonLdScripts) {
            try {
                const raw = JSON.parse(sc.textContent);
                const queue = Array.isArray(raw) ? [...raw] : [raw];
                while (queue.length > 0) {
                    const item = queue.shift();
                    if (!item || typeof item !== 'object') continue;
                    if (Array.isArray(item['@graph'])) queue.push(...item['@graph']);

                    const type = item['@type'];
                    const isCar = type === 'Car' || type === 'Vehicle' || (Array.isArray(type) && (type.includes('Car') || type.includes('Vehicle')));
                    if (isCar || item.vehicleModelDate || item.mileageFromOdometer) {
                        if (item.brand) {
                            vData.brand = typeof item.brand === 'string' ? item.brand : (item.brand.name || vData.brand);
                        }
                        if (item.model) {
                            vData.model = typeof item.model === 'string' ? item.model : (item.model.name || vData.model);
                        }
                        if (item.vehicleModelDate) {
                            const y = parseInt(item.vehicleModelDate, 10);
                            if (y >= 1990 && y <= 2035) vData.year = y;
                        }
                        if (item.mileageFromOdometer) {
                            const m = parseInt(item.mileageFromOdometer.value ?? item.mileageFromOdometer, 10);
                            if (Number.isFinite(m) && m >= 0) vData.mileage = m;
                        }
                        if (item.fuelType && !vData.fuel) {
                            vData.fuel = typeof item.fuelType === 'string' ? item.fuelType.trim() : (item.fuelType.name || vData.fuel);
                        }
                        if (item.vehicleIdentificationNumber) {
                            vData.vin = String(item.vehicleIdentificationNumber).trim();
                        }
                        if (item.offers?.seller?.name) {
                            vData.seller = String(item.offers.seller.name).trim();
                        }
                    }
                }
            } catch (_) {}
        }

        // 2. DOM Box Extraction (Nettiauto .vehicle-info-box, Kamux, Saka, K-Auto, Hedin)
        const infoBoxes = documentRef.querySelectorAll('.vehicle-info-box, .car-spec-box, .technical-information .grid-x, dl, tr');
        for (const box of infoBoxes) {
            const keyEl = box.querySelector('.vehicle-info-box__vehicle-info, dt, th, .spec-label, .car-details__label');
            const valEl = box.querySelector('.vehicle-info-box__vehicle-det, dd, td, .spec-value, .car-details__value');
            if (!keyEl || !valEl) continue;
            const key = keyEl.textContent.trim().toLowerCase();
            const val = valEl.textContent.replace(/\s+/g, ' ').trim();

            if (/rekisterinumero|rekisteritunnus|rek\.?\s*nro/i.test(key) && !vData.regPlate) {
                const m = val.match(/\b([A-ZÅÄÖ]{2,3}-\d{1,3})\b/);
                if (m) vData.regPlate = m[1].toUpperCase();
            } else if (/mittarilukema|ajomäärä|ajettu/i.test(key) && !vData.mileage) {
                const m = val.replace(/\s+/g, '').match(/(\d+)(?:km)?/i);
                if (m) vData.mileage = parseInt(m[1], 10);
            } else if (/vuosimalli|mallivuosi/i.test(key) && !vData.year) {
                const m = val.match(/\b(19\d{2}|20\d{2})\b/);
                if (m) vData.year = parseInt(m[1], 10);
            } else if (/moottori/i.test(key) && !vData.engine) {
                vData.engine = val;
            } else if (/vaihteisto/i.test(key) && !vData.transmission) {
                vData.transmission = val;
            } else if (/vetotapa/i.test(key) && !vData.driveType) {
                vData.driveType = val;
            } else if (/käyttövoima|polttoaine/i.test(key) && !vData.fuel) {
                vData.fuel = val;
            } else if (/teho/i.test(key) && !vData.power) {
                vData.power = val;
            } else if (/korimalli|auton\s*tyyppi/i.test(key) && !vData.bodyType) {
                vData.bodyType = val;
            }
        }

        // 3. Fallbacks from body text / title
        const rootText = (documentRef.querySelector('main') || documentRef.body)?.innerText || '';
        if (!vData.regPlate) {
            const plateMatch = rootText.match(/(?:Rekisterinumero|Rekisteritunnus|Rek\.?\s*nro)\s*[:\n\t ]+([A-ZÅÄÖ]{2,3}-\d{1,3})\b/i);
            if (plateMatch) vData.regPlate = plateMatch[1].toUpperCase();
        }
        if (!vData.mileage) {
            const kmMatch = rootText.match(/(?:Mittarilukema|Ajettu)\s*[:\n\t ]+([\d\s]+)\s*km/i);
            if (kmMatch) {
                const num = parseInt(kmMatch[1].replace(/\s+/g, ''), 10);
                if (num > 0) vData.mileage = num;
            }
        }
        if (!vData.year) {
            const yrMatch = rawTitle.match(/\b(20\d{2}|19\d{2})\b/);
            if (yrMatch) vData.year = parseInt(yrMatch[1], 10);
        }
        if (!vData.transmission) {
            if (/\b(Automaatti|Automaattivaihteisto|DSG|DCT|S\s*tronic|Geartronic)\b/i.test(rawTitle + ' ' + rootText)) {
                vData.transmission = 'Automaatti';
            } else if (/\b(Manuaali|Käsivalintainen)\b/i.test(rawTitle + ' ' + rootText)) {
                vData.transmission = 'Manuaali';
            }
        }
        if (!vData.driveType) {
            if (/\b(Neliveto|4WD|AWD|4x4|quattro|4Motion|xDrive|4Matic)\b/i.test(rawTitle + ' ' + rootText)) {
                vData.driveType = 'Neliveto';
            } else if (/\b(Etuveto|FWD)\b/i.test(rawTitle + ' ' + rootText)) {
                vData.driveType = 'Etuveto';
            } else if (/\b(Takaveto|RWD)\b/i.test(rawTitle + ' ' + rootText)) {
                vData.driveType = 'Takaveto';
            }
        }

        const concise = extractConciseVehicleQuery(rawTitle, vData.brand, vData.model);
        vData.brand = concise.brand || vData.brand;
        vData.model = concise.model || vData.model;
        vData.makeModel = concise.makeModel || (vData.brand && vData.model ? `${vData.brand} ${vData.model}` : rawTitle);

        const priceToUse = currentPrice || info?.currentPrice || info?.schemaPrice;
        if (priceToUse && priceToUse > 0) {
            vData.depreciation = calculateVehicleDepreciation(priceToUse, vData.year, vData.mileage);
        }

        return vData;
    }

    function buildVehicleDepreciationChartHtml(vData, currentPrice, theme, lang = 'fi') {
        const dep = vData?.depreciation || calculateVehicleDepreciation(currentPrice, vData?.year, vData?.mileage);
        if (!dep || !dep.points || dep.points.length < 2) {
            return `
                <div class="ufhpc-empty">
                    ${UI_ICONS.chart} ${lang === 'en' ? 'No vehicle depreciation data available.' : 'Ajoneuvon arvonalenematietoja ei saatavilla.'}
                </div>
            `;
        }

        const pts = dep.points;
        const width = 308;
        const height = 118;
        const padLeft = 14;
        const padRight = 14;
        const padTop = 18;
        const padBottom = 22;
        const plotW = width - padLeft - padRight;
        const plotH = height - padTop - padBottom;

        const prices = pts.map(p => p.price);
        const minPrice = Math.min(...prices) * 0.94;
        const maxPrice = Math.max(...prices) * 1.05;
        const span = Math.max(1, maxPrice - minPrice);

        const coords = pts.map((p, idx) => ({
            x: padLeft + (idx / (pts.length - 1)) * plotW,
            y: padTop + plotH - ((p.price - minPrice) / span) * plotH,
            p
        }));

        const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
        const areaD = `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

        const curCoord = coords.find(c => c.p.isCurrent) || coords[0];

        const svgHtml = `
            <div class="ufhpc-veh-chart-wrap">
                <div class="ufhpc-chart-meta">
                    <span class="ufhpc-chart-title" style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.chart} ${lang === 'en' ? 'Depreciation Curve (5-Yr Trajectory)' : 'Arvonalenemakäyrä (5v ennuste)'}</span>
                    <span class="ufhpc-chart-atl">Uutena: ~${formatEur(dep.estimatedNewPrice, 0)}</span>
                </div>
                <svg viewBox="0 0 ${width} ${height}" class="ufhpc-chart-svg" style="width:100%;height:${height}px;display:block;">
                    <defs>
                        <linearGradient id="ufhpc-veh-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.38"/>
                            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02"/>
                        </linearGradient>
                    </defs>
                    <line x1="${padLeft}" y1="${padTop}" x2="${width - padRight}" y2="${padTop}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 3"/>
                    <line x1="${padLeft}" y1="${padTop + plotH / 2}" x2="${width - padRight}" y2="${padTop + plotH / 2}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
                    <line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="rgba(255,255,255,0.12)"/>
                    <path d="${areaD}" fill="url(#ufhpc-veh-grad)"/>
                    <path d="${pathD}" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    ${coords.map(c => `
                        ${c.p.isCurrent ? `
                            <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="8" fill="none" stroke="#10b981" stroke-width="1.5" stroke-opacity="0.55"/>
                            <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
                            <text x="${c.x.toFixed(1)}" y="${(c.y - 8).toFixed(1)}" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">${formatEur(c.p.price, 0)}</text>
                        ` : `
                            <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
                        `}
                        <text x="${c.x.toFixed(1)}" y="${(height - 6).toFixed(1)}" text-anchor="middle" fill="${c.p.isCurrent ? '#34d399' : '#94a3b8'}" font-size="9" font-weight="${c.p.isCurrent ? '700' : '500'}">${c.p.year}</text>
                    `).join('')}
                </svg>
            </div>
        `;

        const statsHtml = `
            <div class="ufhpc-veh-stats-grid">
                <div class="ufhpc-veh-stat">
                    <div class="ufhpc-veh-stat-label">${lang === 'en' ? 'Depreciation/yr' : 'Arvonalenema/v'}</div>
                    <div class="ufhpc-veh-stat-value">~${formatEur(dep.annualDepreciation, 0)}</div>
                    <div class="ufhpc-veh-stat-sub">~${formatEur(dep.monthlyDepreciation, 0)} / kk</div>
                </div>
                <div class="ufhpc-veh-stat">
                    <div class="ufhpc-veh-stat-label">${lang === 'en' ? 'Est. New Price' : 'Arvio uushinnasta'}</div>
                    <div class="ufhpc-veh-stat-value">~${formatEur(dep.estimatedNewPrice, 0)}</div>
                    <div class="ufhpc-veh-stat-sub">-${dep.savingsVsNewPct}% vs. uusi</div>
                </div>
                <div class="ufhpc-veh-stat">
                    <div class="ufhpc-veh-stat-label">${lang === 'en' ? 'Cost per km' : 'Arvonalenema/km'}</div>
                    <div class="ufhpc-veh-stat-value">~${dep.perKmDepreciation.toFixed(2)} €/km</div>
                    <div class="ufhpc-veh-stat-sub">18 tkm / vuosi</div>
                </div>
            </div>
        `;

        const tableHtml = `
            <div class="ufhpc-veh-table">
                <div class="ufhpc-veh-table-head">
                    <span>${lang === 'en' ? 'Year' : 'Vuosi'}</span>
                    <span>${lang === 'en' ? 'Mileage' : 'Mittarilukema'}</span>
                    <span>${lang === 'en' ? 'Est. Value' : 'Arviohinta'}</span>
                    <span>${lang === 'en' ? 'Trajectory' : 'Kehitys'}</span>
                </div>
                ${pts.map(p => {
                    let deltaLabel;
                    if (p.isCurrent) {
                        deltaLabel = lang === 'en' ? 'This Car' : 'Tämä auto';
                    } else if (p.year === dep.carYear) {
                        deltaLabel = lang === 'en' ? 'As New' : 'Uutena';
                    } else if (p.year < dep.nowYear) {
                        deltaLabel = `+${formatEur(Math.max(0, p.price - currentPrice), 0)}`;
                    } else {
                        deltaLabel = `-${formatEur(Math.max(0, currentPrice - p.price), 0)}`;
                    }
                    return `
                    <div class="ufhpc-veh-table-row ${p.isCurrent ? 'is-current' : ''}">
                        <span class="ufhpc-veh-yr">${p.year} ${p.isCurrent ? (lang === 'en' ? '(Now)' : '(Nyt)') : ''}</span>
                        <span>${p.mileage !== null && p.mileage !== undefined ? formatKm(p.mileage) : '—'}</span>
                        <span class="ufhpc-veh-val">${formatEur(p.price, 0)}</span>
                        <span class="ufhpc-veh-delta ${p.year > dep.nowYear ? 'is-loss' : ''}">
                            ${deltaLabel}
                        </span>
                    </div>
                `;
                }).join('')}
            </div>
        `;

        return `
            ${svgHtml}
            ${statsHtml}
            ${tableHtml}
        `;
    }

    // =========================================================================
    // PC BUILD & HARDWARE COMPONENT BUNDLE DECONSTRUCTION ENGINE
    // =========================================================================
    function classifyComponentRole(name, explicitKey = '') {
        const normKey = (explicitKey || '').toLowerCase();
        if (/prosessorijäähdyt|prosessorij&auml;&auml;hdyt|jäähdytys|j&auml;&auml;hdytys|cooler|cooling|processor\s+cooling|aio|nestejäähdytys|vesijäähdytys/i.test(normKey)) return { roleKey: 'cooler', roleLabel: 'Jäähdytys', roleIcon: '❄️' };
        if (/prosessori|cpu|suoritti|suoritin|processor/i.test(normKey)) return { roleKey: 'cpu', roleLabel: 'Prosessori', roleIcon: '⚡' };
        if (/emolevy|motherboard|mainboard|piirisarja|chipset/i.test(normKey)) return { roleKey: 'mobo', roleLabel: 'Emolevy', roleIcon: '🔲' };
        if (/näytönohjai|n&auml;yt&ouml;nohjai|gpu|grafiikka|video\s*card|graphics/i.test(normKey)) return { roleKey: 'gpu', roleLabel: 'Näytönohjain', roleIcon: '🎮' };
        if (/massamuisti|tallennustila|kovalevy|kiintolevy|ssd|hard\s*drive|tallennus|storage/i.test(normKey)) return { roleKey: 'storage', roleLabel: 'Massamuisti', roleIcon: '💾' };
        if (/keskusmuisti|\bmuisti\b|ram|memory/i.test(normKey)) return { roleKey: 'ram', roleLabel: 'Keskusmuisti', roleIcon: '🧠' };
        if (/kotelo|chassis|case/i.test(normKey)) return { roleKey: 'case', roleLabel: 'Kotelo', roleIcon: '📦' };
        if (/virtaläh|virtal&auml;h|psu|power\s*supply/i.test(normKey)) return { roleKey: 'psu', roleLabel: 'Virtalähde', roleIcon: '🔌' };
        if (/käyttöjärjestelmä|k&auml;ytt&ouml;j&auml;rjestelm&auml;|operating\s+system|\bos\b/i.test(normKey)) return { roleKey: 'os', roleLabel: 'Käyttöjärjestelmä', roleIcon: '🪟' };

        const n = (name || '').toLowerCase();
        if (/\b(?:(?:amd\s+)?ryzen\s*(?:threadripper\s+)?[3579]?|(?:intel\s+)?core\s*(?:ultra\s*)?[3579]|core\s*i[3579]|intel\s*core|ultra\s*[579]|\d{4,5}x3d|\d{4,5}[kxf]|threadripper)\b/i.test(n) && !/\b(?:cooler|cooling|jäähdyt)\b/i.test(n)) {
            return { roleKey: 'cpu', roleLabel: 'Prosessori', roleIcon: '⚡' };
        }
        if (/\b(?:emolevy|motherboard|b850|x870|b650|z890|z790|b760|a620|am5|lga\d{3,4}|atx-emolevy|trx50)\b/i.test(n)) {
            return { roleKey: 'mobo', roleLabel: 'Emolevy', roleIcon: '🔲' };
        }
        if (/\b(?:rtx\s*\d{4}|geforce|radeon|rx\s*\d{4}|intel\s*arc|\barc\s*[ab]\d{3}\b|näytönohjain|gddr\d)\b/i.test(n)) {
            return { roleKey: 'gpu', roleLabel: 'Näytönohjain', roleIcon: '🎮' };
        }
        if (/\b(?:ddr[45]|keskusmuisti|viper\s*venom|fury\s*beast|vengeance|cl\d{2}|\d+\s*mhz\b|\(\d+\s*x\s*\d+\s*(?:gb|gt)\))/i.test(n)) {
            return { roleKey: 'ram', roleLabel: 'Keskusmuisti', roleIcon: '🧠' };
        }
        if (/\b(?:nvme|m\.2|ssd|pcie\s*[45]\.0|tallennustila|massamuisti|sn850|990\s*pro)\b/i.test(n)) {
            return { roleKey: 'storage', roleLabel: 'Massamuisti', roleIcon: '💾' };
        }
        if (/\b(?:aio|nestejäähdytys|vesijäähdytys|liquid\s*cooling|water\s*cooling|noctua\s*n[hl]|kraken|liquid|jäähdytin)\b/i.test(n)) {
            return { roleKey: 'cooler', roleLabel: 'Jäähdytys', roleIcon: '❄️' };
        }
        if (/\b(?:kotelo|chassis|pure\s*base|north|flux\s*pro|pop\s*air|h[579]\s*flow)\b/i.test(n)) {
            return { roleKey: 'case', roleLabel: 'Kotelo', roleIcon: '📦' };
        }
        if (/\b(?:virtalähde|80\+\s*(?:gold|platinum|bronze|titanium)|\d{3,4}\s*w\b|pcie\s*5\.0\s*ready)\b/i.test(n)) {
            return { roleKey: 'psu', roleLabel: 'Virtalähde', roleIcon: '🔌' };
        }
        if (/\b(?:windows\s*1[01]|käyttöjärjestelmä|linux\s+bazzite)\b/i.test(n)) {
            return { roleKey: 'os', roleLabel: 'Käyttöjärjestelmä', roleIcon: '🪟' };
        }

        return { roleKey: 'part', roleLabel: 'Komponentti', roleIcon: '🧩' };
    }

    function cleanComponentQuery(rawName, roleKey = '') {
        const raw = String(rawName || '');
        let s = raw
            .replace(/[®™]/g, '')
            .replace(/^[0-9.]+\s*-\s*/, '')
            .replace(/,\s*(?:ATX-emolevy|mATX-emolevy|Mini-ITX-emolevy|emolevy|musta|valkoinen|WOF|bulk|box)\b/gi, '')
            .replace(/\b(?:4\.7\s*GHz|8-Core|16-Core|24-Core|32-core|1\.\d+V)\b/gi, '')
            .replace(/\b(?:AM5|LGA\d{3,4})\b/gi, '')
            .replace(/\s*-?\s*piirisarjaan\s+(?:pohjautuva|perustuva)\b/gi, '')
            .replace(/\s*-?\s*piirisarja\b/gi, '')
            .replace(/\s*-?\s*(?:AIO-)?(?:neste|vesi|ilma)?jäähdyt(?:ys|in)(?:ratkaisu)?\b/gi, '')
            .replace(/\s*-?\s*(?:näytönohjain|grafiikkakortti|näytönohjainkortti|graphics\s*cards?|video\s*card)\b/gi, '')
            .replace(/\s*-?\s*prosessori\b/gi, '')
            .replace(/\s*-?\s*processor\b/gi, '')
            .replace(/\s*-?\s*käyttöjärjestelmä\b/gi, '')
            .replace(/\s*-?\s*operating\s+system\b/gi, '')
            .replace(/\s*-?\s*(?:virtalähde|power\s+supply)\b/gi, '')
            .replace(/\s+/g, ' ')
            .trim();

        if (roleKey === 'cpu') {
            const cpuMatch = s.match(/(?:(?:AMD\s+)?Ryzen\s+(?:Thread[Rr]ipper\s+)?(?:\d+\s+)?[0-9A-Z]+|(?:Intel\s+)?Core\s+(?:Ultra\s+[3579]\s+[0-9A-Z]+|[3579]\s+[0-9A-Z]+|i[3579][-\s][0-9A-Z]+|[0-9A-Z-]+)|i[3579][-\s][0-9A-Z]+)/i);
            if (cpuMatch) return cpuMatch[0].trim();
        }
        if (roleKey === 'mobo') {
            const mClean = s
                .replace(/,\s*(?=AMD|Intel|[A-Z0-9])/i, ' ')
                .replace(/\s*-?\s*emolevy\b/gi, '')
                .replace(/\s+/g, ' ')
                .trim();
            const brandMatch = mClean.match(/\b(ASUS|MSI|Gigabyte|ASRock|NZXT)\b/i);
            const chipsetMatch = mClean.match(/\b(?:AMD\s+|Intel\s+)?(X870E?|B850|B650E?|A620|X670E?|Z890|Z790|B760|H610|B550|A520|TRX50)\b/i);
            const fullModelMatch = mClean.match(/([A-Z0-9\s-]+\b(?:X870E?|B850|B650E?|A620|X670E?|Z890|Z790|B760|H610|B550|TRX50)[A-Z0-9\s-]*)/i);

            // If it's a specific named board model (e.g. ASUS TUF GAMING B650-PLUS WIFI)
            if (fullModelMatch && fullModelMatch[1].trim().length > 18) {
                return fullModelMatch[1].replace(/,\s*.*$/, '').trim();
            }
            // If it's a generic chipset spec (e.g. ASUS, AMD B650 or GIGABYTE, AMD X870)
            if (brandMatch && chipsetMatch) {
                const hasAmd = /\bAMD\b/i.test(mClean);
                const hasIntel = /\bIntel\b/i.test(mClean);
                const vendor = hasAmd ? 'AMD ' : (hasIntel ? 'Intel ' : '');
                return `${brandMatch[0]} ${vendor}${chipsetMatch[1]}`.replace(/\s+/g, ' ').trim();
            }
            if (fullModelMatch) {
                return fullModelMatch[1].replace(/,\s*.*$/, '').trim();
            }
            return mClean;
        }
        if (roleKey === 'ram') {
            const capMatch = raw.match(/(\d+\s*(?:GB|Gt)|\d+\s*x\s*\d+\s*(?:GB|Gt))/i);
            const ddrMatch = raw.match(/DDR[45]\s*\d{4}\s*MHz/i);
            const brandMatch = raw.match(/\b(Patriot|Kingston|Corsair|G\.Skill|Crucial|TeamGroup)\b/i);
            const seriesMatch = raw.match(/\b(Viper\s*Venom|Fury\s*Beast|Fury\s*Renegade|Vengeance|Trident\s*Z\d?|Ripjaws|T-Force|Dominator)\b/i);
            const clMatch = raw.match(/\bCL\d{2}\b/i);
            if (capMatch && ddrMatch) {
                const capStr = capMatch[1].replace(/Gt/i, 'GB').replace(/\s+/g, '');
                const ddrStr = ddrMatch[0].replace(/\s+/g, ' ');
                return `${brandMatch ? brandMatch[0] + ' ' : ''}${seriesMatch ? seriesMatch[0] + ' ' : ''}${capStr} ${ddrStr}${clMatch ? ' ' + clMatch[0] : ''}`.trim();
            } else if (capMatch) {
                const capStr = capMatch[1].replace(/Gt/i, 'GB').replace(/\s+/g, '');
                const ddrType = raw.match(/DDR[45]/i);
                return `${brandMatch ? brandMatch[0] + ' ' : ''}${capStr} ${ddrType ? ddrType[0].toUpperCase() + ' ' : ''}RAM`.trim();
            }
        }
        if (roleKey === 'gpu') {
            const gpuMatch = s.match(/(?:ASUS(?:\s+TUF(?:\s+Gaming)?)?|MSI|Gigabyte|Palit|Zotac|PNY|Sapphire|PowerColor|XFX)?\s*(?:(?:NVIDIA\s+)?GeForce\s+|GeForce\s+|(?:AMD\s+)?Radeon\s+|Radeon\s+)?(RTX\s*\d{4}(?:\s*Ti|\s*Super)?|RX\s*\d{4}(?:\s*XTX|\s*XT)?|Arc\s*[AB]\d{3})[A-Z0-9\s-]*/i) ||
                             s.match(/(?:Intel\s+)?Arc\s+[AB]\d{3}/i);
            if (gpuMatch) {
                return gpuMatch[0].replace(/,\s*.*$/, '').replace(/\s*\d+\s*(?:GB|Gt|GDDR\d+)\b.*$/i, '').replace(/\s*-\s*[a-zäöå]+$/i, '').trim();
            }
        }
        if (roleKey === 'storage') {
            const capMatch = raw.match(/(\d+(?:\.\d+)?)\s*(TB|GB|Tt|Gt)\b/i);
            const m2Match = /\bM\.?2\b/i.test(raw);
            const nvmeMatch = /\bNVMe\b/i.test(raw);
            const brandMatch = raw.match(/\b(Samsung|Western\s*Digital|WD|Crucial|Kingston|Corsair|Seagate)\b/i);
            if (capMatch) {
                let unit = capMatch[2].toUpperCase().replace('TT', 'TB').replace('GT', 'GB');
                let capVal = capMatch[1];
                if ((capVal === '1000' || capVal === '1024') && unit === 'GB') {
                    capVal = '1';
                    unit = 'TB';
                } else if ((capVal === '2000' || capVal === '2048') && unit === 'GB') {
                    capVal = '2';
                    unit = 'TB';
                }
                return `${brandMatch ? brandMatch[0] + ' ' : ''}${capVal}${unit} ${m2Match ? 'M.2 ' : ''}${nvmeMatch ? 'NVMe ' : ''}SSD`.trim();
            }
        }
        if (roleKey === 'cooler') {
            const brandMatch = raw.match(/\b(Phanteks|Noctua|Corsair|NZXT|Arctic|DeepCool|be\s*quiet!?|Thermalright|Lian\s*Li|ASUS|MSI|EKWB|Cooler\s*Master|Fractal\s*Design|Endorfy|Valkyrie|Montech|Jonsbo|ID-Cooling|SilverStone|Enermax)\b/i);
            const modelCodeMatch = raw.match(/\b([0-9]{2,3}[A-Z0-9-]{2,}|[A-Z0-9]{2,}-[A-Z0-9-]{2,}|LiqTech\s*[A-Z0-9\s-]+|PRIME\s*LC\s*\d{3})\b/i);
            const aioMatch = raw.match(/(\d{3})\s*mm\b/i);

            let cClean = raw
                .replace(/,\s*\d{3}\s*mm.*$/i, '')
                .replace(/\s*-?\s*(?:AIO-)?(?:neste|vesi|ilma)?jäähdyt(?:ys|in)(?:ratkaisu)?\b.*$/i, '')
                .replace(/\s*-?\s*(?:water|liquid|air)?\s*cooling\b.*$/i, '')
                .replace(/,\s*(?:musta|valkoinen|black|white)\b.*$/i, '')
                .trim();

            if (cClean && cClean.length >= 6) {
                return cClean;
            }
            if (brandMatch && modelCodeMatch) {
                return `${brandMatch[0]} ${modelCodeMatch[1]}`.trim();
            } else if (brandMatch && aioMatch) {
                return `${brandMatch[0]} ${aioMatch[1]}mm AIO`.trim();
            }
        }
        if (roleKey === 'case') {
            const brandMatch = raw.match(/\b(Antec|Lian\s*Li|Fractal\s*Design|Corsair|NZXT|Phanteks|Montech|Cooler\s*Master|be\s*quiet!?)\b/i);
            const modelMatch = raw.match(/\b(FLUX\s*PRO|North(?:\s*XL)?|Torrent|O11\s*Dynamic|H[579]\s*Flow|4000D|5000D|Pop\s*Air)\b/i);
            if (brandMatch && modelMatch) {
                return `${brandMatch[0]} ${modelMatch[1]}`.trim();
            }
        }
        if (roleKey === 'psu') {
            const wattMatch = raw.match(/(\d{3,4})\s*W\b/i) || raw.match(/\b(\d{3,4})\b/);
            const certMatch = raw.match(/\b(80\s*\+\s*(?:Bronze|Silver|Gold|Platinum|Titanium)|Bronze|Silver|Gold|Platinum|Titanium)\b/i);
            const brandMatch = raw.match(/\b(Corsair|Seasonic|be\s*quiet!?|ASUS|EVGA|MSI|Thermalright|Cooler\s*Master|Kolink|DeepCool|Phanteks)\b/i);
            if (wattMatch) {
                return `${brandMatch ? brandMatch[0] + ' ' : ''}${wattMatch[1]}W${certMatch ? ' ' + certMatch[0].replace(/\s+/g, ' ') : ''}`.trim();
            }
        }
        if (roleKey === 'os') {
            if (/windows\s*11\s*pro/i.test(raw)) return 'Windows 11 Pro';
            if (/windows\s*11\s*home/i.test(raw)) return 'Windows 11 Home';
            if (/windows\s*11/i.test(raw)) return 'Windows 11';
            if (/linux\s*bazzite/i.test(raw)) return 'Linux Bazzite';
        }

        return extractConciseModelQuery(s) || s;
    }

    function detectAndExtractBundleData(info, doc, currentPrice, rawHtml = '') {
        const rawTitle = (info?.name || (doc && doc.title ? doc.title : '') || '').trim();
        const title = rawTitle.toLowerCase();
        const bodyText = (doc ? ((doc.querySelector && (doc.querySelector('main') || doc.body)?.innerText) || (doc.body ? (doc.body.innerText || doc.body.textContent) : (typeof doc === 'string' ? doc : ''))) : (typeof rawHtml === 'string' ? rawHtml : '')) || '';
        const bodyHtml = (rawHtml || (doc ? ((doc.querySelector && (doc.querySelector('main') || doc.body)?.innerHTML) || (doc.body ? doc.body.innerHTML : (typeof doc === 'string' ? doc : ''))) : '')) || '';

        const isBundleTitle = /(?:-tuotepaketti|\btuotepaketti\b|\bbundle\b|\bpäivityspaketti\b|\bupgrade kit\b|\bkomponenttipaketti\b)/i.test(title) ||
            /\b\+\s*(?:\d{4,5}x3d|\d{4,5}[kxf]|ddr[45]|rtx\s*\d{4})/i.test(title);

        const isPcTitle = /(?:pelitietokone|pöytätietokone|konepaketti|pöytäkone|pelipöytäkone|gaming pc|gaming desktop|desktop tower|pelikone|tietokonekonepaketti|gaming computer|desktop computer)/i.test(title);

        // Non-Desktop Device Shield: Smartphones, tablets, laptops, watches, consoles, handhelds & appliances must NEVER be deconstructed into desktop PC parts!
        const nonDesktopTitleRx = /\b(?:älypuhelin|matkapuhelin|puhelin|smartphone|iphone|galaxy\s*(?:s\d|a\d|z\b|fold|flip|xcover|m\d)|google\s*pixel|pixel\s*\d|oneplus\s*(?:\d|nord|open)|xiaomi\s*\d|redmi|poco\s*[xfmc]|honor\s*(?:magic|\d{2,3})|motorola|moto\s*[ge]|razr|nothing\s*phone|cmf\s*phone|xperia|nokia\s*[cgx\d]|fairphone|rog\s*phone|zenfone|oppo\s*(?:find|reno|a\d)|vivo\s*[xv]|realme|tabletti|tablet|ipad|galaxy\s*tab|lenovo\s*tab|xiaomi\s*pad|oneplus\s*pad|surface\s*(?:go|pro|laptop)|kannettava|pelikannettava|laptop|notebook|ultrabook|chromebook|macbook|thinkpad|ideapad|zenbook|vivobook|expertbook|elitebook|probook|pavilion|omnibook|spectre|zephyrus|rog\s*flow|rog\s*strix\s*(?:g\d|scar)|tuf\s*gaming\s*[af]\d|legion\s*(?:slim|pro\s*[57]|[579]i?\b)|loq\s*\d|nitro\s*[v5]|predator\s*(?:helios|triton)|swift\s*(?:go|\d)|aspire\s*\d|katana\s*\d|cyborg\s*\d|stealth\s*\d|victus\s*\d|omen\s*(?:1[4-8]|transcend)|dell\s*xps|inspiron|latitude|vostro|alienware\s*[mx]\d|razer\s*blade|älykello|urheilukello|smartwatch|apple\s*watch|galaxy\s*watch|pixel\s*watch|steam\s*deck|rog\s*ally|legion\s*go|playstation\s*\d|ps[45]\b|xbox\s*(?:series|one)|nintendo\s*switch|kuulokkeet|airpods|televisio|monitori|järjestelmäkamera|peilitön|kompaktikamera|kamerarunko|objektiivi|mirrorless|camera|lens|vaatehöyrystin|pölynimuri|robotti-imuri|kahvinkeitin|pesukone|jääkaappi)\b/i;
        const pagePath = (typeof location !== 'undefined' && location.pathname) ? location.pathname.toLowerCase() : '';
        const isNonDesktopPath = /\/(?:puhelimet|alypuhelimet|matkapuhelimet|phones|smartphones|kannettavat|pelikannettavat|laptops|tabletit|tablets|alykellot|smartwatches|kuulokkeet|pelikonsolit|kamerat|objektiivit|cameras|lenses)\b/i.test(pagePath);
        const hasLaptopScreenInTitle = !isPcTitle && /(?:^|\s)1[1-8](?:[.,]\d)?\s*(?:"|''|”|tuuma)/i.test(title);
        const isExplicitHardwarePlusBundle = isBundleTitle && /\+/.test(title) && /\b(?:emolevy|motherboard|ryzen|core|ddr[45]|rtx|radeon|b\d{3}|x\d{3}|z\d{3})\b/i.test(title);

        if (!isExplicitHardwarePlusBundle && (nonDesktopTitleRx.test(title) || isNonDesktopPath || hasLaptopScreenInTitle)) {
            return null;
        }

        // Only match explicit component-bundle headings (NEVER plain "Paketti sisältää" = "What's in the box" on phones/appliances!)
        const hasBundleHeading = /<(?:h[1-6]|strong|b|p|div)[^>]*>(?:Tuotepaketti|Komponenttipaketti|Päivityspaketti)\s+(?:sisältää|sis&auml;lt&auml;&auml;)/i.test(bodyHtml);
        const hasPcSpecHeading = /pelitietokoneen\s+tekniset\s+tiedot|kokoonpanon\s+tiedot/i.test(bodyHtml);

        let officialStandaloneTotal = null;
        const standaloneMatch = bodyText.match(/(?:normaalihinta\s+erikseen\s+ostettuna|hinta\s+erikseen\s+ostettuna|erikseen\s+ostettuna)\s*[:\s]*([0-9\s]+(?:[.,][0-9]{2})?)\s*€/i) ||
            bodyHtml.match(/(?:normaalihinta\s+erikseen\s+ostettuna|hinta\s+erikseen\s+ostettuna|erikseen\s+ostettuna)\s*[:\s]*([0-9\s]+(?:[.,][0-9]{2})?)\s*(?:&euro;|€)/i);
        if (standaloneMatch) {
            officialStandaloneTotal = parsePriceNumber(standaloneMatch[1]);
        }

        const isSlashPrebuilt = !hasLaptopScreenInTitle && /\/[0-9]+\s*(?:GB|TB)?\s*\//i.test(title) && /(?:ryzen|core|i[3579]|r[3579])/i.test(title);

        // Standalone Component Guard: If the product is NOT a bundle, NOT a PC title, NOT a slash prebuilt,
        // and has no bundle/PC heading or standalone price, it CANNOT be a bundle or PC build!
        if (!isBundleTitle && !isPcTitle && !hasBundleHeading && !hasPcSpecHeading && !officialStandaloneTotal && !isSlashPrebuilt) {
            return null;
        }

        // Single-Component Shield: If the title itself classifies as a specific standalone hardware role (e.g. RAM, GPU, Mobo, Cooler, Case, PSU, Storage)
        // and the title does NOT claim to be a bundle or PC build, reject bundle/PC extraction immediately!
        if (!isBundleTitle && !isPcTitle && !isSlashPrebuilt) {
            const selfRole = classifyComponentRole(rawTitle, '');
            if (selfRole.roleKey !== 'part') {
                return null;
            }
        }

        const components = [];
        const seenNames = new Set();
        const seenRoles = new Set();

        // Strategy 1: Check for explicit bundle product links in live DOM
        if (doc && typeof doc.querySelectorAll === 'function') {
            const headings = Array.from(doc.querySelectorAll('p, h2, h3, h4, div, strong'));
            for (const h of headings) {
                const txt = (h.textContent || '').trim();
                if (/^(?:tuotepaketti|komponenttipaketti|päivityspaketti)\s+sisältää/i.test(txt) || (isBundleTitle && /^paketti\s+sisältää/i.test(txt))) {
                    const parent = h.parentElement;
                    const nextList = h.nextElementSibling?.tagName === 'UL' ? h.nextElementSibling
                        : (parent ? parent.querySelector('ul') : null);
                    if (nextList) {
                        const links = nextList.querySelectorAll('li a[href], li');
                        links.forEach(li => {
                            const linkEl = li.tagName === 'A' ? li : li.querySelector('a[href]');
                            const rawName = (linkEl ? linkEl.textContent : li.textContent || '').trim();
                            if (!rawName || rawName.length < 5 || seenNames.has(rawName.toLowerCase())) return;
                            seenNames.add(rawName.toLowerCase());

                            const href = linkEl ? linkEl.getAttribute('href') : null;
                            const fullUrl = href ? (href.startsWith('http') ? href : `${location.origin}${href}`) : null;
                            const pCodeMatch = href ? href.match(/\/Product\/Show\/\d+\/([^/]+)/i) : null;
                            const partNumber = pCodeMatch ? pCodeMatch[1].trim() : null;
                            const role = classifyComponentRole(rawName, '');
                            const cleanQuery = cleanComponentQuery(rawName, role.roleKey);

                            components.push({
                                ...role,
                                name: rawName,
                                cleanQuery,
                                partNumber,
                                url: fullUrl,
                                price: null,
                                storePrice: null,
                                marketLowest: null,
                                cheapestStore: null,
                                hintaUrl: null
                            });
                        });
                        break;
                    }
                }
            }
        }

        // Strategy 1b: Raw HTML regex fallback for bundle lists (headless, test & SSR mode)
        if (components.length === 0 && bodyHtml) {
            const listMatch = bodyHtml.match(/(?:Tuotepaketti|Komponenttipaketti|Päivityspaketti)\s+(?:sis&auml;lt&auml;&auml;|sisältää)[\s\S]{0,120}?<ul>([\s\S]*?)<\/ul>/i) ||
                (isBundleTitle ? bodyHtml.match(/Paketti\s+(?:sis&auml;lt&auml;&auml;|sisältää)[\s\S]{0,120}?<ul>([\s\S]*?)<\/ul>/i) : null);
            if (listMatch) {
                const ulContent = listMatch[1];
                const itemMatches = [...ulContent.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
                itemMatches.forEach(m => {
                    const aMatch = m[1].match(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
                    const rawName = (aMatch ? aMatch[2] : m[1]).replace(/<[^>]+>/g, '').trim();
                    if (!rawName || rawName.length < 5 || seenNames.has(rawName.toLowerCase())) return;
                    seenNames.add(rawName.toLowerCase());

                    const href = aMatch ? aMatch[1] : null;
                    const fullUrl = href ? (href.startsWith('http') ? href : (typeof location !== 'undefined' ? `${location.origin}${href}` : `https://www.jimms.fi${href}`)) : null;
                    const pCodeMatch = href ? href.match(/\/Product\/Show\/\d+\/([^/]+)/i) : null;
                    const partNumber = pCodeMatch ? pCodeMatch[1].trim() : null;
                    const role = classifyComponentRole(rawName, '');
                    const cleanQuery = cleanComponentQuery(rawName, role.roleKey);

                    components.push({
                        ...role,
                        name: rawName,
                        cleanQuery,
                        partNumber,
                        url: fullUrl,
                        price: null,
                        storePrice: null,
                        marketLowest: null,
                        cheapestStore: null,
                        hintaUrl: null
                    });
                });
            }
        }

        // Strategy 2: Check structured technical specs across retailers (Jimm's, Verkkokauppa, Gigantti, Power, Proshop, Datatronic, Multitronic)
        if (components.length === 0) {
            const decodeHtmlEntities = (str) => String(str || '')
                .replace(/\\u003C/gi, '<').replace(/\\u003E/gi, '>').replace(/\\u002F/gi, '/').replace(/\\u0026/gi, '&').replace(/\\"/gi, '"')
                .replace(/&auml;/gi, 'ä').replace(/&ouml;/gi, 'ö').replace(/&aring;/gi, 'å')
                .replace(/&euro;/gi, '€').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"')
                .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(dec));

            let pendingStorageDesc = '';
            let knownStorageCap = '';

            let titleStorageCap = '';
            const titleCapMatch = rawTitle.match(/\b(\d+(?:\.\d+)?)\s*(TB|GB|Tt|Gt)\b/i);
            if (titleCapMatch) {
                let u = titleCapMatch[2].toUpperCase().replace('TT', 'TB').replace('GT', 'GB');
                let v = titleCapMatch[1];
                if (v === '1000' && u === 'GB') { v = '1'; u = 'TB'; }
                else if (v === '2000' && u === 'GB') { v = '2'; u = 'TB'; }
                titleStorageCap = `${v}${u}`;
            } else {
                const slashNum = rawTitle.match(/\/(512|1000|1024|2000|2048)\b/);
                if (slashNum) {
                    if (slashNum[1] === '512') titleStorageCap = '512GB';
                    else if (slashNum[1] === '1000' || slashNum[1] === '1024') titleStorageCap = '1TB';
                    else if (slashNum[1] === '2000' || slashNum[1] === '2048') titleStorageCap = '2TB';
                }
            }

            const isSpecKey = (k) => {
                const norm = decodeHtmlEntities(k).toLowerCase().trim();
                // Reject non-component keys (support/compatibility/dimensions/slots/speeds/interfaces)
                if (/\b(?:support|tuki|yhteensopivuus|compatibility|height|korkeus|length|pituus|width|leveys|max|maximum|maksimi|clearance|bays|paikat|slots|liitännät|connections|ports|portit|interface|liittymä|väylä|nopeus|speed|kellotaajuus|clock|näytönohjainmuisti|graphics\s*memory)\b/i.test(norm)) {
                    return false;
                }
                // Reject compound multi-component headings (e.g. "Muistia ja tallennustilaa")
                let keyRoleCount = 0;
                if (/(?:prosessori|suoritin|cpu)/i.test(norm)) keyRoleCount++;
                if (/(?:näytönohjai|gpu|grafiikka)/i.test(norm)) keyRoleCount++;
                if (/(?:keskusmuisti|\bmuisti\b|ram)/i.test(norm)) keyRoleCount++;
                if (/(?:tallennustila|tallennus|massamuisti|ssd|kiintolevy)/i.test(norm)) keyRoleCount++;
                if (/(?:emolevy|motherboard)/i.test(norm)) keyRoleCount++;
                if (/(?:virtaläh|psu)/i.test(norm)) keyRoleCount++;
                if (keyRoleCount >= 2) return false;

                return /(?:prosessori[a-z]*|prosessorin\b|suoritti[a-z]*|suoritin[a-z]*|cpu\b|processor\b|emolevy[a-z]*|motherboard\b|mainboard\b|piirisarja\b|chipset\b|näytönohjai[a-z]*|n&auml;yt&ouml;nohjai[a-z]*|gpu\b|grafiikka[a-z]*|video\s*card\b|graphics\s*cards?\b|graphics\b|keskusmuisti[a-z]*|\bmuisti\b|ram\b|memory\b|tallennustila[a-z]*|tallennus[a-z]*|massamuisti[a-z]*|kiintolevy[a-z]*|kovalevy[a-z]*|ssd\b|hard\s*drives?\b|storage\b|jäähdytys[a-z]*|j&auml;&auml;hdytys[a-z]*|prosessorijäähdyt[a-z]*|cooler\b|cooling\b|aio\b|kotelo[a-z]*|tietokonekotelo[a-z]*|chassis\b|case\b|virtaläh[a-z]*|virtal&auml;h[a-z]*|psu\b|power\s*supply\b|käyttöjärjestelmä[a-z]*|k&auml;ytt&ouml;j&auml;rjestelm&auml;[a-z]*|operating\s+system\b|\bos\b)/i.test(norm);
            };

            const addCandidate = (rawKey, rawVal) => {
                const cleanKey = decodeHtmlEntities(rawKey).trim();
                let cleanVal = decodeHtmlEntities(rawVal).replace(/<[^>]+>/g, '').trim();
                if (!cleanVal) return;
                // Exclude status words or non-part values
                if (/^(?:kyllä|ei|on|ei ole|-|none|yes|no|sisäinen|valinnainen|integroitu|ei sisällä|no drive included.*)$/i.test(cleanVal)) return;

                // If cleanKey contains a unit in parentheses and cleanVal is purely numeric, attach unit
                if (/^\d+[\s\d]*$/.test(cleanVal)) {
                    const unitMatch = cleanKey.match(/\((GB|TB|Gt|Tt|watt|wattia|W|MHz)\)/i);
                    if (unitMatch) {
                        let u = unitMatch[1].toUpperCase();
                        if (u === 'WATT' || u === 'WATTIA') u = 'W';
                        cleanVal = `${cleanVal.replace(/\s+/g, '')} ${u}`;
                    }
                }

                if (cleanVal.length < 2) return;

                // Filter out storage expansion slots/connectors that don't specify drive capacity
                if (/storage|tallennus|massamuisti/i.test(cleanKey) && !/\b\d+\s*(?:TB|GB|Tt|Gt)\b/i.test(cleanVal) && /\b(?:slots?|connectors?|vapaat?\s*paikat|vapaana)\b/i.test(cleanVal)) {
                    return;
                }

                // Reject multi-component summary prose (e.g. "Muistia, tallennustilaa ja yhteydet. 64GB DDR5, 4TB SSD...")
                if (!cleanKey || !isSpecKey(cleanKey) || /\.\s+[A-Z0-9]/.test(cleanVal)) {
                    if (/\.\s+[A-Z0-9]/.test(cleanVal)) return; // Multiple sentences
                    let roleMentions = 0;
                    if (/\b(?:prosessori|suoritin|cpu|ryzen|core\s*i\d)\b/i.test(cleanVal)) roleMentions++;
                    if (/\b(?:näytönohjain|gpu|rtx|geforce|radeon)\b/i.test(cleanVal)) roleMentions++;
                    if (/\b(?:keskusmuisti|muisti|ram|ddr\d)\b/i.test(cleanVal)) roleMentions++;
                    if (/\b(?:massamuisti|tallennustila|ssd|nvme)\b/i.test(cleanVal)) roleMentions++;
                    if (/\b(?:emolevy|motherboard|x870|b650|z790|b760|am5|lga\d+)\b/i.test(cleanVal)) roleMentions++;
                    if (/\b(?:virtalähde|psu|wattia|80\+\s*(?:gold|platinum|bronze))\b/i.test(cleanVal)) roleMentions++;
                    if (roleMentions >= 2) return; // Multiple components in one prose string!
                }

                const role = classifyComponentRole(cleanVal, cleanKey);
                if (role.roleKey === 'part' && !isSpecKey(cleanKey)) return;

                // Smart Storage handling & deduplication:
                // Prebuilts often split storage across multiple attributes (type: 'Sisäinen SSD-levy', interface: 'M.2 PCIe NVMe', capacity: '1000 GB')
                if (role.roleKey === 'storage') {
                    const valCapMatch = cleanVal.match(/(\d+(?:\.\d+)?)\s*(TB|GB|Tt|Gt)\b/i);
                    const cap = valCapMatch ? valCapMatch[0] : (titleStorageCap || knownStorageCap);

                    if (!valCapMatch) {
                        if (/\b(?:m\.2|nvme|pcie|ssd|hdd)\b/i.test(cleanVal)) {
                            if (!pendingStorageDesc || /\b(?:m\.2|nvme)\b/i.test(cleanVal)) {
                                pendingStorageDesc = cleanVal;
                            }
                        }
                        if (cap) {
                            cleanVal = `${cap} ${cleanVal}`;
                        } else {
                            return; // Do not create naked, unpriceable capacity-less storage cards
                        }
                    } else {
                        knownStorageCap = valCapMatch[0];
                        if (pendingStorageDesc && !/\b(?:m\.2|nvme)\b/i.test(cleanVal)) {
                            cleanVal = `${cleanVal} ${pendingStorageDesc}`;
                        }
                    }

                    const existingStorageIdx = components.findIndex(c => c.roleKey === 'storage');
                    if (existingStorageIdx !== -1) {
                        const existing = components[existingStorageIdx];
                        const existingHasCap = /\b\d+\s*(?:TB|GB|Tt|Gt)\b/i.test(existing.name);
                        const newHasBetterDesc = /\b(?:m\.2|nvme)\b/i.test(cleanVal) && !/\b(?:m\.2|nvme)\b/i.test(existing.name);

                        if (!existingHasCap || newHasBetterDesc) {
                            const newCleanQuery = cleanComponentQuery(cleanVal, 'storage');
                            components[existingStorageIdx] = {
                                ...role,
                                name: cleanVal,
                                cleanQuery: newCleanQuery,
                                url: null,
                                price: null,
                                priceLabel: null
                            };
                            seenNames.add(cleanVal.toLowerCase());
                        }
                        return; // Deduplicate primary storage
                    }
                }

                // Avoid duplicate primary roles (e.g. repeated RAM, Mobo chipset when full Mobo was found)
                if (['cpu', 'mobo', 'gpu', 'cooler', 'case', 'psu', 'os'].includes(role.roleKey)) {
                    if (seenRoles.has(role.roleKey)) return;
                }

                if (seenNames.has(cleanVal.toLowerCase())) return;

                seenNames.add(cleanVal.toLowerCase());
                seenRoles.add(role.roleKey);
                const cleanQuery = cleanComponentQuery(cleanVal, role.roleKey);

                components.push({
                    ...role,
                    name: cleanVal,
                    cleanQuery,
                    url: null,
                    price: null,
                    priceLabel: null
                });
            };

            // 2a. Live DOM parsing if doc is available
            if (doc && typeof doc.querySelectorAll === 'function') {
                // 1. Check dedicated technical specifications section (Jimm's GtG PCs, etc.)
                const specHeadings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6, strong, b');
                for (const h of specHeadings) {
                    const hTxt = (h.textContent || '').trim();
                    if (/^(?:pelitietokoneen\s+tekniset\s+tiedot|tekniset\s+tiedot|kokoonpanon\s+tiedot)$/i.test(hTxt)) {
                        let sibling = h.nextElementSibling;
                        while (sibling && !/^(?:H[1-6])$/i.test(sibling.tagName)) {
                            const innerHtml = sibling.innerHTML || '';
                            if (/<br\s*\/?>/i.test(innerHtml)) {
                                const rawLines = innerHtml.split(/<br\s*\/?>/i);
                                for (const line of rawLines) {
                                    const cleanLine = decodeHtmlEntities(line).replace(/<[^>]+>/g, '').trim();
                                    if (!cleanLine || cleanLine.length < 5 || cleanLine.length > 250) continue;
                                    const colonIdx = cleanLine.indexOf(':');
                                    if (colonIdx !== -1) {
                                        const k = cleanLine.substring(0, colonIdx).trim();
                                        const v = cleanLine.substring(colonIdx + 1).trim();
                                        if (isSpecKey(k)) {
                                            addCandidate(k, v);
                                        }
                                    }
                                }
                            }
                            sibling = sibling.nextElementSibling;
                        }
                    }
                }

                // 2. Check paragraphs with <br> containing key-value specs if still missing specs
                if (components.length < 4) {
                    const paras = doc.querySelectorAll('p, [class*="description" i]');
                    for (const p of paras) {
                        if (p.closest && p.closest('nav, header, footer, [class*="nav" i], [class*="menu" i]')) continue;
                        const innerHtml = p.innerHTML || '';
                        if (/<br\s*\/?>/i.test(innerHtml) && /(?:prosessori|suoritin|näytönohjain|keskusmuisti|massamuisti|virtalähde)/i.test(innerHtml)) {
                            const rawLines = innerHtml.split(/<br\s*\/?>/i);
                            for (const line of rawLines) {
                                const cleanLine = decodeHtmlEntities(line).replace(/<[^>]+>/g, '').trim();
                                if (!cleanLine || cleanLine.length < 5 || cleanLine.length > 250) continue;
                                const colonIdx = cleanLine.indexOf(':');
                                if (colonIdx !== -1) {
                                    const k = cleanLine.substring(0, colonIdx).trim();
                                    const v = cleanLine.substring(colonIdx + 1).trim();
                                    if (isSpecKey(k)) {
                                        addCandidate(k, v);
                                    }
                                }
                            }
                        }
                    }
                }

                // 3. Check Jimm's explicit short description in buy-area (.jim-product-cta-box-shortdescription)
                if (components.length < 4) {
                    const shortDescEl = doc.querySelector('.jim-product-cta-box-shortdescription, [class*="shortdescription" i]');
                    if (shortDescEl) {
                        const shortTxt = (shortDescEl.textContent || '').trim();
                        if (shortTxt && shortTxt.length > 10) {
                            const chunks = shortTxt.split(/,\s*/);
                            for (const chunk of chunks) {
                                const role = classifyComponentRole(chunk, '');
                                if (role.roleKey !== 'part') {
                                    addCandidate('', chunk);
                                }
                            }
                        }
                    }
                }

                // 4. Check list items inside spec/feature containers or lists (Verkkokauppa, HP OMEN, etc.)
                if (components.length < 4) {
                    const listItems = doc.querySelectorAll('li');
                    for (const li of listItems) {
                        if (li.closest && li.closest('nav, header, footer, aside, [class*="nav" i], [class*="menu" i], [class*="sidebar" i], [class*="filter" i], [class*="facet" i], [class*="breadcrumb" i]')) continue;
                        if (li.classList && (li.classList.contains('menu-item') || li.classList.contains('nav-item'))) continue;
                        if (li.querySelector && li.querySelector('a[href*="/Product/List/"], a[href*="/kategoria/"], a[href*="/category/"]')) continue;
                        const txt = (li.textContent || '').trim();
                        if (!txt || txt.length < 5 || txt.length > 250) continue;
                        const colonIdx = txt.indexOf(':');
                        if (colonIdx !== -1) {
                            const k = txt.substring(0, colonIdx).trim();
                            const v = txt.substring(colonIdx + 1).trim();
                            if (isSpecKey(k)) {
                                addCandidate(k, v);
                            }
                        } else {
                            if (txt.length < 120 && !/\.\s+[A-Z0-9]/.test(txt)) {
                                const role = classifyComponentRole(txt, '');
                                if (role.roleKey !== 'part') {
                                    addCandidate('', txt);
                                }
                            }
                        }
                    }
                }

                // 5. Check table rows (Power.fi, Verkkokauppa specs, Proshop, etc.)
                if (components.length < 4) {
                    const rows = doc.querySelectorAll('tr');
                    for (const tr of rows) {
                        const cells = tr.querySelectorAll('th, td');
                        if (cells.length >= 2) {
                            const key = (cells[0].textContent || '').trim();
                            const val = (cells[1].textContent || '').trim();
                            if (isSpecKey(key)) {
                                addCandidate(key, val);
                            }
                        }
                    }
                }

                // 6. Check definition lists (Gigantti.fi, Verkkokauppa specs, etc.)
                if (components.length < 4) {
                    const dts = doc.querySelectorAll('dt');
                    for (const dt of dts) {
                        const key = (dt.textContent || '').trim();
                        if (isSpecKey(key)) {
                            const dd = dt.nextElementSibling;
                            if (dd) {
                                addCandidate(key, (dd.textContent || '').trim());
                            }
                        }
                    }
                }
            }

            // Check Next.js __NEXT_DATA__ state script (Gigantti, Elkjøp, etc.)
            if (components.length < 4) {
                const nextDataEl = (doc && typeof doc.querySelector === 'function')
                    ? doc.querySelector('#__NEXT_DATA__')
                    : null;
                const nextDataTxt = nextDataEl ? nextDataEl.textContent : (bodyHtml.match(/<script\s+id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i)?.[1] || '');
                if (nextDataTxt && nextDataTxt.length > 50) {
                    try {
                        const parsed = JSON.parse(nextDataTxt);
                        const scanObject = (obj, depth = 0) => {
                            if (!obj || depth > 10 || typeof obj !== 'object') return;
                            if (Array.isArray(obj)) {
                                for (const item of obj) {
                                    if (item && typeof item === 'object') {
                                        const key = item.label || item.name || item.title || item.key;
                                        const val = item.value || item.val || item.text;
                                        if (typeof key === 'string' && typeof val === 'string' && isSpecKey(key)) {
                                            addCandidate(key, val);
                                        }
                                    }
                                    scanObject(item, depth + 1);
                                }
                            } else {
                                for (const [k, v] of Object.entries(obj)) {
                                    if (typeof v === 'string' && isSpecKey(k)) {
                                        addCandidate(k, v);
                                    } else if (v && typeof v === 'object') {
                                        scanObject(v, depth + 1);
                                    }
                                }
                            }
                        };
                        scanObject(parsed);
                    } catch (_) {}
                }
            }

            // 2b. Raw HTML regex parsing fallback (headless test harness, SSR, or rawHtml provided)
            if (components.length < 4 && bodyHtml) {
                const normalizedHtml = decodeHtmlEntities(bodyHtml);

                // Check dedicated technical specifications section (Jimm's GtG PCs, etc.)
                const specBlockMatch = normalizedHtml.match(/(?:Pelitietokoneen tekniset tiedot|Tekniset tiedot|Kokoonpanon tiedot)[\s\S]{0,150}?<p>([\s\S]*?)<\/p>/i)
                    || normalizedHtml.match(/<p>([\s\S]*?<strong>Prosessori<\/strong>[\s\S]*?)<\/p>/i);
                if (specBlockMatch) {
                    const rawLines = specBlockMatch[1].split(/<br\s*\/?>/i);
                    for (const line of rawLines) {
                        const cleanLine = line.replace(/<[^>]+>/g, '').trim();
                        if (!cleanLine || cleanLine.length < 5 || cleanLine.length > 250) continue;
                        const colonIdx = cleanLine.indexOf(':');
                        if (colonIdx !== -1) {
                            const k = cleanLine.substring(0, colonIdx).trim();
                            const v = cleanLine.substring(colonIdx + 1).trim();
                            if (isSpecKey(k)) {
                                addCandidate(k, v);
                            }
                        }
                    }
                }

                // Check Jimm's short description box (.jim-product-cta-box-shortdescription)
                if (components.length < 4) {
                    const shortDescMatch = normalizedHtml.match(/class="[^"]*jim-product-cta-box-shortdescription[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
                    if (shortDescMatch) {
                        const shortTxt = shortDescMatch[1].replace(/<[^>]+>/g, '').trim();
                        if (shortTxt && shortTxt.length > 10) {
                            const chunks = shortTxt.split(/,\s*/);
                            for (const chunk of chunks) {
                                const role = classifyComponentRole(chunk, '');
                                if (role.roleKey !== 'part') {
                                    addCandidate('', chunk);
                                }
                            }
                        }
                    }
                }

                // Check list items inside features / specs sections (Verkkokauppa Next.js state, etc.)
                if (components.length < 4) {
                    const featuresMatches = [...normalizedHtml.matchAll(/(?:Features|Ominaisuudet|Tekniset tiedot|Tiedot|Specifications)[\s\S]{0,100}?<ul>([\s\S]*?)<\/ul>/gi)];
                    for (const fm of featuresMatches) {
                        const lis = [...fm[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
                        for (const lm of lis) {
                            const line = lm[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                            const colonIdx = line.indexOf(':');
                            if (colonIdx !== -1) {
                                const k = line.substring(0, colonIdx).trim();
                                const v = line.substring(colonIdx + 1).trim();
                                if (isSpecKey(k)) {
                                    addCandidate(k, v);
                                }
                            } else {
                                const role = classifyComponentRole(line, '');
                                if (role.roleKey !== 'part') {
                                    addCandidate('', line);
                                }
                            }
                        }
                    }
                }

                // Check list items (any <ul> or <ol> list items in rawHtml, excluding navigation links)
                if (components.length < 4) {
                    const lis = [...normalizedHtml.matchAll(/<li([^>]*)>([\s\S]*?)<\/li>/gi)];
                    for (const lm of lis) {
                        const liAttrs = lm[1] || '';
                        const liBody = lm[2] || '';
                        if (/menu|nav|sidebar|header|footer|facet|filter|category/i.test(liAttrs)) continue;
                        if (/\b(?:Product\/List|Product\/Search|kategoria|category|facet|filter|breadcrumb)\b/i.test(liBody)) continue;
                        if (/<a\s+href="[^"]*\/Product\/List\//i.test(liBody)) continue;
                        if (liBody.includes('/fi/Pages/') || liBody.includes('/fi/Product/Show') || liBody.includes('nav') || liBody.includes('menu')) continue;
                        const line = liBody.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                        if (!line || line.length < 5 || line.length > 250) continue;
                        const colonIdx = line.indexOf(':');
                        if (colonIdx !== -1) {
                            const k = line.substring(0, colonIdx).trim();
                            const v = line.substring(colonIdx + 1).trim();
                            if (isSpecKey(k)) {
                                addCandidate(k, v);
                            } else {
                                const role = classifyComponentRole(v, k);
                                if (role.roleKey !== 'part') addCandidate(k, v);
                            }
                        } else {
                            if (line.length < 120 && !/\.\s+[A-Z0-9]/.test(line)) {
                                const role = classifyComponentRole(line, '');
                                if (role.roleKey !== 'part') {
                                    addCandidate('', line);
                                }
                            }
                        }
                    }
                }

                // Table rows regex
                if (components.length < 4) {
                    const trRegex = /<tr[^>]*>\s*<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>\s*<td[^>]*>([\s\S]*?)<\/td>/gi;
                    let tm;
                    while ((tm = trRegex.exec(normalizedHtml)) !== null) {
                        if (!tm[1] || !tm[2]) continue;
                        const k = tm[1].replace(/<[^>]+>/g, '').trim();
                        const v = tm[2].replace(/<[^>]+>/g, '').trim();
                        if (isSpecKey(k)) {
                            addCandidate(k, v);
                        }
                    }
                }

                // Definition list dl/dt/dd regex
                if (components.length < 4) {
                    const dlRegex = /<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi;
                    let dm;
                    while ((dm = dlRegex.exec(normalizedHtml)) !== null) {
                        if (!dm[1] || !dm[2]) continue;
                        const k = dm[1].replace(/<[^>]+>/g, '').trim();
                        const v = dm[2].replace(/<[^>]+>/g, '').trim();
                        if (isSpecKey(k)) {
                            addCandidate(k, v);
                        }
                    }
                }

                // Line chunks (Jimm's GtG PCs, Verkkokauppa Blackstorm bullet lists, etc.)
                if (components.length < 4) {
                    const rawChunks = normalizedHtml.split(/<br\s*\/?>|<\/?p[^>]*>|\n/i);
                    for (const chunk of rawChunks) {
                        const cleanLine = chunk.replace(/<[^>]+>/g, '').trim();
                        if (cleanLine.length < 5 || cleanLine.length > 250) continue;
                        const colonIdx = cleanLine.indexOf(':');
                        if (colonIdx !== -1) {
                            const k = cleanLine.substring(0, colonIdx).trim();
                            const v = cleanLine.substring(colonIdx + 1).trim();
                            if (isSpecKey(k)) {
                                addCandidate(k, v);
                            }
                        }
                    }
                }
            }
        }

        // Strategy 2c: Prebuilt PC Title Slash Deconstruction (e.g. Gigantti, Power, Elkjøp: R7-8745HX/16/512GB/5060Ti or (i7/32/1TB/4070S))
        if (components.length === 0 && (isPcTitle || /\b(?:pelitietokone|pöytäkone|pelikone)\b/i.test(title) || /\/[0-9]+\s*(?:GB|TB)?\s*\//i.test(title))) {
            const parenMatch = rawTitle.match(/\(([^)]*\/[^)]+)\)/);
            let slashGroup = parenMatch ? parenMatch[1] : null;

            if (!slashGroup) {
                const m = rawTitle.match(/(?:^|\s)((?:(?:AMD\s+)?Ryzen\s*(?:[3579]\s*)?(?:[0-9A-Z-]+)?|R[3579]-?[0-9A-Z]*|Core\s*[3579]-?[0-9A-Z]*|Core[3579]-?[0-9A-Z]*|Core\s*i[3579]-?[0-9A-Z]*|i[3579]-?[0-9A-Z]*)\s*\/\s*[\s\S]+?)(?=\s+(?:pelitietokone|pöytätietokone|pelikone|konepaketti|desktop|gaming|pc\b)|$)/i);
                if (m) slashGroup = m[1];
            }

            if (slashGroup) {
                const parts = slashGroup.split(/\s*\/\s*/).map(p => p.trim()).filter(Boolean);
                if (parts.length >= 3) {
                    for (let i = 0; i < parts.length; i++) {
                        const p = parts[i];
                        // CPU
                        if ((i === 0 || /^(?:Ryzen|R[3579]|Core|i[3579])/i.test(p)) && !seenRoles.has('cpu')) {
                            let cpuName = p;
                            if (/^R([3579])-?(\d{4,5}[A-Z\d]*)$/i.test(p)) {
                                cpuName = p.replace(/^R([3579])-?(\d{4,5}[A-Z\d]*)$/i, 'AMD Ryzen $1 $2');
                            } else if (/^R([3579])$/i.test(p)) {
                                cpuName = p.replace(/^R([3579])$/i, 'AMD Ryzen $1');
                            } else if (/^i([3579])-?(\d{2,5}[A-Z]*)$/i.test(p)) {
                                cpuName = p.replace(/^i([3579])-?(\d{2,5}[A-Z]*)$/i, 'Intel Core i$1-$2');
                            } else if (/^i([3579])$/i.test(p)) {
                                cpuName = p.replace(/^i([3579])$/i, 'Intel Core i$1');
                            } else if (/^Core\s*([3579])-?(\d{3,4}[A-Z]*)$/i.test(p) || /^Core([3579])-?(\d{3,4}[A-Z]*)$/i.test(p)) {
                                cpuName = p.replace(/^Core\s*([3579])-?(\d{3,4}[A-Z]*)$/i, 'Intel Core $1 $2').replace(/^Core([3579])-?(\d{3,4}[A-Z]*)$/i, 'Intel Core $1 $2');
                            }
                            seenRoles.add('cpu');
                            components.push({ roleKey: 'cpu', roleLabel: 'Prosessori', roleIcon: '⚡', name: cpuName, cleanQuery: cpuName, url: null, price: null, priceLabel: null });
                            continue;
                        }

                        // RAM
                        if (/^(?:8|16|32|64|128)(?:\s*GB)?$/i.test(p) && !seenRoles.has('ram')) {
                            const num = p.match(/\d+/)[0];
                            seenRoles.add('ram');
                            components.push({ roleKey: 'ram', roleLabel: 'Keskusmuisti', roleIcon: '🧠', name: `${num} GB RAM`, cleanQuery: `${num}GB RAM`, url: null, price: null, priceLabel: null });
                            continue;
                        }

                        // Storage
                        if (/(?:\d+\s*(?:TB|GB)|512|1000|1024|2000|2048)/i.test(p) && !seenRoles.has('storage')) {
                            let capStr = p;
                            if (/^\d+$/.test(p)) {
                                const val = parseInt(p, 10);
                                capStr = (val >= 1000) ? (val >= 2000 ? '2TB' : '1TB') : `${val}GB`;
                            } else {
                                capStr = capStr.replace(/\s+/g, '').replace('1000GB', '1TB').replace('1024GB', '1TB').replace('2000GB', '2TB').replace('2048GB', '2TB');
                            }
                            seenRoles.add('storage');
                            components.push({ roleKey: 'storage', roleLabel: 'Massamuisti', roleIcon: '💾', name: `${capStr} SSD`, cleanQuery: `${capStr} SSD`, url: null, price: null, priceLabel: null });
                            continue;
                        }

                        // GPU
                        if (/(?:RTX|RX|GTX|Arc|\b[345]\d{3}(?:Ti|Super|XTX|XT|S)?\b)/i.test(p) && !seenRoles.has('gpu')) {
                            let gpuName = p;
                            if (/^RX\s*(\d{4}\s*(?:XTX|XT)?)$/i.test(p)) {
                                gpuName = p.replace(/^RX\s*(\d{4}\s*(?:XTX|XT)?)$/i, 'AMD Radeon RX $1');
                            } else if (/^(?:RTX\s*)?(\d{4})\s*(Ti|Super|S)?$/i.test(p)) {
                                const m = p.match(/^(?:RTX\s*)?(\d{4})\s*(Ti|Super|S)?$/i);
                                const suffix = m[2] ? (m[2].toUpperCase() === 'S' ? ' Super' : ` ${m[2]}`) : '';
                                gpuName = `NVIDIA GeForce RTX ${m[1]}${suffix}`;
                            }
                            seenRoles.add('gpu');
                            components.push({ roleKey: 'gpu', roleLabel: 'Näytönohjain', roleIcon: '🎮', name: gpuName, cleanQuery: gpuName, url: null, price: null, priceLabel: null });
                            continue;
                        }
                    }
                }
            }
        }

        // Strategy 3: Parse title combo '+' items if no DOM list was parsed
        if (components.length === 0 && isBundleTitle && info?.name && info.name.includes('+')) {
            const parts = info.name
                .replace(/\s*-\s*tuotepaketti\b/i, '')
                .replace(/\b(?:tuotepaketti|bundle|päivityspaketti)\b/i, '')
                .split(/\s*\+\s*/)
                .map(p => p.trim())
                .filter(p => p.length >= 4);

            if (parts.length >= 2) {
                parts.forEach(p => {
                    const role = classifyComponentRole(p, '');
                    const cleanQuery = cleanComponentQuery(p, role.roleKey);
                    components.push({
                        ...role,
                        name: p,
                        cleanQuery,
                        url: null,
                        price: null,
                        priceLabel: null
                    });
                });
            }
        }

        // Mobile SoC / Mobile OS / Laptop-only Spec Guard: Never treat a smartphone/tablet/laptop spec table as a desktop PC build!
        const hasMobileSocOrOs = components.some(c =>
            /\b(?:snapdragon|exynos|dimensity|helio|tensor\s*g\d|bionic|apple\s*a1\d|kirin|mediatek|android\s*\d*|ios\s*\d*|ipados|watchos|harmonyos|wear\s*os)\b/i.test(c.name || '')
        );
        const hasDesktopCorePart = components.some(c => ['mobo', 'psu', 'case'].includes(c.roleKey));
        if (hasMobileSocOrOs && !hasDesktopCorePart) {
            return null;
        }

        const isBundle = (isBundleTitle || hasBundleHeading || Boolean(officialStandaloneTotal)) && components.length >= 2;
        const isPcBuild = Boolean(isPcTitle || hasPcSpecHeading || isSlashPrebuilt) && components.length >= 1;

        if (!isBundle && !isPcBuild) {
            return null;
        }

        return {
            isBundle: Boolean(isBundle),
            isPcBuild: Boolean(isPcBuild),
            officialStandaloneTotal,
            computedStandaloneTotal: null,
            components
        };
    }

    async function enrichBundleComponentPrices(bundleData, onProgress = null) {
        if (!bundleData || !Array.isArray(bundleData.components)) return bundleData;

        const recalcTotals = () => {
            const marketSum = bundleData.components.reduce((acc, c) => acc + (c.marketLowest || c.storePrice || c.price || 0), 0);
            if (marketSum > 0) {
                bundleData.marketDiyTotal = Number(marketSum.toFixed(2));
            }
            const storeSum = bundleData.components.reduce((acc, c) => acc + (c.storePrice || c.price || 0), 0);
            if (storeSum > 0) {
                bundleData.storeSeparateTotal = Number(storeSum.toFixed(2));
                if (!bundleData.officialStandaloneTotal) {
                    bundleData.computedStandaloneTotal = bundleData.storeSeparateTotal;
                }
            }
        };

        await Promise.all(bundleData.components.map(async (comp) => {
            let compUpdated = false;

            // Task 1: Fetch store price from current retailer component page if url exists
            if (comp.url && !comp.storePrice) {
                const storeCacheKey = `comp_store_${comp.url}`;
                let storePrice = getCached(storeCacheKey);
                if (!storePrice) {
                    try {
                        let html = '';
                        let resolvedUrl = comp.url;
                        let isSameOrigin = false;
                        try {
                            const parsedUrl = new URL(comp.url, location.href);
                            resolvedUrl = parsedUrl.href;
                            isSameOrigin = Boolean(location.origin && parsedUrl.origin === location.origin);
                        } catch (_) {}

                        if (isSameOrigin && typeof fetch === 'function') {
                            const controller = typeof AbortController === 'function' ? new AbortController() : null;
                            const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
                            try {
                                const res = await fetch(resolvedUrl, {
                                    credentials: 'same-origin',
                                    headers: { Accept: 'text/html,application/xhtml+xml' },
                                    ...(controller ? { signal: controller.signal } : {})
                                });
                                if (res.ok) html = await res.text();
                            } finally {
                                if (timer) clearTimeout(timer);
                            }
                        } else {
                            const fetched = await gmFetch(resolvedUrl, 'text/html,application/xhtml+xml', 4000);
                            html = fetched?.text || '';
                        }
                        const pMatch = html.match(/property="product:price:amount"\s+content="([0-9.]+)"/i) ||
                                       html.match(/itemprop="price"\s+content="([0-9.]+)"/i) ||
                                       html.match(/class="[^"]*price__amount[^"]*">\s*([0-9\s,.]+)/i);
                        if (pMatch) {
                            const parsed = parsePriceNumber(pMatch[1]);
                            if (parsed && parsed > 0) {
                                storePrice = parsed;
                                setCached(storeCacheKey, parsed);
                            }
                        }
                    } catch (_) {}
                }
                if (storePrice) {
                    comp.storePrice = storePrice;
                    comp.price = storePrice;
                    compUpdated = true;
                }
            }

            // Task 2: Search Hinta.fi for market lowest price across all Finnish stores
            if (!comp.marketLowest) {
                const hintaCacheKey = `hinta_comp_v9814_${comp.cleanQuery || comp.name}`;
                let hintaData = getCached(hintaCacheKey);
                if (!hintaData || !hintaData.lowestPrice || Number(hintaData.lowestPrice) <= 0) {
                    hintaData = null;
                    const queriesToTry = [];
                    if (comp.cleanQuery) queriesToTry.push(comp.cleanQuery);
                    if (comp.partNumber && comp.partNumber.length > 5 && !queriesToTry.includes(comp.partNumber)) {
                        queriesToTry.push(comp.partNumber);
                    }
                    if (comp.roleKey === 'storage') {
                        const capMatch = comp.name.match(/(\d+(?:\.\d+)?)\s*(TB|GB|Tt|Gt)\b/i);
                        if (capMatch) {
                            let unit = capMatch[2].toUpperCase().replace('TT', 'TB').replace('GT', 'GB');
                            let capVal = capMatch[1];
                            if (capVal === '1000' && unit === 'GB') { capVal = '1'; unit = 'TB'; }
                            else if (capVal === '2000' && unit === 'GB') { capVal = '2'; unit = 'TB'; }
                            const cap = `${capVal}${unit}`;
                            const qNvme = `${cap} NVMe SSD`;
                            if (!queriesToTry.includes(qNvme)) queriesToTry.push(qNvme);
                            const qM2 = `${cap} M.2 SSD`;
                            if (!queriesToTry.includes(qM2)) queriesToTry.push(qM2);
                            const qSsd = `${cap} SSD`;
                            if (!queriesToTry.includes(qSsd)) queriesToTry.push(qSsd);
                        }
                    }
                    if (comp.roleKey === 'psu') {
                        const wattMatch = comp.name.match(/(\d{3,4})\s*W\b/i) || comp.name.match(/\b(\d{3,4})\b/);
                        const certMatch = comp.name.match(/\b(Bronze|Silver|Gold|Platinum|Titanium)\b/i);
                        if (wattMatch) {
                            const w = `${wattMatch[1]}W`;
                            if (certMatch) {
                                const qPlus = `${w} 80+ ${certMatch[1]}`;
                                if (!queriesToTry.includes(qPlus)) queriesToTry.push(qPlus);
                                const qCert = `${w} ${certMatch[1]}`;
                                if (!queriesToTry.includes(qCert)) queriesToTry.push(qCert);
                            }
                            const qVirt = `${w} virtalähde`;
                            if (!queriesToTry.includes(qVirt)) queriesToTry.push(qVirt);
                        }
                    }
                    if (comp.roleKey === 'ram') {
                        const capMatch = comp.name.match(/(\d+\s*(?:GB|Gt)|\d+\s*x\s*\d+\s*(?:GB|Gt))/i);
                        const ddrMatch = comp.name.match(/DDR[45]/i);
                        if (capMatch && ddrMatch) {
                            const cap = capMatch[1].replace(/Gt/i, 'GB').replace(/\s+/g, '');
                            const ddr = ddrMatch[0].toUpperCase();
                            const qRam = `${cap} ${ddr}`;
                            if (!queriesToTry.includes(qRam)) queriesToTry.push(qRam);
                        }
                    }
                    if (comp.roleKey === 'gpu') {
                        const m = comp.name.match(/\b(RTX\s*\d{4}(?:\s*Ti|\s*Super)?|RX\s*\d{4}(?:\s*XTX|\s*XT)?)\b/i);
                        if (m && !queriesToTry.includes(m[1].trim())) {
                            queriesToTry.push(m[1].trim());
                        }
                    }
                    if (comp.roleKey === 'cpu') {
                        const m = comp.name.replace(/[®™]/g, '').match(/(?:AMD\s+Ryzen\s+[3579]\s+[0-9A-Z]+|Intel\s+Core\s+(?:Ultra\s+)?[i0-9A-Z-]+)/i);
                        if (m && !queriesToTry.includes(m[0].trim())) {
                            queriesToTry.push(m[0].trim());
                        }
                    }
                    if (comp.roleKey === 'mobo') {
                        const brand = comp.name.match(/\b(ASUS|MSI|Gigabyte|ASRock|NZXT)\b/i);
                        const chipset = comp.name.match(/\b(X870E?|B850|B650E?|A620|X670E?|Z890|Z790|B760|H610|B550|A520)\b/i);
                        if (brand && chipset) {
                            const qBrandAmdChipset = `${brand[0]} AMD ${chipset[0]}`;
                            if (!queriesToTry.includes(qBrandAmdChipset)) queriesToTry.push(qBrandAmdChipset);
                            const qBrandChipset = `${brand[0]} ${chipset[0]}`;
                            if (!queriesToTry.includes(qBrandChipset)) queriesToTry.push(qBrandChipset);
                        } else if (chipset) {
                            if (!queriesToTry.includes(chipset[0])) queriesToTry.push(chipset[0]);
                            const qChipsetEmo = `${chipset[0]} emolevy`;
                            if (!queriesToTry.includes(qChipsetEmo)) queriesToTry.push(qChipsetEmo);
                        }
                    }
                    if (comp.roleKey === 'cooler') {
                        const brand = comp.name.match(/\b(Phanteks|Noctua|Corsair|NZXT|Arctic|DeepCool|be\s*quiet!?|Thermalright|Lian\s*Li|ASUS|MSI|EKWB|Cooler\s*Master|Fractal\s*Design|Endorfy|Valkyrie|Montech|Jonsbo)\b/i);
                        const modelCode = comp.name.match(/\b([0-9]{2,3}[A-Z0-9-]{2,}|[A-Z0-9]{2,}-[A-Z0-9-]{2,})\b/i);
                        const aio = comp.name.match(/(\d{3})\s*mm\b/i);
                        if (brand && modelCode) {
                            const qBrandCode = `${brand[0]} ${modelCode[1]}`;
                            if (!queriesToTry.includes(qBrandCode)) queriesToTry.push(qBrandCode);
                        }
                        if (brand && aio) {
                            const qBrandAio = `${brand[0]} ${aio[1]}mm`;
                            if (!queriesToTry.includes(qBrandAio)) queriesToTry.push(qBrandAio);
                        }
                    }
                    const fallbackQ = extractConciseModelQuery(comp.name);
                    if (fallbackQ && !queriesToTry.includes(fallbackQ)) queriesToTry.push(fallbackQ);

                    for (const q of queriesToTry) {
                        try {
                            const searchUrl = `https://hinta.fi/haku?q=${encodeURIComponent(q)}`;
                            const { text: html, finalUrl } = await gmFetch(searchUrl, 'text/html,application/xhtml+xml', 7500);
                            if (html) {
                                const isDirect = html.includes('id="hv-oft"') || html.includes('class="hv-prh"');
                                if (isDirect) {
                                    const parser = new DOMParser();
                                    const doc = parser.parseFromString(html, 'text/html');
                                    const prod = parseHintaProductDoc(doc, finalUrl);
                                    if (prod && prod.lowestPrice) {
                                        hintaData = {
                                            lowestPrice: prod.lowestPrice,
                                            lowestDelivered: prod.lowestDelivered || prod.lowestPrice,
                                            url: finalUrl,
                                            cheapestStore: prod.offers?.[0]?.store || null,
                                            storeCount: prod.offers?.length || 1
                                        };
                                        break;
                                    }
                                } else {
                                    const parser = new DOMParser();
                                    const doc = parser.parseFromString(html, 'text/html');
                                    let rows = doc.querySelectorAll('table.hv-prt tbody tr.hv-prt-tr');
                                    if (!rows || rows.length === 0) rows = doc.querySelectorAll('tr.hv-prt-tr');
                                    let bestCand = null;
                                    let bestScore = -999;

                                    rows.forEach((row) => {
                                        const rawPrice = row.getAttribute('data-price') || '';
                                        const rawTotal = row.getAttribute('data-price-total') || '';
                                        const p = parsePriceNumber(rawPrice);
                                        const linkEl = row.querySelector('a.hv-prt_product-a');
                                        const nameEl = row.querySelector('.hv--name');
                                        const featEl = row.querySelector('.hv--features');
                                        const candName = nameEl ? nameEl.textContent.trim() : '';
                                        const candFeatures = featEl ? featEl.textContent.trim() : '';
                                        const fullCandText = candFeatures ? `${candName} ${candFeatures}` : candName;
                                        const href = linkEl ? linkEl.getAttribute('href') : '';

                                        if (p && candName && href) {
                                            const candUrl = href.startsWith('http') ? href : `https://hinta.fi${href}`;
                                            const candObj = { name: fullCandText, price: p, lowestPrice: p };
                                            const score1 = scoreSearchCandidate(candObj, comp.name, comp.storePrice || comp.price);
                                            const score2 = comp.cleanQuery ? scoreSearchCandidate(candObj, comp.cleanQuery, comp.storePrice || comp.price) : -999;
                                            const score = Math.max(score1, score2);
                                            const compat = evaluateSpecCompatibility(comp.name, fullCandText);

                                            // Bonus if candidate matches the component partNumber/SKU
                                            let partBonus = 0;
                                            if (comp.partNumber) {
                                                const cleanPn = comp.partNumber.toLowerCase().replace(/[^a-z0-9]/g, '');
                                                const cleanUrl = candUrl.toLowerCase();
                                                const cleanText = fullCandText.toLowerCase().replace(/[^a-z0-9]/g, '');
                                                const corePn = cleanPn.replace(/^pvv|^tuf|^rog|^prime|^ventus|^tuf-gaming-?/i, '');
                                                if (cleanUrl.includes(cleanPn) || cleanText.includes(cleanPn)) {
                                                    partBonus += 60;
                                                } else if (corePn.length >= 6 && (cleanUrl.includes(corePn) || cleanText.includes(corePn))) {
                                                    partBonus += 45;
                                                }
                                            }

                                            // Bonus for price proximity to retailer's known price vs inflated outlier
                                            let priceProximityBonus = 0;
                                            const refPrice = comp.storePrice || comp.price;
                                            if (refPrice && refPrice > 10) {
                                                const ratio = p / refPrice;
                                                if (ratio >= 0.75 && ratio <= 1.25) {
                                                    priceProximityBonus += 25 - (Math.abs(1 - ratio) * 40);
                                                } else if (ratio > 1.20) {
                                                    priceProximityBonus -= 30; // penalize inflated overpriced listings
                                                }
                                            }

                                            // Generic spec pricing preference: if the component name is unbranded generic spec, give a slight score boost to lower price candidates to pick the cheapest valid hardware
                                            const isGenericSpec = !/\b(ASUS|MSI|Gigabyte|Noctua|Corsair|Kingston|Patriot|Samsung|Crucial|WD|Western\s*Digital|Antec|Lian\s*Li|NZXT|Fractal|Seasonic|be\s*quiet!?)\b/i.test(comp.name);
                                            let priceEfficiencyBonus = 0;
                                            if (isGenericSpec && p > 0) {
                                                priceEfficiencyBonus = Math.max(0, 30 - Math.min(30, (p / 25)));
                                            }

                                            const totalCandScore = score + partBonus + priceProximityBonus + priceEfficiencyBonus;
                                            if (!compat.hasHardConflict && totalCandScore > bestScore) {
                                                bestScore = totalCandScore;
                                                bestCand = {
                                                    lowestPrice: p,
                                                    lowestDelivered: parsePriceNumber(rawTotal) || p,
                                                    url: candUrl,
                                                    name: candName
                                                };
                                            }
                                        }
                                    });

                                    if (bestCand && bestScore > 10) {
                                        hintaData = bestCand;
                                        comp.marketLowest = bestCand.lowestPrice;
                                        comp.marketLowestDelivered = bestCand.lowestDelivered || bestCand.lowestPrice;
                                        comp.hintaUrl = bestCand.url;
                                        compUpdated = true;
                                        recalcTotals();
                                        if (typeof onProgress === 'function') onProgress(comp);

                                        // Defer secondary store resolution so all primary searches get priority slots
                                        if (bestCand.url) {
                                            const cachedEntryRef = hintaData;
                                            setTimeout(() => {
                                                gmFetch(bestCand.url, 'text/html,application/xhtml+xml', 3000).then(({ text: prodHtml }) => {
                                                    const parser = new DOMParser();
                                                    const prodDoc = parser.parseFromString(prodHtml, 'text/html');
                                                    const prod = parseHintaProductDoc(prodDoc, bestCand.url);
                                                    if (prod?.offers?.[0]?.store) {
                                                        comp.cheapestStore = prod.offers[0].store;
                                                        comp.storeCount = prod.offers.length;
                                                        cachedEntryRef.cheapestStore = prod.offers[0].store;
                                                        cachedEntryRef.storeCount = prod.offers.length;
                                                        setCached(hintaCacheKey, cachedEntryRef);
                                                        recalcTotals();
                                                        if (typeof onProgress === 'function') onProgress(comp);
                                                    }
                                                }).catch(() => {});
                                            }, 400);
                                        }
                                        break;
                                    }
                                }
                            }
                        } catch (_) {}
                    }
                    if (hintaData && hintaData.lowestPrice > 0) {
                        setCached(hintaCacheKey, hintaData);
                    }
                }
                if (hintaData && hintaData.lowestPrice > 0) {
                    comp.marketLowest = hintaData.lowestPrice;
                    comp.marketLowestDelivered = hintaData.lowestDelivered || hintaData.lowestPrice;
                    comp.hintaUrl = hintaData.url;
                    comp.cheapestStore = hintaData.cheapestStore || comp.cheapestStore || null;
                    comp.storeCount = hintaData.storeCount || comp.storeCount || null;
                    compUpdated = true;
                }
            }

            if (compUpdated) {
                recalcTotals();
                if (typeof onProgress === 'function') onProgress(comp);
            }
        }));

        recalcTotals();
        return bundleData;
    }

    // Hardware advisor: analyzes CPU, GPU, RAM and PSU balance for Prebuilt PCs
    function evaluatePrebuiltHardwareBalance(bundleData, lang = 'fi') {
        const components = Array.isArray(bundleData)
            ? bundleData
            : (bundleData && Array.isArray(bundleData.components) ? bundleData.components : null);
        if (!components) {
            const empty = [];
            empty.bottleneckRisk = 'unknown';
            empty.psuHeadroom = 'unknown';
            empty.gpuTier = 0;
            empty.cpuTier = 0;
            empty.isBalanced = true;
            return empty;
        }
        const isEn = lang === 'en';
        const insights = [];

        const cpuComp = components.find(c => c.roleKey === 'cpu');
        const gpuComp = components.find(c => c.roleKey === 'gpu');
        const ramComp = components.find(c => c.roleKey === 'ram');
        const psuComp = components.find(c => c.roleKey === 'psu');

        const cpuName = (cpuComp?.cleanQuery || cpuComp?.name || '').toLowerCase();
        const gpuName = (gpuComp?.cleanQuery || gpuComp?.name || '').toLowerCase();

        // 1. GPU Tier
        let gpuTier = 0;
        if (/rtx\s*5090|rtx\s*4090|rtx\s*5080|rtx\s*4080/i.test(gpuName)) gpuTier = 4;
        else if (/rtx\s*5070\s*ti|rtx\s*5070|rtx\s*4070|rx\s*9070|rx\s*7900/i.test(gpuName)) gpuTier = 3;
        else if (/rtx\s*5060|rtx\s*4060|rx\s*7600/i.test(gpuName)) gpuTier = 2;
        else if (/rtx\s*3050|gtx\s*1650|rx\s*6500/i.test(gpuName)) gpuTier = 1;

        // 2. CPU Tier
        let cpuTier = 0;
        if (/9850x3d|9800x3d|7800x3d|9950x|7950x|i9-|core\s*ultra\s*9/i.test(cpuName)) cpuTier = 4;
        else if (/9700x|7700x|9600x|7600x|i7-|core\s*ultra\s*7/i.test(cpuName)) cpuTier = 3;
        else if (/i5-14|i5-13|i5-12|7500f|5600x|core\s*ultra\s*5/i.test(cpuName)) cpuTier = 2;
        else if (/ryzen\s*5\s*5500|i3-/i.test(cpuName)) cpuTier = 1;

        let bottleneckRisk = 'low';
        // Bottleneck Analysis
        if (gpuTier >= 3 && cpuTier === 1) {
            bottleneckRisk = 'high';
            insights.push({
                type: 'warning',
                icon: '⚠️',
                title: isEn ? 'CPU Bottleneck Risk' : 'Pullonkaulariski',
                text: isEn
                    ? 'High-end graphics card may be bottlenecked by entry-level processor in CPU-heavy games.'
                    : 'Tehokas näytönohjain voi kohdata pullonkaulan perusprosessorilla raskaissa peleissä.'
            });
        } else if (gpuTier > cpuTier + 1 && gpuTier >= 2) {
            bottleneckRisk = 'moderate';
        }

        let psuHeadroom = 'adequate';
        // PSU Headroom
        if (psuComp) {
            const psuText = (psuComp.cleanQuery || psuComp.name || '');
            const wattM = psuText.match(/(\d{3,4})\s*w/i);
            if (wattM) {
                const watt = parseInt(wattM[1], 10);
                if (gpuTier >= 4 && watt < 850) {
                    psuHeadroom = 'insufficient';
                    insights.push({
                        type: 'warning',
                        icon: '⚡',
                        title: isEn ? 'PSU Headroom Warning' : 'Virtalähdevaroitus',
                        text: isEn
                            ? `Recommended at least 850W-1000W for flagship GPU (current: ${watt}W).`
                            : `Suositeltu vähintään 850W-1000W lippulaivanäytönohjaimelle (nykyinen: ${watt}W).`
                    });
                } else if (gpuTier >= 3 && watt < 650) {
                    psuHeadroom = 'tight';
                    insights.push({
                        type: 'warning',
                        icon: '⚡',
                        title: isEn ? 'PSU Headroom Warning' : 'Virtalähdevaroitus',
                        text: isEn
                            ? `Recommended at least 650W-750W for modern high-tier graphics (current: ${watt}W).`
                            : `Suositeltu vähintään 650W-750W tehokkaalle näytönohjaimelle (nykyinen: ${watt}W).`
                    });
                } else if (watt <= 310) {
                    psuHeadroom = 'limiting';
                    insights.push({
                        type: 'info',
                        icon: 'ℹ️',
                        title: isEn ? 'Upgrade Limitation' : 'Päivitysrajoitus',
                        text: isEn
                            ? 'Compact 310W power supply limits future GPU upgrade potential without replacing PSU.'
                            : 'Kompakti 310W virtalähde rajoittaa tulevia näytönohjainpäivityksiä ilman virtalähteen vaihtoa.'
                    });
                }
            }
        }

        // RAM Headroom
        if (ramComp) {
            const ramText = (ramComp.cleanQuery || ramComp.name || '');
            const ramGbM = ramText.match(/\b(\d{1,3})\s*(?:GB|Gt)\b/i);
            if (ramGbM) {
                const gb = parseInt(ramGbM[1], 10);
                if (gb <= 8) {
                    insights.push({
                        type: 'info',
                        icon: '💡',
                        title: isEn ? 'RAM Upgrade Recommended' : 'Muistisuositus',
                        text: isEn
                            ? '8 GB RAM is suitable for casual use, but 16-32 GB is recommended for modern gaming.'
                            : '8 Gt RAM riittää kevyeen käyttöön, mutta 16-32 Gt on suositus nykypeleille ja moniajolle.'
                    });
                }
            }
        }

        insights.bottleneckRisk = bottleneckRisk;
        insights.psuHeadroom = psuHeadroom;
        insights.gpuTier = gpuTier;
        insights.cpuTier = cpuTier;
        insights.isBalanced = insights.filter(i => i.type === 'warning').length === 0;

        return insights;
    }

    function buildBundleBreakdownHtml(bundleData, productInfo, t, lang) {
        if (!bundleData || !Array.isArray(bundleData.components) || bundleData.components.length === 0) {
            return `<div class="ufhpc-empty">${lang === 'en' ? 'No component specs found' : 'Ei komponentteja löydetty'}</div>`;
        }

        const bundlePrice = productInfo.currentPrice;
        const marketDiy = bundleData.marketDiyTotal;
        const storeSeparate = bundleData.officialStandaloneTotal || bundleData.storeSeparateTotal || bundleData.computedStandaloneTotal;
        const storeName = detectCurrentStore().name || (lang === 'en' ? 'This store' : 'Tämä kauppa');

        const hardwareInsights = evaluatePrebuiltHardwareBalance(bundleData, lang);
        let insightsHtml = '';
        if (hardwareInsights.length > 0) {
            insightsHtml = `
                <div class="ufhpc-bundle-insights">
                    ${hardwareInsights.map(ins => {
                        const insIcon = ins.type === 'warning' ? UI_ICONS.alert : (ins.type === 'good' ? UI_ICONS.bolt : UI_ICONS.spark);
                        return `
                        <div class="ufhpc-insight-pill is-${ins.type}">
                            <span style="display:inline-flex;align-items:center;gap:5px;">${insIcon} <b>${escapeHtml(ins.title)}:</b> ${escapeHtml(ins.text)}</span>
                        </div>
                    `;
                    }).join('')}
                </div>
            `;
        }

        let summaryHtml = '';
        if (bundlePrice && (marketDiy || storeSeparate)) {
            const diyDiff = marketDiy ? bundlePrice - marketDiy : null;
            const storeDiff = storeSeparate ? bundlePrice - storeSeparate : null;

            const isDiyCheaper = diyDiff !== null && diyDiff > 1.5;
            const isBundleCheaperThanDiy = diyDiff !== null && diyDiff < -1.5;
            const isBundleCheaperThanStore = storeDiff !== null && storeDiff < -1.5;

            let badgeClass = 'is-save';
            let badgeText = '';
            let verdictHeadline = '';
            let verdictExplanation = '';

            if (isDiyCheaper) {
                badgeClass = 'is-pricier';
                badgeText = lang === 'en'
                    ? `${UI_ICONS.alert} DIY CHEAPER (+${formatEur(diyDiff, 0)})`
                    : `${UI_ICONS.alert} ERIKSEEN HALVEMPI (+${formatEur(diyDiff, 0)})`;
                verdictHeadline = lang === 'en' ? 'Competitor parts save money!' : 'Osat halvempia eri kaupoista!';
                verdictExplanation = lang === 'en'
                    ? `Buying components individually from cheapest Finnish stores (${formatEur(marketDiy)}) saves ${formatEur(diyDiff)} compared to this package (${formatEur(bundlePrice)}).`
                    : `Ostamalla osat erikseen markkinoiden halvimmista kaupoista (${formatEur(marketDiy)}) säästät ${formatEur(diyDiff)} verrattuna tähän pakettiin (${formatEur(bundlePrice)}).`;
            } else if (isBundleCheaperThanDiy) {
                badgeClass = 'is-save';
                const s = Math.abs(diyDiff);
                const pct = ((s / marketDiy) * 100).toFixed(1);
                badgeText = lang === 'en'
                    ? `${UI_ICONS.flame} TRUE MARKET SAVINGS (-${formatEur(s, 0)} / -${pct}%)`
                    : `${UI_ICONS.flame} MARKKINASÄÄSTÖ (-${formatEur(s, 0)} / -${pct}%)`;
                verdictHeadline = lang === 'en' ? 'Cheaper than cheapest DIY!' : 'Halvempi kuin halvin DIY!';
                verdictExplanation = lang === 'en'
                    ? `This bundle (${formatEur(bundlePrice)}) is ${formatEur(s)} cheaper than buying parts from the lowest-priced Finnish stores combined (${formatEur(marketDiy)}).`
                    : `Tämä tuotepaketti (${formatEur(bundlePrice)}) on ${formatEur(s)} halvempi kuin osien ostaminen Suomen halvimmista kaupoista (${formatEur(marketDiy)}).`;
            } else if (isBundleCheaperThanStore) {
                badgeClass = 'is-save';
                const s = Math.abs(storeDiff);
                const pct = ((s / storeSeparate) * 100).toFixed(1);
                badgeText = lang === 'en'
                    ? `${UI_ICONS.flame} BUNDLE SAVINGS (-${formatEur(s, 0)} / -${pct}%)`
                    : `${UI_ICONS.flame} TUOTEPAKETIN SÄÄSTÖ (-${formatEur(s, 0)} / -${pct}%)`;
                verdictHeadline = lang === 'en' ? 'Package deal savings' : 'Pakettialennus';
                verdictExplanation = lang === 'en'
                    ? `Bundle is ${formatEur(s)} cheaper than this store's separate parts total (${formatEur(storeSeparate)}).`
                    : `Tuotepaketti on ${formatEur(s)} edullisempi kuin tämän kaupan osat erikseen (${formatEur(storeSeparate)}).`;
            } else {
                badgeText = lang === 'en' ? 'SIMILAR PRICE' : 'HINNAT LÄHES SAMAT';
                verdictHeadline = lang === 'en' ? 'Similar cost' : 'Sama hintataso';
                verdictExplanation = lang === 'en' ? 'Bundle price matches buying individual parts.' : 'Paketin hinta vastaa erillisosien yhteenlaskettua hintaa.';
            }

            summaryHtml = `
                <div class="ufhpc-bundle-summary">
                    <div class="ufhpc-bundle-summary-head">
                        <span style="display:inline-flex;align-items:center;gap:5px;">${bundleData.isPcBuild ? `${UI_ICONS.cpu} ${lang === 'en' ? 'DIY vs. Prebuilt PC' : 'Kokoaminen vs. Valmiskone'}` : `${UI_ICONS.box} ${lang === 'en' ? 'Bundle vs. Separate Parts' : 'Tuotepaketti vs. Osat erikseen'}`}</span>
                        <span class="ufhpc-bundle-savings-badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <div class="ufhpc-bundle-summary-math">
                        <div class="ufhpc-bundle-grid">
                            <div class="ufhpc-bgrid-item">
                                <span class="ufhpc-bgrid-lbl">${lang === 'en' ? 'Package here' : 'Paketti täällä'}</span>
                                <strong class="ufhpc-bgrid-val is-pkg">${formatEur(bundlePrice)}</strong>
                            </div>
                            ${marketDiy ? `
                                <div class="ufhpc-bgrid-item">
                                    <span class="ufhpc-bgrid-lbl">${lang === 'en' ? 'Market DIY (Hinta.fi)' : 'Halvin DIY (Hinta.fi)'}</span>
                                    <strong class="ufhpc-bgrid-val ${isDiyCheaper ? 'is-diy-better' : ''}">${formatEur(marketDiy)}</strong>
                                </div>
                            ` : ''}
                            ${storeSeparate ? `
                                <div class="ufhpc-bgrid-item">
                                    <span class="ufhpc-bgrid-lbl">${lang === 'en' ? 'Store parts sum' : 'Tämä kauppa erikseen'}</span>
                                    <strong class="ufhpc-bgrid-val is-store">${formatEur(storeSeparate)}</strong>
                                </div>
                            ` : ''}
                        </div>
                        <div class="ufhpc-bundle-verdict-note">
                            <strong>${escapeHtml(verdictHeadline)}:</strong> ${escapeHtml(verdictExplanation)}
                        </div>
                        ${insightsHtml}
                    </div>
                </div>
            `;
        } else if (insightsHtml) {
            summaryHtml = `
                <div class="ufhpc-bundle-summary">
                    ${insightsHtml}
                </div>
            `;
        }

        const rowsHtml = bundleData.components.map((comp) => {
            const hintaSearchUrl = comp.hintaUrl || `https://hinta.fi/haku?q=${encodeURIComponent(comp.cleanQuery || comp.name)}`;
            const storeSearchUrl = comp.url || `https://www.jimms.fi/fi/Product/Search?q=${encodeURIComponent(comp.cleanQuery || comp.name)}`;

            const marketPriceStr = comp.marketLowest ? formatEur(comp.marketLowest) : null;
            const storePriceStr = comp.storePrice ? formatEur(comp.storePrice) : (comp.price ? formatEur(comp.price) : null);

            return `
                <div class="ufhpc-component-card">
                    <div class="ufhpc-component-top">
                        <span class="ufhpc-component-role">${UI_ICONS.cpu} ${escapeHtml(comp.roleLabel)}</span>
                        <div class="ufhpc-component-price-stack">
                            ${marketPriceStr ? `
                                <span class="ufhpc-comp-market-price" title="${escapeHtml(comp.cheapestStore ? `Markkinoiden halvin: ${comp.cheapestStore}` : 'Halvin hinta Hinta.fi')}">
                                    ${marketPriceStr}
                                    ${comp.cheapestStore ? `<small class="ufhpc-comp-store">(${escapeHtml(comp.cheapestStore)})</small>` : ''}
                                </span>
                            ` : (!storePriceStr ? '<span class="ufhpc-skel" style="width:52px;height:13px;border-radius:5px;"></span>' : '')}
                            ${storePriceStr && storePriceStr !== marketPriceStr ? `
                                <span class="ufhpc-comp-store-sub" title="${escapeHtml(storeName)} erillishinta">
                                    <small>${escapeHtml(storeName)}:</small> ${storePriceStr}
                                </span>
                            ` : ''}
                        </div>
                    </div>
                    <div class="ufhpc-component-name">${escapeHtml(comp.name)}</div>
                    <div class="ufhpc-component-links">
                        <a class="ufhpc-comp-link-btn is-hinta" href="${escapeHtml(hintaSearchUrl)}" target="_blank" rel="noopener noreferrer">
                            Hinta.fi ${comp.marketLowest ? `(${formatEur(comp.marketLowest, 0)})` : ''} ↗
                        </a>
                        ${comp.url ? `
                            <a class="ufhpc-comp-link-btn" href="${escapeHtml(comp.url)}" target="_blank" rel="noopener noreferrer">
                                ${escapeHtml(storeName)} ${comp.storePrice ? `(${formatEur(comp.storePrice, 0)})` : ''} ↗
                            </a>
                        ` : ''}
                        ${comp.history?.points?.length >= 2 ? `
                            <button type="button" class="ufhpc-comp-link-btn is-hist" data-goto-comp-hist="${escapeHtml(comp.roleKey || '')}" title="${lang === 'en' ? 'View component price history chart' : 'Katso osan hintahistoriakaavio'}">
                                ${UI_ICONS.chart} ${lang === 'en' ? 'History' : 'Historia'} ❯
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');

        const tipHtml = `
            <div class="ufhpc-bonus-box" style="margin-top:4px;">
                <span style="display:inline-flex;align-items:flex-start;gap:6px;">${UI_ICONS.spark}<span><strong>${lang === 'en' ? 'DIY Builder Tip:' : 'Kasausvinkki:'}</strong> ${lang === 'en'
                    ? 'Click "Hinta.fi" on any component to inspect all competing stores and shipping fees.'
                    : 'Klikkaa "Hinta.fi" minkä tahansa osan kohdalta nähdäksesi kaikki kilpailevat kaupat ja toimituskulut.'}</span></span>
            </div>
        `;

        return `
            ${summaryHtml}
            <div class="ufhpc-components-list">
                ${rowsHtml}
            </div>
            ${tipHtml}
        `;
    }

    function detectClubOfferOnPage(primaryPriceDom, schemaPrice) {
        const clubRegex = /\b(HH\s*PLUS|PLUS\s*hinta|HobbyHall\s*PLUS|Klubihinta|Klubi-hinta|Gigantti-klubi|MyPOWER(?:-hinta)?|Jäsenhinta|Kantishinta|Asiakasomistajahinta|Kanta-asiakashinta|Etuasiakashinta)\b/i;
        const rootArea = document.querySelector('main') || document.body;
        const walker = document.createTreeWalker(rootArea, NodeFilter.SHOW_ELEMENT);
        let node = walker.currentNode;
        let clubLabelEl = null;
        let clubLabel = 'KLUBI';

        while (node) {
            if (!node.closest('#ufhpc-root') && node.children.length <= 4) {
                const txt = (node.innerText || '').trim();
                if (txt.length > 0 && txt.length <= 85 && clubRegex.test(txt)) {
                    const rect = node.getBoundingClientRect();
                    if (rect.top >= 0 && rect.top < 900 && rect.width > 0 && rect.height > 0) {
                        clubLabelEl = node;
                        if (/HH\s*PLUS|HobbyHall\s*PLUS|PLUS\s*hinta/i.test(txt)) clubLabel = 'HH PLUS';
                        else if (/MyPOWER/i.test(txt)) clubLabel = 'MyPOWER';
                        else if (/Gigantti-klubi/i.test(txt)) clubLabel = 'Gigantti-klubi';
                        else if (/Asiakasomistaja/i.test(txt)) clubLabel = 'Asiakasomistaja';
                        else if (/Kantishinta/i.test(txt)) clubLabel = 'Kantishinta';
                        else if (/Jäsenhinta/i.test(txt)) clubLabel = 'Jäsenhinta';
                        else clubLabel = 'KLUBI';
                        break;
                    }
                }
            }
            node = walker.nextNode();
        }

        if (!clubLabelEl) return null;

        // Find the enclosing buy-box container around the club label
        let box = clubLabelEl.parentElement;
        for (let i = 0; i < 5 && box && box !== document.body; i++) {
            const r = box.getBoundingClientRect();
            if (r.height >= 90 && r.height <= 650 && r.width >= 180) {
                break;
            }
            box = box.parentElement;
        }
        if (!box) box = clubLabelEl.parentElement || rootArea;

        const exVatOrInstallmentRx = /(?:^|\s)(?:ilman\s+alv|alv\s*0\s*%|veroton|excl\.?\s*vat|ex\.?\s*vat|exkl\.?\s*moms|er[iäa]ss[äa]|osamaksu\w*|luotto|palvelumaksu|toimitus(?:\s+alkaen)?|automaatti|noutopiste|vaihtohyvitys|kierr[äa]tysetu|liittym[äa]asiakkaille|säästä\s+\d)(?![a-zA-Z0-9äöåÄÖÅ])|\/\s*kk\b|\bkk[\s-]er[äa]|\/\s*month\b/i;

        const priceNodes = [];
        const boxWalker = document.createTreeWalker(box, NodeFilter.SHOW_ELEMENT);
        let pNode = boxWalker.currentNode;
        while (pNode) {
            if (!pNode.closest('#ufhpc-root, del, s, strike, [data-a-strike="true"], .a-text-price, .basisPrice, [class*="basisPrice" i], [class*="old-price" i], [class*="was-price" i], [class*="ex-vat" i], [class*="without-vat" i]') && pNode.children.length <= 5) {
                const rawText = (pNode.innerText || '').trim();
                const tightParentTxt = (pNode.parentElement && (pNode.parentElement.innerText || '').length <= 70)
                    ? pNode.parentElement.innerText
                    : '';
                const parentRemainder = tightParentTxt
                    ? tightParentTxt.replace(/\s+/g, ' ').replace(rawText.replace(/\s+/g, ' '), '').trim()
                    : '';
                const isExVatContext = exVatOrInstallmentRx.test(rawText) ||
                    (parentRemainder && exVatOrInstallmentRx.test(parentRemainder) && !/\d+[,.]\d{2}|\b\d+\s*€/.test(parentRemainder) && !/sis\.?\s*alv/i.test(rawText));

                if (
                    rawText.length > 0 &&
                    rawText.length <= 26 &&
                    (/€|,-|\d+[,.]\d{2}/.test(rawText)) &&
                    !isExVatContext
                ) {
                    const val = extractPriceFromElement(pNode);
                    if (val && val >= 10 && val <= 50000) {
                        const rect = pNode.getBoundingClientRect();
                        const style = window.getComputedStyle(pNode);
                        const fontSize = parseFloat(style.fontSize) || 14;
                        if (rect.width > 0 && rect.height > 0 && fontSize >= 16 && !style.textDecorationLine.includes('line-through')) {
                            // Deduplicate nested nodes with identical price
                            const existing = priceNodes.find(x => Math.abs(x.price - val) < 0.05);
                            if (!existing || fontSize > existing.fontSize) {
                                if (existing) {
                                    existing.element = pNode;
                                    existing.fontSize = fontSize;
                                } else {
                                    priceNodes.push({ element: pNode, price: val, fontSize, top: rect.top });
                                }
                            }
                        }
                    }
                }
            }
            pNode = boxWalker.nextNode();
        }

        if (primaryPriceDom?.price && !priceNodes.some(x => Math.abs(x.price - primaryPriceDom.price) < 0.05)) {
            priceNodes.push({
                element: primaryPriceDom.element,
                price: primaryPriceDom.price,
                fontSize: 20,
                top: primaryPriceDom.element?.getBoundingClientRect()?.top || 300
            });
        }

        if (priceNodes.length === 0) return null;
        priceNodes.sort((a, b) => a.price - b.price);

        const lowestNode = priceNodes[0];
        const highestNode = priceNodes.length > 1 ? priceNodes[priceNodes.length - 1] : null;
        const normalPrice = highestNode && highestNode.price > lowestNode.price + 0.5
            ? highestNode.price
            : (schemaPrice && schemaPrice > lowestNode.price + 0.5 ? schemaPrice : null);

        return {
            clubLabel,
            clubPrice: lowestNode.price,
            clubElement: lowestNode.price ? lowestNode.element : null,
            normalPrice,
            normalElement: highestNode && highestNode.price > lowestNode.price + 0.5 ? highestNode.element : primaryPriceDom?.element || null
        };
    }

    function findPrimaryPriceElement(expectedPrice) {
        const currentStore = detectCurrentStore();
        const storeSelectors = [
            ...currentStore.selectors,
            '[itemprop="price"]',
            '[data-price-type="finalPrice"]',
            '[data-testid*="price"]',
            '.product-price',
            '.current-price',
            '.price'
        ];

        const invalidPriceTextRx = /(?:^|\s)(?:ilman\s+alv|alv\s*0\s*%|veroton|excl\.?\s*vat|ex\.?\s*vat|exkl\.?\s*moms|er[iäa]ss[äa]|osamaksu\w*|luotto|palvelumaksu|toimitus\s+alkaen|vaihtohyvitys|kierr[äa]tysetu|liittym[äa]asiakkaille)(?![a-zA-Z0-9äöåÄÖÅ])|\/\s*kk\b|\bkk\s|\bkk[\s-]er[äa]|\/\s*month\b/i;

        const isInvalidPriceNode = (el) => {
            if (!el || !el.isConnected) return true;
            if (el.closest('#ufhpc-root, del, s, strike, [data-a-strike="true"], .a-text-price, .basisPrice, [class*="basisPrice" i], [class*="old-price" i], [class*="original-price" i], [class*="--original" i], [class*="price__amount--original" i], [class*="strikethrough" i], [class*="was-price" i], [class*="ex-vat" i], [class*="without-vat" i], [class*="unit-price" i], [class*="comparison-price" i]')) {
                return true;
            }
            const rect = el.getBoundingClientRect();
            const isOffscreenPrice = el.classList.contains('a-offscreen') && el.parentElement;
            const targetRect = isOffscreenPrice ? el.parentElement.getBoundingClientRect() : rect;
            if (targetRect.width === 0 || targetRect.height === 0) return true;

            const style = window.getComputedStyle(isOffscreenPrice ? el.parentElement : el);
            if (style?.display === 'none' || style?.visibility === 'hidden' || (style?.textDecorationLine || style?.textDecoration || '').includes('line-through')) {
                return true;
            }
            const txt = (el.innerText || '');
            if (invalidPriceTextRx.test(txt)) {
                return true;
            }
            const tightParent = el.parentElement;
            if (tightParent) {
                const pTxt = (tightParent.innerText || '');
                if (pTxt.length <= 68 && invalidPriceTextRx.test(pTxt) && !/sis\.?\s*alv/i.test(txt)) {
                    const remainder = pTxt.replace(/\s+/g, ' ').replace(txt.replace(/\s+/g, ' ').trim(), '').trim();
                    if (!/\d+[,.]\d{2}|\b\d+\s*€/.test(remainder)) {
                        return true;
                    }
                }
            }
            return false;
        };

        for (const sel of storeSelectors) {
            let nodes;
            try {
                nodes = document.querySelectorAll(sel);
            } catch (_) {
                continue;
            }
            for (const node of nodes) {
                if (isInvalidPriceNode(node)) continue;
                const parsed = extractPriceFromElement(node);
                if (!parsed) continue;
                if (!expectedPrice || Math.abs(parsed - expectedPrice) < 1.0) {
                    const targetEl = node.classList.contains('a-offscreen') && node.parentElement ? node.parentElement : node;
                    return { element: targetEl, price: parsed };
                }
            }
        }

        // If expectedPrice was supplied but didn't match any selector, check store-specific selectors
        // without requiring equality with expectedPrice (prevents outdated or foreign schema prices overriding the real DOM price)
        if (expectedPrice) {
            for (const sel of currentStore.selectors) {
                let nodes;
                try {
                    nodes = document.querySelectorAll(sel);
                } catch (_) {
                    continue;
                }
                for (const node of nodes) {
                    if (isInvalidPriceNode(node)) continue;
                    const parsed = extractPriceFromElement(node);
                    if (parsed && parsed >= 0.15) {
                        const targetEl = node.classList.contains('a-offscreen') && node.parentElement ? node.parentElement : node;
                        return { element: targetEl, price: parsed };
                    }
                }
            }
        }

        const candidates = [];
        const maxFallbackPrice = currentStore?.categoryHint === 'vehicles' ? 500000 : 100000;
        const rootArea = document.querySelector('main') || document.body;
        const walker = document.createTreeWalker(rootArea, NodeFilter.SHOW_ELEMENT);
        let node = walker.currentNode;

        while (node) {
            if (!isInvalidPriceNode(node) && node.children.length <= 6) {
                const rawText = (node.innerText || '').trim();
                const text = rawText
                    .replace(/\(sis\.?\s*alv[^)]*\)/gi, '')
                    .replace(/\bsis\.?\s*alv\b/gi, '')
                    .replace(/\s+/g, ' ')
                    .replace(/(\d)\s+([,.]\d{2})\b/g, '$1$2')
                    .trim();
                if (text.length > 0 && text.length <= 26 && (/€|,-|\d+[,.]\d{2}/.test(text))) {
                    const val = extractPriceFromElement(node) || parsePriceNumber(text);
                    if (val && val >= 0.15 && val <= maxFallbackPrice) {
                        const rect = node.getBoundingClientRect();
                        const style = window.getComputedStyle(node);
                        const fontSize = parseFloat(style.fontSize) || 14;

                        if (rect.top >= 0 && rect.top < 950 && fontSize >= 16) {
                            let score = fontSize * 2 - rect.top * 0.02;
                            if (expectedPrice && Math.abs(val - expectedPrice) < 0.5) {
                                score += 200;
                            }
                            const parentTxt = (node.parentElement?.innerText || '');
                            if (/sis\.?\s*alv/i.test(parentTxt)) {
                                score += 120;
                            }
                            candidates.push({ element: node, price: val, score });
                        }
                    }
                }
            }
            node = walker.nextNode();
        }

        if (candidates.length > 0) {
            candidates.sort((a, b) => b.score - a.score);
            return {
                element: candidates[0].element,
                price: candidates[0].price
            };
        }

        return null;
    }

    // =========================================================================
    // COALESCED HTTP FETCHER + CROSS-TAB RATE LIMITER + CLOUDFLARE CIRCUIT BREAKER
    // =========================================================================
    const inFlightRequests = new Map();
    const hostActiveCounts = new Map();
    const hostWaitQueues = new Map();
    const hostConsecutive403 = new Map();
    let circuitBreakerCache = null;
    let circuitBreakerCacheTs = 0;

    function extractNormalizedHost(rawUrl) {
        try {
            return new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, '');
        } catch (_) {
            return '';
        }
    }

    function readCircuitBreakers() {
        const now = Date.now();
        if (circuitBreakerCache && (now - circuitBreakerCacheTs) < 2500) {
            return circuitBreakerCache;
        }
        try {
            if (typeof GM_getValue === 'function') {
                const raw = GM_getValue(CONFIG.storageKeyCircuitBreakers, '{}');
                const parsed = JSON.parse(raw || '{}');
                circuitBreakerCache = (parsed && typeof parsed === 'object') ? parsed : {};
            } else {
                circuitBreakerCache = {};
            }
        } catch (_) {
            circuitBreakerCache = {};
        }
        circuitBreakerCacheTs = now;
        return circuitBreakerCache;
    }

    function isHostCircuitOpen(host) {
        if (!host) return false;
        const breakers = readCircuitBreakers();
        const entry = breakers[host];
        if (!entry || !Number.isFinite(entry.until)) return false;
        return entry.until > Date.now();
    }

    function tripHostCircuitBreaker(host, cooldownMs, reason = 'rate_limit') {
        if (!host) return;
        const now = Date.now();
        const breakers = { ...readCircuitBreakers() };
        // Prune expired breakers while recording new cooldown
        for (const [h, info] of Object.entries(breakers)) {
            if (!info || !Number.isFinite(info.until) || info.until <= now) {
                delete breakers[h];
            }
        }
        breakers[host] = { until: now + cooldownMs, reason, trippedAt: now };
        circuitBreakerCache = breakers;
        circuitBreakerCacheTs = now;
        try {
            if (typeof GM_setValue === 'function') {
                GM_setValue(CONFIG.storageKeyCircuitBreakers, JSON.stringify(breakers));
            }
        } catch (_) {}
    }

    function detectAntiBotChallenge(status, responseText, responseHeaders = '') {
        if (status === 429) {
            return { blocked: true, cooldownMs: 8 * 60 * 1000, reason: 'http_429' };
        }
        const headersLow = String(responseHeaders || '').toLowerCase();
        if (headersLow.includes('cf-mitigated: challenge')) {
            return { blocked: true, cooldownMs: 8 * 60 * 1000, reason: 'cf_mitigated' };
        }
        const sample = (typeof responseText === 'string' && responseText.length < 38000) ? responseText : '';
        if (sample) {
            const isCfChallenge = /<title>\s*(?:Just a moment|Attention Required!?\s*\|\s*Cloudflare|Checking your browser|Varmistetaan selainta)/i.test(sample) ||
                /(?:__cf_chl_opt|cf-chl-bypass|challenges\.cloudflare\.com\/turnstile)/i.test(sample);
            if (isCfChallenge && (status === 403 || status === 503 || status === 200)) {
                return { blocked: true, cooldownMs: 8 * 60 * 1000, reason: 'cloudflare_challenge' };
            }
        }
        if (status === 503 && headersLow.includes('retry-after')) {
            return { blocked: true, cooldownMs: 3 * 60 * 1000, reason: 'http_503_retry' };
        }
        return { blocked: false, cooldownMs: 0, reason: null };
    }

    function acquirePoliteHostSlot(host) {
        if (!host || host.endsWith('githubusercontent.com') || host === 'api.github.com' || globalThis.__HT_FAST_TEST_MODE) {
            return Promise.resolve(() => {});
        }

        const isSensitiveHost = /(?:tori\.fi|vinted\.fi|huuto\.net|hintaseuranta\.fi|duckduckgo\.com)$/.test(host);
        const minGapMs = isSensitiveHost ? 240 : 110;
        const jitterMaxMs = isSensitiveHost ? 160 : 80;
        const maxConcurrent = 2;

        return new Promise((resolve) => {
            const tryEnter = () => {
                const active = hostActiveCounts.get(host) || 0;
                if (active >= maxConcurrent) {
                    const q = hostWaitQueues.get(host) || [];
                    q.push(tryEnter);
                    hostWaitQueues.set(host, q);
                    return;
                }

                hostActiveCounts.set(host, active + 1);
                let waitMs = 0;
                const now = Date.now();
                const jitter = Math.floor(Math.random() * jitterMaxMs);

                try {
                    if (typeof GM_getValue === 'function' && typeof GM_setValue === 'function') {
                        const pacingObj = JSON.parse(GM_getValue(CONFIG.storageKeyHostPacing, '{}') || '{}');
                        const rawNext = Number(pacingObj[host]) || 0;
                        const nextAllowed = (rawNext > now + 5000) ? now : rawNext;
                        const scheduledStart = Math.max(now, nextAllowed) + jitter;
                        waitMs = Math.max(0, scheduledStart - now);
                        pacingObj[host] = scheduledStart + minGapMs;

                        // Keep pacing object tiny by pruning entries older than 60s or skewed > 10s ahead
                        for (const [k, ts] of Object.entries(pacingObj)) {
                            if (!Number.isFinite(ts) || ts < now - 60000 || ts > now + 10000) delete pacingObj[k];
                        }
                        GM_setValue(CONFIG.storageKeyHostPacing, JSON.stringify(pacingObj));
                    } else {
                        waitMs = jitter;
                    }
                } catch (_) {
                    waitMs = jitter;
                }

                let released = false;
                let leaseTimer = null;
                const releaseSlot = () => {
                    if (released) return;
                    released = true;
                    if (leaseTimer) clearTimeout(leaseTimer);
                    const cur = Math.max(0, (hostActiveCounts.get(host) || 1) - 1);
                    if (cur === 0) hostActiveCounts.delete(host);
                    else hostActiveCounts.set(host, cur);

                    const q = hostWaitQueues.get(host);
                    if (q && q.length > 0) {
                        const nextFn = q.shift();
                        if (q.length === 0) hostWaitQueues.delete(host);
                        nextFn();
                    }
                };

                const grantSlot = () => {
                    leaseTimer = setTimeout(releaseSlot, 12000);
                    resolve(releaseSlot);
                };

                if (waitMs > 0) {
                    setTimeout(grantSlot, Math.min(waitMs, 2500));
                } else {
                    grantSlot();
                }
            };

            tryEnter();
        });
    }

    function getConfiguredProxyUrl() {
        try {
            const raw = (typeof GM_getValue === 'function' ? GM_getValue(CONFIG.storageKeyProxyUrl, '') : '')
                || localStorage.getItem(CONFIG.storageKeyProxyUrl)
                || '';
            const trimmed = String(raw || '').trim().replace(/\/proxy\/?$/i, '').replace(/\/+$/, '');
            if (trimmed && /^https?:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[^\s]*)?$/i.test(trimmed)) {
                return trimmed;
            }
        } catch (_) {}
        return '';
    }

    function setConfiguredProxyUrl(rawUrl) {
        const cleaned = String(rawUrl || '').trim().replace(/\/proxy\/?$/i, '').replace(/\/+$/, '');
        const valid = cleaned && /^https?:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[^\s]*)?$/i.test(cleaned) ? cleaned : '';
        try {
            if (typeof GM_setValue === 'function') GM_setValue(CONFIG.storageKeyProxyUrl, valid);
        } catch (_) {}
        try {
            if (valid) localStorage.setItem(CONFIG.storageKeyProxyUrl, valid);
            else localStorage.removeItem(CONFIG.storageKeyProxyUrl);
        } catch (_) {}
        return valid;
    }

    if (typeof GM_registerMenuCommand === 'function') {
        try {
            GM_registerMenuCommand('☁️ HintaTutka: Serverless Proxy URL (Cloudflare Worker)', () => {
                const current = getConfiguredProxyUrl();
                const input = window.prompt(
                    'Syötä oma Cloudflare Worker -välityspalvelimen osoite (esim. https://hintatutka-proxy.oma-tili.workers.dev).\nJätä tyhjäksi käyttääksesi suoraa yhteyttä:',
                    current
                );
                if (input === null) return;
                const saved = setConfiguredProxyUrl(input);
                window.alert(saved
                    ? `☁️ HintaTutka Serverless Proxy käytössä:\n${saved}`
                    : '⚡ HintaTutka käyttää nyt suoraa yhteyttä (ei proxyä).');
            });
        } catch (_) {}
    }

    function executeRawGmGet(requestUrl, accept, effectiveTimeout, targetHost, isProxyHop = false) {
        return new Promise((resolve, reject) => {
            let settled = false;
            let reqHandle = null;
            const safeTimeoutMs = Number.isFinite(effectiveTimeout) && effectiveTimeout > 0 ? effectiveTimeout : 8500;

            const watchdogTimer = setTimeout(() => {
                if (settled) return;
                settled = true;
                try { reqHandle?.abort?.(); } catch (_) {}
                reject(new Error('WatchdogTimeout'));
            }, safeTimeoutMs + 750);

            const settleResolve = (val) => {
                if (settled) return;
                settled = true;
                clearTimeout(watchdogTimer);
                resolve(val);
            };
            const settleReject = (err) => {
                if (settled) return;
                settled = true;
                clearTimeout(watchdogTimer);
                reject(err);
            };

            try {
                reqHandle = GM_xmlhttpRequest({
                    method: 'GET',
                    url: requestUrl,
                    headers: {
                        'Accept': accept,
                        'Accept-Language': 'fi-FI,fi;q=0.9,en;q=0.8'
                    },
                    timeout: safeTimeoutMs,
                    onload: (res) => {
                        const challenge = detectAntiBotChallenge(res.status, res.responseText, res.responseHeaders);
                        if (challenge.blocked) {
                            if (!isProxyHop) tripHostCircuitBreaker(targetHost, challenge.cooldownMs, challenge.reason);
                            settleReject(new Error(`AntiBot:${challenge.reason}`));
                            return;
                        }
                        if (!isProxyHop) {
                            if (res.status === 403 && targetHost) {
                                const prev403 = (hostConsecutive403.get(targetHost) || 0) + 1;
                                hostConsecutive403.set(targetHost, prev403);
                                if (prev403 >= 2) {
                                    tripHostCircuitBreaker(targetHost, 5 * 60 * 1000, 'repeated_403');
                                }
                            } else if (targetHost && res.status >= 200 && res.status < 300) {
                                hostConsecutive403.delete(targetHost);
                            }
                        }

                        if (res.status >= 200 && res.status < 400) {
                            const headerFinalMatch = String(res.responseHeaders || '').match(/x-final-url:\s*([^\r\n]+)/i);
                            const resolvedFinalUrl = headerFinalMatch
                                ? headerFinalMatch[1].trim()
                                : (isProxyHop ? null : (res.finalUrl || requestUrl));
                            settleResolve({
                                text: res.responseText,
                                finalUrl: resolvedFinalUrl || requestUrl,
                                status: res.status,
                                viaProxy: isProxyHop
                            });
                        } else {
                            settleReject(new Error(`HTTP ${res.status}`));
                        }
                    },
                    onerror: () => settleReject(new Error('Network error')),
                    ontimeout: () => settleReject(new Error('Timeout')),
                    onabort: () => settleReject(new Error('Aborted'))
                });
            } catch (err) {
                settleReject(err);
            }
        });
    }

    function executeRawGmPostJson(requestUrl, payload, timeoutMs = 2400) {
        return new Promise((resolve, reject) => {
            if (typeof GM_xmlhttpRequest !== 'function') {
                reject(new Error('NoGMXhr'));
                return;
            }
            let settled = false;
            let reqHandle = null;
            const safeMs = Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 2400;
            const watchdog = setTimeout(() => {
                if (settled) return;
                settled = true;
                try { reqHandle?.abort?.(); } catch (_) {}
                reject(new Error('WatchdogTimeout'));
            }, safeMs + 450);

            const done = (fn, val) => {
                if (settled) return;
                settled = true;
                clearTimeout(watchdog);
                fn(val);
            };
            try {
                reqHandle = GM_xmlhttpRequest({
                    method: 'POST',
                    url: requestUrl,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    data: JSON.stringify(payload),
                    timeout: safeMs,
                    onload: (res) => {
                        if (res.status >= 200 && res.status < 300) {
                            try {
                                done(resolve, JSON.parse(res.responseText || '{}'));
                            } catch (e) {
                                done(reject, e);
                            }
                        } else {
                            done(reject, new Error(`HTTP ${res.status}`));
                        }
                    },
                    onerror: () => done(reject, new Error('Network error')),
                    ontimeout: () => done(reject, new Error('Timeout')),
                    onabort: () => done(reject, new Error('Aborted'))
                });
            } catch (err) {
                done(reject, err);
            }
        });
    }

    async function verifyCandidatesAtEdge(sourceInfo, candidates) {
        const proxyBase = getConfiguredProxyUrl();
        if (!proxyBase || !sourceInfo?.title || !Array.isArray(candidates) || candidates.length === 0) {
            return null;
        }
        const batch = candidates.slice(0, 5);
        const results = new Array(batch.length).fill(null);
        const uncachedIndices = [];
        const uncachedCands = [];

        for (let i = 0; i < batch.length; i++) {
            const c = batch[i];
            const ck = `edge_verify_v105_${String(sourceInfo.title || '').toLowerCase().slice(0, 80)}__${String(c?.title || '').toLowerCase().slice(0, 80)}`;
            const hit = getCached(ck);
            if (hit) {
                results[i] = hit;
            } else {
                uncachedIndices.push(i);
                uncachedCands.push({
                    title: c?.title || '',
                    brand: c?.brand || '',
                    ean: c?.ean || '',
                    mpn: c?.mpn || '',
                    price: c?.price ?? null,
                    store: c?.store || ''
                });
            }
        }

        if (uncachedCands.length > 0) {
            try {
                const verifyUrl = `${proxyBase.replace(/\/+$/, '')}/verify-match`;
                const data = await executeRawGmPostJson(verifyUrl, {
                    source: {
                        title: sourceInfo.title || '',
                        brand: sourceInfo.brand || '',
                        ean: sourceInfo.ean || '',
                        mpn: sourceInfo.mpn || '',
                        price: sourceInfo.price ?? null
                    },
                    candidates: uncachedCands
                }, 2400);
                const list = Array.isArray(data?.results) ? data.results : [];
                for (let j = 0; j < uncachedIndices.length; j++) {
                    const idx = uncachedIndices[j];
                    const verdict = list[j] || null;
                    if (verdict && typeof verdict.sameProduct === 'boolean') {
                        results[idx] = verdict;
                        const c = batch[idx];
                        const ck = `edge_verify_v105_${String(sourceInfo.title || '').toLowerCase().slice(0, 80)}__${String(c?.title || '').toLowerCase().slice(0, 80)}`;
                        setCached(ck, verdict);
                    }
                }
            } catch (_) {
                // Fail open gracefully so local v10.5 Hard-Conflict Matrix stays instantaneous
            }
        }
        return results;
    }

    function gmFetch(url, acceptOrOpts = 'text/html,application/xhtml+xml,application/json', timeoutMs = 8500) {
        let accept = 'text/html,application/xhtml+xml,application/json';
        let effectiveTimeout = timeoutMs;

        if (typeof acceptOrOpts === 'string') {
            accept = acceptOrOpts;
        } else if (acceptOrOpts && typeof acceptOrOpts === 'object') {
            if (acceptOrOpts.headers?.Accept) accept = acceptOrOpts.headers.Accept;
            if (Number.isFinite(acceptOrOpts.timeout)) effectiveTimeout = acceptOrOpts.timeout;
        }

        const targetHost = extractNormalizedHost(url);
        const proxyBase = getConfiguredProxyUrl();
        const shouldUseProxy = Boolean(
            proxyBase &&
            targetHost &&
            !targetHost.endsWith('githubusercontent.com') &&
            !targetHost.endsWith('github.com') &&
            !url.startsWith(proxyBase)
        );

        if (!shouldUseProxy && targetHost && isHostCircuitOpen(targetHost)) {
            return Promise.reject(new Error(`CircuitOpen:${targetHost}`));
        }

        const dedupKey = `${url}::${accept}`;
        const existing = inFlightRequests.get(dedupKey);
        if (existing) return existing;

        const reqPromise = (async () => {
            if (typeof GM_xmlhttpRequest !== 'function') {
                throw new Error('GM_xmlhttpRequest unavailable');
            }
            const releaseSlot = await acquirePoliteHostSlot(targetHost);
            try {
                if (shouldUseProxy) {
                    try {
                        const proxiedUrl = `${proxyBase}/proxy?url=${encodeURIComponent(url)}`;
                        const res = await executeRawGmGet(proxiedUrl, accept, effectiveTimeout, targetHost, true);
                        if (!res.finalUrl || res.finalUrl === proxiedUrl) res.finalUrl = url;
                        return res;
                    } catch (_) {
                        // Automatic resilient fallback to direct client fetch if serverless proxy is unreachable or declines
                    }
                }
                if (targetHost && isHostCircuitOpen(targetHost)) {
                    throw new Error(`CircuitOpen:${targetHost}`);
                }
                return await executeRawGmGet(url, accept, effectiveTimeout, targetHost, false);
            } finally {
                releaseSlot();
            }
        })().finally(() => {
            inFlightRequests.delete(dedupKey);
        });

        inFlightRequests.set(dedupKey, reqPromise);
        return reqPromise;
    }

    async function syncRemoteSelectorsInBackground() {
        try {
            if (typeof GM_getValue !== 'function' || typeof GM_setValue !== 'function') return;
            const raw = GM_getValue(CONFIG.storageKeyRemoteSelectors, '');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed?.ts && (Date.now() - parsed.ts) < CONFIG.remoteSelectorsTtlMs) {
                    return;
                }
            }
            const { text } = await gmFetch(GITHUB_SELECTORS_URL, 'application/json', 4500);
            const json = JSON.parse(text);
            if (json && typeof json === 'object' && json.schemaVersion >= 1) {
                GM_setValue(CONFIG.storageKeyRemoteSelectors, JSON.stringify({ ts: Date.now(), data: json }));
                applyRemoteSelectorConfig(json);
            }
        } catch (_) {
            // Silently retain embedded fallback selectors on offline/network error
        }
    }

    // =========================================================================
    // LIVE GITHUB UPDATE CHECKER (NOTIFIES USERS WHEN NEW VERSION IS PUSHED)
    // =========================================================================
    let latestUpdateVersion = null;
    let updateToastDismissed = false;

    function isNewerVersion(remoteVer, localVer) {
        if (!remoteVer || !localVer) return false;
        const rParts = String(remoteVer).trim().split('.').map(n => parseInt(n, 10) || 0);
        const lParts = String(localVer).trim().split('.').map(n => parseInt(n, 10) || 0);
        const len = Math.max(rParts.length, lParts.length);
        for (let i = 0; i < len; i++) {
            const r = rParts[i] || 0;
            const l = lParts[i] || 0;
            if (r > l) return true;
            if (r < l) return false;
        }
        return false;
    }

    async function fetchRemoteScriptVersion() {
        // 1. Try GitHub Contents API first (0-second CDN lag after git push)
        try {
            const { text } = await gmFetch(`${GITHUB_API_CONTENTS_URL}?_t=${Date.now()}`, 'application/vnd.github.v3.raw');
            const m = (text || '').slice(0, 1200).match(/@version\s+([0-9]+(?:\.[0-9]+)*)/i);
            if (m && m[1]) return m[1].trim();
        } catch (_) {
            // Fallback to raw.githubusercontent.com
        }
        // 2. Fallback to raw.githubusercontent.com with cache-buster
        const { text } = await gmFetch(`${GITHUB_RAW_SCRIPT_URL}?_t=${Date.now()}`, 'text/plain');
        const m = (text || '').slice(0, 1200).match(/@version\s+([0-9]+(?:\.[0-9]+)*)/i);
        return (m && m[1]) ? m[1].trim() : null;
    }

    async function checkForGithubUpdate(force = false) {
        try {
            if (!force) {
                const cachedRaw = localStorage.getItem(CONFIG.storageKeyUpdateCheck);
                if (cachedRaw) {
                    const parsed = JSON.parse(cachedRaw);
                    if (Date.now() - parsed.ts < CONFIG.updateCheckTtlMs) {
                        if (isNewerVersion(parsed.remoteVersion, SCRIPT_VERSION)) {
                            latestUpdateVersion = parsed.remoteVersion;
                        } else {
                            latestUpdateVersion = null;
                        }
                        return latestUpdateVersion;
                    }
                }
            }

            const remoteVersion = await fetchRemoteScriptVersion();
            if (remoteVersion) {
                localStorage.setItem(CONFIG.storageKeyUpdateCheck, JSON.stringify({
                    ts: Date.now(),
                    remoteVersion
                }));
                if (isNewerVersion(remoteVersion, SCRIPT_VERSION)) {
                    latestUpdateVersion = remoteVersion;
                    return remoteVersion;
                } else {
                    latestUpdateVersion = null;
                }
            }
        } catch (_) {
            // Ignore network errors during background update check
        }
        return null;
    }

    // Computes outlier-resistant statistics (IQR fence + placeholder €1 guard) for used marketplace listings
    function computeRobustUsedStats(items) {
        if (!Array.isArray(items) || items.length === 0) return null;
        const sortedPrices = items.map(i => i.price).filter(p => Number.isFinite(p) && p > 0).sort((a, b) => a - b);
        if (sortedPrices.length === 0) return null;

        const quantile = (arr, q) => {
            const pos = (arr.length - 1) * q;
            const base = Math.floor(pos);
            const rest = pos - base;
            return arr[base + 1] !== undefined ? arr[base] + rest * (arr[base + 1] - arr[base]) : arr[base];
        };

        const rawMed = quantile(sortedPrices, 0.5);
        // Strip €1-€3 "tarjoa / myydään tarjoamalle" placeholder prices when median is meaningfully higher
        let clean = rawMed >= 18
            ? sortedPrices.filter(p => p >= Math.max(3, rawMed * 0.22))
            : sortedPrices;

        // Apply Tukey IQR outlier fence when sample size >= 4
        if (clean.length >= 4) {
            const q1 = quantile(clean, 0.25);
            const q3 = quantile(clean, 0.75);
            const iqr = Math.max(q3 - q1, rawMed * 0.12);
            const lowFence = Math.max(1, q1 - 1.5 * iqr);
            const highFence = q3 + 1.65 * iqr;
            const fenced = clean.filter(p => p >= lowFence && p <= highFence);
            if (fenced.length >= 2) clean = fenced;
        }

        if (clean.length === 0) clean = sortedPrices;
        const minPrice = clean[0];
        const maxPrice = clean[clean.length - 1];
        const avgPrice = clean.reduce((s, v) => s + v, 0) / clean.length;
        const medianPrice = quantile(clean, 0.5);
        return { minPrice, maxPrice, avgPrice, medianPrice };
    }

    const USED_WANTED_OR_RENTAL_RX = /\b(?:ostetaan|halutaan\s+ostaa|etsitään|vuokrataan|vuokralle|annetaan|wanted|looking\s+for|wtb|köpes|sökes|szukam|kupię)\b/i;
    const USED_BROKEN_OR_PARTS_RX = /\b(?:rikki|rikkinäinen|viallinen|vikainen|varaosiksi|varaosa(?:ksi|laite)?|ei\s+toimi|ei\s+käynnisty|näyttö\s+rikki|lasi\s+rikki|halki|säröillä|pelkkä\s+laatikko|tyhjä\s+laatikko|alkuperäinen\s+laatikko|myyntipakkaus|box\s+only|empty\s+box|for\s+parts|broken|defective|faulty|damaged|not\s+working|cracked\s+screen|defekt|trasig|sönder|reservdelar|uszkodzon[yae]|na\s+części|zepsut[yae]|nie\s+działa|sugedęs|dalimis|katki)\b/i;
    const USED_FULL_PC_RX = /\b(?:pelikone|pelitietokone|keskusyksikkö|konepaketti|tietokonepaketti|gaming\s+pc|desktop\s+pc|pc\s+build)\b/i;

    function getSpecCacheKeySuffix(targetName) {
        if (!targetName) return '';
        const sp = extractStructuredSpecs(targetName);
        const parts = [];
        if (sp.ramFormFactor) parts.push(sp.ramFormFactor);
        if (sp.ramGen) parts.push(sp.ramGen);
        if (sp.ramKitLayout) parts.push(sp.ramKitLayout);
        if (sp.ramSpeedMhz) parts.push(`${sp.ramSpeedMhz}m`);
        if (sp.ssdFormFactor) parts.push(sp.ssdFormFactor);
        if (sp.ssdPcieGen) parts.push(`p${sp.ssdPcieGen}`);
        if (sp.moboFormFactor) parts.push(sp.moboFormFactor);
        if (sp.cpuSocket) parts.push(sp.cpuSocket);
        if (sp.storageSet.size > 0) parts.push([...sp.storageSet].sort().join(','));
        if (sp.screenInches.size > 0) parts.push(`${[...sp.screenInches].sort().join(',')}in`);
        if (sp.isCellular) parts.push('cell');
        if (sp.isBareTool) parts.push('bare');
        else if (sp.isBatteryKit) parts.push('kit');
        if (sp.cameraMount) parts.push(sp.cameraMount);
        if (sp.lensFocalMm) parts.push(sp.lensFocalMm);
        if (sp.lensAperture) parts.push(`f${sp.lensAperture}`);
        if (sp.cameraMark) parts.push(`mk${sp.cameraMark}`);
        if (sp.isCameraBodyOnly) parts.push('body');
        else if (sp.isCameraLensKit) parts.push('camkit');
        if (sp.isRefurb) parts.push('refurb');
        if (sp.packCount > 1) parts.push(`x${sp.packCount}`);
        return parts.length > 0 ? `__sp_${parts.join('_')}` : '';
    }

    function doesToriHeadingMatchQuery(heading, query, targetTitle, allowExtraTierModifiers = false) {
        const normHeading = normalizeSwappedModelOrder(heading)
            .toLowerCase()
            .replace(/\b(\d+)\s*gt\b/gi, '$1gb')
            .replace(/\b(\d+)\s*tt\b/gi, '$1tb')
            .replace(/\b(\d+)\s*gb\b/gi, '$1gb')
            .replace(/[-_/,()+:;|[\]]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        const normQuery = normalizeSwappedModelOrder(query)
            .toLowerCase()
            .replace(/\b(\d+)\s*gt\b/gi, '$1gb')
            .replace(/\b(\d+)\s*tt\b/gi, '$1tb')
            .replace(/\b(\d+)\s*gb\b/gi, '$1gb')
            .replace(/[-_/,()+:;|[\]]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

        const headingTokens = new Set(normHeading.split(' ').filter(Boolean));
        const queryTokens = normQuery.split(' ').filter(Boolean);
        if (queryTokens.length === 0) return false;

        const optionalUmbrellaBrands = new Set([
            'apple', 'samsung', 'sony', 'microsoft', 'amd', 'intel', 'nvidia', 'geforce', 'radeon',
            'google', 'lenovo', 'asus', 'acer', 'msi', 'gigabyte', 'hp', 'dell', 'logitech', 'razer',
            'corsair', 'steelseries', 'hyperx', 'jbl', 'bose', 'sennheiser', 'garmin'
        ]);

        const tokenSynonyms = {
            'playstation': ['playstation', 'ps', 'ps5', 'ps4'],
            'ps5': ['ps5', 'playstation'],
            'ryzen': ['ryzen', 'r5', 'r7', 'r9'],
            'macbook': ['macbook', 'mbp', 'mba'],
            'iphone': ['iphone']
        };

        const nonBrandTokens = queryTokens.filter(t => !optionalUmbrellaBrands.has(t));

        for (const qToken of queryTokens) {
            if (optionalUmbrellaBrands.has(qToken) && nonBrandTokens.length >= 2) {
                continue;
            }

            const syns = tokenSynonyms[qToken] || [qToken];
            let matched = false;
            for (const syn of syns) {
                if (headingTokens.has(syn)) {
                    matched = true;
                    break;
                }
                const escaped = syn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                if (syn.length >= 2 && new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, 'i').test(normHeading)) {
                    matched = true;
                    break;
                }
            }
            if (!matched) return false;
        }

        for (let i = 0; i < queryTokens.length - 1; i++) {
            const w1 = queryTokens[i];
            const w2 = queryTokens[i + 1];
            if (/^[a-zäöå]{2,}$/i.test(w1) && /^\d{1,2}[a-z]?$/i.test(w2)) {
                const w1Esc = w1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const w2Esc = w2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                // Allow "mini 4", "mini4", or human-swapped "mini pro 4", while rejecting reversed "rs 4 mini" and subvariants ("17e" vs "17")
                const pairRx = new RegExp(`\\b${w1Esc}\\s+(?:(?:pro|max|ultra|plus|air|ti|super)\\s+)?${w2Esc}\\b`, 'i');
                const joinedRx = new RegExp(`\\b${w1Esc}${w2Esc}\\b`, 'i');
                if (!pairRx.test(normHeading) && !joinedRx.test(normHeading)) {
                    return false;
                }
            }
        }

        const nonTierPhraseRx = /\b(?:air\s+(?:purifiers?|fryers?|conditioners?|coolers?|compressors?|humidifiers?|filters?)|mini\s+(?:itx|led|dp|displayport|hdmi|usb|jack)|super\s+retina|ultra\s+(?:wide|hd)|one\s*\+|oneplus)\b/gi;
        const cleanQueryTier = normQuery.replace(nonTierPhraseRx, ' ');
        const cleanHeadingTierTokens = new Set(normHeading.replace(nonTierPhraseRx, ' ').split(/\s+/).filter(Boolean));
        const tierModifiers = ['pro', 'max', 'ultra', 'plus', 'mini', 'air', 'ti', 'super', 'xtx', 'xt', 'x3d', 'oled', 'fe', 'lite', 'ddr4', 'ddr5'];
        const coreTargetForTier = extractCoreProductTitle(targetTitle || '');
        const refString = `${cleanQueryTier} ${normalizeSwappedModelOrder(coreTargetForTier).toLowerCase().replace(nonTierPhraseRx, ' ')}`;
        for (const mod of tierModifiers) {
            const modRx = new RegExp(`(?<![a-z0-9])${mod}(?![a-z0-9])`, 'i');
            const queryHasMod = modRx.test(cleanQueryTier);
            const targetHasMod = queryHasMod || modRx.test(refString);
            const headingHasMod = cleanHeadingTierTokens.has(mod);

            if (allowExtraTierModifiers) {
                // In fallback mode (e.g. user searched partial "DJI Mini 4" without typing "Pro"),
                // require modifiers the user explicitly typed ("mini"), but allow extra tier suffixes ("pro") in headings
                if (queryHasMod && !headingHasMod) {
                    return false;
                }
            } else {
                if (targetHasMod !== headingHasMod) {
                    return false;
                }
            }
        }

        // Enforce Hard-Conflict Attribute Matrix on used listings (SO-DIMM vs UDIMM, 128GB vs 256GB, Wi-Fi vs Cellular, bare tool vs kit, socket, brand, etc.)
        // Ignore refurb/used condition and asymmetric wireless/heatsink omissions common in terse human-written classifieds
        const specRef = targetTitle || query;
        if (specRef) {
            const specCompat = evaluateSpecCompatibility(specRef, heading);
            const ignoredReasons = new Set(['condition_refurb', 'wireless_asymmetric', 'ssd_heatsink_mismatch']);
            if (allowExtraTierModifiers) {
                ignoredReasons.add('tier_mismatch');
                ignoredReasons.add('gen_missing');
            }
            const hardUsedConflicts = (specCompat.conflictReasons || []).filter(r => !ignoredReasons.has(r));
            if (hardUsedConflicts.length > 0) {
                return false;
            }
        }

        return true;
    }

    async function fetchToriUsedListings(productInfo, marketProduct, customQuery = null) {
        if (isScraperDisabled('tori')) return { query: '', items: [], stats: null };
        // Combine resolved marketProduct model queries with customQuery so partial searches like "DJI Mini 4"
        // also search the resolved model "DJI Mini 4 Pro" on Tori.fi
        const builtQueries = buildToriSearchQueries(
            customQuery ? { name: customQuery } : productInfo,
            marketProduct
        );
        const queries = [];
        for (const q of [...builtQueries, ...(customQuery ? [customQuery] : [])]) {
            const cleanQ = (q || '').trim();
            if (cleanQ && !queries.some(x => x.toLowerCase() === cleanQ.toLowerCase())) {
                queries.push(cleanQ);
            }
        }

        if (queries.length === 0) return { query: '', items: [], stats: null };

        const referenceNewPrice = marketProduct?.lowestPrice || (!productInfo?.isUsedSite ? productInfo?.currentPrice : null);
        const pageSpecSuffix = (!customQuery && productInfo?.pageSpecHints) ? ` ; ${productInfo.pageSpecHints}` : '';
        const targetTitle = `${marketProduct?.title || productInfo?.name || customQuery || ''}${pageSpecSuffix}`.trim();
        const targetLower = targetTitle.toLowerCase();

        const targetIsFullPc = /pelikone|pelitietokone|tietokone|keskusyksikkö|gaming pc|desktop/i.test(targetLower);
        const targetIsAccessory = /suojakuori|kuoret|kotelo|panssarilasi|suojalasi|laturi|kaapeli|adapteri|ranneke|laukku|akku|propelli|ohjain|suodin|suodinsarja|case|cover|charger|cable|strap|battery|controller|filter/i.test(targetLower);
        const specSuffix = getSpecCacheKeySuffix(targetTitle);

        for (const q of queries) {
            const cacheKey = `tori_${q.toLowerCase()}_${(marketProduct?.title || '').toLowerCase().slice(0, 24)}${specSuffix}`;
            const cached = getCached(cacheKey);
            if (cached) return cached;

            const apiUrl = `https://www.tori.fi/recommerce/forsale/search/api/search/SEARCH_ID_BAP_COMMON?q=${encodeURIComponent(q)}`;
            try {
                const { text } = await gmFetch(apiUrl, 'application/json', 4800);
                const data = JSON.parse(text);
                const docs = Array.isArray(data?.docs) ? data.docs : [];

                const filterDocs = (allowExtraMods) => {
                    const matchedItems = [];
                    for (const doc of docs) {
                        const price = doc?.price?.amount;
                        const heading = (doc?.heading || '').trim();
                        if (!Number.isFinite(price) || price <= 0 || !heading) continue;

                        if (doc.trade_type && USED_WANTED_OR_RENTAL_RX.test(doc.trade_type)) continue;
                        const lowerHeading = heading.toLowerCase();
                        if (USED_WANTED_OR_RENTAL_RX.test(lowerHeading) || /^o:/i.test(lowerHeading)) {
                            continue;
                        }

                        if (USED_BROKEN_OR_PARTS_RX.test(lowerHeading)) {
                            continue;
                        }

                        // Exclude cheap accessories, camera ND/PL filters (suodinsarja), propellers, bags, chargers, etc.
                        if (!targetIsAccessory && /\b(suojakuori|kuoret|kuori|panssarilasi|suojalasi|näytönsuoja|laturi|autolaturi|virtalähde|kaapeli|ranneke|suojakotelo|akkuja|lisäakku|varaosat|propellit|potkurit|potkurisuojat|kantolaukku|olkalaukku|suodinsarja|suodin|suotimet|nd-suodin|linssisuoja|gimbal-suoja|pelkkä ohjain|rc\s*\d?\s*ohjain)\b/i.test(lowerHeading)) {
                            continue;
                        }

                        if (!targetIsFullPc && USED_FULL_PC_RX.test(lowerHeading)) {
                            continue;
                        }

                        if (!doesToriHeadingMatchQuery(heading, q, targetTitle, allowExtraMods)) {
                            continue;
                        }

                        if (referenceNewPrice && referenceNewPrice > 30) {
                            const ratio = price / referenceNewPrice;
                            const isFurn = productInfo?.category === 'furniture' || detectProductCategory(targetTitle) === 'furniture';
                            const minRatio = isFurn ? 0.08 : 0.35;
                            const maxRatio = isFurn ? 1.35 : 1.25;
                            if (ratio < minRatio || ratio > maxRatio) continue;
                        }

                        const flags = Array.isArray(doc.flags) ? doc.flags : [];
                        const hasToriDiili = flags.includes('shipping_exists') ||
                            flags.includes('buy_now') ||
                            (Array.isArray(doc.labels) && doc.labels.some(l => l.id === 'fiks_ferdig'));
                        const isCompany = flags.includes('retailer');

                        matchedItems.push({
                            id: String(doc.id),
                            source: 'tori',
                            title: heading,
                            price,
                            location: doc.location || 'Suomi',
                            url: doc.canonical_url || `https://www.tori.fi/recommerce/forsale/item/${doc.id}`,
                            imageUrl: doc.image?.url || (Array.isArray(doc.image_urls) ? doc.image_urls[0] : null),
                            hasToriDiili,
                            isCompany,
                            timestamp: doc.timestamp || Date.now(),
                            dateStr: formatTimestampDate(doc.timestamp)
                        });
                    }
                    return matchedItems;
                };

                // Pass 1: Strict tier modifier matching
                let items = filterDocs(false);
                // Pass 2: Only when user manually typed a partial customQuery without a resolved marketProduct (e.g. "DJI Mini 4"), allow extra tier suffixes
                if (items.length === 0 && customQuery && !marketProduct) {
                    items = filterDocs(true);
                }

                items.sort((a, b) => a.price - b.price);

                if (items.length > 0) {
                    const stats = computeRobustUsedStats(items);
                    if (stats && stats.medianPrice >= 18) {
                        items = items.filter(i => i.price >= Math.max(3, stats.medianPrice * 0.22));
                    }
                    const res = {
                        query: q,
                        items,
                        stats: computeRobustUsedStats(items) || stats
                    };
                    setCached(cacheKey, res);
                    return res;
                }
            } catch (_) {
                // Continue to next query
            }
        }

        return { query: queries[0] || '', items: [], stats: null };
    }

    async function fetchVintedUsedListings(productInfo, marketProduct, customQuery = null) {
        if (isScraperDisabled('vinted')) return { query: '', items: [] };
        const builtQueries = buildToriSearchQueries(
            customQuery ? { name: customQuery } : productInfo,
            marketProduct
        );
        const queries = [];
        for (const q of [...builtQueries, ...(customQuery ? [customQuery] : [])]) {
            const cleanQ = (q || '').trim();
            if (cleanQ && !queries.some(x => x.toLowerCase() === cleanQ.toLowerCase())) {
                queries.push(cleanQ);
            }
        }

        if (queries.length === 0) return { query: '', items: [] };

        const referenceNewPrice = marketProduct?.lowestPrice || (!productInfo?.isUsedSite ? productInfo?.currentPrice : null);
        const pageSpecSuffix = (!customQuery && productInfo?.pageSpecHints) ? ` ; ${productInfo.pageSpecHints}` : '';
        const targetTitle = `${marketProduct?.title || productInfo?.name || customQuery || ''}${pageSpecSuffix}`.trim();
        const targetLower = targetTitle.toLowerCase();
        const targetIsFullPc = /pelikone|pelitietokone|tietokone|keskusyksikkö|gaming pc|desktop/i.test(targetLower);
        const targetIsAccessory = /suojakuori|kuoret|kotelo|panssarilasi|suojalasi|laturi|kaapeli|adapteri|ranneke|laukku|akku|propelli|ohjain|suodin|suodinsarja|case|cover|charger|cable|strap|battery|controller|filter/i.test(targetLower);
        const accessoryRx = /\b(case|cover|guard|propeller|propellers|śmigła|futerał|osłona|ochrona|etui|szkło|pudełko|kartong|krepšys|tašė|bateria|battery|akumulator|akku|ramie|arm|charger|cable|holder|mount|teline|suoja|suodinsarja|filtry|filtrai|filter|filters)\b/i;
        const specSuffix = getSpecCacheKeySuffix(targetTitle);

        for (const q of queries.slice(0, 2)) {
            const cacheKey = `vinted_${q.toLowerCase()}_${(marketProduct?.title || '').toLowerCase().slice(0, 20)}${specSuffix}`;
            const cached = getCached(cacheKey);
            if (cached) return cached;

            const searchUrl = `https://www.vinted.fi/catalog?search_text=${encodeURIComponent(q)}`;
            try {
                const { text: html } = await gmFetch(searchUrl, 'text/html,application/xhtml+xml', 4800);
                const items = [];
                const seenIds = new Set();
                const itemRegex = /<a[^>]+href="(\/items\/(\d+)[^"]*)"[^>]+title="([^"]+)"/g;
                let m;

                while ((m = itemRegex.exec(html)) !== null) {
                    const href = m[1];
                    const id = m[2];
                    const rawTitle = m[3];
                    if (seenIds.has(id)) continue;
                    seenIds.add(id);

                    const parts = rawTitle.split(',').map(s => s.trim());
                    const title = parts[0] || '';
                    if (!title) continue;

                    let brand = '';
                    let condition = '';
                    const priceMatches = [...rawTitle.matchAll(/((?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+(?:[.,]\d{2})?)\s*€/g)]
                        .map(x => parsePriceNumber(x[1].replace(/&nbsp;/gi, ' ')))
                        .filter(Boolean);
                    const price = priceMatches[0] || null;
                    if (!price || price <= 0) continue;

                    for (const p of parts) {
                        if (/^Tuotemerkki:\s*(.+)$/i.test(p)) {
                            brand = p.replace(/^Tuotemerkki:\s*/i, '').trim();
                        } else if (/^Kunto:\s*(.+)$/i.test(p)) {
                            condition = p.replace(/^Kunto:\s*/i, '').trim();
                        }
                    }

                    if (USED_WANTED_OR_RENTAL_RX.test(title) || USED_BROKEN_OR_PARTS_RX.test(title)) continue;
                    if (!targetIsFullPc && USED_FULL_PC_RX.test(title)) continue;
                    if (!targetIsAccessory && accessoryRx.test(title)) continue;

                    if (referenceNewPrice && referenceNewPrice > 30) {
                        const ratio = price / referenceNewPrice;
                        const isFurn = productInfo?.category === 'furniture' || detectProductCategory(targetTitle) === 'furniture';
                        const minRatio = isFurn ? 0.08 : 0.32;
                        const maxRatio = isFurn ? 1.35 : 1.30;
                        if (ratio < minRatio || ratio > maxRatio) continue;
                    }

                    if (!doesToriHeadingMatchQuery(title, q, targetTitle, false)) {
                        continue;
                    }

                    const imgBlock = html.slice(Math.max(0, m.index - 500), m.index);
                    const imgMatch = imgBlock.match(/<img[^>]+src="([^"]+)"/i);
                    const imageUrl = imgMatch ? imgMatch[1] : null;

                    items.push({
                        id: `vinted_${id}`,
                        source: 'vinted',
                        title,
                        brand,
                        condition,
                        price,
                        location: 'Vinted',
                        url: `https://www.vinted.fi${href.split('?')[0]}`,
                        imageUrl,
                        hasToriDiili: false,
                        hasVintedProtection: true,
                        isCompany: false,
                        timestamp: Date.now(),
                        dateStr: condition || 'Vinted'
                    });
                }

                items.sort((a, b) => a.price - b.price);
                const res = { query: q, items };
                setCached(cacheKey, res);
                if (items.length > 0) return res;
            } catch (_) {
                // Ignore Vinted fetch error
            }
        }
        return { query: queries[0] || '', items: [] };
    }

    async function fetchHuutoUsedListings(productInfo, marketProduct, customQuery = null) {
        if (isScraperDisabled('huuto')) return { query: '', items: [] };
        const rawName = customQuery || marketProduct?.title || productInfo?.name || '';
        if (!rawName) return { query: '', items: [] };

        const pageSpecSuffix = (!customQuery && productInfo?.pageSpecHints) ? ` ; ${productInfo.pageSpecHints}` : '';
        const targetTitle = `${marketProduct?.title || productInfo?.name || customQuery || ''}${pageSpecSuffix}`.trim();
        const targetLower = targetTitle.toLowerCase();
        const targetIsFullPc = /pelikone|pelitietokone|tietokone|keskusyksikkö|gaming pc|desktop/i.test(targetLower);
        const conciseQuery = extractConciseModelQuery(rawName);
        const simplifiedQuery = simplifyProductNameForSearch(rawName);
        const queries = Array.from(new Set([conciseQuery, simplifiedQuery, rawName].filter(Boolean)));
        const referenceNewPrice = getFilteredOffersAndLowest(marketProduct, false, false).lowestPrice || productInfo?.currentPrice || null;
        const specSuffix = getSpecCacheKeySuffix(targetTitle);

        for (const q of queries) {
            const cacheKey = `huuto_${normalizeQueryForCache(q)}${specSuffix}`;
            const cached = getCached(cacheKey);
            if (cached && Array.isArray(cached.items)) {
                if (cached.items.length > 0) return cached;
            }

            try {
                const searchUrl = `https://api.huuto.net/1.1/items?words=${encodeURIComponent(q)}&limit=25`;
                const { text: respText } = await gmFetch(searchUrl, 'application/json', 4800);
                if (!respText) continue;

                let data;
                try {
                    data = JSON.parse(respText);
                } catch (_) {
                    continue;
                }

                const rawItems = Array.isArray(data.items) ? data.items : [];
                const items = [];
                const seenIds = new Set();
                const accessoryRx = /\b(kotelo|suojakotelo|kantolaukku|laukku|reppu|suodin|suodatin|suodinsarja|linssinsuojus|potkurit|potkuri|propeller|propellers|laturi|lataustelakka|akku|akut|battery|batteries|varaosa|varaosat|panssarilasi|suojalasi|pölysuoja|pelkkä\s*laatikko|tyhjä\s*laatikko|box\s*only|empty\s*box)\b/i;
                const targetIsAccessory = accessoryRx.test(targetLower);

                for (const it of rawItems) {
                    if (!it || !it.id || seenIds.has(it.id)) continue;
                    seenIds.add(it.id);

                    const title = (it.title || '').replace(/\s+/g, ' ').trim();
                    const price = Number(it.buyNowPrice || it.currentPrice || 0);
                    if (!price || price <= 0) continue;

                    if (USED_WANTED_OR_RENTAL_RX.test(title) || USED_BROKEN_OR_PARTS_RX.test(title) || /^o:/i.test(title)) continue;
                    if (!targetIsFullPc && USED_FULL_PC_RX.test(title)) continue;
                    if (!targetIsAccessory && accessoryRx.test(title)) continue;

                    if (referenceNewPrice && referenceNewPrice > 30) {
                        const ratio = price / referenceNewPrice;
                        const isFurn = productInfo?.category === 'furniture' || detectProductCategory(targetTitle) === 'furniture';
                        const minRatio = isFurn ? 0.08 : 0.32;
                        const maxRatio = isFurn ? 1.35 : 1.30;
                        if (ratio < minRatio || ratio > maxRatio) continue;
                    }

                    if (!doesToriHeadingMatchQuery(title, q, targetTitle, false)) {
                        continue;
                    }

                    const imageUrl = it.images?.[0]?.links?.thumbnail || it.images?.[0]?.links?.medium || null;
                    const dateStr = it.listTime ? String(it.listTime).slice(0, 10).split('-').reverse().slice(0, 2).join('.') : 'Huuto';

                    items.push({
                        id: `huuto_${it.id}`,
                        source: 'huuto',
                        title,
                        brand: null,
                        condition: it.category || null,
                        price,
                        location: it.location || 'Huuto.net',
                        url: it.links?.alternative || `https://www.huuto.net/kohteet/${it.id}`,
                        imageUrl,
                        hasToriDiili: false,
                        hasVintedProtection: false,
                        isHuuto: true,
                        isCompany: false,
                        timestamp: Date.now(),
                        dateStr
                    });
                }

                items.sort((a, b) => a.price - b.price);
                const res = { query: q, items };
                setCached(cacheKey, res);
                if (items.length > 0) return res;
            } catch (_) {
                // Ignore Huuto fetch error
            }
        }
        return { query: queries[0] || '', items: [] };
    }

    async function fetchUsedMarketListings(productInfo, marketProduct, customQuery = null) {
        const [toriData, vintedData, huutoData] = await Promise.all([
            fetchToriUsedListings(productInfo, marketProduct, customQuery).catch(() => ({ query: '', items: [], stats: null })),
            fetchVintedUsedListings(productInfo, marketProduct, customQuery).catch(() => ({ query: '', items: [] })),
            fetchHuutoUsedListings(productInfo, marketProduct, customQuery).catch(() => ({ query: '', items: [] }))
        ]);

        const toriItems = toriData?.items || [];
        const vintedItems = vintedData?.items || [];
        const huutoItems = huutoData?.items || [];
        let combinedItems = [...toriItems, ...vintedItems, ...huutoItems].sort((a, b) => a.price - b.price);

        let stats = null;
        if (combinedItems.length > 0) {
            stats = computeRobustUsedStats(combinedItems);
            // Filter out €1-€3 "tarjoa" dummy listings when median is meaningfully higher
            if (stats && stats.medianPrice >= 18) {
                const floor = Math.max(3, stats.medianPrice * 0.22);
                const filtered = combinedItems.filter(i => i.price >= floor);
                if (filtered.length > 0) {
                    combinedItems = filtered;
                    stats = computeRobustUsedStats(combinedItems) || stats;
                }
            }
        } else {
            stats = toriData?.stats || null;
        }

        const primaryQuery = toriData?.query || vintedData?.query || huutoData?.query || customQuery || extractConciseModelQuery(productInfo?.name) || '';
        return {
            query: primaryQuery,
            items: combinedItems,
            stats,
            toriCount: combinedItems.filter(i => i.source === 'tori').length,
            vintedCount: combinedItems.filter(i => i.source === 'vinted').length,
            huutoCount: combinedItems.filter(i => i.source === 'huuto').length,
            toriQuery: toriData?.query || primaryQuery,
            vintedQuery: vintedData?.query || primaryQuery,
            huutoQuery: huutoData?.query || primaryQuery
        };
    }

    const STOP_WORDS_FOR_MATCHING = new Set([
        'the', 'and', 'for', 'with', 'new', 'uusi',
        'valkoinen', 'musta', 'harmaa', 'hopea', 'sininen', 'vihreä', 'punainen', 'kulta', 'beige', 'ruskea',
        'viininpunainen', 'jäätikkö', 'salvia', 'laventeli', 'oranssi', 'pinkki', 'violetti', 'keltainen', 'titaani', 'mustatitaani', 'luonnontitaani', 'valkotitaani',
        'white', 'black', 'grey', 'gray', 'silver', 'blue', 'green', 'red', 'gold',
        'wine', 'burgundy', 'glacier', 'polar', 'midnight', 'starlight', 'sage', 'lavender', 'orange', 'pink', 'purple', 'yellow', 'titanium',
        'edestä', 'päältä', 'täytettävä', 'kpl', 'pkt', 'sarja', 'malli', 'edition', 'series', 'dual', 'sim',
        // Marketing descriptors that must not disqualify concise database titles
        'phone', 'smartphone', 'puhelin', 'älypuhelin', 'mobiltelefon',
        'electric', 'toothbrush', 'sähköhammasharja', 'hammasharja', 'cleaner', 'flosser', 'cordless',
        'interdental', 'hammasvälepuhdistin', 'hammasväli', 'puhdistin', 'ilmanpuhdistin', 'purifier', 'laite', 'tuote', 'valaisin',
        'työvalaisin', 'akku', 'runko', 'paketti', 'tuplapakkaus', 'setti', 'bundle', 'original', 'aito',
        '2in1', '3in1', '4in1', '5in1', '6in1', '7in1', '8in1', '9in1', '10in1', 'allin1'
    ]);

    function extractMeaningfulTokens(str) {
        if (!str) return [];
        const core = extractCoreProductTitle(str);
        const isPsuContext = /\b(?:w\b|psu|virtalähde|80\+|power\s*supply)/i.test(str);
        const psuEfficiencyRatings = new Set(['gold', 'platinum', 'titanium', 'bronze', 'silver']);

        return normalizeSwappedModelOrder(core)
            .toLowerCase()
            .replace(/\b([a-z]{1,4}\d{1,3})\+(?![a-z0-9])/gi, '$1 plus')
            .replace(/\b(\d{1,2})\s*\/\s*(\d{2,4})\s*(gb|gt|tb|tt)\b/gi, ' $2$3 ')
            .replace(/\b(\d{1,4})\s*(gb|gt)\b/gi, (_, n) => {
                const num = parseInt(n, 10);
                if (num === 1000 || num === 1024) return ' 1tb ';
                if (num === 2000 || num === 2048) return ' 2tb ';
                if (num === 4000 || num === 4096) return ' 4tb ';
                return ` ${num}gb `;
            })
            .replace(/\b(\d{1,2})\s*(tb|tt)\b/gi, ' $1tb ')
            .replace(/\b(\d{3,4})\s*w\b/gi, ' $1w ')
            .replace(/\b\d+(?:[.,]\d+)?\s*(?:kg|g|l|dl|cl|ml|cm|mm|m|kpl|hz|mhz|ghz|mp|mpx|mah)\b/gi, ' ')
            .split(/[\s/\-,()+:;|[\]]+/)
            .filter(t => (t.length >= 2 || /^\d+$/.test(t)) && (!STOP_WORDS_FOR_MATCHING.has(t) || (isPsuContext && psuEfficiencyRatings.has(t))));
    }

    function doesItemMatchQueryWords(itemTitle, queryStr) {
        if (!itemTitle || !queryStr) return false;
        const qTokens = extractMeaningfulTokens(queryStr);
        const itemTokens = extractMeaningfulTokens(itemTitle);
        const itemTokenSet = new Set(itemTokens);
        const queryTokenSet = new Set(qTokens);

        // 1. If both share an exact non-regional alphanumeric model code, require high-entropy MPN OR corroboration on multi-word titles
        const targetCodes = extractModelCodes(queryStr).filter(c => !isAppleRegionalPartNumber(c));
        const itemCodes = extractModelCodes(itemTitle).filter(c => !isAppleRegionalPartNumber(c));
        if (targetCodes.length > 0 && itemCodes.length > 0) {
            const matchedCodes = targetCodes.filter(tc =>
                itemCodes.some(ic => tc === ic || (tc.split(/[-/]/)[0].length >= 5 && tc.split(/[-/]/)[0] === ic.split(/[-/]/)[0]))
            );
            if (matchedCodes.length > 0) {
                const hasHighEntropy = matchedCodes.some(c => isHighEntropyModelCode(c));
                if (hasHighEntropy || qTokens.length <= 2) return true;
                const matchedCodeLowerSet = new Set(matchedCodes.flatMap(c => [c.toLowerCase(), c.toLowerCase().split(/[-/]/)[0]]));
                const otherQTokens = qTokens.filter(t => !matchedCodeLowerSet.has(t));
                const normItemLower = itemTitle.toLowerCase();
                if (otherQTokens.length === 0 || otherQTokens.some(t => tokenMatchesTextOrSynonym(t, normItemLower, itemTokenSet))) {
                    return true;
                }
            }
        }

        // Guard against generation/series replacements (e.g. iPhone 17 vs iPhone 18, iPhone 17e vs 17, Pixel 9a vs 9, S24 vs S25)
        const qSpecs = extractStructuredSpecs(queryStr);
        const iSpecs = extractStructuredSpecs(itemTitle);
        const qGenOnly = [...qSpecs.genTokens].filter(g => !iSpecs.genTokens.has(g));
        const iGenOnly = [...iSpecs.genTokens].filter(g => !qSpecs.genTokens.has(g));
        if (qGenOnly.length > 0 && iGenOnly.length > 0) {
            return false;
        }
        const candWords = extractCoreProductTitle(itemTitle).trim().split(/\s+/).filter(Boolean);
        const isPureMpnCand = candWords.length <= 2 && itemCodes.length > 0;
        if (qSpecs.genTokens.size > 0 && iSpecs.genTokens.size === 0 && !isPureMpnCand) {
            return false;
        }

        if (qTokens.length === 0 || itemTokens.length === 0) return false;

        const normTitle = normalizeSwappedModelOrder(extractCoreProductTitle(itemTitle))
            .toLowerCase()
            .replace(/\b(\d{1,4})\s*(?:gb|gt)\b/gi, (_, n) => {
                const num = parseInt(n, 10);
                if (num === 1000 || num === 1024) return '1tb';
                if (num === 2000 || num === 2048) return '2tb';
                return `${num}gb`;
            })
            .replace(/\b(\d{1,2})\s*(?:tb|tt)\b/gi, '$1tb');
        const normQuery = normalizeSwappedModelOrder(extractCoreProductTitle(queryStr))
            .toLowerCase()
            .replace(/\b(\d{1,4})\s*(?:gb|gt)\b/gi, (_, n) => {
                const num = parseInt(n, 10);
                if (num === 1000 || num === 1024) return '1tb';
                if (num === 2000 || num === 2048) return '2tb';
                return `${num}gb`;
            })
            .replace(/\b(\d{1,2})\s*(?:tb|tt)\b/gi, '$1tb');

        let matchedQ = 0;
        let firstQMatched = false;
        for (let i = 0; i < qTokens.length; i++) {
            const token = qTokens[i];
            if (tokenMatchesTextOrSynonym(token, normTitle, itemTokenSet)) {
                matchedQ++;
                if (i === 0) firstQMatched = true;
            }
        }

        let matchedItem = 0;
        for (const token of itemTokens) {
            if (tokenMatchesTextOrSynonym(token, normQuery, queryTokenSet)) {
                matchedItem++;
            }
        }

        const qRatio = matchedQ / qTokens.length;
        const itemRatio = matchedItem / itemTokens.length;

        if (matchedQ === 0 && matchedItem === 0) return false;
        const validItemSubset = (itemTokens.length >= 2 || qTokens.length === 1) && itemRatio >= 0.75 && qRatio >= 0.45;
        return (firstQMatched && qRatio >= 0.55) || validItemSubset;
    }

    function evaluateCategoryCompatibility(targetName, candidateCategory = '', candidateName = '') {
        const cat = String(candidateCategory || '').toLowerCase().trim();
        const targ = String(targetName || '').toLowerCase();
        if (!cat || !targ) return { hasCategoryConflict: false, reason: null };

        const isAccessoryCat = /\b(?:suojakuor\w*|suojakotel\w*|suojalasi\w*|panssarilasi\w*|näytönsuoj\w*|laturit\b|kaapelit\b|adapterit\b|sovittimet\b|varaosat\b|tarvikkeet\b|vesiblokit\b|kiinnikkeet\b|laukut\b|reput\b|kannettavien\s+akut|akut\s+ja\s+paristot|pölypussit\b|suodattimet\b|vaihtopäät\b|vaihtoharjat\b|painepesurin\s+tarvikkeet|rannekkeet\b|kotelot\s+puhelim\w*)\b/i.test(cat);
        const targetWantsAccessory = /\b(?:suojakuor\w*|suojakotel\w*|kotelo\b|case\b|cover\b|suojalasi\w*|panssarilasi\w*|screen\s*protector|laturi\b|charger\b|kaapeli\b|cable\b|adapteri\b|adapter\b|sovitin\b|varaosa\w*|tarvike\w*|vesiblokki\b|waterblock|kiinnike\b|bracket\b|riser\b|laukku\b|reppu\b|akku\b|battery\b|pölypussi\w*|suodatin\w*|filter\b|vaihtopää\w*|vaihtoharja\w*|harja\b|brush\b|ranneke\w*|strap\b)\b/i.test(targ);
        if (isAccessoryCat && !targetWantsAccessory) {
            return { hasCategoryConflict: true, reason: `accessory_category:${cat}` };
        }

        const isToyCat = /\b(?:lelut\b|rakennuslelut\b|lego\b|nuket\b|pehmolelut\b|lautapelit\b|palapelit\b)\b/i.test(cat);
        const targetWantsToy = /\b(?:lego|duplo|lelu\w*|lautapeli\w*|palapeli\w*|figuuri\w*|pehmolelu\w*|barbie|playmobil|nerf|hot\s*wheels)\b/i.test(targ);
        if (isToyCat && !targetWantsToy) {
            return { hasCategoryConflict: true, reason: `toy_category:${cat}` };
        }

        return { hasCategoryConflict: false, reason: null };
    }

    function verifySelfStoreEcho(productData, currentStoreName, targetName, currentPrice) {
        if (!productData || !Array.isArray(productData.offers) || productData.offers.length === 0) {
            return { status: 'absent', reason: 'no_offers', offer: null };
        }
        const curId = normalizeStoreIdentity(currentStoreName);
        if (!curId || curId === 'hinta' || curId === 'hintafi') {
            return { status: 'absent', reason: 'not_retail_store', offer: null };
        }

        const matchingOffers = productData.offers.filter(o => {
            const offId = normalizeStoreIdentity(o?.store);
            return offId && (offId === curId || offId.includes(curId) || curId.includes(offId));
        });
        if (matchingOffers.length === 0) {
            return { status: 'absent', reason: 'store_not_listed', offer: null };
        }

        const targetHighMpns = extractModelCodes(targetName).filter(c => isHighEntropyModelCode(c));

        // If the current store has multiple offers on this Hinta.fi page, prefer any offer that confirms our page
        for (const offer of matchingOffers) {
            const offTitle = offer.productTitle || productData.title || '';
            const compat = evaluateSpecCompatibility(targetName, offTitle);
            if (compat.hasHardConflict) continue;
            const offUpper = `${offTitle} ${offer.url || ''}`.toUpperCase();
            const sharesHighMpn = targetHighMpns.some(m => offUpper.includes(m));
            const priceClose = Boolean(
                Number.isFinite(currentPrice) && currentPrice > 0 &&
                Number.isFinite(offer.price) && offer.price > 0 &&
                (Math.abs(offer.price - currentPrice) / currentPrice) <= 0.08
            );
            if (priceClose && (sharesHighMpn || doesItemMatchQueryWords(offTitle, targetName) || doesItemMatchQueryWords(productData.title || '', targetName))) {
                return { status: 'confirmed', reason: 'self_store_echo_confirmed', offer };
            }
        }

        // Check if ALL offers from the current store contradict the page we are currently viewing!
        let allConflict = true;
        let conflictReason = 'self_store_spec_conflict';
        for (const offer of matchingOffers) {
            const offTitle = offer.productTitle || '';
            const compat = offTitle ? evaluateSpecCompatibility(targetName, offTitle) : { hasHardConflict: false };
            const offUpper = `${offTitle} ${offer.url || ''}`.toUpperCase();
            const sharesHighMpn = targetHighMpns.some(m => offUpper.includes(m));
            const priceMismatch = Boolean(
                !sharesHighMpn &&
                Number.isFinite(currentPrice) && currentPrice > 10 &&
                Number.isFinite(offer.price) && offer.price > 10 &&
                ((offer.price / currentPrice) < 0.55 || (offer.price / currentPrice) > 1.85)
            );
            if (compat.hasHardConflict) {
                conflictReason = 'self_store_spec_conflict';
            } else if (priceMismatch) {
                conflictReason = 'self_store_price_mismatch';
            } else {
                allConflict = false;
                break;
            }
        }
        if (allConflict) {
            return { status: 'conflict', reason: conflictReason, offer: matchingOffers[0] };
        }
        return { status: 'neutral', reason: 'listed_unconfirmed', offer: matchingOffers[0] };
    }

    function scoreSearchCandidate(candidate, targetName, currentPrice) {
        let score = 0;
        let hasExactHighEntropyMpn = false;

        if (targetName && candidate.name) {
            const normTarget = simplifyProductNameForSearch(targetName).toLowerCase();
            const normCand = normalizeSwappedModelOrder(candidate.name).toLowerCase();
            const isExactNameMatch = normCand === normTarget;

            const targetModelCodes = extractModelCodes(targetName);
            const candModelCodes = extractModelCodes(candidate.name);

            let hasExactModelMatch = false;
            let hasBaseModelMatch = false;
            let hasConflictingModelSuffix = false;

            if (targetModelCodes.length > 0 && candModelCodes.length > 0) {
                for (const tCode of targetModelCodes) {
                    for (const cCode of candModelCodes) {
                        if (tCode === cCode) {
                            hasExactModelMatch = true;
                            if (isHighEntropyModelCode(tCode)) hasExactHighEntropyMpn = true;
                        } else if (tCode.split(/[-/]/)[0] === cCode.split(/[-/]/)[0]) {
                            hasBaseModelMatch = true;
                            if ((tCode.includes('/') && cCode.includes('/') && tCode !== cCode) ||
                                (tCode.includes('-') && cCode.includes('-') && tCode !== cCode)) {
                                hasConflictingModelSuffix = true;
                            }
                        }
                    }
                }
            }

            if (hasExactModelMatch) {
                score += 95;
            } else if (hasBaseModelMatch && !hasConflictingModelSuffix) {
                score += 52;
            } else if (hasConflictingModelSuffix) {
                score -= 55;
            }

            // Structured spec compatibility using Hinta.fi .hv--features & .hv--group after ';' so hardware attributes are checked without polluting core title tokens
            const candSpecInput = (candidate.features || candidate.category)
                ? `${candidate.name} ; ${candidate.features || ''} ${candidate.category || ''}`.trim()
                : candidate.name;
            const specCompat = evaluateSpecCompatibility(targetName, candSpecInput);
            candidate.hasSpecConflict = Boolean(specCompat.hasHardConflict);
            if (specCompat.hasHardConflict) {
                score -= 350;
            } else if (!hasExactModelMatch || specCompat.delta > 0) {
                score += specCompat.delta;
            }

            // Hinta.fi .hv--group category parity veto (blocks cases/screen protectors/toys/accessories when target is main device)
            const catCompat = evaluateCategoryCompatibility(targetName, candidate.category, candidate.name);
            candidate.hasCategoryConflict = Boolean(catCompat.hasCategoryConflict);
            if (catCompat.hasCategoryConflict) {
                score -= 400;
            }

            const candPriceEarly = candidate.lowestPrice || candidate.price;
            const isEarlyPriceOutlier = Boolean(
                currentPrice && currentPrice > 10 && candPriceEarly && !hasExactHighEntropyMpn &&
                ((candPriceEarly / currentPrice) < 0.30 || (candPriceEarly / currentPrice) > 3.2)
            );
            if (isEarlyPriceOutlier) {
                candidate.hasPriceOutlier = true;
            }

            if (isExactNameMatch && !candidate.hasSpecConflict && !candidate.hasCategoryConflict && !isEarlyPriceOutlier) {
                return 135;
            }

            const targetTokens = extractMeaningfulTokens(normTarget);
            const candTokens = extractMeaningfulTokens(normCand);
            const targetTokenSet = new Set(targetTokens);
            const candTokenSet = new Set(candTokens);

            let matchedFromCand = 0;
            for (const token of candTokens) {
                if (tokenMatchesTextOrSynonym(token, normTarget, targetTokenSet)) {
                    matchedFromCand++;
                }
            }
            const candOverlap = candTokens.length > 0 ? (matchedFromCand / candTokens.length) : 0;

            let matchedFromTarget = 0;
            for (const token of targetTokens) {
                if (tokenMatchesTextOrSynonym(token, normCand, candTokenSet)) {
                    matchedFromTarget++;
                }
            }
            const targetOverlap = targetTokens.length > 0 ? (matchedFromTarget / targetTokens.length) : 0;

            const isGenericTarget = targetModelCodes.length === 0 &&
                !/\b(ASUS|MSI|Gigabyte|Noctua|Corsair|Kingston|Patriot|Samsung|Crucial|WD|Western\s*Digital|Antec|Lian\s*Li|NZXT|Fractal|Seasonic|be\s*quiet!?|Apple|Sony|Bose|Intel|AMD)\b/i.test(targetName);

            // Reject candidates with ZERO words in common, UNLESS exact model code matched
            if (matchedFromCand === 0 && !hasExactModelMatch) {
                return -999;
            }

            // Reject candidates with poor bidirectional overlap, UNLESS exact model code matched or generic spec
            if (!hasExactModelMatch && !isGenericTarget && candOverlap < 0.50 && targetOverlap < 0.30) {
                return -999;
            }

            score += (candOverlap * 45) + (targetOverlap * 35);

            // Bonus if candidate starts with the user's query or is contained within
            if (normCand.startsWith(normTarget)) {
                score += 65;
            } else if (normCand.includes(normTarget)) {
                score += 38;
            }

            // Only apply single-digit generation penalty ("5" vs "4") if there is NO model code match and not generic spec
            if (!hasExactModelMatch && !hasBaseModelMatch && !isGenericTarget) {
                for (const token of targetTokens) {
                    if (/^[1-9]$/.test(token)) {
                        // Skip pack multipliers (e.g. '2' from '2 x 16GB' or '4' from '4 x 8GB')
                        if (specCompat.packCount > 1 && String(specCompat.packCount) === token) continue;
                        if (new RegExp(`\\b${token}\\s*[x×*]\\s*\\d`, 'i').test(normTarget)) continue;
                        const esc = token;
                        if (!new RegExp(`(?<![a-z0-9])${esc}(?![a-z0-9])`, 'i').test(normCand)) {
                            score -= 40;
                        }
                    }
                }
            }

            // Enforce ordered <word> <number> pairs (e.g. "mini 4" in "DJI Mini 4" vs reversed "rs 4 mini")
            for (let i = 0; i < targetTokens.length - 1; i++) {
                const w1 = targetTokens[i];
                const w2 = targetTokens[i + 1];
                if (/^[a-zäöå]{2,}$/i.test(w1) && /^\d{1,2}[a-z]?$/i.test(w2)) {
                    const w1Esc = w1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const w2Esc = w2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const forwardPair = new RegExp(`\\b${w1Esc}\\s*${w2Esc}\\b`, 'i');
                    const reversedPair = new RegExp(`\\b${w2Esc}\\s+${w1Esc}\\b`, 'i');
                    if (forwardPair.test(normCand)) {
                        score += 35;
                    } else if (reversedPair.test(normCand)) {
                        score -= 65;
                    }
                }
            }

            const targetIsPc = /pelikone|tietokone|gaming pc|desktop pc|paketti|bundle|tuotepaketti/i.test(normTarget);
            const candIsPc = /pelikone|tietokone|gaming pc|paketti|bundle|tuotepaketti/i.test(normCand) ||
                /tietokoneet/i.test(candidate.category || '');
            if (!targetIsPc && candIsPc) {
                score -= 80;
            } else if (targetIsPc && !candIsPc && !hasBaseModelMatch) {
                score -= 120;
            }
        }

        const candPrice = candidate.lowestPrice || candidate.price;
        if (currentPrice && candPrice) {
            const ratio = candPrice / currentPrice;
            if (currentPrice > 10 && !hasExactHighEntropyMpn && (ratio < 0.30 || ratio > 3.2)) {
                candidate.hasPriceOutlier = true;
            }
            if (ratio >= 0.45 && ratio <= 2.2) {
                score += 40 - Math.abs(1 - ratio) * 28;
            } else {
                score -= (ratio < 0.30 || ratio > 3.2) ? 260 : 90;
            }
        }

        if (candidate.storeCount) {
            score += Math.min(candidate.storeCount, 15) * 1.2;
        }

        return score;
    }

    function parseHintaSearchHtml(html, targetName, currentPrice) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        if (doc.querySelector('#hv-oft, .hv-prh')) {
            return {
                directProductDoc: doc,
                candidates: []
            };
        }

        const rows = doc.querySelectorAll('table.hv-prt tbody tr.hv-prt-tr');
        const candidates = [];

        rows.forEach((row) => {
            const id = row.getAttribute('data-id');
            const lowestPrice = parsePriceNumber(row.getAttribute('data-price') || '');
            const lowestTotal = parsePriceNumber(row.getAttribute('data-price-total') || '');
            const linkEl = row.querySelector('a.hv-prt_product-a');
            const nameEl = row.querySelector('.hv--name');
            const groupEl = row.querySelector('.hv--group');
            const featuresEl = row.querySelector('.hv--features');
            const storeCountEl = row.querySelector('.hv--store-count');

            if (linkEl && nameEl && lowestPrice) {
                const href = linkEl.getAttribute('href');
                const item = {
                    id,
                    name: nameEl.textContent.trim(),
                    category: groupEl ? groupEl.textContent.trim() : '',
                    features: featuresEl ? featuresEl.textContent.replace(/\s+/g, ' ').trim() : '',
                    url: href.startsWith('http') ? href : `https://hinta.fi${href}`,
                    lowestPrice,
                    lowestTotal: lowestTotal || lowestPrice,
                    storeCount: parseInt(storeCountEl?.textContent?.trim() || '1', 10) || 1
                };
                item.score = scoreSearchCandidate(item, targetName, currentPrice);
                candidates.push(item);
            }
        });

        candidates.sort((a, b) => b.score - a.score);
        return { directProductDoc: null, candidates };
    }

    // Live IKEA Finland Public Search API Fetcher (strictly verified against query tokens!)
    async function fetchIkeaFinlandProducts(queryStr) {
        const q = (queryStr || '').trim();
        if (q.length < 2) return [];
        const cacheKey = `ikea_${q.toLowerCase()}`;
        const cached = getCached(cacheKey);
        if (cached) return cached;

        try {
            const url = `https://sik.search.blue.cdtapps.com/fi/fi/search-result-page?q=${encodeURIComponent(q)}&size=6`;
            const { text } = await gmFetch(url, 'application/json');
            const data = JSON.parse(text);
            const rawItems = data?.searchResultPage?.products?.main?.items || [];
            const results = [];
            for (const entry of rawItems) {
                const p = entry?.product;
                const price = p?.salesPrice?.numeral;
                if (!p || !Number.isFinite(price) || price <= 0) continue;
                const fullTitle = `${p.name || ''} ${p.typeName || ''}${p.itemMeasureReferenceText ? `, ${p.itemMeasureReferenceText}` : ''}`.replace(/\s+/g, ' ').trim();
                // Reject IKEA fallback results (like "PATRULL Pistorasian suojus") that don't actually match the query words!
                if (!doesItemMatchQueryWords(fullTitle, q)) continue;

                const pipUrl = p.pipUrl || `https://www.ikea.com/fi/fi/search/?q=${encodeURIComponent(q)}`;
                const itemObj = {
                    id: p.id || pipUrl,
                    name: fullTitle,
                    category: 'IKEA Suomi • Huonekalut',
                    url: pipUrl,
                    lowestPrice: price,
                    lowestTotal: price,
                    storeCount: 1,
                    storeName: `IKEA (${p.name || 'Suomi'})`,
                    isDirectStoreProduct: true
                };
                setCached(`direct_prod_${pipUrl}`, itemObj);
                results.push(itemObj);
            }
            setCached(cacheKey, results);
            return results;
        } catch (_) {
            return [];
        }
    }

    // Live Ruohonjuuri Public Shopify Suggest API Fetcher (strictly verified against query tokens!)
    async function fetchRuohonjuuriProducts(queryStr) {
        const q = (queryStr || '').trim();
        if (q.length < 2) return [];
        const cacheKey = `rj_${q.toLowerCase()}`;
        const cached = getCached(cacheKey);
        if (cached) return cached;

        try {
            const url = `https://www.ruohonjuuri.fi/search/suggest.json?q=${encodeURIComponent(q)}&resources[type]=product&resources[limit]=5`;
            const { text } = await gmFetch(url, 'application/json');
            const data = JSON.parse(text);
            const rawProducts = data?.resources?.results?.products || [];
            const results = [];
            for (const p of rawProducts) {
                const price = parsePriceNumber(String(p.price || ''));
                if (!p.title || !price) continue;
                const cleanPTitle = p.title.trim();
                // Reject Ruohonjuuri fallback suggestions that don't match the query words!
                if (!doesItemMatchQueryWords(cleanPTitle, q)) continue;

                const prodUrl = p.url?.startsWith('http') ? p.url : `https://www.ruohonjuuri.fi${p.url || ''}`;
                const itemObj = {
                    id: String(p.id || prodUrl),
                    name: cleanPTitle,
                    category: 'Ruohonjuuri • Ruoka & Luomu',
                    url: prodUrl,
                    lowestPrice: price,
                    lowestTotal: price,
                    storeCount: 1,
                    storeName: 'Ruohonjuuri',
                    isDirectStoreProduct: true
                };
                setCached(`direct_prod_${prodUrl}`, itemObj);
                results.push(itemObj);
            }
            setCached(cacheKey, results);
            return results;
        } catch (_) {
            return [];
        }
    }

    // =========================================================================
    // DIRECT FINNISH RETAILERS LIVE SEARCH (PRISMA, K-RAUTA, PUUILO, MOTONET, TOKMANNI)
    // Covers stores that Hinta.fi does NOT index, with strict exact-product verification!
    // =========================================================================
    function isHighEntropyModelCode(code) {
        const c = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (c.length < 6) return false;
        const letters = (c.match(/[A-Z]/g) || []).length;
        const digits = (c.match(/\d/g) || []).length;
        return letters >= 2 && digits >= 2;
    }

    function extractModelCodes(str) {
        if (!str) return [];
        const rawMatches = String(str).toUpperCase().match(/(?<![A-Z0-9ÄÖÅÜ])[A-Z0-9ÄÖÅÜ][A-Z0-9ÄÖÅÜ/-]{2,26}(?![A-Z0-9ÄÖÅÜ])/g) || [];
        const results = [];
        const seen = new Set();
        const ignoreList = new Set([
            '18V', '12V', '20V', '36V', '40V', '230V', '20W', '8KG', '9KG', '10KG',
            '16GB', '32GB', '64GB', '128GB', '256GB', '512GB', '1TB', '2TB', '4TB', '8TB',
            'DDR4', 'DDR5', 'GDDR6', 'GDDR6X', 'GDDR7', 'PCI4', 'PCIE4', 'PCIE5',
            'ONE', 'LED', 'USB', 'USBC', 'USB-C', 'USBA', 'USB-A', 'TYPE-C', 'RGB', 'ARGB', 'OLED', 'QLED', 'WIFI',
            'PRO', 'MAX', 'PLUS', 'MINI', 'SLIM', 'ULTRA', 'LITE', 'SE', 'CORE', 'SERIES',
            'IPV4', 'IPV6', 'HDR10', 'RJ45', 'CAT6', 'CAT6A', 'CAT7', 'CAT8', 'BILAR99E',
            '2IN1', '3IN1', '4IN1', '5IN1', '6IN1', '7IN1', '8IN1', '9IN1', '10IN1', '12IN1',
            '2-IN-1', '3-IN-1', '4-IN-1', '5-IN-1', 'ALL-IN-1', 'ALLIN1', '80PLUS'
        ]);
        const nonModelRx = /^(?:\d+[-/]?IN[-/]?\d+|ALL[-/]?IN[-]?\d+|\d+(?:IN\d+)?-[A-Z]{2,}|(?:LP)?DDR[345]X?[-/]?\d{4}|\d{1,3}-\d{1,3}MM|F\/?\d(?:[.,]\d)?(?:-\d(?:[.,]\d)?)?|\d+(?:[.,]\d+)?(?:V|W|KW|MW|HZ|KHZ|MHZ|GHZ|GB|GT|TB|TT|MB|KB|KG|G|MG|MM|CM|DM|M|KM|ML|CL|DL|L|MAH|AH|WH|KWH|LM|LUX|DB|DBA|RPM|FPS|MP|MPX|NIT|NITS|BIT|BITS|CH|SIM|ESIM|GEN|P|K|NM|BAR|PSI|XL|XXL|XXXL|KPL|PACK|PK|PCS|PC|SET|ST|STK|H|HR|HRS|MIN|SEC|SEK|PV|VK|KK|MO|YR|YRS|DEG|DPI|CPI|MS|NS|CFM|OHM|AMP|AMPS|VOLT|WATT|INCH|FT|OZ|LB|LBS|WAY|TIER|PLY|PIN|PORT|ZONE|CELL|CORE)|\d+[X×]\d+(?:[.,]\d+)?(?:[X×]\d+(?:[.,]\d+)?)?(?:GB|GT|TB|TT|MB|MM|CM|M|ML|L|G|KG|W|V|AH|MAH|KPL|PACK|PCS)?|4K\d{2,3}|8K\d{2,3}|2K\d{2,3}|1080[PI]|1440P|2160P|720P|480P|CL\d{1,2}|CAS\d{1,2}|IPX?\d{1,2}[A-Z]?|IK\d{2}|WIFI-?\d[A-Z]?|BT-?\d(?:\.\d)?|HDMI-?\d(?:\.\d)?|DP-?\d(?:\.\d)?|USB-?\d(?:\.\d)?[A-Z]?|PCIE?-?\d(?:\.\d)?|DDR\dX?|LPDDR\dX?|GDDR\dX?|ATX-?\d(?:\.\d)?|SATA-?\d|CAT-?\d[A-Z]?|GEN-?\d|HDR\d{1,2}|EU\d{2}|UK\d{1,2}|US\d{1,2}|20[1-3]\d)$/;

        const isValidModelToken = (tok) => {
            if (!tok || tok.length < 4 || tok.length > 24) return false;
            if (/[ÄÖÅÜ]/.test(tok)) return false;
            if (!(/[A-Z]/.test(tok) && /\d/.test(tok))) return false;
            if (ignoreList.has(tok) || nonModelRx.test(tok)) return false;
            return true;
        };

        for (const m of rawMatches) {
            const cleaned = m.replace(/^[-/]+|[-/]+$/g, '');
            if (!isValidModelToken(cleaned)) continue;
            if (!seen.has(cleaned)) {
                seen.add(cleaned);
                results.push(cleaned);
            }
            if (cleaned.includes('/') || cleaned.includes('-')) {
                const base = cleaned.split(/[-/]/)[0];
                if (isValidModelToken(base) && !seen.has(base)) {
                    seen.add(base);
                    results.push(base);
                }
            }
        }
        return results;
    }

    function isSameExactProduct(candidate, targetName, targetEan, referencePrice) {
        if (!candidate || !candidate.name || !candidate.price || candidate.price <= 0) return false;
        const candTitle = candidate.name.toLowerCase();
        const targTitle = (targetName || '').toLowerCase();

        // Reject adapters/accessories if target is not an adapter/accessory
        const adapterRx = /\b(adapteri|akkuadapteri|sovitin|varaterä|vaihtopää|vaihtoharja|vaihtosuodatin|suodatinpaketti|pölypussi|hiomapaperi|hioma-arkki|kärkisarja|suojakuori|panssarilasi|kantolaukku|varaosat)\b/i;
        if (!adapterRx.test(targTitle) && adapterRx.test(candTitle)) return false;

        // Price sanity guard when referencePrice is known
        if (referencePrice && referencePrice > 10) {
            const ratio = candidate.price / referencePrice;
            if (ratio < 0.38 || ratio > 2.5) return false;
        }

        // 1. Exact EAN match (including leading-zero GTIN-14 / UPC-12 normalization) + conflicting valid barcode detection
        let hasConflictingValidEan = false;
        if (targetEan && candidate.ean) {
            const tVars = normalizeBarcodeVariants(targetEan);
            const cVars = normalizeBarcodeVariants(candidate.ean);
            if (tVars.length > 0 && cVars.some(cv => tVars.includes(cv))) {
                return true;
            }
            const tDigits = String(targetEan).replace(/\D/g, '');
            const cDigits = String(candidate.ean).replace(/\D/g, '');
            if (isValidBarcodeChecksum(tDigits) && isValidBarcodeChecksum(cDigits)) {
                hasConflictingValidEan = true;
            }
        }

        // Guard against conflicting storage / screen size / multi-pack / combo variants
        if (evaluateSpecCompatibility(targetName, candidate.name).hasHardConflict) {
            return false;
        }

        const tTokens = extractMeaningfulTokens(targetName);
        const cTokens = extractMeaningfulTokens(candidate.name);
        const cTokenSet = new Set(cTokens);
        const normCandForOverlap = normalizeSwappedModelOrder(extractCoreProductTitle(candidate.name))
            .toLowerCase()
            .replace(/\b(\d{1,4})\s*(?:gb|gt)\b/gi, (_, n) => {
                const num = parseInt(n, 10);
                if (num === 1000 || num === 1024) return '1tb';
                if (num === 2000 || num === 2048) return '2tb';
                return `${num}gb`;
            })
            .replace(/\b(\d{1,2})\s*(?:tb|tt)\b/gi, '$1tb');

        const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const hasBoundedCode = (haystack, code) => new RegExp(`(?<![A-Z0-9])${escapeRegex(code)}(?![A-Z0-9])`, 'i').test(haystack);

        // 2. If target has specific non-regional alphanumeric model codes (e.g. DT8765E0, HX3886/43, R18ALF-0, EW5F4248N1), require bounded model code match + brand/word sanity
        const rawTargetCodes = extractModelCodes(targetName);
        const nonRegionalTargetCodes = rawTargetCodes.filter(c => !isAppleRegionalPartNumber(c));
        const candUpper = `${candidate.name} ${candidate.sku || ''} ${candidate.url || ''}`.toUpperCase();
        const candCodes = extractModelCodes(candUpper);
        const targetCodesToEnforce = nonRegionalTargetCodes.length > 0
            ? nonRegionalTargetCodes
            : (candCodes.some(c => isAppleRegionalPartNumber(c)) ? rawTargetCodes : []);

        if (targetCodesToEnforce.length > 0) {
            const matchedCodes = targetCodesToEnforce.filter(code => {
                const baseCode = code.split(/[-/]/)[0];
                return hasBoundedCode(candUpper, code) ||
                       (baseCode.length >= 5 && hasBoundedCode(candUpper, baseCode)) ||
                       candCodes.some(cc => cc === code || (baseCode.length >= 5 && cc.split(/[-/]/)[0] === baseCode));
            });
            if (matchedCodes.length === 0) return false;

            const matchedCodeLowerSet = new Set(matchedCodes.flatMap(c => [c.toLowerCase(), c.toLowerCase().split(/[-/]/)[0]]));
            const nonCodeTargetTokens = tTokens.filter(t => !matchedCodeLowerSet.has(t));
            let sharedNonCode = 0;
            for (const tok of nonCodeTargetTokens) {
                if (tokenMatchesTextOrSynonym(tok, normCandForOverlap, cTokenSet)) sharedNonCode++;
            }

            const hasHighEntropyMatch = matchedCodes.some(c => isHighEntropyModelCode(c));
            // Short/low-entropy model codes OR conflicting valid EANs ALWAYS require brand/non-code token corroboration
            if ((!hasHighEntropyMatch || hasConflictingValidEan) && nonCodeTargetTokens.length > 0 && sharedNonCode === 0) {
                return false;
            }
            return true;
        }

        // 3. Otherwise require strong meaningful word overlap (>= 70%, or >= 78% + first-token brand match when valid EANs conflict)
        if (!doesItemMatchQueryWords(candidate.name, targetName)) return false;
        if (tTokens.length < 2) return false;
        let matched = 0;
        let firstTokenMatched = false;
        for (let i = 0; i < tTokens.length; i++) {
            const t = tTokens[i];
            if (tokenMatchesTextOrSynonym(t, normCandForOverlap, cTokenSet)) {
                matched++;
                if (i === 0) firstTokenMatched = true;
            }
        }
        const overlap = matched / tTokens.length;
        if (hasConflictingValidEan) {
            return firstTokenMatched && overlap >= 0.78;
        }
        return overlap >= 0.70;
    }

    async function fetchPrismaDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const url = `https://www.prisma.fi/haku?search=${encodeURIComponent(query)}`;
            const { text: html } = await gmFetch(url, 'text/html,application/xhtml+xml', 4200);
            const offers = [];
            const seenIds = new Set();
            const cardRx = /data-cnstrc-item-id="([^"]+)"\s+data-cnstrc-item-name="([^"]+)"([\s\S]*?)(?=data-cnstrc-item-id="|<\/ul>)/g;
            let m;
            while ((m = cardRx.exec(html)) !== null) {
                const id = m[1];
                if (seenIds.has(id)) continue;
                seenIds.add(id);
                const name = m[2];
                const block = m[3];
                const hrefMatch = block.match(/data-test-id="product-card-link"\s+href="([^"]+)"/);
                const clubMatch = block.match(/Asiakasomistajahinta<\/span>(?:<!--[\s\S]*?-->|<[^>]+>|\s|&nbsp;)*((?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+,\d{2})/);
                const normMatch = block.match(/Hinta ilman S-Etukorttia:<\/span>(?:<!--[\s\S]*?-->|<[^>]+>|\s|&nbsp;)*((?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+,\d{2})/);
                // Strip unit prices (€/kg, €/l, €/kpl), strikethrough/old/30d prices, and installments before extracting active sale price
                const cleanedPriceBlock = block
                    .replace(/<(?:del|s|strike)\b[^>]*>[\s\S]*?<\/(?:del|s|strike)>/gi, ' ')
                    .replace(/(?:normaalihinta|alin\s+hinta|30\s*pv|hinta\s+ilman\s+s-etukorttia)[^<]{0,20}(?:<[^>]+>\s*){0,3}(?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+,\d{2}\s*(?:&nbsp;|\u00a0|\u202f|\s)*€/gi, ' ')
                    .replace(/(?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+,\d{2}\s*(?:&nbsp;|\u00a0|\u202f|\s)*€\s*\/\s*(?:kg|l|kpl|m|pkt|kk)\b/gi, ' ');
                const allPrices = [...cleanedPriceBlock.matchAll(/((?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+,\d{2})\s*(?:&nbsp;|\u00a0|\u202f|\s)*€/g)]
                    .map(x => parsePriceNumber(x[1].replace(/&nbsp;/gi, ' ')))
                    .filter(Boolean);
                const clubPrice = clubMatch ? parsePriceNumber(clubMatch[1].replace(/&nbsp;/gi, ' ')) : null;
                const normalPrice = normMatch ? parsePriceNumber(normMatch[1].replace(/&nbsp;/gi, ' ')) : null;
                const price = clubPrice || allPrices[0] || normalPrice || null;
                if (!price) continue;

                const prodUrl = hrefMatch ? `https://www.prisma.fi${hrefMatch[1].split('?')[0]}` : url;
                const urlEanMatch = prodUrl.match(/\b(\d{13})\b/);
                const prismaEan = isValidBarcodeChecksum(id)
                    ? id
                    : (urlEanMatch && isValidBarcodeChecksum(urlEanMatch[1]) ? urlEanMatch[1] : null);
                if (!isSameExactProduct({ name, ean: prismaEan, price, url: prodUrl }, targetName, targetEan, refPrice)) continue;

                const isOos = /\b(?:loppuunmyyty|ei\s+saatavilla|tilapäisesti\s+loppu|poistunut\s+valikoimasta|out\s+of\s+stock)\b/i.test(block);
                offers.push({
                    store: 'Prisma',
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: prodUrl,
                    stockStatus: isOos ? 'outofstock' : 'instock',
                    stockLabel: name,
                    isClubOffer: Boolean(clubPrice),
                    clubLabel: clubPrice ? 'Asiakasomistaja' : null,
                    normalPrice: normalPrice || null
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    function slugifyFinnishUrl(str) {
        return String(str || '')
            .toLowerCase()
            .replace(/[äå]/g, 'a')
            .replace(/ö/g, 'o')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    const OBSERVED_STORE_SEED = [
        {
            store: 'Clas Ohlson',
            name: 'Työvalaisin Ryobi R18ALF-0',
            ean: '4892210130525',
            mpn: 'R18ALF-0',
            sku: '41-1717',
            price: 94.90,
            url: 'https://www.clasohlson.com/fi/Tyovalaisin-Ryobi-R18ALF-0/p/41-1717',
            stockStatus: 'instock',
            isClubOffer: false,
            clubLabel: null,
            normalPrice: null
        }
    ];

    function readCrossStoreMemory() {
        try {
            let raw = null;
            if (typeof GM_getValue === 'function') {
                raw = GM_getValue(CONFIG.storageKeyObservedOffers, null);
            }
            if (!raw) {
                raw = localStorage.getItem(CONFIG.storageKeyObservedOffers);
            }
            const parsed = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : [];
            const now = Date.now();
            const valid = Array.isArray(parsed)
                ? parsed.filter(item => item && item.price > 0 && (!item.ts || (now - item.ts) < 24 * 60 * 60 * 1000))
                : [];
            return valid;
        } catch (_) {
            return [];
        }
    }

    function recordObservedStoreOffer(productInfo) {
        if (!productInfo || productInfo.isUsedSite || !productInfo.currentPrice || !productInfo.name) return;
        const currentStore = detectCurrentStore();
        if (!currentStore || currentStore.match.includes('hinta.fi') || currentStore.isUsedSite) return;

        try {
            const list = readCrossStoreMemory();
            const cleanUrl = location.href.split('#')[0];
            const entry = {
                store: currentStore.name,
                name: productInfo.name,
                ean: productInfo.ean || null,
                mpn: productInfo.mpn || extractModelCodes(productInfo.name)[0] || null,
                sku: productInfo.sku || null,
                price: productInfo.currentPrice,
                url: cleanUrl,
                stockStatus: 'instock',
                isClubOffer: Boolean(productInfo.clubOffer),
                clubLabel: productInfo.clubOffer?.clubLabel || null,
                normalPrice: productInfo.clubOffer?.normalPrice || null,
                ts: Date.now()
            };

            const filtered = list.filter(item =>
                !(item.store === entry.store && (item.url === entry.url || (entry.ean && item.ean === entry.ean) || (entry.mpn && item.mpn === entry.mpn)))
            );
            filtered.unshift(entry);
            const trimmed = filtered.slice(0, 60);
            const serialized = JSON.stringify(trimmed);
            if (typeof GM_setValue === 'function') {
                GM_setValue(CONFIG.storageKeyObservedOffers, serialized);
            }
            localStorage.setItem(CONFIG.storageKeyObservedOffers, serialized);
        } catch (_) {
            // Ignore storage errors
        }
    }

    function getObservedStoreOffers(targetName, targetEan, refPrice) {
        const host = location.hostname.toLowerCase();
        const combined = [...readCrossStoreMemory(), ...OBSERVED_STORE_SEED];
        const results = [];
        const seenStores = new Set();

        for (const item of combined) {
            if (!item || !item.store || seenStores.has(item.store.toLowerCase())) continue;
            const storeSlug = item.store.toLowerCase().replace(/\s+/g, '');
            if (host.includes(storeSlug)) continue;

            const cand = {
                name: item.name,
                ean: item.ean,
                sku: `${item.sku || ''} ${item.mpn || ''}`,
                price: item.price,
                url: item.url
            };
            if (!isSameExactProduct(cand, targetName, targetEan, refPrice)) continue;

            seenStores.add(item.store.toLowerCase());
            results.push({
                store: item.store,
                price: item.price,
                totalPrice: item.price,
                deliveryFee: 0,
                url: item.url,
                stockStatus: item.stockStatus || 'instock',
                stockLabel: item.name,
                isClubOffer: Boolean(item.isClubOffer),
                clubLabel: item.clubLabel || null,
                normalPrice: item.normalPrice || null
            });
        }
        return results;
    }

    async function fetchKRautaDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const url = `https://www.k-rauta.fi/etsi?query=${encodeURIComponent(query)}`;
            const { text: html } = await gmFetch(url, 'text/html,application/xhtml+xml', 4200);
            const start = html.indexOf('window.__PRELOADED_STATE__ = ');
            if (start === -1) return [];
            const jsonStart = start + 'window.__PRELOADED_STATE__ = '.length;
            const jsonEnd = html.indexOf('</script>', jsonStart);
            const state = JSON.parse(html.slice(jsonStart, jsonEnd).trim().replace(/;$/, ''));
            const results = state.search?.results || [];
            const prices = state.prices?.ecom || {};
            const offers = [];

            for (const r of results.slice(0, 4)) {
                const pObj = prices[r.ean] || prices[r.id];
                const price = pObj?.price || pObj?.campaignPrice || pObj?.basePrice;
                if (!price) continue;
                const slug = slugifyFinnishUrl(r.name);
                const code = r.ean || r.id;
                const prodUrl = (slug && code)
                    ? `https://www.k-rauta.fi/tuote/${slug}/${code}`
                    : `https://www.k-rauta.fi/etsi?query=${encodeURIComponent(code || query)}`;
                const cand = {
                    name: r.name,
                    ean: String(r.ean || r.id || ''),
                    price,
                    url: prodUrl
                };
                if (!isSameExactProduct(cand, targetName, targetEan, refPrice)) continue;
                const isPlussa = pObj?.qualifier === 'PLUSSA' || Boolean(pObj?.loyaltyOnly);
                const kOos = r.inStock === false || r.isAvailable === false || pObj?.outOfStock === true ||
                    /out_of_stock|unavailable|sold_out|ei saatavilla|loppuunmyyty/i.test(String(r.availability || r.stockStatus || ''));
                offers.push({
                    store: 'K-Rauta',
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: cand.url,
                    stockStatus: kOos ? 'outofstock' : 'instock',
                    stockLabel: r.name,
                    isClubOffer: isPlussa,
                    clubLabel: isPlussa ? 'Plussa-etu' : null,
                    normalPrice: pObj?.previousPrice || pObj?.basePrice || null
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    async function fetchMotonetDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const url = `https://www.motonet.fi/haku?q=${encodeURIComponent(query)}`;
            const { text: html } = await gmFetch(url, 'text/html,application/xhtml+xml', 4200);
            const nextIdx = html.indexOf('__NEXT_DATA__');
            if (nextIdx === -1) return [];
            const start = html.indexOf('>', nextIdx) + 1;
            const end = html.indexOf('</script>', start);
            const data = JSON.parse(html.slice(start, end));
            const queries = data.props?.pageProps?.dehydratedState?.queries || [];
            const searchQ = queries.find(q => q.queryKey?.[0] === 'productSearch');
            const products = searchQ?.state?.data?.products || [];
            const offers = [];

            for (const p of products.slice(0, 4)) {
                const price = parsePriceNumber(String(p.price || ''));
                if (!price || !p.name) continue;
                const slug = slugifyFinnishUrl(p.name);
                const prodUrl = (slug && p.id)
                    ? `https://www.motonet.fi/tuote/${slug}?product=${encodeURIComponent(p.id)}`
                    : `https://www.motonet.fi/haku?q=${encodeURIComponent(p.id || p.name)}`;
                const motEan = p.ean || p.gtin || null;
                if (!isSameExactProduct({ name: p.name, ean: motEan ? String(motEan) : null, sku: `${p.id || ''} ${p.description || ''}`, price, url: prodUrl }, targetName, targetEan, refPrice)) {
                    continue;
                }
                const mOos = p.inStock === false || p.stock === 0 || p.available === false ||
                    /out_of_stock|unavailable|ei saatavilla|loppuunmyyty/i.test(String(p.availability || p.stockStatus || ''));
                offers.push({
                    store: 'Motonet',
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: prodUrl,
                    stockStatus: mOos ? 'outofstock' : 'instock',
                    stockLabel: p.name
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    async function fetchClasOhlsonDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const candidateUrls = [];
            const seenUrls = new Set();
            const addCandUrl = (u) => {
                const full = u.startsWith('http') ? u : `https://www.clasohlson.com${u.startsWith('/') ? '' : '/'}${u}`;
                const clean = full.split('?')[0].split('#')[0];
                if (!seenUrls.has(clean) && /\/fi\/[^/]+\/p\/[0-9]{2}-[0-9]{3,6}$/i.test(clean)) {
                    seenUrls.add(clean);
                    candidateUrls.push(clean);
                }
            };

            // 1. Try direct Clas Ohlson search HTML first
            try {
                const searchUrl = `https://www.clasohlson.com/fi/search?text=${encodeURIComponent(query)}`;
                const { text: sHtml } = await gmFetch(searchUrl, 'text/html,application/xhtml+xml', 3800);
                for (const m of sHtml.matchAll(/href="((?:https:\/\/www\.clasohlson\.com)?\/fi\/[^"#?]+\/p\/[0-9]{2}-[0-9]{3,6})"/gi)) {
                    addCandUrl(m[1]);
                }
            } catch (_) {
                // Ignore if Fastly challenge or network error
            }

            // 2. Fallback to DuckDuckGo HTML search for site:clasohlson.com/fi <query>
            if (candidateUrls.length === 0) {
                try {
                    const ddgUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(`site:clasohlson.com/fi ${query}`)}`;
                    const { text: ddgHtml } = await gmFetch(ddgUrl, 'text/html,application/xhtml+xml', 3800);
                    for (const m of ddgHtml.matchAll(/clasohlson\.com(\/fi\/[^"&'\s<>]+\/p\/[0-9]{2}-[0-9]{3,6})/gi)) {
                        addCandUrl(decodeURIComponent(m[1]));
                    }
                } catch (_) {
                    // Ignore DDG errors
                }
            }

            for (const prodUrl of candidateUrls.slice(0, 3)) {
                const urlParts = prodUrl.match(/\/fi\/([^/]+)\/p\/([0-9-]+)$/i);
                const slugName = urlParts ? urlParts[1].replace(/-/g, ' ') : query;
                const sku = urlParts ? urlParts[2] : '';

                // Verify the URL slug/SKU matches the target product before fetching the page
                if (!isSameExactProduct({ name: slugName, sku, price: refPrice || 50, url: prodUrl }, targetName, targetEan, refPrice)) {
                    continue;
                }

                try {
                    const { text: pHtml } = await gmFetch(prodUrl, 'text/html,application/xhtml+xml', 3800);
                    let price = null;
                    const metaMatch = pHtml.match(/property="(?:product|og):price:amount"\s+content="([^"]+)"/i) ||
                        pHtml.match(/content="([^"]+)"\s+property="(?:product|og):price:amount"/i);
                    if (metaMatch) price = parsePriceNumber(metaMatch[1]);

                    if (!price) {
                        const jsonPriceMatch = pHtml.match(/"price"\s*:\s*"?([0-9]{1,5}(?:[.,][0-9]{1,2})?)"?/i);
                        if (jsonPriceMatch) price = parsePriceNumber(jsonPriceMatch[1]);
                    }
                    if (!price) {
                        const alvMatch = pHtml.match(/((?:\d{1,3}(?:[\s\u00a0\u202f.]|&nbsp;))*\d+[,.]\d{2})\s*(?:<[^>]+>\s*)*\(sis\.?\s*alv/i);
                        if (alvMatch) price = parsePriceNumber(alvMatch[1].replace(/&nbsp;/gi, ' '));
                    }

                    const clasEanM = pHtml.match(/"(?:gtin13|gtin|ean)"\s*:\s*"(\d{8,14})"/i);
                    const clasEan = (clasEanM && isValidBarcodeChecksum(clasEanM[1])) ? clasEanM[1] : null;
                    const clasOos = /schema\.org\/OutOfStock|"availability"\s*:\s*"[^"]*OutOfStock|Loppuunmyyty|Tilapäisesti\s+loppu|Ei\s+saatavilla\s+verkossa|Poistunut\s+valikoimasta/i.test(pHtml);

                    if (price && isSameExactProduct({ name: slugName, ean: clasEan, sku, price, url: prodUrl }, targetName, targetEan, refPrice)) {
                        return [{
                            store: 'Clas Ohlson',
                            price,
                            totalPrice: price,
                            deliveryFee: 0,
                            url: prodUrl,
                            stockStatus: clasOos ? 'outofstock' : 'instock',
                            stockLabel: slugName
                        }];
                    }
                } catch (_) {
                    // Ignore individual product fetch failure
                }
            }
            return [];
        } catch (_) {
            return [];
        }
    }

    async function fetchPuuiloDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            let algCfg = getCached('puuilo_algolia_cfg');
            if (!algCfg) {
                const { text: homeHtml } = await gmFetch('https://www.puuilo.fi/', 'text/html,application/xhtml+xml', 3800);
                const m = homeHtml.match(/window\.algoliaConfig\s*=\s*JSON\.parse\('([^']+)'\)/);
                if (m) {
                    const parsed = JSON.parse(JSON.parse(`"${m[1]}"`));
                    algCfg = {
                        applicationId: parsed.applicationId,
                        apiKey: parsed.apiKey,
                        indexName: parsed.indexName || 'puuilo_fi'
                    };
                    setCached('puuilo_algolia_cfg', algCfg);
                }
            }
            if (!algCfg || !algCfg.applicationId || !algCfg.apiKey) return [];

            const algUrl = `https://${algCfg.applicationId}-dsn.algolia.net/1/indexes/${algCfg.indexName}_products?query=${encodeURIComponent(query)}&hitsPerPage=4&x-algolia-application-id=${encodeURIComponent(algCfg.applicationId)}&x-algolia-api-key=${encodeURIComponent(algCfg.apiKey)}`;
            const { text } = await gmFetch(algUrl, 'application/json', 3800);
            const data = JSON.parse(text);
            const hits = data?.hits || [];
            const offers = [];

            for (const h of hits) {
                const price = Number(h.price?.EUR?.default);
                if (!Number.isFinite(price) || price <= 0 || !h.name) continue;
                const cand = {
                    name: h.name,
                    sku: String(h.sku || ''),
                    ean: String(h.ean || ''),
                    price,
                    url: h.url || `https://www.puuilo.fi/catalogsearch/result/?q=${encodeURIComponent(query)}`
                };
                if (!isSameExactProduct(cand, targetName, targetEan, refPrice)) continue;
                offers.push({
                    store: 'Puuilo',
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: cand.url,
                    stockStatus: h.in_stock ? 'instock' : 'unknown',
                    stockLabel: h.name
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    async function fetchTokmanniDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const url = `https://eucs11.ksearchnet.com/cloud-search/n-search/search?ticket=klevu-15488592134928913&term=${encodeURIComponent(query)}&paginationStartsFrom=0&noOfResults=4&responseType=json`;
            const { text } = await gmFetch(url, 'application/json', 3800);
            const data = JSON.parse(text);
            const results = data?.result || [];
            const offers = [];

            for (const p of results) {
                const price = parsePriceNumber(String(p.salePrice || p.price || ''));
                if (!price || !p.name) continue;
                // On Tokmanni, p.sku is the 13-digit EAN!
                const cand = {
                    name: p.name,
                    sku: String(p.sku || ''),
                    ean: /^\d{8,14}$/.test(String(p.sku || '')) ? String(p.sku) : null,
                    price,
                    url: p.url || `https://www.tokmanni.fi/search/?q=${encodeURIComponent(query)}`
                };
                if (!isSameExactProduct(cand, targetName, targetEan, refPrice)) continue;
                offers.push({
                    store: 'Tokmanni',
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: cand.url,
                    stockStatus: p.inStock === 'yes' ? 'instock' : 'unknown',
                    stockLabel: p.name
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    function isCameraOrLensProduct(title, store = detectCurrentStore()) {
        if (store?.match && /^(?:rajalacamera\.fi|fotonordic\.fi|kameraliike\.fi|fotomonza\.com|scandinavianphoto\.fi|jaskamerakauppa\.fi|telefoto\.fi|kamerastore\.com)$/i.test(store.match)) {
            return true;
        }
        const s = String(title || '').toLowerCase();
        return /\b(?:objektiivi|järjestelmäkamera|peilitön|kompaktikamera|kamerarunko|runko|teleobjektiivi|laajakulma|makro-?objektiivi|zoom-?objektiivi|mirrorless|dslr|camera\s+body|lens|nikkor|lumix|eos\s*r\d|alpha\s*\d|a7\s*(?:iii|iv|r|s|c)|a6[0-9]{3}|zv-[e1]|fx30?|x-t\d|x-s\d|x100v|gfx\d|g\s*master|dg\s+dn|di\s+iii|f\/?\s*\d(?:[.,]\d)?|\d{2,3}(?:-\d{2,3})?\s*mm\s+(?:f\/?|1:))\b/i.test(s);
    }

    async function fetchRajalaDirectOffers(query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const safeQ = String(query).replace(/["\\]/g, ' ').replace(/\s+/g, ' ').trim();
            const gql = `{products(search:"${safeQ}",pageSize:6){items{name sku url_key stock_status price_range{minimum_price{final_price{value} regular_price{value}}}}}}`;
            const url = `https://www.rajalacamera.fi/graphql?query=${encodeURIComponent(gql)}`;
            const { text } = await gmFetch(url, 'application/json', 4200);
            const data = JSON.parse(text);
            const items = data?.data?.products?.items || [];
            const targetIsUsed = /\b(?:käytetty|kaytetty|vaihtolaite|used|refurb|kunnostettu)\b/i.test(targetName || '');
            const offers = [];

            for (const it of items) {
                const name = String(it?.name || '').trim();
                const price = Number(it?.price_range?.minimum_price?.final_price?.value);
                if (!name || !Number.isFinite(price) || price <= 0) continue;
                if (!targetIsUsed && /\b(?:käytetty|kaytetty|vaihtolaite|demo|esittelylaite)\b/i.test(name)) continue;

                const prodUrl = it.url_key
                    ? `https://www.rajalacamera.fi/${String(it.url_key).replace(/^\/+/, '')}`
                    : `https://www.rajalacamera.fi/catalogsearch/result/?q=${encodeURIComponent(safeQ)}`;
                const rawSku = String(it.sku || '');
                const cleanSku = rawSku.replace(/^44(?=[A-Z])/i, '');
                const cand = {
                    name,
                    sku: `${rawSku} ${cleanSku}`.trim(),
                    ean: isValidBarcodeChecksum(rawSku) ? rawSku : null,
                    price,
                    url: prodUrl
                };
                if (!isSameExactProduct(cand, targetName, targetEan, refPrice)) continue;

                const regPrice = Number(it?.price_range?.minimum_price?.regular_price?.value) || null;
                offers.push({
                    store: 'Rajala Pro Shop',
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: prodUrl,
                    stockStatus: it.stock_status === 'IN_STOCK' ? 'instock' : 'outofstock',
                    stockLabel: name,
                    normalPrice: (regPrice && regPrice > price) ? regPrice : null
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    async function fetchWooCameraStoreDirectOffers(baseUrl, storeName, query, targetName, targetEan, refPrice) {
        if (!query || query.length < 3) return [];
        try {
            const url = `${baseUrl}/wp-json/wc/store/v1/products?search=${encodeURIComponent(query)}&per_page=6`;
            const { text } = await gmFetch(url, 'application/json', 4200);
            const items = JSON.parse(text);
            if (!Array.isArray(items)) return [];
            const targetIsUsed = /\b(?:käytetty|kaytetty|vaihtolaite|used|refurb|kunnostettu)\b/i.test(targetName || '');
            const offers = [];

            for (const p of items) {
                const name = decodeBasicHtmlEntities(String(p?.name || '')).trim();
                const minor = Number(p?.prices?.currency_minor_unit ?? 2);
                const rawVal = Number(p?.prices?.price);
                const price = Number.isFinite(rawVal) && rawVal > 0 ? Number((rawVal / Math.pow(10, minor)).toFixed(2)) : null;
                if (!name || !price || price <= 0) continue;
                const slug = String(p?.slug || '');
                if (!targetIsUsed && /\b(?:käytetty|kaytetty|vaihtolaite|demo|esittelylaite)\b/i.test(`${name} ${slug}`)) continue;

                const prodUrl = p.permalink || `${baseUrl}/?s=${encodeURIComponent(query)}&post_type=product`;
                const rawSku = String(p.sku || '');
                const cand = {
                    name,
                    sku: rawSku,
                    ean: isValidBarcodeChecksum(rawSku) ? rawSku : null,
                    price,
                    url: prodUrl
                };
                if (!isSameExactProduct(cand, targetName, targetEan, refPrice)) continue;

                const rawReg = Number(p?.prices?.regular_price);
                const regPrice = Number.isFinite(rawReg) && rawReg > 0 ? Number((rawReg / Math.pow(10, minor)).toFixed(2)) : null;
                offers.push({
                    store: storeName,
                    price,
                    totalPrice: price,
                    deliveryFee: 0,
                    url: prodUrl,
                    stockStatus: p.is_in_stock === false ? 'outofstock' : 'instock',
                    stockLabel: name,
                    normalPrice: (regPrice && regPrice > price) ? regPrice : null
                });
                break;
            }
            return offers;
        } catch (_) {
            return [];
        }
    }

    async function fetchFotoMonzaDirectOffers(query, targetName, targetEan, refPrice) {
        return fetchWooCameraStoreDirectOffers('https://www.fotomonza.com', 'Foto Monza', query, targetName, targetEan, refPrice);
    }

    async function fetchTelefotoDirectOffers(query, targetName, targetEan, refPrice) {
        return fetchWooCameraStoreDirectOffers('https://telefoto.fi', 'Telefoto', query, targetName, targetEan, refPrice);
    }

    async function fetchDirectFinnishRetailers(productInfo, marketProduct, customQuery = null) {
        if (isScraperDisabled('direct_fi')) return [];
        const baseName = customQuery || productInfo?.enrichedTargetName || productInfo?.name || marketProduct?.title || '';
        const targetEan = customQuery
            ? (/^\d{8,14}$/.test(customQuery.trim()) ? customQuery.trim() : null)
            : (productInfo?.ean || marketProduct?.ean || null);
        const refPrice = marketProduct?.lowestPrice || productInfo?.currentPrice || null;
        const modelSource = customQuery
            ? customQuery
            : [productInfo?.name, productInfo?.mpn, marketProduct?.mpn, marketProduct?.title].filter(Boolean).join(' ');
        const modelCodes = extractModelCodes(modelSource).filter(c => !isAppleRegionalPartNumber(c));
        const highEntropyCode = modelCodes.find(c => isHighEntropyModelCode(c)) || null;
        const targetName = (highEntropyCode && !baseName.toUpperCase().includes(highEntropyCode))
            ? `${baseName} ${highEntropyCode}`.trim()
            : baseName;
        const conciseQuery = extractConciseModelQuery(targetName) || targetName;
        const primaryQuery = targetEan || highEntropyCode || conciseQuery;
        const modelOrNameQuery = highEntropyCode || conciseQuery || primaryQuery;
        const cameraQuery = conciseQuery || modelOrNameQuery;
        const isCameraGear = isCameraOrLensProduct(targetName, detectCurrentStore());

        if (!primaryQuery || primaryQuery.length < 3) return [];
        const rejectedDirectUrls = customQuery ? new Set() : getRejectedUrlsForProduct(productInfo);
        const filterRejectedDirect = (list) => (rejectedDirectUrls.size > 0
            ? (list || []).filter(o => !o?.url || !rejectedDirectUrls.has(String(o.url).split('#')[0].trim()))
            : (list || []));
        const specSuffix = getSpecCacheKeySuffix(targetName);
        const cacheKey = `direct_fi_v5_${primaryQuery.toLowerCase()}_${(modelOrNameQuery || '').toLowerCase()}${isCameraGear ? '_cam' : ''}${specSuffix}`;
        const cached = getCached(cacheKey);
        if (cached) return filterRejectedDirect(cached);

        const host = location.hostname.toLowerCase();
        try {
            const [prismaOffers, krautaOffers, clasOffers, motonetOffers, puuiloOffers, tokmanniOffers, rajalaOffers, fotoMonzaOffers, telefotoOffers] = await Promise.all([
                !host.includes('prisma.fi')
                    ? fetchPrismaDirectOffers(primaryQuery, targetName, targetEan, refPrice).then(res =>
                        (res.length === 0 && modelOrNameQuery && modelOrNameQuery !== primaryQuery)
                            ? fetchPrismaDirectOffers(modelOrNameQuery, targetName, targetEan, refPrice)
                            : res
                    )
                    : Promise.resolve([]),
                !host.includes('k-rauta.fi')
                    ? fetchKRautaDirectOffers(primaryQuery, targetName, targetEan, refPrice).then(res =>
                        (res.length === 0 && modelOrNameQuery && modelOrNameQuery !== primaryQuery)
                            ? fetchKRautaDirectOffers(modelOrNameQuery, targetName, targetEan, refPrice)
                            : res
                    )
                    : Promise.resolve([]),
                !host.includes('clasohlson.com')
                    ? fetchClasOhlsonDirectOffers(modelOrNameQuery, targetName, targetEan, refPrice)
                    : Promise.resolve([]),
                !host.includes('motonet.fi')
                    ? fetchMotonetDirectOffers(modelOrNameQuery, targetName, targetEan, refPrice)
                    : Promise.resolve([]),
                !host.includes('puuilo.fi')
                    ? fetchPuuiloDirectOffers(modelOrNameQuery, targetName, targetEan, refPrice)
                    : Promise.resolve([]),
                !host.includes('tokmanni.fi')
                    ? fetchTokmanniDirectOffers(primaryQuery, targetName, targetEan, refPrice).then(res =>
                        (res.length === 0 && modelOrNameQuery && modelOrNameQuery !== primaryQuery)
                            ? fetchTokmanniDirectOffers(modelOrNameQuery, targetName, targetEan, refPrice)
                            : res
                    )
                    : Promise.resolve([]),
                (isCameraGear && !host.includes('rajalacamera.fi'))
                    ? fetchRajalaDirectOffers(cameraQuery, targetName, targetEan, refPrice).then(res =>
                        (res.length === 0 && highEntropyCode && highEntropyCode !== cameraQuery)
                            ? fetchRajalaDirectOffers(highEntropyCode, targetName, targetEan, refPrice)
                            : res
                    )
                    : Promise.resolve([]),
                (isCameraGear && !host.includes('fotomonza.com'))
                    ? fetchFotoMonzaDirectOffers(cameraQuery, targetName, targetEan, refPrice).then(res =>
                        (res.length === 0 && highEntropyCode && highEntropyCode !== cameraQuery)
                            ? fetchFotoMonzaDirectOffers(highEntropyCode, targetName, targetEan, refPrice)
                            : res
                    )
                    : Promise.resolve([]),
                (isCameraGear && !host.includes('telefoto.fi'))
                    ? fetchTelefotoDirectOffers(cameraQuery, targetName, targetEan, refPrice).then(res =>
                        (res.length === 0 && highEntropyCode && highEntropyCode !== cameraQuery)
                            ? fetchTelefotoDirectOffers(highEntropyCode, targetName, targetEan, refPrice)
                            : res
                    )
                    : Promise.resolve([])
            ]);

            const observedOffers = getObservedStoreOffers(targetName, targetEan, refPrice);
            const rawList = [
                ...rajalaOffers,
                ...fotoMonzaOffers,
                ...telefotoOffers,
                ...prismaOffers,
                ...krautaOffers,
                ...clasOffers,
                ...motonetOffers,
                ...puuiloOffers,
                ...tokmanniOffers,
                ...observedOffers
            ];
            const seenStores = new Set();
            let allDirect = [];
            for (const off of rawList) {
                const key = off.store.toLowerCase();
                if (!seenStores.has(key)) {
                    seenStores.add(key);
                    allDirect.push(off);
                }
            }

            // Optional Edge AI + Open Icecat verification for gray-zone direct offers when a Cloudflare Worker proxy is configured
            if (allDirect.length > 0 && getConfiguredProxyUrl()) {
                const grayIndices = [];
                const grayCands = [];
                allDirect.forEach((off, idx) => {
                    const labelUpper = `${off.stockLabel || ''} ${off.url || ''}`.toUpperCase();
                    const hasHighEntropyMatch = Boolean(highEntropyCode && labelUpper.includes(highEntropyCode));
                    if (!hasHighEntropyMatch) {
                        grayIndices.push(idx);
                        grayCands.push({
                            title: off.stockLabel || '',
                            price: off.price,
                            store: off.store
                        });
                    }
                });
                if (grayCands.length > 0) {
                    const verdicts = await verifyCandidatesAtEdge({
                        title: targetName,
                        brand: productInfo?.brand || '',
                        ean: targetEan || '',
                        mpn: highEntropyCode || productInfo?.mpn || '',
                        price: refPrice
                    }, grayCands);
                    if (Array.isArray(verdicts)) {
                        const rejectedSet = new Set();
                        verdicts.forEach((v, j) => {
                            if (v && v.sameProduct === false && (v.confidence ?? 0) >= 0.70) {
                                rejectedSet.add(grayIndices[j]);
                            }
                        });
                        if (rejectedSet.size > 0) {
                            allDirect = allDirect.filter((_, idx) => !rejectedSet.has(idx));
                        }
                    }
                }
            }

            setCached(cacheKey, allDirect);
            return filterRejectedDirect(allDirect);
        } catch (_) {
            return filterRejectedDirect(getObservedStoreOffers(targetName, targetEan, refPrice));
        }
    }

    // Live Autocomplete Suggestion Fetcher so users never have to memorize full model names (e.g. typing "dji mini 4" suggests "DJI Mini 4 Pro", or furniture/grocery items)
    async function fetchAutocompleteSuggestions(queryStr) {
        const q = (queryStr || '').trim();
        if (q.length < 2) return [];

        const cacheKey = `ac_${q.toLowerCase()}`;
        const cached = getCached(cacheKey);
        if (cached) return cached;

        try {
            const cat = detectProductCategory(q);
            const searchUrl = `https://hinta.fi/haku?q=${encodeURIComponent(q)}`;
            const [hintaRes, ikeaRes, rjRes] = await Promise.all([
                gmFetch(searchUrl).catch(() => null),
                cat === 'furniture' ? fetchIkeaFinlandProducts(q) : Promise.resolve([]),
                cat === 'grocery' ? fetchRuohonjuuriProducts(q) : Promise.resolve([])
            ]);

            let results = [];
            if (hintaRes && hintaRes.text) {
                const parsed = parseHintaSearchHtml(hintaRes.text, q, null);
                if (parsed.directProductDoc) {
                    const prod = parseHintaProductDoc(parsed.directProductDoc, hintaRes.finalUrl);
                    if (prod && prod.title && doesItemMatchQueryWords(prod.title, q)) {
                        results.push({
                            name: prod.title,
                            category: '',
                            url: hintaRes.finalUrl,
                            lowestPrice: prod.lowestPrice,
                            storeCount: prod.offers?.length || 1
                        });
                    }
                } else if (parsed.candidates.length > 0) {
                    results.push(...parsed.candidates.filter(c => c.score > 10).slice(0, 6));
                }
            }

            if (ikeaRes.length > 0) {
                results.push(...ikeaRes.slice(0, 4));
            }
            if (rjRes.length > 0) {
                results.push(...rjRes.slice(0, 4));
            }

            results = results.slice(0, 7);
            setCached(cacheKey, results);
            return results;
        } catch (_) {
            return [];
        }
    }

    function parseHintaProductDoc(doc, productUrl) {
        const titleEl = doc.querySelector('.hv-content-hd-h, h1');
        let title = titleEl ? titleEl.textContent.trim() : 'Tuote';

        // Hinta.fi strips storage capacity from <h1> (e.g. "Apple iPhone 18 Pro") while preserving it in <title> ("Apple iPhone 18 Pro 256GB Musta - Hinta 1509 €")
        const rawDocTitle = (doc.title || '').split(/\s+-\s+Hinta|\s*\|\s*Hinta/i)[0].trim();
        if (rawDocTitle && title && rawDocTitle.toLowerCase().startsWith(title.toLowerCase())) {
            const h1Specs = extractStructuredSpecs(title);
            if (h1Specs.storageSet.size === 0) {
                const storMatch = rawDocTitle.slice(title.length).match(/\b(\d{2,4})\s*(GB|TB|Gt|Tt)\b/i);
                if (storMatch) {
                    const num = parseInt(storMatch[1], 10);
                    const rawUnit = storMatch[2].toUpperCase().replace('GT', 'GB').replace('TT', 'TB');
                    const prettyStor = (rawUnit === 'GB' && (num === 1000 || num === 1024)) ? '1TB'
                        : (rawUnit === 'GB' && (num === 2000 || num === 2048)) ? '2TB'
                        : `${num}${rawUnit}`;
                    title = `${title} ${prettyStor}`;
                }
            }
        }

        const priceBoxes = doc.querySelectorAll('.hv-prh_price');
        const lowestPrice = priceBoxes[0] ? parsePriceNumber(priceBoxes[0].textContent) : null;
        const lowestDelivered = priceBoxes[1] ? parsePriceNumber(priceBoxes[1].textContent) : lowestPrice;

        const low30dEl = doc.querySelector('.hv-prh_price-old');
        const low30d = low30dEl ? parsePriceNumber(low30dEl.textContent) : null;

        const offers = [];
        const offerRows = doc.querySelectorAll('table.hv-oft tbody tr.hv-oft-tr');
        offerRows.forEach((row) => {
            const price = parsePriceNumber(row.getAttribute('data-price') || '');
            const totalPrice = parsePriceNumber(row.getAttribute('data-price-total') || '');
            const deliveryFee = parsePriceNumber(row.getAttribute('data-delivery-fee') || '');

            const storeCell = row.querySelector('th.hv--store');
            const storeNameEl = storeCell?.querySelector('.hv-visual-hide') || storeCell;
            const storeImgEl = storeCell?.querySelector('img');
            const rawLogoSrc = storeImgEl?.getAttribute('src') || storeImgEl?.getAttribute('data-src') || '';
            const logoUrl = rawLogoSrc
                ? (rawLogoSrc.startsWith('http') ? rawLogoSrc : `https://hinta.fi${rawLogoSrc.startsWith('/') ? '' : '/'}${rawLogoSrc}`)
                : '';
            const prodCell = row.querySelector('td.hv--product');
            const prodText = prodCell ? prodCell.textContent.trim() : '';
            const storeLinkEl = storeCell?.querySelector('a[href]') || prodCell?.querySelector('a[href]');
            const availEl = row.querySelector('td.hv--availability .hv-aic');

            let stockStatus = 'unknown';
            if (availEl) {
                if (availEl.classList.contains('hv--green')) stockStatus = 'instock';
                else if (availEl.classList.contains('hv--yellow')) stockStatus = 'order';
            }

            const isClubInHinta = /\b(klubi\w*|hh\s*plus|plus[\s-]*hinta|jäsen\w*|mypower|asiakasomistaja\w*|kantishinta)\b/i.test(prodText);
            let clubLabel = null;
            if (isClubInHinta) {
                if (/hh\s*plus|plus[\s-]*hinta/i.test(prodText)) clubLabel = 'HH PLUS';
                else if (/mypower/i.test(prodText)) clubLabel = 'MyPOWER';
                else clubLabel = 'KLUBI';
            }

            if (price) {
                const rawHref = storeLinkEl ? storeLinkEl.getAttribute('href') : '';
                offers.push({
                    store: storeNameEl ? storeNameEl.textContent.trim() : 'Kauppa',
                    price,
                    totalPrice: totalPrice || price,
                    deliveryFee: deliveryFee ?? (totalPrice && price ? Math.max(0, totalPrice - price) : 0),
                    url: rawHref ? (rawHref.startsWith('http') ? rawHref : `https://hinta.fi${rawHref}`) : productUrl,
                    stockStatus,
                    stockLabel: availEl?.getAttribute('title')?.replace(/Saatavuus:\s*/i, '') || '',
                    productTitle: prodText,
                    logoUrl,
                    isClubOffer: isClubInHinta,
                    clubLabel
                });
            }
        });

        offers.sort((a, b) => a.price - b.price);

        const effectiveLowest = offers.length > 0 ? offers[0].price : lowestPrice;
        const effectiveDelivered = offers.length > 0
            ? Math.min(...offers.map(o => o.totalPrice || o.price))
            : lowestDelivered;

        // Back-extract official EAN-13/GTIN and manufacturer MPN from Hinta.fi product page for downstream Prisma/K-Rauta/Amazon.de exact matching
        let extractedEan = null;
        let extractedMpn = null;
        try {
            const docText = (doc.body?.textContent || doc.documentElement?.textContent || '').replace(/\s+/g, ' ');
            if (docText) {
                const eanBlockM = docText.match(/(?:EAN(?:-koodi)?|GTIN(?:-13|-14)?|Viivakoodi)\s*[:\s]+([0-9,\s]{8,80})/i);
                if (eanBlockM) {
                    const nums = eanBlockM[1].match(/\b\d{8,14}\b/g) || [];
                    for (const n of nums) {
                        if (isValidBarcodeChecksum(n)) {
                            extractedEan = /^0\d{13}$/.test(n) ? n.slice(1) : n;
                            break;
                        }
                    }
                }
                const mpnBlockM = docText.match(/(?:Valmistajan\s+tuotekoodi|Valmistajan\s+koodi|Tuotekoodi|MPN)\s*[:\s]+([A-Z0-9][A-Z0-9._/-]{3,24})/i);
                if (mpnBlockM && mpnBlockM[1]) {
                    const codes = extractModelCodes(mpnBlockM[1]);
                    if (codes.length > 0) extractedMpn = codes[0];
                }
            }
        } catch (_) {}

        return {
            title,
            url: productUrl,
            ean: extractedEan,
            mpn: extractedMpn,
            lowestPrice: effectiveLowest,
            lowestDelivered: effectiveDelivered,
            low30d,
            offers,
            history: null
        };
    }

    async function fetchProductHistory(productUrl) {
        if (!productUrl) return null;
        const cleanUrl = productUrl.replace(/\?.*$/, '').replace(/\/$/, '');
        const historyUrl = `${cleanUrl}/historia`;
        const cached = getCached(`hist_${historyUrl}`);
        if (cached) return cached;

        try {
            const { text: html } = await gmFetch(historyUrl);
            const match = html.match(/var\s+hvEnvProductHistory\s*=\s*(\{[\s\S]*?\});/);
            if (!match) return null;

            const raw = JSON.parse(match[1]);
            const dataset = raw?.datasets?.[0]?.data;
            const labels = raw?.labels;
            const custom = raw?.custom || {};

            if (!Array.isArray(dataset) || !Array.isArray(labels) || dataset.length < 2) {
                return null;
            }

            const points = [];
            let atlPoint = null;
            let maxPrice = -Infinity;

            for (let i = 0; i < dataset.length; i++) {
                const val = Number(dataset[i]);
                if (!Number.isFinite(val) || val <= 0) continue;

                const rawLabel = labels[i] || '';
                const meta = custom[rawLabel] || {};
                const topOffers = Array.isArray(meta.offers) ? meta.offers.slice(0, 3) : [];
                const bestStore = topOffers[0]?.store || '';

                const pt = {
                    index: points.length,
                    rawLabel,
                    dateStr: formatShortDate(rawLabel, meta.title),
                    fullTitle: meta.title || rawLabel,
                    subtitle: meta.subtitle || '',
                    storeCount: meta.storeCount || '',
                    price: val,
                    bestStore,
                    topOffers
                };

                points.push(pt);
                if (!atlPoint || val < atlPoint.price) {
                    atlPoint = pt;
                }
                if (val > maxPrice) {
                    maxPrice = val;
                }
            }

            if (points.length < 2) return null;

            const result = {
                points,
                atl: atlPoint,
                minPrice: atlPoint.price,
                maxPrice
            };
            setCached(`hist_${historyUrl}`, result);
            return result;
        } catch (_) {
            return null;
        }
    }

    async function fetchProductByUrl(productUrl) {
        const directItem = getCached(`direct_prod_${productUrl}`);
        if (directItem) {
            return {
                title: directItem.name,
                url: directItem.url,
                lowestPrice: directItem.lowestPrice,
                lowestDelivered: directItem.lowestPrice,
                low30d: null,
                offers: [{
                    store: directItem.storeName || 'Kauppa',
                    price: directItem.lowestPrice,
                    totalPrice: directItem.lowestPrice,
                    deliveryFee: 0,
                    url: directItem.url,
                    stockStatus: 'instock',
                    stockLabel: 'Saatavilla verkkokaupassa'
                }],
                history: null
            };
        }

        const cached = getCached(`prod_${productUrl}`);
        if (cached) return cached;

        let parsedHost = '';
        try {
            parsedHost = new URL(productUrl).hostname.toLowerCase();
        } catch (_) {
            return null;
        }
        const isHintaUrl = parsedHost === 'hinta.fi' || parsedHost.endsWith('.hinta.fi');
        const isHintaseurantaUrl = parsedHost === 'hintaseuranta.fi' || parsedHost.endsWith('.hintaseuranta.fi');
        if (!isHintaUrl && !isHintaseurantaUrl) {
            return null;
        }

        const prodRes = await gmFetch(productUrl);
        if (isHintaseurantaUrl) {
            const hsData = parseHintaseurantaProductHtml(prodRes.text, prodRes.finalUrl || productUrl, '', null, null, true);
            if (!hsData || !hsData.offers || hsData.offers.length === 0) return null;
            setCached(`prod_${productUrl}`, hsData);
            return hsData;
        }

        const parser = new DOMParser();
        const prodDoc = parser.parseFromString(prodRes.text, 'text/html');
        const data = parseHintaProductDoc(prodDoc, productUrl);
        if (!data || (!data.lowestPrice && (!Array.isArray(data.offers) || data.offers.length === 0))) {
            return null;
        }
        data.history = await fetchProductHistory(productUrl);

        setCached(`prod_${productUrl}`, data);
        return data;
    }

    function decodeBase64Utf8(rawB64) {
        try {
            let s = decodeURIComponent(String(rawB64 || '').trim()).replace(/-/g, '+').replace(/_/g, '/');
            while (s.length % 4 !== 0) s += '=';
            if (typeof atob === 'function') {
                const bin = atob(s);
                const bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                return new TextDecoder('utf-8').decode(bytes);
            }
            return null;
        } catch (_) {
            return null;
        }
    }

    function parseHintaseurantaProductHtml(html, pageUrl, targetName, targetEan, targetPrice, allowByEan = false) {
        if (!html || html.length < 1500) return null;
        const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        const rawH1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
        if (!rawH1 || /^Haku\s*:/i.test(rawH1)) return null;

        const canonMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
        const effectiveUrl = canonMatch ? canonMatch[1] : pageUrl;
        const prodIdMatch = (effectiveUrl || '').match(/\/(\d+)(?:[/?#]|$)/) || html.match(/tuote=(\d{5,10})\b/);
        const prodId = prodIdMatch ? prodIdMatch[1] : null;
        if (!prodId) return null;

        if (!allowByEan) {
            if (!doesItemMatchQueryWords(rawH1, targetName)) return null;
            if (evaluateSpecCompatibility(targetName, rawH1).hasHardConflict) return null;
        }

        const offers = [];
        const seenStores = new Set();
        const paramRx = /\/tuote\/siirry\/kauppaan\?params=([A-Za-z0-9+/=%_-]+)/g;
        let pm;
        while ((pm = paramRx.exec(html)) !== null) {
            const decoded = decodeBase64Utf8(pm[1]);
            if (!decoded) continue;
            let obj;
            try {
                obj = JSON.parse(decoded);
            } catch (_) {
                continue;
            }
            if (!obj || !obj.retailer || !obj.redirect) continue;
            // Filter strictly to THIS product's ID so bottom-of-page promotional carousels are ignored
            if (!String(obj.redirect).includes(`tuote=${prodId}`)) continue;

            const price = parsePriceNumber(String(obj.productPrice ?? ''));
            if (!price || price <= 0) continue;
            if (targetPrice && targetPrice > 12) {
                const ratio = price / targetPrice;
                if (ratio < 0.35 || ratio > 2.6) continue;
            }

            const ship = parsePriceNumber(String(obj.shipping ?? '')) || 0;
            const cleanRetailer = String(obj.retailer).replace(/\s+Oy$/i, '').trim();
            const storeKey = normalizeStoreIdentity(cleanRetailer);
            if (!storeKey || seenStores.has(storeKey)) continue;
            seenStores.add(storeKey);

            offers.push({
                store: cleanRetailer,
                price,
                deliveryFee: ship,
                totalPrice: Number((price + ship).toFixed(2)),
                url: `https://hintaseuranta.fi/tuote/siirry/kauppaan?params=${pm[1]}`,
                stockStatus: 'instock',
                stockLabel: obj.itemname || rawH1,
                isClubOffer: false,
                clubLabel: null
            });
        }

        if (offers.length === 0) return null;
        offers.sort((a, b) => a.price - b.price);
        const cleanH1 = rawH1.replace(/^(\S+)\s+\1\b/i, '$1');
        return {
            title: cleanH1.replace(/,\s*[^,]{3,28}$/, '').trim() || cleanH1,
            url: effectiveUrl.startsWith('http') ? effectiveUrl : `https://hintaseuranta.fi${effectiveUrl}`,
            lowestPrice: offers[0].price,
            lowestDelivered: Math.min(...offers.map(o => o.totalPrice || o.price)),
            low30d: null,
            offers,
            history: null
        };
    }

    function isCachedMarketHitCompatible(cachedComp, targetName, targetPrice, currentStoreName, isStrict = true, isUsedSite = false) {
        if (!cachedComp || !cachedComp.product || !cachedComp.product.title) return false;
        if (!isStrict) return true;
        if (targetName) {
            if (evaluateSpecCompatibility(targetName, cachedComp.product.title).hasHardConflict) {
                return false;
            }
        }
        const candLow = cachedComp.product.lowestPrice;
        if (targetPrice && targetPrice > 15 && candLow && candLow > 0) {
            const ratio = candLow / targetPrice;
            if (ratio < 0.30 || ratio > 3.2) return false;
        }
        if (!isUsedSite && currentStoreName && targetName) {
            const echo = verifySelfStoreEcho(cachedComp.product, currentStoreName, targetName, targetPrice);
            if (echo.status === 'conflict') return false;
            if (echo.status === 'confirmed') return true;
        }
        if (targetName && !doesItemMatchQueryWords(cachedComp.product.title, targetName)) {
            return false;
        }
        return true;
    }

    async function fetchHintaseurantaComparison(queriesToTry, targetName, targetEan, targetPrice) {
        if (isScraperDisabled('hintaseuranta')) return null;
        if (!Array.isArray(queriesToTry) || queriesToTry.length === 0) return null;
        const specSuffix = getSpecCacheKeySuffix(targetName);
        for (const q of queriesToTry.slice(0, 3)) {
            const qVal = (q?.value || '').trim();
            if (qVal.length < 3) continue;
            const isStrictHs = q.type !== 'EAN';
            const cacheKey = `hs_${normalizeQueryForCache(qVal)}${isStrictHs ? specSuffix : ''}`;
            const cached = getCached(cacheKey);
            if (cached && isCachedMarketHitCompatible(cached, targetName, targetPrice, null, isStrictHs, true)) {
                return cached;
            }

            try {
                const searchUrl = `https://hintaseuranta.fi/haku/${encodeURIComponent(qVal)}`;
                const { text: html, finalUrl } = await gmFetch(searchUrl, 'text/html,application/xhtml+xml', 4500);

                // Case 1: Redirected directly to an exact Hintaseuranta product page
                const directProd = parseHintaseurantaProductHtml(
                    html,
                    finalUrl,
                    targetName,
                    targetEan,
                    targetPrice,
                    q.type === 'EAN'
                );
                if (directProd) {
                    const res = { matchedQuery: { type: 'Hintaseuranta', value: qVal }, product: directProd };
                    setCached(cacheKey, res);
                    return res;
                }

                // Case 2: Search results list page -> score candidates via trackSelectItem metadata
                const candidates = [];
                const seenIds = new Set();
                const listRx = /href="([^"]+\/(\d+))"[\s\S]{0,450}?trackSelectItem\(&quot;\2&quot;,\s*&quot;([^"]+)&quot;,\s*([0-9.]+)/g;
                let lm;
                while ((lm = listRx.exec(html)) !== null) {
                    const href = lm[1];
                    const id = lm[2];
                    if (seenIds.has(id)) continue;
                    seenIds.add(id);
                    const rawTitle = lm[3].replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
                    const lowestPrice = parseFloat(lm[4]);
                    if (!rawTitle || !Number.isFinite(lowestPrice) || lowestPrice <= 0) continue;
                    const cand = {
                        id,
                        name: rawTitle.trim(),
                        url: href.startsWith('http') ? href : `https://hintaseuranta.fi${href}`,
                        lowestPrice,
                        storeCount: 2
                    };
                    cand.score = scoreSearchCandidate(cand, targetName, targetPrice);
                    candidates.push(cand);
                }

                candidates.sort((a, b) => b.score - a.score);
                const best = candidates.find(c =>
                    c.score >= (q.type === 'EAN' ? 15 : 38) &&
                    (q.type === 'EAN' || (!c.hasSpecConflict && !c.hasCategoryConflict && !c.hasPriceOutlier))
                );
                if (best) {
                    const { text: prodHtml, finalUrl: prodFinalUrl } = await gmFetch(best.url, 'text/html,application/xhtml+xml', 4500);
                    const prodData = parseHintaseurantaProductHtml(prodHtml, prodFinalUrl || best.url, targetName, targetEan, targetPrice, false);
                    if (prodData) {
                        const res = { matchedQuery: { type: 'Hintaseuranta', value: qVal }, product: prodData };
                        setCached(cacheKey, res);
                        return res;
                    }
                }
            } catch (_) {
                // Ignore Hintaseuranta network/challenge errors and try next fallback
            }
        }
        return null;
    }

    async function fetchMarketComparison(productInfo, customQuery = null, onPartialUpdate = null, opts = {}) {
        const learnedMatch = !customQuery ? getLearnedMapping(productInfo) : null;
        let isLearned = Boolean(learnedMatch);
        let marketResult = null;

        // Asynchronously enrich bundle / PC build component prices from subproduct links with progressive updates
        if (productInfo?.bundleData && Array.isArray(productInfo.bundleData.components)) {
            enrichBundleComponentPrices(productInfo.bundleData, () => {
                if (typeof onPartialUpdate === 'function') {
                    onPartialUpdate({ ...(marketResult || {}), bundleData: productInfo.bundleData });
                }
            }).then(() => {
                if (typeof onPartialUpdate === 'function') {
                    onPartialUpdate({ ...(marketResult || {}), bundleData: productInfo.bundleData });
                }
            }).catch(() => {});
        }

        const rejectedUrls = customQuery ? new Set() : getRejectedUrlsForProduct(productInfo);
        const isUrlRejected = (u) => Boolean(u && rejectedUrls.has(String(u).split('#')[0].trim()));

        // If an exact Hinta.fi product URL was previously learned for this item (and not rejected), fetch it directly
        if (learnedMatch?.targetUrl && !isUrlRejected(learnedMatch.targetUrl)) {
            try {
                const data = await fetchProductByUrl(learnedMatch.targetUrl);
                if (data && data.title && (data.lowestPrice > 0 || (Array.isArray(data.offers) && data.offers.length > 0))) {
                    marketResult = {
                        matchedQuery: { type: 'Opittu osuma', value: learnedMatch.query || data.title },
                        matchConfidence: 'learned',
                        product: data,
                        alternatives: [],
                        isLearnedMatch: true
                    };
                }
            } catch (_) {}
        }

        const queriesToTry = customQuery
            ? [{ type: 'Search', value: customQuery }]
            : (learnedMatch?.query && !marketResult
                ? [{ type: 'Opittu haku', value: learnedMatch.query, isLearned: true }, ...productInfo.queries]
                : productInfo.queries);

        const targetNameForScoring = customQuery || productInfo.enrichedTargetName || productInfo.name;
        const targetPriceForScoring = customQuery ? null : productInfo.currentPrice;
        const effectiveCategory = customQuery
            ? detectProductCategory(customQuery)
            : (productInfo.category || detectProductCategory(productInfo.name));

        if (effectiveCategory === 'vehicles') {
            const vData = (!customQuery && productInfo.vehicleData)
                ? productInfo.vehicleData
                : detectAndExtractVehicleData(
                    customQuery ? { name: customQuery, category: 'vehicles' } : productInfo,
                    typeof document !== 'undefined' ? document : null,
                    targetPriceForScoring
                );
            if (vData && !productInfo.vehicleData) productInfo.vehicleData = vData;

            const concise = vData?.makeModel || extractConciseVehicleQuery(targetNameForScoring).makeModel || targetNameForScoring;
            const vLinks = buildAutomotiveMarketLinks(concise, vData?.regPlate);

            const vehicleResult = {
                matchedQuery: { type: 'Ajoneuvohaku', value: concise },
                product: {
                    title: targetNameForScoring,
                    url: location.href,
                    lowestPrice: targetPriceForScoring,
                    offers: [],
                    isVehicle: true,
                    vehicleData: vData,
                    marketLinks: vLinks
                },
                alternatives: [],
                isLearnedMatch: false,
                tori: {
                    query: concise,
                    items: [],
                    stats: null
                }
            };
            return vehicleResult;
        }

        const host = location.hostname.toLowerCase();
        const currentStoreObj = detectCurrentStore();

        // If user is currently browsing a Hinta.fi product page directly, parse current document directly
        if (!customQuery && !marketResult && host.includes('hinta.fi') && /^\/\d+\b/.test(location.pathname)) {
            const data = parseHintaProductDoc(document, location.href);
            data.history = await fetchProductHistory(location.href);
            marketResult = {
                matchedQuery: { type: 'Hinta.fi', value: data.title },
                matchConfidence: 'hinta',
                product: data,
                alternatives: [],
                isLearnedMatch: false
            };
        }

        const resolveConfidenceTier = (q, echoStatus, prodTitle) => {
            if (q?.type === 'EAN') return 'ean';
            if (q?.isLearned || isLearned) return 'learned';
            if (echoStatus === 'confirmed') return 'echo';
            if (q?.type === 'MPN' && isHighEntropyModelCode(q.value)) return 'mpn';
            const tHigh = extractModelCodes(targetNameForScoring).filter(c => isHighEntropyModelCode(c));
            const pUpper = String(prodTitle || '').toUpperCase();
            if (tHigh.some(c => pUpper.includes(c))) return 'mpn';
            return 'fuzzy';
        };

        // Stage 1: Fast primary Hinta.fi lookup
        const stage1SpecSuffix = getSpecCacheKeySuffix(targetNameForScoring);
        for (const q of (marketResult ? [] : queriesToTry)) {
            const isStrictQuery = q.type !== 'EAN' && !customQuery && !q.isLearned;
            const cacheKey = `search_${q.value.toLowerCase()}${isStrictQuery ? stage1SpecSuffix : ''}`;
            const cachedComp = opts?.bypassCache ? null : getCached(cacheKey);
            if (
                cachedComp &&
                !isUrlRejected(cachedComp?.product?.url) &&
                isCachedMarketHitCompatible(
                    cachedComp,
                    targetNameForScoring,
                    targetPriceForScoring,
                    currentStoreObj?.name,
                    isStrictQuery,
                    Boolean(productInfo?.isUsedSite)
                )
            ) {
                marketResult = cachedComp;
                if (q.isLearned) isLearned = true;
                break;
            }

            const searchUrl = `https://hinta.fi/haku?q=${encodeURIComponent(q.value)}`;
            try {
                const { text: html, finalUrl } = await gmFetch(searchUrl, 'text/html,application/xhtml+xml', 7500);
                const parsed = parseHintaSearchHtml(html, targetNameForScoring, targetPriceForScoring);

                if (parsed.directProductDoc && !isUrlRejected(finalUrl)) {
                    const data = parseHintaProductDoc(parsed.directProductDoc, finalUrl);
                    const isStrictDirect = q.type !== 'EAN' && !customQuery && !q.isLearned;
                    const hasSpecConflict = isStrictDirect &&
                        evaluateSpecCompatibility(targetNameForScoring, data.title).hasHardConflict;
                    const directEcho = (!productInfo?.isUsedSite && isStrictDirect)
                        ? verifySelfStoreEcho(data, currentStoreObj?.name, targetNameForScoring, targetPriceForScoring)
                        : { status: 'absent' };
                    const hasEchoConflict = isStrictDirect && directEcho.status === 'conflict';
                    let edgeRejected = false;
                    if (!hasSpecConflict && !hasEchoConflict && isStrictDirect && directEcho.status !== 'confirmed' && getConfiguredProxyUrl()) {
                        const verdicts = await verifyCandidatesAtEdge({
                            title: targetNameForScoring,
                            brand: productInfo?.brand || '',
                            ean: productInfo?.ean || data.ean || '',
                            mpn: productInfo?.mpn || data.mpn || '',
                            price: targetPriceForScoring
                        }, [{ title: data.title, ean: data.ean || '', mpn: data.mpn || '', price: data.lowestPrice, store: 'Hinta.fi' }]);
                        if (verdicts?.[0]?.sameProduct === false && (verdicts[0].confidence ?? 0) >= 0.70) {
                            edgeRejected = true;
                        }
                    }
                    if (!hasSpecConflict && !hasEchoConflict && !edgeRejected && (q.type === 'EAN' || customQuery || q.isLearned || directEcho.status === 'confirmed' || doesItemMatchQueryWords(data.title, targetNameForScoring))) {
                        data.history = await fetchProductHistory(finalUrl);
                        marketResult = {
                            matchedQuery: q,
                            matchConfidence: resolveConfidenceTier(q, directEcho.status, data.title),
                            product: data,
                            alternatives: [],
                            isLearnedMatch: Boolean(q.isLearned || isLearned)
                        };
                        setCached(cacheKey, marketResult);
                        break;
                    }
                }

                // Strict Confidence Gating: Non-EAN fuzzy matches require score >= 38, zero Hard-Conflict/Category/Price-Outlier vetoes, not rejected, and word-match parity
                const isStrictFuzzy = q.type !== 'EAN' && !customQuery && !q.isLearned;
                let validCandidates = (customQuery
                    ? parsed.candidates.filter(c => c.score > -100)
                    : parsed.candidates.filter(c => c.score >= (isStrictFuzzy ? 38 : 15)))
                    .filter(c => !isUrlRejected(c.url))
                    .filter(c => !isStrictFuzzy || (
                        !c.hasSpecConflict &&
                        !c.hasCategoryConflict &&
                        !c.hasPriceOutlier &&
                        !evaluateSpecCompatibility(targetNameForScoring, (c.features || c.category) ? `${c.name} ; ${c.features || ''} ${c.category || ''}` : c.name).hasHardConflict &&
                        doesItemMatchQueryWords(c.name, targetNameForScoring)
                    ));

                if (validCandidates.length > 0 && isStrictFuzzy && validCandidates[0].score < 88 && getConfiguredProxyUrl()) {
                    const topSlice = validCandidates.slice(0, 3);
                    const verdicts = await verifyCandidatesAtEdge({
                        title: targetNameForScoring,
                        brand: productInfo?.brand || '',
                        ean: productInfo?.ean || '',
                        mpn: productInfo?.mpn || '',
                        price: targetPriceForScoring
                    }, topSlice.map(c => ({ title: `${c.name}${c.features ? ` (${c.features})` : ''}`, price: c.lowestPrice, store: 'Hinta.fi' })));
                    if (Array.isArray(verdicts)) {
                        const edgeRejectedUrls = new Set();
                        verdicts.forEach((v, idx) => {
                            if (v && v.sameProduct === false && (v.confidence ?? 0) >= 0.70) {
                                edgeRejectedUrls.add(topSlice[idx].url);
                            }
                        });
                        if (edgeRejectedUrls.size > 0) {
                            validCandidates = validCandidates.filter(c => !edgeRejectedUrls.has(c.url));
                        }
                    }
                }

                if (validCandidates.length > 0) {
                    // Self-Store Echo Verification: verify top candidate (and step to #2 automatically if current store's own offer contradicts our page!)
                    const maxInspect = isStrictFuzzy ? Math.min(2, validCandidates.length) : 1;
                    for (let cIdx = 0; cIdx < maxInspect; cIdx++) {
                        const cand = validCandidates[cIdx];
                        const data = await fetchProductByUrl(cand.url);
                        if (!data) continue;
                        const echo = (!productInfo?.isUsedSite && isStrictFuzzy)
                            ? verifySelfStoreEcho(data, currentStoreObj?.name, targetNameForScoring, targetPriceForScoring)
                            : { status: 'absent' };
                        if (isStrictFuzzy && echo.status === 'conflict') {
                            continue;
                        }
                        marketResult = {
                            matchedQuery: q,
                            matchConfidence: resolveConfidenceTier(q, echo.status, data.title),
                            product: data,
                            alternatives: validCandidates.filter(a => a.url !== cand.url || true).slice(0, 6),
                            isLearnedMatch: Boolean(q.isLearned || isLearned)
                        };
                        setCached(cacheKey, marketResult);
                        break;
                    }
                    if (marketResult) break;
                }
            } catch (_) {
                // Continue to next fallback query
            }
        }

        if (customQuery && marketResult?.product) {
            saveLearnedMapping(productInfo, customQuery, marketResult.product);
            isLearned = true;
        }

        const withStageTimeout = (promise, ms, fallbackVal) => new Promise((resolve) => {
            const tId = setTimeout(() => resolve(fallbackVal), ms);
            Promise.resolve(promise)
                .then((v) => { clearTimeout(tId); resolve(v); })
                .catch(() => { clearTimeout(tId); resolve(fallbackVal); });
        });

        const runStage2Enrichment = async () => {
            const shouldQueryDirectRetailers = effectiveCategory !== 'furniture' && effectiveCategory !== 'grocery';
            const shouldQueryHintaseuranta = effectiveCategory !== 'grocery' &&
                !host.includes('hintaseuranta.fi') &&
                (!marketResult || (marketResult.product?.offers?.length || 0) < 3);
            const shouldQueryEuCrossBorder = effectiveCategory !== 'furniture' &&
                effectiveCategory !== 'grocery' &&
                !host.includes('amazon.de');

            const [directOffers, hsResult, toriData, euCrossBorder] = await Promise.all([
                shouldQueryDirectRetailers
                    ? withStageTimeout(fetchDirectFinnishRetailers(productInfo, marketResult?.product, customQuery), 6800, [])
                    : Promise.resolve([]),
                shouldQueryHintaseuranta
                    ? withStageTimeout(fetchHintaseurantaComparison(queriesToTry, targetNameForScoring, productInfo.ean || marketResult?.product?.ean, targetPriceForScoring), 6800, null)
                    : Promise.resolve(null),
                withStageTimeout(
                    fetchUsedMarketListings(
                        customQuery ? { name: customQuery, isUsedSite: true, category: effectiveCategory } : productInfo,
                        marketResult?.product,
                        customQuery
                    ),
                    7500,
                    { query: '', items: [], stats: null }
                ),
                shouldQueryEuCrossBorder
                    ? withStageTimeout(fetchAmazonDeCrossBorder(productInfo, marketResult?.product, customQuery, effectiveCategory), 7000, null)
                    : Promise.resolve(null)
            ]);

            // Merge Hintaseuranta result if Hinta.fi missed (e.g. outdoor/sports gear) or had < 3 stores (respecting user rejections)
            if (hsResult?.product && !isUrlRejected(hsResult.product.url)) {
                if (!marketResult || !marketResult.product) {
                    marketResult = {
                        matchedQuery: hsResult.matchedQuery,
                        product: hsResult.product,
                        alternatives: [],
                        isLearnedMatch: false
                    };
                } else if (Array.isArray(hsResult.product.offers) && hsResult.product.offers.length > 0) {
                    const seenIds = new Set(marketResult.product.offers.map(o => normalizeStoreIdentity(o.store)));
                    const merged = [...marketResult.product.offers];
                    for (const hOff of hsResult.product.offers) {
                        const key = normalizeStoreIdentity(hOff.store);
                        if (key && !seenIds.has(key)) {
                            seenIds.add(key);
                            merged.push(hOff);
                        }
                    }
                    merged.sort((a, b) => a.price - b.price);
                    marketResult = {
                        ...marketResult,
                        product: {
                            ...marketResult.product,
                            offers: merged,
                            lowestPrice: merged[0].price,
                            lowestDelivered: Math.min(...merged.map(o => o.totalPrice || o.price))
                        }
                    };
                }
            }

            // Merge Direct Finnish Retailers that Hinta.fi does NOT index (Prisma, K-Rauta, Puuilo, Motonet, Tokmanni, Clas Ohlson)
            if (directOffers.length > 0) {
                if (marketResult && marketResult.product) {
                    const existingStores = new Set(marketResult.product.offers.map(o => normalizeStoreIdentity(o.store)));
                    const mergedOffers = [...marketResult.product.offers];
                    for (const dOff of directOffers) {
                        const dKey = normalizeStoreIdentity(dOff.store);
                        if (dKey && !existingStores.has(dKey)) {
                            mergedOffers.push(dOff);
                            existingStores.add(dKey);
                        }
                    }
                    mergedOffers.sort((a, b) => a.price - b.price);
                    marketResult = {
                        ...marketResult,
                        product: {
                            ...marketResult.product,
                            offers: mergedOffers,
                            lowestPrice: mergedOffers[0].price,
                            lowestDelivered: Math.min(...mergedOffers.map(o => o.totalPrice || o.price))
                        }
                    };
                } else {
                    directOffers.sort((a, b) => a.price - b.price);
                    marketResult = {
                        matchedQuery: { type: 'Suora', value: directOffers[0].stockLabel || targetNameForScoring },
                        product: {
                            title: directOffers[0].stockLabel || targetNameForScoring,
                            url: directOffers[0].url,
                            lowestPrice: directOffers[0].price,
                            lowestDelivered: directOffers[0].price,
                            low30d: null,
                            offers: directOffers,
                            history: null
                        },
                        alternatives: []
                    };
                }
            }

            // Live IKEA Finland (Furniture) or Ruohonjuuri (Groceries/Organic) strict fallback when Hinta.fi has no match
            const primaryQuery = customQuery || extractConciseModelQuery(productInfo.name) || queriesToTry[0]?.value || '';
            if (!marketResult && primaryQuery && (effectiveCategory === 'furniture' || effectiveCategory === 'grocery')) {
                try {
                    const [ikeaItems, rjItems] = await Promise.all([
                        (effectiveCategory === 'furniture' && !host.includes('ikea.com'))
                            ? fetchIkeaFinlandProducts(primaryQuery)
                            : Promise.resolve([]),
                        (effectiveCategory === 'grocery' && !host.includes('ruohonjuuri.fi'))
                            ? fetchRuohonjuuriProducts(primaryQuery)
                            : Promise.resolve([])
                    ]);
                    const extraItems = [...ikeaItems, ...rjItems].filter(item =>
                        doesItemMatchQueryWords(item.name, targetNameForScoring)
                    );
                    if (extraItems.length > 0) {
                        const extraOffers = extraItems.map(item => ({
                            store: `${item.storeName}: ${item.name.slice(0, 34)}`,
                            price: item.lowestPrice,
                            totalPrice: item.lowestPrice,
                            deliveryFee: 0,
                            url: item.url,
                            stockStatus: 'instock',
                            stockLabel: item.name
                        }));

                        const bestExtra = extraItems[0];
                        marketResult = {
                            matchedQuery: { type: effectiveCategory === 'furniture' ? 'IKEA' : 'Grocery', value: primaryQuery },
                            product: {
                                title: bestExtra.name,
                                url: bestExtra.url,
                                lowestPrice: Math.min(...extraOffers.map(o => o.price)),
                                lowestDelivered: Math.min(...extraOffers.map(o => o.price)),
                                low30d: null,
                                offers: extraOffers,
                                history: null
                            },
                            alternatives: extraItems.slice(0, 6)
                        };
                    }
                } catch (_) {
                    // Ignore supplementary API errors
                }
            }

            if (!marketResult && (!toriData || toriData.items.length === 0) && !euCrossBorder) {
                return null;
            }

            return {
                matchedQuery: marketResult?.matchedQuery || (customQuery ? { type: 'Search', value: customQuery } : null),
                product: marketResult?.product || null,
                alternatives: marketResult?.alternatives || [],
                tori: toriData,
                euCrossBorder: euCrossBorder || null,
                isLearnedMatch: Boolean(marketResult?.isLearnedMatch || isLearned),
                stage2Deferred: false
            };
        };

        // Anti-Rate-Limit Optimization: When sidebar is collapsed and Stage 1 already resolved >= 2 verified stores,
        // skip secondary/used scrapers until the user actually expands the sidebar!
        if (opts?.deferStage2WhenMatched && !productInfo?.isUsedSite && !customQuery && (marketResult?.product?.offers?.length || 0) >= 2) {
            return {
                matchedQuery: marketResult.matchedQuery,
                product: marketResult.product,
                alternatives: marketResult.alternatives || [],
                tori: { query: '', items: [], stats: null },
                euCrossBorder: null,
                isLearnedMatch: Boolean(marketResult.isLearnedMatch || isLearned),
                isPartialStage: true,
                stage2Deferred: true,
                enrichStage2: runStage2Enrichment
            };
        }

        // Progressive Rendering Hook: Immediately paint Stage 1 Hinta.fi result (~300ms) while Stage 2 enriches in parallel!
        if (marketResult?.product && typeof onPartialUpdate === 'function') {
            try {
                onPartialUpdate({
                    matchedQuery: marketResult.matchedQuery,
                    product: marketResult.product,
                    alternatives: marketResult.alternatives || [],
                    tori: { query: '', items: [], stats: null },
                    euCrossBorder: null,
                    isLearnedMatch: Boolean(marketResult.isLearnedMatch || isLearned),
                    isPartialStage: true
                });
            } catch (err) {
                console.warn('[HintaTutka] Stage 1 partial render error:', err);
            }
        }

        return await runStage2Enrichment();
    }

    // =========================================================================
    // CROSS-BORDER EU SHIPPING & FINNISH VAT LANDED-COST OPTIMIZER (AMAZON.DE + EU HUBS)
    // =========================================================================
    function calculateFinnishLandedCost(dePriceEur, category = 'general', alreadyFiVat = false) {
        if (!Number.isFinite(dePriceEur) || dePriceEur <= 0) return null;
        // Germany standard MwSt 19% -> Finland standard ALV 25.5% (Books: DE 7% -> FI 14%)
        // When Amazon.de already geolocated/set delivery to Finland ("Deliver to Finland"), displayed price already includes 25.5% FI VAT!
        const isBooks = category === 'books';
        const deVatPct = isBooks ? 7 : 19;
        const fiVatPct = isBooks ? 14 : 25.5;
        const vatMultiplier = alreadyFiVat ? 1 : ((1 + fiVatPct / 100) / (1 + deVatPct / 100));
        const fiVatPrice = Math.round(dePriceEur * vatMultiplier * 100) / 100;
        const vatDiffEur = Math.round((fiVatPrice - dePriceEur) * 100) / 100;
        // Amazon.de free standard shipping to Finland on eligible orders >= 99 €
        const isFreeShipping = dePriceEur >= 99 || fiVatPrice >= 99;
        const shippingEur = isFreeShipping ? 0 : 10.49;
        const landedTotalEur = Math.round((fiVatPrice + shippingEur) * 100) / 100;

        return {
            dePriceEur,
            fiVatPrice,
            vatDiffEur,
            shippingEur,
            isFreeShipping,
            landedTotalEur,
            deVatPct,
            fiVatPct,
            alreadyFiVat: Boolean(alreadyFiVat)
        };
    }

    function buildEuHubLinks(searchQuery, ean = '') {
        const cleanEan = (ean && isValidBarcodeChecksum(ean)) ? String(ean).trim() : '';
        const effectiveQuery = cleanEan || String(searchQuery || '').trim();
        const encoded = encodeURIComponent(effectiveQuery);
        return {
            query: effectiveQuery,
            amazonDeUrl: `https://www.amazon.de/s?k=${encoded}&language=en_GB`,
            geizhalsUrl: `https://geizhals.eu/?fs=${encoded}&hloc=de&hloc=at&hloc=pl`,
            idealoUrl: `https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=${encoded}`
        };
    }

    function decodeBasicHtmlEntities(rawStr) {
        return String(rawStr || '')
            .replace(/&amp;/gi, '&')
            .replace(/&quot;/gi, '"')
            .replace(/&#39;|&apos;/gi, "'")
            .replace(/&euro;/gi, '€')
            .replace(/&nbsp;/gi, ' ')
            .replace(/&lt;/gi, '<')
            .replace(/&gt;/gi, '>')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function parseAmazonDeSearchHtml(html, targetNameForScoring = '', isEanSearch = false, referencePrice = null, category = 'general') {
        if (!html || typeof html !== 'string' || html.length < 2500) return null;
        if (!targetNameForScoring || typeof targetNameForScoring !== 'string' || targetNameForScoring.trim().length < 2) return null;

        // If Amazon explicitly states there are zero results for this EAN/query before showing fallback recommendations, abort immediately
        const firstCardPos = html.indexOf('data-component-type="s-search-result"');
        if (firstCardPos === -1) return null;
        const preResultsBanner = html.slice(Math.max(0, firstCardPos - 45000), firstCardPos);
        if (/No\s+results\s+for|Keine\s+Ergebnisse\s+f(?:ü|&uuml;)r/i.test(preResultsBanner)) {
            return null;
        }

        const alreadyFiVat = /id="glow-ingress-line2"[^>]*>\s*(?:Finland|Finnland|Suomi)\b|Deliver\s+to\s+Finland|Lieferung\s+nach\s+Finnland/i.test(html.slice(0, 180000));
        const cardStarts = [...html.matchAll(/<div\b[^>]*data-component-type="s-search-result"[^>]*>/gi)].slice(0, 14);
        if (cardStarts.length === 0) return null;

        const targetHasBundle = /\b(?:bundle|kit|tuplapakkaus|2-pack|\+)\b/i.test(targetNameForScoring || '');
        const amzAccessoryRx = /\b(?:screen\s+protector|schutzglas|panzerglas|schutzfolie|tempered\s+glass|camera\s+lens\s+protector|kameraschutz|protective\s+case|silicone\s+case|clear\s+case|leather\s+case|wallet\s+case|fabric\s+case|handyhülle|schutzhülle|hülle\s+für|case\s+for|case\s+with\s+magsafe|cover\s+for|ersatzarmband|replacement\s+band)\b/i;
        const targetIsAmzAccessory = amzAccessoryRx.test(targetNameForScoring || '') || /\b(?:suojakuori|panssarilasi|suojalasi|kotelo|case|cover|screen\s+protector)\b/i.test(targetNameForScoring || '');
        const h2NoiseRx = /^(?:More\s+results|Weitere\s+Ergebnisse|Energy\s+Label|Energielabel|Sponsored|Gesponsert|Results|Ergebnisse|Customers\s+frequently\s+viewed|Related\s+searches)$/i;
        const candidates = [];

        for (let cardIdx = 0; cardIdx < cardStarts.length; cardIdx++) {
            const openTag = cardStarts[cardIdx][0];
            const startPos = cardStarts[cardIdx].index;
            const endPos = (cardIdx + 1 < cardStarts.length)
                ? cardStarts[cardIdx + 1].index
                : Math.min(html.length, startPos + 25000);
            const rawBlock = html.slice(startPos, endPos);

            // Truncate card before any trailing "More results / Weitere Ergebnisse" divider injected inside the last organic card
            const moreDividerIdx = rawBlock.search(/<h2[^>]*>\s*(?:<[^>]+>\s*)*(?:More\s+results|Weitere\s+Ergebnisse)\b/i);
            const block = moreDividerIdx > 0 ? rawBlock.slice(0, moreDividerIdx) : rawBlock;

            // Read ASIN from THIS card's own opening tag first so Card N+1's data-asin can never bleed into Card N
            const asinMatch = openTag.match(/data-asin="([A-Z0-9]{10})"/i)
                || block.match(/\/dp\/([A-Z0-9]{10})(?:[/?#"]|$)/i);
            if (!asinMatch) continue;
            const asin = asinMatch[1];

            // Skip paid sponsored ad slots so unrelated ad bids never pollute EAN/model lookups
            if (/puis-sponsored-label|s-sponsored-label-info-icon|sp-sponsored-result/i.test(block.slice(0, 4000))) {
                continue;
            }

            // Amazon search cards emit a 1-word brand <h2> ("Apple") followed by the real product title <h2> ("iPhone 18 Pro Max 256GB - Polar")
            const h2Texts = [...block.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
                .map(m => decodeBasicHtmlEntities(m[1].replace(/<[^>]+>/g, ' ')))
                .filter(t => t && t.length >= 2 && !h2NoiseRx.test(t));
            if (h2Texts.length === 0) continue;

            let title = '';
            if (h2Texts.length >= 2 && h2Texts[0].split(/\s+/).length <= 2 && h2Texts[0].length <= 24 && h2Texts[1].length >= 5) {
                const brandPart = h2Texts[0];
                const prodPart = h2Texts[1];
                title = prodPart.toLowerCase().startsWith(brandPart.toLowerCase())
                    ? prodPart
                    : `${brandPart} ${prodPart}`;
            } else {
                title = h2Texts.reduce((best, cur) => (cur.length > best.length ? cur : best), '');
            }
            if (!title || title.length < 5 || title.split(/\s+/).length < 2) continue;

            // Reject phone cases / screen protectors unless target itself is an accessory
            if (!targetIsAmzAccessory && amzAccessoryRx.test(title)) {
                continue;
            }

            // Reject multi-component upgrade bundles unless target itself is a bundle
            if (!targetHasBundle && /\b(?:upgrade\s*bundle|aufrüstkit|bundle\s*mit|cpu\s*\+\s*mainboard)\b/i.test(title)) {
                continue;
            }

            // Reject Amazon Resale / Warehouse / Used / Refurbished cards unless target itself is refurbished/used
            const targetIsUsedOrRefurb = /\b(?:refurb\w*|renewed|kunnostettu|käytetty|used|gebraucht|generalüberholt|b-ware)\b/i.test(targetNameForScoring || '');
            const cardPlainText = decodeBasicHtmlEntities(block.replace(/<[^>]+>/g, ' '));
            const amzUsedOrWarehouseRx = /\b(?:amazon\s+resale|warehouse\s+deals?|generalüberholt|retourenkauf|b-ware|second\s+hand|renewed|refurbished|used\s*[-–:]\s*(?:like\s+new|very\s+good|good|acceptable)|gebraucht\s*[-–:]\s*(?:wie\s+neu|sehr\s+gut|gut|akzeptabel))\b/i;
            if (!targetIsUsedOrRefurb && (amzUsedOrWarehouseRx.test(title) || amzUsedOrWarehouseRx.test(cardPlainText))) {
                continue;
            }

            // Strip strikethrough "Was: / List Price:" AND secondary "More Buying Choices / Weitere Kaufoptionen" used-offer price blocks BEFORE extracting active .a-offscreen price
            const withoutMoreChoices = block.replace(/(?:More\s+Buying\s+Choices|Weitere\s+Kaufoptionen|Used\s+offers|Gebraucht\s+ab)[\s\S]*$/i, '');
            const withoutStrike = withoutMoreChoices
                .replace(/<span[^>]*data-a-strike="true"[^>]*>[\s\S]*?<\/span>\s*<\/span>/gi, '')
                .replace(/<span[^>]*class="[^"]*\ba-text-price\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');

            const offscreenMatches = [...withoutStrike.matchAll(/class="a-offscreen"[^>]*>([^<]+)</gi)];
            let dePrice = null;
            for (const om of offscreenMatches) {
                const parsedOff = parsePriceNumber(decodeBasicHtmlEntities(om[1]));
                if (parsedOff && parsedOff >= 2) {
                    dePrice = parsedOff;
                    break;
                }
            }
            if (!dePrice) {
                const wholeMatch = withoutStrike.match(/class="a-price-whole"[^>]*>([\d.,\s]+)/i);
                const fracMatch = withoutStrike.match(/class="a-price-fraction"[^>]*>(\d{2})/i);
                if (wholeMatch) {
                    const wholeClean = wholeMatch[1].replace(/[^\d]/g, '');
                    const fracClean = fracMatch ? fracMatch[1] : '00';
                    dePrice = parseFloat(`${wholeClean}.${fracClean}`);
                }
            }
            if (!Number.isFinite(dePrice) || dePrice < 2) continue;

            // Price sanity guard against replacement cables/cases or 3x multi-packs
            if (referencePrice && referencePrice > 18) {
                if (dePrice < referencePrice * 0.28 || dePrice > referencePrice * 2.35) continue;
            }

            let matchScore = isEanSearch ? 75 : 0;
            if (targetNameForScoring) {
                const compat = evaluateSpecCompatibility(targetNameForScoring, title);
                if (compat.hasHardConflict) continue;
                matchScore += (compat.bonusScore || 0);

                // For non-EAN searches: require strict model/generation word match.
                // For EAN searches: Amazon.de sometimes silently serves loose related recommendations without a "No results" banner,
                // so STILL require either word match, shared high-entropy MPN, or shared brand + >=1 meaningful token!
                const wordMatch = doesItemMatchQueryWords(title, targetNameForScoring);
                if (!isEanSearch && !wordMatch) {
                    continue;
                }
                if (isEanSearch && !wordMatch) {
                    const tCodes = extractModelCodes(targetNameForScoring).filter(c => isHighEntropyModelCode(c));
                    const cUpper = title.toUpperCase();
                    const sharesMpn = tCodes.some(c => cUpper.includes(c) || (c.split(/[-/]/)[0].length >= 6 && cUpper.includes(c.split(/[-/]/)[0])));
                    const tBrands = extractKnownBrands(targetNameForScoring);
                    const cBrands = extractKnownBrands(title);
                    const sharesBrand = tBrands.size > 0 && cBrands.size > 0 && [...tBrands].some(b => cBrands.has(b));
                    const tTokens = extractMeaningfulTokens(targetNameForScoring);
                    const cTokSet = new Set(extractMeaningfulTokens(title));
                    const normCandTitle = extractCoreProductTitle(title).toLowerCase();
                    const sharedTokens = tTokens.filter(tok => tokenMatchesTextOrSynonym(tok, normCandTitle, cTokSet)).length;
                    const corroborated = sharesMpn || (sharesBrand && sharedTokens >= 1) || (tBrands.size === 0 && sharedTokens >= 2);
                    if (!corroborated) {
                        continue;
                    }
                }
                matchScore += 35;
            }

            const landed = calculateFinnishLandedCost(dePrice, category, alreadyFiVat);
            if (!landed) continue;

            candidates.push({
                asin,
                title: extractCoreProductTitle(title),
                store: 'Amazon.de',
                url: `https://www.amazon.de/dp/${asin}?language=en_GB`,
                matchScore,
                matchedByEan: Boolean(isEanSearch),
                ...landed
            });
        }

        if (candidates.length === 0) return null;
        candidates.sort((a, b) => {
            if (Math.abs(b.matchScore - a.matchScore) >= 20) return b.matchScore - a.matchScore;
            return a.landedTotalEur - b.landedTotalEur;
        });
        return candidates[0];
    }

    async function fetchAmazonDeCrossBorder(productInfo, marketProduct = null, customQuery = null, category = 'general') {
        if (isScraperDisabled('amazon')) return null;
        const targetTitle = customQuery || productInfo?.enrichedTargetName || productInfo?.name || marketProduct?.title || '';
        const rawEan = !customQuery ? (productInfo?.ean || marketProduct?.ean || '') : '';
        const validEan = (rawEan && isValidBarcodeChecksum(rawEan))
            ? String(rawEan).trim()
            : '';
        const conciseModel = customQuery
            ? customQuery.trim()
            : (extractConciseModelQuery(targetTitle) || '');

        const referencePrice = marketProduct?.lowestPrice || productInfo?.currentPrice || null;
        const queries = [];
        if (validEan) queries.push({ type: 'EAN', value: validEan, isEan: true });
        if (conciseModel && conciseModel.length >= 4 && conciseModel !== validEan) {
            queries.push({ type: 'Model', value: conciseModel, isEan: false });
        }

        if (queries.length === 0) return null;

        const amzSpecSuffix = validEan ? '' : getSpecCacheKeySuffix(targetTitle);
        const cacheKey = `eu_amzde_${validEan || conciseModel.toLowerCase()}${amzSpecSuffix}`;
        const cached = getCached(cacheKey);
        if (cached) {
            if (cached.none) return null;
            if (targetTitle && cached.title) {
                const compat = evaluateSpecCompatibility(targetTitle, cached.title);
                const matchesWords = Boolean(cached.matchedByEan) || doesItemMatchQueryWords(cached.title, targetTitle);
                if (compat.hasHardConflict || !matchesWords || cached.title.split(/\s+/).length < 2) {
                    setCached(cacheKey, { none: true });
                } else {
                    return cached;
                }
            } else if (!cached.title || cached.title.split(/\s+/).length < 2) {
                setCached(cacheKey, { none: true });
            } else {
                return cached;
            }
        }

        for (const q of queries) {
            try {
                const searchUrl = `https://www.amazon.de/s?k=${encodeURIComponent(q.value)}&language=en_GB`;
                const { text } = await gmFetch(searchUrl, 'text/html,application/xhtml+xml', 6500);
                const best = parseAmazonDeSearchHtml(text, targetTitle, q.isEan, referencePrice, category);
                if (best) {
                    setCached(cacheKey, best);
                    return best;
                }
            } catch (_) {
                // Continue or gracefully fall back to manual 1-click EU hub buttons
            }
        }

        setCached(cacheKey, { none: true });
        return null;
    }

    // =========================================================================
    // ARBITRAGE & FLIPPING ENGINE + CLUB TRUTH BENCHMARKING + SEASONAL FORECAST
    // =========================================================================
    function evaluateItemFlipArbitrage(itemPrice, newLowestPrice = null, usedMedianPrice = null) {
        if (!Number.isFinite(itemPrice) || itemPrice < 15) return null;

        let resaleTarget = null;
        if (Number.isFinite(usedMedianPrice) && usedMedianPrice > 0 && Number.isFinite(newLowestPrice) && newLowestPrice > 0) {
            resaleTarget = Math.min(usedMedianPrice, newLowestPrice * 0.78);
        } else if (Number.isFinite(usedMedianPrice) && usedMedianPrice > 0) {
            resaleTarget = usedMedianPrice * 0.95;
        } else if (Number.isFinite(newLowestPrice) && newLowestPrice > 0) {
            resaleTarget = newLowestPrice * 0.72;
        }
        if (!resaleTarget || resaleTarget <= itemPrice) return null;

        // Account for ToriDiili / Vinted buyer protection & Posti/Matkahuolto shipping (~5%, min 8 €)
        const frictionEur = Math.max(8, Math.round(itemPrice * 0.05));
        const netProfitEur = Math.round(resaleTarget - itemPrice - frictionEur);
        const roiPct = Math.round((netProfitEur / (itemPrice + frictionEur)) * 100);
        const isFlipOpportunity = netProfitEur >= 22 && roiPct >= 20 && itemPrice <= resaleTarget * 0.85;

        const verdict = isFlipOpportunity
            ? `Hyvä diili! Flippimahdollisuus (+${netProfitEur} € / ${roiPct}%)`
            : `Ei kannattava flippi`;

        return {
            isFlipOpportunity,
            netProfitEur,
            netProfit: netProfitEur,
            roiPct,
            roiPercent: roiPct,
            resaleTarget: Math.round(resaleTarget),
            frictionEur,
            verdict
        };
    }

    function findBestFlipArbitrageListing(usedItems, newLowestPrice = null, usedMedianPrice = null) {
        if (!Array.isArray(usedItems) || usedItems.length === 0) return null;
        let best = null;
        for (const item of usedItems) {
            if (!item || item.isCompany) continue;
            const arb = evaluateItemFlipArbitrage(item.price, newLowestPrice, usedMedianPrice);
            if (arb && arb.isFlipOpportunity) {
                if (!best || arb.netProfitEur > best.arb.netProfitEur) {
                    best = { item, arb };
                }
            }
        }
        return best;
    }

    function evaluateClubBenchmark(clubOffer, lowestNonClubPrice = null, lowestNonClubStore = null, historyAtlPrice = null, lang = 'fi') {
        let clubPrice, normalPrice, clubName;
        if (typeof clubOffer === 'number') {
            clubPrice = clubOffer;
            normalPrice = typeof lowestNonClubPrice === 'number' ? lowestNonClubPrice : clubPrice;
            const marketLowest = typeof lowestNonClubStore === 'number' ? lowestNonClubStore : null;
            clubName = typeof historyAtlPrice === 'string' ? historyAtlPrice : (typeof lowestNonClubStore === 'string' ? lowestNonClubStore : (lang === 'en' ? 'Club' : 'Klubi'));
            lowestNonClubPrice = marketLowest !== null ? marketLowest : (typeof lowestNonClubPrice === 'number' ? lowestNonClubPrice : null);
            lowestNonClubStore = typeof lowestNonClubStore === 'string' ? lowestNonClubStore : null;
            historyAtlPrice = typeof historyAtlPrice === 'number' ? historyAtlPrice : null;
        } else if (clubOffer && typeof clubOffer === 'object') {
            clubPrice = clubOffer.clubPrice;
            normalPrice = clubOffer.normalPrice;
            clubName = clubOffer.clubLabel || (lang === 'en' ? 'Club' : 'Klubi');
        } else {
            return null;
        }

        if (!Number.isFinite(clubPrice) || !Number.isFinite(normalPrice)) return null;
        if (normalPrice <= clubPrice + 0.5) return null;

        const advertisedSaveEur = normalPrice - clubPrice;
        const openStore = lowestNonClubStore || 'Hinta.fi';

        if (Number.isFinite(lowestNonClubPrice) && lowestNonClubPrice > 0) {
            const realSavingsVsMarket = lowestNonClubPrice - clubPrice;
            const normalInflationPct = ((normalPrice - lowestNonClubPrice) / lowestNonClubPrice) * 100;

            // 1. Fake / Illusory Club Deal: Open non-club competitor already matches or beats the "Club" price!
            if (realSavingsVsMarket <= 0.50) {
                const cheaperDiff = clubPrice - lowestNonClubPrice;
                return {
                    tier: 'fake',
                    icon: '🎭',
                    isAuthentic: false,
                    badge: lang === 'en' ? 'ILLUSORY CLUB DEAL' : 'NÄENNÄISALE',
                    summary: cheaperDiff > 0.50
                        ? (lang === 'en'
                            ? `${openStore} sells this WITHOUT membership for ${formatEur(lowestNonClubPrice)} (${formatEur(cheaperDiff)} cheaper than ${clubName}!).`
                            : `${openStore} myy tuotetta ILMAN jäsenyyttä hintaan ${formatEur(lowestNonClubPrice)} (${formatEur(cheaperDiff)} halvemmalla kuin ${clubName}!).`)
                        : (lang === 'en'
                            ? `${openStore} matches ${formatEur(lowestNonClubPrice)} without any loyalty card ("Normal ${formatEur(normalPrice)}" is inflated).`
                            : `${openStore} myy samaan hintaan ${formatEur(lowestNonClubPrice)} ilman klubikorttia ("Norm. ${formatEur(normalPrice)}" on korotettu vertailuhinta).`),
                    realSavingsEur: realSavingsVsMarket,
                    savingsEur: realSavingsVsMarket
                };
            }

            // 2. Inflated Reference Price: Club price beats market slightly, but advertised "Normal" price is >8% above open market
            if (normalInflationPct >= 8.5) {
                return {
                    tier: 'inflated_anchor',
                    icon: '⚠️',
                    isAuthentic: false,
                    badge: lang === 'en' ? 'INFLATED NORMAL PRICE' : 'KOROTETTU NORMAALIHINTA',
                    summary: lang === 'en'
                        ? `Advertised -${formatEur(advertisedSaveEur, 0)} off "${formatEur(normalPrice)}", but true savings vs. ${openStore} (${formatEur(lowestNonClubPrice)}) is -${formatEur(realSavingsVsMarket)}.`
                        : `Mainostettu etu -${formatEur(advertisedSaveEur, 0)}, mutta todellinen säästö vs. ${openStore} (${formatEur(lowestNonClubPrice)}) on -${formatEur(realSavingsVsMarket)}.`,
                    realSavingsEur: realSavingsVsMarket,
                    savingsEur: realSavingsVsMarket
                };
            }

            // 3. True Market-Low / All-Time-Low Club Deal
            const isAtOrBelowAtl = historyAtlPrice && clubPrice <= historyAtlPrice * 1.02;
            if (isAtOrBelowAtl && (realSavingsVsMarket >= 5 || (realSavingsVsMarket / lowestNonClubPrice) >= 0.03)) {
                return {
                    tier: 'true_atl',
                    icon: '🏆',
                    isAuthentic: true,
                    badge: lang === 'en' ? 'TRUE CLUB MARKET LOW' : 'AITO KLUBIPOHJA',
                    summary: lang === 'en'
                        ? `Genuine member low! Saves -${formatEur(realSavingsVsMarket)} vs. best non-club store (${openStore} ${formatEur(lowestNonClubPrice)}).`
                        : `Aidosti markkinoiden halvin! Todellinen klubisäästö -${formatEur(realSavingsVsMarket)} vs. ${openStore} (${formatEur(lowestNonClubPrice)}).`,
                    realSavingsEur: realSavingsVsMarket,
                    savingsEur: realSavingsVsMarket
                };
            }

            // 4. Genuine Club Discount
            return {
                tier: 'genuine',
                icon: '✓',
                isAuthentic: true,
                badge: lang === 'en' ? 'GENUINE CLUB SAVING' : 'AITO KLUBIETU',
                summary: lang === 'en'
                    ? `Saves -${formatEur(realSavingsVsMarket)} below best non-club store (${openStore} ${formatEur(lowestNonClubPrice)}).`
                    : `Säästää aidosti -${formatEur(realSavingsVsMarket)} verrattuna halvimpaan ei-klubikauppaan (${openStore} ${formatEur(lowestNonClubPrice)}).`,
                realSavingsEur: realSavingsVsMarket,
                savingsEur: realSavingsVsMarket
            };
        }

        if (Number.isFinite(historyAtlPrice) && historyAtlPrice > 0 && clubPrice <= historyAtlPrice * 1.02) {
            return {
                tier: 'true_atl',
                icon: '🏆',
                isAuthentic: true,
                badge: lang === 'en' ? 'MATCHES ALL-TIME LOW' : 'SIVUAA HINTAPOHJAA',
                summary: lang === 'en'
                    ? `${clubName} price matches historical All-Time Low (${formatEur(historyAtlPrice)}).`
                    : `${clubName}-hinta on tuotteen historiallisella pohjatasolla (${formatEur(historyAtlPrice)}).`,
                realSavingsEur: advertisedSaveEur,
                savingsEur: advertisedSaveEur
            };
        }
        return null;
    }

    const FINNISH_SEASONAL_SALE_EVENTS = [
        { id: 'tammiale', month: 1, day: 2, durationDays: 16, avgDropPct: 12, fi: 'Tammiale', en: 'January Clearance (Tammiale)' },
        { id: 'kevat_hp', month: 4, day: 2, durationDays: 6, avgDropPct: 10, fi: 'Kevään Hullut Päivät', en: 'Spring Hullut Päivät' },
        { id: 'kesa_ale', month: 6, day: 22, durationDays: 14, avgDropPct: 13, fi: 'Juhannus- & Kesäale', en: 'Midsummer & Summer Sale' },
        { id: 'back_to_school', month: 8, day: 10, durationDays: 14, avgDropPct: 9, fi: 'Back to School -kampanjat', en: 'Back to School Deals' },
        { id: 'syksy_hp', month: 10, day: 1, durationDays: 6, avgDropPct: 10, fi: 'Syksyn Hullut Päivät', en: 'Autumn Hullut Päivät' },
        { id: 'singles_day', month: 11, day: 11, durationDays: 2, avgDropPct: 11, fi: "Singles' Day (11.11.)", en: "Singles' Day (11.11)" },
        { id: 'black_friday', month: 11, day: 22, durationDays: 9, avgDropPct: 16, fi: 'Black Week & Black Friday', en: 'Black Week & Black Friday' },
        { id: 'valipaiva', month: 12, day: 25, durationDays: 7, avgDropPct: 14, fi: 'Joulun Välipäiväale', en: 'Post-Christmas Boxing Sale' }
    ];

    function getUpcomingFinnishSaleEvent(nowDate = new Date()) {
        const nowMs = nowDate.getTime();
        const year = nowDate.getFullYear();
        let bestUpcoming = null;

        for (const yr of [year, year + 1]) {
            for (const ev of FINNISH_SEASONAL_SALE_EVENTS) {
                const startMs = new Date(yr, ev.month - 1, ev.day, 0, 0, 0).getTime();
                const endMs = startMs + ev.durationDays * 86400000;
                if (nowMs >= startMs && nowMs <= endMs) {
                    return {
                        ...ev,
                        isActiveNow: true,
                        daysUntil: 0,
                        daysRemaining: Math.max(1, Math.ceil((endMs - nowMs) / 86400000))
                    };
                }
                if (startMs > nowMs) {
                    const daysUntil = Math.ceil((startMs - nowMs) / 86400000);
                    if (!bestUpcoming || daysUntil < bestUpcoming.daysUntil) {
                        bestUpcoming = {
                            ...ev,
                            isActiveNow: false,
                            daysUntil,
                            daysRemaining: ev.durationDays
                        };
                    }
                }
            }
        }
        return bestUpcoming;
    }

    // Holt-Winters Triple Exponential Smoothing Model for seasonal retail price forecasting
    // Captures underlying smoothed baseline level (L), trend momentum (b), and cyclic seasonal drop factors (s)
    function calculateHoltWintersForecast(prices, seasonalPeriod = 4, alpha = 0.25, beta = 0.15, gamma = 0.35, forecastHorizon = 1) {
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

    function computePredictivePriceAnalytics(history, currentBestPrice, lang = 'fi', nowDate = new Date()) {
        const pts = history?.points;
        if (!Array.isArray(pts) || pts.length < 3) return null;

        const prices = pts.map(p => p.price).filter(v => Number.isFinite(v) && v > 0);
        if (prices.length < 3) return null;

        const effectiveCurrent = Number.isFinite(currentBestPrice) && currentBestPrice > 0
            ? currentBestPrice
            : prices[prices.length - 1];
        const atlPrice = Math.min(...prices, effectiveCurrent);
        const athPrice = Math.max(...prices, effectiveCurrent);
        const avgPrice = prices.reduce((acc, v) => acc + v, 0) / prices.length;
        const span = Math.max(1, athPrice - atlPrice);
        const rangePositionPct = Math.round(((effectiveCurrent - atlPrice) / span) * 100);
        const pctAboveAtl = ((effectiveCurrent - atlPrice) / atlPrice) * 100;

        // Run Holt-Winters triple exponential smoothing with fallback to linear regression
        const hw = calculateHoltWintersForecast(prices);

        const recent = prices.slice(-6);
        const n = recent.length;
        let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
        for (let i = 0; i < n; i++) {
            sumX += i;
            sumY += recent[i];
            sumXY += i * recent[i];
            sumXX += i * i;
        }
        const denom = (n * sumXX - sumX * sumX) || 1;
        const slopePerStep = (n * sumXY - sumX * sumY) / denom;
        const recentMean = sumY / n;
        const linTrendPct = recentMean > 0 ? ((slopePerStep * (n - 1)) / recentMean) * 100 : 0;
        const trendPct = hw ? hw.trendPct : linTrendPct;
        const trendDir = hw ? hw.trendDir : (trendPct <= -2.2 ? 'falling' : (trendPct >= 2.2 ? 'rising' : 'stable'));
        const trendLabel = lang === 'en'
            ? (trendDir === 'falling' ? '📉 Falling trend' : (trendDir === 'rising' ? '📈 Rising trend' : '➡️ Stable trend'))
            : (trendDir === 'falling' ? '📉 Laskeva trendi' : (trendDir === 'rising' ? '📈 Nouseva trendi' : '➡️ Vakaa trendi'));

        const saleEvent = getUpcomingFinnishSaleEvent(nowDate);
        const saleName = saleEvent ? (lang === 'en' ? saleEvent.en : saleEvent.fi) : '';

        // 1. At or within 3% / 4 € of All-Time Low -> Strong BUY NOW signal
        if (pctAboveAtl <= 3.0 || (effectiveCurrent - atlPrice) <= 4.0) {
            return {
                action: 'buy_now',
                icon: '🟢',
                badge: lang === 'en' ? 'BUY NOW • AT HISTORICAL LOW' : 'OSTA NYT • LÄHELLÄ HINTAPOHJAA',
                headline: saleEvent?.isActiveNow
                    ? (lang === 'en'
                        ? `${saleName} is live and this item is within ${pctAboveAtl.toFixed(1)}% of its All-Time Low (${formatEur(atlPrice)}).`
                        : `${saleName} on käynnissä ja hinta on vain +${pctAboveAtl.toFixed(1)}% kaikkien aikojen pohjasta (${formatEur(atlPrice)}).`)
                    : (lang === 'en'
                        ? `Trading at the bottom ${Math.max(1, rangePositionPct)}% of its historical range (ATL ${formatEur(atlPrice)}, Avg ${formatEur(avgPrice, 0)}).`
                        : `Hinta on historiallisen vaihteluvälin pohjalla (ATL ${formatEur(atlPrice)}, keskihinta ${formatEur(avgPrice, 0)}).`),
                trendDir,
                trendLabel,
                atlPrice,
                athPrice,
                avgPrice,
                rangePositionPct,
                pctAboveAtl,
                saleEvent
            };
        }

        // 2. Upcoming Finnish seasonal sale within <= 30 days & item is > 6.5% above ATL -> WAIT X DAYS
        if (saleEvent && !saleEvent.isActiveNow && saleEvent.daysUntil <= 30 && pctAboveAtl > 6.5) {
            const estSaleTarget = Math.max(atlPrice, Math.round(effectiveCurrent * (1 - (saleEvent.avgDropPct * 0.75) / 100)));
            const waitLabel = saleEvent.daysUntil <= 7
                ? (lang === 'en' ? `WAIT ${saleEvent.daysUntil} DAYS` : `ODOTA ${saleEvent.daysUntil} PV`)
                : (lang === 'en' ? `WAIT ~${Math.ceil(saleEvent.daysUntil / 7)} WK` : `ODOTA ~${Math.ceil(saleEvent.daysUntil / 7)} VK`);
            return {
                action: 'wait_sale',
                icon: '⏳',
                badge: `${waitLabel} • ${saleName.toUpperCase()}`,
                headline: lang === 'en'
                    ? `${saleName} starts in ${saleEvent.daysUntil}d (typical category drop ~${saleEvent.avgDropPct}%). Est. target: ~${formatEur(estSaleTarget, 0)} (ATL ${formatEur(atlPrice)}).`
                    : `${saleName} alkaa ${saleEvent.daysUntil} pv kuluttua (tyypillinen ale ~${saleEvent.avgDropPct}%). Arvioitu kampanjataso: ~${formatEur(estSaleTarget, 0)} (ATL ${formatEur(atlPrice)}).`,
                trendDir,
                trendLabel,
                atlPrice,
                athPrice,
                avgPrice,
                rangePositionPct,
                pctAboveAtl,
                estSaleTarget,
                saleEvent
            };
        }

        // 3. Elevated above historical average & >= 15% above ATL -> WAIT FOR DIP
        if (pctAboveAtl >= 15 && rangePositionPct >= 62 && span >= 12) {
            return {
                action: 'wait_dip',
                icon: '⏳',
                badge: lang === 'en' ? 'WAIT FOR DIP • ABOVE NORMAL' : 'ODOTA TARJOUSTA • YLI KESKIHINNAN',
                headline: lang === 'en'
                    ? `Currently +${pctAboveAtl.toFixed(0)}% above ATL (${formatEur(atlPrice)}) and above historical average (${formatEur(avgPrice, 0)}). Add to Watchlist.`
                    : `Nyt +${pctAboveAtl.toFixed(0)}% yli pohjahinnan (${formatEur(atlPrice)}) ja yli keskihinnan (${formatEur(avgPrice, 0)}). Lisää seurantalistaan.`,
                trendDir,
                trendLabel,
                atlPrice,
                athPrice,
                avgPrice,
                rangePositionPct,
                pctAboveAtl,
                saleEvent
            };
        }

        // 4. Fair / Stable Mid-Range Price
        return {
            action: 'fair_buy',
            icon: '🔮',
            badge: lang === 'en' ? 'FAIR TIMING • NORMAL LEVEL' : 'NORMAALI HINTATASO',
            headline: lang === 'en'
                ? `Trading near historical average (${formatEur(avgPrice, 0)}, ATL ${formatEur(atlPrice)}).${saleEvent && !saleEvent.isActiveNow && saleEvent.daysUntil <= 45 ? ` Next major sale: ${saleName} in ${saleEvent.daysUntil}d.` : ''}`
                : `Hinta on lähellä historiallista keskitasoa (${formatEur(avgPrice, 0)}, ATL ${formatEur(atlPrice)}).${saleEvent && !saleEvent.isActiveNow && saleEvent.daysUntil <= 45 ? ` Seuraava alekausi: ${saleName} (${saleEvent.daysUntil} pv).` : ''}`,
            trendDir,
            trendLabel,
            atlPrice,
            athPrice,
            avgPrice,
            rangePositionPct,
            pctAboveAtl,
            saleEvent
        };
    }

    // =========================================================================
    // FILTERED OFFERS & VERDICT EVALUATION (WITH CLUB OFFER & STORE DEDUP SUPPORT)
    // =========================================================================
    function getFilteredOffersAndLowest(marketProduct, includeShipping, inStockOnly, productInfo = null) {
        if (!marketProduct) {
            return { offers: [], totalOfferCount: 0, lowestPrice: null, cheapestOffer: null, lowestNonClubPrice: null, lowestNonClubOffer: null, currentStoreComparablePrice: null };
        }

        const currentStoreObj = detectCurrentStore();
        const currentStoreId = normalizeStoreIdentity(currentStoreObj.name);
        const pageClub = productInfo?.clubOffer || null;

        // Guard against mis-mapped store feed rows, B-stock/demo/outlet offers, and single-store price glitches inside Hinta.fi
        let rawOffersList = Array.isArray(marketProduct.offers) ? marketProduct.offers : [];
        const targetSpecRef = productInfo?.enrichedTargetName || productInfo?.name || '';
        const targetIsRefurb = targetSpecRef
            ? extractStructuredSpecs(targetSpecRef).isRefurb
            : false;

        if (!productInfo?.isUsedSite && rawOffersList.length > 1) {
            // 1. Exclude B-stock / Demo / Customer Return / Outlet rows from brand-new store comparisons when clean new offers exist
            if (!targetIsRefurb) {
                const offerBStockRx = /\b(?:esittelylaite|esittelykone|esittelykappale|esittelytuote|asiakaspalautus|palautustuote|demolaite|demokone|demo-?tuote|demo\b|outlet|b-stock|b-grade|käytetty|kunnostettu|tehdaskunnostettu|refurbished|remanufactured|open[\s-]?box|grade\s*[abc]|kuntoluokka)\b/i;
                const nonBStock = rawOffersList.filter(o => {
                    const rowMeta = `${o.productTitle || ''} ${o.stockLabel || ''}`.trim();
                    return !rowMeta || !offerBStockRx.test(rowMeta);
                });
                if (nonBStock.length > 0) {
                    rawOffersList = nonBStock;
                }
            }

            // 2. Filter mis-mapped store rows against enriched page spec context (e.g. SO-DIMM vs UDIMM or 128GB vs 256GB row inside Hinta.fi)
            if (targetSpecRef && rawOffersList.length > 1) {
                const specFiltered = rawOffersList.filter(o => {
                    const rowTitle = (o.productTitle || '').trim();
                    if (!rowTitle || rowTitle.split(/\s+/).length < 3) return true;
                    return !evaluateSpecCompatibility(targetSpecRef, rowTitle).hasHardConflict;
                });
                if (specFiltered.length > 0) {
                    rawOffersList = specFiltered;
                }
            }

            // 3. Single-store feed glitch outlier guard (e.g. a €15 accessory/decimal-typo feed row mis-grouped into a €400 monitor table)
            if (rawOffersList.length >= 3) {
                const sortedPrices = rawOffersList
                    .map(o => o.price)
                    .filter(p => Number.isFinite(p) && p > 0)
                    .sort((a, b) => a - b);
                if (sortedPrices.length >= 3) {
                    const medPrice = sortedPrices[Math.floor(sortedPrices.length / 2)];
                    if (medPrice >= 40) {
                        const glitchFree = rawOffersList.filter(o =>
                            !(Number.isFinite(o.price) && o.price < medPrice * 0.35 && (medPrice - o.price) >= 15)
                        );
                        if (glitchFree.length > 0) {
                            rawOffersList = glitchFree;
                        }
                    }
                }
            }
        }

        // Deduplicate stores by canonical store identity (keeping lowest price per store)
        const dedupedByStore = new Map();
        for (const rawOffer of rawOffersList) {
            const clone = { ...rawOffer };
            const storeId = normalizeStoreIdentity(clone.store);
            if (
                pageClub &&
                !productInfo?.isUsedSite &&
                storeId && currentStoreId &&
                (storeId === currentStoreId || storeId.includes(currentStoreId) || currentStoreId.includes(storeId)) &&
                Math.abs(clone.price - pageClub.clubPrice) <= 2.0
            ) {
                clone.isClubOffer = true;
                clone.clubLabel = pageClub.clubLabel || 'KLUBI';
                clone.normalPrice = pageClub.normalPrice || null;
            }
            if (!storeId) {
                dedupedByStore.set(`raw_${ dedupedByStore.size }`, clone);
                continue;
            }
            const prev = dedupedByStore.get(storeId);
            if (!prev || clone.price < prev.price) {
                dedupedByStore.set(storeId, clone);
            }
        }

        let offers = Array.from(dedupedByStore.values());

        // If the current retail store (e.g. Prisma, Bauhaus, Jula, Puuilo, Motonet, K-Rauta, XXL) is not indexed yet,
        // inject the current page's live price into the offers list so it appears in "Uutena kaupoissa"
        const hasCurrentStoreInOffers = Boolean(
            currentStoreId && offers.some(o => {
                const sid = normalizeStoreIdentity(o.store);
                return sid === currentStoreId || (sid && (sid.includes(currentStoreId) || currentStoreId.includes(sid)));
            })
        );

        if (
            productInfo &&
            !productInfo.isUsedSite &&
            !currentStoreObj.match.includes('hinta.fi') &&
            !currentStoreObj.match.includes('hintaseuranta.fi') &&
            Number.isFinite(productInfo.currentPrice) &&
            productInfo.currentPrice > 0 &&
            !hasCurrentStoreInOffers
        ) {
            offers.push({
                store: currentStoreObj.name,
                price: productInfo.currentPrice,
                totalPrice: productInfo.currentPrice,
                deliveryFee: 0,
                url: location.href,
                stockStatus: 'instock',
                stockLabel: productInfo.name || '',
                isClubOffer: Boolean(pageClub),
                clubLabel: pageClub?.clubLabel || null,
                normalPrice: pageClub?.normalPrice || null
            });
        }

        const totalOfferCount = offers.length;
        if (inStockOnly) {
            offers = offers.filter(o => o.stockStatus === 'instock');
        }

        offers.sort((a, b) => {
            const pa = includeShipping ? (a.totalPrice || a.price) : a.price;
            const pb = includeShipping ? (b.totalPrice || b.price) : b.price;
            return pa - pb;
        });

        const cheapestOffer = offers[0] || null;
        const lowestPrice = cheapestOffer
            ? (includeShipping ? (cheapestOffer.totalPrice || cheapestOffer.price) : cheapestOffer.price)
            : (inStockOnly && totalOfferCount > 0
                ? null
                : (includeShipping ? marketProduct.lowestDelivered : marketProduct.lowestPrice));

        // Fair shipping comparison: if +Shipping is toggled and current store's shipping fee is known, include it on currentStoreComparablePrice
        let currentStoreComparablePrice = productInfo?.currentPrice || null;
        if (includeShipping && currentStoreComparablePrice && !productInfo?.isUsedSite && currentStoreId) {
            const matchingStoreOffer = offers.find(o => {
                const sid = normalizeStoreIdentity(o.store);
                return sid === currentStoreId || (sid && (sid.includes(currentStoreId) || currentStoreId.includes(sid)));
            });
            if (matchingStoreOffer && matchingStoreOffer.deliveryFee > 0 && Math.abs(matchingStoreOffer.price - currentStoreComparablePrice) <= 1.5) {
                currentStoreComparablePrice = Number((currentStoreComparablePrice + matchingStoreOffer.deliveryFee).toFixed(2));
            }
        }

        const nonClubOffers = offers.filter(o => !o.isClubOffer);
        const lowestNonClubOffer = nonClubOffers[0] || null;
        const lowestNonClubPrice = lowestNonClubOffer
            ? (includeShipping ? (lowestNonClubOffer.totalPrice || lowestNonClubOffer.price) : lowestNonClubOffer.price)
            : null;

        return { offers, totalOfferCount, lowestPrice, cheapestOffer, lowestNonClubPrice, lowestNonClubOffer, currentStoreComparablePrice };
    }

    function evaluatePriceVerdict(currentPrice, marketLowest, lang = detectLanguage(), isUsedSite = false, clubOffer = null, lowestNonClubPrice = null, lowestNonClubStore = null, productInfo = null, toriStats = null) {
        if (clubOffer && typeof clubOffer === 'object' && (clubOffer.bundleData || clubOffer.name || clubOffer.category)) {
            productInfo = clubOffer;
            clubOffer = productInfo.clubOffer || null;
        }
        const themes = getStatusThemes(lang, isUsedSite);
        const t = I18N[lang] || I18N.fi;

        // Check if item is a Component Bundle or Prebuilt PC
        if (productInfo?.bundleData) {
            const bData = productInfo.bundleData;
            const diyTotal = bData.marketDiyTotal;
            const storeStandalone = bData.officialStandaloneTotal || bData.computedStandaloneTotal || bData.storeSeparateTotal;
            const refTotal = diyTotal || storeStandalone;
            const isMarketDiy = Boolean(diyTotal);

            if (refTotal && currentPrice) {
                const diffEur = currentPrice - refTotal;
                const diffPct = (diffEur / refTotal) * 100;
                if (diffEur <= -2.0) {
                    const saveEur = Math.abs(diffEur);
                    return {
                        theme: {
                            ...themes.green,
                            icon: '🔥',
                            label: lang === 'en'
                                ? `BUNDLE SAVINGS (-${formatEur(saveEur, 0)} / ${diffPct.toFixed(1)}%)`
                                : `TUOTEPAKETIN SÄÄSTÖ (-${formatEur(saveEur, 0)} / ${diffPct.toFixed(1)}%)`,
                            sublabel: isMarketDiy
                                ? (lang === 'en'
                                    ? `Cheaper than buying cheapest parts across stores (${formatEur(refTotal)})`
                                    : `Edullisempi kuin osat markkinoiden halvimmista kaupoista (${formatEur(refTotal)})`)
                                : (lang === 'en'
                                    ? `Cheaper than buying parts separately (${formatEur(refTotal)})`
                                    : `Edullisempi kuin osat erikseen tässä kaupassa (${formatEur(refTotal)})`)
                        },
                        diffEur,
                        diffPct,
                        isBundleVerdict: true,
                        standaloneTotal: refTotal,
                        isMarketDiy
                    };
                } else if (diffEur >= 2.0) {
                    return {
                        theme: {
                            ...themes.red,
                            icon: '⚠️',
                            label: lang === 'en'
                                ? (isMarketDiy ? `DIY CHEAPER ACROSS STORES (+${formatEur(diffEur, 0)} / +${diffPct.toFixed(1)}%)` : `PARTS CHEAPER SEPARATELY (+${formatEur(diffEur, 0)} / +${diffPct.toFixed(1)}%)`)
                                : (isMarketDiy ? `ERIKSEEN HALVEMPI KILPAILIJOILTA (+${formatEur(diffEur, 0)} / +${diffPct.toFixed(1)}%)` : `ERIKSEEN OSTETTUNA HALVEMPI (+${formatEur(diffEur, 0)} / +${diffPct.toFixed(1)}%)`),
                            sublabel: isMarketDiy
                                ? (lang === 'en'
                                    ? `Buying parts from cheapest stores saves ${formatEur(diffEur)} (DIY total: ${formatEur(refTotal)})`
                                    : `Ostamalla osat eri kaupoista säästät ${formatEur(diffEur)} (Halvin DIY: ${formatEur(refTotal)})`)
                                : (lang === 'en'
                                    ? `Parts cost less if purchased separately (${formatEur(refTotal)})`
                                    : `Osat maksavat vähemmän erikseen ostettuna (${formatEur(refTotal)})`)
                        },
                        diffEur,
                        diffPct,
                        isBundleVerdict: true,
                        standaloneTotal: refTotal,
                        isMarketDiy
                    };
                } else {
                    return {
                        theme: {
                            ...themes.yellow,
                            icon: '⚖️',
                            label: lang === 'en' ? 'SAME PRICE AS SEPARATE PARTS' : 'SAMA HINTA KUIN ERIKSEEN',
                            sublabel: isMarketDiy
                                ? (lang === 'en' ? `Matches market DIY parts total (${formatEur(refTotal)})` : `Vastaa osien hintaa erikseen markkinoilta (${formatEur(refTotal)})`)
                                : (lang === 'en' ? `Bundle price equals parts purchased separately (${formatEur(refTotal)})` : `Paketin hinta vastaa osien summaa erikseen ostettuna (${formatEur(refTotal)})`)
                        },
                        diffEur,
                        diffPct,
                        isBundleVerdict: true,
                        standaloneTotal: refTotal,
                        isMarketDiy
                    };
                }
            } else if (bData.isPcBuild) {
                return {
                    theme: {
                        ...themes.neutral,
                        icon: '🖥️',
                        label: lang === 'en' ? `PC BUILD (${bData.components.length} COMPONENTS)` : `PELITIETOKONE (${bData.components.length} OSAA)`,
                        sublabel: lang === 'en'
                            ? 'Explore component specifications and compare DIY standalone pricing below'
                            : 'Tutki kokoonpanon komponentteja ja vertaa erikseen ostamiseen alta'
                    },
                    diffEur: null,
                    diffPct: null,
                    isBundleVerdict: true,
                    isPcBuildVerdict: true
                };
            }
        }

        // If brand-new marketLowest is unavailable, check Tori.fi median (for used furniture/items) or Unit Price (€/kg, €/l for groceries)
        if (!currentPrice || !marketLowest) {
            if (currentPrice && isUsedSite && toriStats?.medianPrice) {
                const diffEur = currentPrice - toriStats.medianPrice;
                const diffPct = (diffEur / toriStats.medianPrice) * 100;
                const baseTheme = diffPct <= -12 ? themes.green : (diffPct <= 10 ? themes.yellow : themes.red);
                return {
                    theme: {
                        ...baseTheme,
                        sublabel: lang === 'en'
                            ? `Compared to used median (${formatEur(toriStats.medianPrice, 0)})`
                            : `Verrattuna käytettyjen mediaaniin (${formatEur(toriStats.medianPrice, 0)})`
                    },
                    diffEur,
                    diffPct,
                    isUsedSite: true,
                    comparedToMedian: true,
                    medianPrice: toriStats.medianPrice
                };
            }
            if (productInfo?.unitPriceInfo) {
                const u = productInfo.unitPriceInfo;
                return {
                    theme: {
                        ...themes.neutral,
                        icon: '⚖️',
                        label: lang === 'en' ? `UNIT PRICE: ${u.formatted}` : `YKSIKKÖHINTA: ${u.formatted}`,
                        sublabel: lang === 'en'
                            ? `Calculated from package (${u.quantityStr || 'unit'}) • Compare groceries below`
                            : `Laskettu pakkauskoosta (${u.quantityStr || 'yksikkö'}) • Vertaa ruokakauppoja alta`
                    },
                    diffEur: null,
                    diffPct: null,
                    isUsedSite: false,
                    isUnitPriceVerdict: true
                };
            }
            if (currentPrice && !isUsedSite && toriStats?.minPrice) {
                const savePct = Math.round(((currentPrice - toriStats.minPrice) / currentPrice) * 100);
                return {
                    theme: {
                        ...themes.neutral,
                        icon: '♻️',
                        label: lang === 'en'
                            ? `USED ON TORI.FI FROM ${formatEur(toriStats.minPrice, 0)}`
                            : `TORISSA KÄYTETTYNÄ ALK. ${formatEur(toriStats.minPrice, 0)}`,
                        sublabel: savePct > 5
                            ? (lang === 'en'
                                ? `Save up to ${savePct}% used on Tori.fi (Median: ${formatEur(toriStats.medianPrice, 0)})`
                                : `Säästä jopa ${savePct}% käytettynä Torista (Mediaani: ${formatEur(toriStats.medianPrice, 0)})`)
                            : (lang === 'en'
                                ? `Tori.fi median price: ${formatEur(toriStats.medianPrice, 0)}`
                                : `Tori.fi mediaanihinta: ${formatEur(toriStats.medianPrice, 0)}`)
                    },
                    diffEur: null,
                    diffPct: null,
                    isUsedSite: false
                };
            }
            return {
                theme: themes.neutral,
                diffEur: null,
                diffPct: null,
                isUsedSite
            };
        }

        const diffEur = currentPrice - marketLowest;
        const diffPct = (diffEur / marketLowest) * 100;

        if (isUsedSite) {
            const discountPct = -diffPct;
            if (discountPct >= CONFIG.usedCheapDiscountPct) {
                return { theme: themes.green, diffEur, diffPct, isUsedSite: true };
            }
            if (discountPct >= CONFIG.usedOkDiscountPct) {
                return { theme: themes.yellow, diffEur, diffPct, isUsedSite: true };
            }
            return { theme: themes.red, diffEur, diffPct, isUsedSite: true };
        }

        // Special Club / Loyalty Deal Verdict (only awarded when club price genuinely beats open non-club competitors!)
        if (clubOffer && clubOffer.clubPrice && clubOffer.normalPrice && clubOffer.normalPrice > clubOffer.clubPrice + 1) {
            const clubDiffEur = clubOffer.clubPrice - marketLowest;
            const clubDiffPct = (clubDiffEur / marketLowest) * 100;
            const genuinelyBeatsNonClub = !lowestNonClubPrice || clubOffer.clubPrice < lowestNonClubPrice - 0.50;
            if (genuinelyBeatsNonClub && (clubDiffEur <= CONFIG.cheapMaxEur || clubDiffPct <= CONFIG.okMaxPct)) {
                const clubTheme = {
                    ...themes.club,
                    label: t.clubBadgeLabel(clubOffer.clubLabel),
                    sublabel: t.clubCheapestSub(
                        formatEur(clubOffer.normalPrice),
                        lowestNonClubPrice ? formatEur(lowestNonClubPrice) : null,
                        lowestNonClubStore || 'Hinta.fi'
                    )
                };
                return {
                    theme: clubTheme,
                    diffEur: clubDiffEur,
                    diffPct: clubDiffPct,
                    isUsedSite: false,
                    isClubVerdict: true,
                    clubOffer
                };
            }
        }

        if (diffEur <= CONFIG.cheapMaxEur || diffPct <= CONFIG.cheapMaxPct) {
            return { theme: themes.green, diffEur, diffPct, isUsedSite: false };
        }

        if (diffPct <= CONFIG.okMaxPct) {
            return { theme: themes.yellow, diffEur, diffPct, isUsedSite: false };
        }

        return { theme: themes.red, diffEur, diffPct, isUsedSite: false };
    }

    // =========================================================================
    // ZERO-CLS ON-PAGE PRICE BADGE & GEOMETRY-GUARDED ANCHORING
    // =========================================================================
    function styleBadgeLinkElement(badge, text, theme, href, isPlaceholder = false) {
        badge.href = href || '#';
        badge._htTheme = theme;
        const isLightPage = detectPageIsLightTheme();
        const badgeBg = isLightPage
            ? 'rgba(255, 255, 255, 0.94)'
            : 'rgba(13, 17, 26, 0.94)';
        const badgeTextCol = isLightPage
            ? (theme.id === 'green' ? '#047857' : (theme.id === 'yellow' ? '#b45309' : (theme.id === 'red' ? '#b91c1c' : (theme.id === 'club' ? '#7e22ce' : '#4338ca'))))
            : theme.textBright;
        const badgeShadow = isPlaceholder
            ? 'none'
            : (isLightPage
                ? '0 2px 8px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)'
                : '0 4px 14px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.08)');
        badge._htBaseShadow = badgeShadow;
        badge.style.cssText = `
            display: inline-flex !important;
            align-items: center !important;
            gap: 6px !important;
            margin: 0 !important;
            padding: 4px 11px 4px 8px !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            border-radius: 999px !important;
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, Roboto, sans-serif !important;
            font-size: 11.5px !important;
            font-weight: 600 !important;
            line-height: 1.3 !important;
            letter-spacing: -0.005em !important;
            font-variant-numeric: tabular-nums !important;
            color: ${badgeTextCol} !important;
            background: ${badgeBg} !important;
            background-image: linear-gradient(135deg, ${theme.bgSoft}, ${badgeBg}) !important;
            backdrop-filter: blur(12px) saturate(160%) !important;
            -webkit-backdrop-filter: blur(12px) saturate(160%) !important;
            border: 1px solid ${theme.border} !important;
            box-shadow: ${badgeShadow} !important;
            opacity: ${isPlaceholder ? '0.72' : '1'} !important;
            pointer-events: ${isPlaceholder ? 'none' : 'auto'} !important;
            text-decoration: none !important;
            vertical-align: middle !important;
            cursor: ${isPlaceholder ? 'default' : 'pointer'} !important;
            white-space: normal !important;
            word-break: break-word !important;
            transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.16s ease, opacity 0.2s ease, border-color 0.2s ease !important;
        `;
        badge.textContent = '';
        const dot = document.createElement('span');
        dot.style.cssText = `width: 7px !important; height: 7px !important; border-radius: 50% !important; background: ${theme.color} !important; flex-shrink: 0 !important; display: inline-block !important; box-shadow: 0 0 6px ${theme.color} !important;`;
        const label = document.createElement('span');
        label.textContent = String(text || '').replace(/^[✓●⚠◈👑⚖️]\s*/, '');
        badge.appendChild(dot);
        badge.appendChild(label);

        if (!badge._htHoverBound) {
            badge._htHoverBound = true;
            badge.addEventListener('mouseenter', () => {
                badge.style.setProperty('transform', 'translateY(-1px)', 'important');
                badge.style.setProperty('box-shadow', isLightPage
                    ? '0 6px 16px rgba(15, 23, 42, 0.12)'
                    : '0 6px 18px rgba(0, 0, 0, 0.5)', 'important');
            });
            badge.addEventListener('mouseleave', () => {
                badge.style.setProperty('transform', 'none', 'important');
                badge.style.setProperty('box-shadow', badge._htBaseShadow || 'none', 'important');
            });
            badge.addEventListener('click', (e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && activeSidebarInstance && activeSidebarInstance.isCollapsed) {
                    e.preventDefault();
                    activeSidebarInstance.toggleCollapse();
                }
            });
        }
    }

    function createInlineBadgeElement(text, theme, href, isPlaceholder = false) {
        const wrapper = document.createElement('div');
        wrapper.className = 'ufhpc-inline-price-badge-wrapper';
        wrapper.style.cssText = `
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            flex-basis: 100% !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: 27px !important;
            margin: 6px 0 8px 0 !important;
            padding: 0 !important;
            clear: both !important;
            contain: layout style !important;
            box-sizing: border-box !important;
            z-index: 10 !important;
        `;

        const badge = document.createElement('a');
        badge.className = 'ufhpc-inline-price-badge';
        badge.target = '_blank';
        badge.rel = 'noopener noreferrer';
        badge.title = 'HintaTutka - Avaa hintavertailu uuteen välilehteen';
        styleBadgeLinkElement(badge, text, theme, href, isPlaceholder);

        wrapper.appendChild(badge);
        return wrapper;
    }

    function parseCssRgba(colorStr) {
        const m = String(colorStr || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*[,/]\s*([0-9.]+))?\s*\)/i);
        if (!m) return null;
        return {
            r: Number(m[1]),
            g: Number(m[2]),
            b: Number(m[3]),
            a: m[4] !== undefined ? Number(m[4]) : 1
        };
    }

    function hasChromaticOrPaintedBannerBg(el) {
        if (!el || typeof window.getComputedStyle !== 'function') return false;
        let node = el;
        for (let i = 0; i < 4 && node && node !== document.body && node !== document.documentElement; i++) {
            try {
                const st = window.getComputedStyle(node);
                if (st) {
                    const bgImg = st.backgroundImage || '';
                    if (bgImg && bgImg !== 'none' && /gradient|url/i.test(bgImg)) return true;
                    const rgba = parseCssRgba(st.backgroundColor);
                    if (rgba && rgba.a >= 0.25) {
                        const chroma = Math.max(rgba.r, rgba.g, rgba.b) - Math.min(rgba.r, rgba.g, rgba.b);
                        if (chroma >= 45) return true;
                    }
                    const clip = st.clipPath || '';
                    if (clip && clip !== 'none') return true;
                    const tf = st.transform || '';
                    if (tf && tf !== 'none' && /skew|matrix\([^,]+,\s*-?0\.[1-9]/i.test(tf)) return true;
                }
            } catch (_) {}
            node = node.parentElement;
        }
        return false;
    }

    function findBestPriceAnchor(priceElement) {
        if (!priceElement || !priceElement.parentElement) return priceElement;

        // 0. Check hot-patchable remote selector overrides first (zero-reinstall resilience against redesigns)
        const currentStore = detectCurrentStore();
        const storeOverride = currentStore?.match ? remoteSelectorConfig?.storeOverrides?.[currentStore.match] : null;
        const dynamicAnchorSels = [
            ...(Array.isArray(storeOverride?.anchorSelectors) ? storeOverride.anchorSelectors : []),
            ...(Array.isArray(remoteSelectorConfig?.globalAnchorSelectors) ? remoteSelectorConfig.globalAnchorSelectors : [])
        ].filter(s => typeof s === 'string' && s.trim());

        let remoteAnchor = null;
        if (dynamicAnchorSels.length > 0) {
            try {
                const candRemote = priceElement.closest(dynamicAnchorSels.join(', '));
                if (candRemote && candRemote.parentElement && candRemote !== document.body && candRemote !== document.documentElement) {
                    remoteAnchor = candRemote;
                }
            } catch (_) {}
        }

        // 1. Look for known outer price container components across supported stores (outer wrappers before inner pwr-price)
        const knownOuterContainer = priceElement.closest(
            'pwr-product-price, ' +
            '[data-testid="price-container"], ' +
            '[data-testid*="price-container"], ' +
            '[data-test-id*="price-container"], ' +
            '[data-testid="item-sidebar-price-container"], ' +
            '[data-testid="item-price"], ' +
            '[class*="PriceWrapper"], ' +
            '[class*="ProductPrice"], ' +
            '[class*="Price-sc"], ' +
            '[class*="product-price-container"], ' +
            '[class*="product-price-wrapper"], ' +
            '[class*="product-box-price"], ' +
            '[class*="price-box"], ' +
            '[class*="campaign-price"], ' +
            '[class*="price-tag"], ' +
            '[class*="price-banner"], ' +
            '.price--pdp, ' +
            '[itemprop="offers"], ' +
            '#site-product-price'
        );
        const knownContainer = remoteAnchor || knownOuterContainer || priceElement.closest('pwr-price');

        let current = (knownContainer && knownContainer.parentElement && knownContainer !== document.body && knownContainer !== document.documentElement)
            ? knownContainer
            : priceElement;

        const isPowerStore = Boolean(currentStore?.match === 'power.fi');

        // 2. Geometry & CSS Heuristic: step up out of inline nodes, tight horizontal flex rows, clipped boxes,
        // and painted/skewed campaign banners (e.g. Power.fi red skewed "SÄÄSTÄ" price tag) so our badge never shifts the price inside a banner!
        for (let depth = 0; depth < 5; depth++) {
            const parent = current.parentElement;
            if (!parent || parent === document.body || parent === document.documentElement) break;

            const tag = (parent.tagName || '').toLowerCase();
            if (['main', 'section', 'article', 'form', 'body'].includes(tag)) break;

            const style = window.getComputedStyle(parent);
            const disp = style.display || '';
            const isRowFlex = disp.includes('flex') && (style.flexDirection || '').includes('row') && (style.flexWrap || '') === 'nowrap';
            const isInline = disp === 'inline' || disp === 'inline-block' || disp === 'inline-flex';
            const pRect = parent.getBoundingClientRect?.();
            const isCompactBox = !pRect || (pRect.height > 0 && pRect.height < 165 && (pRect.width === 0 || pRect.width < 680));
            const isTightClipped = (style.overflow === 'hidden' || style.overflowY === 'hidden') && pRect && pRect.height > 0 && pRect.height < 82;

            // Detect painted/skewed/clipped campaign price boxes (e.g. Power.fi red campaign banner with yellow SÄÄSTÄ ribbon)
            const bgRgba = parseCssRgba(style.backgroundColor);
            const hasChromaticBg = Boolean(bgRgba && bgRgba.a >= 0.25 && (Math.max(bgRgba.r, bgRgba.g, bgRgba.b) - Math.min(bgRgba.r, bgRgba.g, bgRgba.b)) >= 45);
            const hasBgGraphic = Boolean(style.backgroundImage && style.backgroundImage !== 'none' && /gradient|url/i.test(style.backgroundImage));
            const hasStyledShape = Boolean((style.clipPath && style.clipPath !== 'none') || (style.transform && style.transform !== 'none' && /skew|rotate|matrix\([^,]+,\s*-?0\.[1-9]/i.test(style.transform)));
            const isPaintedPromoBox = isCompactBox && (hasChromaticBg || hasBgGraphic || hasStyledShape);

            // On Power.fi, also step out of compact price/campaign/splash wrappers (often wrapping <pwr-price> + SÄÄSTÄ ribbon)
            const parentCls = String(parent.className || '');
            const isPowerCompactPriceWrap = isPowerStore && isCompactBox && (
                /price|campaign|splash|tag|badge|saving|discount|promo|offer/i.test(parentCls) ||
                /^pwr-/.test(tag) ||
                (style.position === 'relative' && pRect && pRect.height > 0 && pRect.height < 140)
            );

            if ((!knownContainer && (isRowFlex || isInline)) || isTightClipped || isPaintedPromoBox || isPowerCompactPriceWrap) {
                current = parent;
            } else {
                break;
            }
        }

        return current;
    }

    // Inserts badge and verifies bounding-box geometry so unknown CSS layouts never stretch horizontally
    function insertBadgeWithGeometryGuard(priceElement, wrapper) {
        let anchor = findBestPriceAnchor(priceElement);
        if (!anchor || !anchor.parentNode) return;

        const parentBeforeRect = anchor.parentElement?.getBoundingClientRect?.();
        const beforeWidth = parentBeforeRect ? parentBeforeRect.width : 0;

        if (hasChromaticOrPaintedBannerBg(priceElement) || detectCurrentStore()?.match === 'power.fi') {
            wrapper.style.setProperty('margin', '10px 0 6px 0', 'important');
        }
        anchor.insertAdjacentElement('afterend', wrapper);

        // Post-insert vertical overlap guard (e.g. Power.fi Black Week slanted campaign price banners)
        if (anchor.getBoundingClientRect && wrapper.getBoundingClientRect) {
            const aRect = anchor.getBoundingClientRect();
            const wRect = wrapper.getBoundingClientRect();
            if (aRect.height > 0 && wRect.height > 0 && wRect.top < aRect.bottom - 4 && anchor.parentElement && anchor.parentElement !== document.body) {
                const pTag = (anchor.parentElement.tagName || '').toLowerCase();
                if (!['main', 'section', 'article', 'form', 'body'].includes(pTag)) {
                    anchor.parentElement.insertAdjacentElement('afterend', wrapper);
                }
            }
        }

        // Self-checking post-insert geometry guard: if a narrow inline/grid container stretched horizontally, step up cleanly
        if (beforeWidth > 0 && beforeWidth < 285 && anchor.parentElement?.getBoundingClientRect) {
            const afterRect = anchor.parentElement.getBoundingClientRect();
            if (afterRect.width > beforeWidth + 28) {
                let fallbackAnchor = anchor.parentElement;
                for (let step = 0; step < 2; step++) {
                    if (!fallbackAnchor || !fallbackAnchor.parentElement) break;
                    const pTag = (fallbackAnchor.parentElement.tagName || '').toLowerCase();
                    if (['main', 'section', 'article', 'form', 'body'].includes(pTag)) break;
                    const pStyle = window.getComputedStyle(fallbackAnchor.parentElement);
                    if (!(pStyle.display || '').startsWith('inline')) break;
                    fallbackAnchor = fallbackAnchor.parentElement;
                }
                if (fallbackAnchor && fallbackAnchor.parentNode && fallbackAnchor !== document.body) {
                    fallbackAnchor.insertAdjacentElement('afterend', wrapper);
                }
            }
        }
    }

    // Pre-reserves the 27px inline badge slot immediately upon initial price detection to eliminate late CLS
    function reserveInlineBadgeSlot(priceElement, lang = detectLanguage()) {
        if (!priceElement || !priceElement.isConnected) return;
        if (document.querySelector('.ufhpc-inline-price-badge-wrapper')) return;

        const t = I18N[lang] || I18N.fi;
        const themes = getStatusThemes(lang, false);
        const placeholderText = `◈ ${t.checking || 'HintaTutka...'}`;
        const wrapper = createInlineBadgeElement(placeholderText, themes.neutral, '#', true);
        wrapper.setAttribute('data-ht-primary', '1');
        insertBadgeWithGeometryGuard(priceElement, wrapper);
    }

    function dismissReservedBadgeSmoothly() {
        document.querySelectorAll('.ufhpc-inline-price-badge-wrapper, .ufhpc-inline-price-badge').forEach((el) => {
            if (el.getAttribute?.('data-ht-dismissing') === '1') return;
            if (el.classList?.contains('ufhpc-inline-price-badge-wrapper')) {
                el.setAttribute('data-ht-dismissing', '1');
                el.style.setProperty('transition', 'opacity 0.18s ease, max-height 0.2s ease, min-height 0.2s ease, margin 0.2s ease', 'important');
                el.style.setProperty('overflow', 'hidden', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('min-height', '0px', 'important');
                el.style.setProperty('max-height', '0px', 'important');
                el.style.setProperty('margin', '0px', 'important');
                setTimeout(() => { if (el.isConnected) el.remove(); }, 210);
            } else {
                el.remove();
            }
        });
    }

    function applyOnPagePriceAnnotation(priceElement, verdict, marketProduct, lang = detectLanguage(), includeShipping = false, inStockOnly = false, productInfo = null) {
        if (!priceElement || !priceElement.isConnected || !verdict) {
            dismissReservedBadgeSmoothly();
            return;
        }

        const updateOrInsertSingleBadge = (text, themeObj, hrefUrl) => {
            const existingPrimary = document.querySelector('.ufhpc-inline-price-badge-wrapper[data-ht-primary="1"]:not([data-ht-dismissing="1"])');
            const allWrappers = document.querySelectorAll('.ufhpc-inline-price-badge-wrapper');
            if (existingPrimary && allWrappers.length === 1) {
                const badgeEl = existingPrimary.querySelector('.ufhpc-inline-price-badge');
                if (badgeEl) {
                    styleBadgeLinkElement(badgeEl, text, themeObj, hrefUrl, false);
                    return;
                }
            }
            allWrappers.forEach(el => el.remove());
            const wrapper = createInlineBadgeElement(text, themeObj, hrefUrl, false);
            wrapper.setAttribute('data-ht-primary', '1');
            insertBadgeWithGeometryGuard(priceElement, wrapper);
        };

        // If on a grocery page with a calculated unit price (€/kg or €/l), inject/update inline unit-price badge
        if (verdict.isUnitPriceVerdict && productInfo?.unitPriceInfo) {
            const u = productInfo.unitPriceInfo;
            const qEnc = encodeURIComponent(extractConciseModelQuery(productInfo.name) || productInfo.name || '');
            const unitBadgeText = `${u.formatted}${u.quantityStr ? ` (${u.quantityStr})` : ''} · Vertaa S-kaupat ↗`;
            updateOrInsertSingleBadge(unitBadgeText, verdict.theme, `https://www.s-kaupat.fi/haku?q=${qEnc}`);
            return;
        }

        if (verdict.theme.id === 'neutral') {
            dismissReservedBadgeSmoothly();
            return;
        }

        const t = I18N[lang] || I18N.fi;
        const themes = getStatusThemes(lang, verdict.isUsedSite);
        const { theme, diffEur, diffPct, isUsedSite } = verdict;
        const { lowestPrice, cheapestOffer, lowestNonClubPrice, lowestNonClubOffer } = getFilteredOffersAndLowest(
            marketProduct,
            includeShipping,
            inStockOnly,
            productInfo
        );
        const cheapestStore = cheapestOffer ? cheapestOffer.store : 'Hinta.fi';
        const lowestFormatted = formatEur(lowestPrice);
        const clubOffer = productInfo?.clubOffer;

        // If the page has BOTH a Club price (e.g. HH PLUS 819 €) and a Normal price (1 295,39 €), annotate both!
        if (clubOffer && clubOffer.clubElement && clubOffer.normalPrice && clubOffer.normalPrice > clubOffer.clubPrice + 1) {
            document.querySelectorAll('.ufhpc-inline-price-badge, .ufhpc-inline-price-badge-wrapper').forEach(el => el.remove());
            const clubEl = clubOffer.clubElement;
            const normEl = clubOffer.normalElement;

            if (!hasChromaticOrPaintedBannerBg(clubEl)) {
                clubEl.style.setProperty('color', theme.color, 'important');
                clubEl.style.setProperty('transition', 'color 0.25s ease, text-shadow 0.25s ease', 'important');
                clubEl.style.setProperty('text-shadow', `0 0 18px ${theme.bgSoft}`, 'important');
            }

            const clubBadgeText = t.inlineClubCheapest(
                clubOffer.clubLabel,
                formatEur(clubOffer.clubPrice),
                lowestNonClubPrice ? formatEur(lowestNonClubPrice) : null,
                lowestNonClubOffer ? lowestNonClubOffer.store : null
            );
            const clubBadge = createInlineBadgeElement(clubBadgeText, theme, marketProduct?.url);
            insertBadgeWithGeometryGuard(clubEl, clubBadge);

            if (normEl && normEl !== clubEl && normEl.isConnected) {
                const refLow = lowestNonClubPrice || lowestPrice;
                const refStore = lowestNonClubOffer?.store || cheapestStore;
                if (refLow && clubOffer.normalPrice > refLow + 3) {
                    const normDiff = clubOffer.normalPrice - refLow;
                    const normPct = (normDiff / refLow) * 100;
                    normEl.style.setProperty('color', themes.red.color, 'important');
                    const normBadgeText = `${themes.red.icon} ${t.inlineClubNormalWarn(
                        formatEur(normDiff),
                        normPct.toFixed(1),
                        formatEur(refLow),
                        refStore
                    )}`;
                    const normBadge = createInlineBadgeElement(normBadgeText, themes.red, marketProduct?.url);
                    insertBadgeWithGeometryGuard(normEl, normBadge);
                }
            }
            return;
        }

        // Preserve native text contrast on saturated campaign banners (e.g. Power.fi red promo tag where green/red text clashes or disappears!)
        if (!hasChromaticOrPaintedBannerBg(priceElement)) {
            priceElement.style.setProperty('color', theme.color, 'important');
            priceElement.style.setProperty('transition', 'color 0.25s ease, text-shadow 0.25s ease', 'important');
            priceElement.style.setProperty('text-shadow', `0 0 18px ${theme.bgSoft}`, 'important');
        }

        let badgeText = '';
        if (isUsedSite) {
            if (verdict.comparedToMedian || !lowestPrice) {
                const med = verdict.medianPrice;
                if (med && typeof diffEur === 'number') {
                    const medFormatted = formatEur(med, 0);
                    const absDiffEur = formatEur(Math.abs(diffEur));
                    const absDiffPct = Math.abs(diffPct).toFixed(1);
                    if (theme.id === 'green') {
                        badgeText = `${theme.icon} ${t.inlineUsedMedianGood(absDiffEur, absDiffPct, medFormatted)}`;
                    } else if (theme.id === 'yellow') {
                        badgeText = `${theme.icon} ${t.inlineUsedMedianOk(medFormatted)}`;
                    } else {
                        badgeText = `${theme.icon} ${t.inlineUsedMedianBad(absDiffEur, absDiffPct, medFormatted)}`;
                    }
                } else {
                    dismissReservedBadgeSmoothly();
                    return; // No reliable reference price available -> do not display misleading badge!
                }
            } else {
                const absDiffEur = formatEur(Math.abs(diffEur));
                const absDiffPct = Math.abs(diffPct).toFixed(1);
                if (theme.id === 'green') {
                    badgeText = `${theme.icon} ${t.inlineUsedGood(absDiffEur, absDiffPct, lowestFormatted, cheapestStore)}`;
                } else if (theme.id === 'yellow') {
                    badgeText = `${theme.icon} ${t.inlineUsedOk(absDiffEur, absDiffPct, lowestFormatted, cheapestStore)}`;
                } else {
                    badgeText = `${theme.icon} ${t.inlineUsedBad(lowestFormatted, cheapestStore)}`;
                }
            }
        } else {
            if (theme.id === 'green') {
                if (diffEur <= 0.05) {
                    badgeText = `${theme.icon} ${t.inlineCheapest(lowestFormatted)}`;
                } else {
                    badgeText = `${theme.icon} ${t.inlineCheap(formatEur(diffEur), lowestFormatted)}`;
                }
            } else if (theme.id === 'yellow') {
                badgeText = `${theme.icon} ${t.inlineOk(formatEur(diffEur), diffPct.toFixed(1), cheapestStore, lowestFormatted)}`;
            } else {
                badgeText = `${theme.icon} ${t.inlineExpensive(formatEur(diffEur), diffPct.toFixed(1), lowestFormatted, cheapestStore)}`;
            }
        }

        updateOrInsertSingleBadge(badgeText, theme, marketProduct?.url);
    }

    // =========================================================================
    // DUAL INTERACTIVE SVG CHARTS (SUPPORTS PRIMARY & COMPARE COLUMNS)
    // =========================================================================
    function filterHistoryPointsByRange(points, range = 'all') {
        if (!Array.isArray(points) || points.length < 3 || !range || range === 'all') return points || [];
        const daysMap = { '30d': 30, '90d': 90, '1y': 365 };
        const maxDays = daysMap[range];
        if (!maxDays) return points;
        const parsePtTs = (p) => {
            const raw = String(p?.rawLabel || '');
            const m = raw.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
            if (!m) return NaN;
            return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3] || 1));
        };
        const stamped = points.map(p => ({ p, ts: parsePtTs(p) }));
        const validTs = stamped.filter(x => Number.isFinite(x.ts));
        if (validTs.length < 3) return points;
        const latestTs = validTs[validTs.length - 1].ts;
        const cutoff = latestTs - maxDays * 86400000;
        const filtered = stamped.filter(x => !Number.isFinite(x.ts) || x.ts >= cutoff).map(x => x.p);
        return filtered.length >= 2 ? filtered : points.slice(-Math.min(points.length, 4));
    }

    function localizeChartDateLabel(label, lang = 'fi') {
        const s = String(label || '').trim();
        if (!s) return '';
        if (/^nyt\s*\/\s*now$/i.test(s) || /^now$/i.test(s) || /^nyt$/i.test(s)) {
            return lang === 'en' ? 'Now' : 'Nyt';
        }
        return s.replace(/\bNyt\s*\/\s*Now\b/gi, lang === 'en' ? 'Now' : 'Nyt');
    }

    // Fritsch-Carlson monotone piecewise cubic Hermite spline -> SVG path (smooth curve, zero overshoot!)
    function buildMonotoneSmoothPath(coords) {
        if (!Array.isArray(coords) || coords.length === 0) return '';
        if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
        if (coords.length === 2) return `M ${coords[0].x} ${coords[0].y} L ${coords[1].x} ${coords[1].y}`;

        const n = coords.length;
        const dx = new Array(n - 1);
        const dy = new Array(n - 1);
        const m = new Array(n - 1);
        for (let i = 0; i < n - 1; i++) {
            dx[i] = coords[i + 1].x - coords[i].x;
            dy[i] = coords[i + 1].y - coords[i].y;
            m[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
        }
        const tangents = new Array(n);
        tangents[0] = m[0];
        tangents[n - 1] = m[n - 2];
        for (let i = 1; i < n - 1; i++) {
            if (m[i - 1] * m[i] <= 0) {
                tangents[i] = 0;
            } else {
                const w1 = dx[i - 1] + 2 * dx[i];
                const w2 = 2 * dx[i - 1] + dx[i];
                tangents[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
            }
        }
        for (let i = 0; i < n - 1; i++) {
            if (Math.abs(m[i]) < 1e-6) {
                tangents[i] = 0;
                tangents[i + 1] = 0;
            } else {
                const a = tangents[i] / m[i];
                const b = tangents[i + 1] / m[i];
                const h = Math.hypot(a, b);
                if (h > 3) {
                    const scale = 3 / h;
                    tangents[i] = scale * a * m[i];
                    tangents[i + 1] = scale * b * m[i];
                }
            }
        }
        let d = `M ${coords[0].x} ${coords[0].y}`;
        for (let i = 0; i < n - 1; i++) {
            const step = dx[i] / 3;
            const cp1x = Number((coords[i].x + step).toFixed(1));
            const cp1y = Number((coords[i].y + tangents[i] * step).toFixed(1));
            const cp2x = Number((coords[i + 1].x - step).toFixed(1));
            const cp2y = Number((coords[i + 1].y - tangents[i + 1] * step).toFixed(1));
            d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${coords[i + 1].x} ${coords[i + 1].y}`;
        }
        return d;
    }

    function buildDualChartSectionHtml(history, toriData, currentPrice, lowestNewPrice, theme, lang, activeTab, prefix = 'main', chartRange = 'all') {
        const hasNewChart = Boolean(history && Array.isArray(history.points) && history.points.length >= 2);
        const hasToriChart = Boolean(toriData && Array.isArray(toriData.items) && toriData.items.length >= 2);

        if (!hasNewChart && !hasToriChart) return '';

        const effectiveTab = (activeTab === 'tori' && hasToriChart)
            ? 'tori'
            : (hasNewChart ? 'new' : 'tori');

        const t = I18N[lang] || I18N.fi;
        const width = 332;
        const height = 140;
        const padLeft = 6;
        const padRight = 46;
        const padTop = 16;
        const padBottom = 22;
        const plotW = width - padLeft - padRight;
        const plotH = height - padTop - padBottom;
        const baseY = padTop + plotH;

        const tabSwitcherHtml = (hasNewChart && hasToriChart) ? `
            <div class="ufhpc-chart-tabs">
                <button type="button" class="ufhpc-chart-tab ${effectiveTab === 'new' ? 'is-active' : ''}" data-tab="new">
                    ${UI_ICONS.chart} ${escapeHtml(String(t.chartTabNew || '').replace(/^📈\s*/, ''))}
                </button>
                <button type="button" class="ufhpc-chart-tab ${effectiveTab === 'tori' ? 'is-active-tori' : ''}" data-tab="tori">
                    ${UI_ICONS.recycle} ${escapeHtml(String(t.chartTabTori || '').replace(/^♻️\s*/, ''))} (${toriData.items.length})
                </button>
            </div>
        ` : '';

        if (effectiveTab === 'new') {
            const pts = filterHistoryPointsByRange(history.points, chartRange);
            const ptPrices = pts.map(p => p.price).filter(v => Number.isFinite(v));
            const allVals = [...ptPrices];
            if (currentPrice && Number.isFinite(currentPrice)) allVals.push(currentPrice);

            const rawMin = Math.min(...allVals);
            const rawMax = Math.max(...allVals);
            const avgPrice = ptPrices.reduce((acc, v) => acc + v, 0) / Math.max(1, ptPrices.length);
            const minVal = rawMin * 0.96;
            const maxVal = rawMax * 1.04;
            const valSpan = Math.max(1, maxVal - minVal);
            const midPrice = (rawMax + rawMin) / 2;

            const coords = pts.map((p, idx) => {
                const x = padLeft + (idx / (pts.length - 1)) * plotW;
                const y = padTop + plotH - ((p.price - minVal) / valSpan) * plotH;
                return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), pt: p };
            });

            const linePoints = coords.map(c => `${c.x},${c.y}`).join(' ');
            const smoothLinePath = buildMonotoneSmoothPath(coords);
            const smoothAreaPath = `${smoothLinePath} L ${coords[coords.length - 1].x} ${baseY} L ${coords[0].x} ${baseY} Z`;
            const atlCoord = coords.reduce((best, c) => (c.pt.price < best.pt.price ? c : best), coords[0]);
            const latestCoord = coords[coords.length - 1];
            const currentY = (currentPrice && Number.isFinite(currentPrice))
                ? Number((padTop + plotH - ((currentPrice - minVal) / valSpan) * plotH).toFixed(1))
                : null;
            const avgY = Number((padTop + plotH - ((avgPrice - minVal) / valSpan) * plotH).toFixed(1));

            const startP = pts[0].price;
            const endP = pts[pts.length - 1].price;
            const periodPct = startP > 0 ? ((endP - startP) / startP) * 100 : 0;
            const changeClass = periodPct <= -1.0 ? 'is-down' : (periodPct >= 1.0 ? 'is-up' : '');
            const changeIcon = periodPct <= -1.0 ? UI_ICONS.trendDown : (periodPct >= 1.0 ? UI_ICONS.trendUp : UI_ICONS.trendFlat);
            const changeSign = periodPct > 0 ? '+' : '';
            const changePillText = `${changeSign}${periodPct.toFixed(1).replace('.', ',')}%`;

            const startDateLbl = localizeChartDateLabel(pts[0].dateStr, lang);
            const midDateLbl = pts.length >= 3 ? localizeChartDateLabel(pts[Math.floor(pts.length / 2)].dateStr, lang) : '';
            const endDateLbl = localizeChartDateLabel(pts[pts.length - 1].dateStr, lang);

            const defaultAtlText = t.chartAtl(
                formatEur(history.atl.price),
                history.atl.bestStore,
                localizeChartDateLabel(history.atl.dateStr, lang)
            );

            const rangeBarHtml = (history.points.length >= 3 && prefix === 'main') ? `
                <div class="ufhpc-chart-controls-row">
                    <div class="ufhpc-chart-ranges" role="group" aria-label="Time range">
                        ${[
                            { id: '30d', label: lang === 'en' ? '30d' : '30 pv' },
                            { id: '90d', label: lang === 'en' ? '90d' : '90 pv' },
                            { id: '1y', label: lang === 'en' ? '1y' : '1 v' },
                            { id: 'all', label: lang === 'en' ? 'All' : 'Kaikki' }
                        ].map(r => `
                            <button type="button" class="ufhpc-chart-range-btn ${chartRange === r.id ? 'is-active' : ''}" data-chart-range="${r.id}">
                                ${r.label}
                            </button>
                        `).join('')}
                    </div>
                </div>
            ` : '';

            const curTagY = currentY !== null ? Math.max(padTop + 6, Math.min(baseY - 6, currentY)) : null;

            return `
                <div class="ufhpc-chart-box" id="ufhpc-chart-box-${prefix}" data-mode="new" data-range="${escapeHtml(chartRange)}">
                    <div class="ufhpc-chart-top-row">
                        <div class="ufhpc-chart-head-left">
                            <span class="ufhpc-chart-title" id="ufhpc-chart-date-${prefix}">${escapeHtml(t.chartTitle)} (${escapeHtml(startDateLbl)} – ${escapeHtml(endDateLbl)})</span>
                            <div class="ufhpc-chart-sub" id="ufhpc-chart-sub-${prefix}">${escapeHtml(defaultAtlText)}</div>
                        </div>
                        <div class="ufhpc-chart-head-right">
                            <span class="ufhpc-chart-price" id="ufhpc-chart-val-${prefix}">${formatEur(endP)}</span>
                            <span class="ufhpc-chart-change-pill ${changeClass}">${changeIcon} ${escapeHtml(changePillText)}</span>
                        </div>
                    </div>
                    <div class="ufhpc-chart-kpis">
                        <div class="ufhpc-chart-kpi" title="${escapeHtml(defaultAtlText)}">
                            <span class="ufhpc-chart-kpi-lbl">${lang === 'en' ? 'All-Time Low' : 'Alin (ATL)'}</span>
                            <span class="ufhpc-chart-kpi-val is-atl">${formatEur(history.atl.price)}</span>
                        </div>
                        <div class="ufhpc-chart-kpi">
                            <span class="ufhpc-chart-kpi-lbl">${lang === 'en' ? 'Average' : 'Keskiarvo'}</span>
                            <span class="ufhpc-chart-kpi-val">${formatEur(avgPrice, 0)}</span>
                        </div>
                        <div class="ufhpc-chart-kpi">
                            <span class="ufhpc-chart-kpi-lbl">${lang === 'en' ? 'Period High' : 'Ylin (ATH)'}</span>
                            <span class="ufhpc-chart-kpi-val">${formatEur(rawMax, 0)}</span>
                        </div>
                    </div>
                    ${rangeBarHtml}
                    ${tabSwitcherHtml}
                    <div class="ufhpc-svg-wrap">
                        <div class="ufhpc-chart-tooltip" id="ufhpc-chart-tt-${prefix}">
                            <div class="ufhpc-chart-tt-head">
                                <span class="ufhpc-chart-tt-price" id="ufhpc-chart-tt-val-${prefix}"></span>
                                <span class="ufhpc-chart-tt-delta" id="ufhpc-chart-tt-delta-${prefix}"></span>
                            </div>
                            <div class="ufhpc-chart-tt-meta" id="ufhpc-chart-tt-meta-${prefix}"></div>
                        </div>
                        <svg class="ufhpc-svg" id="ufhpc-chart-svg-${prefix}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
                            <defs>
                                <linearGradient id="ufhpc-area-grad-${prefix}" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stop-color="#10b981" stop-opacity="0.30"/>
                                    <stop offset="55%" stop-color="#10b981" stop-opacity="0.10"/>
                                    <stop offset="100%" stop-color="#10b981" stop-opacity="0.0"/>
                                </linearGradient>
                                <linearGradient id="ufhpc-line-grad-${prefix}" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stop-color="#059669"/>
                                    <stop offset="100%" stop-color="#10b981"/>
                                </linearGradient>
                            </defs>
                            <line x1="${padLeft}" y1="${padTop}" x2="${padLeft + plotW}" y2="${padTop}" stroke="rgba(148,163,184,0.14)" stroke-width="1" stroke-dasharray="2,3"/>
                            <line x1="${padLeft}" y1="${(padTop + plotH / 2).toFixed(1)}" x2="${padLeft + plotW}" y2="${(padTop + plotH / 2).toFixed(1)}" stroke="rgba(148,163,184,0.10)" stroke-width="1" stroke-dasharray="2,3"/>
                            <line x1="${padLeft}" y1="${baseY}" x2="${padLeft + plotW}" y2="${baseY}" stroke="rgba(148,163,184,0.20)" stroke-width="1"/>
                            <line x1="${padLeft}" y1="${avgY}" x2="${padLeft + plotW}" y2="${avgY}" stroke="rgba(148,163,184,0.34)" stroke-width="1" stroke-dasharray="2,4"/>
                            <text class="ufhpc-chart-yaxis-svg" x="${width - 2}" y="${padTop + 3}" text-anchor="end">${formatEur(rawMax, 0)}</text>
                            <text class="ufhpc-chart-yaxis-svg" x="${width - 2}" y="${(padTop + plotH / 2 + 3).toFixed(1)}" text-anchor="end">${formatEur(midPrice, 0)}</text>
                            <text class="ufhpc-chart-yaxis-svg" x="${width - 2}" y="${baseY + 2}" text-anchor="end">${formatEur(rawMin, 0)}</text>
                            <text class="ufhpc-chart-xaxis-svg" x="${padLeft}" y="${height - 4}" text-anchor="start">${escapeHtml(startDateLbl)}</text>
                            ${midDateLbl ? `<text class="ufhpc-chart-xaxis-svg" x="${(padLeft + plotW / 2).toFixed(1)}" y="${height - 4}" text-anchor="middle">${escapeHtml(midDateLbl)}</text>` : ''}
                            <text class="ufhpc-chart-xaxis-svg" x="${padLeft + plotW}" y="${height - 4}" text-anchor="end">${escapeHtml(endDateLbl)}</text>
                            ${currentY !== null ? `
                                <line x1="${padLeft}" y1="${currentY}" x2="${padLeft + plotW}" y2="${currentY}"
                                      stroke="${theme.color}" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.82"/>
                                <rect class="ufhpc-chart-cur-tag-bg" x="${padLeft + plotW + 3}" y="${(curTagY - 7.5).toFixed(1)}" width="41" height="15" rx="4"/>
                                <text class="ufhpc-chart-cur-tag-txt" x="${padLeft + plotW + 23.5}" y="${(curTagY + 2.8).toFixed(1)}" text-anchor="middle">${formatEur(currentPrice, 0)}</text>
                            ` : ''}
                            <path d="${smoothAreaPath}" fill="url(#ufhpc-area-grad-${prefix})"/>
                            <polyline points="${linePoints}" fill="none" stroke="none"/>
                            <path d="${smoothLinePath}" fill="none" stroke="url(#ufhpc-line-grad-${prefix})" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
                            <circle cx="${atlCoord.x}" cy="${atlCoord.y}" r="3.6" fill="#10b981" stroke="var(--ht-chart-dot-stroke, #0f1320)" stroke-width="2"/>
                            <circle class="ufhpc-chart-beacon" cx="${latestCoord.x}" cy="${latestCoord.y}" r="4.5" fill="#10b981" opacity="0.45"/>
                            <circle cx="${latestCoord.x}" cy="${latestCoord.y}" r="3.2" fill="#34d399" stroke="var(--ht-chart-dot-stroke, #0f1320)" stroke-width="1.8"/>
                            <line id="ufhpc-hover-line-${prefix}" x1="0" y1="${padTop}" x2="0" y2="${baseY}"
                                  stroke="rgba(16,185,129,0.55)" stroke-width="1.2" stroke-dasharray="2,2" visibility="hidden"/>
                            <circle id="ufhpc-hover-halo-${prefix}" cx="0" cy="0" r="8.5"
                                    fill="#10b981" fill-opacity="0.22" visibility="hidden"/>
                            <circle id="ufhpc-hover-dot-${prefix}" cx="0" cy="0" r="4.2"
                                    fill="#ffffff" stroke="#10b981" stroke-width="2.3" visibility="hidden"/>
                        </svg>
                    </div>
                </div>
            `;
        }

        const chronoItems = [...toriData.items].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
        const allVals = chronoItems.map(i => i.price);
        if (lowestNewPrice && Number.isFinite(lowestNewPrice)) allVals.push(lowestNewPrice);

        const rawMin = Math.min(...allVals);
        const rawMax = Math.max(...allVals);
        const midPrice = (rawMax + rawMin) / 2;
        const minVal = rawMin * 0.92;
        const maxVal = rawMax * 1.06;
        const valSpan = Math.max(1, maxVal - minVal);

        const coords = chronoItems.map((item, idx) => {
            const x = padLeft + (idx / (chronoItems.length - 1)) * plotW;
            const y = padTop + plotH - ((item.price - minVal) / valSpan) * plotH;
            return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), item };
        });

        const linePoints = coords.map(c => `${c.x},${c.y}`).join(' ');
        const smoothLinePath = buildMonotoneSmoothPath(coords);
        const smoothAreaPath = `${smoothLinePath} L ${coords[coords.length - 1].x} ${baseY} L ${coords[0].x} ${baseY} Z`;

        const newPriceY = (lowestNewPrice && Number.isFinite(lowestNewPrice))
            ? Number((padTop + plotH - ((lowestNewPrice - minVal) / valSpan) * plotH).toFixed(1))
            : null;

        const stats = toriData.stats;
        const defaultStatsText = stats
            ? t.toriChartStats(formatEur(stats.minPrice, 0), formatEur(stats.avgPrice, 0), formatEur(stats.medianPrice, 0))
            : t.toriChartClickHint;

        const firstDateLbl = localizeChartDateLabel(chronoItems[0]?.dateStr || '', lang);
        const lastDateLbl = localizeChartDateLabel(chronoItems[chronoItems.length - 1]?.dateStr || '', lang);

        return `
            <div class="ufhpc-chart-box" id="ufhpc-chart-box-${prefix}" data-mode="tori">
                <div class="ufhpc-chart-top-row">
                    <div class="ufhpc-chart-head-left">
                        <span class="ufhpc-chart-title" id="ufhpc-chart-date-${prefix}">${escapeHtml(t.toriChartTitle(chronoItems.length))}</span>
                        <div class="ufhpc-chart-sub" id="ufhpc-chart-sub-${prefix}">${escapeHtml(defaultStatsText)}</div>
                    </div>
                    <div class="ufhpc-chart-head-right">
                        <span class="ufhpc-chart-price is-tori" id="ufhpc-chart-val-${prefix}">${formatEur(stats?.medianPrice || chronoItems[0].price, 0)}</span>
                    </div>
                </div>
                ${stats ? `
                    <div class="ufhpc-chart-kpis">
                        <div class="ufhpc-chart-kpi">
                            <span class="ufhpc-chart-kpi-lbl">${lang === 'en' ? 'Lowest Used' : 'Halvin'}</span>
                            <span class="ufhpc-chart-kpi-val is-tori">${formatEur(stats.minPrice, 0)}</span>
                        </div>
                        <div class="ufhpc-chart-kpi">
                            <span class="ufhpc-chart-kpi-lbl">${lang === 'en' ? 'Median' : 'Mediaani'}</span>
                            <span class="ufhpc-chart-kpi-val">${formatEur(stats.medianPrice, 0)}</span>
                        </div>
                        <div class="ufhpc-chart-kpi">
                            <span class="ufhpc-chart-kpi-lbl">${lang === 'en' ? 'Average' : 'Keskiarvo'}</span>
                            <span class="ufhpc-chart-kpi-val">${formatEur(stats.avgPrice, 0)}</span>
                        </div>
                    </div>
                ` : ''}
                ${tabSwitcherHtml}
                <div class="ufhpc-svg-wrap">
                    <div class="ufhpc-chart-tooltip" id="ufhpc-chart-tt-${prefix}">
                        <div class="ufhpc-chart-tt-head">
                            <span class="ufhpc-chart-tt-price is-tori" id="ufhpc-chart-tt-val-${prefix}"></span>
                            <span class="ufhpc-chart-tt-delta" id="ufhpc-chart-tt-delta-${prefix}"></span>
                        </div>
                        <div class="ufhpc-chart-tt-meta" id="ufhpc-chart-tt-meta-${prefix}"></div>
                    </div>
                    <svg class="ufhpc-svg" id="ufhpc-chart-svg-${prefix}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            <linearGradient id="ufhpc-tori-grad-${prefix}" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.28"/>
                                <stop offset="60%" stop-color="#f43f5e" stop-opacity="0.08"/>
                                <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.0"/>
                            </linearGradient>
                        </defs>
                        <line x1="${padLeft}" y1="${padTop}" x2="${padLeft + plotW}" y2="${padTop}" stroke="rgba(148,163,184,0.14)" stroke-width="1" stroke-dasharray="2,3"/>
                        <line x1="${padLeft}" y1="${(padTop + plotH / 2).toFixed(1)}" x2="${padLeft + plotW}" y2="${(padTop + plotH / 2).toFixed(1)}" stroke="rgba(148,163,184,0.10)" stroke-width="1" stroke-dasharray="2,3"/>
                        <line x1="${padLeft}" y1="${baseY}" x2="${padLeft + plotW}" y2="${baseY}" stroke="rgba(148,163,184,0.20)" stroke-width="1"/>
                        <text class="ufhpc-chart-yaxis-svg" x="${width - 2}" y="${padTop + 3}" text-anchor="end">${formatEur(rawMax, 0)}</text>
                        <text class="ufhpc-chart-yaxis-svg" x="${width - 2}" y="${(padTop + plotH / 2 + 3).toFixed(1)}" text-anchor="end">${formatEur(midPrice, 0)}</text>
                        <text class="ufhpc-chart-yaxis-svg" x="${width - 2}" y="${baseY + 2}" text-anchor="end">${formatEur(rawMin, 0)}</text>
                        ${firstDateLbl ? `<text class="ufhpc-chart-xaxis-svg" x="${padLeft}" y="${height - 4}" text-anchor="start">${escapeHtml(firstDateLbl)}</text>` : ''}
                        ${lastDateLbl ? `<text class="ufhpc-chart-xaxis-svg" x="${padLeft + plotW}" y="${height - 4}" text-anchor="end">${escapeHtml(lastDateLbl)}</text>` : ''}
                        ${newPriceY !== null ? `
                            <line x1="${padLeft}" y1="${newPriceY}" x2="${padLeft + plotW}" y2="${newPriceY}"
                                  stroke="#10b981" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.82"/>
                        ` : ''}
                        <path d="${smoothAreaPath}" fill="url(#ufhpc-tori-grad-${prefix})"/>
                        <polyline points="${linePoints}" fill="none" stroke="none"/>
                        <path d="${smoothLinePath}" fill="none" stroke="#fb7185" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                        ${coords.map(c => `
                            <circle cx="${c.x}" cy="${c.y}" r="3" fill="${c.item.source === 'vinted' ? '#2dd4bf' : (c.item.source === 'huuto' ? '#fbbf24' : (c.item.hasToriDiili ? '#fda4af' : '#fb7185'))}" stroke="var(--ht-chart-dot-stroke, #0f1320)" stroke-width="1.5"/>
                        `).join('')}
                        <line id="ufhpc-hover-line-${prefix}" x1="0" y1="${padTop}" x2="0" y2="${baseY}"
                              stroke="rgba(244,63,94,0.55)" stroke-width="1.2" stroke-dasharray="2,2" visibility="hidden"/>
                        <circle id="ufhpc-hover-halo-${prefix}" cx="0" cy="0" r="8.5"
                                fill="#f43f5e" fill-opacity="0.22" visibility="hidden"/>
                        <circle id="ufhpc-hover-dot-${prefix}" cx="0" cy="0" r="4.4"
                                fill="#ffffff" stroke="#f43f5e" stroke-width="2.3" visibility="hidden"/>
                    </svg>
                </div>
            </div>
        `;
    }

    // =========================================================================
    // HIGH-END SIDEBAR UI (EXPANDABLE TO 2-COLUMN SIDE-BY-SIDE COMPARE VIEW)
    // =========================================================================
    function createSidebarStyles() {
        return `
            :host {
                all: initial;
                color-scheme: dark;
                font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Segoe UI", Roboto, sans-serif;
                color: #f3f4f6;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }
            .ufhpc-svg-ico {
                display: inline-block;
                vertical-align: middle;
                flex-shrink: 0;
            }
            .ufhpc-wrapper {
                --ht-bg: rgba(11, 14, 22, 0.91);
                --ht-surface: rgba(255, 255, 255, 0.038);
                --ht-surface-hover: rgba(255, 255, 255, 0.068);
                --ht-well: rgba(0, 0, 0, 0.30);
                --ht-card-bg: rgba(16, 20, 31, 0.72);
                --ht-card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 6px 20px -6px rgba(0, 0, 0, 0.38);
                --ht-chart-dot-stroke: #0f1320;
                --ht-border: rgba(255, 255, 255, 0.085);
                --ht-border-strong: rgba(255, 255, 255, 0.16);
                --ht-text: #f8fafc;
                --ht-text-sec: #cbd5e1;
                --ht-text-muted: #94a3b8;
                --ht-text-faint: #64748b;
                --ht-specular: inset 0 1px 0 rgba(255, 255, 255, 0.14);
                --ht-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.74), 0 4px 18px rgba(0, 0, 0, 0.38);
                --ht-popover-bg: rgba(17, 21, 33, 0.98);
                position: fixed;
                top: var(--sidebar-top, 50%);
                right: 12px;
                transform: translateY(-50%);
                z-index: 2147483647;
                display: flex;
                align-items: center;
                transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
                font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Segoe UI", Roboto, sans-serif;
                user-select: none;
            }
            .ufhpc-wrapper.is-collapsed .ufhpc-panel {
                display: none !important;
            }
            .ufhpc-wrapper:not(.is-collapsed) .ufhpc-handle {
                display: none !important;
            }
            .ufhpc-wrapper.is-collapsed .ufhpc-handle {
                display: inline-flex !important;
            }
            .ufhpc-wrapper.is-dock-left {
                right: auto;
                left: 12px;
                flex-direction: row-reverse;
            }

            /* v10 Compact Floating Collapsed Pill */
            .ufhpc-handle {
                height: 40px;
                min-width: 112px;
                max-width: 220px;
                background: var(--ht-bg);
                backdrop-filter: blur(28px) saturate(190%);
                -webkit-backdrop-filter: blur(28px) saturate(190%);
                border: 1px solid var(--ht-border-strong);
                border-radius: 999px;
                display: inline-flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 0 11px 0 9px;
                cursor: grab;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.48), var(--ht-specular);
                position: relative;
                overflow: visible;
                transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.2s ease;
            }
            .ufhpc-handle:active {
                cursor: grabbing;
            }
            .ufhpc-handle:hover {
                transform: translateY(-1.5px) scale(1.015);
                border-color: var(--status-border, rgba(255, 255, 255, 0.28));
                box-shadow: 0 16px 38px rgba(0, 0, 0, 0.56), 0 0 0 1px var(--status-border, rgba(255, 255, 255, 0.14)), var(--ht-specular);
            }
            .ufhpc-handle-bar {
                display: none;
            }
            .ufhpc-handle-icon {
                width: 22px;
                height: 22px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                background: var(--status-bg, rgba(99, 102, 241, 0.2));
                color: var(--status-bright, #818cf8);
                border: 1px solid var(--status-border, rgba(99, 102, 241, 0.45));
            }
            .ufhpc-handle-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: var(--status-color, #10b981);
                box-shadow: 0 0 10px var(--status-color, #10b981);
                flex-shrink: 0;
            }
            .ufhpc-handle-text {
                font-size: 11.5px;
                font-weight: 700;
                letter-spacing: -0.01em;
                color: var(--ht-text);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-handle-chevron {
                display: inline-flex;
                align-items: center;
                color: var(--ht-text-muted);
                flex-shrink: 0;
                transition: transform 0.2s ease, color 0.2s ease;
            }
            .ufhpc-handle:hover .ufhpc-handle-chevron {
                color: var(--ht-text);
                transform: translateX(-2px);
            }
            .ufhpc-wrapper.is-dock-left .ufhpc-handle:hover .ufhpc-handle-chevron {
                transform: translateX(2px);
            }

            /* v10 Floating Obsidian / Frosted Glass Panel */
            .ufhpc-panel {
                width: 396px;
                max-width: calc(100vw - 24px);
                max-height: calc(100vh - 28px);
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: rgba(148, 163, 184, 0.28) transparent;
                background: var(--ht-bg);
                backdrop-filter: blur(36px) saturate(195%);
                -webkit-backdrop-filter: blur(36px) saturate(195%);
                border: 1px solid var(--ht-border);
                border-radius: 18px;
                box-shadow: var(--ht-shadow), var(--ht-specular);
                padding: 13px 14px 14px 14px;
                display: flex;
                flex-direction: column;
                gap: 10px;
                color: var(--ht-text);
                position: relative;
                transition: width 0.28s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ufhpc-panel.is-expanded {
                width: 776px;
            }
            .ufhpc-panel.is-lazy-shell {
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
                box-shadow: none !important;
                background: transparent !important;
                border-color: transparent !important;
                pointer-events: none !important;
                min-height: 24px !important;
                padding: 0 !important;
            }
            .ufhpc-panel::-webkit-scrollbar {
                width: 4px;
            }
            .ufhpc-panel::-webkit-scrollbar-thumb {
                background: rgba(148, 163, 184, 0.22);
                border-radius: 4px;
            }
            .ufhpc-panel::-webkit-scrollbar-thumb:hover {
                background: rgba(148, 163, 184, 0.38);
            }

            /* 2-Column Grid for Expanded Compare View */
            .ufhpc-columns {
                display: grid;
                grid-template-columns: 1fr;
                gap: 14px;
            }
            .ufhpc-panel.is-expanded .ufhpc-columns {
                grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            }
            .ufhpc-col {
                display: flex;
                flex-direction: column;
                gap: 11px;
                min-width: 0;
            }
            .ufhpc-col-compare {
                border-left: 1px solid rgba(255, 255, 255, 0.08);
                padding-left: 14px;
            }

            /* Top Header Bar */
            .ufhpc-header-bar, .ufhpc-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                cursor: grab;
                user-select: none;
            }
            .ufhpc-header-bar:active {
                cursor: grabbing;
            }
            .ufhpc-brand-top {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 6px;
                font-size: 10.5px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.07em;
                color: #94a3b8;
                min-width: 0;
            }
            .ufhpc-product-title {
                font-size: 14.5px;
                font-weight: 700;
                color: #ffffff;
                line-height: 1.35;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                user-select: text;
                word-break: break-word;
                letter-spacing: -0.015em;
            }
            .ufhpc-header-btns {
                display: flex;
                align-items: center;
                gap: 4px;
                flex-shrink: 0;
            }
            .ufhpc-icon-btn {
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.08);
                color: #94a3b8;
                height: 26px;
                min-width: 26px;
                padding: 0 6px;
                border-radius: 7px;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 11px;
                font-weight: 700;
                transition: all 0.14s ease;
                white-space: nowrap;
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
            }
            .ufhpc-icon-btn:hover {
                background: rgba(255, 255, 255, 0.12);
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.16);
                transform: translateY(-1px);
            }
            .ufhpc-icon-btn.is-active {
                background: rgba(245, 158, 11, 0.2);
                color: #fbbf24;
                border-color: rgba(245, 158, 11, 0.45);
                box-shadow: 0 0 10px rgba(245, 158, 11, 0.25);
            }
            .ufhpc-icon-btn.is-active-compare {
                background: rgba(99, 102, 241, 0.22);
                color: #c7d2fe;
                border-color: rgba(99, 102, 241, 0.5);
                box-shadow: 0 0 10px rgba(99, 102, 241, 0.25);
            }
            .ufhpc-icon-btn.ufhpc-btn-close:hover {
                background: rgba(239, 68, 68, 0.2);
                border-color: rgba(239, 68, 68, 0.4);
                color: #fca5a5;
            }
            .ufhpc-icon-count {
                font-size: 9.5px;
                font-weight: 800;
                color: #fbbf24;
                margin-left: 2px;
            }

            /* Apple/Linear Segmented Pill Tabs */
            .ufhpc-tabs {
                display: flex;
                background: rgba(0, 0, 0, 0.38);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 10px;
                padding: 3px;
                gap: 2px;
                margin-top: 2px;
                width: 100%;
                box-sizing: border-box;
            }
            .ufhpc-tab {
                flex: 1 1 0;
                min-width: 0;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 3.5px;
                background: transparent;
                border: 1px solid transparent;
                color: #94a3b8;
                font-size: 11px;
                font-weight: 600;
                padding: 6.5px 5px;
                border-radius: 7px;
                cursor: pointer;
                transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
                white-space: nowrap;
                user-select: none;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-tabs.has-4-tabs .ufhpc-tab {
                padding: 6px 3px;
                font-size: 10.5px;
                gap: 2.5px;
            }
            .ufhpc-tabs.has-4-tabs .ufhpc-tab-badge {
                padding: 1px 4px;
                font-size: 9px;
            }
            .ufhpc-tab:hover {
                color: #f1f5f9;
                background: rgba(255, 255, 255, 0.05);
            }
            .ufhpc-tab.is-active {
                background: rgba(255, 255, 255, 0.12);
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.15);
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
            }
            .ufhpc-tab.is-active-stores {
                border-color: rgba(52, 211, 153, 0.3);
                color: #ecfdf5;
            }
            .ufhpc-tab.is-active-used {
                border-color: rgba(251, 113, 133, 0.3);
                color: #fff1f2;
            }
            .ufhpc-tab.is-active-history {
                border-color: rgba(129, 140, 248, 0.3);
                color: #eef2ff;
            }
            .ufhpc-tab.is-active-bundle {
                border-color: rgba(56, 189, 248, 0.45);
                color: #e0f2fe;
            }
            .ufhpc-tab-badge {
                font-size: 9.5px;
                font-weight: 700;
                padding: 1px 5.5px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.08);
                color: #cbd5e1;
                margin-left: 2px;
            }
            .ufhpc-tab.is-active .ufhpc-tab-badge {
                background: rgba(255, 255, 255, 0.18);
                color: #ffffff;
            }
            .ufhpc-tab-pane {
                display: flex;
                flex-direction: column;
                gap: 10px;
                max-height: 410px;
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: rgba(148, 163, 184, 0.25) transparent;
                padding-right: 2px;
            }
            .ufhpc-tab-pane > * {
                flex-shrink: 0;
            }
            .ufhpc-tab-pane::-webkit-scrollbar {
                width: 4px;
            }
            .ufhpc-tab-pane::-webkit-scrollbar-thumb {
                background: rgba(255, 255, 255, 0.16);
                border-radius: 4px;
            }

            /* Suggestion Chips for Quick Model Comparison (e.g. DJI Mini 4 Pro) */
            .ufhpc-chips {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
            }
            .ufhpc-chip {
                background: rgba(99, 102, 241, 0.15);
                border: 1px solid rgba(99, 102, 241, 0.35);
                color: #c7d2fe;
                font-size: 10.5px;
                font-weight: 600;
                padding: 3.5px 9px;
                border-radius: 999px;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .ufhpc-chip:hover {
                background: rgba(99, 102, 241, 0.32);
                color: #ffffff;
                border-color: rgba(99, 102, 241, 0.55);
            }
            @keyframes ufhpc-update-pulse {
                0%, 100% { box-shadow: 0 0 10px rgba(16, 185, 129, 0.35); }
                50% { box-shadow: 0 0 22px rgba(16, 185, 129, 0.75); }
            }
            @keyframes ufhpc-reload-pulse {
                0%, 100% { box-shadow: 0 0 12px rgba(59, 130, 246, 0.45); transform: scale(1); }
                50% { box-shadow: 0 0 22px rgba(99, 102, 241, 0.85); transform: scale(1.02); }
            }
            .ufhpc-ver-link {
                display: inline-flex;
                align-items: center;
                gap: 3px;
                white-space: nowrap;
                flex-shrink: 0;
                color: #a5b4fc;
                text-decoration: none;
                padding: 2.5px 7px;
                border-radius: 6px;
                background: rgba(99, 102, 241, 0.15);
                border: 1px solid rgba(99, 102, 241, 0.32);
                transition: all 0.15s ease;
                cursor: pointer;
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 0.03em;
            }
            .ufhpc-ver-link:hover {
                background: rgba(99, 102, 241, 0.3);
                color: #ffffff;
                transform: translateY(-1px);
            }
            .ufhpc-ver-link.has-update {
                background: linear-gradient(135deg, rgba(16, 185, 129, 0.28), rgba(59, 130, 246, 0.28));
                border-color: #34d399;
                color: #6ee7b7;
                animation: ufhpc-update-pulse 2s infinite;
            }
            .ufhpc-ver-link.is-up-to-date {
                background: rgba(16, 185, 129, 0.2);
                border-color: rgba(52, 211, 153, 0.5);
                color: #34d399;
            }
            .ufhpc-learned-pill {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                background: linear-gradient(135deg, rgba(147, 51, 234, 0.24), rgba(99, 102, 241, 0.24));
                border: 1px solid rgba(168, 85, 247, 0.45);
                color: #d8b4fe;
                font-size: 10px;
                font-weight: 800;
                padding: 2px 7px;
                border-radius: 999px;
                letter-spacing: 0.03em;
                white-space: nowrap;
                box-shadow: 0 0 10px rgba(168, 85, 247, 0.2);
            }
            .ufhpc-forget-learned-btn {
                background: transparent;
                border: none;
                color: #c084fc;
                cursor: pointer;
                font-size: 10px;
                padding: 0 2px;
                line-height: 1;
                border-radius: 3px;
                transition: all 0.15s ease;
            }
            .ufhpc-forget-learned-btn:hover {
                color: #f87171;
                transform: scale(1.2);
            }
            .ufhpc-handle-update-badge {
                position: absolute;
                top: 4px;
                right: 4px;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: #10b981;
                border: 2px solid #0d1019;
                box-shadow: 0 0 10px #10b981;
                animation: ufhpc-update-pulse 1.6s infinite;
            }

            /* Update Banners */
            .ufhpc-update-banner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                padding: 10px 13px;
                border-radius: 12px;
                background: linear-gradient(135deg, rgba(16, 185, 129, 0.24), rgba(59, 130, 246, 0.22));
                border: 1px solid #34d399;
                box-shadow: 0 0 20px rgba(16, 185, 129, 0.35);
                color: #ecfdf5;
                font-size: 11.5px;
                font-weight: 700;
                text-decoration: none;
                transition: all 0.15s ease;
                animation: ufhpc-update-pulse 2.2s infinite;
            }
            .ufhpc-update-banner:hover {
                border-color: #6ee7b7;
                background: linear-gradient(135deg, rgba(16, 185, 129, 0.36), rgba(59, 130, 246, 0.34));
                transform: translateY(-1px);
            }
            .ufhpc-update-banner.is-pending {
                background: linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(99, 102, 241, 0.25));
                border-color: #60a5fa;
                box-shadow: 0 0 20px rgba(59, 130, 246, 0.35);
                animation: none;
            }
            .ufhpc-update-banner-info {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-width: 0;
                flex: 1;
            }
            .ufhpc-update-banner-title {
                font-size: 12px;
                font-weight: 800;
                color: #93c5fd;
            }
            .ufhpc-update-banner-desc {
                font-size: 10px;
                color: #dbeafe;
                line-height: 1.25;
            }
            .ufhpc-btn-reload-now {
                background: linear-gradient(135deg, #3b82f6, #6366f1);
                color: #ffffff;
                border: 1px solid rgba(255, 255, 255, 0.3);
                padding: 6px 12px;
                border-radius: 8px;
                font-size: 11px;
                font-weight: 800;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 5px;
                white-space: nowrap;
                animation: ufhpc-reload-pulse 1.8s infinite;
                transition: all 0.15s ease;
                box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4);
            }
            .ufhpc-btn-reload-now:hover {
                filter: brightness(1.15);
                transform: scale(1.04);
            }
            .ufhpc-update-banner-cta {
                background: #10b981;
                color: #06281e;
                padding: 3.5px 9px;
                border-radius: 7px;
                font-size: 10.5px;
                font-weight: 800;
                white-space: nowrap;
            }
            .ufhpc-update-toast {
                position: fixed;
                top: 18px;
                right: 18px;
                z-index: 2147483647;
                width: 340px;
                max-width: calc(100vw - 36px);
                background: rgba(13, 16, 25, 0.98);
                backdrop-filter: blur(24px);
                border: 1.5px solid #10b981;
                border-radius: 14px;
                box-shadow: 0 16px 45px rgba(0, 0, 0, 0.75), 0 0 24px rgba(16, 185, 129, 0.35);
                padding: 13px 15px;
                display: flex;
                flex-direction: column;
                gap: 8px;
                color: #f9fafb;
                animation: ufhpc-update-pulse 2.4s infinite;
            }
            .ufhpc-update-toast-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-update-toast-title {
                font-size: 12px;
                font-weight: 800;
                color: #34d399;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .ufhpc-update-toast-close {
                background: transparent;
                border: none;
                color: #94a3b8;
                cursor: pointer;
                font-size: 13px;
                padding: 2px 6px;
                border-radius: 6px;
                transition: all 0.15s ease;
            }
            .ufhpc-update-toast-close:hover {
                color: #ffffff;
                background: rgba(255, 255, 255, 0.12);
            }
            .ufhpc-update-toast-sub {
                font-size: 11px;
                color: #d1d5db;
                line-height: 1.35;
            }
            .ufhpc-update-toast-actions {
                display: flex;
                align-items: center;
                justify-content: flex-end;
                gap: 8px;
            }
            .ufhpc-update-toast-btn {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: #ffffff;
                text-decoration: none;
                font-size: 11px;
                font-weight: 800;
                padding: 6px 13px;
                border-radius: 8px;
                box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4);
                transition: transform 0.15s ease;
            }
            .ufhpc-update-toast-btn:hover {
                transform: translateY(-1px);
            }

            /* Verdict Card - Clean Status Banner */
            .ufhpc-verdict-card {
                padding: 11px 13px;
                border-radius: 12px;
                background: linear-gradient(135deg, var(--status-bg, rgba(99, 102, 241, 0.14)) 0%, rgba(15, 19, 32, 0.8) 100%);
                border: 1px solid var(--status-border, rgba(99, 102, 241, 0.4));
                box-shadow: var(--status-glow, none), inset 0 1px 0 rgba(255, 255, 255, 0.08);
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            .ufhpc-verdict-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-verdict-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 12px;
                font-weight: 800;
                letter-spacing: 0.03em;
                color: var(--status-bright, #818cf8);
            }
            .ufhpc-verdict-delta {
                font-size: 11.5px;
                font-weight: 800;
                color: #ffffff;
                background: rgba(0, 0, 0, 0.45);
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 2.5px 7.5px;
                border-radius: 6px;
                white-space: nowrap;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-verdict-sub {
                font-size: 11px;
                color: #cbd5e1;
                line-height: 1.4;
            }

            /* Price Metrics Grid */
            .ufhpc-metrics {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 8px;
            }
            .ufhpc-metric-box {
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 12px;
                padding: 10px 12px;
                display: flex;
                flex-direction: column;
                gap: 3px;
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
                transition: background 0.15s ease, border-color 0.15s ease;
            }
            .ufhpc-metric-box:hover {
                background: rgba(255, 255, 255, 0.05);
                border-color: rgba(255, 255, 255, 0.12);
            }
            .ufhpc-metric-label {
                font-size: 9.5px;
                font-weight: 700;
                color: #94a3b8;
                text-transform: uppercase;
                letter-spacing: 0.05em;
            }
            .ufhpc-metric-value {
                font-size: 17px;
                font-weight: 800;
                color: #f9fafb;
                letter-spacing: -0.02em;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-metric-value.is-colored {
                color: var(--status-bright, #f9fafb);
            }
            .ufhpc-metric-sub {
                font-size: 10px;
                color: #94a3b8;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-metric-timing {
                font-size: 9.5px;
                font-weight: 700;
                color: #34d399;
                margin-top: 3px;
                display: inline-flex;
                align-items: center;
                gap: 4px;
                cursor: pointer;
                padding: 2.5px 7px;
                border-radius: 999px;
                background: rgba(16, 185, 129, 0.12);
                border: 1px solid rgba(16, 185, 129, 0.28);
                align-self: flex-end;
                white-space: nowrap;
                max-width: 100%;
                overflow: hidden;
                text-overflow: ellipsis;
                transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
            }
            .ufhpc-metric-timing:hover {
                background: rgba(16, 185, 129, 0.22);
                border-color: rgba(52, 211, 153, 0.5);
                color: #a7f3d0;
            }

            /* Interactive Dual SVG Chart Card */
            .ufhpc-chart-box {
                background: rgba(0, 0, 0, 0.28);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 12px;
                padding: 11px 12px 8px 12px;
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            .ufhpc-chart-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
            }
            .ufhpc-chart-title {
                font-size: 10.5px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #d1d5db;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-chart-price {
                font-size: 13px;
                font-weight: 800;
                color: #34d399;
                flex-shrink: 0;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-chart-price.is-tori {
                color: #fda4af;
            }
            .ufhpc-chart-sub {
                font-size: 10px;
                color: #94a3b8;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                min-height: 14px;
            }
            .ufhpc-chart-tabs {
                display: flex;
                gap: 4px;
                margin-top: 2px;
            }
            .ufhpc-chart-tab {
                flex: 1;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.08);
                color: #94a3b8;
                font-size: 10px;
                font-weight: 700;
                padding: 4px 6px;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .ufhpc-chart-tab:hover {
                color: #f3f4f6;
                background: rgba(255, 255, 255, 0.08);
            }
            .ufhpc-chart-tab.is-active {
                background: rgba(16, 185, 129, 0.18);
                color: #34d399;
                border-color: rgba(16, 185, 129, 0.42);
            }
            .ufhpc-chart-tab.is-active-tori {
                background: rgba(244, 63, 94, 0.18);
                color: #fda4af;
                border-color: rgba(244, 63, 94, 0.42);
            }
            .ufhpc-svg-wrap {
                position: relative;
                width: 100%;
                height: 98px;
                margin-top: 2px;
            }
            .ufhpc-svg {
                width: 100%;
                height: 100%;
                display: block;
                cursor: crosshair;
                overflow: visible;
            }

            /* Store List Header & Filter Pills */
            .ufhpc-section-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                margin-top: 1px;
                padding: 0 1px;
            }
            .ufhpc-section-title {
                font-size: 10px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #94a3b8;
                display: flex;
                align-items: center;
                gap: 5px;
            }
            .ufhpc-filters {
                display: flex;
                align-items: center;
                gap: 4px;
            }
            .ufhpc-pill-btn {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                background: rgba(255, 255, 255, 0.035);
                border: 1px solid rgba(255, 255, 255, 0.08);
                color: #94a3b8;
                font-size: 9.5px;
                font-weight: 600;
                padding: 3px 8px;
                border-radius: 999px;
                cursor: pointer;
                transition: all 0.12s ease;
            }
            .ufhpc-pill-btn:hover {
                color: #f1f5f9;
                border-color: rgba(255, 255, 255, 0.18);
            }
            .ufhpc-pill-btn.is-active {
                background: rgba(16, 185, 129, 0.16);
                color: #6ee7b7;
                border-color: rgba(16, 185, 129, 0.4);
            }
            .ufhpc-pill-btn.is-active-tori {
                background: rgba(244, 63, 94, 0.16);
                color: #fb7185;
                border-color: rgba(244, 63, 94, 0.4);
            }
            .ufhpc-pill-btn.is-active-vinted {
                background: rgba(9, 177, 186, 0.18);
                color: #2dd4bf;
                border-color: rgba(9, 177, 186, 0.4);
            }
            .ufhpc-pill-btn.is-active-huuto {
                background: rgba(245, 158, 11, 0.2);
                color: #fbbf24;
                border-color: rgba(245, 158, 11, 0.48);
            }

            /* Modern Store List - Single Sleek Table Container */
            .ufhpc-stores-list {
                display: flex;
                flex-direction: column;
                flex-shrink: 0;
                background: rgba(0, 0, 0, 0.28);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 12px;
                overflow: hidden;
            }
            .ufhpc-store-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-shrink: 0;
                gap: 10px;
                padding: 9.5px 12px;
                min-height: 46px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.04);
                text-decoration: none;
                color: #e5e7eb;
                transition: background 0.12s ease;
            }
            .ufhpc-store-row:last-child {
                border-bottom: none;
            }
            .ufhpc-store-row:hover {
                background: rgba(255, 255, 255, 0.05);
            }
            .ufhpc-store-row.is-current-store {
                background: rgba(99, 102, 241, 0.09);
                border-left: 3px solid var(--status-bright, #818cf8);
                padding-left: 10px;
            }
            .ufhpc-store-row.is-club-offer {
                background: linear-gradient(90deg, rgba(168, 85, 247, 0.12), rgba(245, 158, 11, 0.05));
                border-left: 3px solid #c084fc;
                padding-left: 10px;
            }
            .ufhpc-here-tag {
                display: inline-flex;
                align-items: center;
                flex-shrink: 0;
                white-space: nowrap;
                padding: 1.5px 5.5px;
                border-radius: 5px;
                font-size: 8.5px;
                font-weight: 700;
                letter-spacing: 0.03em;
                background: rgba(255, 255, 255, 0.1);
                color: #e2e8f0;
                border: 1px solid rgba(255, 255, 255, 0.15);
            }
            .ufhpc-lowest-tag {
                display: inline-flex;
                align-items: center;
                gap: 3.5px;
                flex-shrink: 0;
                white-space: nowrap;
                padding: 2px 6.5px;
                border-radius: 6px;
                font-size: 9px;
                font-weight: 800;
                letter-spacing: 0.02em;
                background: rgba(16, 185, 129, 0.16);
                color: #6ee7b7;
                border: 1px solid rgba(16, 185, 129, 0.35);
            }
            .ufhpc-club-tag {
                display: inline-flex;
                align-items: center;
                gap: 3.5px;
                flex-shrink: 0;
                white-space: nowrap;
                padding: 2px 6.5px;
                border-radius: 6px;
                font-size: 9px;
                font-weight: 800;
                letter-spacing: 0.02em;
                background: linear-gradient(135deg, rgba(168, 85, 247, 0.32), rgba(245, 158, 11, 0.28));
                color: #f3e8ff;
                border: 1px solid rgba(192, 132, 252, 0.55);
            }
            .ufhpc-nonclub-tag {
                display: inline-flex;
                align-items: center;
                flex-shrink: 0;
                white-space: nowrap;
                padding: 1.5px 5.5px;
                border-radius: 5px;
                font-size: 8.5px;
                font-weight: 700;
                background: rgba(16, 185, 129, 0.18);
                color: #6ee7b7;
                border: 1px solid rgba(16, 185, 129, 0.35);
            }
            .ufhpc-store-left {
                display: flex;
                align-items: center;
                gap: 9px;
                min-width: 0;
            }
            .ufhpc-stock-dot {
                width: 6.5px;
                height: 6.5px;
                border-radius: 50%;
                flex-shrink: 0;
                background: #64748b;
            }
            .ufhpc-stock-dot.instock {
                background: #10b981;
                box-shadow: 0 0 8px rgba(16, 185, 129, 0.65);
            }
            .ufhpc-stock-dot.order {
                background: #f59e0b;
                box-shadow: 0 0 6px rgba(245, 158, 11, 0.5);
            }
            .ufhpc-store-name {
                font-size: 12px;
                font-weight: 600;
                color: #f3f4f6;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-store-right {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 2.5px;
                flex-shrink: 0;
            }
            .ufhpc-store-price {
                font-size: 13px;
                font-weight: 700;
                line-height: 1.2;
                font-variant-numeric: tabular-nums;
                color: #f9fafb;
            }
            .ufhpc-store-price.is-lowest-price,
            .ufhpc-store-row:first-child .ufhpc-store-price {
                color: #34d399;
                font-weight: 800;
            }
            .ufhpc-store-ship {
                font-size: 9.5px;
                line-height: 1.2;
                color: #94a3b8;
            }

            /* Second-Hand Tori/Vinted/Huuto Rows inside .ufhpc-stores-list */
            .ufhpc-tori-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-shrink: 0;
                gap: 10px;
                padding: 9px 12px;
                min-height: 46px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.04);
                text-decoration: none;
                color: #e5e7eb;
                transition: background 0.12s ease;
            }
            .ufhpc-tori-row:last-child {
                border-bottom: none;
            }
            .ufhpc-tori-row:hover {
                background: rgba(255, 255, 255, 0.05);
            }
            .ufhpc-tori-row.is-vinted-row:hover {
                background: rgba(9, 177, 186, 0.08);
            }
            .ufhpc-tori-row.is-huuto-row:hover {
                background: rgba(245, 158, 11, 0.08);
            }
            .ufhpc-tori-thumb {
                width: 32px;
                height: 32px;
                border-radius: 7px;
                object-fit: cover;
                background: rgba(255, 255, 255, 0.06);
                flex-shrink: 0;
            }
            .ufhpc-tori-info {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-width: 0;
                flex: 1;
            }
            .ufhpc-tori-heading {
                font-size: 11.5px;
                font-weight: 600;
                color: #f3f4f6;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-tori-meta {
                display: flex;
                align-items: center;
                gap: 5px;
                font-size: 9.5px;
                color: #94a3b8;
                min-width: 0;
            }
            .ufhpc-tori-loc {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                min-width: 0;
            }
            .ufhpc-tori-date {
                flex-shrink: 0;
                white-space: nowrap;
            }
            .ufhpc-tori-tag {
                display: inline-flex;
                align-items: center;
                flex-shrink: 0;
                white-space: nowrap;
                padding: 1px 5px;
                border-radius: 4px;
                font-size: 9px;
                font-weight: 700;
                background: rgba(244, 63, 94, 0.2);
                color: #fda4af;
                border: 1px solid rgba(244, 63, 94, 0.35);
            }
            .ufhpc-tori-tag.company {
                background: rgba(59, 130, 246, 0.2);
                color: #93c5fd;
                border-color: rgba(59, 130, 246, 0.35);
            }
            .ufhpc-tori-tag.vinted {
                background: rgba(9, 177, 186, 0.2);
                color: #2dd4bf;
                border-color: rgba(9, 177, 186, 0.38);
            }
            .ufhpc-tori-tag.vinted-shield {
                background: rgba(9, 177, 186, 0.14);
                color: #5eead4;
                border-color: rgba(9, 177, 186, 0.3);
            }
            .ufhpc-tori-tag.huuto {
                background: rgba(245, 158, 11, 0.18);
                color: #fbbf24;
                border-color: rgba(245, 158, 11, 0.35);
            }
            .ufhpc-tori-price {
                font-size: 13px;
                font-weight: 800;
                color: #fda4af;
                font-variant-numeric: tabular-nums;
            }

            /* Variant Switcher & Spotlight Search Box */
            .ufhpc-variant-select {
                width: 100%;
                color-scheme: dark;
                background-color: #141724;
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 8px;
                padding: 7px 9px;
                color: #f3f4f6;
                font-size: 11px;
                font-weight: 500;
                outline: none;
                cursor: pointer;
                transition: border-color 0.15s ease;
            }
            .ufhpc-variant-select:focus {
                border-color: #6366f1;
            }
            .ufhpc-variant-select option {
                background-color: #141724;
                color: #f3f4f6;
                padding: 6px;
            }
            .ufhpc-search-wrap {
                position: relative;
                width: 100%;
                margin-top: 2px;
            }
            .ufhpc-search-box {
                display: flex;
                align-items: center;
                background: rgba(0, 0, 0, 0.38);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 9px;
                padding: 3px 4px 3px 9px;
                gap: 7px;
                transition: border-color 0.15s ease, box-shadow 0.15s ease;
            }
            .ufhpc-search-box:focus-within {
                border-color: #6366f1;
                box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.25);
            }
            .ufhpc-search-icon {
                display: flex;
                align-items: center;
                justify-content: center;
                color: #64748b;
                flex-shrink: 0;
            }
            .ufhpc-search-box:focus-within .ufhpc-search-icon {
                color: #818cf8;
            }
            .ufhpc-search-input {
                flex: 1;
                background: transparent;
                border: none;
                padding: 5px 0;
                color: #f3f4f6;
                font-size: 11.5px;
                outline: none;
                font-family: inherit;
                min-width: 0;
            }
            .ufhpc-search-btn {
                background: rgba(255, 255, 255, 0.07);
                border: 1px solid rgba(255, 255, 255, 0.12);
                color: #e5e7eb;
                border-radius: 7px;
                padding: 4.5px 11px;
                font-size: 11px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.15s ease;
                white-space: nowrap;
                flex-shrink: 0;
            }
            .ufhpc-search-btn:hover {
                background: rgba(255, 255, 255, 0.15);
                color: #ffffff;
            }

            /* Live Autocomplete Dropdown Menu */
            .ufhpc-ac-menu {
                position: absolute;
                left: 0;
                right: 0;
                top: calc(100% + 4px);
                background: #121522;
                border: 1px solid rgba(99, 102, 241, 0.45);
                border-radius: 10px;
                box-shadow: 0 16px 36px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.06);
                z-index: 50;
                max-height: 220px;
                overflow-y: auto;
                display: none;
                flex-direction: column;
                padding: 5px;
                gap: 2px;
            }
            .ufhpc-ac-menu.is-upward {
                top: auto;
                bottom: calc(100% + 4px);
            }
            .ufhpc-ac-menu.is-open {
                display: flex;
            }
            .ufhpc-ac-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 7px 9px;
                border-radius: 7px;
                cursor: pointer;
                background: transparent;
                border: none;
                text-align: left;
                color: #f3f4f6;
                width: 100%;
                transition: background 0.12s ease;
            }
            .ufhpc-ac-item:hover,
            .ufhpc-ac-item.is-highlighted {
                background: rgba(99, 102, 241, 0.24);
            }
            .ufhpc-ac-left {
                display: flex;
                flex-direction: column;
                gap: 1px;
                min-width: 0;
                flex: 1;
            }
            .ufhpc-ac-name {
                font-size: 11.5px;
                font-weight: 600;
                color: #f9fafb;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-ac-meta {
                font-size: 9.5px;
                color: #94a3b8;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-ac-price {
                font-size: 12px;
                font-weight: 800;
                color: #34d399;
                flex-shrink: 0;
            }

            /* External Action Buttons */
            .ufhpc-actions {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
                gap: 6px;
            }
            .ufhpc-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
                padding: 7.5px 7px;
                border-radius: 9px;
                font-size: 11px;
                font-weight: 700;
                text-decoration: none;
                transition: all 0.15s ease;
                white-space: nowrap;
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
            }
            .ufhpc-btn:hover {
                transform: translateY(-1px);
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
            }
            .ufhpc-btn.is-zero {
                background: rgba(255, 255, 255, 0.03) !important;
                color: #64748b !important;
                border: 1px solid rgba(255, 255, 255, 0.08) !important;
                opacity: 0.50;
            }
            .ufhpc-btn.is-zero:hover {
                opacity: 0.90;
                color: #cbd5e1 !important;
                border-color: rgba(255, 255, 255, 0.20) !important;
            }
            .ufhpc-btn.is-secondary {
                background: rgba(255, 255, 255, 0.04) !important;
                color: #94a3b8 !important;
                border: 1px solid rgba(255, 255, 255, 0.12) !important;
                opacity: 0.65;
            }
            .ufhpc-btn.is-secondary:hover {
                background: rgba(255, 255, 255, 0.12) !important;
                color: #f1f5f9 !important;
                border-color: rgba(255, 255, 255, 0.24) !important;
                opacity: 1;
            }
            .ufhpc-btn-hinta {
                background: rgba(16, 185, 129, 0.15);
                color: #34d399;
                border: 1px solid rgba(16, 185, 129, 0.38);
            }
            .ufhpc-btn-hinta:hover {
                background: rgba(16, 185, 129, 0.25);
                color: #6ee7b7;
            }
            .ufhpc-btn-hintaopas {
                background: rgba(59, 130, 246, 0.15);
                color: #60a5fa;
                border: 1px solid rgba(59, 130, 246, 0.38);
            }
            .ufhpc-btn-hintaopas:hover {
                background: rgba(59, 130, 246, 0.25);
                color: #93c5fd;
            }
            .ufhpc-btn-hintaseuranta {
                background: rgba(14, 165, 233, 0.15);
                color: #38bdf8;
                border: 1px solid rgba(14, 165, 233, 0.38);
            }
            .ufhpc-btn-hintaseuranta:hover {
                background: rgba(14, 165, 233, 0.26);
                color: #7dd3fc;
            }
            .ufhpc-btn-intersport {
                background: rgba(37, 99, 235, 0.16);
                color: #60a5fa;
                border: 1px solid rgba(37, 99, 235, 0.4);
            }
            .ufhpc-btn-intersport:hover {
                background: rgba(37, 99, 235, 0.28);
                color: #93c5fd;
            }
            .ufhpc-btn-budgetsport {
                background: rgba(234, 88, 12, 0.16);
                color: #fb923c;
                border: 1px solid rgba(234, 88, 12, 0.4);
            }
            .ufhpc-btn-budgetsport:hover {
                background: rgba(234, 88, 12, 0.28);
                color: #fdba74;
            }
            .ufhpc-btn-tori {
                background: rgba(244, 63, 94, 0.15);
                color: #fb7185;
                border: 1px solid rgba(244, 63, 94, 0.38);
            }
            .ufhpc-btn-tori:hover {
                background: rgba(244, 63, 94, 0.25);
                color: #fda4af;
            }
            .ufhpc-btn-vinted {
                background: rgba(9, 177, 186, 0.15);
                color: #2dd4bf;
                border: 1px solid rgba(9, 177, 186, 0.4);
            }
            .ufhpc-btn-vinted:hover {
                background: rgba(9, 177, 186, 0.26);
                color: #5eead4;
            }
            .ufhpc-btn-huuto {
                background: rgba(245, 158, 11, 0.15);
                color: #fbbf24;
                border: 1px solid rgba(245, 158, 11, 0.38);
            }
            .ufhpc-btn-huuto:hover {
                background: rgba(245, 158, 11, 0.26);
                color: #fde68a;
            }

            /* Bargaining Advisor Box */
            .ufhpc-bargain-box {
                margin-top: 10px;
                padding: 11px 13px;
                background: rgba(99, 102, 241, 0.08);
                border: 1px dashed rgba(129, 140, 248, 0.45);
                border-radius: 11px;
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .ufhpc-bargain-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 11px;
                font-weight: 700;
                color: #a5b4fc;
            }
            .ufhpc-bargain-tag {
                font-size: 11px;
                color: #34d399;
            }
            .ufhpc-bargain-quote {
                font-size: 11px;
                color: #e2e8f0;
                font-style: italic;
                background: rgba(0, 0, 0, 0.3);
                padding: 7px 9px;
                border-radius: 7px;
                line-height: 1.35;
            }
            .ufhpc-btn-copy-offer {
                align-self: flex-start;
                background: rgba(99, 102, 241, 0.24);
                color: #c7d2fe;
                border: 1px solid rgba(129, 140, 248, 0.4);
                border-radius: 7px;
                padding: 4px 10px;
                font-size: 10px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .ufhpc-btn-copy-offer:hover {
                background: rgba(99, 102, 241, 0.4);
                color: #ffffff;
            }

            /* Store Bonus Box */
            .ufhpc-bonus-box {
                margin-top: 8px;
                padding: 8px 11px;
                background: rgba(16, 185, 129, 0.08);
                border: 1px solid rgba(16, 185, 129, 0.3);
                border-radius: 9px;
                font-size: 11px;
                color: #d1fae5;
                line-height: 1.35;
            }

            /* Watchlist Modal Drawer */
            .ufhpc-watchlist-modal {
                position: absolute;
                inset: 0;
                background: rgba(13, 16, 25, 0.98);
                backdrop-filter: blur(24px);
                z-index: 100;
                padding: 16px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                border-radius: 18px;
                overflow-y: auto;
            }
            .ufhpc-watchlist-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 13.5px;
                font-weight: 800;
                color: #fbbf24;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                padding-bottom: 8px;
            }
            .ufhpc-watchlist-body {
                display: flex;
                flex-direction: column;
                gap: 8px;
                flex: 1;
            }
            .ufhpc-watchlist-card {
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 9px;
                padding: 9px 11px;
                display: flex;
                flex-direction: column;
                gap: 4px;
            }
            .ufhpc-watchlist-card-top {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-watchlist-card-title {
                font-size: 11px;
                font-weight: 700;
                color: #f1f5f9;
                text-decoration: none;
                line-height: 1.3;
            }
            .ufhpc-watchlist-card-title:hover {
                color: #38bdf8;
                text-decoration: underline;
            }
            .ufhpc-watchlist-del-btn {
                background: transparent;
                border: none;
                cursor: pointer;
                font-size: 12px;
                opacity: 0.6;
                transition: opacity 0.15s ease;
            }
            .ufhpc-watchlist-del-btn:hover {
                opacity: 1;
            }
            .ufhpc-watchlist-card-meta {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 10px;
                color: #94a3b8;
            }
            .ufhpc-watchlist-card-price {
                font-weight: 700;
                color: #34d399;
            }
            .ufhpc-btn-clear-watchlist {
                align-self: center;
                background: rgba(239, 68, 68, 0.12);
                border: 1px solid rgba(239, 68, 68, 0.35);
                color: #f87171;
                font-size: 10px;
                font-weight: 700;
                padding: 5px 12px;
                border-radius: 7px;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .ufhpc-btn-clear-watchlist:hover {
                background: rgba(239, 68, 68, 0.25);
            }

            /* Toast Notification */
            .ufhpc-toast-msg {
                position: fixed;
                bottom: 24px;
                right: 24px;
                background: rgba(13, 16, 25, 0.96);
                border: 1px solid rgba(56, 189, 248, 0.5);
                color: #f8fafc;
                padding: 11px 18px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 700;
                box-shadow: 0 14px 40px rgba(0, 0, 0, 0.65), 0 0 20px rgba(56, 189, 248, 0.25);
                z-index: 2147483647;
                backdrop-filter: blur(16px);
                pointer-events: none;
                transition: opacity 0.25s ease, transform 0.25s ease;
            }
            .ufhpc-toast-msg.is-celebration {
                background: rgba(10, 25, 20, 0.98);
                border: 1.5px solid #10b981;
                color: #ecfdf5;
                box-shadow: 0 16px 45px rgba(0, 0, 0, 0.75), 0 0 30px rgba(16, 185, 129, 0.45);
                animation: ufhpc-update-pulse 2s infinite;
            }

            .ufhpc-empty {
                font-size: 11px;
                color: #94a3b8;
                padding: 9px;
                text-align: center;
                background: rgba(255, 255, 255, 0.02);
                border-radius: 9px;
                border: 1px dashed rgba(255, 255, 255, 0.1);
            }

            /* v9.0 Club Truth Audit, Forecast Chip, EU Cross-Border & Flip Arbitrage */
            .ufhpc-club-audit-box {
                padding: 7px 10px;
                border-radius: 9px;
                font-size: 10.5px;
                line-height: 1.35;
                margin-bottom: 8px;
                border: 1px solid rgba(168, 85, 247, 0.35);
                background: rgba(88, 28, 135, 0.2);
                color: #f3e8ff;
            }
            .ufhpc-club-audit-box.is-fake {
                border-color: rgba(244, 63, 94, 0.5);
                background: rgba(136, 19, 55, 0.25);
                color: #ffe4e6;
            }
            .ufhpc-club-audit-box.is-inflated_anchor {
                border-color: rgba(245, 158, 11, 0.45);
                background: rgba(120, 53, 15, 0.24);
                color: #fef3c7;
            }
            .ufhpc-club-audit-box.is-true_atl {
                border-color: rgba(16, 185, 129, 0.5);
                background: rgba(6, 78, 59, 0.25);
                color: #d1fae5;
            }
            .ufhpc-club-audit-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-weight: 800;
                font-size: 10px;
                letter-spacing: 0.03em;
                margin-bottom: 2px;
            }

            .ufhpc-forecast-chip {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                padding: 5px 9px;
                border-radius: 8px;
                font-size: 10px;
                font-weight: 700;
                margin-bottom: 8px;
                cursor: pointer;
                border: 1px solid rgba(148, 163, 184, 0.22);
                background: rgba(30, 41, 59, 0.55);
                color: #e2e8f0;
                transition: background 0.15s ease, border-color 0.15s ease;
            }
            .ufhpc-forecast-chip:hover {
                border-color: rgba(255, 255, 255, 0.35);
                background: rgba(30, 41, 59, 0.8);
            }
            .ufhpc-forecast-chip.is-buy_now {
                border-color: rgba(16, 185, 129, 0.4);
                background: rgba(6, 78, 59, 0.25);
                color: #a7f3d0;
            }
            .ufhpc-forecast-chip.is-wait_sale,
            .ufhpc-forecast-chip.is-wait_dip {
                border-color: rgba(245, 158, 11, 0.42);
                background: rgba(120, 53, 15, 0.24);
                color: #fde68a;
            }

            .ufhpc-forecast-card {
                padding: 9px 11px;
                border-radius: 10px;
                margin-bottom: 9px;
                background: rgba(15, 23, 42, 0.72);
                border: 1px solid rgba(148, 163, 184, 0.22);
                font-size: 11px;
                line-height: 1.4;
                color: #e2e8f0;
            }
            .ufhpc-forecast-card.is-buy_now {
                border-color: rgba(16, 185, 129, 0.45);
                background: linear-gradient(135deg, rgba(6, 78, 59, 0.32), rgba(15, 23, 42, 0.8));
            }
            .ufhpc-forecast-card.is-wait_sale,
            .ufhpc-forecast-card.is-wait_dip {
                border-color: rgba(245, 158, 11, 0.45);
                background: linear-gradient(135deg, rgba(120, 53, 15, 0.3), rgba(15, 23, 42, 0.8));
            }
            .ufhpc-forecast-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                margin-bottom: 4px;
            }
            .ufhpc-forecast-badge {
                font-weight: 800;
                font-size: 10.5px;
                letter-spacing: 0.03em;
            }
            .ufhpc-forecast-trend {
                font-size: 9.5px;
                color: #94a3b8;
                font-weight: 600;
            }

            .ufhpc-eu-card {
                margin-top: 8px;
                padding: 8px 10px;
                border-radius: 10px;
                background: linear-gradient(135deg, rgba(30, 58, 138, 0.22), rgba(15, 23, 42, 0.72));
                border: 1px solid rgba(96, 165, 250, 0.28);
            }
            .ufhpc-eu-card.is-cheaper-eu {
                border-color: rgba(16, 185, 129, 0.48);
                background: linear-gradient(135deg, rgba(6, 78, 59, 0.28), rgba(30, 58, 138, 0.22));
            }
            .ufhpc-eu-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                margin-bottom: 4px;
            }
            .ufhpc-eu-title {
                display: inline-flex;
                align-items: center;
                gap: 5.5px;
                font-size: 10.5px;
                font-weight: 800;
                color: #bfdbfe;
                letter-spacing: 0.02em;
            }
            .ufhpc-eu-delta {
                font-size: 9.5px;
                font-weight: 800;
                padding: 2px 7px;
                border-radius: 999px;
                background: rgba(148, 163, 184, 0.16);
                color: #cbd5e1;
                border: 1px solid rgba(148, 163, 184, 0.22);
                white-space: nowrap;
                flex-shrink: 0;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-eu-delta.is-save {
                background: rgba(16, 185, 129, 0.22);
                color: #6ee7b7;
                border: 1px solid rgba(16, 185, 129, 0.4);
            }
            .ufhpc-eu-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                text-decoration: none;
                padding: 5px 7px;
                border-radius: 7px;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.07);
                margin-bottom: 6px;
                transition: background 0.15s ease, border-color 0.15s ease;
            }
            .ufhpc-eu-row:hover {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(96, 165, 250, 0.45);
            }
            .ufhpc-eu-prod {
                font-size: 10.5px;
                color: #f1f5f9;
                font-weight: 600;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .ufhpc-eu-math {
                font-size: 9.5px;
                color: #94a3b8;
                margin-top: 1px;
            }
            .ufhpc-eu-total {
                font-size: 12.5px;
                font-weight: 800;
                color: #93c5fd;
                white-space: nowrap;
            }
            .ufhpc-eu-card.is-cheaper-eu .ufhpc-eu-total {
                color: #6ee7b7;
            }
            .ufhpc-eu-hubs {
                display: flex;
                align-items: center;
                gap: 5px;
                flex-wrap: wrap;
            }
            .ufhpc-eu-hub-btn {
                flex: 1 1 auto;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 5px;
                text-align: center;
                text-decoration: none;
                font-size: 10px;
                font-weight: 700;
                padding: 5px 7px;
                border-radius: 7px;
                background: rgba(30, 41, 59, 0.75);
                color: #cbd5e1;
                border: 1px solid rgba(148, 163, 184, 0.22);
                transition: all 0.15s ease;
            }
            .ufhpc-eu-hub-btn:hover {
                background: rgba(59, 130, 246, 0.22);
                color: #ffffff;
                border-color: rgba(96, 165, 250, 0.5);
            }

            .ufhpc-tori-tag.flip-tag {
                background: linear-gradient(135deg, rgba(245, 158, 11, 0.28), rgba(239, 68, 68, 0.28));
                color: #fde68a;
                border: 1px solid rgba(251, 191, 36, 0.55);
                font-weight: 800;
            }
            .ufhpc-flip-card {
                padding: 8px 10px;
                border-radius: 10px;
                margin-bottom: 8px;
                background: linear-gradient(135deg, rgba(120, 53, 15, 0.34), rgba(136, 19, 55, 0.24));
                border: 1px solid rgba(251, 191, 36, 0.48);
                color: #fef3c7;
                font-size: 10.5px;
                line-height: 1.38;
                text-decoration: none;
                display: block;
            }
            .ufhpc-flip-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-weight: 800;
                font-size: 10.5px;
                color: #fde68a;
                margin-bottom: 2px;
            }

            /* Component Bundle & PC Build Deconstruction Styles */
            .ufhpc-bundle-summary {
                background: rgba(0, 0, 0, 0.32);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 12px;
                padding: 10px 12px;
                display: flex;
                flex-direction: column;
                gap: 5px;
                margin-bottom: 2px;
            }
            .ufhpc-bundle-summary-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                font-size: 11px;
                font-weight: 700;
                color: #e2e8f0;
            }
            .ufhpc-bundle-savings-badge {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 2px 7.5px;
                border-radius: 6px;
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 0.02em;
            }
            .ufhpc-bundle-savings-badge.is-save {
                background: rgba(16, 185, 129, 0.2);
                color: #6ee7b7;
                border: 1px solid rgba(16, 185, 129, 0.45);
                box-shadow: 0 0 12px rgba(16, 185, 129, 0.25);
            }
            .ufhpc-bundle-savings-badge.is-pricier {
                background: rgba(239, 68, 68, 0.2);
                color: #fca5a5;
                border: 1px solid rgba(239, 68, 68, 0.45);
            }
            .ufhpc-bundle-summary-math {
                font-size: 10.5px;
                color: #94a3b8;
                line-height: 1.4;
            }
            .ufhpc-bundle-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
                gap: 5px;
                margin-top: 4px;
                margin-bottom: 5px;
            }
            .ufhpc-bgrid-item {
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.06);
                border-radius: 8px;
                padding: 4px 7px;
                display: flex;
                flex-direction: column;
                gap: 1px;
            }
            .ufhpc-bgrid-lbl {
                font-size: 8.5px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                color: #94a3b8;
            }
            .ufhpc-bgrid-val {
                font-size: 12.5px;
                font-weight: 800;
                color: #f8fafc;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-bgrid-val.is-pkg {
                color: #38bdf8;
            }
            .ufhpc-bgrid-val.is-diy-better {
                color: #34d399;
            }
            .ufhpc-bgrid-val.is-store {
                color: #cbd5e1;
            }
            .ufhpc-bundle-verdict-note {
                font-size: 10px;
                color: #cbd5e1;
                line-height: 1.35;
                border-top: 1px solid rgba(255, 255, 255, 0.06);
                padding-top: 4px;
            }
            .ufhpc-bundle-insights {
                display: flex;
                flex-direction: column;
                gap: 4px;
                margin-top: 5px;
            }
            .ufhpc-insight-pill {
                font-size: 9.5px;
                padding: 3.5px 7px;
                border-radius: 6px;
                line-height: 1.35;
                display: flex;
                align-items: center;
                gap: 5px;
            }
            .ufhpc-insight-pill.is-warning {
                background: rgba(245, 158, 11, 0.12);
                border: 1px solid rgba(245, 158, 11, 0.35);
                color: #fde68a;
            }
            .ufhpc-insight-pill.is-info {
                background: rgba(59, 130, 246, 0.12);
                border: 1px solid rgba(59, 130, 246, 0.3);
                color: #93c5fd;
            }
            .ufhpc-component-price-stack {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 1px;
            }
            .ufhpc-comp-market-price {
                font-size: 12.5px;
                font-weight: 800;
                color: #34d399;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-comp-store {
                font-size: 9px;
                font-weight: 700;
                color: #38bdf8;
                margin-left: 3px;
            }
            .ufhpc-comp-store-sub {
                font-size: 9.5px;
                color: #94a3b8;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-components-list {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .ufhpc-component-card {
                background: rgba(0, 0, 0, 0.28);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 10px;
                padding: 8px 11px;
                display: flex;
                flex-direction: column;
                gap: 4px;
                transition: background 0.12s ease, border-color 0.12s ease;
            }
            .ufhpc-component-card:hover {
                background: rgba(255, 255, 255, 0.05);
                border-color: rgba(255, 255, 255, 0.14);
            }
            .ufhpc-component-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-component-role {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                font-size: 9.5px;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #7dd3fc;
            }
            .ufhpc-component-price {
                font-size: 12.5px;
                font-weight: 800;
                color: #34d399;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-component-name {
                font-size: 11px;
                color: #e5e7eb;
                line-height: 1.35;
                word-break: break-word;
            }
            .ufhpc-component-links {
                display: flex;
                align-items: center;
                gap: 5px;
                margin-top: 3px;
            }
            .ufhpc-comp-link-btn {
                display: inline-flex;
                align-items: center;
                gap: 3px;
                padding: 2.5px 7px;
                border-radius: 5px;
                font-size: 9.5px;
                font-weight: 600;
                text-decoration: none;
                color: #cbd5e1;
                background: rgba(255, 255, 255, 0.06);
                border: 1px solid rgba(255, 255, 255, 0.1);
                transition: all 0.12s ease;
            }
            .ufhpc-comp-link-btn:hover {
                color: #ffffff;
                background: rgba(255, 255, 255, 0.12);
                border-color: rgba(255, 255, 255, 0.22);
            }
            .ufhpc-comp-link-btn.is-hinta {
                color: #6ee7b7;
                background: rgba(16, 185, 129, 0.12);
                border-color: rgba(16, 185, 129, 0.28);
            }
            .ufhpc-comp-link-btn.is-hinta:hover {
                background: rgba(16, 185, 129, 0.22);
                color: #a7f3d0;
            }
            .ufhpc-comp-link-btn.is-hist {
                color: #a5b4fc;
                background: rgba(99, 102, 241, 0.12);
                border-color: rgba(99, 102, 241, 0.28);
                cursor: pointer;
            }
            .ufhpc-comp-link-btn.is-hist:hover {
                background: rgba(99, 102, 241, 0.22);
                color: #c7d2fe;
            }

            /* Component Price History Cards (v9.8.2) */
            .ufhpc-bundle-hist-section-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 11px;
                font-weight: 700;
                color: #94a3b8;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                margin: 6px 0 3px 0;
                padding: 0 2px;
            }
            .ufhpc-bundle-hist-sub {
                font-size: 9.5px;
                color: #64748b;
                font-weight: 600;
                text-transform: none;
            }
            .ufhpc-bch-filter-bar {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                padding: 6px 2px 8px 2px;
                margin-bottom: 8px;
            }
            .ufhpc-bch-filter-btn {
                display: inline-flex;
                align-items: center;
                gap: 4.5px;
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.10);
                border-radius: 999px;
                color: #94a3b8;
                font-size: 11px;
                line-height: 1.3;
                font-weight: 600;
                padding: 4px 10px;
                cursor: pointer;
                transition: all 0.15s ease;
                user-select: none;
                box-sizing: border-box;
            }
            .ufhpc-bch-filter-btn:hover {
                background: rgba(255, 255, 255, 0.10);
                color: #f1f5f9;
                border-color: rgba(255, 255, 255, 0.20);
            }
            .ufhpc-bch-filter-btn.is-active {
                background: rgba(16, 185, 129, 0.18);
                border-color: rgba(52, 211, 153, 0.45);
                color: #34d399;
                font-weight: 700;
            }
            .ufhpc-bundle-comp-history-card {
                display: flex;
                flex-direction: column;
                gap: 7px;
                background: rgba(0, 0, 0, 0.22);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 12px;
                padding: 10px 11px 9px 11px;
                margin-bottom: 9px;
            }
            .ufhpc-bch-header {
                display: flex;
                flex-direction: column;
                gap: 4px;
            }
            .ufhpc-bch-header-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-bch-name {
                font-size: 11px;
                font-weight: 700;
                color: #f1f5f9;
                line-height: 1.35;
                word-break: break-word;
            }
            .ufhpc-bch-price-wrap {
                display: flex;
                align-items: center;
                gap: 5px;
                flex-shrink: 0;
            }
            .ufhpc-bch-price {
                font-size: 12px;
                font-weight: 800;
                color: #34d399;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-bch-store {
                font-size: 9.5px;
                color: #94a3b8;
            }
            .ufhpc-bch-link {
                font-size: 9.5px;
                color: #60a5fa;
                text-decoration: none;
                padding: 1px 4px;
                border-radius: 4px;
                background: rgba(96, 165, 250, 0.08);
                transition: background 0.15s ease;
            }
            .ufhpc-bch-link:hover {
                background: rgba(96, 165, 250, 0.18);
            }

            /* Automotive & Vehicle Intelligence Styles */
            .ufhpc-veh-specs-card {
                background: rgba(15, 23, 42, 0.65);
                border: 1px solid rgba(56, 189, 248, 0.25);
                border-radius: 10px;
                padding: 10px 12px;
                margin-bottom: 8px;
            }
            .ufhpc-veh-specs-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                font-size: 12.5px;
                font-weight: 700;
                color: #f8fafc;
            }
            .ufhpc-veh-plate-pill {
                display: inline-flex;
                align-items: center;
                padding: 2px 7px;
                background: #0f172a;
                border: 1.5px solid #38bdf8;
                border-radius: 4px;
                color: #38bdf8;
                font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 0.08em;
                box-shadow: 0 0 8px rgba(56, 189, 248, 0.2);
            }
            .ufhpc-veh-specs-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 4px 8px;
                margin-top: 8px;
                font-size: 11px;
            }
            .ufhpc-vspec-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 4px;
            }
            .ufhpc-vspec-lbl {
                color: #94a3b8;
            }
            .ufhpc-vspec-val {
                color: #e2e8f0;
                font-weight: 600;
            }
            .ufhpc-veh-dealers-list {
                display: flex;
                flex-direction: column;
                gap: 4px;
                margin-top: 6px;
            }
            .ufhpc-veh-dealer-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 6.5px 9px;
                background: rgba(30, 41, 59, 0.6);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 7px;
                text-decoration: none;
                color: #f1f5f9;
                font-size: 11.5px;
                transition: all 0.15s ease;
            }
            .ufhpc-veh-dealer-row:hover {
                background: rgba(56, 189, 248, 0.12);
                border-color: rgba(56, 189, 248, 0.4);
                transform: translateX(1px);
            }
            .ufhpc-veh-dealer-left {
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .ufhpc-veh-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                flex-shrink: 0;
            }
            .ufhpc-veh-dealer-name {
                font-weight: 600;
            }
            .ufhpc-veh-dealer-badge {
                font-size: 9.5px;
                padding: 1px 5px;
                border-radius: 4px;
                background: rgba(255, 255, 255, 0.08);
                color: #94a3b8;
            }
            .ufhpc-veh-dealer-arrow {
                font-size: 10.5px;
                color: #38bdf8;
                font-weight: 700;
            }
            .ufhpc-veh-stats-grid {
                display: grid;
                grid-template-columns: 1fr 1fr 1fr;
                gap: 5px;
                margin: 8px 0;
            }
            .ufhpc-veh-stat {
                background: rgba(15, 23, 42, 0.6);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 7px;
                padding: 5px 6px;
                text-align: center;
            }
            .ufhpc-veh-stat-label {
                font-size: 8.5px;
                text-transform: uppercase;
                letter-spacing: 0.03em;
                color: #94a3b8;
                font-weight: 700;
            }
            .ufhpc-veh-stat-value {
                font-size: 12.5px;
                font-weight: 800;
                color: #38bdf8;
                margin: 2px 0;
            }
            .ufhpc-veh-stat-sub {
                font-size: 8.5px;
                color: #64748b;
            }
            .ufhpc-veh-table {
                background: rgba(15, 23, 42, 0.7);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 8px;
                overflow: hidden;
                font-size: 10.5px;
                margin-top: 6px;
            }
            .ufhpc-veh-table-head {
                display: grid;
                grid-template-columns: 1.1fr 1.2fr 1.1fr 1fr;
                padding: 5px 8px;
                background: rgba(255, 255, 255, 0.04);
                color: #94a3b8;
                font-size: 9.5px;
                font-weight: 700;
            }
            .ufhpc-veh-table-row {
                display: grid;
                grid-template-columns: 1.1fr 1.2fr 1.1fr 1fr;
                padding: 4.5px 8px;
                border-top: 1px solid rgba(255, 255, 255, 0.04);
                color: #cbd5e1;
                align-items: center;
            }
            .ufhpc-veh-table-row.is-current {
                background: rgba(16, 185, 129, 0.12);
                color: #34d399;
                font-weight: 700;
            }
            .ufhpc-veh-val {
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-veh-delta.is-loss {
                color: #94a3b8;
            }
            .ufhpc-btn-hedin {
                background: rgba(56, 189, 248, 0.16);
                color: #38bdf8;
                border: 1px solid rgba(56, 189, 248, 0.38);
            }
            .ufhpc-btn-hedin:hover {
                background: rgba(56, 189, 248, 0.28);
                color: #7dd3fc;
            }
            .ufhpc-btn-auto1 {
                background: rgba(245, 158, 11, 0.16);
                color: #fbbf24;
                border: 1px solid rgba(245, 158, 11, 0.38);
            }
            .ufhpc-btn-auto1:hover {
                background: rgba(245, 158, 11, 0.28);
                color: #fde68a;
            }
            .ufhpc-btn-kamux {
                background: rgba(16, 185, 129, 0.16);
                color: #34d399;
                border: 1px solid rgba(16, 185, 129, 0.38);
            }
            .ufhpc-btn-kamux:hover {
                background: rgba(16, 185, 129, 0.28);
                color: #6ee7b7;
            }
            .ufhpc-btn-saka {
                background: rgba(239, 68, 68, 0.16);
                color: #f87171;
                border: 1px solid rgba(239, 68, 68, 0.38);
            }
            .ufhpc-btn-saka:hover {
                background: rgba(239, 68, 68, 0.28);
                color: #fca5a5;
            }
            .ufhpc-btn-rintajouppi {
                background: rgba(99, 102, 241, 0.16);
                color: #818cf8;
                border: 1px solid rgba(99, 102, 241, 0.38);
            }
            .ufhpc-btn-rintajouppi:hover {
                background: rgba(99, 102, 241, 0.28);
                color: #a5b4fc;
            }
            .ufhpc-btn-kauto {
                background: rgba(236, 72, 153, 0.16);
                color: #f472b6;
                border: 1px solid rgba(236, 72, 153, 0.38);
            }
            .ufhpc-btn-kauto:hover {
                background: rgba(236, 72, 153, 0.28);
                color: #fbcfe8;
            }
            .ufhpc-btn-nettiauto {
                background: rgba(249, 115, 22, 0.16);
                color: #fb923c;
                border: 1px solid rgba(249, 115, 22, 0.38);
            }
            .ufhpc-btn-nettiauto:hover {
                background: rgba(249, 115, 22, 0.28);
                color: #fdba74;
            }

            /* =====================================================================
               HINTATUTKA v10.0 — PREMIUM DESIGN SYSTEM (HERO, GAUGE, SHIMMER, POPOVER, LIGHT MODE)
               ===================================================================== */
            .ufhpc-header-bar {
                position: relative;
                min-height: 28px;
                flex-wrap: nowrap;
            }
            .ufhpc-brand-top {
                flex-wrap: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                gap: 6px;
            }
            .ufhpc-brand-store {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                color: var(--ht-text-sec);
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .ufhpc-brand-dot {
                opacity: 0.4;
                font-size: 10px;
            }
            .ufhpc-brand-source {
                font-size: 10px;
                font-weight: 600;
                color: var(--ht-text-faint);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-match-badge {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 1.5px 6px;
                border-radius: 999px;
                font-size: 9px;
                font-weight: 700;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                white-space: nowrap;
                border: 1px solid var(--ht-border);
                background: var(--ht-surface);
                color: var(--ht-text-muted);
            }
            .ufhpc-match-badge.is-verified {
                color: #34d399;
                background: rgba(16, 185, 129, 0.12);
                border-color: rgba(16, 185, 129, 0.28);
            }
            .ufhpc-match-badge.is-fuzzy {
                color: #fbbf24;
                background: rgba(245, 158, 11, 0.12);
                border-color: rgba(245, 158, 11, 0.30);
            }
            .ufhpc-match-dot {
                width: 5px;
                height: 5px;
                border-radius: 50%;
                background: currentColor;
                flex-shrink: 0;
            }
            .ufhpc-wrong-match-btn {
                background: transparent;
                border: 1px solid var(--ht-border);
                color: var(--ht-text-faint);
                font-family: inherit;
                font-size: 9px;
                font-weight: 700;
                padding: 1.5px 6px;
                border-radius: 999px;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.14s ease;
            }
            .ufhpc-wrong-match-btn:hover {
                color: #fda4af;
                border-color: rgba(244, 63, 94, 0.38);
                background: rgba(244, 63, 94, 0.12);
            }
            .ufhpc-wrapper.is-light .ufhpc-match-badge.is-verified {
                color: #047857;
                background: rgba(16, 185, 129, 0.12);
                border-color: rgba(16, 185, 129, 0.30);
            }
            .ufhpc-wrapper.is-light .ufhpc-match-badge.is-fuzzy {
                color: #b45309;
                background: rgba(245, 158, 11, 0.12);
                border-color: rgba(217, 119, 6, 0.30);
            }
            .ufhpc-wrapper.is-light .ufhpc-wrong-match-btn:hover {
                color: #be123c;
                border-color: rgba(225, 29, 72, 0.35);
                background: rgba(244, 63, 94, 0.10);
            }
            .ufhpc-icon-btn {
                position: relative;
                background: var(--ht-surface);
                border: 1px solid var(--ht-border);
                color: var(--ht-text-muted);
                height: 28px;
                min-width: 28px;
                padding: 0 6px;
                border-radius: 8px;
            }
            .ufhpc-icon-btn:hover {
                background: var(--ht-surface-hover);
                color: var(--ht-text);
                border-color: var(--ht-border-strong);
                transform: translateY(-0.5px);
            }
            .ufhpc-icon-dot {
                position: absolute;
                top: 4px;
                right: 4px;
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #10b981;
                box-shadow: 0 0 6px #10b981;
            }

            /* Frosted Settings Overflow Popover */
            .ufhpc-popover-wrap {
                position: relative;
                display: inline-flex;
            }
            .ufhpc-popover {
                position: absolute;
                top: calc(100% + 6px);
                right: 0;
                width: 236px;
                background: var(--ht-popover-bg);
                backdrop-filter: blur(28px) saturate(180%);
                -webkit-backdrop-filter: blur(28px) saturate(180%);
                border: 1px solid var(--ht-border-strong);
                border-radius: 13px;
                box-shadow: 0 18px 48px rgba(0, 0, 0, 0.52), var(--ht-specular);
                padding: 7px;
                display: none;
                flex-direction: column;
                gap: 4px;
                z-index: 140;
                animation: ufhpc-pop-in 0.16s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ufhpc-popover.is-open {
                display: flex;
            }
            @keyframes ufhpc-pop-in {
                from { opacity: 0; transform: translateY(-4px) scale(0.97); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }
            .ufhpc-pop-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                width: 100%;
                background: transparent;
                border: none;
                color: var(--ht-text-sec);
                font-family: inherit;
                font-size: 11.5px;
                font-weight: 600;
                padding: 7px 8px;
                border-radius: 8px;
                cursor: pointer;
                text-align: left;
                text-decoration: none;
                transition: background 0.12s ease, color 0.12s ease;
            }
            .ufhpc-pop-row:hover {
                background: var(--ht-surface-hover);
                color: var(--ht-text);
            }
            .ufhpc-pop-row-left {
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }
            .ufhpc-pop-row-right {
                font-size: 10.5px;
                color: var(--ht-text-muted);
                font-weight: 700;
            }
            .ufhpc-pop-sep {
                height: 1px;
                background: var(--ht-border);
                margin: 2px 4px;
            }
            .ufhpc-theme-seg {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 3px;
                padding: 3px;
                background: var(--ht-well);
                border: 1px solid var(--ht-border);
                border-radius: 9px;
                margin: 2px 2px 3px 2px;
            }
            .ufhpc-theme-opt {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
                padding: 5px 4px;
                border-radius: 6px;
                border: 1px solid transparent;
                background: transparent;
                color: var(--ht-text-muted);
                font-family: inherit;
                font-size: 10px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.14s ease;
            }
            .ufhpc-theme-opt:hover {
                color: var(--ht-text);
            }
            .ufhpc-theme-opt.is-active {
                background: var(--ht-surface-hover);
                color: var(--ht-text);
                border-color: var(--ht-border-strong);
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
            }
            .ufhpc-pop-shortcuts {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 4px 8px 2px 8px;
                font-size: 9.5px;
                color: var(--ht-text-faint);
            }
            .ufhpc-kbd {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                min-width: 18px;
                height: 18px;
                padding: 0 5px;
                border-radius: 5px;
                background: var(--ht-surface);
                border: 1px solid var(--ht-border-strong);
                color: var(--ht-text-muted);
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
                font-size: 9.5px;
                font-weight: 700;
                flex-shrink: 0;
            }

            /* Unified Hero Summary Card + Price Position Spectrum */
            .ufhpc-hero-card {
                position: relative;
                padding: 13px 14px 12px 14px;
                border-radius: 14px;
                background: linear-gradient(155deg, var(--status-bg, rgba(99, 102, 241, 0.12)) 0%, var(--ht-surface) 62%, var(--ht-well) 100%);
                border: 1px solid var(--status-border, var(--ht-border));
                box-shadow: var(--ht-specular);
                display: flex;
                flex-direction: column;
                gap: 9px;
                overflow: hidden;
            }
            .ufhpc-hero-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-hero-pill {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 3px 8.5px;
                border-radius: 999px;
                background: var(--status-bg, rgba(99, 102, 241, 0.16));
                border: 1px solid var(--status-border, rgba(99, 102, 241, 0.4));
                color: var(--status-bright, #818cf8);
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-hero-delta {
                font-size: 11px;
                font-weight: 800;
                color: var(--ht-text);
                background: var(--ht-well);
                border: 1px solid var(--ht-border-strong);
                padding: 2.5px 8px;
                border-radius: 999px;
                white-space: nowrap;
                font-variant-numeric: tabular-nums;
                flex-shrink: 0;
            }
            .ufhpc-hero-prices {
                display: grid;
                grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
                gap: 10px;
                align-items: end;
            }
            .ufhpc-hero-col {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-width: 0;
            }
            .ufhpc-hero-col.is-right {
                align-items: flex-end;
                text-align: right;
                padding-left: 10px;
                border-left: 1px solid var(--ht-border);
            }
            .ufhpc-hero-lbl {
                font-size: 9.5px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: var(--ht-text-muted);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                max-width: 100%;
            }
            .ufhpc-hero-main-price {
                font-size: 22px;
                font-weight: 800;
                line-height: 1.1;
                letter-spacing: -0.03em;
                font-variant-numeric: tabular-nums;
                color: var(--status-bright, var(--ht-text));
                white-space: nowrap;
            }
            .ufhpc-hero-sec-price {
                font-size: 16.5px;
                font-weight: 800;
                line-height: 1.18;
                letter-spacing: -0.02em;
                font-variant-numeric: tabular-nums;
                color: var(--ht-text);
                white-space: nowrap;
            }
            .ufhpc-hero-sub {
                font-size: 10px;
                color: var(--ht-text-muted);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                max-width: 100%;
            }
            .ufhpc-hero-note {
                font-size: 10.5px;
                color: var(--ht-text-sec);
                line-height: 1.38;
                padding-top: 2px;
            }

            /* Price Position Spectrum Gauge */
            .ufhpc-spectrum {
                display: flex;
                flex-direction: column;
                gap: 4px;
                padding-top: 3px;
            }
            .ufhpc-spectrum-track {
                position: relative;
                height: 5px;
                border-radius: 999px;
                background: linear-gradient(90deg, #10b981 0%, #34d399 22%, #f59e0b 58%, #ef4444 100%);
                box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
            }
            .ufhpc-spectrum-track.is-narrow-good {
                background: linear-gradient(90deg, #059669 0%, #10b981 52%, #34d399 82%, #f59e0b 100%);
            }
            .ufhpc-spectrum-marker {
                position: absolute;
                top: 50%;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #ffffff;
                border: 2.5px solid var(--status-color, #10b981);
                box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.35), 0 2px 8px rgba(0, 0, 0, 0.45);
                transform: translate(-50%, -50%);
                transition: left 0.35s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ufhpc-spectrum-labels {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 9.5px;
                font-weight: 600;
                color: var(--ht-text-muted);
                font-variant-numeric: tabular-nums;
            }

            /* Store Brand Monograms, Proportional Bars & Relative Deltas */
            .ufhpc-store-row {
                position: relative;
                overflow: hidden;
                padding: 9.5px 12px;
                min-height: 46px;
                flex-shrink: 0;
                background: transparent;
            }
            .ufhpc-store-row.is-current-store,
            .ufhpc-store-row.is-club-offer {
                padding-left: 10px;
            }
            .ufhpc-store-bar {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                width: var(--bar-pct, 0%);
                background: linear-gradient(90deg, rgba(148, 163, 184, 0.065), rgba(148, 163, 184, 0.015));
                pointer-events: none;
                transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ufhpc-store-row.is-cheapest .ufhpc-store-bar {
                background: linear-gradient(90deg, rgba(16, 185, 129, 0.13), rgba(16, 185, 129, 0.02));
            }
            .ufhpc-store-left, .ufhpc-store-right {
                position: relative;
                z-index: 1;
            }
            .ufhpc-store-avatar,
            .ufhpc-store-logo-tile {
                position: relative;
                width: 24px;
                height: 24px;
                border-radius: 7.5px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                overflow: visible;
                transition: background 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
            }
            .ufhpc-store-logo-tile.is-header {
                width: 18px;
                height: 18px;
                border-radius: 5.5px;
            }
            .ufhpc-store-logo-tile.is-hub {
                width: 15px;
                height: 15px;
                border-radius: 4.5px;
            }
            .ufhpc-store-monogram {
                position: absolute;
                inset: 0;
                border-radius: inherit;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 10.5px;
                font-weight: 800;
                color: #ffffff;
                letter-spacing: -0.02em;
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
                transition: opacity 0.18s ease;
            }
            .ufhpc-store-logo-tile.is-header .ufhpc-store-monogram {
                font-size: 9px;
            }
            .ufhpc-store-logo-tile.is-hub .ufhpc-store-monogram {
                font-size: 8px;
            }
            .ufhpc-store-logo-tile.has-logo {
                background: rgba(255, 255, 255, 0.96);
                border: 1px solid rgba(255, 255, 255, 0.24);
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28), inset 0 1px 0 #ffffff;
            }
            .ufhpc-store-logo-tile.has-logo .ufhpc-store-monogram {
                opacity: 0;
            }
            .ufhpc-store-logo-img {
                position: relative;
                z-index: 1;
                width: 17px;
                height: 17px;
                object-fit: contain;
                border-radius: 4px;
                opacity: 0;
                transition: opacity 0.18s ease;
                display: block;
                pointer-events: none;
            }
            .ufhpc-store-logo-tile.is-header .ufhpc-store-logo-img {
                width: 13px;
                height: 13px;
                border-radius: 3px;
            }
            .ufhpc-store-logo-tile.is-hub .ufhpc-store-logo-img {
                width: 11px;
                height: 11px;
                border-radius: 2.5px;
            }
            .ufhpc-store-logo-img.is-loaded {
                opacity: 1;
            }
            .ufhpc-store-avatar .ufhpc-stock-dot,
            .ufhpc-store-logo-tile .ufhpc-stock-dot {
                position: absolute;
                right: -2.5px;
                bottom: -2.5px;
                z-index: 2;
                width: 7.5px;
                height: 7.5px;
                border: 1.5px solid #0d111a;
            }
            .ufhpc-tab.is-active-stores .ufhpc-svg-ico { color: #10b981; }
            .ufhpc-tab.is-active-used .ufhpc-svg-ico { color: #f43f5e; }
            .ufhpc-tab.is-active-history .ufhpc-svg-ico { color: #6366f1; }
            .ufhpc-tab.is-active-bundle .ufhpc-svg-ico { color: #38bdf8; }
            .ufhpc-store-delta {
                display: inline-flex;
                align-items: center;
                font-size: 9.5px;
                font-weight: 800;
                padding: 1.5px 6px;
                border-radius: 6px;
                background: var(--ht-surface);
                color: var(--ht-text-muted);
                border: 1px solid transparent;
                font-variant-numeric: tabular-nums;
                margin-left: 5px;
                letter-spacing: -0.01em;
            }
            .ufhpc-store-delta.is-delta-mild {
                background: rgba(245, 158, 11, 0.14);
                color: #fbbf24;
                border-color: rgba(245, 158, 11, 0.28);
            }
            .ufhpc-store-delta.is-delta-mid {
                background: rgba(249, 115, 22, 0.15);
                color: #fb923c;
                border-color: rgba(249, 115, 22, 0.30);
            }
            .ufhpc-store-delta.is-delta-high {
                background: rgba(244, 63, 94, 0.16);
                color: #fb7185;
                border-color: rgba(244, 63, 94, 0.32);
            }
            .ufhpc-store-price-line {
                display: inline-flex;
                align-items: center;
                gap: 4px;
            }

            /* Animated Tab Pane Entrance & Modern Segmented Tabs */
            @keyframes ufhpc-pane-in {
                from { opacity: 0; transform: translateY(3px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .ufhpc-tab-pane.is-animating {
                animation: ufhpc-pane-in 0.18s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ufhpc-tab {
                gap: 4px;
            }
            .ufhpc-tab-label {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                min-width: 0;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ufhpc-tabs.has-4-tabs .ufhpc-tab-badge {
                background: transparent;
                padding: 0 2px;
                font-size: 9.5px;
                opacity: 0.72;
            }
            .ufhpc-tabs.has-4-tabs .ufhpc-tab.is-active .ufhpc-tab-badge {
                background: transparent;
                opacity: 0.95;
            }

            /* Shimmer Skeleton Loaders */
            @keyframes ufhpc-shimmer {
                0% { background-position: -220% 0; }
                100% { background-position: 220% 0; }
            }
            .ufhpc-skel {
                display: inline-block;
                border-radius: 6px;
                background: linear-gradient(90deg, var(--ht-surface) 25%, var(--ht-surface-hover) 50%, var(--ht-surface) 75%);
                background-size: 220% 100%;
                animation: ufhpc-shimmer 1.45s ease-in-out infinite;
            }
            .ufhpc-skel-hero {
                display: flex;
                flex-direction: column;
                gap: 9px;
                padding: 13px 14px;
                border-radius: 14px;
                background: var(--ht-surface);
                border: 1px solid var(--ht-border);
            }
            .ufhpc-skel-list {
                display: flex;
                flex-direction: column;
                border-radius: 12px;
                background: var(--ht-well);
                border: 1px solid var(--ht-border);
                overflow: hidden;
            }
            .ufhpc-skel-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 9px 11px;
                border-bottom: 1px solid var(--ht-border);
            }
            .ufhpc-skel-row:last-child {
                border-bottom: none;
            }

            /* Apple Stocks / TradingView Pro Chart Enhancements */
            @keyframes ufhpc-beacon-pulse {
                0% { r: 4.5; opacity: 0.55; }
                70% { r: 10.5; opacity: 0; }
                100% { r: 10.5; opacity: 0; }
            }
            .ufhpc-chart-box {
                background: var(--ht-card-bg);
                border: 1px solid var(--ht-border);
                border-radius: 14px;
                padding: 12px 13px 10px 13px;
                box-shadow: var(--ht-card-shadow);
                gap: 8px;
            }
            .ufhpc-chart-top-row {
                display: flex;
                align-items: flex-start;
                justify-content: space-between;
                gap: 8px;
            }
            .ufhpc-chart-head-left {
                display: flex;
                flex-direction: column;
                gap: 2px;
                min-width: 0;
            }
            .ufhpc-chart-head-right {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 3px;
                flex-shrink: 0;
            }
            .ufhpc-chart-price {
                font-size: 16px;
                font-weight: 800;
                letter-spacing: -0.025em;
                line-height: 1.1;
            }
            .ufhpc-chart-change-pill {
                display: inline-flex;
                align-items: center;
                gap: 3px;
                font-size: 9.5px;
                font-weight: 800;
                padding: 1.5px 6.5px;
                border-radius: 999px;
                font-variant-numeric: tabular-nums;
                background: var(--ht-surface);
                color: var(--ht-text-muted);
                border: 1px solid var(--ht-border);
            }
            .ufhpc-chart-change-pill.is-down {
                background: rgba(16, 185, 129, 0.14);
                color: #34d399;
                border-color: rgba(16, 185, 129, 0.34);
            }
            .ufhpc-chart-change-pill.is-up {
                background: rgba(244, 63, 94, 0.14);
                color: #fb7185;
                border-color: rgba(244, 63, 94, 0.34);
            }
            .ufhpc-chart-kpis {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 6px;
            }
            .ufhpc-chart-kpi {
                display: flex;
                flex-direction: column;
                gap: 1.5px;
                padding: 6px 8px;
                border-radius: 9px;
                background: var(--ht-surface);
                border: 1px solid var(--ht-border);
                min-width: 0;
            }
            .ufhpc-chart-kpi-lbl {
                font-size: 8.5px;
                font-weight: 700;
                letter-spacing: 0.06em;
                text-transform: uppercase;
                color: var(--ht-text-faint);
            }
            .ufhpc-chart-kpi-val {
                font-size: 11.5px;
                font-weight: 800;
                color: var(--ht-text);
                font-variant-numeric: tabular-nums;
                white-space: nowrap;
            }
            .ufhpc-chart-kpi-val.is-atl {
                color: #34d399;
            }
            .ufhpc-chart-kpi-val.is-tori {
                color: #fb7185;
            }
            .ufhpc-chart-controls-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
            }
            .ufhpc-chart-ranges {
                display: inline-flex;
                align-items: center;
                gap: 2px;
                padding: 2.5px;
                border-radius: 9px;
                background: var(--ht-well);
                border: 1px solid var(--ht-border);
            }
            .ufhpc-chart-range-btn {
                background: transparent;
                border: 1px solid transparent;
                color: var(--ht-text-muted);
                font-family: inherit;
                font-size: 9.5px;
                font-weight: 700;
                padding: 3px 8px;
                border-radius: 6.5px;
                cursor: pointer;
                transition: all 0.14s ease;
            }
            .ufhpc-chart-range-btn:hover {
                color: var(--ht-text);
            }
            .ufhpc-chart-range-btn.is-active {
                background: var(--ht-surface-hover);
                border-color: var(--ht-border-strong);
                color: var(--ht-text);
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
            }
            .ufhpc-svg-wrap {
                position: relative;
                width: 100%;
                height: auto;
                aspect-ratio: 332 / 140;
                margin-top: 2px;
            }
            .ufhpc-svg {
                width: 100%;
                height: 100%;
                display: block;
                cursor: crosshair;
                overflow: visible;
            }
            .ufhpc-chart-beacon {
                animation: ufhpc-beacon-pulse 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
            }
            .ufhpc-chart-yaxis-svg {
                font-size: 8.5px;
                font-weight: 700;
                fill: var(--ht-text-faint);
                font-variant-numeric: tabular-nums;
                font-family: inherit;
            }
            .ufhpc-chart-xaxis-svg {
                font-size: 8.5px;
                font-weight: 600;
                fill: var(--ht-text-faint);
                font-variant-numeric: tabular-nums;
                font-family: inherit;
            }
            .ufhpc-chart-cur-tag-bg {
                fill: var(--status-color, #10b981);
            }
            .ufhpc-chart-cur-tag-txt {
                font-size: 8px;
                font-weight: 800;
                fill: #ffffff;
                font-variant-numeric: tabular-nums;
                font-family: inherit;
            }
            .ufhpc-chart-tooltip {
                position: absolute;
                top: 2px;
                left: 50%;
                transform: translateX(-50%);
                background: var(--ht-popover-bg);
                backdrop-filter: blur(18px) saturate(180%);
                -webkit-backdrop-filter: blur(18px) saturate(180%);
                border: 1px solid var(--ht-border-strong);
                border-radius: 10px;
                padding: 5.5px 9px;
                box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36);
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.12s ease, left 0.08s ease-out;
                z-index: 10;
                white-space: nowrap;
                max-width: 230px;
            }
            .ufhpc-chart-tooltip.is-visible {
                opacity: 1;
            }
            .ufhpc-chart-tt-head {
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .ufhpc-chart-tt-price {
                font-size: 12px;
                font-weight: 800;
                color: #34d399;
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-chart-tt-price.is-tori {
                color: #fb7185;
            }
            .ufhpc-chart-tt-delta {
                font-size: 9px;
                font-weight: 800;
                padding: 1px 5px;
                border-radius: 999px;
                background: var(--ht-surface);
                color: var(--ht-text-muted);
                font-variant-numeric: tabular-nums;
            }
            .ufhpc-chart-tt-meta {
                font-size: 9.5px;
                color: var(--ht-text-muted);
                margin-top: 1px;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            /* v10.3 Luxury Surface & Micro-Interaction Polish */
            .ufhpc-hero-card::after {
                content: '';
                position: absolute;
                top: -42px;
                right: -36px;
                width: 140px;
                height: 140px;
                border-radius: 50%;
                background: radial-gradient(circle, var(--status-bg, rgba(16, 185, 129, 0.18)) 0%, transparent 72%);
                pointer-events: none;
                z-index: 0;
            }
            .ufhpc-hero-card > * {
                position: relative;
                z-index: 1;
            }
            .ufhpc-hero-main-price {
                font-size: 23.5px;
                letter-spacing: -0.035em;
            }
            .ufhpc-icon-btn:active,
            .ufhpc-pill-btn:active,
            .ufhpc-btn:active,
            .ufhpc-search-btn:active {
                transform: scale(0.95);
            }
            .ufhpc-store-ext {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                color: var(--ht-text-faint);
                width: 0;
                overflow: hidden;
                opacity: 0;
                margin-left: 0;
                transition: width 0.16s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.14s ease, margin-left 0.16s ease, color 0.14s ease;
            }
            .ufhpc-store-row:hover .ufhpc-store-ext {
                width: 12px;
                margin-left: 4px;
                opacity: 0.88;
                color: var(--ht-text);
            }
            /* Instant Frosted Micro-Tooltips on Header Icon Buttons */
            .ufhpc-icon-btn[data-tip]::after {
                content: attr(data-tip);
                position: absolute;
                top: calc(100% + 6px);
                left: 50%;
                transform: translateX(-50%) translateY(-2px);
                padding: 4px 8px;
                border-radius: 7px;
                background: var(--ht-popover-bg);
                backdrop-filter: blur(14px);
                -webkit-backdrop-filter: blur(14px);
                border: 1px solid var(--ht-border-strong);
                color: var(--ht-text);
                font-size: 10px;
                font-weight: 700;
                white-space: nowrap;
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.32);
                opacity: 0;
                pointer-events: none;
                z-index: 160;
                transition: opacity 0.14s ease, transform 0.14s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ufhpc-icon-btn[data-tip]:hover::after {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            #ufhpc-more-btn[data-tip]::after,
            .ufhpc-icon-btn.ufhpc-btn-close[data-tip]::after {
                left: auto;
                right: 0;
                transform: translateY(-2px);
            }
            #ufhpc-more-btn[data-tip]:hover::after,
            .ufhpc-icon-btn.ufhpc-btn-close[data-tip]:hover::after {
                transform: translateY(0);
            }
            #ufhpc-more-btn.is-active-compare[data-tip]:hover::after {
                opacity: 0;
            }
            .ufhpc-forecast-card {
                border-left: 3px solid #6366f1;
                box-shadow: var(--ht-card-shadow);
                border-radius: 12px;
                padding: 10px 12px;
            }
            .ufhpc-forecast-card.is-buy_now {
                border-left-color: #10b981;
            }
            .ufhpc-forecast-card.is-wait_sale,
            .ufhpc-forecast-card.is-wait_dip {
                border-left-color: #f59e0b;
            }

            /* =====================================================================
               ADAPTIVE FROSTED LIGHT MODE (.ufhpc-wrapper.is-light)
               ===================================================================== */
            .ufhpc-wrapper.is-light {
                color-scheme: light;
                --ht-bg: rgba(249, 250, 253, 0.92);
                --ht-surface: rgba(15, 23, 42, 0.036);
                --ht-surface-hover: rgba(15, 23, 42, 0.075);
                --ht-well: rgba(15, 23, 42, 0.048);
                --ht-card-bg: rgba(255, 255, 255, 0.86);
                --ht-card-shadow: 0 1px 2px rgba(15, 23, 42, 0.05), 0 6px 18px -4px rgba(15, 23, 42, 0.06);
                --ht-chart-dot-stroke: #ffffff;
                --ht-border: rgba(15, 23, 42, 0.09);
                --ht-border-strong: rgba(15, 23, 42, 0.16);
                --ht-text: #0f172a;
                --ht-text-sec: #334155;
                --ht-text-muted: #64748b;
                --ht-text-faint: #94a3b8;
                --ht-specular: inset 0 1px 0 rgba(255, 255, 255, 0.9);
                --ht-shadow: 0 20px 52px -12px rgba(15, 23, 42, 0.18), 0 4px 16px rgba(15, 23, 42, 0.08);
                --ht-popover-bg: rgba(255, 255, 255, 0.97);
            }
            .ufhpc-wrapper.is-light .ufhpc-product-title,
            .ufhpc-wrapper.is-light .ufhpc-store-name,
            .ufhpc-wrapper.is-light .ufhpc-store-price,
            .ufhpc-wrapper.is-light .ufhpc-tori-heading,
            .ufhpc-wrapper.is-light .ufhpc-search-input,
            .ufhpc-wrapper.is-light .ufhpc-ac-name,
            .ufhpc-wrapper.is-light .ufhpc-vspec-val,
            .ufhpc-wrapper.is-light .ufhpc-veh-specs-header,
            .ufhpc-wrapper.is-light .ufhpc-bch-name,
            .ufhpc-wrapper.is-light .ufhpc-watchlist-card-title {
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-store-price.is-lowest-price,
            .ufhpc-wrapper.is-light .ufhpc-store-row:first-child .ufhpc-store-price,
            .ufhpc-wrapper.is-light .ufhpc-chart-price,
            .ufhpc-wrapper.is-light .ufhpc-chart-tt-price,
            .ufhpc-wrapper.is-light .ufhpc-ac-price {
                color: #059669;
            }
            .ufhpc-wrapper.is-light .ufhpc-hero-main-price {
                color: var(--status-color, #0f172a);
            }
            .ufhpc-wrapper.is-light .ufhpc-hero-pill {
                color: var(--status-color, #4f46e5);
            }
            .ufhpc-wrapper.is-light .ufhpc-tabs {
                background: rgba(15, 23, 42, 0.055);
                border-color: rgba(15, 23, 42, 0.09);
            }
            .ufhpc-wrapper.is-light .ufhpc-tab {
                color: #64748b;
            }
            .ufhpc-wrapper.is-light .ufhpc-tab:hover {
                color: #0f172a;
                background: rgba(15, 23, 42, 0.04);
            }
            .ufhpc-wrapper.is-light .ufhpc-tab.is-active {
                background: #ffffff;
                color: #0f172a;
                border-color: rgba(15, 23, 42, 0.11);
                box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
            }
            .ufhpc-wrapper.is-light .ufhpc-tab-badge {
                background: rgba(15, 23, 42, 0.07);
                color: #475569;
            }
            .ufhpc-wrapper.is-light .ufhpc-stores-list,
            .ufhpc-wrapper.is-light .ufhpc-chart-box,
            .ufhpc-wrapper.is-light .ufhpc-bundle-comp-history-card,
            .ufhpc-wrapper.is-light .ufhpc-veh-table,
            .ufhpc-wrapper.is-light .ufhpc-veh-specs-card,
            .ufhpc-wrapper.is-light .ufhpc-veh-stat,
            .ufhpc-wrapper.is-light .ufhpc-veh-dealer-row,
            .ufhpc-wrapper.is-light .ufhpc-forecast-card {
                background: var(--ht-card-bg);
                border-color: rgba(15, 23, 42, 0.09);
                box-shadow: var(--ht-card-shadow);
                color: #1e293b;
            }
            .ufhpc-wrapper.is-light .ufhpc-tab-pane::-webkit-scrollbar-thumb {
                background: rgba(15, 23, 42, 0.16);
            }
            .ufhpc-wrapper.is-light .ufhpc-tab-pane::-webkit-scrollbar-thumb:hover {
                background: rgba(15, 23, 42, 0.28);
            }
            .ufhpc-wrapper.is-light .ufhpc-update-banner {
                background: linear-gradient(135deg, rgba(236, 253, 245, 0.98), rgba(240, 249, 255, 0.96));
                border-color: rgba(16, 185, 129, 0.45);
                box-shadow: 0 4px 16px rgba(16, 185, 129, 0.14);
                color: #065f46;
            }
            .ufhpc-wrapper.is-light .ufhpc-update-banner:hover {
                background: linear-gradient(135deg, rgba(209, 250, 229, 0.98), rgba(224, 242, 254, 0.96));
                border-color: rgba(5, 150, 105, 0.6);
            }
            .ufhpc-wrapper.is-light .ufhpc-update-banner.is-pending {
                background: linear-gradient(135deg, rgba(239, 246, 255, 0.98), rgba(238, 242, 255, 0.98));
                border-color: rgba(59, 130, 246, 0.42);
                box-shadow: 0 6px 20px rgba(37, 99, 235, 0.13);
            }
            .ufhpc-wrapper.is-light .ufhpc-update-banner-title {
                color: #1e3a8a;
            }
            .ufhpc-wrapper.is-light .ufhpc-update-banner-desc {
                color: #334155;
            }
            .ufhpc-wrapper.is-light .ufhpc-btn-reload-now {
                background: linear-gradient(135deg, #2563eb, #4f46e5);
                color: #ffffff;
                border-color: rgba(30, 64, 175, 0.2);
                box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);
            }
            .ufhpc-wrapper.is-light .ufhpc-update-banner-cta {
                background: #059669;
                color: #ffffff;
            }
            .ufhpc-wrapper.is-light .ufhpc-update-toast {
                background: rgba(255, 255, 255, 0.98);
                border-color: rgba(16, 185, 129, 0.55);
                box-shadow: 0 18px 44px rgba(15, 23, 42, 0.18);
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-update-toast-title { color: #065f46; }
            .ufhpc-wrapper.is-light .ufhpc-update-toast-sub { color: #334155; }
            .ufhpc-wrapper.is-light .ufhpc-chart-range-btn.is-active {
                background: #ffffff;
                color: #0f172a;
                border-color: rgba(15, 23, 42, 0.12);
                box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-change-pill.is-down {
                background: rgba(16, 185, 129, 0.14);
                color: #047857;
                border-color: rgba(16, 185, 129, 0.36);
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-change-pill.is-up {
                background: rgba(244, 63, 94, 0.12);
                color: #be123c;
                border-color: rgba(244, 63, 94, 0.34);
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-kpi-val.is-atl { color: #047857; }
            .ufhpc-wrapper.is-light .ufhpc-chart-kpi-val.is-tori { color: #be123c; }
            .ufhpc-wrapper.is-light .ufhpc-chart-tooltip {
                box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-delta {
                background: rgba(15, 23, 42, 0.075);
                color: #334155;
                border-color: rgba(15, 23, 42, 0.14);
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-delta.is-save {
                background: rgba(16, 185, 129, 0.15);
                color: #047857;
                border-color: rgba(16, 185, 129, 0.38);
            }
            .ufhpc-wrapper.is-light .ufhpc-store-delta.is-delta-mild {
                background: rgba(245, 158, 11, 0.12);
                color: #b45309;
                border-color: rgba(217, 119, 6, 0.28);
            }
            .ufhpc-wrapper.is-light .ufhpc-store-delta.is-delta-mid {
                background: rgba(249, 115, 22, 0.12);
                color: #c2410c;
                border-color: rgba(234, 88, 12, 0.28);
            }
            .ufhpc-wrapper.is-light .ufhpc-store-delta.is-delta-high {
                background: rgba(244, 63, 94, 0.11);
                color: #be123c;
                border-color: rgba(225, 29, 72, 0.28);
            }
            .ufhpc-wrapper.is-light .ufhpc-theme-opt.is-active {
                background: #ffffff;
                color: #0f172a;
                border-color: rgba(15, 23, 42, 0.12);
                box-shadow: 0 1px 4px rgba(15, 23, 42, 0.10);
            }
            .ufhpc-wrapper.is-light .ufhpc-watchlist-header {
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-watchlist-header > span > .ufhpc-svg-ico {
                color: #d97706;
            }
            .ufhpc-wrapper.is-light .ufhpc-icon-btn[data-tip]::after {
                box-shadow: 0 6px 18px rgba(15, 23, 42, 0.14);
            }
            .ufhpc-wrapper.is-light .ufhpc-panel,
            .ufhpc-wrapper.is-light .ufhpc-tab-pane {
                scrollbar-color: rgba(15, 23, 42, 0.18) transparent;
            }
            .ufhpc-wrapper.is-light .ufhpc-store-row,
            .ufhpc-wrapper.is-light .ufhpc-tori-row {
                border-bottom-color: rgba(15, 23, 42, 0.06);
                color: #1e293b;
            }
            .ufhpc-wrapper.is-light .ufhpc-store-row:hover,
            .ufhpc-wrapper.is-light .ufhpc-tori-row:hover {
                background: rgba(15, 23, 42, 0.035);
            }
            .ufhpc-wrapper.is-light .ufhpc-store-avatar .ufhpc-stock-dot,
            .ufhpc-wrapper.is-light .ufhpc-store-logo-tile .ufhpc-stock-dot {
                border-color: #ffffff;
            }
            .ufhpc-wrapper.is-light .ufhpc-store-logo-tile.has-logo {
                background: #ffffff;
                border-color: rgba(15, 23, 42, 0.12);
                box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
            }
            .ufhpc-wrapper.is-light .ufhpc-icon-btn:hover {
                background: rgba(15, 23, 42, 0.085);
                color: #0f172a;
                border-color: rgba(15, 23, 42, 0.22);
            }
            .ufhpc-wrapper.is-light .ufhpc-icon-btn.is-active {
                background: rgba(245, 158, 11, 0.16);
                color: #b45309;
                border-color: rgba(217, 119, 6, 0.42);
                box-shadow: 0 1px 4px rgba(217, 119, 6, 0.14);
            }
            .ufhpc-wrapper.is-light .ufhpc-icon-btn.is-active-compare {
                background: rgba(99, 102, 241, 0.14);
                color: #4338ca;
                border-color: rgba(79, 70, 229, 0.36);
                box-shadow: 0 1px 4px rgba(79, 70, 229, 0.14);
            }
            .ufhpc-wrapper.is-light .ufhpc-metric-timing {
                color: #047857;
                background: rgba(16, 185, 129, 0.12);
                border-color: rgba(16, 185, 129, 0.32);
            }
            .ufhpc-wrapper.is-light .ufhpc-metric-timing:hover {
                color: #064e3b;
                background: rgba(16, 185, 129, 0.24);
                border-color: rgba(5, 150, 105, 0.52);
            }
            .ufhpc-wrapper.is-light .ufhpc-forecast-chip.is-buy_now {
                background: rgba(16, 185, 129, 0.12);
                border-color: rgba(16, 185, 129, 0.32);
                color: #047857;
            }
            .ufhpc-wrapper.is-light .ufhpc-forecast-chip.is-buy_now:hover {
                background: rgba(16, 185, 129, 0.22);
                color: #064e3b;
            }
            .ufhpc-wrapper.is-light .ufhpc-forecast-chip.is-wait_sale,
            .ufhpc-wrapper.is-light .ufhpc-forecast-chip.is-wait_dip {
                background: rgba(245, 158, 11, 0.12);
                border-color: rgba(217, 119, 6, 0.34);
                color: #b45309;
            }
            .ufhpc-wrapper.is-light .ufhpc-search-box,
            .ufhpc-wrapper.is-light .ufhpc-variant-select {
                background: rgba(255, 255, 255, 0.85);
                border-color: rgba(15, 23, 42, 0.12);
                color: #0f172a;
                color-scheme: light;
            }
            .ufhpc-wrapper.is-light .ufhpc-variant-select option {
                background: #ffffff;
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-search-btn {
                background: rgba(15, 23, 42, 0.06);
                border-color: rgba(15, 23, 42, 0.12);
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-search-btn:hover {
                background: rgba(15, 23, 42, 0.13);
                border-color: rgba(15, 23, 42, 0.24);
                color: #020617;
            }
            .ufhpc-wrapper.is-light .ufhpc-ac-menu,
            .ufhpc-wrapper.is-light .ufhpc-watchlist-modal {
                background: rgba(255, 255, 255, 0.97);
                border-color: rgba(15, 23, 42, 0.14);
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-watchlist-card,
            .ufhpc-wrapper.is-light .ufhpc-empty {
                background: rgba(15, 23, 42, 0.03);
                border-color: rgba(15, 23, 42, 0.1);
                color: #475569;
            }
            .ufhpc-wrapper.is-light .ufhpc-pill-btn {
                background: rgba(15, 23, 42, 0.04);
                border-color: rgba(15, 23, 42, 0.1);
                color: #475569;
            }
            .ufhpc-wrapper.is-light .ufhpc-pill-btn:hover {
                background: rgba(15, 23, 42, 0.085);
                color: #0f172a;
                border-color: rgba(15, 23, 42, 0.22);
            }
            .ufhpc-wrapper.is-light .ufhpc-pill-btn.is-active {
                background: rgba(16, 185, 129, 0.14);
                color: #047857;
                border-color: rgba(16, 185, 129, 0.42);
            }
            .ufhpc-wrapper.is-light .ufhpc-pill-btn.is-active:hover {
                background: rgba(16, 185, 129, 0.22);
                color: #064e3b;
            }
            .ufhpc-wrapper.is-light .ufhpc-here-tag {
                background: rgba(15, 23, 42, 0.07);
                color: #334155;
                border-color: rgba(15, 23, 42, 0.14);
            }
            .ufhpc-wrapper.is-light .ufhpc-lowest-tag {
                color: #047857;
            }
            .ufhpc-wrapper.is-light .ufhpc-club-tag {
                background: rgba(147, 51, 234, 0.12);
                color: #7e22ce;
                border-color: rgba(147, 51, 234, 0.34);
            }
            .ufhpc-wrapper.is-light .ufhpc-nonclub-tag {
                color: #047857;
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-card {
                background: linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(255, 255, 255, 0.85));
                border-color: rgba(59, 130, 246, 0.25);
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-title {
                color: #1d4ed8;
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-prod {
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-total {
                color: #1d4ed8;
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-card.is-cheaper-eu .ufhpc-eu-total {
                color: #047857;
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-hub-btn {
                background: rgba(255, 255, 255, 0.72);
                border-color: rgba(15, 23, 42, 0.12);
                color: #1e293b;
            }
            .ufhpc-wrapper.is-light .ufhpc-eu-hub-btn:hover {
                background: rgba(37, 99, 235, 0.11);
                border-color: rgba(37, 99, 235, 0.38);
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-tab {
                background: rgba(15, 23, 42, 0.04);
                border-color: rgba(15, 23, 42, 0.1);
                color: #475569;
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-tab:hover {
                background: rgba(15, 23, 42, 0.09);
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-tab.is-active {
                background: rgba(16, 185, 129, 0.14);
                color: #047857;
                border-color: rgba(16, 185, 129, 0.4);
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-tab.is-active-tori {
                background: rgba(244, 63, 94, 0.12);
                color: #be123c;
                border-color: rgba(244, 63, 94, 0.38);
            }
            .ufhpc-wrapper.is-light .ufhpc-bundle-summary,
            .ufhpc-wrapper.is-light .ufhpc-component-card {
                background: rgba(255, 255, 255, 0.76);
                border-color: rgba(15, 23, 42, 0.09);
                color: #1e293b;
            }
            .ufhpc-wrapper.is-light .ufhpc-component-name,
            .ufhpc-wrapper.is-light .ufhpc-bundle-summary-head,
            .ufhpc-wrapper.is-light .ufhpc-bgrid-val {
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-comp-link-btn,
            .ufhpc-wrapper.is-light .ufhpc-bch-filter-btn {
                background: rgba(15, 23, 42, 0.045);
                border-color: rgba(15, 23, 42, 0.12);
                color: #334155;
            }
            .ufhpc-wrapper.is-light .ufhpc-comp-link-btn:hover,
            .ufhpc-wrapper.is-light .ufhpc-bch-filter-btn:hover {
                background: rgba(15, 23, 42, 0.1);
                border-color: rgba(15, 23, 42, 0.24);
                color: #0f172a;
            }
            .ufhpc-wrapper.is-light .ufhpc-bargain-quote {
                background: rgba(15, 23, 42, 0.05);
                color: #1e293b;
            }
            .ufhpc-wrapper.is-light .ufhpc-btn-copy-offer {
                background: rgba(99, 102, 241, 0.14);
                color: #4338ca;
                border-color: rgba(79, 70, 229, 0.35);
            }
            .ufhpc-wrapper.is-light .ufhpc-btn-copy-offer:hover {
                background: rgba(99, 102, 241, 0.24);
                color: #312e81;
            }
            .ufhpc-wrapper.is-light .ufhpc-chart-title {
                color: #334155;
            }
            .ufhpc-wrapper.is-light .ufhpc-veh-table-row {
                color: #334155;
                border-top-color: rgba(15, 23, 42, 0.06);
            }
            .ufhpc-wrapper.is-light .ufhpc-handle {
                box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14), var(--ht-specular);
            }
            .ufhpc-wrapper.is-light .ufhpc-toast-msg {
                background: rgba(255, 255, 255, 0.96);
                color: #0f172a;
                box-shadow: 0 14px 36px rgba(15, 23, 42, 0.18);
            }
            .ufhpc-wrapper.is-light .ufhpc-col-compare {
                border-left-color: rgba(15, 23, 42, 0.1);
            }
            .ufhpc-wrapper.is-light .ufhpc-btn:hover {
                box-shadow: 0 4px 12px rgba(15, 23, 42, 0.10);
            }
            .ufhpc-wrapper.is-light .ufhpc-btn.is-secondary {
                background: rgba(15, 23, 42, 0.045) !important;
                color: #475569 !important;
                border: 1px solid rgba(15, 23, 42, 0.12) !important;
                opacity: 0.88;
            }
            .ufhpc-wrapper.is-light .ufhpc-btn.is-secondary:hover {
                background: rgba(15, 23, 42, 0.10) !important;
                color: #0f172a !important;
                border-color: rgba(15, 23, 42, 0.24) !important;
                opacity: 1;
            }
            .ufhpc-wrapper.is-light .ufhpc-btn.is-zero {
                background: rgba(15, 23, 42, 0.03) !important;
                color: #64748b !important;
                border: 1px solid rgba(15, 23, 42, 0.09) !important;
                opacity: 0.72;
            }
            .ufhpc-wrapper.is-light .ufhpc-btn.is-zero:hover {
                background: rgba(15, 23, 42, 0.085) !important;
                color: #0f172a !important;
                border-color: rgba(15, 23, 42, 0.22) !important;
                opacity: 1;
            }
            .ufhpc-wrapper.is-light .ufhpc-btn-hinta { color: #047857; background: rgba(16, 185, 129, 0.13); border-color: rgba(16, 185, 129, 0.38); }
            .ufhpc-wrapper.is-light .ufhpc-btn-hinta:hover { color: #064e3b; background: rgba(16, 185, 129, 0.23); border-color: rgba(5, 150, 105, 0.52); }
            .ufhpc-wrapper.is-light .ufhpc-btn-hintaseuranta { color: #0369a1; background: rgba(14, 165, 233, 0.12); border-color: rgba(14, 165, 233, 0.36); }
            .ufhpc-wrapper.is-light .ufhpc-btn-hintaseuranta:hover { color: #0c4a6e; background: rgba(14, 165, 233, 0.22); border-color: rgba(2, 132, 199, 0.5); }
            .ufhpc-wrapper.is-light .ufhpc-btn-hintaopas { color: #1d4ed8; background: rgba(59, 130, 246, 0.12); border-color: rgba(59, 130, 246, 0.36); }
            .ufhpc-wrapper.is-light .ufhpc-btn-hintaopas:hover { color: #1e3a8a; background: rgba(59, 130, 246, 0.22); border-color: rgba(37, 99, 235, 0.5); }
            .ufhpc-wrapper.is-light .ufhpc-btn-tori { color: #be123c; background: rgba(244, 63, 94, 0.11); border-color: rgba(244, 63, 94, 0.34); }
            .ufhpc-wrapper.is-light .ufhpc-btn-tori:hover { color: #881337; background: rgba(244, 63, 94, 0.20); border-color: rgba(225, 29, 72, 0.48); }
            .ufhpc-wrapper.is-light .ufhpc-btn-vinted { color: #0f766e; background: rgba(20, 184, 166, 0.12); border-color: rgba(20, 184, 166, 0.36); }
            .ufhpc-wrapper.is-light .ufhpc-btn-vinted:hover { color: #134e4a; background: rgba(20, 184, 166, 0.22); border-color: rgba(13, 148, 136, 0.5); }
            .ufhpc-wrapper.is-light .ufhpc-btn-huuto { color: #b45309; background: rgba(245, 158, 11, 0.13); border-color: rgba(217, 119, 6, 0.38); }
            .ufhpc-wrapper.is-light .ufhpc-btn-huuto:hover { color: #78350f; background: rgba(245, 158, 11, 0.23); border-color: rgba(180, 83, 9, 0.52); }
            .ufhpc-wrapper.is-light .ufhpc-btn-intersport { color: #1d4ed8; }
            .ufhpc-wrapper.is-light .ufhpc-btn-intersport:hover { color: #1e3a8a; background: rgba(37, 99, 235, 0.22); }
            .ufhpc-wrapper.is-light .ufhpc-btn-budgetsport { color: #c2410c; }
            .ufhpc-wrapper.is-light .ufhpc-btn-budgetsport:hover { color: #7c2d12; background: rgba(234, 88, 12, 0.22); }
            .ufhpc-wrapper.is-light .ufhpc-btn-hedin:hover { color: #0369a1; }
            .ufhpc-wrapper.is-light .ufhpc-btn-auto1:hover { color: #92400e; }
            .ufhpc-wrapper.is-light .ufhpc-btn-kamux:hover { color: #065f46; }
            .ufhpc-wrapper.is-light .ufhpc-btn-saka:hover { color: #991b1b; }
            .ufhpc-wrapper.is-light .ufhpc-btn-rintajouppi:hover { color: #3730a3; }
            .ufhpc-wrapper.is-light .ufhpc-btn-kauto:hover { color: #9d174d; }
            .ufhpc-wrapper.is-light .ufhpc-btn-nettiauto:hover { color: #9a3412; }
        `;
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderToriRowsHtml(items, refPrice, t, maxCount, isUsedSite = false, hasNewRef = true, usedMedianPrice = null, newLowestPrice = null) {
        return items.slice(0, maxCount).map((item) => {
            const savingsPct = refPrice && item.price < refPrice
                ? Math.round(((refPrice - item.price) / refPrice) * 100)
                : null;
            const locParts = String(item.location || '').split(',');
            const shortLocation = locParts.length > 1
                ? locParts[locParts.length - 1].trim()
                : item.location;
            const isVinted = item.source === 'vinted';
            const isHuuto = item.source === 'huuto';
            const savingsLabel = savingsPct && savingsPct > 0
                ? (hasNewRef ? t.toriSavings(savingsPct) : (isUsedSite ? t.toriSavingsVsThis(savingsPct) : t.toriSavings(savingsPct)))
                : null;
            const flipInfo = !item.isCompany
                ? evaluateItemFlipArbitrage(item.price, newLowestPrice, usedMedianPrice)
                : null;
            return `
                <a class="ufhpc-tori-row ${isVinted ? 'is-vinted-row' : (isHuuto ? 'is-huuto-row' : '')}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(item.title)} — ${escapeHtml(item.location)}">
                    ${item.imageUrl ? `<img class="ufhpc-tori-thumb" src="${escapeHtml(item.imageUrl)}" alt="" loading="lazy" />` : ''}
                    <div class="ufhpc-tori-info">
                        <div class="ufhpc-tori-heading">${escapeHtml(item.title)}</div>
                        <div class="ufhpc-tori-meta">
                            ${isVinted
                                ? `<span class="ufhpc-tori-tag vinted">Vinted</span>`
                                : (isHuuto
                                    ? `<span class="ufhpc-tori-tag huuto">Huuto</span>`
                                    : `<span class="ufhpc-tori-loc">${UI_ICONS.pin} ${escapeHtml(shortLocation)}</span>`)}
                            ${item.dateStr ? `<span class="ufhpc-tori-date">• ${escapeHtml(item.dateStr)}</span>` : ''}
                            ${item.hasToriDiili ? `<span class="ufhpc-tori-tag">ToriDiili</span>` : ''}
                            ${(isVinted && item.hasVintedProtection) ? `<span class="ufhpc-tori-tag vinted-shield" title="Vinted Ostajan turva">${UI_ICONS.shield} Vinted</span>` : ''}
                            ${item.isCompany ? `<span class="ufhpc-tori-tag company">${escapeHtml(t.toriCompany)}</span>` : ''}
                            ${flipInfo?.isFlipOpportunity ? `<span class="ufhpc-tori-tag flip-tag" title="Arvioitu jälleenmyyntimarginaali kulujen jälkeen +${flipInfo.netProfitEur} € (+${flipInfo.roiPct}% ROI)">${UI_ICONS.flame} +${flipInfo.netProfitEur} €</span>` : ''}
                        </div>
                    </div>
                    <div class="ufhpc-store-right">
                        <span class="ufhpc-tori-price" ${isVinted ? 'style="color:#5eead4;"' : (isHuuto ? 'style="color:#fbbf24;"' : '')}>${formatEur(item.price, 0)}</span>
                        ${savingsLabel ? `<span class="ufhpc-store-ship">${escapeHtml(savingsLabel)}</span>` : ''}
                    </div>
                </a>
            `;
        }).join('');
    }

    class PriceCheckerSidebar {
        constructor() {
            this.hostEl = null;
            this.shadow = null;
            this.wrapperEl = null;
            this.isCollapsed = localStorage.getItem(CONFIG.storageKeyCollapsed) === '1';
            this.isExpanded = localStorage.getItem(CONFIG.storageKeyExpanded) === '1';
            this.lang = detectLanguage();
            this.topPct = parseFloat(localStorage.getItem(CONFIG.storageKeyTopPct)) || 50;
            this.includeShipping = localStorage.getItem(CONFIG.storageKeyIncShip) === '1';
            this.inStockOnly = localStorage.getItem(CONFIG.storageKeyInStock) === '1';
            this.toriDiiliOnly = localStorage.getItem(CONFIG.storageKeyToriDiili) === '1';
            this.vintedOnly = localStorage.getItem(CONFIG.storageKeyVintedOnly) === '1';
            this.huutoOnly = localStorage.getItem(CONFIG.storageKeyHuutoOnly) === '1';
            this.dockSide = localStorage.getItem(CONFIG.storageKeyDockSide) || 'right';
            this.themeMode = localStorage.getItem(CONFIG.storageKeyTheme) || 'auto';
            this.chartRange = localStorage.getItem(CONFIG.storageKeyChartRange) || 'all';
            this.showWatchlistDrawer = false;
            this.showSettingsMenu = false;
            this.chartTab = localStorage.getItem(CONFIG.storageKeyChartTab) || (detectCurrentStore().isUsedSite ? 'tori' : 'new');
            this.mainTab = localStorage.getItem(CONFIG.storageKeyMainTab) || null;
            this.lastProductInfo = null;
            this.lastComparison = null;
            this.compareQuery = '';
            this.compareComparison = null;
            this.compareLoading = false;
            this._panelNeedsHydration = false;
            this._stage2Running = false;
            this.bundleHistoryFilter = 'all';
            this._fetchingCompHistories = false;
            this._onWindowFocus = null;
            this._onKeyDown = null;
            this._onDocClick = null;
            this._animateNextPane = false;

            // Live Update & Reload Confirmation Tracking
            this.updateInstalling = false;
            this.showUpdateCelebration = false;
            this.celebrateVersion = null;
            const pendingVer = localStorage.getItem(CONFIG.storageKeyPendingUpdate);
            const pendingTime = parseInt(localStorage.getItem(CONFIG.storageKeyPendingUpdateTime) || '0', 10);
            const isRecentPending = (Date.now() - pendingTime) < 1000 * 60 * 15; // 15 min window

            if (pendingVer && isRecentPending) {
                if (!isNewerVersion(pendingVer, SCRIPT_VERSION)) {
                    // Running script is now equal to or newer than what was pending! Update confirmed!
                    this.showUpdateCelebration = true;
                    this.celebrateVersion = SCRIPT_VERSION;
                    localStorage.removeItem(CONFIG.storageKeyPendingUpdate);
                    localStorage.removeItem(CONFIG.storageKeyPendingUpdateTime);
                } else {
                    // Update initiated, page still awaiting reload
                    this.updateInstalling = true;
                }
            }
        }

        resolveEffectiveLightTheme() {
            if (this.themeMode === 'light') return true;
            if (this.themeMode === 'dark') return false;
            return detectPageIsLightTheme();
        }

        setThemeMode(mode) {
            if (!['auto', 'dark', 'light'].includes(mode)) return;
            this.themeMode = mode;
            localStorage.setItem(CONFIG.storageKeyTheme, mode);
            if (this.wrapperEl) {
                this.wrapperEl.classList.toggle('is-light', this.resolveEffectiveLightTheme());
            }
            this.refreshView();
        }

        mount() {
            if (activeSidebarInstance && activeSidebarInstance !== this) {
                activeSidebarInstance.unmount();
            }
            if (this._onWindowFocus) {
                window.removeEventListener('focus', this._onWindowFocus);
                this._onWindowFocus = null;
            }
            if (this._onKeyDown) {
                window.removeEventListener('keydown', this._onKeyDown);
                this._onKeyDown = null;
            }
            if (this._onDocClick) {
                document.removeEventListener('click', this._onDocClick);
                this._onDocClick = null;
            }
            const existing = document.getElementById('ufhpc-root');
            if (existing) existing.remove();

            this.hostEl = document.createElement('div');
            this.hostEl.id = 'ufhpc-root';
            this.shadow = this.hostEl.attachShadow({ mode: 'open' });

            const styleEl = document.createElement('style');
            styleEl.textContent = createSidebarStyles();

            this.wrapperEl = document.createElement('div');
            const isLight = this.resolveEffectiveLightTheme();
            this.wrapperEl.className = `ufhpc-wrapper ${this.isCollapsed ? 'is-collapsed' : ''} ${this.dockSide === 'left' ? 'is-dock-left' : ''} ${isLight ? 'is-light' : ''}`;
            this.wrapperEl.style.setProperty('--sidebar-top', `${this.topPct}%`);

            this.shadow.appendChild(styleEl);
            this.shadow.appendChild(this.wrapperEl);
            document.body.appendChild(this.hostEl);
            activeSidebarInstance = this;

            // Keyboard shortcuts: Alt+H toggle, Esc close/collapse, '/' focus search, Alt+1..4 tabs
            this._onKeyDown = (e) => {
                if (!this.hostEl || !this.hostEl.isConnected) return;
                const activeEl = document.activeElement;
                const shadowActive = this.shadow?.activeElement;
                const isTypingInPage = activeEl && activeEl !== this.hostEl &&
                    (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName) || activeEl.isContentEditable);
                const isTypingInSidebar = shadowActive && ['INPUT', 'TEXTAREA', 'SELECT'].includes(shadowActive.tagName);

                if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'h') {
                    e.preventDefault();
                    this.toggleCollapse();
                    return;
                }
                if (this.isCollapsed) return;

                if (e.key === 'Escape') {
                    if (this.showSettingsMenu) {
                        this.showSettingsMenu = false;
                        this.shadow?.getElementById('ufhpc-settings-popover')?.classList.remove('is-open');
                        this.shadow?.getElementById('ufhpc-more-btn')?.classList.remove('is-active-compare');
                        return;
                    }
                    if (this.showWatchlistDrawer) {
                        this.showWatchlistDrawer = false;
                        this.refreshView();
                        return;
                    }
                    if (!isTypingInPage && !isTypingInSidebar) {
                        this.toggleCollapse();
                    }
                    return;
                }

                if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingInPage && !isTypingInSidebar) {
                    const searchInput = this.shadow?.getElementById('ufhpc-custom-search-input');
                    if (searchInput) {
                        e.preventDefault();
                        searchInput.focus();
                        searchInput.select();
                    }
                    return;
                }

                if (e.altKey && ['1', '2', '3', '4'].includes(e.key)) {
                    const tabBtns = Array.from(this.shadow?.querySelectorAll('.ufhpc-tab[data-main-tab]') || []);
                    const targetBtn = tabBtns[Number(e.key) - 1];
                    if (targetBtn) {
                        e.preventDefault();
                        targetBtn.click();
                    }
                }
            };
            window.addEventListener('keydown', this._onKeyDown);

            this._onDocClick = (e) => {
                if (!this.showSettingsMenu) return;
                const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
                const wrap = this.shadow?.getElementById('ufhpc-more-wrap');
                if (wrap && !path.includes(wrap)) {
                    this.showSettingsMenu = false;
                    this.shadow?.getElementById('ufhpc-settings-popover')?.classList.remove('is-open');
                    this.shadow?.getElementById('ufhpc-more-btn')?.classList.remove('is-active-compare');
                }
            };
            document.addEventListener('click', this._onDocClick);

            // Listen for window focus: when user returns from Tampermonkey install tab!
            this._onWindowFocus = () => {
                if (!this.hostEl || !this.hostEl.isConnected) {
                    this.unmount();
                    return;
                }
                const pending = localStorage.getItem(CONFIG.storageKeyPendingUpdate);
                const time = parseInt(localStorage.getItem(CONFIG.storageKeyPendingUpdateTime) || '0', 10);
                if (pending && (Date.now() - time) < 1000 * 60 * 15) {
                    if (!this.updateInstalling) {
                        this.updateInstalling = true;
                        this.refreshView();
                    }
                    this.showToast(this.lang === 'en'
                        ? 'Finished update in Tampermonkey? Reload this page to activate!'
                        : 'Viimeistele päivitys: klikkaa alta "Lataa sivu uudelleen" tai paina F5!');
                }
            };
            window.addEventListener('focus', this._onWindowFocus);

            if (this.showUpdateCelebration) {
                setTimeout(() => {
                    if (!this.hostEl || !this.hostEl.isConnected) return;
                    this.showToast(this.lang === 'en'
                        ? `HintaTutka updated successfully to v${this.celebrateVersion}!`
                        : `HintaTutka päivitetty onnistuneesti versioon v${this.celebrateVersion}!`, true);
                }, 600);
            }
        }

        unmount() {
            if (this._onWindowFocus) {
                window.removeEventListener('focus', this._onWindowFocus);
                this._onWindowFocus = null;
            }
            if (this._onKeyDown) {
                window.removeEventListener('keydown', this._onKeyDown);
                this._onKeyDown = null;
            }
            if (this._onDocClick) {
                document.removeEventListener('click', this._onDocClick);
                this._onDocClick = null;
            }
            if (this.hostEl && this.hostEl.parentNode) {
                this.hostEl.remove();
            }
            this.hostEl = null;
            if (activeSidebarInstance === this) {
                activeSidebarInstance = null;
            }
        }

        showToast(msg, isCelebration = false) {
            if (!this.shadow) return;
            const existing = this.shadow.querySelector('.ufhpc-toast-msg');
            if (existing) existing.remove();

            const toast = document.createElement('div');
            toast.className = `ufhpc-toast-msg ${isCelebration ? 'is-celebration' : ''}`;
            toast.textContent = msg;
            this.shadow.appendChild(toast);

            setTimeout(() => {
                if (toast && toast.parentNode) {
                    toast.style.opacity = '0';
                    toast.style.transform = 'translateY(6px)';
                    setTimeout(() => toast.remove(), 260);
                }
            }, isCelebration ? 4500 : 3000);
        }

        markUpdateInitiated(targetVer) {
            const ver = targetVer || latestUpdateVersion || SCRIPT_VERSION;
            localStorage.setItem(CONFIG.storageKeyPendingUpdate, ver);
            localStorage.setItem(CONFIG.storageKeyPendingUpdateTime, Date.now().toString());
            this.updateInstalling = true;
            this.refreshView();
        }

        getWatchlist() {
            try {
                const raw = GM_getValue(CONFIG.storageKeyWatchlist, '[]');
                const parsed = JSON.parse(raw);
                return Array.isArray(parsed) ? parsed : [];
            } catch (_) {
                return [];
            }
        }

        saveWatchlist(items) {
            try {
                GM_setValue(CONFIG.storageKeyWatchlist, JSON.stringify(items));
            } catch (_) {}
        }

        isCurrentInWatchlist(name) {
            const list = this.getWatchlist();
            const cleanUrl = location.href.split('#')[0];
            return list.some(it => it.url === cleanUrl || (it.name && name && it.name.toLowerCase() === name.toLowerCase()));
        }

        toggleWatchlist(productInfo, marketProd, lowestPrice, cheapestStore) {
            const list = this.getWatchlist();
            const cleanUrl = location.href.split('#')[0];
            const name = marketProd?.title || productInfo?.name || document.title;
            const idx = list.findIndex(it => it.url === cleanUrl || (it.name && name && it.name.toLowerCase() === name.toLowerCase()));
            let added = false;
            if (idx >= 0) {
                list.splice(idx, 1);
                added = false;
            } else {
                list.unshift({
                    url: cleanUrl,
                    name,
                    store: detectCurrentStore().name,
                    initialPrice: productInfo?.currentPrice || 0,
                    lowestPrice: lowestPrice || productInfo?.currentPrice || 0,
                    lowestStore: cheapestStore || detectCurrentStore().name,
                    dateAdded: new Date().toLocaleDateString('fi-FI')
                });
                added = true;
            }
            this.saveWatchlist(list);
            return added;
        }

        toggleDockSide() {
            this.dockSide = this.dockSide === 'left' ? 'right' : 'left';
            localStorage.setItem(CONFIG.storageKeyDockSide, this.dockSide);
            if (this.wrapperEl) {
                this.wrapperEl.classList.toggle('is-dock-left', this.dockSide === 'left');
            }
            this.refreshView();
            this.showToast(this.dockSide === 'left'
                ? (this.lang === 'en' ? 'Docked to left edge' : 'Siirretty vasempaan reunaan')
                : (this.lang === 'en' ? 'Docked to right edge' : 'Siirretty oikeaan reunaan'));
        }

        setThemeVars(theme) {
            if (!this.wrapperEl) return;
            this.wrapperEl.style.setProperty('--status-color', theme.color);
            this.wrapperEl.style.setProperty('--status-bright', theme.textBright);
            this.wrapperEl.style.setProperty('--status-bg', theme.bgSoft);
            this.wrapperEl.style.setProperty('--status-border', theme.border);
            this.wrapperEl.style.setProperty('--status-glow', theme.glow);
        }

        async triggerDeferredStage2() {
            if (this._stage2Running || !this.lastComparison?.stage2Deferred) return;
            const enrichFn = this.lastComparison.enrichStage2;
            if (typeof enrichFn !== 'function') return;

            this._stage2Running = true;
            try {
                const fullComp = await enrichFn();
                if (fullComp) {
                    this.lastComparison = fullComp;
                    this.refreshView();
                }
            } catch (_) {
                // Keep Stage 1 results intact on secondary enrichment failure
            } finally {
                this._stage2Running = false;
            }
        }

        toggleCollapse() {
            this.isCollapsed = !this.isCollapsed;
            localStorage.setItem(CONFIG.storageKeyCollapsed, this.isCollapsed ? '1' : '0');
            if (!this.isCollapsed) {
                if (this._panelNeedsHydration && this.lastProductInfo) {
                    this.refreshView();
                }
                if (this.lastComparison?.stage2Deferred) {
                    this.triggerDeferredStage2();
                }
            }
            if (this.wrapperEl) {
                this.wrapperEl.classList.toggle('is-collapsed', this.isCollapsed);
            }
        }

        async toggleExpandCompare() {
            this.isExpanded = !this.isExpanded;
            localStorage.setItem(CONFIG.storageKeyExpanded, this.isExpanded ? '1' : '0');

            // If opening Compare Mode for the first time and we have a sibling suggestion (e.g. DJI Mini 4 Pro for DJI Mini 5 Pro), auto-fetch it!
            if (this.isExpanded && !this.compareComparison && !this.compareLoading && this.lastProductInfo) {
                const baseTitle = this.lastComparison?.product?.title || this.lastProductInfo.name || '';
                const suggestions = suggestComparisonQueries(baseTitle);
                if (suggestions.length > 0) {
                    await this.runComparisonQuery(suggestions[0]);
                    return;
                }
            }
            this.refreshView();
        }

        async runComparisonQuery(queryStr) {
            const q = (queryStr || '').trim();
            if (!q || !this.lastProductInfo) return;
            this.compareQuery = q;
            this.compareLoading = true;
            this.refreshView();

            try {
                const compResult = await fetchMarketComparison(this.lastProductInfo, q);
                this.compareComparison = compResult;
                if (compResult?.product?.title) {
                    this.compareQuery = compResult.product.title;
                }
            } catch (_) {
                this.compareComparison = null;
            } finally {
                this.compareLoading = false;
                this.refreshView();
            }
        }

        async runComparisonByUrl(targetUrl, targetName) {
            if (!targetUrl || !this.lastProductInfo) return;
            if (targetName) this.compareQuery = targetName;
            this.compareLoading = true;
            this.refreshView();

            try {
                const newProd = await fetchProductByUrl(targetUrl);
                if (newProd?.title) this.compareQuery = newProd.title;
                const newTori = await fetchUsedMarketListings(
                    { name: newProd?.title || targetName, isUsedSite: true },
                    newProd,
                    newProd?.title || targetName
                );
                this.compareComparison = {
                    matchedQuery: { type: 'Select', value: newProd?.title || targetName || '' },
                    product: newProd,
                    alternatives: this.compareComparison?.alternatives || [],
                    tori: newTori
                };
            } catch (_) {
                // Keep previous state on error
            } finally {
                this.compareLoading = false;
                this.refreshView();
            }
        }

        async runMainByUrl(targetUrl, targetName, productInfo) {
            if (!targetUrl) return;
            this.renderLoading(productInfo);
            try {
                const newProd = await fetchProductByUrl(targetUrl);
                const [newTori, newEu] = await Promise.all([
                    fetchUsedMarketListings(productInfo, newProd, newProd?.title || targetName),
                    fetchAmazonDeCrossBorder(productInfo, newProd, newProd?.title || targetName, productInfo?.category || 'general').catch(() => null)
                ]);
                if (productInfo && newProd) {
                    saveLearnedMapping(productInfo, targetName || newProd.title, newProd);
                    this.showToast(this.lang === 'en' ? 'Learned product match saved' : 'Opittu tuoteosuma tallennettu');
                }
                this.lastComparison = {
                    ...(this.lastComparison || {}),
                    matchedQuery: { type: 'Opittu osuma', value: newProd?.title || targetName || '' },
                    product: newProd,
                    tori: newTori,
                    euCrossBorder: newEu,
                    isLearnedMatch: true
                };
                this.refreshView();
            } catch (_) {
                this.refreshView();
            }
        }

        refreshView() {
            if (!this.lastProductInfo) return;
            const { lowestPrice, lowestNonClubPrice, lowestNonClubOffer, currentStoreComparablePrice } = getFilteredOffersAndLowest(
                this.lastComparison?.product,
                this.includeShipping,
                this.inStockOnly,
                this.lastProductInfo
            );
            const comparableCurrentPrice = currentStoreComparablePrice || this.lastProductInfo.currentPrice;
            const verdict = evaluatePriceVerdict(
                comparableCurrentPrice,
                lowestPrice,
                this.lang,
                this.lastProductInfo.isUsedSite,
                this.lastProductInfo.clubOffer,
                lowestNonClubPrice,
                lowestNonClubOffer?.store,
                this.lastProductInfo,
                this.lastComparison?.tori?.stats
            );
            if (this.wrapperEl) {
                this.wrapperEl.classList.toggle('is-light', this.resolveEffectiveLightTheme());
            }
            this.renderResult(this.lastProductInfo, this.lastComparison, verdict);
            applyOnPagePriceAnnotation(
                this.lastProductInfo.priceElement,
                verdict,
                this.lastComparison?.product,
                this.lang,
                this.includeShipping,
                this.inStockOnly,
                this.lastProductInfo
            );
        }

        toggleLanguage() {
            this.lang = this.lang === 'fi' ? 'en' : 'fi';
            localStorage.setItem(CONFIG.storageKeyLang, this.lang);
            this.refreshView();
        }

        renderLoading(productInfo) {
            this.lastProductInfo = productInfo;
            const t = I18N[this.lang] || I18N.fi;
            const themes = getStatusThemes(this.lang, productInfo.isUsedSite);
            this.setThemeVars(themes.neutral);

            const chevronIco = this.dockSide === 'left' ? UI_ICONS.chevronRight : UI_ICONS.chevronLeft;

            if (this.isCollapsed) {
                this._panelNeedsHydration = true;
                this.wrapperEl.innerHTML = `
                    <div class="ufhpc-handle" id="ufhpc-toggle-handle" title="Click to expand (Alt+H) • Drag vertically">
                        <span class="ufhpc-handle-dot"></span>
                        <span class="ufhpc-handle-text">${escapeHtml(t.checking)}</span>
                        <span class="ufhpc-handle-chevron">${chevronIco}</span>
                    </div>
                    <div class="ufhpc-panel is-lazy-shell ${this.isExpanded ? 'is-expanded' : ''}"></div>
                `;
                this.bindCommonEvents(productInfo);
                return;
            }
            this._panelNeedsHydration = false;

            const modelCodes = extractModelCodes(`${productInfo.name || ''} ${productInfo.mpn || ''}`);
            const bestModelQuery = (modelCodes[0]
                ? `${productInfo.brand ? productInfo.brand + ' ' : ''}${modelCodes[0]}`
                : null) || extractConciseModelQuery(productInfo.name) || productInfo.name || productInfo.ean || '';
            const fallbackQuery = encodeURIComponent(bestModelQuery);
            const toriQuery = encodeURIComponent(extractConciseModelQuery(productInfo.name) || bestModelQuery || '');

            this.wrapperEl.innerHTML = `
                <div class="ufhpc-handle" id="ufhpc-toggle-handle" title="Click to expand (Alt+H) • Drag vertically">
                    <span class="ufhpc-handle-dot"></span>
                    <span class="ufhpc-handle-text">${escapeHtml(t.checking)}</span>
                    <span class="ufhpc-handle-chevron">${chevronIco}</span>
                </div>
                <div class="ufhpc-panel ${this.isExpanded ? 'is-expanded' : ''}">
                    <div class="ufhpc-header-bar">
                        <div class="ufhpc-brand-top">
                            <span class="ufhpc-brand-store">${BRAND_LOGO_SVG_MINI}<span class="ufhpc-brand-dot">·</span>${renderStoreLogoHtml(detectCurrentStore()?.name || t.headerTag, location.href, '', '', 'header')}${escapeHtml(detectCurrentStore()?.name || t.headerTag)}</span>
                        </div>
                        <div class="ufhpc-header-btns">
                            <button type="button" class="ufhpc-icon-btn ufhpc-btn-close" id="ufhpc-collapse-btn" data-tip="${this.lang === 'en' ? 'Close (Esc)' : 'Sulje (Esc)'}" aria-label="${this.lang === 'en' ? 'Close (Esc)' : 'Sulje (Esc)'}">${UI_ICONS.close}</button>
                        </div>
                    </div>
                    <div class="ufhpc-product-title" title="${escapeHtml(productInfo.name || 'Product')}">
                        ${escapeHtml(productInfo.name || 'Product')}
                    </div>
                    <div class="ufhpc-skel-hero">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span class="ufhpc-skel" style="width:118px;height:20px;border-radius:999px;"></span>
                            <span class="ufhpc-skel" style="width:74px;height:18px;border-radius:999px;"></span>
                        </div>
                        <div style="display:flex;justify-content:space-between;align-items:end;gap:12px;">
                            <div style="display:flex;flex-direction:column;gap:5px;">
                                <span class="ufhpc-hero-lbl">${escapeHtml(t.thisStore)}</span>
                                <span class="ufhpc-hero-main-price" style="color:var(--ht-text);">${productInfo.currentPrice ? formatEur(productInfo.currentPrice) : '<span class="ufhpc-skel" style="width:94px;height:24px;"></span>'}</span>
                            </div>
                            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;">
                                <span class="ufhpc-hero-lbl">${escapeHtml(t.marketLowest)}</span>
                                <span class="ufhpc-skel" style="width:82px;height:20px;"></span>
                            </div>
                        </div>
                        <span class="ufhpc-skel" style="width:100%;height:5px;border-radius:999px;margin-top:2px;"></span>
                    </div>
                    <div class="ufhpc-skel-list">
                        ${[76, 62, 70, 54].map(w => `
                            <div class="ufhpc-skel-row">
                                <div style="display:flex;align-items:center;gap:8px;flex:1;">
                                    <span class="ufhpc-skel" style="width:22px;height:22px;border-radius:7px;"></span>
                                    <span class="ufhpc-skel" style="width:${w}%;height:12px;"></span>
                                </div>
                                <span class="ufhpc-skel" style="width:58px;height:13px;"></span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="ufhpc-actions">
                        <a class="ufhpc-btn ufhpc-btn-hinta" href="https://hinta.fi/haku?q=${fallbackQuery}" target="_blank" rel="noopener">Hinta.fi ↗</a>
                        <a class="ufhpc-btn ufhpc-btn-hintaseuranta" href="https://hintaseuranta.fi/haku/${fallbackQuery}" target="_blank" rel="noopener">Hintaseuranta ↗</a>
                        <a class="ufhpc-btn ufhpc-btn-tori" href="https://www.tori.fi/recommerce/forsale/search?q=${toriQuery}" target="_blank" rel="noopener">Tori ↗</a>
                    </div>
                </div>
            `;

            this.bindCommonEvents(productInfo);
        }

        buildComparisonColumnHtml(t, theme, mainLowestNew, mainToriData) {
            const baseTitle = this.lastComparison?.product?.title || this.lastProductInfo?.name || '';
            const suggestions = suggestComparisonQueries(baseTitle);

            const chipsHtml = suggestions.length > 0 ? `
                <div class="ufhpc-chips">
                    ${suggestions.map(s => `
                        <button type="button" class="ufhpc-chip" data-suggest="${escapeHtml(s)}">
                            ${UI_ICONS.spark} ${escapeHtml(s)}
                        </button>
                    `).join('')}
                </div>
            ` : '';

            let bodyHtml = '';
            if (this.compareLoading) {
                bodyHtml = `<div class="ufhpc-empty">${escapeHtml(t.compareLoading)}</div>`;
            } else if (this.compareComparison) {
                const compProd = this.compareComparison.product;
                const compTori = this.compareComparison.tori || { query: '', items: [], stats: null };
                const { offers: compOffers, lowestPrice: compLowestNew } = getFilteredOffersAndLowest(
                    compProd,
                    this.includeShipping,
                    this.inStockOnly
                );

                const newDiff = (compLowestNew && mainLowestNew) ? (compLowestNew - mainLowestNew) : null;
                const newDiffStr = newDiff !== null
                    ? `${newDiff > 0 ? '+' : ''}${formatEur(newDiff, 0)} vs. vasen`
                    : (compProd?.history?.atl ? `ATL: ${formatEur(compProd.history.atl.price)}` : '');

                const compToriMin = compTori.stats?.minPrice || null;
                const mainToriMin = mainToriData?.stats?.minPrice || null;
                const toriDiff = (compToriMin && mainToriMin) ? (compToriMin - mainToriMin) : null;
                const toriSubStr = toriDiff !== null
                    ? `${toriDiff > 0 ? '+' : ''}${formatEur(toriDiff, 0)} vs. vasen (Med: ${formatEur(compTori.stats?.medianPrice, 0)})`
                    : (compTori.stats?.medianPrice ? `Mediaani: ${formatEur(compTori.stats.medianPrice, 0)}` : '—');

            const compChartHtml = buildDualChartSectionHtml(
                compProd?.history,
                compTori,
                compLowestNew,
                compLowestNew,
                theme,
                this.lang,
                this.chartTab,
                'comp',
                this.chartRange
            );

            const compSlice = compOffers.slice(0, 4);
            const compMaxPrice = compSlice.length > 0
                ? Math.max(...compSlice.map(o => this.includeShipping ? (o.totalPrice || o.price) : o.price))
                : 0;
            const compMinPrice = compSlice.length > 0
                ? Math.min(...compSlice.map(o => this.includeShipping ? (o.totalPrice || o.price) : o.price))
                : 0;
            const compStoresHtml = (compProd && compOffers.length > 0) ? `
                <div class="ufhpc-section-bar">
                    <span class="ufhpc-section-title">${UI_ICONS.store} ${escapeHtml(t.cheapestStores(compOffers.length))}</span>
                </div>
                <div class="ufhpc-stores-list">
                    ${compSlice.map((offer, compIdx) => {
                        const isCompCheapest = compIdx === 0;
                        const displayedPrice = this.includeShipping ? (offer.totalPrice || offer.price) : offer.price;
                        const barPct = compMaxPrice > 0 ? Math.max(18, Math.min(100, Math.round((displayedPrice / compMaxPrice) * 100))) : 0;
                        const deltaDiff = (!isCompCheapest && compMinPrice > 0) ? (displayedPrice - compMinPrice) : 0;
                        const compDeltaPct = compMinPrice > 0 ? (deltaDiff / compMinPrice) * 100 : 0;
                        const compDeltaTier = compDeltaPct >= 25 ? 'is-delta-high' : (compDeltaPct >= 10 ? 'is-delta-mid' : 'is-delta-mild');
                        return `
                            <a class="ufhpc-store-row ${isCompCheapest ? 'is-cheapest' : ''}" href="${escapeHtml(offer.url)}" target="_blank" rel="noopener noreferrer">
                                <span class="ufhpc-store-bar" style="--bar-pct:${barPct}%;"></span>
                                <div class="ufhpc-store-left">
                                    ${renderStoreLogoHtml(offer.store, offer.url, offer.stockStatus, offer.logoUrl, 'row')}
                                    <span class="ufhpc-store-name">${escapeHtml(offer.store)}</span>
                                    ${isCompCheapest ? `<span class="ufhpc-lowest-tag">${UI_ICONS.trophy} ${this.lang === 'en' ? 'Lowest' : 'Halvin'}</span>` : ''}
                                </div>
                                <div class="ufhpc-store-right">
                                    <span class="ufhpc-store-price-line">
                                        <span class="ufhpc-store-price ${isCompCheapest ? 'is-lowest-price' : ''}">${formatEur(displayedPrice)}</span>
                                        ${deltaDiff >= 1 ? `<span class="ufhpc-store-delta ${compDeltaTier}">+${formatEur(deltaDiff, 0)}</span>` : ''}
                                        <span class="ufhpc-store-ext">${UI_ICONS.external}</span>
                                    </span>
                                </div>
                            </a>
                        `;
                    }).join('')}
                </div>
            ` : `<div class="ufhpc-empty">${escapeHtml(t.emptyResult)}</div>`;

            const compToriHtml = (compTori.items && compTori.items.length > 0) ? `
                <div class="ufhpc-section-bar">
                    <span class="ufhpc-section-title">${UI_ICONS.recycle} ${escapeHtml(t.toriTitle(compTori.items.length))}</span>
                </div>
                <div class="ufhpc-stores-list">
                    ${renderToriRowsHtml(compTori.items, compLowestNew, t, 4, false, Boolean(compLowestNew))}
                </div>
            ` : `
                <div class="ufhpc-section-bar">
                    <span class="ufhpc-section-title">${UI_ICONS.recycle} ${escapeHtml(t.toriTitle(0))}</span>
                </div>
                <div class="ufhpc-empty">${escapeHtml(t.toriEmpty)}</div>
            `;

                const compAlternatives = this.compareComparison.alternatives || [];
                const compVariantSelectHtml = compAlternatives.length > 1 ? `
                    <select class="ufhpc-variant-select" id="ufhpc-compare-variant-select" title="${escapeHtml(t.variantLabel)}">
                        ${compAlternatives.map(alt => `
                            <option value="${escapeHtml(alt.url)}" ${alt.url === compProd?.url ? 'selected' : ''}>
                                ${escapeHtml(alt.name)} — ${formatEur(alt.lowestPrice)} (${alt.storeCount} kauppaa)
                            </option>
                        `).join('')}
                    </select>
                ` : '';

                bodyHtml = `
                    <div class="ufhpc-product-title" style="font-size:13px; color:#a5b4fc;">
                        ${escapeHtml(compProd?.title || this.compareQuery)}
                    </div>
                    ${compVariantSelectHtml}
                    <div class="ufhpc-metrics">
                        <div class="ufhpc-metric-box">
                            <span class="ufhpc-metric-label">${escapeHtml(t.compareNewLowest)}</span>
                            <span class="ufhpc-metric-value">${formatEur(compLowestNew)}</span>
                            <span class="ufhpc-metric-sub">${escapeHtml(newDiffStr)}</span>
                        </div>
                        <div class="ufhpc-metric-box">
                            <span class="ufhpc-metric-label">${escapeHtml(t.compareToriLowest)}</span>
                            <span class="ufhpc-metric-value" style="color:#fda4af;">${compToriMin ? formatEur(compToriMin, 0) : '—'}</span>
                            <span class="ufhpc-metric-sub">${escapeHtml(toriSubStr)}</span>
                        </div>
                    </div>
                    ${compChartHtml}
                    ${compStoresHtml}
                    ${compToriHtml}
                `;
            } else {
                bodyHtml = `<div class="ufhpc-empty">${escapeHtml(t.compareHeader)}</div>`;
            }

            return `
                <div class="ufhpc-col ufhpc-col-compare">
                    <div class="ufhpc-section-title">${escapeHtml(t.compareHeader)}</div>
                    ${chipsHtml}
                    <div class="ufhpc-search-wrap">
                        <form class="ufhpc-search-box" id="ufhpc-compare-search-form">
                            <div class="ufhpc-search-icon">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                            </div>
                            <input type="text" class="ufhpc-search-input" id="ufhpc-compare-search-input"
                                   autocomplete="off"
                                   placeholder="${escapeHtml(t.compareInputPlaceholder)}"
                                   value="${escapeHtml(this.compareQuery || suggestions[0] || '')}" />
                            <button type="submit" class="ufhpc-search-btn">${escapeHtml(t.compareActionBtn)}</button>
                        </form>
                        <div class="ufhpc-ac-menu" id="ufhpc-compare-ac-menu"></div>
                    </div>
                    ${bodyHtml}
                </div>
            `;
        }

        renderResult(productInfo, comparison, verdict) {
            this.lastProductInfo = productInfo;
            this.lastComparison = comparison;

            const t = I18N[this.lang] || I18N.fi;
            const theme = verdict.theme;
            this.setThemeVars(theme);

            const storeName = detectCurrentStore().name;
            const marketProd = comparison?.product;
            const isVehicle = productInfo.category === 'vehicles' || Boolean(productInfo.vehicleData) || Boolean(marketProd?.isVehicle);
            const vData = productInfo.vehicleData || marketProd?.vehicleData;
            const vLinks = marketProd?.marketLinks || buildAutomotiveMarketLinks(vData?.makeModel || productInfo.name, vData?.regPlate);
            const { offers, totalOfferCount, lowestPrice, lowestNonClubPrice, lowestNonClubOffer } = getFilteredOffersAndLowest(
                marketProd,
                this.includeShipping,
                this.inStockOnly,
                productInfo
            );

            const modelCodes = extractModelCodes(`${productInfo.name || ''} ${productInfo.mpn || ''}`);
            const bestModelQuery = (modelCodes[0]
                ? `${productInfo.brand ? productInfo.brand + ' ' : ''}${modelCodes[0]}`
                : null) || extractConciseModelQuery(productInfo.name) || productInfo.name || productInfo.ean || '';
            const searchTermRaw = marketProd?.title || bestModelQuery || productInfo.ean || '';
            const encodedSearch = encodeURIComponent(marketProd?.title || bestModelQuery);
            const hintaUrl = marketProd?.url || `https://hinta.fi/haku?q=${encodedSearch}`;

            const toriData = comparison?.tori || { query: '', items: [], stats: null };
            const toriSearchUrl = `https://www.tori.fi/recommerce/forsale/search?q=${encodeURIComponent(toriData.query || extractConciseModelQuery(productInfo.name) || bestModelQuery || searchTermRaw)}`;

            let deltaText = '';
            let handleLabel = theme.label;
            const chevronIco = this.dockSide === 'left' ? UI_ICONS.chevronRight : UI_ICONS.chevronLeft;
            if (verdict.isClubVerdict && verdict.clubOffer) {
                deltaText = `Norm. ${formatEur(verdict.clubOffer.normalPrice)}`;
                handleLabel = `${verdict.clubOffer.clubLabel} · ${formatEur(verdict.clubOffer.clubPrice)}`;
            } else if (verdict.isBundleVerdict && verdict.diffEur !== null) {
                const sign = verdict.diffEur > 0 ? '+' : '';
                deltaText = `${sign}${formatEur(verdict.diffEur)} (${sign}${verdict.diffPct.toFixed(1)}%)`;
                handleLabel = `${verdict.diffEur < 0 ? (this.lang === 'en' ? 'Savings' : 'Säästö') : (this.lang === 'en' ? 'Diff' : 'Erotus')} ${sign}${Math.round(verdict.diffEur)} €`;
            } else if (isVehicle) {
                const dep = vData?.depreciation || calculateVehicleDepreciation(productInfo.currentPrice, vData?.year, vData?.mileage);
                deltaText = dep ? `Uutena ~${formatEur(dep.estimatedNewPrice, 0)}` : 'Ajoneuvo';
                handleLabel = `${vData?.makeModel || 'Auto'} · ${formatEur(productInfo.currentPrice, 0)}`;
            } else if (verdict.diffEur !== null && lowestPrice) {
                if (!productInfo.isUsedSite && verdict.diffEur <= 0.05) {
                    deltaText = t.cheapestBadge;
                    handleLabel = `${t.handleCheapest} · ${formatEur(productInfo.currentPrice)}`;
                } else {
                    const sign = verdict.diffEur > 0 ? '+' : '';
                    deltaText = `${sign}${formatEur(verdict.diffEur)} (${sign}${verdict.diffPct.toFixed(1)}%)`;
                    handleLabel = `${formatEur(productInfo.currentPrice)} (${sign}${Math.round(verdict.diffEur)} €)`;
                }
            } else if (productInfo.currentPrice) {
                handleLabel = `${formatEur(productInfo.currentPrice)}`;
            }

            // Lazy Collapsed Render: Skip building 300+ panel DOM nodes & SVG charts while sidebar is minimized to edge pill
            if (this.isCollapsed) {
                this._panelNeedsHydration = true;
                const collapsedToastHtml = (latestUpdateVersion && !updateToastDismissed && !this.updateInstalling) ? `
                    <div class="ufhpc-update-toast" id="ufhpc-update-toast">
                        <div class="ufhpc-update-toast-top">
                            <span class="ufhpc-update-toast-title">${UI_ICONS.bell} ${this.lang === 'en' ? `HintaTutka Update (v${escapeHtml(latestUpdateVersion)})` : `HintaTutka-päivitys saatavilla (v${escapeHtml(latestUpdateVersion)})`}</span>
                            <button type="button" class="ufhpc-update-toast-close" id="ufhpc-update-toast-close" title="Sulje ilmoitus">${UI_ICONS.close}</button>
                        </div>
                        <div class="ufhpc-update-toast-actions">
                            <a class="ufhpc-update-toast-btn" id="ufhpc-toast-update-btn" href="${PRIMARY_UPDATE_URL}" target="_blank" rel="noopener noreferrer">
                                ${this.lang === 'en'
                                    ? (IS_MV3_EXTENSION ? 'Download MV3 Update (.zip) ↗' : 'Install Update ↗')
                                    : (IS_MV3_EXTENSION ? 'Lataa MV3-päivitys (.zip) ↗' : 'Asenna päivitys ↗')}
                            </a>
                        </div>
                    </div>
                ` : '';

                this.wrapperEl.innerHTML = `
                    ${collapsedToastHtml}
                    <div class="ufhpc-handle" id="ufhpc-toggle-handle" title="HintaTutka (Alt+H) • Drag vertically">
                        ${(latestUpdateVersion || this.updateInstalling) ? '<div class="ufhpc-handle-update-badge" title="Päivitys!"></div>' : ''}
                        <span class="ufhpc-handle-dot"></span>
                        <span class="ufhpc-handle-text">${escapeHtml(handleLabel)}</span>
                        <span class="ufhpc-handle-chevron">${chevronIco}</span>
                    </div>
                    <div class="ufhpc-panel is-lazy-shell ${this.isExpanded ? 'is-expanded' : ''}"></div>
                `;
                this.bindCommonEvents(productInfo);
                return;
            }
            this._panelNeedsHydration = false;

            const alternatives = comparison?.alternatives || [];
            const variantSelectHtml = alternatives.length > 1 ? `
                <select class="ufhpc-variant-select" id="ufhpc-variant-select" title="${escapeHtml(t.variantLabel)}">
                    ${alternatives.map(alt => `
                        <option value="${escapeHtml(alt.url)}" ${alt.url === marketProd?.url ? 'selected' : ''}>
                            ${escapeHtml(alt.name)} — ${formatEur(alt.lowestPrice)} (${alt.storeCount} kauppaa)
                        </option>
                    `).join('')}
                </select>
            ` : '';

            let storesHtml = '';
            if (isVehicle) {
                const conciseMakeModel = vData?.makeModel || extractConciseVehicleQuery(productInfo.name).makeModel || productInfo.name;
                const dealerRows = [
                    { name: 'Hedin Automotive', url: vLinks.hedinUrl, tag: 'Liikeketju', color: '#38bdf8' },
                    { name: 'Auto1.fi', url: vLinks.auto1Url, tag: 'Autohaku', color: '#f59e0b' },
                    { name: 'Kamux', url: vLinks.kamuxUrl, tag: 'Suuri ketju', color: '#10b981' },
                    { name: 'Saka', url: vLinks.sakaUrl, tag: 'Suuri ketju', color: '#ef4444' },
                    { name: 'J. Rinta-Jouppi', url: vLinks.rintaJouppiUrl, tag: 'Liikeketju', color: '#6366f1' },
                    { name: 'K-Auto', url: vLinks.kAutoUrl, tag: 'Merkkiliike', color: '#ec4899' },
                    { name: 'Nettiauto', url: vLinks.nettiautoUrl, tag: 'Markkinapaikka', color: '#f97316' },
                    { name: 'Tori Autot', url: vLinks.toriAutotUrl, tag: 'Käytetyt', color: '#06b6d4' }
                ];

                storesHtml = `
                    <div class="ufhpc-veh-specs-card">
                        <div class="ufhpc-veh-specs-header">
                            <span class="ufhpc-veh-title-text" style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.car} ${escapeHtml(conciseMakeModel)}</span>
                            ${vData?.regPlate ? `<span class="ufhpc-veh-plate-pill">${escapeHtml(vData.regPlate)}</span>` : ''}
                        </div>
                        <div class="ufhpc-veh-specs-grid">
                            ${vData?.year ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Year' : 'Vuosimalli'}:</span><span class="ufhpc-vspec-val">${vData.year}</span></div>` : ''}
                            ${vData?.mileage ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Mileage' : 'Mittarilukema'}:</span><span class="ufhpc-vspec-val">${formatKm(vData.mileage)}</span></div>` : ''}
                            ${vData?.engine ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Engine' : 'Moottori'}:</span><span class="ufhpc-vspec-val">${escapeHtml(vData.engine)}</span></div>` : ''}
                            ${vData?.fuel && (!vData?.engine || !vData.engine.toLowerCase().includes(vData.fuel.toLowerCase())) ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Fuel' : 'Käyttövoima'}:</span><span class="ufhpc-vspec-val">${escapeHtml(vData.fuel)}</span></div>` : ''}
                            ${vData?.transmission ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Transmission' : 'Vaihteisto'}:</span><span class="ufhpc-vspec-val">${escapeHtml(vData.transmission)}</span></div>` : ''}
                            ${vData?.driveType ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Drivetrain' : 'Vetotapa'}:</span><span class="ufhpc-vspec-val">${escapeHtml(vData.driveType)}</span></div>` : ''}
                            ${vData?.power ? `<div class="ufhpc-vspec-item"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Power' : 'Teho'}:</span><span class="ufhpc-vspec-val">${escapeHtml(vData.power)}</span></div>` : ''}
                            ${vData?.seller ? `<div class="ufhpc-vspec-item" style="grid-column: span 2;"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Seller' : 'Myyjä'}:</span><span class="ufhpc-vspec-val">${escapeHtml(vData.seller)}</span></div>` : ''}
                            ${(vData?.engine || vData?.fuel) ? (() => {
                                const costs = estimateFinnishVehicleRunningCosts(vData.engine, vData.fuel);
                                return `<div class="ufhpc-vspec-item" style="grid-column: span 2; background: rgba(245, 158, 11, 0.08); border-radius: 4px; padding: 4px 6px;"><span class="ufhpc-vspec-lbl">${this.lang === 'en' ? 'Annual Taxes & Fuel' : 'Vuotuiset verot & kulut'} (${escapeHtml(costs.fuelTypeLabel)}):</span><span class="ufhpc-vspec-val" style="color: #fbbf24;">~${costs.totalTaxAnnual} €/v vero • ~${costs.fuelCostPer100km} €/100km</span></div>`;
                            })() : ''}
                        </div>
                    </div>

                    <div class="ufhpc-section-bar" style="margin-top: 10px;">
                        <span class="ufhpc-section-title">${UI_ICONS.store} ${this.lang === 'en' ? 'Dealer & Market Benchmark (8)' : 'Autoliikkeet & Markkinahaku (8)'}</span>
                    </div>
                    <div class="ufhpc-veh-dealers-list">
                        ${dealerRows.map(d => `
                            <a class="ufhpc-veh-dealer-row" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">
                                <div class="ufhpc-veh-dealer-left">
                                    ${renderStoreLogoHtml(d.name, d.url, '', '', 'row')}
                                    <span class="ufhpc-veh-dealer-name">${escapeHtml(d.name)}</span>
                                    <span class="ufhpc-veh-dealer-badge">${escapeHtml(d.tag)}</span>
                                </div>
                                <span class="ufhpc-veh-dealer-arrow">Etsi ↗</span>
                            </a>
                        `).join('')}
                    </div>
                `;
            } else if (marketProd && (offers.length > 0 || (this.inStockOnly && totalOfferCount > 0))) {
                const topOffers = offers.slice(0, CONFIG.maxStoresShown);
                const firstOfferIsClub = Boolean(topOffers[0]?.isClubOffer);
                const topPrices = topOffers.map(o => this.includeShipping ? (o.totalPrice || o.price) : o.price).filter(p => Number.isFinite(p) && p > 0);
                const maxOfferPrice = topPrices.length > 0 ? Math.max(...topPrices) : 0;
                const minOfferPrice = topPrices.length > 0 ? Math.min(...topPrices) : 0;
                storesHtml = `
                    <div class="ufhpc-section-bar">
                        <span class="ufhpc-section-title">${UI_ICONS.store} ${escapeHtml(t.cheapestStores(offers.length))}</span>
                        <div class="ufhpc-filters">
                            <button type="button" class="ufhpc-pill-btn ${this.includeShipping ? 'is-active' : ''}" id="ufhpc-btn-ship">
                                ${UI_ICONS.truck} ${escapeHtml(t.filterShip)}
                            </button>
                            <button type="button" class="ufhpc-pill-btn ${this.inStockOnly ? 'is-active' : ''}" id="ufhpc-btn-stock">
                                ${UI_ICONS.box} ${escapeHtml(t.filterStock)}
                            </button>
                        </div>
                    </div>
                    <div class="ufhpc-stores-list">
                        ${topOffers.length > 0 ? topOffers.map((offer, offerIdx) => {
                            const currentIdentity = normalizeStoreIdentity(storeName);
                            const offerIdentity = normalizeStoreIdentity(offer.store);
                            const isCurrent = !productInfo.isUsedSite && Boolean(
                                currentIdentity && offerIdentity &&
                                (offerIdentity === currentIdentity || offerIdentity.includes(currentIdentity) || currentIdentity.includes(offerIdentity))
                            );
                            const isCheapestOffer = offerIdx === 0 && !offer.isClubOffer;
                            const isBestNonClub = firstOfferIsClub && lowestNonClubOffer && offer.store === lowestNonClubOffer.store && offer.price === lowestNonClubOffer.price;
                            const displayedPrice = this.includeShipping ? (offer.totalPrice || offer.price) : offer.price;
                            const barPct = maxOfferPrice > 0 ? Math.max(18, Math.min(100, Math.round((displayedPrice / maxOfferPrice) * 100))) : 0;
                            const deltaFromLowest = (!isCheapestOffer && !offer.isClubOffer && minOfferPrice > 0) ? (displayedPrice - minOfferPrice) : 0;
                            const deltaPct = (deltaFromLowest >= 1 && minOfferPrice > 0) ? (deltaFromLowest / minOfferPrice) * 100 : 0;
                            const deltaTierClass = deltaPct >= 25 ? 'is-delta-high' : (deltaPct >= 10 ? 'is-delta-mid' : 'is-delta-mild');
                            let shipText = offer.deliveryFee === 0
                                ? t.freeShipping
                                : (this.includeShipping
                                    ? `(${formatEur(offer.price)} + ${formatEur(offer.deliveryFee)})`
                                    : (offer.totalPrice > offer.price ? `${t.delivered(formatEur(offer.totalPrice))}` : ''));
                            if (offer.isClubOffer && offer.normalPrice) {
                                shipText = `Norm. ${formatEur(offer.normalPrice)}${offer.deliveryFee > 0 ? ` (+${formatEur(offer.deliveryFee)})` : ''}`;
                            }
                            return `
                                <a class="ufhpc-store-row ${isCurrent ? 'is-current-store' : ''} ${isCheapestOffer ? 'is-cheapest' : ''} ${offer.isClubOffer ? 'is-club-offer' : ''}" href="${escapeHtml(offer.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(offer.stockLabel)}">
                                    <span class="ufhpc-store-bar" style="--bar-pct:${barPct}%;"></span>
                                    <div class="ufhpc-store-left">
                                        ${renderStoreLogoHtml(offer.store, offer.url, offer.stockStatus, offer.logoUrl, 'row')}
                                        <span class="ufhpc-store-name">${escapeHtml(offer.store)}</span>
                                        ${isCurrent ? `<span class="ufhpc-here-tag">${this.lang === 'en' ? 'Here' : 'Täällä'}</span>` : ''}
                                        ${isCheapestOffer ? `<span class="ufhpc-lowest-tag">${UI_ICONS.trophy} ${this.lang === 'en' ? 'Lowest' : 'Halvin'}</span>` : ''}
                                        ${offer.isClubOffer ? `<span class="ufhpc-club-tag">${UI_ICONS.crown} ${escapeHtml(offer.clubLabel || 'KLUBI')}</span>` : ''}
                                        ${isBestNonClub ? `<span class="ufhpc-nonclub-tag">${escapeHtml(t.nonClubCheapestTag)}</span>` : ''}
                                    </div>
                                    <div class="ufhpc-store-right">
                                        <span class="ufhpc-store-price-line">
                                            <span class="ufhpc-store-price ${isCheapestOffer ? 'is-lowest-price' : ''}" ${offer.isClubOffer ? 'style="color:#e9d5ff;"' : ''}>${formatEur(displayedPrice)}</span>
                                            ${deltaFromLowest >= 1 ? `<span class="ufhpc-store-delta ${deltaTierClass}">+${formatEur(deltaFromLowest, 0)}</span>` : ''}
                                            <span class="ufhpc-store-ext">${UI_ICONS.external}</span>
                                        </span>
                                        ${shipText ? `<span class="ufhpc-store-ship">${escapeHtml(shipText)}</span>` : ''}
                                    </div>
                                </a>
                            `;
                        }).join('') : `<div class="ufhpc-empty">${this.lang === 'en' ? 'No in-stock offers match this filter. Toggle off "In Stock" to view all stores.' : 'Ei varastossa olevia tarjouksia. Kytke "Varastossa"-suodatin pois nähdäksesi kaikki kaupat.'}</div>`}
                    </div>
                `;
            } else {
                storesHtml = `
                    <div class="ufhpc-empty">
                        ${escapeHtml(t.emptyResult)}
                    </div>
                `;
            }

            let filteredTori = toriData.items || [];
            if (this.toriDiiliOnly) {
                filteredTori = filteredTori.filter(item => item.hasToriDiili);
            }
            if (this.vintedOnly) {
                filteredTori = filteredTori.filter(item => item.source === 'vinted');
            }
            if (this.huutoOnly) {
                filteredTori = filteredTori.filter(item => item.source === 'huuto');
            }

            const toriCount = toriData.toriCount ?? (toriData.items?.filter(x => x.source === 'tori').length || 0);
            const vintedCount = toriData.vintedCount ?? (toriData.items?.filter(x => x.source === 'vinted').length || 0);
            const huutoCount = toriData.huutoCount ?? (toriData.items?.filter(x => x.source === 'huuto').length || 0);
            const huutoSearchUrl = `https://www.huuto.net/haku?words=${encodeURIComponent(toriData.huutoQuery || toriData.query || extractConciseModelQuery(productInfo.name) || searchTermRaw)}`;

            let toriHtml = '';
            if (toriData.items && toriData.items.length > 0) {
                const hasNewRef = Boolean(lowestPrice);
                const refPrice = lowestPrice || productInfo.currentPrice;
                const isClothingOrUsed = productInfo.isUsedSite || productInfo.category === 'clothing' || filteredTori.some(x => x.source === 'vinted');
                toriHtml = `
                    <div class="ufhpc-section-bar">
                        <span class="ufhpc-section-title">${UI_ICONS.recycle} ${escapeHtml(t.toriTitle(filteredTori.length))}${isClothingOrUsed ? ` <span style="font-size:10px;font-weight:normal;opacity:0.8;margin-left:4px;">(${escapeHtml(t.similarListingsHint)})</span>` : ''}</span>
                        <div class="ufhpc-filters">
                            <button type="button" class="ufhpc-pill-btn ${this.toriDiiliOnly ? 'is-active-tori' : ''}" id="ufhpc-btn-toridiili" title="Näytä vain ToriDiili-kohteet">
                                ${UI_ICONS.shield} ToriDiili
                            </button>
                            <button type="button" class="ufhpc-pill-btn ${this.vintedOnly ? 'is-active-vinted' : ''}" id="ufhpc-btn-vintedfilter" title="Näytä vain Vinted-kohteet">
                                ${UI_ICONS.tag} Vinted
                            </button>
                            <button type="button" class="ufhpc-pill-btn ${this.huutoOnly ? 'is-active-huuto' : ''}" id="ufhpc-btn-huutofilter" title="Näytä vain Huuto.net-kohteet">
                                ${UI_ICONS.tag} Huuto
                            </button>
                        </div>
                    </div>
                    <div class="ufhpc-stores-list">
                        ${filteredTori.length > 0
                            ? renderToriRowsHtml(filteredTori, refPrice, t, CONFIG.maxToriShown, productInfo.isUsedSite, hasNewRef, toriData?.stats?.medianPrice || null, lowestPrice || null)
                            : `<div class="ufhpc-empty">${this.lang === 'en' ? 'No used listings match the active filter.' : 'Ei suodatinta vastaavia käytettyjä ilmoituksia.'}</div>`}
                    </div>
                `;
            } else {
                toriHtml = `
                    <div class="ufhpc-section-bar">
                        <span class="ufhpc-section-title">${UI_ICONS.recycle} ${escapeHtml(t.toriTitle(0))}</span>
                    </div>
                    <div class="ufhpc-empty">${escapeHtml(t.toriEmpty)}</div>
                `;
            }

            const low30dSub = ((verdict.isClubVerdict || offers[0]?.isClubOffer) && lowestNonClubPrice && lowestNonClubOffer)
                ? `Ilman klubia: ${formatEur(lowestNonClubPrice)} (${lowestNonClubOffer.store})`
                : (marketProd?.history?.atl
                    ? `ATL: ${formatEur(marketProd.history.atl.price)} (${marketProd.history.atl.dateStr})`
                    : (marketProd?.low30d
                        ? t.low30d(formatEur(marketProd.low30d))
                        : (marketProd?.lowestDelivered ? t.delivered(formatEur(marketProd.lowestDelivered)) : t.freeShipping)));

            const cheapestToriPrice = filteredTori[0]?.price;
            const unitInfo = productInfo.unitPriceInfo;
            let thisStoreSub = productInfo.clubOffer?.normalPrice
                ? `Norm. ${formatEur(productInfo.clubOffer.normalPrice)}${cheapestToriPrice ? ` · Tori ${formatEur(cheapestToriPrice, 0)}` : ''}`
                : (unitInfo
                    ? `${unitInfo.formatted}${unitInfo.quantityStr ? ` (${unitInfo.quantityStr})` : ''}`
                    : (cheapestToriPrice
                        ? `Käytetty alk. ${formatEur(cheapestToriPrice, 0)}`
                        : storeName));
            let thisStoreLabel = productInfo.clubOffer
                ? `${t.thisStore} (${productInfo.clubOffer.clubLabel})`
                : t.thisStore;

            let rightMetricLabel = lowestPrice
                ? t.marketLowest
                : (unitInfo
                    ? (this.lang === 'en' ? 'Unit Price' : 'Yksikköhinta')
                    : (toriData.stats ? (productInfo.isUsedSite ? (this.lang === 'en' ? 'Used Lowest' : 'Käytettynä halvin') : t.compareToriLowest) : t.marketLowest));
            let rightMetricValue = lowestPrice
                ? formatEur(lowestPrice)
                : (unitInfo
                    ? unitInfo.formatted
                    : (toriData.stats ? formatEur(toriData.stats.minPrice, 0) : '—'));
            let rightMetricSub = lowestPrice
                ? low30dSub
                : (unitInfo
                    ? (unitInfo.quantityStr ? `Pakkauskoko: ${unitInfo.quantityStr}` : storeName)
                    : (toriData.stats ? (this.lang === 'en' ? `Used median: ${formatEur(toriData.stats.medianPrice, 0)}` : `Käytettyjen mediaani: ${formatEur(toriData.stats.medianPrice, 0)}`) : low30dSub));

            if (isVehicle) {
                const dep = vData?.depreciation || calculateVehicleDepreciation(productInfo.currentPrice, vData?.year, vData?.mileage);
                thisStoreLabel = this.lang === 'en' ? 'THIS VEHICLE' : 'TÄMÄ AUTO';
                thisStoreSub = [
                    vData?.mileage ? formatKm(vData.mileage) : null,
                    vData?.year ? String(vData.year) : null,
                    vData?.regPlate ? vData.regPlate : null
                ].filter(Boolean).join(' • ') || storeName;

                if (dep && dep.estimatedNewPrice) {
                    rightMetricLabel = this.lang === 'en' ? 'EST. NEW PRICE' : 'UUTENA (ARVIO)';
                    rightMetricValue = `~${formatEur(dep.estimatedNewPrice, 0)}`;
                    rightMetricSub = this.lang === 'en'
                        ? `Deprec. ~${formatEur(dep.monthlyDepreciation, 0)}/mo (-${dep.savingsVsNewPct}%)`
                        : `Arvonalenema ~${formatEur(dep.monthlyDepreciation, 0)}/kk (-${dep.savingsVsNewPct}%)`;
                } else {
                    rightMetricLabel = this.lang === 'en' ? 'MARKET BENCHMARK' : 'MARKKINATASO';
                    rightMetricValue = 'VERTAA';
                    rightMetricSub = this.lang === 'en' ? 'Compare dealers below' : 'Vertaa autoliikkeitä alla';
                }
            }

            if (productInfo.bundleData) {
                const bData = productInfo.bundleData;
                const marketDiy = bData.marketDiyTotal;
                const storeSeparate = bData.officialStandaloneTotal || bData.computedStandaloneTotal || bData.storeSeparateTotal;

                thisStoreLabel = bData.isPcBuild ? (this.lang === 'en' ? 'THIS PC BUILD' : 'KOKO KONE') : (this.lang === 'en' ? 'THIS BUNDLE' : 'TÄMÄ PAKETTI');
                thisStoreSub = `${bData.components.length} ${this.lang === 'en' ? 'components' : 'osaa'}`;

                if (marketDiy) {
                    rightMetricLabel = this.lang === 'en' ? 'CHEAPEST DIY (HINTA.FI)' : 'HALVIN DIY (HINTA.FI)';
                    rightMetricValue = formatEur(marketDiy);
                    if (productInfo.currentPrice) {
                        const diyDiff = productInfo.currentPrice - marketDiy;
                        if (diyDiff > 1.5) {
                            rightMetricSub = this.lang === 'en' ? `DIY saves ${formatEur(diyDiff, 0)}` : `DIY säästää ${formatEur(diyDiff, 0)}`;
                        } else if (diyDiff < -1.5) {
                            rightMetricSub = this.lang === 'en' ? `Bundle saves ${formatEur(Math.abs(diyDiff), 0)}` : `Paketti säästää ${formatEur(Math.abs(diyDiff), 0)}`;
                        } else {
                            rightMetricSub = this.lang === 'en' ? 'Same price' : 'Sama hinta';
                        }
                    } else {
                        rightMetricSub = this.lang === 'en' ? 'Sum across stores' : 'Summa eri kaupoista';
                    }
                } else if (storeSeparate) {
                    rightMetricLabel = this.lang === 'en' ? 'PARTS SEPARATELY' : 'OSAT ERIKSEEN';
                    rightMetricValue = formatEur(storeSeparate);
                    if (productInfo.currentPrice) {
                        const sDiff = productInfo.currentPrice - storeSeparate;
                        if (sDiff < -1) {
                            rightMetricSub = this.lang === 'en' ? `Save -${formatEur(Math.abs(sDiff), 0)} (-${((Math.abs(sDiff) / storeSeparate) * 100).toFixed(1)}%)` : `Säästö -${formatEur(Math.abs(sDiff), 0)} (-${((Math.abs(sDiff) / storeSeparate) * 100).toFixed(1)}%)`;
                        } else if (sDiff > 1) {
                            rightMetricSub = this.lang === 'en' ? `+${formatEur(sDiff, 0)} (+${((sDiff / storeSeparate) * 100).toFixed(1)}%)` : `Kalliimpi +${formatEur(sDiff, 0)} (+${((sDiff / storeSeparate) * 100).toFixed(1)}%)`;
                        } else {
                            rightMetricSub = this.lang === 'en' ? 'Same price' : 'Sama hinta';
                        }
                    } else {
                        rightMetricSub = this.lang === 'en' ? 'Standalone total' : 'Osien kokonaishinta';
                    }
                } else {
                    rightMetricLabel = this.lang === 'en' ? 'PARTS SEPARATELY' : 'OSAT ERIKSEEN';
                    rightMetricValue = '—';
                    rightMetricSub = this.lang === 'en' ? `${bData.components.length} components` : `${bData.components.length} komponenttia`;
                }
            }

            const isHintaMatched = Boolean(marketProd && offers.length > 0);
            const hintaStoreCount = offers.length;
            const hintaBtnLabel = isHintaMatched ? `Hinta.fi (${hintaStoreCount}) ↗` : `Hinta.fi (0) ↗`;
            const hintaBtnClass = isHintaMatched ? '' : 'is-zero';
            const fallbackSecondaryClass = isHintaMatched ? 'is-secondary' : '';

            const vintedSearchUrl = `https://www.vinted.fi/catalog?search_text=${encodeURIComponent(toriData.vintedQuery || toriData.query || extractConciseModelQuery(productInfo.name) || searchTermRaw)}`;

            const actionBtnsHtml = (productInfo.category === 'vehicles' || isVehicle) ? `
                <a class="ufhpc-btn ufhpc-btn-hedin" href="${escapeHtml(vLinks.hedinUrl)}" target="_blank" rel="noopener noreferrer">
                    Hedin ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-auto1" href="${escapeHtml(vLinks.auto1Url)}" target="_blank" rel="noopener noreferrer">
                    Auto1 ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-kamux" href="${escapeHtml(vLinks.kamuxUrl)}" target="_blank" rel="noopener noreferrer">
                    Kamux ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-saka" href="${escapeHtml(vLinks.sakaUrl)}" target="_blank" rel="noopener noreferrer">
                    Saka ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-rintajouppi is-secondary" href="${escapeHtml(vLinks.rintaJouppiUrl)}" target="_blank" rel="noopener noreferrer">
                    Rinta-Jouppi ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-kauto is-secondary" href="${escapeHtml(vLinks.kAutoUrl)}" target="_blank" rel="noopener noreferrer">
                    K-Auto ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-nettiauto is-secondary" href="${escapeHtml(vLinks.nettiautoUrl)}" target="_blank" rel="noopener noreferrer">
                    Nettiauto ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-tori is-secondary" href="${escapeHtml(vLinks.toriAutotUrl)}" target="_blank" rel="noopener noreferrer">
                    Tori Autot ↗
                </a>
            ` : (productInfo.category === 'grocery' ? `
                <a class="ufhpc-btn ufhpc-btn-hinta" href="https://www.s-kaupat.fi/haku?q=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    S-kaupat ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaopas is-secondary" href="https://www.k-ruoka.fi/kauppa/tuotehaku?haku=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    K-Ruoka ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-tori is-secondary" href="https://www.fiksuruoka.fi/search?q=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Fiksuruoka ↗
                </a>
            ` : (productInfo.category === 'furniture' ? `
                <a class="ufhpc-btn ufhpc-btn-hinta" href="https://www.ikea.com/fi/fi/search/?q=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    IKEA ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaseuranta ${fallbackSecondaryClass}" href="https://hintaseuranta.fi/haku/${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Hintaseuranta ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaopas ${fallbackSecondaryClass}" href="https://hintaopas.fi/search?query=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Hintaopas ↗
                </a>
            ` : (productInfo.category === 'sports' ? `
                <a class="ufhpc-btn ufhpc-btn-hinta ${hintaBtnClass}" href="${escapeHtml(hintaUrl)}" target="_blank" rel="noopener noreferrer">
                    ${hintaBtnLabel}
                </a>
                <a class="ufhpc-btn ufhpc-btn-intersport is-secondary" href="https://www.intersport.fi/fi/haku/?q=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Intersport ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-budgetsport is-secondary" href="https://www.budgetsport.fi/haku/?q=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Budget Sport ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaseuranta ${fallbackSecondaryClass}" href="https://hintaseuranta.fi/haku/${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Hintaseuranta ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaopas ${fallbackSecondaryClass}" href="https://hintaopas.fi/search?query=${encodedSearch}" target="_blank" rel="noopener noreferrer">
                    Hintaopas ↗
                </a>
            ` : `
                <a class="ufhpc-btn ufhpc-btn-hinta ${hintaBtnClass}" href="${escapeHtml(hintaUrl)}" target="_blank" rel="noopener noreferrer">
                    ${hintaBtnLabel}
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaseuranta ${fallbackSecondaryClass}" href="https://hintaseuranta.fi/haku/${encodedSearch}" target="_blank" rel="noopener noreferrer" title="Hae Hintaseurannasta">
                    Hintaseuranta ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-hintaopas ${fallbackSecondaryClass}" href="https://hintaopas.fi/search?query=${encodedSearch}" target="_blank" rel="noopener noreferrer" title="Hae Hintaoppaasta">
                    Hintaopas ↗
                </a>
            `)));

            const usedActionBtnsHtml = `
                <a class="ufhpc-btn ufhpc-btn-tori ${toriCount === 0 ? 'is-zero' : ''}" href="${escapeHtml(toriSearchUrl)}" target="_blank" rel="noopener noreferrer">
                    Tori (${toriCount}) ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-vinted ${vintedCount === 0 ? 'is-zero' : ''}" href="${escapeHtml(vintedSearchUrl)}" target="_blank" rel="noopener noreferrer">
                    Vinted (${vintedCount}) ↗
                </a>
                <a class="ufhpc-btn ufhpc-btn-huuto ${huutoCount === 0 ? 'is-zero' : ''}" href="${escapeHtml(huutoSearchUrl)}" target="_blank" rel="noopener noreferrer">
                    Huuto (${huutoCount}) ↗
                </a>
            `;

            // Bargaining Advisor on Used Item Pages
            let bargainHtml = '';
            const currentStore = detectCurrentStore();
            if (currentStore.isUsedSite && productInfo.currentPrice > 0) {
                const asking = productInfo.currentPrice;
                const med = toriData?.stats?.medianPrice;
                let suggested = null;
                if (med && asking > med) {
                    suggested = Math.round(med * 0.93);
                } else {
                    suggested = Math.round(asking * 0.88);
                }
                if (lowestPrice && lowestPrice > 0) {
                    suggested = Math.min(suggested, Math.round(lowestPrice * 0.75));
                }
                if (suggested > 0 && suggested < asking) {
                    const bargainOfferText = t.bargainMsgText(productInfo.name || 'tuote', formatEur(suggested, 0));
                    bargainHtml = `
                        <div class="ufhpc-bargain-box">
                            <div class="ufhpc-bargain-head">
                                <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.tag} ${escapeHtml(t.bargainAdvisor)}</span>
                                <span class="ufhpc-bargain-tag">${escapeHtml(t.bargainFairOffer)}: <strong>${formatEur(suggested, 0)}</strong></span>
                            </div>
                            <div class="ufhpc-bargain-quote">"${escapeHtml(bargainOfferText)}"</div>
                            <button type="button" class="ufhpc-btn-copy-offer" id="ufhpc-btn-copy-offer" data-offer-msg="${escapeHtml(bargainOfferText)}">
                                ${escapeHtml(t.copyOfferBtn)}
                            </button>
                        </div>
                    `;
                }
            }

            // Store Bonus Calculator (S-Bonus & K-Plussa)
            let bonusHtml = '';
            const hostLow = location.hostname.toLowerCase();
            if ((hostLow.includes('s-kaupat') || hostLow.includes('prisma')) && productInfo.currentPrice >= 10) {
                const bonusEur = (productInfo.currentPrice * 0.05).toFixed(2);
                const effPrice = (productInfo.currentPrice - Number(bonusEur)).toFixed(2);
                bonusHtml = `
                    <div class="ufhpc-bonus-box">
                        <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.spark} <span><strong>S-Bonus (5%):</strong> jopa <strong>-${bonusEur.replace('.', ',')} €</strong> takaisin rahana tilille (todellinen hinta <strong>${effPrice.replace('.', ',')} €</strong>)</span></span>
                    </div>
                `;
            } else if (hostLow.includes('k-ruoka') && productInfo.currentPrice >= 5) {
                const plussa = Math.round(productInfo.currentPrice);
                bonusHtml = `
                    <div class="ufhpc-bonus-box">
                        <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.spark} <span><strong>K-Plussa:</strong> kerryttää n. <strong>${plussa}</strong> Plussa-pistettä</span></span>
                    </div>
                `;
            }

            // v9.0: Club Price Truth Audit (exposes illusory "Club" discounts vs. genuine market lows)
            let clubAuditHtml = '';
            if (!productInfo.isUsedSite && productInfo.clubOffer) {
                const clubAudit = evaluateClubBenchmark(
                    productInfo.clubOffer,
                    lowestNonClubPrice,
                    lowestNonClubOffer?.store,
                    marketProd?.history?.atl?.price || null,
                    this.lang
                );
                if (clubAudit) {
                    const clubAuditIcon = (clubAudit.tier === 'fake' || clubAudit.tier === 'warning')
                        ? UI_ICONS.alert
                        : (clubAudit.tier === 'genuine' ? UI_ICONS.trophy : UI_ICONS.crown);
                    clubAuditHtml = `
                        <div class="ufhpc-club-audit-box is-${escapeHtml(clubAudit.tier)}">
                            <div class="ufhpc-club-audit-head">
                                <span style="display:inline-flex;align-items:center;gap:5px;">${clubAuditIcon} ${escapeHtml(clubAudit.badge)}</span>
                                <span style="display:inline-flex;align-items:center;gap:4px;">${UI_ICONS.crown} ${escapeHtml(productInfo.clubOffer.clubLabel || 'KLUBI')}</span>
                            </div>
                            <div>${escapeHtml(clubAudit.summary)}</div>
                        </div>
                    `;
                }
            }

            // v9.0: Predictive Price & Finnish Seasonal Buy/Wait Engine
            const forecast = !productInfo.isUsedSite
                ? computePredictivePriceAnalytics(marketProd?.history, lowestPrice || productInfo.currentPrice, this.lang)
                : null;
            const forecastTrendIcon = forecast
                ? (forecast.trendDir === 'falling' ? UI_ICONS.trendDown : (forecast.trendDir === 'rising' ? UI_ICONS.trendUp : UI_ICONS.trendFlat))
                : '';
            const forecastTrendText = forecast ? stripLeadingEmoji(forecast.trendLabel) : '';
            const forecastActionIcon = forecast
                ? (forecast.action === 'buy_now' ? UI_ICONS.bolt : (forecast.action === 'wait_sale' || forecast.action === 'wait_dip' ? UI_ICONS.clock : UI_ICONS.chart))
                : '';
            const isCurrentExpensive = verdict.diffEur !== null && verdict.diffEur > 1.0;
            // Suppress standalone chip when current store is expensive so we don't display a green BUY NOW directly under a red TOO EXPENSIVE card
            const forecastChipHtml = (forecast && !isCurrentExpensive && (forecast.action === 'buy_now' || forecast.action === 'wait_sale')) ? `
                <div class="ufhpc-forecast-chip is-${escapeHtml(forecast.action)}" data-main-tab="history" title="${escapeHtml(forecast.headline)}">
                    <span style="display:inline-flex;align-items:center;gap:5px;">${forecastActionIcon} ${escapeHtml(forecast.badge)}</span>
                    <span style="display:inline-flex;align-items:center;gap:4px;opacity:0.88;">${forecastTrendIcon} ${escapeHtml(forecastTrendText)} ${UI_ICONS.chevronRight}</span>
                </div>
            ` : '';
            const forecastCardHtml = forecast ? `
                <div class="ufhpc-forecast-card is-${escapeHtml(forecast.action)}">
                    <div class="ufhpc-forecast-top">
                        <span class="ufhpc-forecast-badge" style="display:inline-flex;align-items:center;gap:5px;">${forecastActionIcon} ${escapeHtml(forecast.badge)}</span>
                        <span class="ufhpc-forecast-trend" style="display:inline-flex;align-items:center;gap:4px;">${forecastTrendIcon} ${escapeHtml(forecastTrendText)}</span>
                    </div>
                    <div>${escapeHtml(forecast.headline)}</div>
                </div>
            ` : '';

            // v9.4: Cross-Border EU Shipping & Finnish VAT Optimizer ("Suomi-lisä" detector)
            let euCrossBorderHtml = '';
            if (isVehicle) {
                euCrossBorderHtml = `
                    <div class="ufhpc-eu-card">
                        <div class="ufhpc-eu-head">
                            <span class="ufhpc-eu-title">${UI_FLAGS.de} ${this.lang === 'en' ? 'Germany & EU Car Market (Import Benchmark)' : 'Saksa & EU-tuontiautojen hintataso'}</span>
                        </div>
                        <div class="ufhpc-eu-hubs">
                            <a class="ufhpc-eu-hub-btn" href="${escapeHtml(vLinks.mobileDeUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.de} Mobile.de ↗</a>
                            <a class="ufhpc-eu-hub-btn" href="${escapeHtml(vLinks.autoScoutUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.eu} AutoScout24 ↗</a>
                            ${vData?.regPlate ? `
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(vLinks.motonetUrl)}" target="_blank" rel="noopener noreferrer">${renderStoreLogoHtml('Motonet', vLinks.motonetUrl, '', '', 'hub')} Motonet (${escapeHtml(vData.regPlate)}) ↗</a>
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(vLinks.biltemaUrl)}" target="_blank" rel="noopener noreferrer">${renderStoreLogoHtml('Biltema', vLinks.biltemaUrl, '', '', 'hub')} Biltema (${escapeHtml(vData.regPlate)}) ↗</a>
                                ${vLinks.traficomUrl ? `<a class="ufhpc-eu-hub-btn" href="${escapeHtml(vLinks.traficomUrl)}" target="_blank" rel="noopener noreferrer">${UI_ICONS.shield} Traficom (${escapeHtml(vData.regPlate)}) ↗</a>` : ''}
                            ` : ''}
                        </div>
                    </div>
                `;
            } else if (productInfo.category !== 'grocery' && productInfo.category !== 'furniture') {
                const euLinks = buildEuHubLinks(bestModelQuery || searchTermRaw, productInfo.ean);
                let euData = comparison?.euCrossBorder;
                const currentProductTitle = productInfo?.name || bestModelQuery || searchTermRaw || '';
                if (euData && euData.landedTotalEur > 0) {
                    if (currentProductTitle && euData.title) {
                        const compat = evaluateSpecCompatibility(currentProductTitle, euData.title);
                        const matchWords = Boolean(euData.matchedByEan) || doesItemMatchQueryWords(euData.title, currentProductTitle);
                        if (compat.hasHardConflict || !matchWords || euData.title.split(/\s+/).length < 2) {
                            // Mismatched or stale cross-border EU card! Suppress live card so it falls back to clean manual hub links
                            euData = null;
                        }
                    } else if (!euData.title || euData.title.split(/\s+/).length < 2) {
                        euData = null;
                    }
                }
                const fiBestComparable = lowestPrice || productInfo.currentPrice || null;
                if (euData && euData.landedTotalEur > 0) {
                    const euDiffEur = fiBestComparable ? (euData.landedTotalEur - fiBestComparable) : null;
                    const isCheaperInEu = euDiffEur !== null && euDiffEur < -2.5;
                    const deltaLabel = euDiffEur !== null
                        ? (isCheaperInEu
                            ? (this.lang === 'en' ? `SAVE ${formatEur(Math.abs(euDiffEur))} vs. FI` : `SÄÄSTÄ -${formatEur(Math.abs(euDiffEur))} vs. Suomi`)
                            : (this.lang === 'en' ? `+${formatEur(Math.max(0, euDiffEur))} vs. FI` : `+${formatEur(Math.max(0, euDiffEur))} vs. Suomi`))
                        : 'Amazon.de';
                    const shipShort = euData.isFreeShipping
                        ? (this.lang === 'en' ? 'Free FI ship' : 'Ilm. toimitus')
                        : `+${formatEur(euData.shippingEur)} ${this.lang === 'en' ? 'ship' : 'toim.'}`;
                    euCrossBorderHtml = `
                        <div class="ufhpc-eu-card ${isCheaperInEu ? 'is-cheaper-eu' : ''}">
                            <div class="ufhpc-eu-head">
                                <span class="ufhpc-eu-title">${UI_FLAGS.eu} ${this.lang === 'en' ? 'EU / Germany Landed Cost (25.5% FI VAT)' : 'EU / Saksa Suomeen toimitettuna (ALV 25,5%)'}</span>
                                <span class="ufhpc-eu-delta ${isCheaperInEu ? 'is-save' : ''}">${escapeHtml(deltaLabel)}</span>
                            </div>
                            <a class="ufhpc-eu-row" href="${escapeHtml(euData.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(euData.title)}">
                                ${renderStoreLogoHtml('Amazon.de', euData.url, '', '', 'row')}
                                <div style="min-width:0;flex:1;">
                                    <div class="ufhpc-eu-prod">Amazon.de: ${escapeHtml(euData.title)}</div>
                                    <div class="ufhpc-eu-math">${euData.alreadyFiVat
                                        ? (this.lang === 'en' ? `Incl. 25.5% FI VAT (${escapeHtml(shipShort)})` : `Sis. Suomen ALV 25,5% (${escapeHtml(shipShort)})`)
                                        : `DE ${formatEur(euData.dePriceEur)} → FI ALV ${formatEur(euData.fiVatPrice)} (${escapeHtml(shipShort)})`
                                    }</div>
                                </div>
                                <div class="ufhpc-eu-total">${formatEur(euData.landedTotalEur)} ↗</div>
                            </a>
                            <div class="ufhpc-eu-hubs">
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(euLinks.amazonDeUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.de} Amazon.de ↗</a>
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(euLinks.geizhalsUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.eu} Geizhals.eu ↗</a>
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(euLinks.idealoUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.de} Idealo.de ↗</a>
                            </div>
                        </div>
                    `;
                } else {
                    euCrossBorderHtml = `
                        <div class="ufhpc-eu-card">
                            <div class="ufhpc-eu-head">
                                <span class="ufhpc-eu-title">${UI_FLAGS.eu} ${this.lang === 'en' ? 'Check EU / Germany Price ("Suomi-lisä")' : 'Tarkista EU / Saksa -hintataso (Suomi-lisä)'}</span>
                            </div>
                            <div class="ufhpc-eu-hubs">
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(euLinks.amazonDeUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.de} Amazon.de ↗</a>
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(euLinks.geizhalsUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.eu} Geizhals.eu ↗</a>
                                <a class="ufhpc-eu-hub-btn" href="${escapeHtml(euLinks.idealoUrl)}" target="_blank" rel="noopener noreferrer">${UI_FLAGS.de} Idealo.de ↗</a>
                            </div>
                        </div>
                    `;
                }
            }

            // v9.0: Arbitrage & Flipping Engine Card (Tori.fi / Vinted / Huuto.net)
            let flipArbitrageHtml = '';
            if (currentStore.isUsedSite && productInfo.currentPrice > 0) {
                const selfFlip = evaluateItemFlipArbitrage(productInfo.currentPrice, lowestPrice, toriData?.stats?.medianPrice);
                if (selfFlip && selfFlip.isFlipOpportunity) {
                    flipArbitrageHtml = `
                        <div class="ufhpc-flip-card">
                            <div class="ufhpc-flip-head">
                                <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.flame} ${this.lang === 'en' ? 'ARBITRAGE / FLIP OPPORTUNITY' : 'ARBITRAASI- / FLIP-LÖYTÖ'}</span>
                                <span>+${formatEur(selfFlip.netProfitEur, 0)} (+${selfFlip.roiPct}% ROI)</span>
                            </div>
                            <div>${this.lang === 'en'
                                ? `Deeply below resale benchmark (~${formatEur(selfFlip.resaleTarget, 0)}) even after ~${formatEur(selfFlip.frictionEur, 0)} shipping/protection fees!`
                                : `Selvästi alle jälleenmyyntitason (~${formatEur(selfFlip.resaleTarget, 0)}) jopa ~${formatEur(selfFlip.frictionEur, 0)} toimitus-/turvakulujen jälkeen!`}</div>
                        </div>
                    `;
                }
            } else if (!currentStore.isUsedSite && filteredTori.length > 0) {
                const bestFlip = findBestFlipArbitrageListing(filteredTori, lowestPrice, toriData?.stats?.medianPrice);
                if (bestFlip) {
                    flipArbitrageHtml = `
                        <a class="ufhpc-flip-card" href="${escapeHtml(bestFlip.item.url)}" target="_blank" rel="noopener noreferrer">
                            <div class="ufhpc-flip-head">
                                <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.flame} ${this.lang === 'en' ? 'UNDERPRICED USED FIND' : 'ALIHINNOITELTU LÖYTÖ KÄYTETTYNÄ'}</span>
                                <span>${formatEur(bestFlip.item.price, 0)} (Flip +${bestFlip.arb.netProfitEur} €) ↗</span>
                            </div>
                            <div>${escapeHtml(bestFlip.item.title)} — ${this.lang === 'en'
                                ? `Est. resale value ~${formatEur(bestFlip.arb.resaleTarget, 0)}`
                                : `Arvioitu jälleenmyyntiarvo ~${formatEur(bestFlip.arb.resaleTarget, 0)}`}</div>
                        </a>
                    `;
                }
            }

            let effectiveMainTab = this.mainTab;
            if (effectiveMainTab === 'bundle' && !productInfo.bundleData) {
                effectiveMainTab = null;
            }
            if (productInfo.bundleData && (!effectiveMainTab || (effectiveMainTab === 'stores' && offers.length === 0))) {
                effectiveMainTab = 'bundle';
            } else if (!effectiveMainTab) {
                if (productInfo.isUsedSite) {
                    effectiveMainTab = 'used';
                } else if (offers.length > 0) {
                    effectiveMainTab = 'stores';
                } else if (toriData.items && toriData.items.length > 0) {
                    effectiveMainTab = 'used';
                } else {
                    effectiveMainTab = 'stores';
                }
            }

            const totalUsedCount = (toriData.items?.length || 0);

            let tabPaneContentHtml = '';
            if (effectiveMainTab === 'bundle' && productInfo.bundleData) {
                tabPaneContentHtml = buildBundleBreakdownHtml(productInfo.bundleData, productInfo, t, this.lang);
            } else if (effectiveMainTab === 'stores') {
                tabPaneContentHtml = `
                    ${variantSelectHtml}
                    ${storesHtml}
                    ${euCrossBorderHtml}
                    <div class="ufhpc-actions">
                        ${actionBtnsHtml}
                    </div>
                `;
            } else if (effectiveMainTab === 'used') {
                tabPaneContentHtml = `
                    ${flipArbitrageHtml}
                    ${bargainHtml}
                    ${toriHtml}
                    <div class="ufhpc-actions">
                        ${usedActionBtnsHtml}
                    </div>
                `;
            } else if (effectiveMainTab === 'history') {
                if (isVehicle) {
                    const chartHtml = buildVehicleDepreciationChartHtml(vData, productInfo.currentPrice, theme, this.lang);
                    tabPaneContentHtml = `
                        ${chartHtml}
                    `;
                } else {
                    const hasMainHistory = Boolean(marketProd?.history && Array.isArray(marketProd.history.points) && marketProd.history.points.length >= 2);
                    const chartHtml = buildDualChartSectionHtml(
                        marketProd?.history,
                        toriData,
                        productInfo.currentPrice,
                        lowestPrice,
                        theme,
                        this.lang,
                        this.chartTab,
                        'main',
                        this.chartRange
                    );

                if (productInfo.bundleData && Array.isArray(productInfo.bundleData.components)) {
                    const allComps = productInfo.bundleData.components;
                    const compsWithHistory = allComps.filter(c => c.history && Array.isArray(c.history.points) && c.history.points.length >= 2);

                    // Trigger lazy load once per component if it has hintaUrl and hasn't been attempted yet
                    const pendingComps = allComps.filter(c => c.hintaUrl && !c._historyAttempted && !c.history);
                    if (pendingComps.length > 0 && !this._fetchingCompHistories) {
                        this._fetchingCompHistories = true;
                        pendingComps.forEach(c => { c._historyAttempted = true; });
                        Promise.all(pendingComps.map(async c => {
                            try {
                                c.history = await fetchProductHistory(c.hintaUrl);
                            } catch (_) {
                                c.history = null;
                            }
                        })).then(() => {
                            this._fetchingCompHistories = false;
                            this.refreshView();
                        }).catch(() => {
                            this._fetchingCompHistories = false;
                        });
                    }

                    if (compsWithHistory.length > 0) {
                        const activeFilter = this.bundleHistoryFilter || 'all';
                        const visibleComps = activeFilter === 'all'
                            ? compsWithHistory
                            : compsWithHistory.filter((c, idx) => String(idx) === activeFilter || c.roleKey === activeFilter);

                        const filterBarHtml = compsWithHistory.length > 1 ? `
                            <div class="ufhpc-bch-filter-bar">
                                <button type="button" class="ufhpc-bch-filter-btn ${activeFilter === 'all' ? 'is-active' : ''}" data-bundle-hist-filter="all">
                                    ${this.lang === 'en' ? 'All' : 'Kaikki'} (${compsWithHistory.length})
                                </button>
                                ${compsWithHistory.map((comp, idx) => `
                                    <button type="button" class="ufhpc-bch-filter-btn ${activeFilter === String(idx) || activeFilter === comp.roleKey ? 'is-active' : ''}" data-bundle-hist-filter="${idx}">
                                        ${UI_ICONS.cpu} ${escapeHtml(comp.roleLabel || comp.roleKey || 'Osa')}
                                    </button>
                                `).join('')}
                            </div>
                        ` : '';

                        const compChartsHtml = visibleComps.map((comp) => {
                            const originalIdx = allComps.indexOf(comp);
                            const compPrefix = `comp-${originalIdx >= 0 ? originalIdx : 0}`;
                            const singleChart = buildDualChartSectionHtml(
                                comp.history,
                                null,
                                comp.storePrice || comp.price,
                                comp.marketLowest || comp.price,
                                theme,
                                this.lang,
                                'new',
                                compPrefix
                            );

                            return `
                                <div class="ufhpc-bundle-comp-history-card">
                                    <div class="ufhpc-bch-header">
                                        <div class="ufhpc-bch-header-top">
                                            <span class="ufhpc-component-role">${UI_ICONS.cpu} ${escapeHtml(comp.roleLabel || comp.roleKey || 'Osa')}</span>
                                            <div class="ufhpc-bch-price-wrap">
                                                <span class="ufhpc-bch-price">${formatEur(comp.marketLowest || comp.storePrice || comp.price)}</span>
                                                ${comp.cheapestStore ? `<span class="ufhpc-bch-store">(${escapeHtml(comp.cheapestStore)})</span>` : ''}
                                                ${comp.hintaUrl ? `<a href="${escapeHtml(comp.hintaUrl)}" target="_blank" rel="noopener noreferrer" class="ufhpc-bch-link" title="Avaa Hinta.fi">Hinta.fi ↗</a>` : ''}
                                            </div>
                                        </div>
                                        <div class="ufhpc-bch-name" title="${escapeHtml(comp.name)}">${escapeHtml(comp.name)}</div>
                                    </div>
                                    ${singleChart}
                                </div>
                            `;
                        }).join('');

                        let bundleHistHeader = '';
                        if (hasMainHistory) {
                            bundleHistHeader = `
                                <div class="ufhpc-bundle-hist-section-header">
                                    <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.box} ${this.lang === 'en' ? 'Package Price Trend' : 'Koko paketin hintakehitys'}</span>
                                </div>
                                ${chartHtml}
                                <div class="ufhpc-bundle-hist-section-header" style="margin-top: 10px;">
                                    <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.cpu} ${this.lang === 'en' ? 'Component Price Histories' : 'Komponenttien hintahistoriat'}</span>
                                    <span class="ufhpc-bundle-hist-sub">${compsWithHistory.length} ${this.lang === 'en' ? 'tracked parts' : 'seurattua osaa'}</span>
                                </div>
                            `;
                        } else {
                            bundleHistHeader = `
                                <div class="ufhpc-bundle-hist-section-header">
                                    <span style="display:inline-flex;align-items:center;gap:5px;">${UI_ICONS.cpu} ${this.lang === 'en' ? 'Component Price Histories' : 'Komponenttien hintahistoriat'}</span>
                                    <span class="ufhpc-bundle-hist-sub">${compsWithHistory.length} ${this.lang === 'en' ? 'tracked parts' : 'seurattua osaa'}</span>
                                </div>
                            `;
                        }

                        tabPaneContentHtml = `
                            ${forecastCardHtml}
                            ${bundleHistHeader}
                            ${filterBarHtml}
                            ${compChartsHtml}
                        `;
                    } else if (pendingComps.length > 0 || this._fetchingCompHistories) {
                        tabPaneContentHtml = `
                            ${forecastCardHtml}
                            ${hasMainHistory ? chartHtml : ''}
                            <div class="ufhpc-skel-hero">
                                <div style="display:flex;justify-content:space-between;align-items:center;">
                                    <span class="ufhpc-skel" style="width:140px;height:12px;"></span>
                                    <span class="ufhpc-skel" style="width:52px;height:12px;"></span>
                                </div>
                                <span class="ufhpc-skel" style="width:100%;height:78px;border-radius:10px;"></span>
                            </div>
                        `;
                    } else {
                        tabPaneContentHtml = chartHtml ? `${forecastCardHtml}${chartHtml}` : `
                            ${forecastCardHtml}
                            <div class="ufhpc-empty">
                                ${UI_ICONS.chart} ${this.lang === 'en' ? 'No price history points recorded for components yet.' : 'Komponenteille ei ole vielä kertynyt hintahistoriapisteitä.'}
                            </div>
                        `;
                    }
                } else {
                    tabPaneContentHtml = chartHtml ? `${forecastCardHtml}${chartHtml}` : `
                        ${forecastCardHtml}
                        <div class="ufhpc-empty">
                            ${UI_ICONS.chart} ${this.lang === 'en' ? 'No price history points recorded for this item yet.' : 'Tuotteelle ei ole vielä kertynyt hintahistoriapisteitä.'}
                        </div>
                    `;
                }
                }
            }

            const watchlist = this.getWatchlist();
            const isSaved = this.isCurrentInWatchlist(marketProd?.title || productInfo.name);

            const watchlistModalHtml = this.showWatchlistDrawer ? `
                <div class="ufhpc-watchlist-modal">
                    <div class="ufhpc-watchlist-header">
                        <span style="display:inline-flex;align-items:center;gap:6px;">${UI_ICONS.starFilled} ${escapeHtml(t.watchlistTitle)} (${watchlist.length})</span>
                        <button type="button" class="ufhpc-icon-btn ufhpc-btn-close" id="ufhpc-watchlist-close-btn" data-tip="${this.lang === 'en' ? 'Close' : 'Sulje'}" aria-label="${this.lang === 'en' ? 'Close' : 'Sulje'}">${UI_ICONS.close}</button>
                    </div>
                    <div class="ufhpc-watchlist-body">
                        ${watchlist.length === 0 ? `<div class="ufhpc-empty">${escapeHtml(t.watchlistEmpty)}</div>` :
                          watchlist.map((item, idx) => `
                            <div class="ufhpc-watchlist-card">
                                <div class="ufhpc-watchlist-card-top">
                                    <a class="ufhpc-watchlist-card-title" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a>
                                    <button type="button" class="ufhpc-watchlist-del-btn" data-del-idx="${idx}" title="Poista">${UI_ICONS.trash}</button>
                                </div>
                                <div class="ufhpc-watchlist-card-meta">
                                    <span>${escapeHtml(item.store)} · ${escapeHtml(item.dateAdded)}</span>
                                    <span class="ufhpc-watchlist-card-price">${formatEur(item.initialPrice)}</span>
                                </div>
                            </div>
                          `).join('')
                        }
                    </div>
                    ${watchlist.length > 0 ? `<button type="button" class="ufhpc-btn-clear-watchlist" id="ufhpc-btn-clear-watchlist">${escapeHtml(t.watchlistClear)}</button>` : ''}
                </div>
            ` : '';

            const compareColumnHtml = this.isExpanded
                ? this.buildComparisonColumnHtml(t, theme, lowestPrice, toriData)
                : '';

            let updateBannerHtml = '';
            if (this.updateInstalling) {
                const pendingTitle = IS_MV3_EXTENSION
                    ? (this.lang === 'en' ? 'MV3 Extension ZIP downloaded!' : 'MV3-laajennuspäivitys ladattu!')
                    : (this.lang === 'en' ? 'Update opened in browser!' : 'Päivitys avattu selaimeen!');
                const pendingDesc = IS_MV3_EXTENSION
                    ? (this.lang === 'en'
                        ? 'Run update-extension.ps1 (or extract ZIP), reload in chrome://extensions, then reload tab:'
                        : 'Aja update-extension.ps1 (tai pura ZIP), päivitä laajennus (chrome://extensions) ja lataa sivu:')
                    : (this.lang === 'en'
                        ? 'Click "Update" in Tampermonkey, then reload this tab:'
                        : 'Paina "Päivitä" Tampermonkeyssa ja lataa tämä sivu uudelleen:');
                updateBannerHtml = `
                    <div class="ufhpc-update-banner is-pending">
                        <div class="ufhpc-update-banner-info">
                            <div class="ufhpc-update-banner-title">${UI_ICONS.refresh} ${pendingTitle}</div>
                            <div class="ufhpc-update-banner-desc">${pendingDesc}</div>
                        </div>
                        <button type="button" class="ufhpc-btn-reload-now" id="ufhpc-btn-reload-now" title="${this.lang === 'en' ? 'Reload this page to activate the update' : 'Lataa sivu uudelleen ottaaksesi uuden version käyttöön'}">
                            ${UI_ICONS.refresh} ${this.lang === 'en' ? 'Reload Page Now' : 'Lataa sivu uudelleen'}
                        </button>
                    </div>
                `;
            } else if (latestUpdateVersion) {
                updateBannerHtml = `
                    <a class="ufhpc-update-banner" id="ufhpc-update-banner-link" href="${PRIMARY_UPDATE_URL}" target="_blank" rel="noopener noreferrer" title="Click to install the latest HintaTutka update from GitHub">
                        <span>${UI_ICONS.spark} ${this.lang === 'en' ? `New update available! (v${SCRIPT_VERSION} → v${escapeHtml(latestUpdateVersion)})` : `Uusi päivitys saatavilla! (v${SCRIPT_VERSION} → v${escapeHtml(latestUpdateVersion)})`}</span>
                        <span class="ufhpc-update-banner-cta">${this.lang === 'en' ? (IS_MV3_EXTENSION ? 'Download ZIP ↗' : 'Update now ↗') : (IS_MV3_EXTENSION ? 'Lataa ZIP ↗' : 'Päivitä nyt ↗')}</span>
                    </a>
                `;
            }

            const updateToastHtml = (latestUpdateVersion && !updateToastDismissed && !this.updateInstalling) ? `
                <div class="ufhpc-update-toast" id="ufhpc-update-toast">
                    <div class="ufhpc-update-toast-top">
                        <span class="ufhpc-update-toast-title">${UI_ICONS.bell} ${this.lang === 'en' ? `HintaTutka Update (v${escapeHtml(latestUpdateVersion)})` : `HintaTutka-päivitys saatavilla (v${escapeHtml(latestUpdateVersion)})`}</span>
                        <button type="button" class="ufhpc-update-toast-close" id="ufhpc-update-toast-close" title="Sulje ilmoitus">${UI_ICONS.close}</button>
                    </div>
                    <div class="ufhpc-update-toast-sub">
                        ${this.lang === 'en'
                            ? (IS_MV3_EXTENSION
                                ? `Version v${escapeHtml(latestUpdateVersion)} is available! Download the MV3 ZIP or run update-extension.ps1 in your extension folder.`
                                : `A newer version (v${escapeHtml(latestUpdateVersion)}) has been pushed to GitHub. Click below to update via Tampermonkey in 1 click.`)
                            : (IS_MV3_EXTENSION
                                ? `Uusi versio (v${SCRIPT_VERSION} → v${escapeHtml(latestUpdateVersion)}) on julkaistu! Lataa MV3-ZIP tai aja kansiossa update-extension.ps1:`
                                : `Uusi versio (v${SCRIPT_VERSION} → v${escapeHtml(latestUpdateVersion)}) on julkaistu GitHubissa! Päivitä skripti yhdellä klikkauksella:`)}
                    </div>
                    <div class="ufhpc-update-toast-actions">
                        <a class="ufhpc-update-toast-btn" id="ufhpc-toast-update-btn" href="${PRIMARY_UPDATE_URL}" target="_blank" rel="noopener noreferrer">
                            ${this.lang === 'en'
                                ? (IS_MV3_EXTENSION ? 'Download MV3 ZIP ↗' : 'Install Update ↗')
                                : (IS_MV3_EXTENSION ? 'Lataa MV3-ZIP ↗' : 'Asenna päivitys ↗')}
                        </a>
                    </div>
                </div>
            ` : '';

            // Compute Price Position Spectrum Gauge across Finnish offers / history / used listings
            let spectrumHtml = '';
            if (!isVehicle && productInfo.currentPrice && productInfo.currentPrice > 0) {
                let specPool = [];
                if (offers.length >= 2) {
                    specPool = offers.map(o => this.includeShipping ? (o.totalPrice || o.price) : o.price).filter(p => Number.isFinite(p) && p > 0);
                } else if (marketProd?.history?.points?.length >= 2) {
                    specPool = marketProd.history.points.map(p => p.price).filter(p => Number.isFinite(p) && p > 0);
                } else if (productInfo.isUsedSite && toriData?.items?.length >= 2) {
                    specPool = toriData.items.map(i => i.price).filter(p => Number.isFinite(p) && p > 0);
                }
                if (specPool.length >= 2) {
                    const specMin = Math.min(...specPool, productInfo.currentPrice);
                    const specMax = Math.max(...specPool, productInfo.currentPrice);
                    if (specMax > specMin + 1) {
                        const markerPct = Math.max(2, Math.min(98, ((productInfo.currentPrice - specMin) / (specMax - specMin)) * 100));
                        const isNarrowGood = verdict.theme.id === 'green' && ((specMax - specMin) / Math.max(1, specMin)) < 0.15;
                        spectrumHtml = `
                            <div class="ufhpc-spectrum" title="${this.lang === 'en' ? 'Current price position within market range' : 'Nykyisen hinnan sijainti markkinahaarukassa'}">
                                <div class="ufhpc-spectrum-track ${isNarrowGood ? 'is-narrow-good' : ''}">
                                    <span class="ufhpc-spectrum-marker" style="left:${markerPct.toFixed(1)}%;"></span>
                                </div>
                                <div class="ufhpc-spectrum-labels">
                                    <span>${formatEur(specMin, 0)}</span>
                                    <span>${this.lang === 'en' ? 'Market range' : 'Hintahaarukka'}</span>
                                    <span>${formatEur(specMax, 0)}</span>
                                </div>
                            </div>
                        `;
                    }
                }
            }

            const heroVerdictIcon = isVehicle
                ? UI_ICONS.car
                : (verdict.isClubVerdict
                    ? UI_ICONS.crown
                    : (verdict.isBundleVerdict
                        ? UI_ICONS.cpu
                        : (theme.id === 'green'
                            ? UI_ICONS.check
                            : ((theme.id === 'yellow' || theme.id === 'red') ? UI_ICONS.alert : UI_ICONS.spark))));
            const rightMetricDisplayHtml = (comparison?.isPartialStage && rightMetricValue === '—')
                ? '<span class="ufhpc-skel" style="width:76px;height:18px;border-radius:6px;"></span>'
                : escapeHtml(rightMetricValue);
            const animatePaneClass = this._animateNextPane ? 'is-animating' : '';
            this._animateNextPane = false;

            const settingsPopoverHtml = `
                <div class="ufhpc-popover ${this.showSettingsMenu ? 'is-open' : ''}" id="ufhpc-settings-popover">
                    <div class="ufhpc-theme-seg" role="group" aria-label="Theme">
                        <button type="button" class="ufhpc-theme-opt ${this.themeMode === 'auto' ? 'is-active' : ''}" data-theme-mode="auto">${UI_ICONS.monitor} Auto</button>
                        <button type="button" class="ufhpc-theme-opt ${this.themeMode === 'dark' ? 'is-active' : ''}" data-theme-mode="dark">${UI_ICONS.moon} ${this.lang === 'en' ? 'Dark' : 'Tumma'}</button>
                        <button type="button" class="ufhpc-theme-opt ${this.themeMode === 'light' ? 'is-active' : ''}" data-theme-mode="light">${UI_ICONS.sun} ${this.lang === 'en' ? 'Light' : 'Vaalea'}</button>
                    </div>
                    <button type="button" class="ufhpc-pop-row" id="ufhpc-share-btn">
                        <span class="ufhpc-pop-row-left">${UI_ICONS.share} ${escapeHtml(t.shareBtn)}</span>
                    </button>
                    <button type="button" class="ufhpc-pop-row" id="ufhpc-dock-btn">
                        <span class="ufhpc-pop-row-left">${UI_ICONS.dock} ${escapeHtml(t.dockSwitch)}</span>
                        <span class="ufhpc-pop-row-right">${this.dockSide === 'left' ? (this.lang === 'en' ? 'Left' : 'Vasen') : (this.lang === 'en' ? 'Right' : 'Oikea')}</span>
                    </button>
                    <button type="button" class="ufhpc-pop-row" id="ufhpc-lang-btn">
                        <span class="ufhpc-pop-row-left">${UI_ICONS.globe} ${this.lang === 'en' ? 'Language' : 'Kieli'}</span>
                        <span class="ufhpc-pop-row-right">${this.lang.toUpperCase()}</span>
                    </button>
                    <div class="ufhpc-pop-sep"></div>
                    <a class="ufhpc-pop-row ${(latestUpdateVersion || this.updateInstalling) ? 'has-update' : ''}" id="ufhpc-version-check-btn" href="${PRIMARY_UPDATE_URL}" target="_blank" rel="noopener noreferrer" title="HintaTutka v${SCRIPT_VERSION} (GitHub: FIMARx/hintatutka)">
                        <span class="ufhpc-pop-row-left">${UI_ICONS.refresh} ${latestUpdateVersion ? `v${SCRIPT_VERSION} → v${escapeHtml(latestUpdateVersion)}` : `HintaTutka v${SCRIPT_VERSION}`}</span>
                        <span class="ufhpc-pop-row-right">${latestUpdateVersion ? '↗' : '↻'}</span>
                    </a>
                    <div class="ufhpc-pop-shortcuts">
                        <span><span class="ufhpc-kbd">Alt+H</span> ${this.lang === 'en' ? 'Toggle' : 'Näytä'}</span>
                        <span><span class="ufhpc-kbd">/</span> ${this.lang === 'en' ? 'Search' : 'Haku'}</span>
                        <span><span class="ufhpc-kbd">Esc</span> ${this.lang === 'en' ? 'Close' : 'Sulje'}</span>
                    </div>
                </div>
            `;

            // Preserve active search input focus/selection & scroll positions across progressive Stage 2 re-renders
            const prevActiveEl = this.shadow?.activeElement;
            const preservedFocus = (prevActiveEl && prevActiveEl.tagName === 'INPUT' && prevActiveEl.id) ? {
                id: prevActiveEl.id,
                value: prevActiveEl.value,
                selectionStart: prevActiveEl.selectionStart,
                selectionEnd: prevActiveEl.selectionEnd
            } : null;
            const prevTabPaneScroll = this.shadow?.querySelector('.ufhpc-tab-pane')?.scrollTop || 0;
            const prevStoreListScrolls = Array.from(this.shadow?.querySelectorAll('.ufhpc-stores-list') || []).map(el => el.scrollTop);

            const matchConfidenceBadgeHtml = (() => {
                if (!comparison?.matchedQuery) return '';
                const rawType = String(comparison.matchedQuery.type || '');
                const tier = comparison.matchConfidence || (rawType === 'EAN' ? 'ean' : (comparison.isLearnedMatch ? 'learned' : (rawType === 'Hinta.fi' ? 'hinta' : (rawType === 'MPN' ? 'mpn' : 'fuzzy'))));
                const isVerified = ['ean', 'echo', 'mpn', 'learned', 'hinta'].includes(tier);
                const label = tier === 'ean' ? 'EAN'
                    : (tier === 'echo' ? 'Echo'
                        : (tier === 'mpn' ? 'MPN'
                            : (tier === 'learned' ? (this.lang === 'en' ? 'Learned' : 'Opittu')
                                : (tier === 'hinta' ? 'Hinta.fi' : (this.lang === 'en' ? '~Match' : '~Haku')))));
                const tip = tier === 'ean'
                    ? (this.lang === 'en' ? 'Verified by exact GTIN/EAN barcode' : 'Vahvistettu täsmällisellä EAN-viivakoodilla')
                    : (tier === 'echo'
                        ? (this.lang === 'en' ? 'Confirmed via this store’s offer echo' : 'Vahvistettu tämän kaupan omasta tarjouksesta (Echo)')
                        : (tier === 'mpn'
                            ? (this.lang === 'en' ? 'Verified by manufacturer part number' : 'Vahvistettu valmistajan tuotekoodilla (MPN)')
                            : (tier === 'learned'
                                ? t.learnedMatchTooltip
                                : (this.lang === 'en' ? 'Text search match — verify model or click Wrong?' : 'Tekstihakuosuma — tarkista malli tai klikkaa Väärä?'))));
                return `<span class="ufhpc-match-badge ${isVerified ? 'is-verified' : 'is-fuzzy'}" title="${escapeHtml(tip)}"><span class="ufhpc-match-dot"></span>${escapeHtml(label)}</span>`;
            })();
            const canRejectMatch = Boolean(!isVehicle && marketProd?.url && !location.hostname.toLowerCase().includes('hinta.fi') && !comparison?.isLearnedMatch);

            this.wrapperEl.innerHTML = `
                ${updateToastHtml}
                <div class="ufhpc-handle" id="ufhpc-toggle-handle" title="HintaTutka (Alt+H) • Drag vertically">
                    ${(latestUpdateVersion || this.updateInstalling) ? '<div class="ufhpc-handle-update-badge" title="Päivitys!"></div>' : ''}
                    <span class="ufhpc-handle-dot"></span>
                    <span class="ufhpc-handle-text">${escapeHtml(handleLabel)}</span>
                    <span class="ufhpc-handle-chevron">${chevronIco}</span>
                </div>
                <div class="ufhpc-panel ${this.isExpanded ? 'is-expanded' : ''}">
                    ${watchlistModalHtml}
                    ${updateBannerHtml}
                    <div class="ufhpc-header-bar">
                        <div class="ufhpc-brand-top">
                            <span class="ufhpc-brand-store">${BRAND_LOGO_SVG_MINI}<span class="ufhpc-brand-dot">·</span>${renderStoreLogoHtml(storeName, location.href, '', '', 'header')}${escapeHtml(storeName)}</span>
                            ${matchConfidenceBadgeHtml ? `<span class="ufhpc-brand-dot">·</span>${matchConfidenceBadgeHtml}` : ''}
                            ${canRejectMatch ? `<button type="button" class="ufhpc-wrong-match-btn" id="ufhpc-wrong-match-btn" title="${this.lang === 'en' ? 'Wrong product? Reject this match & try next' : 'Väärä tuote? Hylkää tämä osuma ja etsi seuraava'}">${this.lang === 'en' ? 'Wrong?' : 'Väärä?'}</button>` : ''}
                            ${comparison?.isLearnedMatch ? `
                                <span class="ufhpc-learned-pill" title="${escapeHtml(t.learnedMatchTooltip)}">
                                    <span>${UI_ICONS.spark} ${escapeHtml(t.learnedMatchBadge)}</span>
                                    <button type="button" class="ufhpc-forget-learned-btn" id="ufhpc-forget-learned-btn" title="${escapeHtml(t.forgetLearnedTooltip)}">✕</button>
                                </span>
                            ` : ''}
                        </div>
                        <div class="ufhpc-header-btns">
                            <button type="button" class="ufhpc-icon-btn ${isSaved ? 'is-active' : ''}" id="ufhpc-watchlist-toggle-btn" data-tip="${escapeHtml(isSaved ? t.watchlistRemoved : t.watchlistBtn)}" aria-label="${escapeHtml(isSaved ? t.watchlistRemoved : t.watchlistBtn)}">
                                ${isSaved ? UI_ICONS.starFilled : UI_ICONS.star}
                            </button>
                            <button type="button" class="ufhpc-icon-btn" id="ufhpc-watchlist-open-btn" data-tip="${escapeHtml(t.watchlistTitle)}" aria-label="${escapeHtml(t.watchlistTitle)}">
                                ${UI_ICONS.bell}${watchlist.length > 0 ? `<span class="ufhpc-icon-count">${watchlist.length}</span>` : ''}
                            </button>
                            <button type="button" class="ufhpc-icon-btn ${this.isExpanded ? 'is-active-compare' : ''}" id="ufhpc-expand-btn" data-tip="${escapeHtml(this.isExpanded ? t.compareCloseBtn : t.compareBtn)}" aria-label="${escapeHtml(this.isExpanded ? t.compareCloseBtn : t.compareBtn)}">
                                ${UI_ICONS.columns}
                            </button>
                            <div class="ufhpc-popover-wrap" id="ufhpc-more-wrap">
                                <button type="button" class="ufhpc-icon-btn ${this.showSettingsMenu ? 'is-active-compare' : ''}" id="ufhpc-more-btn" data-tip="${this.lang === 'en' ? 'Settings & Tools' : 'Asetukset ja työkalut'}" aria-label="${this.lang === 'en' ? 'Settings & Tools' : 'Asetukset ja työkalut'}">
                                    ${UI_ICONS.more}${(latestUpdateVersion || this.updateInstalling) ? '<span class="ufhpc-icon-dot"></span>' : ''}
                                </button>
                                ${settingsPopoverHtml}
                            </div>
                            <button type="button" class="ufhpc-icon-btn ufhpc-btn-close" id="ufhpc-collapse-btn" data-tip="${this.lang === 'en' ? 'Close (Esc)' : 'Sulje (Esc)'}" aria-label="${this.lang === 'en' ? 'Close (Esc)' : 'Sulje (Esc)'}">${UI_ICONS.close}</button>
                        </div>
                    </div>
                    <div class="ufhpc-product-title" title="${escapeHtml(marketProd?.title || productInfo.name)}">
                        ${escapeHtml(marketProd?.title || productInfo.name || 'Product')}
                    </div>

                    <div class="ufhpc-columns">
                        <div class="ufhpc-col">
                            <div class="ufhpc-hero-card">
                                <div class="ufhpc-hero-top">
                                    <span class="ufhpc-hero-pill">${heroVerdictIcon} ${escapeHtml(theme.label)}</span>
                                    ${deltaText ? `<span class="ufhpc-hero-delta">${escapeHtml(deltaText)}</span>` : ''}
                                </div>
                                <div class="ufhpc-hero-prices">
                                    <div class="ufhpc-hero-col">
                                        <span class="ufhpc-hero-lbl">${escapeHtml(thisStoreLabel)}</span>
                                        <span class="ufhpc-hero-main-price">${formatEur(productInfo.currentPrice)}</span>
                                        <span class="ufhpc-hero-sub" title="${escapeHtml(thisStoreSub)}">${escapeHtml(thisStoreSub)}</span>
                                    </div>
                                    <div class="ufhpc-hero-col is-right">
                                        <span class="ufhpc-hero-lbl">${escapeHtml(rightMetricLabel)}</span>
                                        <span class="ufhpc-hero-sec-price">${rightMetricDisplayHtml}</span>
                                        <span class="ufhpc-hero-sub" title="${escapeHtml(rightMetricSub)}">${escapeHtml(rightMetricSub)}</span>
                                        ${(isCurrentExpensive && forecast && forecast.action === 'buy_now') ? `
                                            <div class="ufhpc-metric-timing" data-main-tab="history" title="${escapeHtml(forecast.headline)}">
                                                ${UI_ICONS.bolt}<span>${this.lang === 'en' ? 'Market ATL' : 'Hintapohja'}</span><span>·</span>${forecastTrendIcon}<span>${escapeHtml(forecastTrendText.replace(/\s+trendi?$/i, ''))}</span>
                                            </div>
                                        ` : ''}
                                    </div>
                                </div>
                                ${spectrumHtml}
                                ${theme.sublabel ? `<div class="ufhpc-hero-note">${escapeHtml(theme.sublabel)}</div>` : ''}
                            </div>
                            ${clubAuditHtml}
                            ${forecastChipHtml}
                            ${bonusHtml}

                            <div class="ufhpc-tabs ${productInfo.bundleData ? 'has-4-tabs' : ''}">
                                ${productInfo.bundleData ? `
                                    <button type="button" class="ufhpc-tab ${effectiveMainTab === 'bundle' ? 'is-active is-active-bundle' : ''}" data-main-tab="bundle">
                                        <span class="ufhpc-tab-label">${UI_ICONS.cpu} ${this.lang === 'en' ? 'Parts' : 'Osat'}</span>
                                        <span class="ufhpc-tab-badge">${productInfo.bundleData.components.length}</span>
                                    </button>
                                ` : ''}
                                <button type="button" class="ufhpc-tab ${effectiveMainTab === 'stores' ? 'is-active is-active-stores' : ''}" data-main-tab="stores">
                                    <span class="ufhpc-tab-label">${isVehicle ? UI_ICONS.car : UI_ICONS.store} ${isVehicle ? (this.lang === 'en' ? 'Dealers' : 'Liikkeet') : (this.lang === 'en' ? 'Stores' : 'Kaupat')}</span>
                                    <span class="ufhpc-tab-badge">${isVehicle ? 8 : offers.length}</span>
                                </button>
                                <button type="button" class="ufhpc-tab ${effectiveMainTab === 'used' ? 'is-active is-active-used' : ''}" data-main-tab="used">
                                    <span class="ufhpc-tab-label">${UI_ICONS.recycle} ${this.lang === 'en' ? 'Used' : 'Käytetyt'}</span>
                                    <span class="ufhpc-tab-badge">${comparison?.isPartialStage ? '…' : totalUsedCount}</span>
                                </button>
                                <button type="button" class="ufhpc-tab ${effectiveMainTab === 'history' ? 'is-active is-active-history' : ''}" data-main-tab="history">
                                    <span class="ufhpc-tab-label">${UI_ICONS.chart} ${isVehicle ? (this.lang === 'en' ? 'Depreciation' : 'Arvonalenema') : escapeHtml(t.tabHistory)}</span>
                                </button>
                            </div>

                            <div class="ufhpc-tab-pane ${animatePaneClass}">
                                ${tabPaneContentHtml}
                            </div>

                            <div class="ufhpc-search-wrap">
                                <div class="ufhpc-ac-menu is-upward" id="ufhpc-custom-ac-menu"></div>
                                <form class="ufhpc-search-box" id="ufhpc-custom-search-form">
                                    <div class="ufhpc-search-icon">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                            <circle cx="11" cy="11" r="8"></circle>
                                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                        </svg>
                                    </div>
                                    <input type="text" class="ufhpc-search-input" id="ufhpc-custom-search-input"
                                           autocomplete="off"
                                           placeholder="${escapeHtml(t.searchPlaceholder)}"
                                           value="${escapeHtml(marketProd?.title || comparison?.matchedQuery?.value || bestModelQuery || searchTermRaw)}" />
                                    <span class="ufhpc-kbd" title="${this.lang === 'en' ? 'Press / to search' : 'Paina / hakeaksesi'}">/</span>
                                    <button type="submit" class="ufhpc-search-btn">${escapeHtml(t.searchBtn)}</button>
                                </form>
                            </div>
                        </div>

                        ${compareColumnHtml}
                    </div>
                </div>
            `;

            this.bindCommonEvents(productInfo);
            if (prevTabPaneScroll > 0) {
                const newPane = this.shadow.querySelector('.ufhpc-tab-pane');
                if (newPane) newPane.scrollTop = prevTabPaneScroll;
            }
            if (prevStoreListScrolls.length > 0) {
                const newLists = this.shadow.querySelectorAll('.ufhpc-stores-list');
                prevStoreListScrolls.forEach((sc, idx) => {
                    if (sc > 0 && newLists[idx]) newLists[idx].scrollTop = sc;
                });
            }
            if (preservedFocus) {
                const restoredInput = this.shadow.getElementById(preservedFocus.id);
                if (restoredInput) {
                    restoredInput.value = preservedFocus.value;
                    restoredInput.focus({ preventScroll: true });
                    try {
                        if (typeof preservedFocus.selectionStart === 'number') {
                            restoredInput.setSelectionRange(preservedFocus.selectionStart, preservedFocus.selectionEnd);
                        }
                    } catch (_) {}
                }
            }
            if (effectiveMainTab === 'history') {
                const hasMainNewChart = Boolean(marketProd?.history?.points?.length >= 2);
                const hasMainToriChart = Boolean(toriData?.items?.length >= 2);
                if (hasMainNewChart || hasMainToriChart) {
                    this.bindDualChartEvents(marketProd?.history || null, toriData, productInfo.currentPrice, lowestPrice, 'main');
                }
                if (productInfo.bundleData && Array.isArray(productInfo.bundleData.components)) {
                    productInfo.bundleData.components.forEach((comp, idx) => {
                        if (comp.history && Array.isArray(comp.history.points) && comp.history.points.length >= 2) {
                            this.bindDualChartEvents(
                                comp.history,
                                null,
                                comp.storePrice || comp.price,
                                comp.marketLowest || comp.price,
                                `comp-${idx}`
                            );
                        }
                    });

                    const filterBtns = this.shadow.querySelectorAll('[data-bundle-hist-filter]');
                    filterBtns.forEach(btn => {
                        btn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const filterVal = btn.getAttribute('data-bundle-hist-filter');
                            this.bundleHistoryFilter = filterVal;
                            this.refreshView();
                        });
                    });
                }
            }
            if (this.isExpanded && this.compareComparison) {
                const compProd = this.compareComparison.product;
                const { lowestPrice: compLowest } = getFilteredOffersAndLowest(compProd, this.includeShipping, this.inStockOnly);
                this.bindDualChartEvents(compProd?.history, this.compareComparison.tori, compLowest, compLowest, 'comp');
            }
        }

        bindDualChartEvents(history, toriData, currentPrice, lowestNewPrice, prefix = 'main') {
            const chartBox = this.shadow.getElementById(`ufhpc-chart-box-${prefix}`);
            const svg = this.shadow.getElementById(`ufhpc-chart-svg-${prefix}`);
            const hoverLine = this.shadow.getElementById(`ufhpc-hover-line-${prefix}`);
            const hoverHalo = this.shadow.getElementById(`ufhpc-hover-halo-${prefix}`);
            const hoverDot = this.shadow.getElementById(`ufhpc-hover-dot-${prefix}`);
            const dateEl = this.shadow.getElementById(`ufhpc-chart-date-${prefix}`);
            const valEl = this.shadow.getElementById(`ufhpc-chart-val-${prefix}`);
            const subEl = this.shadow.getElementById(`ufhpc-chart-sub-${prefix}`);
            const ttEl = this.shadow.getElementById(`ufhpc-chart-tt-${prefix}`);
            const ttValEl = this.shadow.getElementById(`ufhpc-chart-tt-val-${prefix}`);
            const ttDeltaEl = this.shadow.getElementById(`ufhpc-chart-tt-delta-${prefix}`);
            const ttMetaEl = this.shadow.getElementById(`ufhpc-chart-tt-meta-${prefix}`);

            if (chartBox) {
                const tabBtns = chartBox.querySelectorAll('.ufhpc-chart-tab');
                tabBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const targetTab = btn.getAttribute('data-tab');
                        if (targetTab && targetTab !== this.chartTab) {
                            this.chartTab = targetTab;
                            localStorage.setItem(CONFIG.storageKeyChartTab, targetTab);
                            this._animateNextPane = true;
                            this.refreshView();
                        }
                    });
                });

                const rangeBtns = chartBox.querySelectorAll('[data-chart-range]');
                rangeBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const targetRange = btn.getAttribute('data-chart-range');
                        if (targetRange && targetRange !== this.chartRange) {
                            this.chartRange = targetRange;
                            localStorage.setItem(CONFIG.storageKeyChartRange, targetRange);
                            this.refreshView();
                        }
                    });
                });
            }

            if (!chartBox || !svg || !hoverLine || !hoverDot) return;

            const mode = chartBox.getAttribute('data-mode');
            const activeRange = chartBox.getAttribute('data-range') || this.chartRange || 'all';
            const t = I18N[this.lang] || I18N.fi;
            const width = 332;
            const height = 140;
            const padLeft = 6;
            const padRight = 46;
            const padTop = 16;
            const padBottom = 22;
            const plotW = width - padLeft - padRight;
            const plotH = height - padTop - padBottom;

            const positionTooltip = (cxSvg, priceStr, metaStr, refDeltaNum = null) => {
                if (!ttEl) return;
                if (ttValEl) ttValEl.textContent = priceStr;
                if (ttDeltaEl) {
                    if (refDeltaNum !== null && Number.isFinite(refDeltaNum) && Math.abs(refDeltaNum) >= 1) {
                        const s = refDeltaNum > 0 ? '+' : '-';
                        ttDeltaEl.textContent = `${s}${formatEur(Math.abs(refDeltaNum), 0)} vs ${this.lang === 'en' ? 'now' : 'nyt'}`;
                        ttDeltaEl.style.display = 'inline-block';
                    } else {
                        ttDeltaEl.textContent = '';
                        ttDeltaEl.style.display = 'none';
                    }
                }
                if (ttMetaEl) ttMetaEl.textContent = metaStr;
                const pctX = Math.max(22, Math.min(72, (cxSvg / width) * 100));
                ttEl.style.left = `${pctX.toFixed(1)}%`;
                ttEl.classList.add('is-visible');
            };
            const hideTooltip = () => {
                if (ttEl) ttEl.classList.remove('is-visible');
            };
            const setHoverMarkers = (cx, cy, visible) => {
                const vis = visible ? 'visible' : 'hidden';
                hoverLine.setAttribute('visibility', vis);
                hoverDot.setAttribute('visibility', vis);
                if (hoverHalo) hoverHalo.setAttribute('visibility', vis);
                if (visible) {
                    const fx = cx.toFixed(1);
                    const fy = cy.toFixed(1);
                    hoverLine.setAttribute('x1', fx);
                    hoverLine.setAttribute('x2', fx);
                    hoverDot.setAttribute('cx', fx);
                    hoverDot.setAttribute('cy', fy);
                    if (hoverHalo) {
                        hoverHalo.setAttribute('cx', fx);
                        hoverHalo.setAttribute('cy', fy);
                    }
                }
            };

            if (mode === 'new' && history && Array.isArray(history.points) && history.points.length >= 2) {
                const pts = filterHistoryPointsByRange(history.points, activeRange);
                const allVals = pts.map(p => p.price);
                if (currentPrice && Number.isFinite(currentPrice)) allVals.push(currentPrice);
                const minVal = Math.min(...allVals) * 0.96;
                const maxVal = Math.max(...allVals) * 1.04;
                const valSpan = Math.max(1, maxVal - minVal);

                const defaultTitle = `${t.chartTitle} (${localizeChartDateLabel(pts[0].dateStr, this.lang)} – ${localizeChartDateLabel(pts[pts.length - 1].dateStr, this.lang)})`;
                const defaultVal = formatEur(pts[pts.length - 1].price);
                const defaultSub = t.chartAtl(formatEur(history.atl.price), history.atl.bestStore, localizeChartDateLabel(history.atl.dateStr, this.lang));

                svg.addEventListener('mousemove', (e) => {
                    const rect = svg.getBoundingClientRect();
                    if (rect.width <= 0) return;
                    const svgX = ((e.clientX - rect.left) / rect.width) * width;
                    const relX = Math.max(0, Math.min(1, (svgX - padLeft) / plotW));
                    const idx = Math.round(relX * (pts.length - 1));
                    const pt = pts[idx];
                    if (!pt) return;

                    const cx = padLeft + (idx / (pts.length - 1)) * plotW;
                    const cy = padTop + plotH - ((pt.price - minVal) / valSpan) * plotH;
                    setHoverMarkers(cx, cy, true);

                    const cleanFull = localizeChartDateLabel(pt.fullTitle || pt.dateStr, this.lang);
                    const dateText = pt.subtitle ? `${cleanFull} (${pt.subtitle})` : cleanFull;
                    const priceText = formatEur(pt.price);
                    const subText = (pt.topOffers && pt.topOffers.length > 0)
                        ? pt.topOffers.slice(0, 2).map(o => `${o.store}: ${formatEur(o.value)}`).join(' · ')
                        : (pt.storeCount || defaultSub);
                    const refDiff = (currentPrice && Number.isFinite(currentPrice)) ? (pt.price - currentPrice) : null;

                    if (dateEl) dateEl.textContent = dateText;
                    if (valEl) valEl.textContent = priceText;
                    if (subEl) subEl.textContent = subText;
                    positionTooltip(cx, priceText, `${localizeChartDateLabel(pt.dateStr || dateText, this.lang)}${pt.topOffers?.[0]?.store ? ` · ${pt.topOffers[0].store}` : ''}`, refDiff);
                });

                svg.addEventListener('mouseleave', () => {
                    setHoverMarkers(0, 0, false);
                    hideTooltip();
                    if (dateEl) dateEl.textContent = defaultTitle;
                    if (valEl) valEl.textContent = defaultVal;
                    if (subEl) subEl.textContent = defaultSub;
                });
            } else if (mode === 'tori' && toriData && Array.isArray(toriData.items) && toriData.items.length >= 2) {
                const chronoItems = [...toriData.items].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
                const allVals = chronoItems.map(i => i.price);
                if (lowestNewPrice && Number.isFinite(lowestNewPrice)) allVals.push(lowestNewPrice);
                const minVal = Math.min(...allVals) * 0.92;
                const maxVal = Math.max(...allVals) * 1.06;
                const valSpan = Math.max(1, maxVal - minVal);

                const stats = toriData.stats;
                const defaultTitle = t.toriChartTitle(chronoItems.length);
                const defaultVal = formatEur(stats?.medianPrice || chronoItems[0].price, 0);
                const defaultSub = stats
                    ? t.toriChartStats(formatEur(stats.minPrice, 0), formatEur(stats.avgPrice, 0), formatEur(stats.medianPrice, 0))
                    : t.toriChartClickHint;

                let hoveredItem = null;

                svg.addEventListener('mousemove', (e) => {
                    const rect = svg.getBoundingClientRect();
                    if (rect.width <= 0) return;
                    const svgX = ((e.clientX - rect.left) / rect.width) * width;
                    const relX = Math.max(0, Math.min(1, (svgX - padLeft) / plotW));
                    const idx = Math.round(relX * (chronoItems.length - 1));
                    const item = chronoItems[idx];
                    if (!item) return;

                    hoveredItem = item;
                    const cx = padLeft + (idx / (chronoItems.length - 1)) * plotW;
                    const cy = padTop + plotH - ((item.price - minVal) / valSpan) * plotH;
                    setHoverMarkers(cx, cy, true);

                    const priceText = formatEur(item.price, 0);
                    const metaText = `${localizeChartDateLabel(item.dateStr || 'Tori.fi', this.lang)} · ${item.location}`;
                    const refDiff = (lowestNewPrice && Number.isFinite(lowestNewPrice)) ? (item.price - lowestNewPrice) : null;
                    if (dateEl) dateEl.textContent = metaText;
                    if (valEl) valEl.textContent = priceText;
                    if (subEl) {
                        const diiliTag = item.hasToriDiili ? ' [ToriDiili]' : '';
                        subEl.textContent = `${item.title}${diiliTag}`;
                    }
                    positionTooltip(cx, priceText, metaText, refDiff);
                });

                svg.addEventListener('click', () => {
                    if (hoveredItem && hoveredItem.url) {
                        window.open(hoveredItem.url, '_blank', 'noopener,noreferrer');
                    }
                });

                svg.addEventListener('mouseleave', () => {
                    hoveredItem = null;
                    setHoverMarkers(0, 0, false);
                    hideTooltip();
                    if (dateEl) dateEl.textContent = defaultTitle;
                    if (valEl) valEl.textContent = defaultVal;
                    if (subEl) subEl.textContent = defaultSub;
                });
            }
        }

        bindCommonEvents(productInfo) {
            const handle = this.shadow.getElementById('ufhpc-toggle-handle');
            const closeBtn = this.shadow.getElementById('ufhpc-collapse-btn');
            const expandBtn = this.shadow.getElementById('ufhpc-expand-btn');
            const langBtn = this.shadow.getElementById('ufhpc-lang-btn');
            const shipBtn = this.shadow.getElementById('ufhpc-btn-ship');
            const stockBtn = this.shadow.getElementById('ufhpc-btn-stock');
            const toriDiiliBtn = this.shadow.getElementById('ufhpc-btn-toridiili');
            const variantSelect = this.shadow.getElementById('ufhpc-variant-select');
            const searchForm = this.shadow.getElementById('ufhpc-custom-search-form');
            const compareForm = this.shadow.getElementById('ufhpc-compare-search-form');
            const suggestChips = this.shadow.querySelectorAll('.ufhpc-chip[data-suggest]');

            // CSP-safe progressive store logo loader (smooth fade-in + fallback chain to monogram)
            const logoImgs = this.shadow.querySelectorAll('.ufhpc-store-logo-img');
            logoImgs.forEach((img) => {
                const tile = img.closest('.ufhpc-store-logo-tile');
                const markLoaded = () => {
                    const isGoogleDefaultGlobe = /google\.com\/s2\/favicons/i.test(img.src || '') && img.naturalWidth <= 16 && img.naturalHeight <= 16;
                    if (img.naturalWidth > 1 && img.naturalHeight > 1 && !isGoogleDefaultGlobe) {
                        img.classList.add('is-loaded');
                        if (tile) tile.classList.add('has-logo');
                    } else {
                        tryFallback();
                    }
                };
                const tryFallback = () => {
                    const fb = img.getAttribute('data-fallback-src');
                    if (fb && !img.dataset.fbTried) {
                        img.dataset.fbTried = '1';
                        img.src = fb;
                    } else {
                        img.remove();
                    }
                };
                if (img.complete) {
                    if (img.naturalWidth > 1) markLoaded();
                    else tryFallback();
                } else {
                    img.addEventListener('load', markLoaded, { once: true });
                    img.addEventListener('error', tryFallback);
                }
            });

            if (handle) {
                let startY = 0;
                let startTopPct = this.topPct;
                let dragged = false;

                const onMouseMove = (e) => {
                    const dy = e.clientY - startY;
                    if (Math.abs(dy) > 5) dragged = true;
                    if (dragged) {
                        const newPct = Math.max(12, Math.min(88, startTopPct + (dy / window.innerHeight) * 100));
                        this.topPct = newPct;
                        this.wrapperEl.style.setProperty('--sidebar-top', `${newPct.toFixed(1)}%`);
                    }
                };

                const onMouseUp = () => {
                    window.removeEventListener('mousemove', onMouseMove);
                    window.removeEventListener('mouseup', onMouseUp);
                    if (dragged) {
                        localStorage.setItem(CONFIG.storageKeyTopPct, this.topPct.toFixed(1));
                    } else {
                        this.toggleCollapse();
                    }
                };

                handle.addEventListener('mousedown', (e) => {
                    if (e.button !== 0) return;
                    startY = e.clientY;
                    startTopPct = this.topPct;
                    dragged = false;
                    window.addEventListener('mousemove', onMouseMove);
                    window.addEventListener('mouseup', onMouseUp);
                });
            }

            const headerBar = this.shadow.querySelector('.ufhpc-header-bar');
            if (headerBar) {
                let startY = 0;
                let startTopPct = this.topPct;
                let dragged = false;

                const onMouseMove = (e) => {
                    const dy = e.clientY - startY;
                    if (Math.abs(dy) > 5) dragged = true;
                    if (dragged) {
                        const newPct = Math.max(12, Math.min(88, startTopPct + (dy / window.innerHeight) * 100));
                        this.topPct = newPct;
                        this.wrapperEl.style.setProperty('--sidebar-top', `${newPct.toFixed(1)}%`);
                    }
                };

                const onMouseUp = () => {
                    window.removeEventListener('mousemove', onMouseMove);
                    window.removeEventListener('mouseup', onMouseUp);
                    if (dragged) {
                        localStorage.setItem(CONFIG.storageKeyTopPct, this.topPct.toFixed(1));
                    }
                };

                headerBar.addEventListener('mousedown', (e) => {
                    if (e.button !== 0 || e.target.closest('button, a, input, select')) return;
                    startY = e.clientY;
                    startTopPct = this.topPct;
                    dragged = false;
                    window.addEventListener('mousemove', onMouseMove);
                    window.addEventListener('mouseup', onMouseUp);
                });
            }

            if (closeBtn) closeBtn.addEventListener('click', () => this.toggleCollapse());
            if (expandBtn) expandBtn.addEventListener('click', () => this.toggleExpandCompare());
            if (langBtn) {
                langBtn.addEventListener('click', () => {
                    this.showSettingsMenu = false;
                    this.toggleLanguage();
                });
            }

            const moreBtn = this.shadow.getElementById('ufhpc-more-btn');
            const settingsPopover = this.shadow.getElementById('ufhpc-settings-popover');
            if (moreBtn && settingsPopover) {
                moreBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showSettingsMenu = !this.showSettingsMenu;
                    settingsPopover.classList.toggle('is-open', this.showSettingsMenu);
                    moreBtn.classList.toggle('is-active-compare', this.showSettingsMenu);
                });
            }

            const themeModeBtns = this.shadow.querySelectorAll('[data-theme-mode]');
            themeModeBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const mode = btn.getAttribute('data-theme-mode');
                    if (mode) this.setThemeMode(mode);
                });
            });

            const toastCloseBtn = this.shadow.getElementById('ufhpc-update-toast-close');
            if (toastCloseBtn) {
                toastCloseBtn.addEventListener('click', () => {
                    updateToastDismissed = true;
                    const toastEl = this.shadow.getElementById('ufhpc-update-toast');
                    if (toastEl) toastEl.remove();
                });
            }

            const updateBannerLink = this.shadow.getElementById('ufhpc-update-banner-link');
            if (updateBannerLink) {
                updateBannerLink.addEventListener('click', () => {
                    this.markUpdateInitiated(latestUpdateVersion);
                });
            }

            const toastUpdateBtn = this.shadow.getElementById('ufhpc-toast-update-btn');
            if (toastUpdateBtn) {
                toastUpdateBtn.addEventListener('click', () => {
                    this.markUpdateInitiated(latestUpdateVersion);
                });
            }

            const reloadNowBtn = this.shadow.getElementById('ufhpc-btn-reload-now');
            if (reloadNowBtn) {
                reloadNowBtn.addEventListener('click', () => {
                    window.location.reload();
                });
            }

            const versionCheckBtn = this.shadow.getElementById('ufhpc-version-check-btn');
            if (versionCheckBtn) {
                versionCheckBtn.addEventListener('click', async (e) => {
                    if (latestUpdateVersion) {
                        this.showSettingsMenu = false;
                        this.markUpdateInitiated(latestUpdateVersion);
                        return;
                    }
                    if (this.updateInstalling) {
                        window.location.reload();
                        return;
                    }
                    e.preventDefault();
                    const rightLabel = versionCheckBtn.querySelector('.ufhpc-pop-row-right');
                    if (rightLabel) {
                        rightLabel.textContent = this.lang === 'en' ? 'Checking...' : 'Tarkistetaan...';
                    } else {
                        versionCheckBtn.textContent = this.lang === 'en' ? 'Checking...' : 'Tarkistetaan...';
                    }
                    const newVer = await checkForGithubUpdate(true);
                    if (newVer) {
                        updateToastDismissed = false;
                        this.showSettingsMenu = false;
                        this.markUpdateInitiated(newVer);
                        window.open(PRIMARY_UPDATE_URL, '_blank', 'noopener,noreferrer');
                    } else {
                        versionCheckBtn.classList.add('is-up-to-date');
                        if (rightLabel) {
                            rightLabel.textContent = this.lang === 'en' ? '✓ Latest' : '✓ Uusin';
                        } else {
                            versionCheckBtn.textContent = this.lang === 'en' ? `✓ Latest (v${SCRIPT_VERSION})` : `✓ Uusin (v${SCRIPT_VERSION})`;
                        }
                        setTimeout(() => {
                            if (versionCheckBtn.isConnected) {
                                versionCheckBtn.classList.remove('is-up-to-date');
                                if (rightLabel) {
                                    rightLabel.textContent = '↻';
                                } else {
                                    versionCheckBtn.textContent = `v${SCRIPT_VERSION} ↻`;
                                }
                            }
                        }, 3000);
                    }
                });
            }

            if (shipBtn) {
                shipBtn.addEventListener('click', () => {
                    this.includeShipping = !this.includeShipping;
                    localStorage.setItem(CONFIG.storageKeyIncShip, this.includeShipping ? '1' : '0');
                    this._animateNextPane = true;
                    this.refreshView();
                });
            }

            if (stockBtn) {
                stockBtn.addEventListener('click', () => {
                    this.inStockOnly = !this.inStockOnly;
                    localStorage.setItem(CONFIG.storageKeyInStock, this.inStockOnly ? '1' : '0');
                    this._animateNextPane = true;
                    this.refreshView();
                });
            }

            if (toriDiiliBtn) {
                toriDiiliBtn.addEventListener('click', () => {
                    this.toriDiiliOnly = !this.toriDiiliOnly;
                    if (this.toriDiiliOnly) {
                        this.vintedOnly = false;
                        this.huutoOnly = false;
                    }
                    localStorage.setItem(CONFIG.storageKeyToriDiili, this.toriDiiliOnly ? '1' : '0');
                    localStorage.setItem(CONFIG.storageKeyVintedOnly, '0');
                    localStorage.setItem(CONFIG.storageKeyHuutoOnly, '0');
                    this._animateNextPane = true;
                    this.refreshView();
                });
            }

            const vintedFilterBtn = this.shadow.getElementById('ufhpc-btn-vintedfilter');
            if (vintedFilterBtn) {
                vintedFilterBtn.addEventListener('click', () => {
                    this.vintedOnly = !this.vintedOnly;
                    if (this.vintedOnly) {
                        this.toriDiiliOnly = false;
                        this.huutoOnly = false;
                    }
                    localStorage.setItem(CONFIG.storageKeyVintedOnly, this.vintedOnly ? '1' : '0');
                    localStorage.setItem(CONFIG.storageKeyToriDiili, '0');
                    localStorage.setItem(CONFIG.storageKeyHuutoOnly, '0');
                    this._animateNextPane = true;
                    this.refreshView();
                });
            }

            const huutoFilterBtn = this.shadow.getElementById('ufhpc-btn-huutofilter');
            if (huutoFilterBtn) {
                huutoFilterBtn.addEventListener('click', () => {
                    this.huutoOnly = !this.huutoOnly;
                    if (this.huutoOnly) {
                        this.toriDiiliOnly = false;
                        this.vintedOnly = false;
                    }
                    localStorage.setItem(CONFIG.storageKeyHuutoOnly, this.huutoOnly ? '1' : '0');
                    localStorage.setItem(CONFIG.storageKeyToriDiili, '0');
                    localStorage.setItem(CONFIG.storageKeyVintedOnly, '0');
                    this._animateNextPane = true;
                    this.refreshView();
                });
            }

            const dockBtn = this.shadow.getElementById('ufhpc-dock-btn');
            if (dockBtn) {
                dockBtn.addEventListener('click', () => {
                    this.showSettingsMenu = false;
                    this.toggleDockSide();
                });
            }

            const mainTabBtns = this.shadow.querySelectorAll('[data-main-tab]');
            mainTabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const targetTab = btn.getAttribute('data-main-tab');
                    if (targetTab && targetTab !== this.mainTab) {
                        this.mainTab = targetTab;
                        localStorage.setItem(CONFIG.storageKeyMainTab, targetTab);
                        this._animateNextPane = true;
                        this.refreshView();
                    }
                });
            });

            const compHistBtns = this.shadow.querySelectorAll('[data-goto-comp-hist]');
            compHistBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const role = btn.getAttribute('data-goto-comp-hist');
                    this.bundleHistoryFilter = role || 'all';
                    this.mainTab = 'history';
                    localStorage.setItem(CONFIG.storageKeyMainTab, 'history');
                    this._animateNextPane = true;
                    this.refreshView();
                });
            });

            const shareBtn = this.shadow.getElementById('ufhpc-share-btn');
            if (shareBtn) {
                shareBtn.addEventListener('click', () => {
                    this.showSettingsMenu = false;
                    this.shadow.getElementById('ufhpc-settings-popover')?.classList.remove('is-open');
                    this.shadow.getElementById('ufhpc-more-btn')?.classList.remove('is-active-compare');
                    const prodName = this.lastComparison?.product?.title || productInfo.name || document.title;
                    const store = detectCurrentStore().name;
                    const price = productInfo.currentPrice ? formatEur(productInfo.currentPrice) : '—';
                    const filteredRes = this.lastComparison?.product
                        ? getFilteredOffersAndLowest(this.lastComparison.product, this.includeShipping, this.inStockOnly, productInfo)
                        : null;
                    const lowest = filteredRes?.lowestPrice ? formatEur(filteredRes.lowestPrice) : price;
                    const toriMed = this.lastComparison?.tori?.stats?.medianPrice ? formatEur(this.lastComparison.tori.stats.medianPrice, 0) : null;
                    const report = `HintaTutka: ${prodName}\n• ${store}: ${price}\n• Uutena halvin: ${lowest}${toriMed ? `\n• Käytettynä mediaani: ${toriMed}` : ''}\n${location.href.split('#')[0]}`;
                    navigator.clipboard.writeText(report).then(() => {
                        this.showToast(this.lang === 'en' ? 'Price report copied to clipboard!' : 'Hintaraportti kopioitu leikepöydälle!');
                    }).catch(() => {
                        this.showToast(this.lang === 'en' ? 'Report copied' : 'Raportti kopioitu');
                    });
                });
            }

            const watchlistToggleBtn = this.shadow.getElementById('ufhpc-watchlist-toggle-btn');
            if (watchlistToggleBtn) {
                watchlistToggleBtn.addEventListener('click', () => {
                    const filteredRes = this.lastComparison?.product
                        ? getFilteredOffersAndLowest(this.lastComparison.product, this.includeShipping, this.inStockOnly, productInfo)
                        : null;
                    const lowest = filteredRes?.lowestPrice ?? productInfo.currentPrice;
                    const cheapestStoreName = filteredRes?.cheapestOffer?.store || detectCurrentStore().name;
                    const added = this.toggleWatchlist(productInfo, this.lastComparison?.product, lowest, cheapestStoreName);
                    this.showToast(added
                        ? (this.lang === 'en' ? 'Added to Watchlist' : 'Lisätty seurantalistaan')
                        : (this.lang === 'en' ? 'Removed from Watchlist' : 'Poistettu seurantalistalta'));
                    this.refreshView();
                });
            }

            const watchlistOpenBtn = this.shadow.getElementById('ufhpc-watchlist-open-btn');
            if (watchlistOpenBtn) {
                watchlistOpenBtn.addEventListener('click', () => {
                    this.showWatchlistDrawer = !this.showWatchlistDrawer;
                    this.refreshView();
                });
            }

            const watchlistCloseBtn = this.shadow.getElementById('ufhpc-watchlist-close-btn');
            if (watchlistCloseBtn) {
                watchlistCloseBtn.addEventListener('click', () => {
                    this.showWatchlistDrawer = false;
                    this.refreshView();
                });
            }

            const clearWatchlistBtn = this.shadow.getElementById('ufhpc-btn-clear-watchlist');
            if (clearWatchlistBtn) {
                clearWatchlistBtn.addEventListener('click', () => {
                    this.saveWatchlist([]);
                    this.showToast(this.lang === 'en' ? 'Watchlist cleared' : 'Seurantalista tyhjennetty');
                    this.refreshView();
                });
            }

            const delBtns = this.shadow.querySelectorAll('.ufhpc-watchlist-del-btn');
            delBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = parseInt(btn.getAttribute('data-del-idx'), 10);
                    const list = this.getWatchlist();
                    if (idx >= 0 && idx < list.length) {
                        list.splice(idx, 1);
                        this.saveWatchlist(list);
                        this.showToast(this.lang === 'en' ? 'Item removed' : 'Tuote poistettu');
                        this.refreshView();
                    }
                });
            });

            const copyOfferBtn = this.shadow.getElementById('ufhpc-btn-copy-offer');
            if (copyOfferBtn) {
                copyOfferBtn.addEventListener('click', () => {
                    const msg = copyOfferBtn.getAttribute('data-offer-msg');
                    if (msg) {
                        navigator.clipboard.writeText(msg).then(() => {
                            this.showToast(this.lang === 'en' ? 'Offer message copied' : 'Tarjousviesti kopioitu');
                        }).catch(() => {});
                    }
                });
            }

            const forgetLearnedBtn = this.shadow.getElementById('ufhpc-forget-learned-btn');
            if (forgetLearnedBtn) {
                forgetLearnedBtn.addEventListener('click', async (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    forgetLearnedMapping(productInfo);
                    this.showToast(this.lang === 'en' ? 'Learned match forgotten' : 'Opittu haku unohdettu');
                    this.renderLoading(productInfo);
                    const comp = await fetchMarketComparison(productInfo);
                    this.lastComparison = comp;
                    this.refreshView();
                });
            }

            const wrongMatchBtn = this.shadow.getElementById('ufhpc-wrong-match-btn');
            if (wrongMatchBtn) {
                wrongMatchBtn.addEventListener('click', async (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const rejectedUrl = this.lastComparison?.product?.url;
                    if (rejectedUrl) {
                        rejectMatchedUrlForProduct(productInfo, rejectedUrl);
                    }
                    const rejectedSet = getRejectedUrlsForProduct(productInfo);
                    const remainingAlts = (this.lastComparison?.alternatives || []).filter(
                        alt => alt?.url && !rejectedSet.has(String(alt.url).split('#')[0].trim())
                    );
                    this.showToast(this.lang === 'en' ? 'Match rejected — trying next' : 'Osuma hylätty — haetaan seuraavaa');
                    this.renderLoading(productInfo);
                    if (remainingAlts.length > 0) {
                        const nextAlt = remainingAlts[0];
                        const nextProd = await fetchProductByUrl(nextAlt.url);
                        if (nextProd) {
                            this.lastComparison = {
                                ...this.lastComparison,
                                matchedQuery: { type: 'Model', value: nextAlt.name },
                                matchConfidence: 'fuzzy',
                                product: nextProd,
                                alternatives: remainingAlts,
                                isLearnedMatch: false
                            };
                            this.refreshView();
                            return;
                        }
                    }
                    const comp = await fetchMarketComparison(productInfo, null, null, { bypassCache: true });
                    this.lastComparison = comp;
                    this.refreshView();
                    if (!comp?.product) {
                        const searchInput = this.shadow.getElementById('ufhpc-custom-search-input');
                        if (searchInput) searchInput.focus();
                    }
                });
            }

            if (variantSelect) {
                variantSelect.addEventListener('change', async () => {
                    const targetUrl = variantSelect.value;
                    if (!targetUrl || !this.lastComparison) return;
                    const selectedOpt = variantSelect.options[variantSelect.selectedIndex];
                    const selectedName = selectedOpt?.textContent?.split('—')[0]?.trim() || '';
                    await this.runMainByUrl(targetUrl, selectedName, productInfo);
                });
            }

            const compVariantSelect = this.shadow.getElementById('ufhpc-compare-variant-select');
            if (compVariantSelect) {
                compVariantSelect.addEventListener('change', async () => {
                    const targetUrl = compVariantSelect.value;
                    if (!targetUrl) return;
                    await this.runComparisonByUrl(targetUrl, '');
                });
            }

            if (searchForm) {
                searchForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const input = this.shadow.getElementById('ufhpc-custom-search-input');
                    const queryVal = input?.value?.trim();
                    if (!queryVal) return;

                    this.renderLoading(productInfo);
                    const comparison = await fetchMarketComparison(productInfo, queryVal, (partialComp) => {
                        this.lastComparison = {
                            ...(this.lastComparison || {}),
                            ...(partialComp || {}),
                            product: partialComp?.product ?? this.lastComparison?.product ?? null,
                            tori: partialComp?.tori ?? this.lastComparison?.tori ?? null,
                            euCrossBorder: partialComp?.euCrossBorder ?? this.lastComparison?.euCrossBorder ?? null,
                            bundleData: partialComp?.bundleData ?? this.lastComparison?.bundleData ?? productInfo.bundleData ?? null
                        };
                        this.refreshView();
                    });
                    if (comparison?.product) {
                        saveLearnedMapping(productInfo, queryVal, comparison.product);
                        comparison.isLearnedMatch = true;
                        this.showToast(this.lang === 'en' ? 'Search learned & saved' : 'Haku opittu ja tallennettu');
                    }
                    this.lastComparison = comparison;
                    this.refreshView();
                });
            }

            if (compareForm) {
                compareForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const input = this.shadow.getElementById('ufhpc-compare-search-input');
                    const queryVal = input?.value?.trim();
                    if (!queryVal) return;
                    await this.runComparisonQuery(queryVal);
                });
            }

            // Bind Live Autocomplete Suggestions to both search inputs
            const customInput = this.shadow.getElementById('ufhpc-custom-search-input');
            const customMenu = this.shadow.getElementById('ufhpc-custom-ac-menu');
            if (customInput && customMenu) {
                this.bindAutocompleteInput(customInput, customMenu, (item) => {
                    this.runMainByUrl(item.url, item.name, productInfo);
                });
            }

            const compareInput = this.shadow.getElementById('ufhpc-compare-search-input');
            const compareMenu = this.shadow.getElementById('ufhpc-compare-ac-menu');
            if (compareInput && compareMenu) {
                this.bindAutocompleteInput(compareInput, compareMenu, (item) => {
                    this.runComparisonByUrl(item.url, item.name);
                });
            }

            suggestChips.forEach(chip => {
                chip.addEventListener('click', async () => {
                    const val = chip.getAttribute('data-suggest');
                    if (val) await this.runComparisonQuery(val);
                });
            });
        }

        bindAutocompleteInput(inputEl, menuEl, onSelectItem) {
            let debounceTimer = null;
            let currentItems = [];
            let activeIndex = -1;

            const closeMenu = () => {
                menuEl.classList.remove('is-open');
                menuEl.innerHTML = '';
                currentItems = [];
                activeIndex = -1;
            };

            const renderMenu = (items) => {
                currentItems = items;
                activeIndex = -1;
                if (!items || items.length === 0) {
                    closeMenu();
                    return;
                }

                menuEl.innerHTML = items.map((item, idx) => {
                    const metaParts = [];
                    if (item.category) metaParts.push(item.category);
                    if (item.storeCount) metaParts.push(`${item.storeCount} kauppaa`);
                    return `
                        <button type="button" class="ufhpc-ac-item" data-idx="${idx}">
                            <div class="ufhpc-ac-left">
                                <span class="ufhpc-ac-name">${escapeHtml(item.name)}</span>
                                ${metaParts.length > 0 ? `<span class="ufhpc-ac-meta">${escapeHtml(metaParts.join(' • '))}</span>` : ''}
                            </div>
                            <span class="ufhpc-ac-price">${formatEur(item.lowestPrice)}</span>
                        </button>
                    `;
                }).join('');

                menuEl.classList.add('is-open');

                menuEl.querySelectorAll('.ufhpc-ac-item').forEach((btn) => {
                    btn.addEventListener('mousedown', (e) => {
                        // Use mousedown so it fires before input blur
                        e.preventDefault();
                        const idx = parseInt(btn.getAttribute('data-idx'), 10);
                        const chosen = currentItems[idx];
                        if (chosen) {
                            inputEl.value = chosen.name;
                            closeMenu();
                            onSelectItem(chosen);
                        }
                    });
                });
            };

            const highlightIndex = (newIdx) => {
                const btns = menuEl.querySelectorAll('.ufhpc-ac-item');
                if (btns.length === 0) return;
                activeIndex = Math.max(-1, Math.min(btns.length - 1, newIdx));
                btns.forEach((b, i) => b.classList.toggle('is-highlighted', i === activeIndex));
                if (activeIndex >= 0 && btns[activeIndex]) {
                    btns[activeIndex].scrollIntoView({ block: 'nearest' });
                }
            };

            const triggerLookup = (val) => {
                const q = (val || '').trim();
                if (q.length < 2) {
                    closeMenu();
                    return;
                }
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(async () => {
                    const results = await fetchAutocompleteSuggestions(q);
                    if (this.shadow.activeElement === inputEl) {
                        renderMenu(results);
                    }
                }, 200);
            };

            inputEl.addEventListener('input', () => {
                triggerLookup(inputEl.value);
            });

            inputEl.addEventListener('focus', () => {
                if (inputEl.value.trim().length >= 2) {
                    triggerLookup(inputEl.value);
                }
            });

            inputEl.addEventListener('keydown', (e) => {
                if (!menuEl.classList.contains('is-open') || currentItems.length === 0) return;

                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    highlightIndex(activeIndex + 1);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    highlightIndex(activeIndex - 1);
                } else if (e.key === 'Enter' && activeIndex >= 0 && currentItems[activeIndex]) {
                    e.preventDefault();
                    const chosen = currentItems[activeIndex];
                    inputEl.value = chosen.name;
                    closeMenu();
                    onSelectItem(chosen);
                } else if (e.key === 'Escape') {
                    closeMenu();
                }
            });

            inputEl.addEventListener('blur', () => {
                setTimeout(() => closeMenu(), 150);
            });
        }
    }

    // =========================================================================
    // INITIALIZATION, LIVE VARIANT PRICE WATCHER & SPA OBSERVER
    // =========================================================================
    let activeRunId = 0;
    let priceNodeObserver = null;
    let variantTitleObserver = null;
    let variantRescanTimer = null;
    let activeSidebarInstance = null;

    function buildVariantSignature(info) {
        if (!info) return '';
        const normName = String(info.name || '').toLowerCase().replace(/\s+/g, ' ').trim();
        const normHints = String(info.pageSpecHints || '').toLowerCase().replace(/\s+/g, ' ').trim();
        return `${normName}|${info.ean || ''}|${info.mpn || ''}|${normHints}`;
    }

    function cleanupExistingUI() {
        if (priceNodeObserver) {
            priceNodeObserver.disconnect();
            priceNodeObserver = null;
        }
        if (variantTitleObserver) {
            variantTitleObserver.disconnect();
            variantTitleObserver = null;
        }
        if (variantRescanTimer) {
            clearTimeout(variantRescanTimer);
            variantRescanTimer = null;
        }
        if (activeSidebarInstance) {
            activeSidebarInstance.unmount();
            activeSidebarInstance = null;
        }
        const existingRoot = document.getElementById('ufhpc-root');
        if (existingRoot) existingRoot.remove();
        document.querySelectorAll('.ufhpc-inline-price-badge, .ufhpc-inline-price-badge-wrapper').forEach(el => el.remove());
    }

    async function runPriceChecker(retryCount = 0) {
        const runId = ++activeRunId;

        if (globalThis.__HT_MV3_STORAGE_READY__ && typeof globalThis.__HT_MV3_STORAGE_READY__.then === 'function') {
            try {
                await Promise.race([
                    globalThis.__HT_MV3_STORAGE_READY__,
                    new Promise(resolve => setTimeout(resolve, 400))
                ]);
            } catch (_) {}
            if (runId !== activeRunId) return;
        }

        if (isNonProductPath()) {
            cleanupExistingUI();
            return;
        }

        // Background-Tab Deferral: Pause all DOM scraping & external API calls in unopened background tabs
        // until the user actually switches to this tab (prevents burst rate-limiting when middle-clicking 10+ tabs)
        if (document.hidden || document.visibilityState === 'hidden') {
            await waitForVisibleTab();
            if (runId !== activeRunId) return;
        }

        const productInfo = extractProductInfo();

        if (!productInfo || (!productInfo.name && productInfo.queries.length === 0)) {
            if (retryCount < 6 && !isNonProductPath()) {
                setTimeout(() => {
                    if (runId === activeRunId) runPriceChecker(retryCount + 1);
                }, 900);
            } else {
                cleanupExistingUI();
            }
            return;
        }

        if (productInfo.currentPrice) {
            recordObservedStoreOffer(productInfo);
        }

        const sidebar = new PriceCheckerSidebar();
        sidebar.mount();
        sidebar.renderLoading(productInfo);

        // Zero-CLS Slot Reservation: Reserve fixed-height badge space immediately before network roundtrips
        if (productInfo.priceElement) {
            try {
                reserveInlineBadgeSlot(productInfo.priceElement, sidebar.lang);
            } catch (_) {}
        }

        let comparison = null;
        let outerWatchdogId = null;
        try {
            const cmpPromise = fetchMarketComparison(
                productInfo,
                null,
                (partialComp) => {
                    if (runId !== activeRunId) return;
                    sidebar.lastProductInfo = productInfo;
                    sidebar.lastComparison = {
                        ...(sidebar.lastComparison || {}),
                        ...(partialComp || {}),
                        product: partialComp?.product ?? sidebar.lastComparison?.product ?? null,
                        tori: partialComp?.tori ?? sidebar.lastComparison?.tori ?? null,
                        euCrossBorder: partialComp?.euCrossBorder ?? sidebar.lastComparison?.euCrossBorder ?? null,
                        bundleData: partialComp?.bundleData ?? sidebar.lastComparison?.bundleData ?? productInfo.bundleData ?? null
                    };
                    sidebar.refreshView();
                },
                { deferStage2WhenMatched: sidebar.isCollapsed && !productInfo.isUsedSite }
            );
            // Outer failsafe watchdog (16s) so UI can never stay frozen on loading even if an unexpected browser hook stalls
            comparison = await Promise.race([
                cmpPromise,
                new Promise((resolve) => {
                    outerWatchdogId = setTimeout(() => resolve(sidebar.lastComparison || null), 16000);
                })
            ]);
        } catch (err) {
            console.warn('[HintaTutka] Market comparison error:', err);
            comparison = sidebar.lastComparison || null;
        } finally {
            if (outerWatchdogId) clearTimeout(outerWatchdogId);
        }
        if (runId !== activeRunId) return;

        if (!productInfo.priceElement || !productInfo.currentPrice) {
            const refreshed = findPrimaryPriceElement(productInfo.schemaPrice);
            if (refreshed) {
                productInfo.priceElement = refreshed.element;
                productInfo.currentPrice = productInfo.currentPrice || refreshed.price;
                recordObservedStoreOffer(productInfo);
            } else {
                // Poll up to 4 more times if slow SPA (e.g. Clas Ohlson) hydrates price slightly later
                let latePolls = 0;
                const pollTimer = setInterval(() => {
                    if (runId !== activeRunId || ++latePolls > 4) {
                        clearInterval(pollTimer);
                        return;
                    }
                    const found = findPrimaryPriceElement(productInfo.schemaPrice);
                    if (found && found.price) {
                        clearInterval(pollTimer);
                        productInfo.priceElement = found.element;
                        productInfo.currentPrice = found.price;
                        recordObservedStoreOffer(productInfo);
                        try { sidebar.refreshView(); } catch (_) {}
                    }
                }, 800);
            }
        }

        sidebar.lastProductInfo = productInfo;
        sidebar.lastComparison = comparison;
        try {
            sidebar.refreshView();
        } catch (err) {
            console.error('[HintaTutka] Sidebar render error:', err);
            dismissReservedBadgeSmoothly();
        }

        // If user opened the sidebar while Stage 1 was in flight and Stage 2 was deferred, trigger Stage 2 now
        if (!sidebar.isCollapsed && comparison?.stage2Deferred) {
            sidebar.triggerDeferredStage2();
        }

        // Idle-scheduled background maintenance (version check + remote hot-patch selector sync)
        scheduleIdleTask(() => {
            if (runId !== activeRunId) return;
            syncRemoteSelectorsInBackground();
            checkForGithubUpdate().then((newVer) => {
                if (newVer && runId === activeRunId) {
                    sidebar.refreshView();
                }
            });
        }, 1400);

        // If user had Expanded Compare Mode open, auto-populate sibling comparison
        if (!sidebar.isCollapsed && sidebar.isExpanded && !sidebar.compareComparison) {
            const baseTitle = comparison?.product?.title || productInfo.name || '';
            const suggestions = suggestComparisonQueries(baseTitle);
            if (suggestions.length > 0) {
                sidebar.runComparisonQuery(suggestions[0]);
            }
        }

        const initialVariantSig = buildVariantSignature(productInfo);
        const scheduleVariantRescanCheck = (priceChanged = false) => {
            if (variantRescanTimer) clearTimeout(variantRescanTimer);
            variantRescanTimer = setTimeout(() => {
                if (runId !== activeRunId) return;
                const refreshedInfo = extractProductInfo();
                if (!refreshedInfo) return;
                const nextSig = buildVariantSignature(refreshedInfo);
                if (nextSig && nextSig !== initialVariantSig) {
                    // Same-URL variant switch detected (e.g. 128GB -> 256GB or bare tool -> kit): re-run full market comparison!
                    activeRunId++;
                    cleanupExistingUI();
                    runPriceChecker(0);
                } else if (priceChanged) {
                    recordObservedStoreOffer(productInfo);
                    sidebar.refreshView();
                }
            }, 420);
        };

        if (productInfo.priceElement) {
            if (priceNodeObserver) priceNodeObserver.disconnect();
            priceNodeObserver = new MutationObserver(() => {
                const newPrice = extractPriceFromElement(productInfo.priceElement)
                    || parsePriceNumber(productInfo.priceElement.innerText || '');
                if (newPrice && newPrice !== productInfo.currentPrice) {
                    productInfo.currentPrice = newPrice;
                    recordObservedStoreOffer(productInfo);
                    sidebar.refreshView();
                    scheduleVariantRescanCheck(true);
                }
            });
            priceNodeObserver.observe(productInfo.priceElement, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }

        const primaryTitleEl = document.querySelector('.pip-header-section h1, [data-testid="pip-product-information-section"] h1, h1[data-testid="object-title"], h1');
        if (primaryTitleEl) {
            if (variantTitleObserver) variantTitleObserver.disconnect();
            variantTitleObserver = new MutationObserver(() => {
                scheduleVariantRescanCheck(false);
            });
            variantTitleObserver.observe(primaryTitleEl, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }
    }

    if (document.readyState === 'complete') {
        setTimeout(() => scheduleIdleTask(() => runPriceChecker(0), 500), 350);
    } else {
        window.addEventListener('load', () => setTimeout(() => scheduleIdleTask(() => runPriceChecker(0), 500), 350));
    }

    // Zero-overhead SPA navigation watcher (History API hooks + lightweight fallback check)
    let lastUrl = location.href;
    let spaNavTimer = null;
    function handlePotentialSpaNavigation() {
        if (location.href === lastUrl) return;
        lastUrl = location.href;
        activeRunId++; // Immediately cancel any in-flight progressive updates from previous page
        cleanupExistingUI();
        clearTimeout(spaNavTimer);
        spaNavTimer = setTimeout(() => runPriceChecker(0), 650);
    }

    const origPushState = history.pushState;
    const origReplaceState = history.replaceState;
    if (typeof origPushState === 'function') {
        history.pushState = function (...args) {
            const res = origPushState.apply(this, args);
            handlePotentialSpaNavigation();
            return res;
        };
    }
    if (typeof origReplaceState === 'function') {
        history.replaceState = function (...args) {
            const res = origReplaceState.apply(this, args);
            handlePotentialSpaNavigation();
            return res;
        };
    }
    window.addEventListener('popstate', handlePotentialSpaNavigation);
    window.addEventListener('hashchange', handlePotentialSpaNavigation);
    setInterval(handlePotentialSpaNavigation, 1000);
})();
