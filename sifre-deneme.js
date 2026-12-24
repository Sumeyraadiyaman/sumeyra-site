// "Bir şifre yaz, çiçek açsın": TermiMind'ın maskelemesinin küçük gösterimi.
// Kurallar maskele.js'te. Yazılanlar yalnızca kutunun içinde durur; sonuca maskelenmiş hâli textContent ile yazılır.
// Rakamlar rastgeledir ve çiçek sayısı hep beştir; ikisi de gizli değer hakkında bir şey söylemez.

const ORNEKLER = [["Şifre", "DB_PASSWORD=kedi123"], ["Token", "sk-demo-ornek"], ["Tehlikeli komut", "rm -rf /"]];
const DEMET = ["mavi", "lale", "papatya", "sari", "mavi"]; // hep 5 çiçek
const DEMET_EN = DEMET.length * 15, DEMET_BOY = 22;
const DAGILMA_MS = 500, RAKAM_MS = 1000, SIRA_MS = 120; // rakamlar yayılır, bekler; çiçekler soldan sırayla açar
const ACMA_MS = KARE_MS, DEMET_SON = RAKAM_MS + SIRA_MS * (DEMET.length - 1) + ACMA_MS * 9;

// ms: gizli değer yazılalı geçen süre
function demetCiz(ctx, ms) {
  ctx.clearRect(0, 0, DEMET_EN, DEMET_BOY);
  DEMET.forEach((tur, i) => {
    const acma = Math.floor((ms - RAKAM_MS - i * SIRA_MS) / ACMA_MS);
    if (acma >= 0) { const k = Math.min(8, acma); ctx.drawImage(cizim("acilma " + tur + k, () => dikdortgen(ACILMA[tur][k])), i * 15, 0); return; }
    // Her çiçeğin yerinde iki rakam vardır; ortadan başlayıp yerlerine dağılırlar.
    [0, 1].forEach((j) => {
      const p = Math.min(1, ms / DAGILMA_MS), hx = i * 15 + 1 + j * 7, hy = 13 - ((i * 2 + j) * 5) % 12, bas = DEMET_EN / 2 - 2;
      const bir = Math.random() < 0.5;
      ctx.drawImage(cizim("rakam " + bir, () => dikdortgen(bir ? BIR : SIFIR)), Math.round(bas + (hx - bas) * p), Math.round(8 + (hy - 8) * p));
    });
  });
}

let denemeNo = 0;
function sifreDenemesi(kap) {
  const no = ++denemeNo, yap = (etiket, ozellik = {}, ...icerik) => { const e = Object.assign(document.createElement(etiket), ozellik); e.append(...icerik); return e; };
  const kutu = yap("input", { type: "text", id: "deneme-kutu-" + no, maxLength: 200, autocomplete: "off", spellcheck: false, value: ORNEKLER[0][1] });
  kutu.setAttribute("autocapitalize", "off"); kutu.setAttribute("autocorrect", "off"); kutu.setAttribute("aria-describedby", "deneme-not-" + no);
  const sonuc = yap("p", { className: "deneme-sonuc" }), uyari = yap("div", { className: "deneme-uyari", hidden: true }), duyuru = yap("p", { className: "gizli" });
  duyuru.setAttribute("role", "status");
  const dugmeler = ORNEKLER.map(([ad, deger]) => {
    const d = yap("button", { type: "button" }, ad);
    d.addEventListener("click", () => { kutu.value = deger; demetler = []; yenile(true); });
    return d;
  });
  const ornekler = yap("div", { className: "deneme-ornekler" }, ...dugmeler);
  ornekler.setAttribute("role", "group"); ornekler.setAttribute("aria-label", "Örnekler");
  kap.replaceChildren(
    yap("h3", {}, yap("label", { htmlFor: kutu.id }, "Bir şifre yaz, çiçek açsın")), kutu, ornekler,
    yap("p", { className: "deneme-etiket" }, "TermiMind’ın gördüğü"), sonuc, uyari,
    yap("p", { className: "deneme-not", id: "deneme-not-" + no }, "Gerçek şifreni yazma. Yazdıkların tarayıcından çıkmaz, kaydedilmez. Bu, TermiMind’ın küçük bir gösterimidir."),
    duyuru);

  // demetler: ekrandaki her gizli değer için { ctx, ms }. Yazmaya devam edince animasyon baştan başlamaz.
  let demetler = [], bekleyen = 0, donuyor = false, gorundu = false, once = 0, sonRakam = 0;
  function yenile(duyur) {
    const parcalar = maskele(kutu.value), aciklama = tehlike(kutu.value), eski = demetler;
    demetler = [];
    sonuc.replaceChildren(...parcalar.map((p) => {
      if (!p.gizli) return yap("span", {}, p.metin);
      const c = yap("canvas", { width: DEMET_EN, height: DEMET_BOY }), d = eski[demetler.length] || { ms: 0 };
      c.setAttribute("role", "img"); c.setAttribute("aria-label", "gizlendi");
      d.ctx = c.getContext("2d"); demetler.push(d); demetCiz(d.ctx, durdu ? DEMET_SON : d.ms);
      return c;
    }));
    uyari.hidden = !aciklama;
    uyari.replaceChildren(...(aciklama ? [yap("strong", {}, "Tehlikeli komut"), yap("p", {}, aciklama)] : []));
    clearTimeout(bekleyen);
    // Ekran okuyucuya, yazma durunca, yalnızca maskelenmiş hâl söylenir.
    if (duyur) bekleyen = setTimeout(() => {
      duyuru.textContent = (aciklama ? "Tehlikeli komut. " + aciklama + " " : "") + "TermiMind’ın gördüğü: " + parcalar.map((p) => (p.gizli ? "gizlendi" : p.metin)).join(" ");
    }, 700);
    baslat();
  }
  function baslat() { if (!donuyor && gorundu && demetler.some((d) => d.ms < DEMET_SON)) { donuyor = true; once = performance.now(); requestAnimationFrame(dongu); } }
  function dongu(t) {
    donuyor = false;
    if (!kap.isConnected) return;
    const ms = Math.max(0, Math.min(t - once, 100)); once = t; sonRakam += ms;
    const ciz = sonRakam >= ACMA_MS; if (ciz) sonRakam = 0; // rakamlar titremesin diye kareler 80 ms arayla çizilir
    demetler.forEach((d) => {
      if (d.ms >= DEMET_SON) return;
      d.ms = durdu ? DEMET_SON : Math.min(DEMET_SON, d.ms + ms);
      if (ciz || d.ms === DEMET_SON) demetCiz(d.ctx, d.ms);
    });
    if (demetler.some((d) => d.ms < DEMET_SON)) { donuyor = true; requestAnimationFrame(dongu); }
  }
  kutu.addEventListener("input", () => yenile(true));
  // Çiçekler ancak deneme ekrana gelince açmaya başlar.
  const goz = new IntersectionObserver((g) => { if (g.some((k) => k.isIntersecting)) { goz.disconnect(); gorundu = true; baslat(); } });
  goz.observe(sonuc);
  yenile(false);
}
sifreDenemesi(sec("#deneme"));
