// Kartpostaldaki "E-posta" bağlantısı: posta programını açar, adresi panoya da kopyalar.
// Kartpostalın penceredeki kopyasında da çalışsın diye tıklama belgenin tamamında dinlenir.
const KOPYA_MS = 2500;
let kopyaSayac = 0;
const kopyaSil = () => { clearTimeout(kopyaSayac); document.querySelectorAll(".kopyalandi").forEach((y) => (y.textContent = "")); };
document.addEventListener("click", kopyaSil, true); // önceki yazı kalmasın, yeniden kopyalanınca tekrar duyurulsun
document.addEventListener("click", async (e) => {
  const bag = e.target.closest('.kartpostal a[href^="mailto:"]');
  if (!bag) return;
  try { await navigator.clipboard.writeText(bag.getAttribute("href").slice("mailto:".length)); } catch { return; } // kopyalanamadıysa yazı çıkmaz
  kopyaSil();
  bag.parentElement.querySelector(".kopyalandi").textContent = "Adres kopyalandı";
  kopyaSayac = setTimeout(kopyaSil, KOPYA_MS);
});
