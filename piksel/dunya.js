// Çiçekler, atölye binası, bulutlar, deniz ve çimen. Hepsi palet.js renkleriyle çizilir.

const CICEK3 = [".f.", "fFf", ".f."];

// Sahnede sabit duran çiçekler. Yürürken açanlar acilma.js dosyasındadır.
const MAVI_CICEK = ["...fff...", "..fZZZf..", ".ffZZZff.", "fZZfZfZZf", "fZZZYZZZf", "fZZfYfZZf", ".ffZfZff.", ".fZZfZZf.", "..ff.ff..", "....R.GG.", ".GG.RRG..", "..GRR....", "....R...."];
const LALE = [".......", ".V.V.V.", ".VVVVV.", ".VVVVv.", ".VVVVv.", "..VVv..", "...R...", "G..R..G", "GG.R.GG", ".GGRGG.", "...R..."];
const PAPATYA = ["...b...", ".b.b.b.", "..bYb..", ".bYYYb.", "..bYb..", ".b.b.b.", "...R...", ".G.R...", "..GR.G.", "...RG..", "...R..."];
const BALCICEK = [".YY.YY.", ".YYYYY.", "..YOY..", ".YYYYY.", ".YY.YY.", "...R...", "...R.G.", ".G.RG..", "..GR..."];
const SIFIR = [".KKK.", "K...K", "K...K", "K...K", "K...K", "K...K", ".KKK."];
const BIR = ["..K..", ".KK..", "..K..", "..K..", "..K..", "..K..", ".KKK."];

const dikdortgen = (satirlar) => { const g = new Izgara(satirlar[0].length, satirlar.length); g.damga(0, 0, satirlar); return g; };

// TermiMind atölyesi: şalın mavisinde çatı, penceresinde komut satırı yanan bir yapı.
function atolye() {
  const g = new Izgara(116, 92), Y = 91;
  // duvar: krem tahtalar
  g.kutu(10, 38, 105, Y, "b");
  for (let y = 45; y < Y; y += 8) g.kutu(10, y, 105, y, "o");
  for (let y = 38, i = 0; y < Y; y += 8, i++) for (let x = 20 + (i % 2) * 14; x < 105; x += 28) g.kutu(x, y, x, y + 6, "o");
  g.kutu(100, 38, 105, Y, "o"); g.kutu(10, 38, 105, 40, "O"); g.kutu(10, Y - 4, 105, Y, "A"); g.kutu(10, Y - 4, 105, Y - 4, "a");
  // baca
  g.kutu(82, 4, 92, 24, "a"); g.kutu(90, 4, 92, 24, "A"); g.kutu(80, 2, 94, 6, "A"); g.kutu(80, 2, 94, 3, "a");
  // çatı: kaydırmalı kiremit sıraları
  for (let y = 12; y < 38; y++) {
    const s = Math.floor((y - 12) / 5), pay = Math.round((37 - y) * 0.9), x0 = 3 + pay, x1 = 112 - pay;
    for (let x = x0; x <= x1; x++) {
      const alt = (y - 12) % 5 === 4, ara = (x + s * 5) % 10 === 0;
      g.koy(x, y, alt || ara ? "T" : (y - 12) % 5 === 0 ? "s" : "S");
    }
  }
  g.kutu(24, 10, 91, 12, "h"); g.kutu(2, 37, 113, 39, "T");
  // tabela
  g.kutu(33, 28, 33, 45, "K"); g.kutu(74, 28, 74, 45, "K");
  g.kutu(26, 42, 81, 54, "K"); g.kutu(27, 43, 80, 53, "O"); g.kutu(27, 43, 80, 43, "o");
  yaz(g, "TermiMind", 30, 45, "K");
  // pencere: içeride açık bir terminal
  g.kutu(16, 58, 57, 80, "K"); g.kutu(17, 59, 56, 79, "W"); g.kutu(19, 61, 54, 77, "d");
  g.damga(23, 65, ["Y....", ".Y...", "..Y..", "...Y.", "..Y..", ".Y...", "Y...."]);
  g.kutu(31, 71, 36, 72, "Y");
  g.kutu(41, 65, 50, 65, "Z"); g.kutu(41, 68, 47, 68, "Z"); g.kutu(41, 71, 49, 71, "h");
  // pencere önü saksısı
  g.kutu(14, 81, 59, 85, "K"); g.kutu(15, 82, 58, 84, "O");
  for (let i = 0; i < 6; i++) { g.kutu(17 + i * 7, 80, 21 + i * 7, 81, "R"); g.damga(18 + i * 7, 77, i % 2 ? CICEK3 : [".V.", "VYV", ".V."]); }
  // kapı
  g.kutu(67, 56, 91, Y, "K"); g.kutu(68, 57, 90, Y, "W"); g.kutu(70, 59, 88, Y, "V"); g.kutu(86, 59, 88, Y, "v");
  g.kutu(73, 62, 83, 71, "K"); g.kutu(74, 63, 82, 70, "Z"); g.kutu(78, 63, 78, 70, "K"); g.kutu(74, 63, 75, 64, "x");
  g.kutu(73, 76, 83, 76, "v"); g.kutu(73, 81, 83, 81, "v"); g.kutu(84, 74, 85, 76, "Y");
  // kapı feneri
  g.kutu(95, 58, 99, 65, "K"); g.kutu(96, 60, 98, 64, "Y"); g.kutu(97, 56, 97, 57, "K");
  return g.disCizgi("K");
}

