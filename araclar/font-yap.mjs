// Piksel başlık fontunu üretir. Çalıştırmak için: node araclar/font-yap.mjs
// Harfler aşağıda # ve . ile çizilidir. Her satır bir piksel sırasıdır.
// Fontun içi 12 piksel yüksektir: 48px yazıda her piksel tam 4px olur.
import { writeFileSync } from "node:fs";

const P = 100; // bir pikselin font birimi
const g = {}; // harf -> { top, rows }  (top: ilk satırın yeri, 0 = büyük harfin tepesi, 6 = taban)
const add = (chars, top, art) => {
  const list = art.trim().split(/\s+/);
  [...chars].forEach((c, i) => (g[c] = { top, rows: list[i].split("/") }));
};

add("ABCDEFG", 0, `
.###./#...#/#...#/#####/#...#/#...#/#...#
####./#...#/#...#/####./#...#/#...#/####.
.###./#...#/#..../#..../#..../#...#/.###.
####./#...#/#...#/#...#/#...#/#...#/####.
#####/#..../#..../####./#..../#..../#####
#####/#..../#..../####./#..../#..../#....
.###./#...#/#..../#.###/#...#/#...#/.###.`);
add("HIJKLMN", 0, `
#...#/#...#/#...#/#####/#...#/#...#/#...#
#/#/#/#/#/#/#
....#/....#/....#/....#/#...#/#...#/.###.
#...#/#..#./#.#../##.../#.#../#..#./#...#
#..../#..../#..../#..../#..../#..../#####
#......#/##....##/#.#..#.#/#..##..#/#......#/#......#/#......#
#....#/##...#/#.#..#/#..#.#/#...##/#....#/#....#`);
add("OPQRSTU", 0, `
.###./#...#/#...#/#...#/#...#/#...#/.###.
####./#...#/#...#/####./#..../#..../#....
.###./#...#/#...#/#...#/#...#/#..#./.##.#
####./#...#/#...#/####./#.#../#..#./#...#
.####/#..../#..../.###./....#/....#/####.
#####/..#../..#../..#../..#../..#../..#..
#...#/#...#/#...#/#...#/#...#/#...#/.###.`);
add("VWXYZ", 0, `
#...#/#...#/#...#/#...#/#...#/.#.#./..#..
#......#/#......#/#......#/#..##..#/#.#..#.#/##....##/#......#
#...#/#...#/.#.#./..#../.#.#./#...#/#...#
#...#/#...#/.#.#./..#../..#../..#../..#..
#####/....#/...#./..#../.#.../#..../#####`);
add("acemnorsuvwxzı", 2, `
.###./....#/.####/#...#/.####
.####/#..../#..../#..../.####
.###./#...#/#####/#..../.####
######./#..#..#/#..#..#/#..#..#/#..#..#
####./#...#/#...#/#...#/#...#
.###./#...#/#...#/#...#/.###.
#.##/##../#.../#.../#...
.####/#..../.###./....#/####.
#...#/#...#/#...#/#...#/.####
#...#/#...#/#...#/.#.#./..#..
#..#..#/#..#..#/#..#..#/#..#..#/.##.##.
#...#/.#.#./..#../.#.#./#...#
#####/...#./..#../.#.../#####
#/#/#/#/#`);
add("bdfhiklt", 0, `
#..../#..../####./#...#/#...#/#...#/####.
....#/....#/.####/#...#/#...#/#...#/.####
..##/.#../####/.#../.#../.#../.#..
#..../#..../####./#...#/#...#/#...#/#...#
#/./#/#/#/#/#
#.../#.../#..#/#.#./##../#.#./#..#
#./#./#./#./#./#./.#
.#../.#../####/.#../.#../.#../..##`);
add("gpqy", 2, `
.####/#...#/#...#/#...#/.####/....#/.###.
####./#...#/#...#/#...#/####./#..../#....
.####/#...#/#...#/#...#/.####/....#/....#
#...#/#...#/#...#/#...#/.####/....#/.###.`);
add("j", 0, "..#/.../..#/..#/..#/..#/..#/..#/##.");
add("0123456789", 0, `
.###./#...#/#...#/#...#/#...#/#...#/.###.
.#./##./.#./.#./.#./.#./###
.###./#...#/....#/...#./..#../.#.../#####
####./....#/....#/.###./....#/....#/####.
#...#/#...#/#...#/#####/....#/....#/....#
#####/#..../####./....#/....#/#...#/.###.
.###./#..../#..../####./#...#/#...#/.###.
#####/....#/...#./..#../..#../..#../..#..
.###./#...#/#...#/.###./#...#/#...#/.###.
.###./#...#/#...#/.####/....#/....#/.###.`);
add("!?/()+*=>_-–", 0, `
#/#/#/#/#/./#
.###./#...#/....#/...#./..#../...../..#..
....#/....#/...#./..#../.#.../#..../#....
.#/#./#./#./#./#./.#
#./.#/.#/.#/.#/.#/#.
...../...../..#../..#../#####/..#../..#..
...../..#../#.#.#/.###./#.#.#/..#../.....
..../..../####/..../####/..../....
#.../.#../..#./...#/..#./.#../#...
..../..../..../..../..../..../####
.../.../.../###/.../.../...
...../...../...../#####/...../...../.....`);
add(".:'’", 0, `
././././././#
././#/./././#
#/#
#/#`);
add(",;", 0, `
../../../../../../.#/#.
../../.#/../../../.#/#.`);
add("×", 1, "#...#/.#.#./..#../.#.#./#...#");
add('"&', 0, `
#..#/#..#
.##../#..#./#..#./.##../#.#.#/#..#./.##.#`);

