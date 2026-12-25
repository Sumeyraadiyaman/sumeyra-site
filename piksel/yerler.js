// Görev Botu postanesi, Hava tepesi, Kernel Bank ve kupa. Atölye gibi 92 satır yüksekliğinde, aynı renklerle çizilir.

Object.assign(KUCUK, {
  g: ["....", "....", ".###", "#..#", "#..#", "#..#", ".###", "...#", "###."],
  G: [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".###."],
  o: ["....", "....", ".##.", "#..#", "#..#", "#..#", ".##."],
  ö: ["#..#", "....", ".##.", "#..#", "#..#", "#..#", ".##."],
  v: [".....", ".....", "#...#", "#...#", ".#.#.", ".#.#.", "..#.."],
  b: ["#...", "#...", "###.", "#..#", "#..#", "#..#", "###."],
  t: [".#.", ".#.", "###", ".#.", ".#.", ".#.", ".##"],
  u: ["....", "....", "#..#", "#..#", "#..#", "#..#", ".###"],
  a: ["....", "....", ".##.", "...#", ".###", "#..#", ".###"],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  l: ["#", "#", "#", "#", "#", "#", "#"],
  k: ["#...", "#...", "#..#", "#.#.", "##..", "#.#.", "#..#"],
  " ": ["..", "..", "..", "..", "..", "..", ".."],
});

