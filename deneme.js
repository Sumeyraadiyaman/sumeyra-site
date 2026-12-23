// Deneme sayfasını kurar: sahneyi, yürüyen ördeği, çiçekleri ve renkleri çizer.
const sec = (s) => document.querySelector(s);
const azHareket = matchMedia("(prefers-reduced-motion: reduce)");
let durdu = azHareket.matches, an = 0, saat = 0; // an: saniyede 10 artan sayaç, saat: geçen milisaniye

function kur(tuval, g, kat) { g.ciz(tuval); tuval.style.width = g.w * kat + "px"; tuval.style.height = g.h * kat + "px"; }

// Her çizim bir kez hazırlanır, sonra hep o kopya kullanılır.
const hazir = new Map();
function cizim(ad, yap) {
  if (!hazir.has(ad)) { const c = document.createElement("canvas"); yap().ciz(c); hazir.set(ad, c); }
  return hazir.get(ad);
}
const ordekCizimi = (...a) => cizim("ordek " + a.join(), () => ordek(...a));
const yuruyusCizimi = (kare, sag) => cizim("yuru " + kare + sag, () => yuruyen(kare, sag));

// --- Sahne ---
const KARE_MS = 80, ADIM = 3; // yürüyüş: her 80 ms'de bir kare ve aynı anda tam 3 piksel
const tuval = sec("#sahne"), dugmeOrdek = sec("#ordek"), balon = sec("#balon");
let sahne, x = null, sag = false, hedef = null, tus = 0, kare = 0, yuruMs = 0, anMs = 0;
let durus = "dur", basla = 0, sonIs = 0, balonSon = 0;

// Yazıların sahnede kapladığı yerler, sahne pikseli olarak.
function yaziAlanlari(kat) {
  const t = tuval.getBoundingClientRect(), r = document.createRange();
  return [...document.querySelectorAll(".sahne-yazi > *")].map((o) => {
    if (o.id === "hareket") r.selectNode(o); else r.selectNodeContents(o);
    const k = r.getBoundingClientRect();
    return [(k.left - t.left) / kat, (k.top - t.top) / kat, (k.right - t.left) / kat, (k.bottom - t.top) / kat];
  });
}

function sahneKur() {
  const en = document.documentElement.clientWidth, kat = en < 700 ? 2 : en < 1500 ? 3 : 4;
  const w = Math.ceil(en / kat), h = en < 700 ? 150 : 180, zemin = h - 34;
  // Önce boyut verilir, çünkü telefonda yazının yeri sahnenin boyuna bağlıdır.
  tuval.width = w; tuval.height = h; tuval.style.width = w * kat + "px"; tuval.style.height = h * kat + "px";
  const g = manzara(w, h, zemin, en < 700 ? 6 : Math.round(w * 0.56), yaziAlanlari(kat));
  const bina = atolye(), bx = Math.max(4, w - bina.w - Math.round(w * (en < 700 ? 0.02 : 0.07)));
  g.bas(bx, zemin - bina.h + 7, bina);
  // Çiçekler iki sırada durur, ikisi de ördeğin ayaklarına değmez:
  // arkadakiler gövdenin hizasında biter, öndekiler ayak çizgisinin altında başlar. Kapının önü boştur.
  const ek = [[LALE, 0.05, 0], [MAVI_CICEK, 0.12, 1], [BALCICEK, 0.19, 1], [PAPATYA, 0.27, 0], [MAVI_CICEK, 0.35, 0], [LALE, 0.43, 1], [BALCICEK, 0.52, 0], [MAVI_CICEK, 0.71, 1], [PAPATYA, 0.86, 1], [LALE, 0.95, 0]];
  ek.forEach(([c, o, onde], i) => {
    const cx = Math.round(w * o), son = cx + c[0].length;
    if (son > bx + 62 && cx < bx + 97) return; // kapı
    if (!onde && son > bx && cx < bx + bina.w) return; // arka sıra binaya girmez
    g.damga(cx, zemin + (onde ? 29 + (i % 3) : 5) - c.length, c);
  });
  const arka = document.createElement("canvas"); g.ciz(arka);
  hedef = null;
  sahne = { arka, w, h, kat, zemin, y: zemin + 14 - 38, bulutlar: g.bulutlar };
  dugmeOrdek.style.width = dugmeOrdek.style.height = 40 * kat + "px"; dugmeOrdek.style.top = sahne.y * kat + "px";
  x = Math.max(0, Math.min(enSag(), x === null ? bx - 46 : x));
  sahneCiz();
}
const enSag = () => sahne.w - 43; // yürürken gaga da ekranda kalsın

