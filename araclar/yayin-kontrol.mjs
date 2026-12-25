// Yayından önce çalıştır: node araclar/yayin-kontrol.mjs
// CV yerinde mi, yayına gidiyor mu, içinde telefon numarası var mı? Sorun varsa uyarır ve 1 koduyla biter.
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { inflateSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const AD = "sumeyra-adiyaman-cv.pdf", kok = new URL("../", import.meta.url);
const yol = process.argv[2] || fileURLToPath(new URL(AD, kok)); // denemek için başka bir PDF verilebilir
const uyarilar = [];

// Telefona benzeyen: +90, 0 ya da 5 ile başlayan, arasında boşluk, nokta, tire, parantez olabilen numaralar
const TELEFON = /(?<![\d.])(?:(?:\+|00)\d{1,3}[\s().-]*(?:\d[\s().-]*){7,12}|0?[\s(]*[2-5]\d{2}[\s().-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2})(?!\d)/g;

function pdfMetni() {
  for (const p of ["pdftotext", "C:/Program Files/Git/mingw64/bin/pdftotext.exe"]) {
    try { return execFileSync(p, ["-enc", "UTF-8", yol, "-"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch { /* sıradakini dene */ }
  }
  return "";
}
// Bağlantılar (tel:) ve belge bilgileri sayfada görünmez; sıkıştırılmış bölümler de açılıp aranır.
function gizliBolumler(veri) {
  const ham = veri.toString("latin1");
  let hepsi = ham;
  for (const m of ham.matchAll(/stream\r?\n/g)) {
    const bas = m.index + m[0].length, son = ham.indexOf("endstream", bas);
    try { hepsi += "\n" + inflateSync(veri.subarray(bas, son)).toString("latin1"); } catch { /* yazı değil */ }
  }
  return hepsi;
}

if (!existsSync(yol)) uyarilar.push(AD + " bulunamadı.");
else {
  const veri = readFileSync(yol), metin = pdfMetni();
  if (veri.subarray(0, 5).toString() !== "%PDF-") uyarilar.push("Dosya PDF değil.");
  else if (metin.trim().length < 50) uyarilar.push("PDF'in yazısı okunamadı; telefon numarası var mı, gözle kontrol et.");
  const numaralar = metin.match(TELEFON) || [];
  // Numaranın kendisi ekrana yazılmaz, yalnızca sayısı
  if (numaralar.length) uyarilar.push("PDF'te telefona benzeyen " + numaralar.length + " numara var.");
  if (/tel:|wa\.me\//i.test(gizliBolumler(veri))) uyarilar.push("PDF'te telefon bağlantısı var.");
}
if (readFileSync(new URL(".vercelignore", kok), "utf8").split(/\r?\n/).some((s) => s && !s.startsWith("#") && /pdf|sumeyra/i.test(s))) uyarilar.push(".vercelignore CV'yi engelliyor olabilir.");
if (!readFileSync(new URL("index.html", kok), "utf8").includes('href="' + AD + '"')) uyarilar.push("index.html içinde CV bağlantısı yok.");

if (uyarilar.length) { console.log("YAYINLAMA!\n- " + uyarilar.join("\n- ")); process.exit(1); }
console.log("CV hazır: dosya var, yayına gidecek, telefon numarası bulunmadı.");
