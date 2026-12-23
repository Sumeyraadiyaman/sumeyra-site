// Hava, güneş ve rüzgâr. Çizimleri piksel/gok.js'tedir; deneme.js her karede burayı ilerletir.

// ---- TEK RÜZGÂR AYARI ---- güneşli, yağmurlu, karlı havada rüzgârın gücü (0: yok, 1: güçlü).
// Tulum, rüzgârölçer ve bulutların hızı yalnızca bu sayıdan hesaplanır. Rüzgâr hep sağa eser.
const RUZGAR = [0.45, 1, 0.15];
const ruzgarAyari = (g) => ({
  tulumMs: 460 - 320 * g, // tulumun bir karesi
  olcerMs: 500 - 420 * g, // rüzgârölçerin bir karesi
  sarkma: 3.4 * (1 - g), // tulumun eğimi
  bulutHiz: 0.3 + 1.9 * g, // saniyede piksel
});

const GUNES_HIZ = 0.03; // güneş katmanı: ufuk bulutlarından (0.15) ve denizden (0.4) çok daha yavaş
const GECIS_MS = 1600, ISIN_MS = 700, GUN_ADIM_MS = 40;
let hava = 0, ruzgar = RUZGAR[0], tulumFaz = 0, olcerFaz = 0, yol = 0; // yol: bulutların aldığı mesafe
const seviye = [1, 0, 0]; // her havanın bulutları ne kadar belirgin
let kumeler = [], yakinBulut = { liste: [], S: 0, L: 1 };
const gun = { x: 0, y: 0, var: true, mod: "yerinde", taraf: 1, ms: 0, hedefX: 0, hedefY: 0, sol: 0 };

const gunKayma = () => Math.round(kam * GUNES_HIZ);
// Tulumun ekrandaki yeri; güneş buna hiç değmemeli (18: güneşin yarıçapı, 3: boşluk).
function tulumAlani() {
  const x = TEPE.x - Math.round(kam) + gunKayma() + TULUM.x, y = sahne.zemin - 85 + TULUM.y;
  return { a: x - 21, b: x + TULUM.w + 21, ust: y - 21 };
}

// ---- Yerleşim: ekran boyutu değişince çağrılır ----
function gokKur(yasak, w, zemin, enKam) {
  const yazilar = yasak.filter(([, b]) => b < zemin), ufuk = zemin - 26;
  // Güneş: olabildiğince yukarıda; soldaki yazıların tamamen sağında, tulumun üstünde.
  const kay = Math.ceil(enKam * GUNES_HIZ), enSol = (y) => Math.max(18 + kay, ...yazilar.filter(([, , , d]) => d > y - 22).map(([, , c]) => Math.ceil(c) + 32 + kay));
  let y = 19; while (y < zemin - 88 && enSol(y) > w - 19) y++;
  gun.sol = enSol(y); gun.hedefY = y; gun.hedefX = Math.min(w - 19, Math.max(gun.sol, Math.round(w * 0.74)));
  gun.ufuk = ufuk; kumeler = [];
  if (gun.var) Object.assign(gun, { x: gun.hedefX, y: gun.hedefY, mod: "yerinde" });

  // Yakın bulutlar 96 piksel arayla sağa akar. Her biri yazının sağında belirir, ekranın sağından çıkar.
  const bas = (b) => Math.max(-52, ...yazilar.filter(([, q, , d]) => b - 4 < d && b + 17 > q).map(([, , c]) => Math.ceil(c) + 6));
  // Çoğu bulut güneşin altından geçer; her turda yalnızca bir tanesi önünden geçer.
  const alt = y + 20, satir = (i, onden) => (onden ? [Math.max(4, y - 3)] : [alt + [0, 8, 4][i % 3], alt, alt + 8, alt + 16]).find((b) => bas(b) < w - 40);
  const S = Math.min(w, ...[0, 1, 2, 3].map((i) => satir(i, i === 3)).filter((b) => b !== undefined).map(bas)), n = Math.max(5, Math.ceil((w + 2 - S) / 96));
  const ilk = Math.max(12, (w < 350 ? 6 : Math.round(w * 0.56)) - S);
  yakinBulut = { S, L: n * 96, liste: [] };
  for (let i = 0; i < n; i++) { const b = satir(i, i === n - 1); if (b !== undefined) yakinBulut.liste.push({ i: i * 96 + ilk, y: b, bas: bas(b) }); }
}
// Bulutların o anki yeri: [x, y, belirginlik 0-1]
function yakinBulutlar() {
  const { liste, S, L } = yakinBulut;
  return liste.map((b) => { const x = S + ((b.i + Math.floor(yol)) % L); return [x, b.y, b.bas < 0 ? 1 : (x - b.bas) / 10]; }).filter(([x, , s]) => s > 0 && x < sahne.w);
}
// Tepenin üstündeki bulutlar da aynı rüzgârla kayar, iki uçta yumuşakça belirip dağılır.
function tepeBulutlari(h) {
  const n = h === 0 ? 1 : 4;
  return Array.from({ length: n }, (_, i) => { const p = (128 - i * 42 + 168 + Math.floor(yol)) % 168; return [p - 10, [16, 4, 9, 2][i], Math.min(1, p / 10, (140 - p) / 10)]; }).filter(([, , s]) => s > 0);
}

