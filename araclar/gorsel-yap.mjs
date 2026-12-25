// favicon.png, dokunma.png ve kapak.png dosyalarını sitenin kendi çizimlerinden üretir.
// Çalıştırmak için: node araclar/gorsel-yap.mjs   (kapak için bilgisayarda Chrome kurulu olmalı; başka yerdeyse CHROME ile yolu ver)
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { deflateSync, crc32 } from "node:zlib";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const kok = new URL("../", import.meta.url), oku = (f) => readFileSync(new URL(f, kok), "utf8");
const { ORDEK, RENK } = new Function(oku("piksel/palet.js") + oku("piksel/dunya.js") + oku("piksel/ordek.js") + "return { ORDEK, RENK };")();

// Bitty'nin başı: 24 x 24 piksel. zemin yoksa arka plan saydamdır.
function bas(kat, zemin) {
  const n = 24 * kat, satirlar = Buffer.alloc((n * 4 + 1) * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const sx = 6 + Math.floor(x / kat), sy = Math.floor(y / kat), h = ORDEK[sy][sx], renk = h === "." ? zemin : RENK[h];
    if (renk) satirlar.writeUInt32BE(parseInt(renk.slice(1) + "ff", 16), y * (n * 4 + 1) + 1 + x * 4);
  }
  const parca = (ad, veri) => {
    const g = Buffer.concat([Buffer.from(ad), veri]), b = Buffer.alloc(4), c = Buffer.alloc(4);
    b.writeUInt32BE(veri.length); c.writeUInt32BE(crc32(g));
    return Buffer.concat([b, g, c]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(n, 0); ihdr.writeUInt32BE(n, 4); ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), parca("IHDR", ihdr), parca("IDAT", deflateSync(satirlar, { level: 9 })), parca("IEND", Buffer.alloc(0))]);
}
writeFileSync(new URL("favicon.png", kok), bas(4));
writeFileSync(new URL("dokunma.png", kok), bas(8, RENK.u));

const chrome = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe", gecici = mkdtempSync(join(tmpdir(), "kapak-"));
execFileSync(chrome, ["--headless=new", "--user-data-dir=" + gecici, "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=3000",
  "--screenshot=" + fileURLToPath(new URL("kapak.png", kok)), new URL("araclar/kapak.html", kok).href], { stdio: "ignore" });
rmSync(gecici, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
