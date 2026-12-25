// Sahneyi kurar: Bitty'nin hareketi, görüntünün takibi, menü ve pencereler.
const sec = (s) => document.querySelector(s);
const azHareket = matchMedia("(prefers-reduced-motion: reduce)");
let durdu = azHareket.matches, an = 0, saat = 0; // an: saniyede 10 artan sayaç, saat: geçen milisaniye

// Her çizim bir kez hazırlanır, sonra hep o kopya kullanılır.
const hazir = new Map();
function cizimHazir(ad, yap) { if (!hazir.has(ad)) hazir.set(ad, yap()); return hazir.get(ad); }
const cizim = (ad, yap) => cizimHazir(ad, () => { const c = document.createElement("canvas"); yap().ciz(c); return c; });
const ordekCizimi = (...a) => cizim("ordek " + a.join(), () => ordek(...a));
const yuruyusCizimi = (kare, sag) => cizim("yuru " + kare + sag, () => yuruyen(kare, sag));

// --- Sahne ---
const UFUK_HIZ = 0.15, DENIZ_HIZ = 0.4; // uzak katmanların kayma hızı, çimene göre
// Yürüyüşün ve koşunun bir karesi. Her karede tam 3 piksel ilerler, ayaklar bu yüzden kaymaz.
const YURU_MS = 55, KOSU_MS = 40, ADIM = 3;
const KOSU_BASLA_MS = 1000; // ok tuşu bu kadar basılı kalınca koşar
const KARE_MS = 80; // yağmur, kar gibi diğer hareketlerin karesi
// Menüden uzak bir yere giderken: önce koşar, bulut ekranı kaplar, Bitty hedefin yakınında belirir.
const KOSU_EN_COK = 70; // en çok bu kadar adım (2,8 saniye) koşarak gidilir, daha uzağı bulutla
const BULUT = { basla: 500, gel: 600, dur: 150, git: 600, yuru: 1700, adim: 8 };
const tuval = sec("#sahne"), dugmeOrdek = sec("#ordek"), balon = sec("#balon"), dugmeTepe = sec("#tepe"), dugmeIceri = sec("#iceri"), dugmeKupa = sec("#kupa"), pencere = sec("#pencere"), menu = sec("#menu"), menuAna = sec("#menu-ana"), menuProje = sec("#menu-projeler");
let sahne, x = 104, sag = false, hedef = null, tus = 0, kare = 0, yuruMs = 0, anMs = 0; // x: Bitty atölyenin kapısında başlar, "İçeri bak" hemen görünür
let varinca = null, tusMs = 0, gecis = null, durus = "dur", basla = 0, sonIs = 0, balonSon = 0, kam = 0;

// Dünyadaki yerler, soldan sağa. x: sol kenar, kapi: kapının ya da merdivenin aralığı, proje: sayfadaki yazısı.
const YERLER = [
  { ad: "TermiMind atölyesi", proje: "termimind", x: 70, kapi: [137, 161], ciz: atolye },
  { ad: "Görev Botu postanesi", proje: "gorev-botu", x: 320, kapi: [384, 406], ciz: postane },
  { ad: "Hava tepesi", proje: "hava", x: 570, kapi: [640, 664] },
  { ad: "Kernel Bank", proje: "kernel-bank", x: 790, kapi: [832, 860], ciz: banka },
];
const TEPE = YERLER[2], KUPA = { x: 948, en: 36, boy: 53 }, DUNYA_EN = 1030;
// Sabit çiçekler. Arka sıra ördeğin gövdesinin hizasında biter, ön sıra ayaklarının altında başlar.
const ARKA_SIRA = [[LALE, 3], [PAPATYA, 46], [MAVI_CICEK, 206], [LALE, 238], [BALCICEK, 262], [PAPATYA, 298], [BALCICEK, 456], [MAVI_CICEK, 484], [LALE, 518], [PAPATYA, 548], [LALE, 746], [MAVI_CICEK, 772], [BALCICEK, 912], [PAPATYA, 932], [LALE, 992], [MAVI_CICEK, 1010]];
const ON_SIRA = [[BALCICEK, 12], [MAVI_CICEK, 58], [LALE, 104], [PAPATYA, 184], [MAVI_CICEK, 222], [LALE, 280], [BALCICEK, 336], [PAPATYA, 428], [LALE, 470], [MAVI_CICEK, 530], [BALCICEK, 590], [LALE, 700], [PAPATYA, 762], [MAVI_CICEK, 800], [BALCICEK, 890], [LALE, 926], [PAPATYA, 1000]];