// ---- Hava değişimi ----
function havaAdi() { dugmeTepe.setAttribute("aria-label", "Hava tepesi, şimdi " + HAVALAR[hava] + ". Havayı değiştir"); }
function havaDegistir() {
  // Güneş görünüyorsa tam önünde bir bulut kümesi toplanır, güneş onun arkasında kalır.
  if (hava === 0 && gun.var) kumeler.push({ x: gun.x, y: gun.y, s: 0, yol: null });
  hava = (hava + 1) % 3;
  sec("#hava").textContent = "Hava " + HAVALAR[hava] + "."; havaAdi();
  if (durdu) havaTamamla();
  sahneCiz();
}
// Hareket kapalıyken geçiş olmaz, doğrudan son hâl gösterilir.
function havaTamamla() {
  ruzgar = RUZGAR[hava]; seviye.forEach((_, i) => (seviye[i] = i === hava ? 1 : 0));
  gun.var = hava === 0; if (gun.var) { Object.assign(gun, { x: gun.hedefX, y: gun.hedefY, mod: "yerinde" }); kumeler = []; }
  kumeler = kumeler.slice(-1); kumeler.forEach((k) => { k.s = 1; if (k.yol === null) k.yol = Math.floor(yol); });
}

// ---- Güneşin doğuşu ----
function gunBaslat() {
  const t = tulumAlani(), icinde = (x) => x > t.a && x < t.b, uygun = (x) => x >= gun.sol && x <= sahne.w - 19;
  let x = gun.hedefX;
  if (icinde(x)) x = [t.a, t.b].filter(uygun).sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0] ?? t.b;
  Object.assign(gun, { x, y: gun.ufuk + 19, var: true, mod: "doguyor", ms: 0, taraf: x <= t.a ? -1 : 1 });
}
// Görüntü kayarken tulum güneşe yaklaşırsa güneşi önünden iter.
function gunKoru() {
  const t = tulumAlani();
  if (gun.y <= t.ust) return false;
  if (gun.x > t.a && gun.x < t.b) gun.x = gun.taraf < 0 ? t.a : t.b; else gun.taraf = gun.x <= t.a ? -1 : 1;
  return true;
}
function gunIlerle(ms) {
  if (hava !== 0) { if (gun.var && gun.mod !== "yerinde") gunKoru(); return; }
  if (!gun.var) gunBaslat();
  if (gun.mod === "yerinde") return;
  const ayniHizada = gunKoru();
  // Tulum onu yazılara doğru iterse denize geri iner ve sağdan yeniden doğar.
  // Sağda sınır yok: yer darsa ekranın kenarından yükselir, tulumu geçince yerine kayar.
  if (ayniHizada && gun.x < gun.sol) gun.mod = "batiyor";
  gun.ms += ms;
  for (let bekle; gun.ms >= (bekle = gun.y - gun.hedefY < 14 ? GUN_ADIM_MS * 2 : GUN_ADIM_MS); ) {
    gun.ms -= bekle;
    if (gun.mod === "batiyor") { if (++gun.y >= gun.ufuk + 19) gunBaslat(); continue; }
    if (gun.y > gun.hedefY) gun.y--;
    if (gun.y <= tulumAlani().ust) gun.x += Math.sign(gun.hedefX - gun.x);
    if (gun.y === gun.hedefY && gun.x === gun.hedefX) { gun.mod = "yerinde"; break; }
  }
  gunKoru();
}

