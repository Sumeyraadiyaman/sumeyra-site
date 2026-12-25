// Bitty raflarda: gelinen nesnenin yanına yürür, başka rafa bulutla geçer ve nesneye göre tepki verir.
// Kendi saydam tuvalinde çizilir; tuval o an bulunduğu rafın üstünde durur ve tıklamaları engellemez.

const RAF_BOY = 84; // tuvalin yüksekliği: Bitty, şemsiye ve uçan kuş sığar
const RAF_ADIM_MS = 32; // bir adım yine tam 3 piksel
const NIYET_MS = 140; // fare bir nesnede bu kadar durunca Bitty yola çıkar; hızlı geçişler sayılmaz
const POF_MS = 130; // bulut geçişinin dört karesinden biri
const TEPKILER = {
  "proje-termimind": { tur: "laptop", ms: 3400 },
  "proje-gorev-botu": { tur: "kanat", balon: "Görev tamam!" },
  "proje-hava": { tur: "semsiye", ms: 2800 },
  "proje-kernel-bank": { tur: "para", ms: 1500 },
  "ders-cicek": { tur: "kanat", balon: "Bu bir ayçiçeği!" },
  "ders-yuz": { tur: "kanat", balon: "Beni tanıdın mı?" },
  "ders-chatbot": { tur: "kanat", balon: "Vak!" },
  "ders-kus": { tur: "kus", ms: 2400 },
  "proje-datahunter": { tur: "kanat", balon: "Birinci olduk!" },
};
const KANAT_MS = 2600;

const rafAna = sec("main"), nesneler = [...document.querySelectorAll(".nesne")];
const rafTuval = document.createElement("canvas"), rafBalon = document.createElement("p");
rafTuval.className = "raf-bitty"; rafBalon.className = "raf-balon";
[rafTuval, rafBalon].forEach((o) => { o.setAttribute("aria-hidden", "true"); rafAna.append(o); });

// is: "dur" | "yuru" | "bulut" | "tepki". n: gidilen ya da yanında durulan nesne, sonra: bulut bitince gidilecek nesne
const gezen = { n: nesneler[0], x: 0, hx: 0, sag: false, is: "dur", ms: 0, kare: 0, adim: 0, sonra: null };
let bulunanRaf = null, rafNiyet = 0, rafDonuyor = false, rafOnce = 0, acilanNesne = null;

// Nesnenin durduğu raf sırası. Ölçüler rafın kendi pikseliyledir.
function rafOlc(n) {
  const ana = rafAna.getBoundingClientRect(), ul = n.closest(".raf"), u = ul.getBoundingClientRect(), kat = Number(getComputedStyle(ul).getPropertyValue("--kat"));
  const ust = (d) => d.lastElementChild.getBoundingClientRect().top - ana.top, taban = ust(n);
  const parcalar = nesneler.filter((d) => d.closest(".raf") === ul && Math.abs(ust(d) - taban) < 4).map((d) => {
    const c = d.firstElementChild, k = c.getBoundingClientRect();
    return { n: d, sol: Math.round((k.left - u.left) / kat), sag: Math.round((k.right - u.left) / kat), boy: c.height };
  });
  return { ul, kat, taban, sol: u.left - ana.left, en: Math.floor(u.width / kat), parcalar };
}
const rafParcasi = (r, n) => r.parcalar.find((p) => p.n === n);

// Bitty nesnenin sağındaki ya da solundaki boşlukta durur. İkisi de uygunsa yakın olanı seçer. Gövdesi 32 piksel geniştir.
function yerBul(r, n, x) {
  const i = r.parcalar.findIndex((p) => p.n === n), p = r.parcalar[i], once = r.parcalar[i - 1], sonraki = r.parcalar[i + 1];
  const sagda = (sonraki ? sonraki.sol : r.en - 2) - p.sag, solda = p.sol - (once ? once.sag : 2);
  const pay = (bosluk) => Math.max(0, Math.min(6, Math.floor((bosluk - 32) / 2)));
  const yerler = [{ bosluk: sagda, x: p.sag + pay(sagda) - 7 }, { bosluk: solda, x: p.sol - pay(solda) - 33 }];
  const uygun = yerler.filter((y) => y.bosluk >= 32);
  if (!uygun.length) return yerler.sort((a, c) => c.bosluk - a.bosluk)[0].x;
  return (x === null ? uygun.sort((a, c) => c.bosluk - a.bosluk) : uygun.sort((a, c) => Math.abs(a.x - x) - Math.abs(c.x - x)))[0].x;
}
function rafaGec(r) {
  bulunanRaf = r;
  rafTuval.width = r.en; rafTuval.height = RAF_BOY;
  Object.assign(rafTuval.style, { width: r.en * r.kat + "px", height: RAF_BOY * r.kat + "px", left: r.sol + "px", top: r.taban - RAF_BOY * r.kat + "px" });
}
const nesneyeBak = () => { const p = rafParcasi(bulunanRaf, gezen.n); gezen.sag = (p.sol + p.sag) / 2 > gezen.x + 20; };