// Yazıların sahnede kapladığı yerler, sahne pikseli olarak.
function yaziAlanlari(kat) {
  const t = tuval.getBoundingClientRect(), r = document.createRange();
  return [...document.querySelectorAll(".sahne-yazi > *")].map((o) => {
    r.selectNodeContents(o);
    const k = r.getBoundingClientRect();
    return [(k.left - t.left) / kat, (k.top - t.top) / kat, (k.right - t.left) / kat, (k.bottom - t.top) / kat];
  });
}

// Sahne, üst bağlantılarla birlikte ekrana sığar. Piksel boyutu (kat) buna yetecek en büyük tam sayıdır.
const CATI = 88; // en yüksek çatının zeminden yüksekliği ve biraz boşluk
const enAzDunya = (en) => (en < 1200 ? 180 : 420); // ekranda en az bu kadar dünya görünür: dar ekrana bir, geniş ekrana iki bina sığar
const BOS_GOK = 40; // yazı ile çatılar arasında en çok bu kadar gökyüzü kalır
const cimenBoyu = (kat) => Math.max(32, 17 + Math.ceil(52 / kat)); // "İçeri bak" düğmesi çimene sığar
function sahneKur() {
  const en = document.documentElement.clientWidth, yaziAlt = Math.max(...yaziAlanlari(1).map((k) => k[3]));
  const ekran = sec("#olcu").offsetHeight - sec(".sahne").offsetTop;
  let kat = 6;
  while (kat > 2 && (en / kat < enAzDunya(en) || yaziAlt + (CATI + cimenBoyu(kat)) * kat > ekran)) kat--;
  const w = Math.ceil(en / kat), W = Math.max(DUNYA_EN, w), alt = cimenBoyu(kat), enAz = Math.ceil(yaziAlt / kat) + CATI;
  const zemin = Math.max(enAz, Math.min(enAz + BOS_GOK, Math.floor(ekran / kat) - alt)), h = zemin + alt;
  tuval.width = w; tuval.height = h; tuval.style.width = w * kat + "px"; tuval.style.height = h * kat + "px";
  const enKam = W - w, yasak = yaziAlanlari(kat), hazirla = (g) => { const c = document.createElement("canvas"); g.ciz(c); return c; };

  gokKur(yasak, w, zemin, enKam);
  const ufuk = ufukBulutlari(w, h, zemin, yasak);
  const yer = cimen(W, h, zemin);
  ARKA_SIRA.forEach(([c, a]) => yer.damga(a, zemin + 5 - c.length, c));
  ON_SIRA.forEach(([c, a], i) => yer.damga(a, zemin + 29 + (i % 3) - c.length, c));
  YERLER.forEach((y) => y.ciz && yer.bas(y.x, zemin - 85, y.ciz()));

  yer.bas(KUPA.x, zemin - 85, kupa());

  sahne = { w, W, h, kat, zemin, enKam, y: zemin + 14 - 38, ufuk: hazirla(ufuk), deniz: hazirla(deniz(w + Math.ceil(enKam * DENIZ_HIZ), h, zemin)), yer: hazirla(yer) };
  dugmeOrdek.style.width = dugmeOrdek.style.height = 40 * kat + "px"; dugmeOrdek.style.top = sahne.y * kat + "px";
  Object.assign(dugmeTepe.style, { width: TEPE_EN * kat + "px", height: 85 * kat + "px", top: (zemin - 85) * kat + "px" });
  Object.assign(dugmeKupa.style, { width: KUPA.en * kat + "px", height: KUPA.boy * kat + "px", top: (zemin + 7 - KUPA.boy) * kat + "px" });
  dugmeIceri.style.top = (zemin + 17) * kat + "px";
  if (x > enSag()) { x = enSag(); birak(); }
  kam = kamHedef();
  sahneCiz();
}
function birak() { hedef = null; varinca = null; tus = 0; } // yürüyüşü ve varınca açılacak pencereyi bırakır
const enSag = () => sahne.W - 43; // yürürken gaga da ekranda kalsın
// Görüntü ördeği ortada tutmaya çalışır, dünyanın uçlarında durur.
const kamHedef = () => Math.max(0, Math.min(sahne.enKam, x + 20 - sahne.w / 2));
function kameraIlerle(ms) {
  const eski = Math.round(kam), fark = kamHedef() - kam;
  kam = Math.abs(fark) < 0.5 ? kamHedef() : kam + fark * (1 - Math.exp(-ms / 220));
  return Math.round(kam) !== eski;
}