// Tabeladaki yazı için 5 piksellik küçük harfler (yalnızca gerekenler).
const KUCUK = {
  T: ["###", ".#.", ".#.", ".#.", ".#.", ".#.", ".#."], e: ["....", "....", ".##.", "#..#", "####", "#...", ".###"],
  r: ["...", "...", "#.#", "##.", "#..", "#..", "#.."], m: [".....", ".....", "####.", "#.#.#", "#.#.#", "#.#.#", "#.#.#"],
  i: ["#", ".", "#", "#", "#", "#", "#"], M: ["#...#", "##.##", "#.#.#", "#...#", "#...#", "#...#", "#...#"],
  n: ["....", "....", "###.", "#..#", "#..#", "#..#", "#..#"], d: ["...#", "...#", ".###", "#..#", "#..#", "#..#", ".###"],
};
function yaz(g, metin, x, y, c) {
  for (const ch of metin) { const h = KUCUK[ch]; h.forEach((r, j) => [...r].forEach((p, i) => p === "#" && g.koy(x + i, y + j, c))); x += h[0].length + 2; }
}

// Basamaklı piksel bulut: üst üste binen yumuşak yığınlar.
function bulut(g, x, y, k, ust, alt) {
  [[0, 6, 40, 9], [5, 3, 34, 9], [10, 0, 22, 9], [24, 1, 31, 9], [3, 9, 37, 10]].forEach(([a, b, c, d]) =>
    g.kutu(x + Math.round(a * k), y + Math.round(b * k), x + Math.round(c * k), y + Math.round(d * k), ust));
  g.kutu(x + Math.round(4 * k), y + Math.round(8 * k), x + Math.round(36 * k), y + Math.round(10 * k), alt);
}

// Sahne dört katmandır; uzaktaki katman, ördek yürüdükçe yakındakinden yavaş kayar.
// yasak: adın ve yazıların kapladığı alanlar [x0, y0, x1, y1]. Bulutlar bunlara değmez.

// 1. Gökyüzü ve yakın bulutlar: hiç kaymaz, bu yüzden bulutlar yazının arkasına giremez.
function gokyuzu(w, h, bulutBas, yasak = []) {
  const g = new Izgara(w, h), k = 1.25;
  const bosta = (x, y) => !yasak.some(([a, b, c, d]) => x - 5 < c && x + 40 * k + 5 > a && y - 4 < d && y + 10 * k + 4 > b);
  g.bulutlar = [];
  g.kutu(0, 0, w, h, "u");
  for (let x = bulutBas, i = 0; x < w; x += 96, i++) {
    // Yer doluysa önce biraz aşağıyı, sonra biraz sağı dener; hiç yer yoksa o bulut çizilmez.
    let yer = null;
    for (let dx = 0; dx <= 44 && !yer; dx += 4) for (const y of [26 + (i % 3) * 9, 35, 44, 48]) if (!yer && bosta(x + dx, y)) yer = [x + dx, y];
    if (yer) { bulut(g, yer[0], yer[1], k, "W", "x"); g.bulutlar.push([yer[0], yer[1], yer[0] + 50, yer[1] + 13]); }
  }
  return g;
}

// 2. Ufuktaki bulutlar: kaydıkları için, yazıyla aynı yükseklikteyse hiç çizilmez.
function ufukBulutlari(w, h, zemin, yasak = []) {
  const g = new Izgara(w, h);
  g.bulutlar = [];
  for (let x = -20, i = 0; x < w; x += 62, i++) {
    const y = zemin - 41 - (i % 2) * 4;
    if (yasak.some(([, b, , d]) => y - 2 < d && y + 12 > b)) continue;
    bulut(g, x + 8, y, 1, "x", "u"); g.bulutlar.push([x + 8, y, x + 48, y + 10]);
  }
  return g;
}

// 3. Deniz
function deniz(w, h, zemin) {
  const g = new Izgara(w, h), ufuk = zemin - 26;
  g.kutu(0, ufuk, w, zemin + 4, "z"); g.kutu(0, ufuk, w, ufuk, "Z");
  for (let y = ufuk + 3, i = 0; y < zemin; y += 4, i++) for (let x = (i * 17) % 23; x < w; x += 23 + i * 3) g.kutu(x, y, x + 4 + i * 2, y, i % 2 ? "x" : "Z");
  return g;
}

// 4. Çimen: tepesi hafifçe dalgalanır
function cimen(w, h, zemin) {
  const g = new Izgara(w, h);
  for (let x = 0; x < w; x++) {
    const t = zemin - Math.round(2 * Math.sin(x / 21) + 1.5 * Math.sin(x / 9));
    g.kutu(x, t, x, h, "G"); g.koy(x, t, "R"); g.koy(x, t + 1, "r");
  }
  for (let y = zemin + 7, i = 0; y < h; y += 6, i++) for (let x = (i * 29) % 37; x < w; x += 37) g.damga(x, y, ["r...r", ".r.r.", "..r.."]);
  return g;
}
