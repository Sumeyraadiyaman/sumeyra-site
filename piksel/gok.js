// Gökyüzünün hareketli parçaları: güneş, bulutlar, rüzgâr tulumu ve rüzgârölçer çizimleri.

// Yumuşak belirme: bulut piksel piksel dolar. s: 0 (yok) - 8 (tam).
const DOKU = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function seyrelt(g, s) { g.p = g.p.map((c, i) => (DOKU[(((i / g.w) | 0) % 4) * 4 + (i % g.w) % 4] < s * 2 ? c : ".")); return g; }

function bulutParcasi(k, ust, alt, s) {
  const g = new Izgara(Math.round(40 * k) + 1, Math.round(10 * k) + 1);
  bulut(g, 0, 0, k, ust, alt);
  return seyrelt(g, s);
}

// Güneşi örtecek kadar büyük bulut kümesi; orta noktası (28, 18).
function bulutKumesi(ust, alt, s) {
  const g = new Izgara(58, 38);
  [[17, 0, 37, 8], [9, 3, 25, 12], [30, 4, 48, 14], [3, 9, 54, 28], [0, 14, 57, 25], [7, 27, 50, 33], [15, 32, 43, 37]].forEach((a) => g.kutu(...a, ust));
  [[3, 24, 54, 25], [7, 26, 54, 28], [7, 29, 50, 33], [15, 34, 43, 37]].forEach((a) => g.kutu(...a, alt));
  return seyrelt(g, s);
}

// Menüden uzağa giderken ekranı kaplayıp geçen bulut. İki yanı yumuşak yığınlarla biter;
// yığınların girintisi PERDE_PAY'dan küçüktür, bu yüzden ortadayken ekranda açık yer kalmaz.
const PERDE_PAY = 40;
function bulutPerdesi(w, h) {
  const c = document.createElement("canvas"), en = w + PERDE_PAY * 2, ctx = c.getContext("2d");
  c.width = en; c.height = h;
  ctx.fillStyle = RENK.W;
  for (let ust = -8, i = 0; ust < h; i++) {
    const r = [17, 25, 14, 21][i % 4], girinti = [6, 0, 10, 3][i % 4];
    for (let y = 0; y <= r * 2; y++) { const d = girinti + r - Math.floor(Math.sqrt(r * r - (y - r) ** 2)); ctx.fillRect(d, ust + y, en - d * 2, 1); }
    ust += r * 2 - 6;
  }
  // içindeki yığınların açık mavi gölgeleri
  ctx.fillStyle = RENK.x;
  for (let y = 18, i = 0; y < h; y += 34, i++) for (let x = 52 + (i % 2) * 44; x < en - 50; x += 88) {
    for (let a = -20; a <= 20; a++) ctx.fillRect(x + a, y + Math.round(Math.sqrt(400 - a * a) * 0.5), 1, 4);
  }
  return c;
}

// Güneş: 37x37, orta noktası (18, 18). isin 0-1: ışınların iki sakin karesi.
function gunesCiz(isin) {
  const g = new Izgara(37, 37), c = 18;
  for (let y = -10; y <= 10; y++) for (let x = -10; x <= 10; x++) if (x * x + y * y <= 104) g.koy(c + x, c + y, x * x + y * y > 72 ? "Y" : x + y < -2 ? "y" : "c");
  const a = 13 + isin, b = 16 + isin;
  g.kutu(c, c - b, c + 1, c - a, "Y"); g.kutu(c, c + a, c + 1, c + b, "Y");
  g.kutu(c - b, c, c - a, c + 1, "Y"); g.kutu(c + a, c, c + b, c + 1, "Y");
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([p, q]) => { for (let i = 11 - isin; i < 14 - isin; i++) g.kutu(c + p * i, c + q * i, c + p * i + 1, c + q * i, "Y"); });
  return g;
}

// Rüzgâr tulumu. Direğe bağlı ilk 3 sütun sabittir; dalga kare ilerledikçe uca doğru gider.
// sarkma: 0 dümdüz, büyüdükçe sarkar. guc: dalganın boyu.
const TULUM = { x: 42, y: 20, w: 19, h: 28 }; // tepe çizimindeki yeri
function tulum(kare, sarkma, guc) {
  const g = new Izgara(TULUM.w, TULUM.h), n = Math.round(15 / Math.hypot(1, sarkma / 3));
  for (let c = 0; c < n; c++) {
    const uc = Math.max(0, c - 2) / (n - 3), dalga = uc * (0.7 + guc * 0.9) * Math.sin(2 * Math.PI * (c / 12 - kare / 4));
    const y = 3 + Math.round((Math.max(0, c - 2) * sarkma) / 3 + dalga), boy = 5 - Math.round(uc * 2);
    g.kutu(1 + c, y, 1 + c, y + boy, Math.floor((c * 5) / n) % 2 ? "W" : "V");
  }
  return g.disCizgi("K");
}

// Rüzgârölçer: dört kepçe direğin çevresinde döner. Arkadakiler koyu ve yukarıda, öndekiler parlak ve aşağıdadır.
function olcer(kare) {
  const g = new Izgara(19, 7), m = 9;
  const kol = [0, 1, 2, 3].map((i) => { const a = ((i * 4 + kare) * Math.PI) / 8; return { x: Math.round(7 * Math.cos(a)), on: Math.round(Math.sin(a)) }; });
  g.kutu(m + Math.min(...kol.map((k) => k.x)), 3, m + Math.max(...kol.map((k) => k.x)), 3, "K");
  kol.sort((a, b) => a.on - b.on).forEach(({ x, on }) => { g.kutu(m + x - 1, 2 + on, m + x + 1, 4 + on, on < 0 ? "v" : "V"); });
  g.kutu(m - 1, 2, m + 1, 4, "Y");
  return g.disCizgi("K");
}