dugmeTepe.addEventListener("click", havaDegistir); havaAdi();
const tepeGorunur = () => TEPE.x - kam < sahne.w - 40 && TEPE.x + TEPE_EN - kam > 40;


function sahneCiz() {
  const ctx = tuval.getContext("2d"), gecen = an - basla, K = Math.round(kam), tepeY = sahne.zemin - 85;
  gokCiz(ctx);
  ctx.drawImage(sahne.deniz, -Math.round(kam * DENIZ_HIZ), 0);
  ctx.drawImage(sahne.yer, -K, 0);
  tepeCiz(ctx, TEPE.x - K, tepeY);
  if (durus === "yuru") {
    // 48'lik karede taban 45. satırda, duran ördekte 37. satırda: 8 piksel yukarıdan çizilir.
    ctx.drawImage(yuruyusCizimi(kare, sag), x - 4 - K, sahne.y - 8);
  } else {
    const kirp = !durdu && an % 38 < 2;
    let o;
    if (durus === "kanat") o = ordekCizimi("kanat", durdu ? 0 : (gecen >> 2) % 2, sag);
    else if (durus === "laptop") o = ordekCizimi("laptop", durdu || gecen > 5 ? (durdu ? 2 : 2 + ((gecen >> 2) % 5 === 0 ? 1 : 0)) : gecen >> 1, sag, kirp);
    else o = ordekCizimi(kirp ? "kirp" : "dur", 0, sag);
    ctx.drawImage(o, x - K, sahne.y);
  }
  dugmeOrdek.style.left = (x - K) * sahne.kat + "px";
  dugmeTepe.style.left = (TEPE.x - K) * sahne.kat + "px";
  dugmeTepe.hidden = !tepeGorunur(); // ekranda değilken klavyeyle de seçilmesin
  dugmeKupa.style.left = (KUPA.x - K) * sahne.kat + "px";
  dugmeKupa.hidden = KUPA.x - K > sahne.w - 18 || KUPA.x + KUPA.en - K < 18;
  iceriGuncelle(K);
  bulutGecisiCiz(ctx);
  if (balon.textContent) balonYerlestir();
}
// Ördek bir kapının önündeyse "İçeri bak" düğmesi ayaklarının altında görünür.
function iceriGuncelle(K) {
  const orta = x + 20, y = YERLER.find(({ kapi: [a, b] }) => orta > a - 16 && orta < b + 16);
  dugmeIceri.hidden = !y || !!gecis;
  if (dugmeIceri.hidden) return;
  if (dugmeIceri.dataset.yer !== y.ad) { dugmeIceri.dataset.yer = y.ad; dugmeIceri.dataset.proje = y.proje; dugmeIceri.setAttribute("aria-label", "İçeri bak: " + y.ad); }
  dugmeIceri.style.left = ((y.kapi[0] + y.kapi[1]) / 2 - K) * sahne.kat + "px";
}
// Pencere, sayfadaki proje yazısının kopyasını gösterir. Esc'i ve klavye odağını <dialog> kendisi yönetir.
function pencereAc(ad) {
  const yazi = sec("#" + ad);
  sec("#pencere-baslik").textContent = yazi.querySelector("h2, h3").textContent;
  sec("#pencere-yazi").replaceChildren(yazi.querySelector(".proje-yazi").cloneNode(true));
  cizimleriYap(sec("#pencere-yazi")); // kopyalanan tuvaller boş gelir
  if (ad === "proje-termimind") { // şifre gösteriminin pencereye ait ayrı bir kopyası
    const d = document.createElement("div"); d.className = "sifre"; sec("#pencere-yazi").append(d); sifreKur(d);
  }
  birak(); balonKapat(); // ördek kapının önünde beklesin
  pencere.showModal();
  sec(".pencere-ic").scrollTop = 0;
}
dugmeIceri.addEventListener("click", () => pencereAc("proje-" + dugmeIceri.dataset.proje));
dugmeKupa.addEventListener("click", () => pencereAc("proje-datahunter"));

