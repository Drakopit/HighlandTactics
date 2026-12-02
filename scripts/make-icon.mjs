// Draws the Highland Tactics app icon (a gold shield with two peaks on night blue) as a 1024x1024
// PNG with no dependencies: `node scripts/make-icon.mjs [out.png]`. `tauri icon` and the
// Android/iOS asset steps turn it into every size the platforms need.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { deflateSync } from 'node:zlib';

const size = 1024;
const out = process.argv[2] ?? 'assets/icon.png';
const pixels = Buffer.alloc(size * size * 4);

const mix = (a, b, t) => a + (b - a) * t;
const inRoundedSquare = (x, y, radius) => {
    const dx = Math.max(radius - x, 0, x - (size - 1 - radius)), dy = Math.max(radius - y, 0, y - (size - 1 - radius));
    return dx * dx + dy * dy <= radius * radius;
};
// Shield: flat top with chamfers, sides curving to a point (normalised coordinates, 0..1).
const inShield = (u, v) => {
    if (v < 0.16 || v > 0.86) return false;
    const halfWidth = v < 0.5 ? 0.32 : 0.32 * Math.cos(((v - 0.5) / 0.36) * Math.PI / 2);
    const chamfer = v < 0.22 ? 0.32 - (0.22 - v) * 1.2 : halfWidth;
    return Math.abs(u - 0.5) <= Math.min(halfWidth, chamfer);
};
// Peaks: two mountains inside the shield.
const inPeaks = (u, v) => {
    const peak = (cx, top, width) => v >= top + Math.abs(u - cx) / width * (0.66 - top);
    return v <= 0.66 && (peak(0.42, 0.32, 0.22) || peak(0.6, 0.4, 0.2));
};
const inSnow = (u, v) => {
    const cap = (cx, top, width, depth) => v >= top + Math.abs(u - cx) / width * (0.66 - top) && v <= top + depth;
    return cap(0.42, 0.32, 0.22, 0.09) || cap(0.6, 0.4, 0.2, 0.07);
};

for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
        const index = (y * size + x) * 4, u = x / size, v = y / size;
        let r = 0, g = 0, b = 0, a = 0;
        if (inRoundedSquare(x, y, 200)) {
            // Night sky, lighter toward a low moon glow.
            const glow = Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.42) / 0.7);
            r = mix(12, 44, glow); g = mix(19, 58, glow); b = mix(31, 74, glow); a = 255;
            // Supersampled shield edge (4x4) for smooth outlines.
            let shield = 0, rim = 0, peaks = 0, snow = 0;
            for (let sy = 0; sy < 4; sy++) for (let sx = 0; sx < 4; sx++) {
                const su = (x + (sx + 0.5) / 4) / size, sv = (y + (sy + 0.5) / 4) / size;
                if (inShield(su, sv)) {
                    shield++;
                    if (!inShield(0.5 + (su - 0.5) / 0.9, 0.51 + (sv - 0.51) / 0.9)) rim++;
                    else if (inSnow(su, sv)) snow++;
                    else if (inPeaks(su, sv)) peaks++;
                }
            }
            const t = shield / 16;
            if (t > 0) {
                // Field: deep blue; rim: gold; peaks: slate; snow caps: pale gold.
                const field = [26, 42, 62], gold = [231, 196, 106], slate = [64, 82, 102], cream = [246, 232, 188];
                const inner = 16 - rim - peaks - snow;
                const colour = [0, 1, 2].map(k => (field[k] * inner + gold[k] * rim + slate[k] * peaks + cream[k] * snow) / 16);
                const shade = 1 - v * 0.25;
                r = mix(r, colour[0] * shade, t); g = mix(g, colour[1] * shade, t); b = mix(b, colour[2] * shade, t);
            }
        }
        pixels[index] = r; pixels[index + 1] = g; pixels[index + 2] = b; pixels[index + 3] = a;
    }
}

// PNG: signature, IHDR, IDAT (filter 0 per row), IEND.
const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
});
const crc = buffer => {
    let c = 0xffffffff;
    for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
    const length = Buffer.alloc(4); length.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type), data]);
    const sum = Buffer.alloc(4); sum.writeUInt32BE(crc(body));
    return Buffer.concat([length, body, sum]);
};
const header = Buffer.alloc(13);
header.writeUInt32BE(size, 0); header.writeUInt32BE(size, 4);
header[8] = 8; header[9] = 6; // 8-bit RGBA
const rows = Buffer.alloc(size * (size * 4 + 1));
for (let y = 0; y < size; y++) pixels.copy(rows, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
]));
console.log(`wrote ${out}`);
