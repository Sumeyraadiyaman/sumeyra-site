// Bitty'nin rafları: çizimleri yerleştirir, nesneye tıklayınca pencereyi açar.

// data-cizim yazan her tuvali çizer. Büyütmeyi CSS'teki --kat yapar.
function cizimleriYap(kap) {
  kap.querySelectorAll("canvas[data-cizim]").forEach((c) => {
    RAF_CIZIMLERI[c.dataset.cizim]().ciz(c);
    c.style.width = "calc(" + c.width + "px * var(--kat))"; c.style.height = "calc(" + c.height + "px * var(--kat))";
  });
}
cizimleriYap(document.querySelector("main"));

document.querySelectorAll(".nesne").forEach((d) => d.addEventListener("click", () => pencereAc(d.dataset.pencere)));

// Toprak kesiti sahnenin piksel boyutunu kullanır, böylece çimen kesintisiz görünür.
function toprakKur() {
  const c = sec("#toprak");
  toprak(sahne.w).ciz(c);
  c.style.width = c.width * sahne.kat + "px"; c.style.height = c.height * sahne.kat + "px";
}
toprakKur(); addEventListener("resize", toprakKur);

// Terminalin üstüne gelince ekrandaki çiçek baştan açar.
{
  const dugme = sec('[data-pencere="proje-termimind"].nesne'), c = dugme.querySelector("canvas");
  let kare = 8, sayac = 0;
  const ac = () => {
    if (durdu || sayac) return;
    kare = 0;
    sayac = setInterval(() => { terminal(kare).ciz(c); if (kare++ >= 8) { clearInterval(sayac); sayac = 0; } }, KARE_MS);
  };
  dugme.addEventListener("pointerenter", ac); dugme.addEventListener("focus", ac);
}

// Rafta oturan Bitty arada göz kırpar.
{
  const c = sec(".oturan"), ciz = (kirp) => oturanBitty(kirp).ciz(c);
  setInterval(() => { if (!durdu && !document.hidden) { ciz(true); setTimeout(ciz, 180, false); } }, 4200);
}