// --- Bitty'nin menüsü ---
const menuAcik = () => !menu.hidden;
const menuSatirlari = () => [...(menuAna.hidden ? menuProje : menuAna).children];
function menuSayfa(projeler, satir = 0) {
  menuAna.hidden = projeler; menuProje.hidden = !projeler;
  sec("#menu-baslik").textContent = projeler ? "Projelerim" : "Bitty";
  balonYerlestir(); menuSatirlari()[satir].focus({ preventScroll: true });
  menu.scrollIntoView({ block: "nearest" }); // telefonda menünün altı ekranın dışında kalmasın
}
function menuAc() { konus(); balonSon = Infinity; menu.hidden = false; dugmeOrdek.setAttribute("aria-expanded", "true"); menuSayfa(false); }
function menuKapat(odakla) {
  if (odakla) dugmeOrdek.focus();
  menu.hidden = true; dugmeOrdek.setAttribute("aria-expanded", "false");
  balonKapat(); durusSec("dur"); sonIs = an; sahneCiz();
}
dugmeOrdek.addEventListener("click", () => (menuAcik() ? menuKapat(true) : menuAc()));
menu.addEventListener("click", (e) => {
  const s = e.target.closest("[role=menuitem]");
  if (!s) return;
  if (s.id === "menu-projelerim") return menuSayfa(true);
  if (s.id === "menu-geri") return menuSayfa(false);
  menuKapat(true);
  if (s.dataset.pencere) pencereAc(s.dataset.pencere);
  if (s.dataset.proje) git(s.dataset.proje);
});
menu.addEventListener("pointermove", (e) => { const s = e.target.closest("[role=menuitem]"); if (s && s !== document.activeElement) s.focus({ preventScroll: true }); });
addEventListener("pointerdown", (e) => { if (menuAcik() && !menu.contains(e.target) && e.target !== dugmeOrdek) menuKapat(); });
function menuTus(e) {
  const liste = menuSatirlari(), i = liste.indexOf(document.activeElement), n = liste.length, altta = menuAna.hidden;
  if (e.key === "Tab") return menuKapat(true); // odak Bitty'den sonraki yere geçer
  if (e.key === "Escape" || (e.key === "ArrowLeft" && altta)) altta ? menuSayfa(false) : menuKapat(true);
  else if (e.key === "ArrowDown") liste[(i + 1) % n].focus();
  else if (e.key === "ArrowUp") liste[i < 1 ? n - 1 : i - 1].focus();
  else if (e.key === "Home") liste[0].focus();
  else if (e.key === "End") liste[n - 1].focus();
  else if (e.key === "ArrowRight" && !altta && i === 0) menuSayfa(true);
  else if (!e.key.startsWith("Arrow")) return;
  e.preventDefault();
}
// Bitty projenin kapısına gider, varınca penceresi açılır. Hareket kapalıysa hemen oradadır.
function git(proje) {
  birak(); gecis = null;
  const [a, b] = YERLER.find((y) => y.proje === proje).kapi, v = Math.floor((a + b) / 2) - 20, ad = "proje-" + proje;
  const h = x + Math.trunc((v - x) / ADIM) * ADIM;
  if (durdu && v !== x) { tasi(Math.sign(v - x), Math.abs(v - x)); kam = kamHedef(); sahneCiz(); }
  if (durdu || h === x) return pencereAc(ad);
  hedef = h; varinca = ad;
  if (Math.abs(h - x) / ADIM > KOSU_EN_COK) gecis = { ms: 0, h, tasindi: false, bitti: false };
}
// Bulut geçişi. Bitty'nin gidişi yarıda bırakılırsa bulut yalnızca geçip gider.
function gecisIlerle(ms) {
  if (!gecis) return false;
  const g = gecis; g.ms += ms;
  if (!g.tasindi && g.ms >= BULUT.basla + BULUT.gel) {
    g.tasindi = true;
    if (varinca) { x = g.h - Math.sign(g.h - x) * ADIM * BULUT.adim; hedef = null; durusSec("dur"); sonIs = an; kam = kamHedef(); }
  }
  if (!g.bitti && g.ms >= BULUT.yuru) { g.bitti = true; if (varinca) hedef = g.h; }
  if (g.ms >= BULUT.basla + BULUT.gel + BULUT.dur + BULUT.git) gecis = null;
  return true;
}
function bulutGecisiCiz(ctx) {
  if (!gecis || gecis.ms < BULUT.basla) return;
  const { w, h } = sahne, t = gecis.ms - BULUT.basla, b = cizimHazir("perde " + w + " " + h, () => bulutPerdesi(w, h));
  const gelen = Math.min(1, t / BULUT.gel), giden = Math.max(0, (t - BULUT.gel - BULUT.dur) / BULUT.git);
  ctx.drawImage(b, Math.round(-PERDE_PAY - (1 - gelen) * (w + PERDE_PAY) + giden * (w + PERDE_PAY)), 0);
}
sec("#kapat").addEventListener("click", () => pencere.close());
pencere.addEventListener("close", () => sec("#pencere-yazi").replaceChildren()); // kutuya yazılanlar da silinir
pencere.addEventListener("click", (e) => { if (e.target === pencere) pencere.close(); }); // pencerenin dışına dokunma
function durusSec(d) { durus = d; basla = an; }

