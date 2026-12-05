// Zero-dependency cross-platform PKZIP writer that ALWAYS emits POSIX '/'
// path separators (required by Mozilla Add-ons / AMO and Chrome Web Store).

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { deflateRawSync } from 'node:zlib';

const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        table[i] = c >>> 0;
    }
    return table;
})();

function crc32(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
        crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

function toDosDateTime(date) {
    const d = date instanceof Date ? date : new Date();
    const year = Math.max(1980, d.getFullYear());
    const dosDate = ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
    return { dosDate, dosTime };
}

function collectFiles(rootDir, currentDir = rootDir, acc = []) {
    const entries = readdirSync(currentDir).sort();
    for (const name of entries) {
        if (name === '.DS_Store' || name === 'Thumbs.db') continue;
        const fullPath = join(currentDir, name);
        const st = statSync(fullPath);
        if (st.isDirectory()) {
            collectFiles(rootDir, fullPath, acc);
        } else if (st.isFile()) {
            const posixName = relative(rootDir, fullPath).split('\\').join('/');
            acc.push({ fullPath, posixName, mtime: st.mtime });
        }
    }
    return acc;
}

export function createPosixZipFromDir(sourceDir, outputPath) {
    const files = collectFiles(sourceDir);
    const localChunks = [];
    const centralChunks = [];
    let offset = 0;

    for (const file of files) {
        const raw = readFileSync(file.fullPath);
        const deflated = deflateRawSync(raw, { level: 9 });
        const useDeflate = deflated.length < raw.length;
        const payload = useDeflate ? deflated : raw;
        const method = useDeflate ? 8 : 0;
        const crc = crc32(raw);
        const { dosDate, dosTime } = toDosDateTime(file.mtime);
        const nameBuf = Buffer.from(file.posixName, 'utf8');

        // Local file header (30 bytes + filename)
        const local = Buffer.alloc(30);
        local.writeUInt32LE(0x04034b50, 0);
        local.writeUInt16LE(20, 4);        // version needed (2.0)
        local.writeUInt16LE(0x0800, 6);    // UTF-8 filename flag
        local.writeUInt16LE(method, 8);
        local.writeUInt16LE(dosTime, 10);
        local.writeUInt16LE(dosDate, 12);
        local.writeUInt32LE(crc, 14);
        local.writeUInt32LE(payload.length, 18);
        local.writeUInt32LE(raw.length, 22);
        local.writeUInt16LE(nameBuf.length, 26);
        local.writeUInt16LE(0, 28);

        localChunks.push(local, nameBuf, payload);

        // Central directory header (46 bytes + filename)
        const central = Buffer.alloc(46);
        central.writeUInt32LE(0x02014b50, 0);
        central.writeUInt16LE(0x0314, 4);  // version made by: Unix (3) + ZIP 2.0 (20)
        central.writeUInt16LE(20, 6);      // version needed
        central.writeUInt16LE(0x0800, 8);  // UTF-8 flag
        central.writeUInt16LE(method, 10);
        central.writeUInt16LE(dosTime, 12);
        central.writeUInt16LE(dosDate, 14);
        central.writeUInt32LE(crc, 16);
        central.writeUInt32LE(payload.length, 20);
        central.writeUInt32LE(raw.length, 24);
        central.writeUInt16LE(nameBuf.length, 28);
        central.writeUInt16LE(0, 30);      // extra len
        central.writeUInt16LE(0, 32);      // comment len
        central.writeUInt16LE(0, 34);      // disk number start
        central.writeUInt16LE(0, 36);      // internal file attrs
        central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // Unix -rw-r--r--
        central.writeUInt32LE(offset, 42);

        centralChunks.push(central, nameBuf);
        offset += local.length + nameBuf.length + payload.length;
    }

    const centralDirBuf = Buffer.concat(centralChunks);
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4);
    eocd.writeUInt16LE(0, 6);
    eocd.writeUInt16LE(files.length, 8);
    eocd.writeUInt16LE(files.length, 10);
    eocd.writeUInt32LE(centralDirBuf.length, 12);
    eocd.writeUInt32LE(offset, 16);
    eocd.writeUInt16LE(0, 20);

    writeFileSync(outputPath, Buffer.concat([...localChunks, centralDirBuf, eocd]));
    return files.map(f => f.posixName);
}

export function listZipEntries(zipPath) {
    const buf = readFileSync(zipPath);
    let eocdOffset = -1;
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
        if (buf.readUInt32LE(i) === 0x06054b50) {
            eocdOffset = i;
            break;
        }
    }
    if (eocdOffset === -1) throw new Error(`Invalid ZIP archive (EOCD not found): ${zipPath}`);

    const totalEntries = buf.readUInt16LE(eocdOffset + 10);
    let pos = buf.readUInt32LE(eocdOffset + 16);
    const names = [];
    for (let i = 0; i < totalEntries; i++) {
        if (buf.readUInt32LE(pos) !== 0x02014b50) {
            throw new Error(`Corrupt central directory entry at offset ${pos}`);
        }
        const nameLen = buf.readUInt16LE(pos + 28);
        const extraLen = buf.readUInt16LE(pos + 30);
        const commentLen = buf.readUInt16LE(pos + 32);
        names.push(buf.subarray(pos + 46, pos + 46 + nameLen).toString('utf8'));
        pos += 46 + nameLen + extraLen + commentLen;
    }
    return names;
}
