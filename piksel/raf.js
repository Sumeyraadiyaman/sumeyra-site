// Bitty'nin odası: raflardaki nesneler, Bitty'nin raftaki tepkileri, öğrenci kartı ve kartpostal çizimleri.

const daire = (g, mx, my, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) g.koy(mx + x, my + y, c); };
const kose = (g, x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(([x, y]) => g.koy(x, y, ".")); // köşeleri yumuşatır
const parca = (g, x0, y0, w, h) => { const p = new Izgara(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) p.koy(x, y, g.al(x0 + x, y0 + y)); return p; };
const TIK = [".......WW", "......WWW", "WW...WWW.", "WWW.WWW..", ".WWWWW...", "..WWW....", "...W....."];

// TermiMind: ekranında çiçek açan terminal. kare: çiçeğin açılma karesi, 0-8.
function terminal(kare = 8) {
  const g = new Izgara(48, 46);
  g.kutu(1, 1, 46, 35, "a"); g.kutu(1, 1, 46, 2, "F"); g.kutu(44, 3, 46, 35, "A"); g.kutu(1, 33, 46, 35, "A"); kose(g, 1, 1, 46, 35);
  g.kutu(4, 4, 42, 31, "K"); g.kutu(5, 5, 41, 30, "d");
  g.damga(8, 9, ["Y...", ".Y..", "..Y.", ".Y..", "Y..."]); g.kutu(14, 13, 18, 13, "Y");
  g.kutu(8, 18, 16, 18, "Z"); g.kutu(8, 21, 13, 21, "S"); g.kutu(8, 24, 17, 24, "Z");
  g.damga(23, 9, ACILMA.mavi[kare].map((s) => s.replaceAll("R", "r")));
  g.kutu(38, 33, 40, 33, "R");
  g.kutu(18, 36, 29, 39, "A"); g.kutu(18, 36, 29, 36, "S");
  g.kutu(9, 40, 38, 44, "a"); g.kutu(9, 40, 38, 40, "F"); g.kutu(9, 43, 38, 44, "A"); kose(g, 9, 40, 38, 44);
  return g.disCizgi("K");
}

// gorev-botu: onay işaretli zarf
function zarf() {
  const g = new Izgara(48, 38);
  g.kutu(1, 5, 46, 36, "x"); g.kutu(1, 34, 46, 36, "u"); g.kutu(44, 5, 46, 36, "u");
  for (let i = 0; i < 18; i++) { g.kutu(1 + i, 36 - i, 2 + i, 36 - i, "h"); g.kutu(45 - i, 36 - i, 46 - i, 36 - i, "h"); }
  for (let y = 5; y <= 23; y++) { const p = Math.round((y - 5) * 1.22); g.kutu(1 + p, y, 46 - p, y, "W"); g.kutu(1 + p, y, 2 + p, y, "S"); g.kutu(45 - p, y, 46 - p, y, "S"); }
  g.disCizgi("K");
  daire(g, 24, 21, 10, "K"); daire(g, 24, 21, 9, "R"); g.kutu(19, 13, 28, 13, "r");
  g.damga(20, 18, TIK);
  return g;
}

// Hava: içinde güneş ve bulut olan telefon
function telefon() {
  const g = new Izgara(30, 46);
  g.kutu(1, 1, 28, 44, "f"); g.kutu(1, 1, 2, 44, "s"); g.kutu(27, 1, 28, 44, "d"); kose(g, 1, 1, 28, 44);
  g.kutu(4, 4, 25, 38, "K"); g.kutu(5, 5, 24, 37, "u");
  daire(g, 16, 14, 5, "c"); g.kutu(13, 11, 15, 12, "y");
  [[16, 6], [8, 14], [24, 14], [10, 8], [22, 8]].forEach(([x, y]) => g.koy(x, y, "Y"));
  g.kutu(7, 20, 18, 23, "W"); g.kutu(9, 18, 15, 20, "W"); g.kutu(11, 17, 13, 17, "W"); g.kutu(7, 23, 18, 23, "x");
  g.kutu(5, 29, 24, 37, "z"); g.kutu(7, 31, 10, 31, "x"); g.kutu(16, 30, 20, 30, "Z");
  for (let x = 5; x <= 24; x++) g.kutu(x, 34 - Math.round(1.4 * Math.sin(x / 4)), x, 37, "G");
  g.kutu(12, 41, 17, 42, "h");
  return g.disCizgi("K");
}

// Kernel Bank: kapağında mikroçip olan kasa
function kasa() {
  const g = new Izgara(48, 46);
  g.kutu(5, 41, 12, 44, "T"); g.kutu(35, 41, 42, 44, "T");
  g.kutu(1, 1, 46, 41, "S"); g.kutu(1, 1, 46, 2, "h"); g.kutu(1, 1, 2, 41, "s"); g.kutu(45, 1, 46, 41, "T"); g.kutu(1, 40, 46, 41, "T"); kose(g, 1, 1, 46, 41);
  g.kutu(5, 5, 42, 37, "K"); g.kutu(6, 6, 41, 36, "s"); g.kutu(6, 6, 41, 6, "h"); g.kutu(6, 35, 41, 36, "S");
  g.kutu(3, 10, 6, 15, "K"); g.kutu(3, 27, 6, 32, "K"); g.kutu(4, 11, 5, 14, "a"); g.kutu(4, 28, 5, 31, "a");
  for (let i = 0; i < 4; i++) { const p = 14 + i * 4; g.kutu(p, 9, p + 1, 33, "Y"); g.kutu(8, p + 1, 32, p + 2, "Y"); }
  g.kutu(11, 12, 29, 30, "K"); g.kutu(12, 13, 28, 29, "d"); g.kutu(12, 13, 28, 13, "T");
  g.kutu(16, 17, 24, 25, "T"); g.damga(18, 18, ["..Y..", ".YYY.", "YYKYY", "YYKYY", ".YYY.", "..Y.."]);
  g.kutu(35, 14, 38, 28, "K"); g.kutu(36, 15, 37, 27, "a"); g.kutu(37, 15, 37, 27, "A");
  return g.disCizgi("K");
}

// Çiçek Tanıyıcı: büyütecin altında ayçiçeği
function aycicegi() {
  const g = new Izgara(32, 36);
  g.kutu(12, 22, 13, 34, "R"); g.damga(5, 26, [".GGG...", "GGGGGG.", ".rrGGGR"]); g.damga(14, 28, ["..GGG", ".GGGG", "Rrrr."]);
  g.disCizgi("K");
  daire(g, 13, 13, 12, "K"); daire(g, 13, 13, 11, "f"); daire(g, 13, 13, 10, "K"); daire(g, 13, 13, 9, "x");
  daire(g, 13, 13, 6, "Y");
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, u = i % 2 ? 6 : 8; g.cizgi(13, 13, Math.round(13 + u * Math.cos(a)), Math.round(13 + u * Math.sin(a)), 1, "c"); [-1, 1].forEach((k) => g.koy(Math.round(13 + 7 * Math.cos(a + k * 0.16)), Math.round(13 + 7 * Math.sin(a + k * 0.16)), "c")); }
  daire(g, 13, 13, 4, "i"); [[11, 11], [13, 13], [15, 11], [11, 15], [15, 15]].forEach(([x, y]) => g.koy(x, y, "K"));
  g.kutu(6, 6, 8, 6, "W"); g.kutu(6, 6, 6, 8, "W");
  g.cizgi(21, 21, 28, 28, 4, "K"); g.cizgi(22, 22, 28, 28, 2, "O");
  return g;
}

