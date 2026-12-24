// TermiMind gösteriminin kuralları: hangi yazı gizlenir, hangi komut tehlikelidir.
// Yalnızca metne bakar; hiçbir şeyi çalıştırmaz, göndermez, saklamaz. Testi: node --test testler/maskele.test.mjs

// "DB_PASSWORD=", "şifrem:", "api_key" gibi adlar. Türkçe harflerin büyükleri de tanınır.
const GIZLI_AD = "(?:password|passwd|pwd|parola|[şs][iıİ]\\u0307?fre|token|secret|(?:api|access|private)[ _-]?key)";
const AD_EKI = "(?:[_.-][\\p{L}\\p{N}_.-]*|\\p{N}+|key|value|s[iı]|[iı]?[mn]|[iı]?m[iı]z)?";
// Tırnaklı değer kapanış tırnağına kadar, tırnak kapanmamışsa sonuna kadar gizlenir.
const TIRNAKLI = "\"(?:\\\\.|[^\"\\\\])*(?:\"[^\\s,;)}\\]&]*|\\\\?$)|'(?:\\\\.|[^'\\\\])*(?:'[^\\s,;)}\\]&]*|\\\\?$)";
const SOZCUK = "(?:(?!&[\\w.-]+=)\\S)+";

// Her kural [desen, grup]: desenin o grubu gizlenir. d bayrağı grubun yerini verir.
const KURALLAR = [
  // ad=değer
  [new RegExp(`${GIZLI_AD}${AD_EKI}["']?\\s*={1,3}>?\\s*(${TIRNAKLI}|${SOZCUK})`, "dgiu"), 1],
  // ad: değer. Boşluklu şifreler açıkta kalmasın diye satırın sonuna kadar gizlenir.
  [new RegExp(`${GIZLI_AD}${AD_EKI}["']?\\s*:=?\\s*(${TIRNAKLI}|[^\\s"'][^\\n]*)`, "dgiu"), 1],
  // --password değer
  [new RegExp(`--[\\w-]*${GIZLI_AD}[\\w-]*\\s+(${TIRNAKLI}|(?!-)\\S+)`, "dgiu"), 1],
  [/authorization["']?\s*[:=]\s*["']?(\S[^\n]*)/dgi, 1],
  [/\bbearer\s+([\w.~+/=-]{12,})/dgi, 1],
  // bağlantı içindeki şifre: kullanıcı:şifre@adres. ":8080/" gibi kapı numaraları şifre değildir.
  [/:\/\/[^\s/:@[]*:(?!\d{1,5}(?:[/?#\s]|$))(\S+(?=@)|\S+)/dg, 1],
  // bilinen token biçimleri
  [/(?:^|[^\w-])(sk-[\w-]{8,})/dg, 1], // OpenAI, Anthropic
  [/\b((?:sk|pk|rk)_(?:live|test)_\w+)/dg, 1], // Stripe
  [/\b(gh[pousr]_\w+|github_pat_\w+|glpat-[\w-]+)/dg, 1], // GitHub, GitLab
  [/\b(xox[abeoprs]-[\w-]+)/dg, 1], // Slack
  [/\b((?:AKIA|ASIA)[A-Z0-9]{8,})/dg, 1], // AWS
  [/\b(AIza[\w-]{16,})/dg, 1], // Google
  [/\b((?:hf|npm)_[A-Za-z0-9]{16,})/dg, 1], // Hugging Face, npm
  [/\b(\d{8,10}:[\w-]{30,})/dg, 1], // Telegram botu
  [/\b(eyJ[\w-]{8,}(?:\.[\w-]*)*)/dg, 1], // JWT
  [/(-----BEGIN [A-Z ]*PRIVATE KEY-----[^]*)/dg, 1],
];

// Metni parçalara ayırır: { metin } olduğu gibi gösterilir, { gizli: true } gizlenen yerdir.
// Gizli parça değeri de uzunluğunu da taşımaz.
function maskele(girdi) {
  const s = girdi.normalize("NFC"), yerler = [];
  for (const [desen, grup] of KURALLAR) for (const m of s.matchAll(desen)) yerler.push(m.indices[grup]);
  yerler.sort((a, b) => a[0] - b[0]);
  const parcalar = []; let son = 0, gizliSon = -1;
  for (const [a, b] of yerler) {
    if (a > gizliSon) {
      if (a > son) parcalar.push({ metin: s.slice(son, a) });
      parcalar.push({ gizli: true });
    }
    gizliSon = Math.max(gizliSon, b); son = gizliSon;
  }
  if (son < s.length) parcalar.push({ metin: s.slice(son) });
  return parcalar;
}

// Tehlikeli komutun sade açıklaması; tehlikeli değilse null. Komut yalnızca metin olarak okunur.
const SILER = "Bu komut hedefteki her şeyi sormadan siler. Geri dönüşü yoktur.";
const TEHLIKELER = [
  [/\brm\s+(?=(?:.*\s)?(?:-\w*r|--recursive))(?=(?:.*\s)?(?:-\w*f|--force))(?:-\S+\s+)+["']?\/\*?["']?(?=\s|$|[;&|])/i, "Bu komut bilgisayardaki bütün dosyaları sormadan silmeye çalışır. Geri dönüşü yoktur."],
  [/\brm\s+(?=(?:.*\s)?(?:-\w*r|--recursive))(?=(?:.*\s)?(?:-\w*f|--force))/i, SILER],
  [/\bremove-item\b(?=.*\s-r)(?=.*\s-fo)/i, SILER],
  [/\b(?:rd|rmdir|del)\b(?=.*\s\/s)(?=.*\s\/q)/i, SILER],
  [/\bmkfs(?:\.\w+)?\s|\bdd\s.*\bof=\/dev\/(?!null)|\bformat\s+[a-z]:/i, "Bu komut diskin içindeki her şeyi siler. Geri dönüşü yoktur."],
  [/\b(?:curl|wget)\b.*\|\s*(?:sudo\s+)?(?:ba|z)?sh\b/i, "Bu komut internetten inen bir dosyayı içine bakmadan çalıştırır."],
  [/:\s*\(\s*\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/, "Bu komut kendini durmadan çoğaltır ve bilgisayarı kilitler."],
];
function tehlike(girdi) { const t = TEHLIKELER.find(([desen]) => desen.test(girdi)); return t ? t[1] : null; }

if (typeof module !== "undefined") module.exports = { maskele, tehlike }; // testler için