function sahneCiz() {
  const ctx = tuval.getContext("2d"), gecen = an - basla;
  ctx.drawImage(sahne.arka, 0, 0);
  if (durus === "yuru") {
    // 48'lik karede taban 45. satırda, duran ördekte 37. satırda: 8 piksel yukarıdan çizilir.
    ctx.drawImage(yuruyusCizimi(kare, sag), x - 4, sahne.y - 8);
  } else {
    const kirp = !durdu && an % 38 < 2;
    let o;
    if (durus === "kanat") o = ordekCizimi("kanat", durdu ? 0 : (gecen >> 2) % 2, sag);
    else if (durus === "laptop") o = ordekCizimi("laptop", durdu || gecen > 5 ? (durdu ? 2 : 2 + ((gecen >> 2) % 5 === 0 ? 1 : 0)) : gecen >> 1, sag, kirp);
    else o = ordekCizimi(kirp ? "kirp" : "dur", 0, sag);
    ctx.drawImage(o, x, sahne.y);
  }
  dugmeOrdek.style.left = x * sahne.kat + "px";
}
function durusSec(d) { durus = d; basla = an; }

function tasi(yon, uzak) { sag = yon > 0; x += yon * uzak; sonIs = an; balonKapat(); }
const gidebilir = (yon) => x + yon * ADIM >= 0 && x + yon * ADIM <= enSag();

function balonKapat() { balon.textContent = ""; }
function konus() {
  hedef = null; tus = 0; sonIs = an; durusSec("kanat");
  balon.textContent = "Hatanı bana anlat, dinliyorum.";
  balonSon = Date.now() + 8000;
  balonYerlestir(); sahneCiz();
}
// Balonu ördeğin üstüne koyar, ekran kenarından taşırmaz.
function balonYerlestir() {
  const k = sahne.kat, orta = (x + 19) * k, en = balon.offsetWidth, sol = Math.max(16, Math.min(document.documentElement.clientWidth - en - 16, orta - en / 2));
  balon.style.left = sol + "px";
  balon.style.top = sahne.y * k - balon.offsetHeight - 14 + "px";
  balon.style.setProperty("--uc", Math.max(16, Math.min(en - 24, orta - sol)) + "px");
}
dugmeOrdek.addEventListener("click", konus);

// Çimene dokununca ördek oraya yürür. Hareket kapalıysa yürümeden oraya geçer.
tuval.addEventListener("click", (e) => {
  const v = Math.max(0, Math.min(enSag(), Math.round((e.clientX - tuval.getBoundingClientRect().left) / sahne.kat) - 20));
  // Hedef, tam 3 piksellik adımlarla varılacak en yakın yerdir.
  if (!durdu) { hedef = x + Math.trunc((v - x) / ADIM) * ADIM; if (hedef === x) hedef = null; return; }
  if (v !== x) { tasi(Math.sign(v - x), Math.abs(v - x)); durusSec("dur"); sahneCiz(); }
});
const YON = { ArrowLeft: -1, ArrowRight: 1 };
addEventListener("keydown", (e) => {
  const y = YON[e.key];
  if (e.key === "Escape") balonKapat();
  if (!y || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest(".serit, input, textarea")) return;
  e.preventDefault(); hedef = null;
  if (!durdu) { tus = y; return; }
  const uzak = Math.min(9, y > 0 ? enSag() - x : x);
  if (uzak > 0) tasi(y, uzak);
  durusSec("dur"); sahneCiz();
});
addEventListener("keyup", (e) => { if (YON[e.key] === tus) tus = 0; });
addEventListener("blur", () => (tus = 0));

// Yürüyüş: kare değişimi ile 3 piksellik ilerleme hep aynı anda olur.
function yuruyusIlerle(ms) {
  let yon = tus || (hedef === null ? 0 : Math.sign(hedef - x));
  if (yon && !gidebilir(yon)) { yon = 0; hedef = null; }
  if (yon && durus !== "yuru") { durusSec("yuru"); kare = 7; yuruMs = KARE_MS; } // ilk adım hemen 1. kareyle başlar
  else if (durus === "yuru") yuruMs += ms;
  else return false;
  if (yuruMs < KARE_MS) return false;
  yuruMs -= KARE_MS;
  if (!yon) { durusSec("dur"); return true; } // son kare süresini doldurunca bize döner
  kare = (kare + 1) % 8;
  tasi(yon, ADIM);
  if (x === hedef) hedef = null;
  return true;
}
function sayacIlerle() {
  an++;
  if (durus === "kanat" && an - basla > 24) { durusSec("dur"); sonIs = an; }
  if (durus === "dur" && an - sonIs > 30) durusSec("laptop"); // 3 saniye durunca laptopunu açar
}