function tasi(yon, uzak) { sag = yon > 0; x += yon * uzak; sonIs = an; balonKapat(); }
const gidebilir = (yon) => x + yon * ADIM >= 0 && x + yon * ADIM <= enSag();

function balonKapat() { balon.textContent = ""; }
function konus() {
  birak(); sonIs = an; durusSec("kanat");
  balon.textContent = "Ben Bitty! Hatanı bana anlat, dinliyorum.";
  balonSon = Date.now() + 8000;
  balonYerlestir(); sahneCiz();
}
// Balonu ördeğin üstüne, açıksa menüyü de yanına koyar; ekran kenarından taşırmaz.
function balonYerlestir() {
  const k = sahne.kat, orta = (x + 19 - Math.round(kam)) * k, W = document.documentElement.clientWidth, en = balon.offsetWidth;
  let sol = Math.max(16, Math.min(W - en - 16, orta - en / 2));
  if (menuAcik()) {
    const mw = menu.offsetWidth, mh = menu.offsetHeight, yari = 20 * k + 12;
    let mx, my;
    if (W >= 700) { // menü balonun sağında, yer yoksa solunda
      if (sol + en + mw + 36 <= W) mx = sol + en + 16;
      else { sol = Math.max(sol, mw + 36); mx = sol - mw - 16; }
      my = Math.max(12, sahne.h * k - mh - 16);
    } else { // dar ekranda ördeğin yanında, yer yoksa altında
      my = sahne.y * k;
      if (orta + yari + mw + 8 <= W) mx = orta + yari;
      else if (orta - yari - mw >= 8) mx = orta - yari - mw;
      else { mx = Math.max(12, Math.min(W - mw - 12, orta - mw / 2)); my += 40 * k + 8; }
    }
    menu.style.left = mx + "px"; menu.style.top = my + "px";
  }
  balon.style.left = sol + "px";
  balon.style.top = sahne.y * k - balon.offsetHeight - 14 + "px";
  balon.style.setProperty("--uc", Math.max(16, Math.min(en - 24, orta - sol)) + "px");
}