// Yüz Tanıma: ekranındaki yüzün yarısı pikselleşen kamera
function kamera() {
  const g = new Izgara(40, 32);
  g.kutu(5, 1, 12, 4, "V"); g.kutu(24, 2, 34, 5, "S");
  g.kutu(1, 5, 38, 30, "S"); g.kutu(1, 5, 38, 6, "s"); g.kutu(1, 28, 38, 30, "T"); kose(g, 1, 5, 38, 30);
  g.disCizgi("K");
  g.kutu(4, 8, 28, 27, "K"); g.kutu(5, 9, 27, 26, "u");
  // yüz: solu normal, sağı 3 piksellik karelerle örtülü
  g.kutu(10, 11, 22, 24, "p"); g.kutu(9, 10, 22, 13, "K"); g.kutu(9, 13, 10, 20, "K"); g.koy(10, 24, "u"); g.kutu(12, 24, 20, 26, "p"); g.kutu(8, 26, 24, 26, "V");
  g.kutu(13, 17, 14, 18, "K"); g.kutu(14, 21, 16, 21, "v");
  [["K", "T", "K"], ["p", "T", "p"], ["T", "p", "o"], ["o", "O", "p"], ["O", "p", "o"], ["p", "V", "O"]].forEach((s, j) => s.forEach((c, i) => g.kutu(17 + i * 3, 9 + j * 3, 19 + i * 3, 11 + j * 3, c)));
  daire(g, 33, 13, 2, "K"); daire(g, 33, 13, 1, "Y"); g.kutu(31, 19, 35, 20, "K"); g.kutu(31, 23, 35, 24, "K");
  return g;
}