// --- Hareket şeridi ---
const canli = [["Duruş", () => ["dur"]], ["Göz kırpma", (t) => [t % 16 < 3 ? "kirp" : "dur"]],
  ["Sola yürüme", null, false], ["Sağa yürüme", null, true],
  ["Kanat sallama", (t) => ["kanat", (t >> 2) % 2]], ["Laptop açma", (t) => ["laptop", [0, 1, 2, 2, 3, 2, 2, 3, 2, 1][(t >> 2) % 10]]]]
  .map(([ad, sec_, yon], i) => {
    const f = document.createElement("figure"), c = document.createElement("canvas"), t = document.createElement("figcaption");
    c.setAttribute("aria-hidden", "true"); c.width = c.height = 48; c.style.width = c.style.height = "192px";
    t.textContent = ad; f.append(c, t); sec(".serit").append(f);
    // Hareket kapalıyken her kutuda o hareketi en iyi anlatan kare durur.
    return { c, sec_, yon, sabit: [["dur"], ["kirp"], null, null, ["kanat", 0], ["laptop", 2]][i] };
  });
function seritCiz() {
  canli.forEach(({ c, sec_, yon, sabit }) => {
    const ctx = c.getContext("2d"); ctx.clearRect(0, 0, 48, 48);
    if (sec_) ctx.drawImage(ordekCizimi(...(durdu ? sabit : sec_(an))), 4, 8);
    else ctx.drawImage(yuruyusCizimi(durdu ? 0 : Math.floor(saat / KARE_MS) % 8, yon), 0, 0);
  });
}

// --- Çiçekler ---
function cicekleriCiz() {
  const kat = innerWidth < 700 ? 4 : 8;
  // 0, 1 ve mavi çiçeğin açılışının dokuz karesi
  const a = new Izgara(148, 22);
  a.damga(0, 15, SIFIR); a.damga(8, 15, BIR);
  ACILMA.mavi.forEach((c, i) => a.damga(16 + i * 15, 0, c));
  kur(sec("#acilis"), a, kat / 2);
  const b = new Izgara(43, 11);
  [LALE, PAPATYA, BALCICEK].forEach((c, i) => b.damga(i * 15, 11 - c.length, c));
  kur(sec("#bahce"), b, kat);
}
cicekleriCiz();

// --- Renkler ---
[["u", "Bebek mavisi", "genis"], ["G", "Taze çimen", "genis"], ["b", "Krem", "genis"], ["K", "Yazı rengi", "genis"],
 ["j", "Şal", "orta"], ["f", "Şal çiçeği", "orta"], ["z", "Deniz", "orta"], ["R", "Yaprak", "orta"], ["Y", "Bal sarısı", "orta"], ["V", "Lale kırmızısı", "orta"]]
  .forEach(([h, ad, sinif]) => {
    const li = document.createElement("li"), s = document.createElement("span");
    li.className = sinif; li.style.background = RENK[h]; li.style.color = "KfRV".includes(h) ? RENK.b : RENK.K;
    li.append(ad); s.textContent = RENK[h]; li.append(s); sec("#renkler").append(li);
  });

// --- Hareketi durdurma ve zamanlayıcı ---
const dugme = sec("#hareket");
function hareketAyarla(v) {
  durdu = v; hedef = null; tus = 0; sonIs = an; durusSec("dur");
  dugme.textContent = v ? "Hareketi başlat" : "Hareketi durdur";
  sahneCiz(); seritCiz();
}
dugme.addEventListener("click", () => hareketAyarla(!durdu));
azHareket.addEventListener("change", (e) => hareketAyarla(e.matches));
addEventListener("resize", () => { sahneKur(); cicekleriCiz(); if (balon.textContent) balonYerlestir(); });
sahneKur(); hareketAyarla(durdu);
document.fonts.ready.then(sahneKur); // font gelince yazının gerçek genişliğine göre bulutlar yeniden yerleşir

let once = performance.now();
requestAnimationFrame(function dongu(t) {
  requestAnimationFrame(dongu);
  const ms = Math.max(0, Math.min(t - once, KARE_MS)); once = t; // sekme uykudan dönünce sıçramasın
  if (balon.textContent && Date.now() > balonSon) { balonKapat(); if (durdu) { durusSec("dur"); sahneCiz(); } }
  if (durdu) return;
  const eskiKare = Math.floor(saat / KARE_MS);
  saat += ms; anMs += ms;
  let ciz = yuruyusIlerle(ms);
  if (anMs >= 100) { anMs -= 100; sayacIlerle(); ciz = true; }
  if (ciz) sahneCiz();
  if (ciz || Math.floor(saat / KARE_MS) !== eskiKare) seritCiz();
});