// Çimene dokununca ördek oraya yürür. Hareket kapalıysa yürümeden oraya geçer.
tuval.addEventListener("click", (e) => {
  const t = tuval.getBoundingClientRect(), dx = Math.floor((e.clientX - t.left) / sahne.kat) + Math.round(kam), dy = Math.floor((e.clientY - t.top) / sahne.kat);
  // Tepenin kendisine dokunmak havayı değiştirir; önündeki çimene dokunmak ördeği yürütür.
  if (dy < sahne.zemin + 4 && tepeIzgarasi().al(dx - TEPE.x, dy - (sahne.zemin - 85)) !== ".") { havaDegistir(); return; }
  const v = Math.max(0, Math.min(enSag(), dx - 20));
  // Hedef, tam 3 piksellik adımlarla varılacak en yakın yerdir.
  birak();
  if (!durdu) { hedef = x + Math.trunc((v - x) / ADIM) * ADIM; if (hedef === x) hedef = null; return; }
  if (v !== x) { tasi(Math.sign(v - x), Math.abs(v - x)); durusSec("dur"); kam = kamHedef(); sahneCiz(); }
});
const YON = { ArrowLeft: -1, ArrowRight: 1 };
addEventListener("keydown", (e) => {
  if (pencere.open) return; // pencere açıkken tuşlar pencerenindir
  if (menuAcik()) return menuTus(e);
  const y = YON[e.key];
  if (e.key === "Escape") balonKapat();
  if (!y || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest("input")) return;
  e.preventDefault(); if (y !== tus) tusMs = 0; birak();
  if (!durdu) { tus = y; return; }
  const uzak = Math.min(9, y > 0 ? enSag() - x : x);
  if (uzak > 0) tasi(y, uzak);
  durusSec("dur"); kam = kamHedef(); sahneCiz();
});
addEventListener("keyup", (e) => { if (YON[e.key] === tus) tus = 0; });
addEventListener("blur", () => (tus = 0));

// Yürüyüş: kare değişimi ile 3 piksellik ilerleme hep aynı anda olur.
function yuruyusIlerle(ms) {
  tusMs = tus ? tusMs + ms : 0;
  let degisti = false;
  for (let m = ms; yuruyusAdimi(m); m = 0) degisti = true; // yavaş ekranda bir seferde iki adım gerekebilir
  return degisti;
}
function yuruyusAdimi(ms) {
  let yon = tus || (hedef === null ? 0 : Math.sign(hedef - x));
  if (yon && !gidebilir(yon)) { yon = 0; hedef = null; varinca = null; }
  const kosuyor = varinca ? !(gecis && gecis.tasindi) : tusMs > KOSU_BASLA_MS, sure = kosuyor ? KOSU_MS : YURU_MS;
  if (yon && durus !== "yuru") { durusSec("yuru"); kare = 7; yuruMs = sure; } // ilk adım hemen 1. kareyle başlar
  else if (durus === "yuru") yuruMs += ms;
  else return false;
  if (yuruMs < sure) return false;
  yuruMs -= sure;
  if (!yon) { durusSec("dur"); return true; } // son kare süresini doldurunca bize döner
  kare = (kare + 1) % 8;
  tasi(yon, ADIM);
  if (x === hedef) { const ad = varinca; birak(); if (ad) pencereAc(ad); }
  return true;
}
function sayacIlerle() {
  an++;
  if (durus === "kanat" && an - basla > 24) { durusSec("dur"); sonIs = an; }
  if (durus === "dur" && an - sonIs > 30) durusSec("laptop"); // 3 saniye durunca laptopunu açar
}

// --- Hareketi durdurma ve zamanlayıcı ---
const dugme = sec("#hareket");
function hareketAyarla(v) {
  durdu = v; document.body.classList.toggle("duruk", v); birak(); gecis = null; sonIs = an; durusSec("dur"); kam = kamHedef();
  if (v) havaTamamla(); // güneş, bulut ve rüzgâr da durur
  dugme.textContent = v ? "Hareketi başlat" : "Hareketi durdur";
  sahneCiz();
}
dugme.addEventListener("click", () => hareketAyarla(!durdu));
azHareket.addEventListener("change", (e) => hareketAyarla(e.matches));
addEventListener("resize", () => { sahneKur(); if (balon.textContent) balonYerlestir(); });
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
  const yeniKare = Math.floor(saat / KARE_MS) !== eskiKare;
  let ciz = gecisIlerle(ms);
  if (yuruyusIlerle(ms)) ciz = true;
  if (kameraIlerle(ms)) ciz = true;
  if (havaIlerle(ms)) ciz = true;
  if (hava && yeniKare && tepeGorunur()) ciz = true;
  if (anMs >= 100) { anMs -= 100; sayacIlerle(); ciz = true; }
  if (ciz) sahneCiz();
});
