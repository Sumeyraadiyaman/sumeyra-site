// Ördek. ORDEK, verilen 40x40 görselin piksel piksel aynısıdır; elle değiştirme.
// Hareketler bu çizimin üstünde yapılan küçük değişikliklerdir, yani hep aynı ördek kalır.
const ORDEK = [
  "........................................",
  "...................K.K..................",
  "..................KcKcK.................",
  "................KKcKcKK.................",
  "..............KKcccccccKK...............",
  ".............KcccccccccccK..............",
  "............KcccccccccccccK.............",
  "...........KcccccccccccccccK............",
  "..........KccccccccccccccccYK...........",
  ".........KccffffcccccffffcccYK..........",
  ".........KcfccccfcccfccccfccYK..........",
  "........KcfccWKccfcfccWKccfcYYK.........",
  "........KcfccKKccfffccKKccfcYYK.........",
  "........KcfccKKccfcfccKKccfcYYK.........",
  "........KcfccKKccfcfccKKccfcYYK.........",
  "........KccfccccfcccfccccfcYYYK.........",
  "........KcccffftttttttfffccYYYK.........",
  ".........KppccctttttttcccppYYK..........",
  ".........KcccccciiiiiccccYYYYK......K...",
  "..........KcccccccccccccYYYYK.....KKYK..",
  "...........KcccccccccccYYYYK.....KcYYK..",
  "...........KjjjjjjjjjjjjjjjjK..KKccYYK..",
  "..........KKjjjWfjjjWfjjjWfjcKKccccYYK..",
  ".........KccjjjjjjjjjjjjjjjjccYccccYYK..",
  "........KcccjjjjjjfffffffffyyccYccYYYK..",
  "........KcccjjjjjccccyyyyyyyyycYcYYYYK..",
  ".......KccccjjjjjccccyyyyyyyyyYYYYYYK...",
  ".......KcccjjjWfjccccyyyyyyyyyYYYYYK....",
  ".......KcccjjjjjjccccYyyyyyyyYYYYYK.....",
  ".......KcccjjjjjcccccYYyyyyyYYYYYYK.....",
  "........KccccccjccccccYYYYYYYYYYYK......",
  "........KYccccccccccccccYYYYYYYYK.......",
  ".........KYcccccccccccccccYYYYYK........",
  "..........KKYYcccccccccYYYYYYKK.........",
  "............KYYYYYYYYYYYYYYYK...........",
  ".............KttYYYYYYYYYtKK............",
  ".............KttttKKKKttttK.............",
  "..............KKKK....KKKK..............",
  "........................................",
  "........................................",
];

const ordekKopya = () => { const g = new Izgara(40, 40); g.damga(0, 0, ORDEK); return g; };

// Kaydırılan parçaların açıkta kalan kenarına, asıl çizimdeki gibi koyu dış çizgi ekler.
function kenarKapat(g) {
  const ek = [];
  for (let y = 0; y < 40; y++) for (let x = 0; x < 40; x++)
    if (g.al(x, y) === "." && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !".K".includes(g.al(x + a, y + b)))) ek.push([x, y]);
  ek.forEach(([x, y]) => g.koy(x, y, "K"));
  return g;
}

// Kapalı göz: iki gözün yerine aşağı kıvrık ince bir çizgi.
function gozKapat(g) {
  [13, 22].forEach((x) => {
    g.kutu(x, 11, x + 1, 14, "c");
    g.koy(x - 1, 12, "K"); g.koy(x + 2, 12, "K"); g.kutu(x, 13, x + 1, 13, "K");
  });
  return g;
}

// Kanat sallama: açık sarı kanat yandan yukarı kalkar, ucu iki yana gider.
const KANAT = [
  ".........yy..",
  "........yyyy.",
  "........yyyy.",
  "........yyyY.",
  ".......yyyyY.",
  ".......yyyyY.",
  ".......yyyY..",
  "......yyyyY..",
  ".....yyyyyY..",
  "....yyyyyY...",
  "...yyyyyyY...",
  "..Yyyyyyy....",
  "..YyyyyyY....",
  ".YyyyyyyY....",
  ".YyyyyyY.....",
  ".YyyyyyY.....",
  "..YyyyY......",
  "...YYY.......",
];
function kanat(kare) {
  const g = ordekKopya();
  g.p = g.p.map((c) => (c === "y" ? "c" : c));
  KANAT.forEach((r, i) => g.damga(22 + (kare % 2 ? (i < 5 ? 3 : i < 8 ? 2 : i < 10 ? 1 : 0) : 0), 11 + i, [r]));
  return kenarKapat(g);
}

// Laptop: 0 kapalı, 1 yarı açık, 2 ve sonrası açık (yazarken kanat oynar).
function laptop(kare, kirp) {
  const g = ordekKopya(), ust = [31, 28, 24][Math.min(kare, 2)], x0 = 11, x1 = 25;
  if (kirp) gozKapat(g);
  g.kutu(x0, ust, x1, 33, "K"); g.kutu(x0 + 1, ust + 1, x1 - 1, 32, "a");
  g.kutu(x0 + 1, ust + 1, x1 - 1, ust + 1, "W");
  if (kare > 1) g.damga(16, 27, CICEK3);
  g.kutu(x0 - 2, 33, x1 + 2, 34, "K"); g.kutu(x0 - 1, 33, x1 + 1, 33, "A");
  const e = kare > 1 && kare % 2 ? 1 : 0; // kanat ucu laptopun kenarında
  if (kare > 0) {
    g.kutu(23, 28 - e, 27, 30 - e, "y"); g.kutu(22, 29 - e, 22, 30 - e, "Y");
    g.kutu(23, 27 - e, 25, 27 - e, "Y"); g.kutu(23, 31 - e, 27, 31 - e, "Y");
  }
  return kenarKapat(g);
}

// durus: "dur" | "kirp" | "kanat" | "laptop". Asıl çizim sola dönük; sag=true aynalar.
// Yürüyüş ayrı bir çizimdir: yuruyus.js.
function ordek(durus, kare = 0, sag = false, kirp = false) {
  const g = durus === "kirp" ? gozKapat(ordekKopya()) : durus === "kanat" ? kanat(kare) : durus === "laptop" ? laptop(kare, kirp) : ordekKopya();
  return sag ? aynala(g) : g;
}
function aynala(g) { const a = new Izgara(g.w, g.h); a.bas(0, 0, g, true); return a; }

// Yürüyüş karesi (0-7). Asıl çizim sağa dönük, sola giderken aynalanır.
function yuruyen(kare, sag) { const g = dikdortgen(YURUYUS[kare]); return sag ? g : aynala(g); }