// Postane: üçgen çatılı, alınlığında zarf olan bir yapı. Yanında posta kutusu ve görev panosu var.
function postane() {
  const g = new Izgara(120, 92), Y = 91;
  // duvar: açık mavi dikey tahtalar
  g.kutu(20, 42, 100, Y, "x");
  for (let x = 28; x < 96; x += 8) g.kutu(x, 42, x, Y, "u");
  g.kutu(96, 42, 100, Y, "u");
  g.kutu(20, Y - 4, 100, Y, "A"); g.kutu(20, Y - 4, 100, Y - 4, "a");
  // çatı: iki yana inen yeşil kiremit, ortası alınlık
  for (let y = 11; y <= 42; y++) {
    const dis = Math.round((y - 11) * 1.42) + 3, ic = dis - 11;
    for (let i = -dis; i <= dis; i++) {
      if (Math.abs(i) <= ic && y < 41) g.koy(60 + i, y, Math.abs(i) > ic - 1 ? "u" : "x");
      else g.koy(60 + i, y, Math.abs(i) >= dis - 1 ? "r" : (y % 5 === 0 || Math.abs(i) === ic + 1) ? "T" : "R");
    }
  }
  g.kutu(12, 41, 108, 43, "T"); g.kutu(12, 41, 108, 41, "R");
  // alınlıktaki zarf, mührü şaldaki mavi çiçek
  g.kutu(47, 26, 73, 39, "K"); g.kutu(48, 27, 72, 38, "W");
  for (let i = 0; i <= 7; i++) { g.kutu(48 + i, 27 + i, 49 + i, 27 + i, "A"); g.kutu(71 - i, 27 + i, 72 - i, 27 + i, "A"); }
  g.kutu(58, 32, 62, 36, "W"); g.damga(59, 33, CICEK3);
  // çatının tepesinde kâğıttan uçak
  g.kutu(60, 6, 60, 11, "K");
  g.damga(55, 0, ["WWW........", ".WWWWWW....", "..WWWWWWWWW", "..AAAAAAW..", "..aaaA.....", "..aA......."]);
  // tabela
  g.kutu(38, 42, 38, 46, "K"); g.kutu(82, 42, 82, 46, "K");
  g.kutu(29, 45, 92, 57, "K"); g.kutu(30, 46, 91, 56, "O"); g.kutu(30, 46, 91, 46, "o");
  yaz(g, "Görev Botu", 32, 47, "K");
  // pencere: içeride mektup gözleri
  g.kutu(26, 61, 59, 81, "K"); g.kutu(27, 62, 58, 80, "W"); g.kutu(29, 64, 56, 78, "d");
  [38, 47].forEach((x) => g.kutu(x, 64, x, 78, "O")); g.kutu(29, 71, 56, 71, "O");
  [[30, 68, "b"], [31, 66, "Y"], [40, 67, "W"], [49, 68, "Z"], [50, 66, "b"], [30, 75, "Z"], [40, 75, "Y"], [41, 73, "b"], [49, 75, "V"]]
    .forEach(([x, y, c]) => { g.kutu(x, y, x + 5, y + 2, c); g.koy(x + 2, y + 1, "K"); });
  // tezgâh ve üstündeki paketler
  g.kutu(24, 82, 61, 85, "K"); g.kutu(25, 83, 60, 84, "O");
  g.kutu(30, 75, 39, 81, "K"); g.kutu(31, 76, 38, 81, "O"); g.kutu(34, 76, 35, 81, "V"); g.kutu(31, 76, 33, 76, "o");
  g.kutu(41, 78, 47, 81, "K"); g.kutu(42, 79, 46, 81, "o"); g.kutu(44, 79, 44, 81, "f");
  // kapı ve mektup ağzı
  g.kutu(64, 60, 86, Y, "K"); g.kutu(65, 61, 85, Y, "W"); g.kutu(67, 63, 83, Y, "f"); g.kutu(81, 63, 83, Y, "d");
  g.kutu(70, 66, 78, 74, "K"); g.kutu(71, 67, 77, 73, "Z"); g.kutu(74, 67, 74, 73, "K"); g.kutu(71, 67, 72, 68, "x");
  g.kutu(70, 78, 78, 80, "Y"); g.kutu(71, 79, 77, 79, "K"); g.kutu(70, 85, 78, 85, "d"); g.kutu(79, 77, 80, 78, "Y");
  // kapı lambası
  g.kutu(90, 62, 94, 69, "K"); g.kutu(91, 64, 93, 68, "Y"); g.kutu(92, 60, 92, 61, "K");
  // kırmızı posta kutusu
  g.kutu(7, 78, 9, Y, "A"); g.kutu(9, 78, 9, Y, "S");
  g.kutu(2, 64, 14, 78, "V"); g.kutu(3, 62, 13, 63, "V"); g.kutu(12, 64, 14, 78, "v"); g.kutu(4, 63, 8, 63, "W");
  g.kutu(4, 67, 11, 67, "K"); g.kutu(5, 71, 10, 74, "b"); g.koy(7, 72, "f"); g.koy(8, 72, "f");
  // görev panosu: yapılanlar işaretli
  g.kutu(105, 78, 106, Y, "O"); g.kutu(115, 78, 116, Y, "O");
  g.kutu(103, 60, 118, 78, "O"); g.kutu(104, 61, 117, 77, "b");
  [63, 68, 73].forEach((y, i) => {
    g.damga(105, y, i < 2 ? ["..R", "R.R", ".R."] : ["AAA", "A.A", "AAA"]);
    g.kutu(110, y + 1, 115 - i, y + 1, "S");
  });
  return g.disCizgi("K");
}