// Chatbot: konuşma balonlu robot
function robot() {
  const g = new Izgara(38, 36);
  g.kutu(11, 6, 12, 10, "S"); g.kutu(10, 4, 13, 6, "V");
  g.kutu(3, 11, 20, 23, "a"); g.kutu(3, 11, 20, 11, "F"); g.kutu(19, 11, 20, 23, "A"); kose(g, 3, 11, 20, 23);
  g.kutu(1, 15, 2, 19, "s"); g.kutu(21, 15, 22, 19, "S");
  g.kutu(9, 24, 14, 24, "S"); g.kutu(5, 25, 18, 32, "s"); g.kutu(17, 25, 18, 32, "S"); g.kutu(2, 26, 3, 31, "A"); g.kutu(20, 26, 21, 31, "A");
  g.kutu(6, 33, 9, 34, "S"); g.kutu(14, 33, 17, 34, "S");
  g.disCizgi("K");
  g.kutu(5, 13, 18, 21, "K"); g.kutu(7, 15, 9, 17, "Z"); g.kutu(14, 15, 16, 17, "Z"); g.kutu(9, 19, 14, 19, "Z"); g.koy(8, 18, "Z"); g.koy(15, 18, "Z");
  g.damga(10, 27, CICEK3);
  // balon
  g.kutu(17, 0, 37, 11, "K"); g.kutu(18, 1, 36, 10, "W"); kose(g, 17, 0, 37, 11); g.kutu(23, 11, 26, 11, "W"); g.kutu(22, 12, 25, 12, "K"); g.kutu(23, 12, 24, 12, "W"); g.kutu(22, 13, 23, 13, "K");
  [21, 26, 31].forEach((x) => g.kutu(x, 5, x + 1, 6, "f"));
  return g;
}

// Flappy Bird: pembe kuş. kanatYukari: uçarken kanadın ikinci karesi
function kus(kanatYukari) {
  const g = new Izgara(34, 28);
  daire(g, 16, 13, 11, "q"); g.kutu(3, 9, 8, 13, "q"); g.kutu(1, 7, 5, 10, "Q"); g.kutu(1, 11, 5, 13, "q");
  for (let y = 17; y <= 24; y++) for (let x = 5; x <= 27; x++) if (g.al(x, y) === "q") g.koy(x, y, y > 20 ? "Q" : "q");
  g.kutu(16, 17, 23, 20, "p"); g.kutu(12, 3, 18, 4, "p");
  g.kutu(25, 13, 32, 15, "t"); g.kutu(25, 16, 30, 17, "i");
  g.kutu(12, 25, 13, 26, "t"); g.kutu(18, 25, 19, 26, "t");
  g.disCizgi("K");
  daire(g, 21, 9, 4, "K"); daire(g, 21, 9, 3, "W"); g.kutu(22, 8, 23, 10, "K");
  const k = [".KKKKKKK..", "KpppppppK.", "KppppppppK", ".KpppppqK.", "..KKqqqK..", "....KKK..."];
  g.damga(4, kanatYukari ? 7 : 12, kanatYukari ? k.reverse() : k);
  return g;
}

const rafKupasi = () => parca(kupa(false), 0, 39, 36, 28);

// Minik şemsiyeyle duran Bitty. kare: 0 kapalı, 1 yarı açık, 2 açık. Bitty 12. satırdan başlar.
const SEMSIYE_PAY = 12;
function semsiyeli(kare) {
  const g = new Izgara(48, 40 + SEMSIYE_PAY), m = 31;
  if (kare === 0) { g.kutu(m - 1, 6, m + 1, 14, "V"); g.kutu(m + 1, 6, m + 1, 14, "v"); }
  else (kare === 1 ? [2, 4, 6, 7, 8, 8] : [3, 7, 10, 12, 13, 13]).forEach((yari, y) => {
    for (let k = -yari; k <= yari; k++) if (y < 5 || Math.abs(k) % 5 !== 2) g.koy(m + k, y + 3, Math.abs(k) < yari / 3 ? "b" : k > 0 ? "v" : "V");
  });
  g.koy(m, 2, "V"); g.disCizgi("K");
  g.kutu(m, kare ? 9 : 15, m, 25, "K");
  g.bas(0, SEMSIYE_PAY, kanat(0));
  return g;
}
const PARA = ["..KKK..", ".KYYyK.", "KYYOYyK", "KYYOYYK", "KYYOYYK", ".KYYYK.", "..KKK.."];
const PARA_YAN = ["...K...", "..KyK..", "..KYK..", "..KYK..", "..KYK..", "..KYK..", "...K..."];

