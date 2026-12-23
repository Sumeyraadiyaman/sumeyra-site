// gorev-botu postanesi ve Hava tepesi. Atölye gibi 92 satır yüksekliğinde, aynı renklerle çizilir.

Object.assign(KUCUK, {
  g: ["....", "....", ".###", "#..#", "#..#", "#..#", ".###", "...#", "###."],
  o: ["....", "....", ".##.", "#..#", "#..#", "#..#", ".##."],
  v: [".....", ".....", "#...#", "#...#", ".#.#.", ".#.#.", "..#.."],
  b: ["#...", "#...", "###.", "#..#", "#..#", "#..#", "###."],
  t: [".#.", ".#.", "###", ".#.", ".#.", ".#.", ".##"],
  u: ["....", "....", "#..#", "#..#", "#..#", "#..#", ".###"],
  a: ["....", "....", ".##.", "...#", ".###", "#..#", ".###"],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  "-": ["...", "...", "...", "...", "###", "...", "..."],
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
  yaz(g, "gorev-botu", 33, 47, "K");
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

// ---- Hava tepesi ----
const HAVALAR = ["güneşli", "yağmurlu", "karlı"];
const TEPE_EN = 164;
// Tepenin üst çizgisi: ortası düz, yanları yumuşak iner.
function tepeUst(x) {
  const d = Math.abs(x - 82);
  return d <= 25 ? 50 : Math.round(50 + 41 * (0.5 - 0.5 * Math.cos((Math.PI * (d - 25)) / 57)));
}

function tepe(hava, isin = 0) {
  const g = new Izgara(TEPE_EN, 92), yagmur = hava === 1, kar = hava === 2;
  // gökyüzü: güneş ya da bulutlar
  if (hava === 0) {
    const cx = 25, cy = 24;
    for (let y = -10; y <= 10; y++) for (let x = -10; x <= 10; x++) if (x * x + y * y <= 104) g.koy(cx + x, cy + y, x * x + y * y > 72 ? "Y" : x + y < -2 ? "y" : "c");
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b]) => g.kutu(Math.min(cx + a * (13 + isin), cx + a * (16 + isin)), Math.min(cy + b * (13 + isin), cy + b * (16 + isin)), Math.max(cx + a * (13 + isin), cx + a * (16 + isin)) + (a ? 0 : 1), Math.max(cy + b * (13 + isin), cy + b * (16 + isin)) + (b ? 0 : 1), "Y"));
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { for (let i = 10; i < 13; i++) g.kutu(cx + a * (i + 1 - isin), cy + b * (i + 1 - isin), cx + a * (i + 1 - isin) + 1, cy + b * (i + 1 - isin), "Y"); });
    bulut(g, 118, 16, 1, "W", "x");
  } else {
    const [a, b] = yagmur ? ["A", "S"] : ["W", "x"];
    bulut(g, 4, 10, 1.1, a, b); bulut(g, 116, 8, 1.1, a, b); bulut(g, 34, 3, 1, a, b); bulut(g, 90, 2, 1, a, b);
  }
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
  // rüzgâr tulumu: güneşte sarkar, yağmurda dikleşir
  const ry = tepeUst(46); e.kutu(45, 22, 46, ry + 2, "A");
  for (let i = 0; i < 5; i++) { const dy = 23 + i * [2, 0, 1][hava], en = 5 - (i >> 1); e.kutu(47 + i * 3, dy, 49 + i * 3, dy + en, i % 2 ? "W" : "V"); }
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
  // kubbenin tepesinde rüzgâr ölçer
  e.kutu(82, 3, 82, 9, "K"); e.kutu(76, 4, 88, 4, "K"); e.kutu(75, 3, 77, 5, "V"); e.kutu(87, 3, 89, 5, "V"); e.kutu(81, 3, 83, 5, "Y");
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