function rafCiz(kirp) {
  const ctx = rafTuval.getContext("2d"), t = gezen.ms, yer = RAF_BOY - 38;
  ctx.clearRect(0, 0, bulunanRaf.en, RAF_BOY);
  const koy = (durus, kare = 0) => ctx.drawImage(ordekCizimi(durus, kare, gezen.sag), gezen.x, yer);
  if (gezen.is === "yuru") return ctx.drawImage(yuruyusCizimi(gezen.kare, gezen.sag), gezen.x - 4, yer - 8);
  if (gezen.is === "bulut") {
    const asama = Math.floor(t / POF_MS), buyuk = asama === 1 || asama === 2;
    if (!buyuk) koy("dur");
    return ctx.drawImage(cizim("pof " + buyuk, () => pofBulutu(buyuk ? 1 : 0)), gezen.x - 4, yer - 4);
  }
  if (gezen.is !== "tepki") return koy(kirp ? "kirp" : "dur");
  const { tur } = TEPKILER[gezen.n.dataset.pencere], p = rafParcasi(bulunanRaf, gezen.n), orta = Math.round((p.sol + p.sag) / 2);
  if (tur === "kanat") koy("kanat", Math.floor(t / 320) % 2);
  if (tur === "laptop") koy("laptop", t < 600 ? Math.floor(t / 200) : 2 + (Math.floor(t / 320) % 3 === 0 ? 1 : 0));
  if (tur === "semsiye") {
    const k = Math.min(2, Math.floor(t / 160));
    ctx.drawImage(cizim("semsiye " + k + gezen.sag, () => (gezen.sag ? aynala(semsiyeli(k)) : semsiyeli(k))), gezen.x - (gezen.sag ? 8 : 0), yer - SEMSIYE_PAY);
  }
  if (tur === "para") {
    koy(t < 1100 ? "kanat" : "dur", t < 300 ? 0 : 1);
    const o = (t - 250) / 750; // para kanattan çıkar, yay çizip kasanın üstünde kaybolur
    if (o > 0 && o < 1) {
      const x0 = gezen.x + (gezen.sag ? 6 : 31), y0 = yer + 6, y1 = RAF_BOY - p.boy - 6;
      ctx.drawImage(cizim("para " + (Math.floor(t / 90) % 2), () => dikdortgen(Math.floor(t / 90) % 2 ? PARA_YAN : PARA)), Math.round(x0 + (orta - x0) * o) - 3, Math.round(y0 + (y1 - y0) * o - 20 * Math.sin(Math.PI * o)));
    }
  }
  if (tur === "kus") { // Bitty'nin üstünden dolanıp yerine konar
    const o = t / TEPKILER["ders-kus"].ms, yon = gezen.x + 20 < orta ? -1 : 1, geri = o > 0.5;
    const kx = Math.round(p.sol + yon * 27 * (1 - Math.cos(2 * Math.PI * o))), ky = Math.round(RAF_BOY - 28 - 48 * Math.max(0, Math.sin(Math.PI * o)) ** 0.45);
    gezen.sag = kx + 17 > gezen.x + 20;
    koy("dur");
    const sagaBak = (yon > 0) !== geri, k = Math.floor(t / 110) % 2 === 1;
    ctx.drawImage(cizim("kus " + k + sagaBak, () => (sagaBak ? kus(k) : aynala(kus(k)))), kx, Math.max(0, ky));
  }
}

function balonYaz(metin) {
  rafBalon.textContent = metin || "";
  if (!metin) return;
  const en = rafBalon.offsetWidth, orta = bulunanRaf.sol + (gezen.x + 20) * bulunanRaf.kat, sol = Math.max(8, Math.min(rafAna.clientWidth - en - 8, orta - en / 2));
  // Yandaki nesnelerin üstüne binmesin diye en yükseğinin üstünde durur.
  const boy = Math.max(38, ...bulunanRaf.parcalar.filter((p) => bulunanRaf.sol + p.sol * bulunanRaf.kat < sol + en && bulunanRaf.sol + p.sag * bulunanRaf.kat > sol).map((p) => p.boy));
  rafBalon.style.left = Math.round(sol) + "px"; rafBalon.style.top = Math.round(bulunanRaf.taban - boy * bulunanRaf.kat - rafBalon.offsetHeight - 11) + "px";
  rafBalon.style.setProperty("--uc", orta - sol + "px");
}
const kusuGizle = (v) => nesneler.forEach((d) => d.classList.toggle("ucuyor", v && d === gezen.n));