// Kernel Bank: krem sütunlu, girişi yuvarlak kasa kapısı olan küçük banka. Çatısında mikroçip durur.
function banka() {
  const g = new Izgara(112, 92), Y = 91, m = 56;
  const daire = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) g.koy(cx + x, cy + y, c); };
  // arka duvar: mavi gri taş
  g.kutu(10, 48, 102, 84, "h");
  for (let y = 54, i = 0; y < 85; y += 6, i++) { g.kutu(10, y, 102, y, "s"); for (let x = 16 + (i % 2) * 7; x < 102; x += 14) g.kutu(x, y - 5, x, y, "s"); }
  // çatı: basık üçgen alınlık
  for (let y = 17; y <= 34; y++) {
    const dis = Math.round((y - 17) * 2.6) + 7;
    g.kutu(m - dis, y, m + dis, y, "T");
    if (y < 33 && dis > 14) g.kutu(m - dis + 10, y, m + dis - 10, y, "b");
    if (y > 21 && y < 33 && dis > 14) { g.koy(m - dis + 10, y, "o"); g.koy(m + dis - 10, y, "o"); }
    g.kutu(m - dis, y, m - dis + 2, y, "S");
  }
  // alınlıkta mavi çiçekli madalyon
  daire(m, 28, 4, "O"); daire(m, 28, 3, "W"); g.damga(m - 1, 27, CICEK3);
  // çatının tepesindeki mikroçip: altın bacaklar, koyu gövde, parlayan çekirdek
  [3, 7, 11].forEach((i) => { g.kutu(m - 10, i, m + 10, i + 1, "Y"); g.kutu(m - 5 + (i - 3), 0, m - 4 + (i - 3), 16, "Y"); });
  g.kutu(m - 7, 2, m + 7, 14, "K"); g.kutu(m - 6, 3, m + 6, 13, "f"); g.kutu(m - 6, 3, m + 6, 3, "S");
  g.kutu(m - 3, 5, m + 3, 11, "K"); g.kutu(m - 2, 6, m + 2, 10, "Z"); g.kutu(m - 2, 6, m - 1, 7, "x"); g.koy(m - 5, 4, "W");
  // saçak ve tabela
  g.kutu(4, 34, 108, 36, "O"); g.kutu(4, 34, 108, 34, "o"); g.kutu(8, 37, 104, 47, "b"); g.kutu(6, 47, 106, 49, "O"); g.kutu(6, 47, 106, 47, "o");
  g.kutu(21, 36, 91, 48, "K"); g.kutu(22, 37, 90, 47, "O"); g.kutu(22, 37, 90, 37, "o");
  yaz(g, "Kernel Bank", 26, 39, "K");
  // sütun aralarındaki pencereler: solda çiçek, sağda bozuk paralar
  [21, 82].forEach((x) => { g.kutu(x, 57, x + 9, 76, "K"); g.kutu(x + 1, 58, x + 8, 75, "d"); g.kutu(x + 1, 58, x + 8, 59, "W"); g.kutu(x - 1, 77, x + 10, 78, "O"); });
  g.kutu(24, 72, 27, 75, "V"); g.kutu(25, 67, 25, 71, "R"); g.koy(26, 70, "G"); g.damga(24, 65, CICEK3);
  [[83, 71], [83, 73], [83, 75], [87, 73], [87, 75]].forEach(([x, y]) => { g.kutu(x, y, x + 3, y, "Y"); g.koy(x, y, "y"); });
  // kasa kapısı: çelik halka, perçinler ve dümen
  daire(m, 70, 16, "K"); daire(m, 70, 15, "S"); daire(m, 70, 13, "a"); daire(m, 70, 11, "K"); daire(m, 70, 10, "A");
  for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) if (i + j < -5 && i * i + j * j <= 72) g.koy(m + i, 70 + j, "a");
  for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i + Math.PI / 8; g.koy(Math.round(m + 12 * Math.cos(a)), Math.round(70 + 12 * Math.sin(a)), "T"); }
  g.kutu(m - 7, 70, m + 7, 70, "K"); g.kutu(m, 63, m, 77, "K");
  for (let i = -5; i <= 5; i++) { g.koy(m + i, 70 + i, "K"); g.koy(m + i, 70 - i, "K"); }
  daire(m, 70, 3, "K"); daire(m, 70, 2, "Y"); g.koy(m - 1, 69, "y");
  g.kutu(m + 14, 62, m + 16, 65, "T"); g.kutu(m + 14, 75, m + 16, 78, "T");
  // sütunlar
  [11, 32, 73, 94].forEach((x) => {
    g.kutu(x - 1, 50, x + 8, 52, "b"); g.kutu(x - 1, 52, x + 8, 52, "O");
    g.kutu(x, 53, x + 7, 82, "b"); g.kutu(x, 53, x, 82, "W"); g.kutu(x + 3, 53, x + 3, 82, "o"); g.kutu(x + 6, 53, x + 7, 82, "o"); g.kutu(x + 7, 53, x + 7, 82, "O");
    g.kutu(x - 1, 82, x + 8, 84, "b"); g.kutu(x - 1, 84, x + 8, 84, "O");
  });
  // basamaklar
  g.kutu(7, 85, 105, 87, "a"); g.kutu(7, 87, 105, 87, "S"); g.kutu(4, 88, 108, Y, "A"); g.kutu(4, 88, 108, 88, "a");
  return g.disCizgi("K");
}