// Türkçe işaretli harfler, sade harfin üstüne ya da altına ek çizilerek yapılır.
const mark = (c, base, dy, art) => {
  const b = g[base], m = art.split("/"), w = b.rows[0].length;
  const top = Math.min(b.top, dy), bottom = Math.max(b.top + b.rows.length, dy + m.length);
  const rows = [];
  for (let y = top; y < bottom; y++) {
    const r = b.rows[y - b.top] || ".".repeat(w), k = m[y - dy] || "";
    rows.push([...r].map((ch, x) => (ch === "#" || k[x] === "#" ? "#" : ".")).join(""));
  }
  g[c] = { top, rows };
};
const breve = "#...#/.###.", dots = "#...#", ced = "..#../.##..", hat = "..#../.#.#.";
mark("ğ", "g", -1, breve); mark("Ğ", "G", -3, breve);
mark("ö", "o", 0, dots); mark("ü", "u", 0, dots);
mark("Ö", "O", -2, dots); mark("Ü", "U", -2, dots);
mark("ş", "s", 7, ced); mark("ç", "c", 7, ced);
mark("Ş", "S", 7, ced); mark("Ç", "C", 7, ced);
mark("İ", "I", -2, "#"); mark("â", "a", -1, hat); mark("û", "u", -1, hat);
mark("î", "ı", 0, "#");
g[" "] = { top: 0, rows: ["..."] };

// Kalın görünüm: her piksel bir sağa da kopyalanır.
const bold = (rows) => rows.map((r) => [...r + "."].map((c, x) => (c === "#" || r[x - 1] === "#" ? "#" : ".")).join(""));

// Piksellerin dış çizgisini izler, böylece kareler arasında ince boşluk görünmez.
function outline({ top, rows }) {
  const on = (x, y) => rows[y]?.[x] === "#", edges = new Map();
  const put = (x1, y1, x2, y2) => { const k = x1 + "," + y1; (edges.get(k) || edges.set(k, []).get(k)).push([x2, y2]); };
  rows.forEach((r, y) => [...r].forEach((_, x) => {
    if (!on(x, y)) return;
    if (!on(x, y - 1)) put(x, y, x + 1, y);
    if (!on(x + 1, y)) put(x + 1, y, x + 1, y + 1);
    if (!on(x, y + 1)) put(x + 1, y + 1, x, y + 1);
    if (!on(x - 1, y)) put(x, y + 1, x, y);
  }));
  const out = [];
  while (edges.size) {
    const start = edges.keys().next().value.split(",").map(Number);
    let p = start, d = null; const pts = [];
    do {
      const k = p.join(","), opts = edges.get(k);
      let i = 0;
      if (opts.length > 1 && d) i = Math.max(0, opts.findIndex(([x, y]) => x - p[0] === -d[1] && y - p[1] === d[0]));
      const [n] = opts.splice(i, 1);
      if (!opts.length) edges.delete(k);
      const nd = [n[0] - p[0], n[1] - p[1]];
      if (!d || nd[0] !== d[0] || nd[1] !== d[1]) pts.push(p);
      d = nd; p = n;
    } while (p[0] !== start[0] || p[1] !== start[1]);
    out.push(pts.map(([x, y]) => [(x + 0) * P, (7 - top - y) * P]));
  }
  return out;
}

const u16 = (...v) => Buffer.from(v.flatMap((n) => [(n >> 8) & 255, n & 255]));
const u32 = (...v) => Buffer.concat(v.map((n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n >>> 0); return b; }));
const pad = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);

const chars = Object.keys(g).sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
const glyphs = [{ top: 0, rows: ["####", "#..#", "#..#", "#..#", "#..#", "#..#", "####"] },
  ...chars.map((c) => ({ top: g[c].top, rows: bold(g[c].rows) }))];