// Bitty'yi örten bulut. boy: 0 küçük, 1 büyük
function pofBulutu(boy) {
  const g = new Izgara(48, 44);
  (boy ? [[13, 28, 10], [24, 16, 11], [35, 28, 10], [24, 31, 11], [14, 17, 7], [35, 17, 7]] : [[17, 31, 6], [28, 27, 7], [35, 33, 5], [24, 34, 6]]).forEach(([x, y, r]) => daire(g, x, y, r, "W"));
  g.p = g.p.map((r, k) => (r === "W" && [g.al(k % 48, ((k / 48) | 0) + 2)].includes(".") ? "u" : r));
  return g.disCizgi("s");
}

// Öğrenci kartındaki vesikalık
function portre() {
  const g = new Izgara(30, 30);
  g.kutu(0, 0, 29, 29, "u"); g.bas(0, 3, parca(ordekKopya(), 4, 0, 28, 27));
  return g;
}

// Üstünde "CV" yazan dosya: köşesi kıvrık bir kâğıt
function cvDosyasi() {
  const g = new Izgara(30, 36);
  g.kutu(1, 1, 28, 34, "W"); g.kutu(27, 9, 28, 34, "a"); g.kutu(1, 33, 28, 34, "a");
  for (let i = 0; i < 8; i++) { g.kutu(21 + i, 1, 28, 1 + i, "."); }
  for (let i = 0; i < 8; i++) g.kutu(21, 1 + i, 20 + i, 1 + i, "h");
  g.disCizgi("K");
  for (let i = 0; i < 8; i++) g.koy(20, 1 + i, "K"); g.kutu(20, 9, 28, 9, "K");
  g.damga(5, 12, [".ffff...ff..ff", "ffffff..ff..ff", "ff..ff..ff..ff", "ff......ff..ff", "ff......ff..ff", "ff..ff..ff..ff", "ffffff...ffff.", ".ffff.....ff.."]);
  g.kutu(5, 23, 23, 23, "A"); g.kutu(5, 26, 23, 26, "A"); g.kutu(5, 29, 16, 29, "A");
  return g;
}

// Kartpostalın resmi: deniz, güneş, çimen ve Bitty
function kartResmi() {
  const g = new Izgara(66, 58), yer = 46;
  g.kutu(0, 0, 65, 57, "u"); daire(g, 53, 10, 7, "Y"); daire(g, 53, 10, 6, "c"); bulut(g, 6, 5, 0.6, "W", "x");
  g.bas(0, 0, deniz(66, 58, yer)); g.bas(0, 0, cimen(66, 58, yer));
  g.damga(54, 38, MAVI_CICEK); g.damga(46, 45, LALE); g.bas(6, 15, ordekKopya(), true);
  return g;
}
function pul() {
  const g = new Izgara(19, 23);
  g.kutu(0, 0, 18, 22, "W");
  for (let i = 1; i < 19; i += 4) { g.kutu(i, 0, i + 1, 0, "."); g.kutu(i, 22, i + 1, 22, "."); }
  for (let i = 1; i < 23; i += 4) { g.kutu(0, i, 0, i + 1, "."); g.kutu(18, i, 18, i + 1, "."); }
  g.kutu(2, 2, 16, 20, "s"); g.kutu(3, 3, 15, 19, "u"); g.damga(5, 5, MAVI_CICEK);
  return g;
}

// Çimenin altındaki toprak kesiti: üstü sahneyle birleşir, altı odanın tavanı olur.
function toprak(w) {
  const g = new Izgara(w, 22);
  for (let x = 0; x < w; x++) {
    const c = 4 + Math.round(1.5 * Math.sin(x / 7) + Math.sin(x / 3)), t = 15 + Math.round(1.5 * Math.sin(x / 17) + Math.sin(x / 5));
    g.kutu(x, 0, x, t, "O"); g.kutu(x, 0, x, c, "G"); g.koy(x, c, "r"); g.koy(x, c + 1, "R"); g.koy(x, t, "K");
  }
  for (let x = 9, i = 0; x < w; x += 23 + (i % 3) * 7, i++) g.damga(x, 9 + (i % 2) * 2, i % 3 ? ["ooo", ".o."] : [".aa.", "aaaA", ".AA."]);
  return g;
}

const RAF_CIZIMLERI = { terminal, zarf, telefon, kasa, aycicegi, kamera, robot, kus, kupa: rafKupasi, portre, cv: cvDosyasi, kartResmi, pul };