// Yolun sonundaki kupa: taş kaide üstünde, 53 satır yüksekliğinde.
function kupa(kaide = true) {
  const g = new Izgara(36, 92), m = 17, Y = 91;
  // kulplar
  [[4, 9], [26, 31]].forEach(([a, b]) => { g.kutu(a, 43, b, 53, "Y"); g.kutu(a + 2, 45, b - 2, 51, "."); });
  g.kutu(30, 44, 31, 52, "O"); g.koy(4, 53, "."); g.koy(31, 53, "."); g.koy(4, 43, "."); g.koy(31, 43, ".");
  // hazne: aşağı doğru daralır
  for (let y = 40; y <= 58; y++) {
    const h = y < 51 ? 9 : 9 - Math.round((y - 50) * 0.85);
    g.kutu(m - h, y, m + 1 + h, y, "Y"); g.kutu(m - h + 1, y, m - h + 2, y, "y"); g.kutu(m - 1 + h, y, m + 1 + h, y, "O");
  }
  g.kutu(7, 40, 28, 41, "y"); g.kutu(26, 40, 28, 41, "Y");
  g.damga(m - 1, 44, [".KK.", "KKK.", ".KK.", ".KK.", ".KK.", "KKKK"]);
  // boyun ve ayak
  g.kutu(16, 59, 19, 62, "Y"); g.kutu(19, 59, 19, 62, "O"); g.kutu(12, 63, 23, 65, "Y"); g.kutu(12, 63, 14, 63, "y"); g.kutu(12, 65, 23, 65, "O");
  if (!kaide) return g.disCizgi("K"); // raftaki kupa kaidesizdir
  // kaide ve üstündeki mavi çiçekli levha
  g.kutu(6, 67, 29, 70, "a"); g.kutu(6, 70, 29, 70, "S");
  g.kutu(8, 71, 27, 86, "A"); g.kutu(8, 71, 9, 86, "a"); g.kutu(26, 71, 27, 86, "S");
  g.kutu(12, 74, 23, 82, "K"); g.kutu(13, 75, 22, 81, "b"); g.damga(16, 77, CICEK3);
  g.kutu(4, 87, 31, Y, "A"); g.kutu(4, 87, 31, 87, "a"); g.kutu(4, Y, 31, Y, "S");
  return g.disCizgi("K");
}

// ---- Hava tepesi ----
const HAVALAR = ["güneşli", "yağmurlu", "karlı"];
const TEPE_EN = 164;
// Tepenin üst çizgisi: ortası düz, yanları yumuşak iner.
function tepeUst(x) {
  const d = Math.abs(x - 82);
  return d <= 25 ? 50 : Math.round(50 + 41 * (0.5 - 0.5 * Math.cos((Math.PI * (d - 25)) / 57)));
}