let glyf = Buffer.alloc(0), maxP = 0, maxC = 0, xMax = 0;
const loca = [0], hmtx = [];
for (const gl of glyphs) {
  const cs = outline(gl), adv = (gl.rows[0].length + 1) * P;
  let xMin = 0;
  if (cs.length) {
    const xs = cs.flat().map((p) => p[0]), ys = cs.flat().map((p) => p[1]);
    xMin = Math.min(...xs); const xM = Math.max(...xs); xMax = Math.max(xMax, xM);
    const n = cs.flat().length; maxP = Math.max(maxP, n); maxC = Math.max(maxC, cs.length);
    let e = -1; const ends = cs.map((c) => (e += c.length));
    let px = 0, py = 0; const dx = [], dy = [];
    cs.flat().forEach(([x, y]) => { dx.push(x - px); dy.push(y - py); px = x; py = y; });
    glyf = pad(Buffer.concat([glyf, u16(cs.length, xMin, Math.min(...ys), xM, Math.max(...ys), ...ends, 0), Buffer.alloc(n, 1), u16(...dx), u16(...dy)]));
  }
  loca.push(glyf.length); hmtx.push(adv, xMin);
}
const n = glyphs.length, cps = chars.map((c) => c.codePointAt(0));
const segs = [...cps.map((c, i) => [c, c, (i + 1 - c) & 65535]), [65535, 65535, 1]];
const sc = segs.length, sr = 2 ** Math.floor(Math.log2(sc)) * 2;
const sub = Buffer.concat([u16(sc * 2, sr, Math.log2(sr / 2), sc * 2 - sr), u16(...segs.map((s) => s[1])), u16(0), u16(...segs.map((s) => s[0])), u16(...segs.map((s) => s[2])), u16(...segs.map(() => 0))]);
const cmap = Buffer.concat([u16(0, 1, 3, 1), u32(12), u16(4, sub.length + 6, 0), sub]);
const names = [[1, "Sumeyra Piksel"], [2, "Regular"], [3, "Sumeyra Piksel 1.0"], [4, "Sumeyra Piksel"], [5, "Version 1.0"], [6, "SumeyraPiksel"]];
let off = 0; const recs = [], strs = [];
for (const [id, s] of names) { const b = Buffer.from(s, "utf16le").swap16(); recs.push(u16(3, 1, 1033, id, b.length, off)); strs.push(b); off += b.length; }
const T = {
  "OS/2": Buffer.concat([u16(4, 600, 400, 5, 0, 600, 600, 0, 100, 600, 600, 0, 300, 50, 300, 0), Buffer.alloc(10), u32(5, 0, 0, 0), Buffer.from("SMYR"), u16(64, cps[0], cps.at(-1), 1000, -200, 0, 1000, 200), u32(1, 0), u16(500, 700, 0, 32, 1)]),
  cmap, glyf,
  head: Buffer.concat([u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(11, 1200), u32(0, 0, 0, 0), u16(0, -200, xMax, 1000, 0, 12, 2, 1, 0)]),
  hhea: Buffer.concat([u32(0x10000), u16(1000, -200, 0, 1000, 0, 0, xMax, 1, 0, 0, 0, 0, 0, 0, 0, n)]),
  hmtx: u16(...hmtx), loca: u32(...loca),
  maxp: Buffer.concat([u32(0x10000), u16(n, maxP, maxC, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]),
  name: Buffer.concat([u16(0, names.length, 6 + 12 * names.length), ...recs, ...strs]),
  post: Buffer.concat([u32(0x30000, 0), u16(-100, 100), u32(0, 0, 0, 0, 0)]),
};
const sum = (b) => { let s = 0; const q = pad(b); for (let i = 0; i < q.length; i += 4) s = (s + q.readUInt32BE(i)) >>> 0; return s; };
const tags = Object.keys(T).sort(), k = 2 ** Math.floor(Math.log2(tags.length)) * 16;
let at = 12 + 16 * tags.length, dir = [u32(0x10000), u16(tags.length, k, Math.log2(k / 16), tags.length * 16 - k)];
for (const t of tags) { dir.push(Buffer.from(t), u32(sum(T[t]), at, T[t].length)); at += pad(T[t]).length; }
const font = Buffer.concat([...dir, ...tags.map((t) => pad(T[t]))]);
const headAt = font.indexOf(u32(0x5f0f3cf5)) - 4;
font.writeUInt32BE((0xb1b0afba - sum(font)) >>> 0, headAt);
writeFileSync(new URL("../fonts/sumeyra-piksel.ttf", import.meta.url), font);
console.log(`${chars.length} karakter, ${font.length} bayt`);
