// Packages extension-mv3 into HintaTutka-MV3-Extension.zip
// and extension-firefox into HintaTutka-Firefox-Extension.xpi.
// Cross-platform: always emits POSIX '/' ZIP paths for AMO & Chrome Web Store compliance.

import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, rmSync } from 'node:fs';
import { createPosixZipFromDir } from './lib/posix-zip.mjs';
import { buildFirefoxExtension } from './build-firefox.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const root = resolve(__dirname, '..');
const extDir = join(root, 'extension-mv3');
const zipOut = join(root, 'HintaTutka-MV3-Extension.zip');

console.log('Packaging Manifest V3 Extension ZIP...');

if (existsSync(zipOut)) {
    rmSync(zipOut);
}

createPosixZipFromDir(extDir, zipOut);

console.log(`✔ Extension packaged successfully: ${zipOut}`);
buildFirefoxExtension();