function tepe(hava) {
  const g = new Izgara(TEPE_EN, 92), yagmur = hava === 1, kar = hava === 2;
  // çimen gövde
  for (let x = 0; x < TEPE_EN; x++) {
    const t = tepeUst(x); if (t > 84) continue;
    g.kutu(x, t, x, 91, "G");
    if (kar) { const k = 4 + (x * 7 % 5 > 2 ? 2 : 0) + (x % 11 < 5 ? 1 : 0); g.kutu(x, t, x, Math.min(91, t + k), "W"); g.koy(x, Math.min(91, t + k), "x"); }
    else { g.koy(x, t, "R"); g.koy(x, t + 1, "r"); }
  }
  [[56, 60], [100, 62], [116, 72], [60, 74], [104, 80], [36, 84], [128, 84]].forEach(([x, y]) => g.damga(x, y, ["r...r", ".r.r.", "..r.."]));
  // taş basamaklar
  for (let y = 53; y < 92; y++) {
    const i = (y - 53) >> 2, yari = 6 + (i >> 1), cx = 82 + [0, 1, 2, 2, 1, 0, -1, -1, 0, 0][i], ilk = (y - 53) % 4 === 0;
    g.kutu(cx - yari, y, cx + yari, y, ilk ? (kar ? "W" : "a") : (y - 53) % 4 === 3 ? "S" : "A");
  }
  if (yagmur) [[60, 86], [98, 87]].forEach(([x, y]) => { g.kutu(x, y, x + 10, y + 1, "Z"); g.kutu(x + 2, y, x + 6, y, "x"); });

  // eşyalar ayrı ızgarada, dış çizgileri çimene karışmasın
  const e = new Izgara(TEPE_EN, 92);
  // tulumun direği (tulumun kendisi hareketlidir: gok.js)
  e.kutu(40, 21, 41, tepeUst(41) + 2, "A");
  // ölçüm kutusu: beyaz panjurlu dolap
  const oy = tepeUst(124); e.kutu(118, oy - 6, 119, oy + 3, "A"); e.kutu(130, oy - 6, 131, oy + 6, "A");
  e.kutu(116, oy - 20, 133, oy - 6, "W"); for (let y = oy - 17; y < oy - 6; y += 3) e.kutu(118, y, 131, y, "A");
  e.kutu(114, oy - 22, 135, oy - 20, kar ? "W" : "a"); e.kutu(124, oy - 18, 125, oy - 7, "a");
  // tabela
  e.kutu(24, 80, 25, 91, "O"); e.kutu(43, 80, 44, 91, "O");
  e.kutu(18, 69, 50, 80, "O"); e.kutu(18, 69, 50, kar ? 70 : 69, kar ? "W" : "o"); yaz(e, "Hava", 22, 72, "K");
  // gözlem evi: duvar
  e.kutu(64, 26, 100, 52, "b"); [32, 38, 44].forEach((y) => e.kutu(64, y, 100, y, "o")); e.kutu(97, 26, 100, 52, "o");
  e.kutu(64, 50, 100, 52, "A"); e.kutu(64, 50, 100, 50, "a");
  // kubbe ve açık yarığı
  for (let y = 9; y <= 25; y++) {
    const h = Math.round(Math.sqrt(Math.max(0, 19 * 19 - ((26 - y) * 19 / 17) ** 2)));
    for (let i = -h; i <= h; i++) e.koy(82 + i, y, kar && y < 15 ? "W" : i < -h + 4 ? "h" : i > h - 5 ? "T" : (i + 60) % 10 === 0 ? "T" : "S");
  }
  e.kutu(84, 12, 90, 23, "K"); e.kutu(85, 13, 89, 23, "d"); e.cizgi(86, 19, 91, 13, 3, "a"); e.kutu(92, 12, 94, 14, "Z");
  e.kutu(62, 24, 102, 26, "T"); e.kutu(62, 24, 102, 24, "h");
  // kubbenin tepesindeki direk (dönen kepçeler: gok.js)
  e.kutu(82, 5, 82, 9, "K");
  // kapı
  e.kutu(74, 32, 90, 52, "K"); e.kutu(75, 33, 89, 52, "W"); e.kutu(77, 35, 87, 52, "Y"); e.kutu(85, 35, 87, 52, "O");
  e.kutu(79, 37, 84, 42, "K"); e.kutu(80, 38, 83, 41, "Z"); e.kutu(84, 45, 85, 46, "K");
  // pencere: o anki havayı gösterir
  e.kutu(65, 34, 72, 43, "K"); e.kutu(66, 35, 71, 42, "d");
  e.damga(66, 36, [[".YYYY.", "YYYYYY", "YYYYYY", ".YYYY."], ["..aa..", ".aaaa.", "aaaaaa", ".Z..Z.", "Z..Z.."], ["W.WW.W", ".WWWW.", "WW..WW", ".WWWW.", "W.WW.W"]][hava]);
  // termometre: güneşte yükselir, karda iner
  e.kutu(92, 33, 95, 47, "K"); e.kutu(93, 34, 94, 45, "W"); e.kutu(93, [35, 39, 43][hava], 94, 46, "V");
  e.disCizgi("K"); g.bas(0, 0, e);
  return g;
}