function isSec(is) { gezen.is = is; gezen.ms = 0; }
function rafDur() { clearTimeout(rafNiyet); gezen.sonra = null; kusuGizle(false); balonYaz(""); isSec("dur"); rafCiz(); }
function tepkiVer() {
  nesneyeBak();
  if (pencere.open) return rafDur(); // pencerenin arkasında oynamaz, kapanınca oynar
  isSec("tepki");
  const t = TEPKILER[gezen.n.dataset.pencere];
  balonYaz(t.balon); kusuGizle(t.tur === "kus");
}
function rafaGit(n) {
  clearTimeout(rafNiyet);
  if (durdu) return;
  if (gezen.is === "bulut") { gezen.sonra = n === gezen.n ? null : n; return; }
  if (n === gezen.n && gezen.is !== "dur") return;
  kusuGizle(false); balonYaz("");
  const r = rafOlc(n), ayniRaf = r.ul === bulunanRaf.ul && Math.abs(r.taban - bulunanRaf.taban) < 4;
  gezen.n = n;
  if (!ayniRaf) { gezen.yeni = r; isSec("bulut"); }
  else { gezen.hx = yerBul(bulunanRaf, n, gezen.x); if (gezen.hx === gezen.x) tepkiVer(); else if (gezen.is !== "yuru") { isSec("yuru"); gezen.kare = 0; gezen.adim = 0; } }
  if (!rafDonuyor) { rafDonuyor = true; rafOnce = performance.now(); requestAnimationFrame(rafDongu); }
}
function rafIlerle(ms) {
  gezen.ms += ms;
  if (gezen.is === "yuru") {
    for (gezen.adim += ms; gezen.adim >= RAF_ADIM_MS && gezen.is === "yuru"; gezen.adim -= RAF_ADIM_MS) {
      const fark = gezen.hx - gezen.x;
      if (Math.abs(fark) < 3) { gezen.x = gezen.hx; tepkiVer(); } else { gezen.sag = fark > 0; gezen.x += 3 * Math.sign(fark); gezen.kare = (gezen.kare + 1) % 8; }
    }
  } else if (gezen.is === "bulut") {
    if (gezen.yeni && gezen.ms >= 2 * POF_MS) {
      if (gezen.sonra) { gezen.n = gezen.sonra; gezen.sonra = null; gezen.yeni = rafOlc(gezen.n); } // yolda fikir değiştiyse doğrudan oraya
      rafaGec(gezen.yeni); gezen.yeni = null; gezen.x = yerBul(bulunanRaf, gezen.n, null); nesneyeBak();
    }
    if (gezen.ms >= 4 * POF_MS) { const s = gezen.sonra; gezen.sonra = null; if (s) { isSec("dur"); rafaGit(s); } else tepkiVer(); }
  } else if (gezen.is === "tepki" && gezen.ms >= (TEPKILER[gezen.n.dataset.pencere].ms || KANAT_MS)) { nesneyeBak(); rafDur(); }
}
function rafDongu(t) {
  const ms = Math.max(0, Math.min(t - rafOnce, 100)); rafOnce = t;
  rafIlerle(ms); rafCiz();
  rafDonuyor = gezen.is !== "dur";
  if (rafDonuyor) requestAnimationFrame(rafDongu);
}

nesneler.forEach((n) => {
  n.addEventListener("pointerenter", (e) => { if (e.pointerType === "touch") return; clearTimeout(rafNiyet); rafNiyet = setTimeout(rafaGit, NIYET_MS, n); });
  n.addEventListener("focus", () => { if (!n.matches(":focus-visible")) return; clearTimeout(rafNiyet); rafNiyet = setTimeout(rafaGit, NIYET_MS, n); });
  // Pencereyi bulunanRaf.js hemen açar; Bitty arkada yola çıkar, tepkisini pencere kapanınca verir.
  n.addEventListener("click", () => { acilanNesne = n; rafaGit(n); });
});
pencere.addEventListener("close", () => {
  const n = acilanNesne; acilanNesne = null;
  if (!n || durdu) return;
  if (gezen.n === n && gezen.is === "tepki") isSec("dur");
  rafaGit(n);
});
dugme.addEventListener("click", () => { if (durdu) rafDur(); });
azHareket.addEventListener("change", () => { if (durdu) rafDur(); });
// Yazı tipi yüklenince ya da ekran boyutu değişince Bitty yanındaki nesneye göre yeniden yerleşir.
function rafYerles() { gezen.yeni = null; rafaGec(rafOlc(gezen.n)); gezen.x = yerBul(bulunanRaf, gezen.n, null); nesneyeBak(); rafDur(); }
rafYerles();
new ResizeObserver(rafYerles).observe(rafAna);
// Dururken arada göz kırpar.
setInterval(() => { if (!durdu && !document.hidden && gezen.is === "dur") { rafCiz(true); setTimeout(() => { if (gezen.is === "dur") rafCiz(); }, 180); } }, 4200);
