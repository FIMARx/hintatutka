// Generates extension-firefox/ (Firefox & LibreWolf Manifest V2) from extension-mv3/
// and packages it into HintaTutka-Firefox-Extension.xpi.
// Cross-platform: works on Windows, Linux, and macOS without extra dependencies.

import { execSync } from 'node:child_process';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    existsSync,
    mkdirSync,
    rmSync,
    cpSync,
    readFileSync,
    writeFileSync,
    renameSync
} from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const root = resolve(__dirname, '..');

export function buildFirefoxManifest(mv3) {
    const mergedPerms = Array.from(new Set([
        ...(Array.isArray(mv3.permissions) ? mv3.permissions : []),
        ...(Array.isArray(mv3.host_permissions) ? mv3.host_permissions : [])
    ]));

    return {
        manifest_version: 2,
        name: mv3.name,
        short_name: mv3.short_name,
        version: mv3.version,
        description: mv3.description,
        author: mv3.author,
        homepage_url: mv3.homepage_url,
        icons: mv3.icons,
        browser_specific_settings: {
            gecko: {
                id: 'hintatutka@fimarx.github.io',
                strict_min_version: '109.0',
                data_collection_permissions: {
                    required: ['none']
                }
            }
        },
        browser_action: {
            default_title: mv3.action?.default_title || `HintaTutka v${mv3.version}`,
            default_popup: mv3.action?.default_popup || 'popup.html',
            default_icon: mv3.action?.default_icon || mv3.icons
        },
        permissions: mergedPerms,
        background: {
            scripts: [mv3.background?.service_worker || 'background.js'],
            persistent: false
        },
        content_scripts: mv3.content_scripts
    };
}

export function buildFirefoxExtension() {
    const mv3Dir = join(root, 'extension-mv3');
    const ffDir = join(root, 'extension-firefox');
    const xpiOut = join(root, 'HintaTutka-Firefox-Extension.xpi');
    const tmpZip = join(root, 'HintaTutka-Firefox-Extension.tmp.zip');

    console.log('Building Firefox & LibreWolf Extension (extension-firefox/ + .xpi)...');

    if (existsSync(ffDir)) rmSync(ffDir, { recursive: true, force: true });
    mkdirSync(ffDir, { recursive: true });

    const filesToCopy = [
        'background.js',
        'content-bridge.js',
        'hintatutka-core.js',
        'popup.html',
        'popup.js',
        'icons'
    ];
    for (const entry of filesToCopy) {
        const src = join(mv3Dir, entry);
        if (existsSync(src)) {
            cpSync(src, join(ffDir, entry), { recursive: true });
        }
    }

    const mv3Manifest = JSON.parse(readFileSync(join(mv3Dir, 'manifest.json'), 'utf8'));
    const ffManifest = buildFirefoxManifest(mv3Manifest);
    writeFileSync(join(ffDir, 'manifest.json'), JSON.stringify(ffManifest, null, 2) + '\n', 'utf8');

    if (existsSync(xpiOut)) rmSync(xpiOut);
    if (existsSync(tmpZip)) rmSync(tmpZip);

    if (process.platform === 'win32') {
        execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${ffDir}/*' -DestinationPath '${tmpZip}' -Force"`, {
            cwd: root,
            stdio: 'inherit'
        });
        renameSync(tmpZip, xpiOut);
    } else {
        execSync(`cd "${ffDir}" && zip -r "${xpiOut}" . -x "*.DS_Store"`, {
            stdio: 'inherit'
        });
    }

    console.log(`✔ Firefox / LibreWolf extension built: ${ffDir}`);
    console.log(`✔ Firefox / LibreWolf XPI packaged:    ${xpiOut}`);
    return { ffDir, xpiOut, ffManifest };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(__filename);
if (isMain) {
    buildFirefoxExtension();
}