// ---- Her karede ---- Görünen bir şey değiştiyse true döner.
let sonImza = "";
function havaIlerle(ms) {
  const hedef = RUZGAR[hava], a = ruzgarAyari(ruzgar);
  ruzgar += Math.sign(hedef - ruzgar) * Math.min(Math.abs(hedef - ruzgar), ms / 2500); // rüzgâr yavaşça güçlenir ya da diner
  tulumFaz = (tulumFaz + ms / a.tulumMs) % 4; olcerFaz = (olcerFaz + ms / a.olcerMs) % 4; yol += (a.bulutHiz * ms) / 1000;
  seviye.forEach((s, i) => (seviye[i] = Math.max(0, Math.min(1, s + ((i === hava ? 1 : -1) * ms) / GECIS_MS))));
  kumeler.forEach((k, i) => {
    k.s = Math.max(0, Math.min(1, k.s + ((hava && i === kumeler.length - 1 ? 1 : -1) * ms) / GECIS_MS));
    if (k.s === 1 && k.yol === null) { k.yol = Math.floor(yol); gun.var = false; } // güneş tamamen örtüldü
  });
  kumeler = kumeler.filter((k) => k.s > 0 || hava);
  gunIlerle(ms);
  kumeler.forEach((k) => { if (k.yol === null) { k.x = gun.x; k.y = gun.y; } }); // toplanırken güneşi izler
  const imza = [Math.floor(yol), Math.floor(yol * 0.4), Math.floor(tulumFaz), Math.floor(olcerFaz), ruzgar.toFixed(2), gun.var, gun.x, gun.y, Math.floor(saat / ISIN_MS) % 2, seviye.map((s) => Math.floor(s * 8)), kumeler.map((k) => Math.floor(k.s * 8))].join();
  const degisti = imza !== sonImza; sonImza = imza;
  return degisti;
}

// ---- Çizim ----
const kademe = (s) => Math.max(0, Math.min(8, Math.floor(s * 8)));
function bulutBas(ctx, k, x, y, s, gri) {
  const parca = (u, a, n) => n && ctx.drawImage(cizim(["bulut", k, u, n].join(), () => (k ? bulutParcasi(k, u, a, n) : bulutKumesi(u, a, n))), x, y);
  if (gri < 1) parca("W", "x", kademe(s));
  parca("A", "S", kademe(Math.min(s, gri))); // yağmurda griye döner
}
function gokCiz(ctx) {
  ctx.fillStyle = RENK.u; ctx.fillRect(0, 0, sahne.w, sahne.h);
  const p = gunKayma();
  if (gun.var) ctx.drawImage(cizim("gunes" + (durdu ? 0 : Math.floor(saat / ISIN_MS) % 2), () => gunesCiz(durdu ? 0 : Math.floor(saat / ISIN_MS) % 2)), gun.x - p - 18, gun.y - 18);
  kumeler.forEach((k) => bulutBas(ctx, 0, k.x - p - 28 + (k.yol === null ? 0 : Math.floor(yol) - k.yol), k.y - 18, k.s, seviye[1]));
  yakinBulutlar().forEach(([x, y, s]) => bulutBas(ctx, 1.25, x, y, s, seviye[1]));
  // Ufuk bulutları 124 pikselde bir tekrar eden bir şerittir, uçları görünmeden döner.
  const kay = (((Math.round(kam * UFUK_HIZ) - Math.floor(yol * 0.4)) % 124) + 124) % 124;
  ctx.drawImage(sahne.ufuk, -kay, 0);
}
function tepeCiz(ctx, ox, oy) {
  [0, 1, 2].forEach((h) => tepeBulutlari(h).forEach(([x, y, s]) => {
    const n = kademe(Math.min(s, seviye[h])), [u, a] = h === 1 ? ["A", "S"] : ["W", "x"], k = h ? 1.1 : 1;
    if (n) ctx.drawImage(cizim(["bulut", k, u, n].join(), () => bulutParcasi(k, u, a, n)), ox + x, oy + y);
  }));
  ctx.drawImage(cizim("tepe " + hava, () => tepeIzgarasi()), ox, oy);
  const g = Math.round(ruzgar * 20) / 20, t = Math.floor(tulumFaz), o = Math.floor(olcerFaz);
  ctx.drawImage(cizim("tulum " + g + t, () => tulum(t, ruzgarAyari(g).sarkma, g)), ox + TULUM.x, oy + TULUM.y);
  ctx.drawImage(cizim("olcer " + o, () => olcer(o)), ox + 73, oy + 1);
  yagisCiz(ctx, ox, oy);
}
const tepeler = [];
const tepeIzgarasi = () => tepeler[hava] || (tepeler[hava] = tepe(hava));

// Yağmur damlaları ve kar taneleri, bulutla tepenin arasında düşer.
function yagisCiz(ctx, ox, oy) {
  if (!hava) return;
  const t = durdu ? 3 : Math.floor(saat / KARE_MS);
  ctx.fillStyle = hava === 1 ? RENK.z : RENK.W;
  for (let i = 0; i < Math.round(46 * seviye[hava]); i++) {
    const a = 6 + ((i * 53) % 150), boy = tepeUst(a) - 18;
    const y = (i * 31 + t * (hava === 1 ? 4 : 1)) % boy;
    if (hava === 1) ctx.fillRect(ox + a, oy + 16 + y, 1, 3);
    else ctx.fillRect(ox + a + [0, 1, 1, 0][((t >> 2) + i) % 4], oy + 16 + y, i % 3 ? 1 : 2, i % 3 ? 1 : 2);
  }
}
