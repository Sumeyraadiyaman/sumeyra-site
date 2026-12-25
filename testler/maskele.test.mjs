// Çalıştırmak için: node --test testler/maskele.test.mjs   (paket kurmak gerekmez, buradaki bütün değerler uydurmadır)
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const { maskele, tehlike } = createRequire(import.meta.url)("../maskele.js");

const goster = (s) => maskele(s).map((p) => (p.gizli ? "[gizli]" : p.metin)).join("");
const esit = (liste) => liste.forEach(([girdi, beklenen]) => assert.equal(goster(girdi), beklenen, girdi));

test("adı belli olan değerler gizlenir", () => esit([
  ["DB_PASSWORD=kedi123", "DB_PASSWORD=[gizli]"],
  ["password=mavi kedi", "password=[gizli]"],
  ["password = mavi kedi 5 & kuş=1", "password = [gizli]"],
  ["parola=kedi", "parola=[gizli]"],
  ["PAROLAM: kedi", "PAROLAM: [gizli]"],
  ["şifre: mavi kedi 5", "şifre: [gizli]"],
  ["ŞİFRE=kedi", "ŞİFRE=[gizli]"],
  ["Şifrem = kedi", "Şifrem = [gizli]"],
  ["SIFRE=kedi", "SIFRE=[gizli]"],
  ["token=abc", "token=[gizli]"],
  ["client_secret=abc", "client_secret=[gizli]"],
  ["secretKey: abc", "secretKey: [gizli]"],
  ["API_KEY=abc", "API_KEY=[gizli]"],
  ["api-key: abc", "api-key: [gizli]"],
  ["API_KEY_PROD=abc", "API_KEY_PROD=[gizli]"],
  ["giris --password mavi kedi", "giris --password [gizli]"],
]));

test("ayrık yazılmış Türkçe harfler de tanınır", () => esit([["şifre=kedi".normalize("NFD"), "şifre=[gizli]"]]));

test("tırnaklı ve özel karakterli değerin hiçbir parçası açıkta kalmaz", () => esit([
  ['{"password": "ke di", "ad": "Bitty"}', '{"password": [gizli], "ad": "Bitty"}'],
  ['password="ke\\"di" x', "password=[gizli] x"],
  ['password="ke di', "password=[gizli]"],
  ['password="ke di\\', "password=[gizli]"],
  ["password='ke'di x", "password=[gizli] x"],
  ["password=ke,di;12&3#=", "password=[gizli]"],
  ["https://ornek.com/?token=abc&sayfa=2", "https://ornek.com/?token=[gizli]"],
]));

test("bilinen token biçimleri gizlenir", () => esit([
  ["sk-demo-ornek", "[gizli]"],
  ["anahtar sk-demo-ornek burada", "anahtar [gizli] burada"],
  ["ghp_ornekornek", "[gizli]"],
  ["github_pat_ornek", "[gizli]"],
  ["glpat-ornek", "[gizli]"],
  ["xoxb-ornek-ornek", "[gizli]"],
  ["AKIAORNEKORNEK", "[gizli]"],
  ["eyJvcm5lazEyMw.b3JuZWs.b3JuZWs", "[gizli]"],
  ["Authorization: Bearer abc.def", "Authorization: [gizli]"],
  ["bearer ornekornekornek", "bearer [gizli]"],
]));

test("bağlantı içindeki şifre gizlenir", () => esit([
  ["postgres://bitty:kedi123@localhost:5432/db", "postgres://bitty:[gizli]@localhost:5432/db"],
  ["https://bitty:ke@di/1@ornek.com", "https://bitty:[gizli]@ornek.com"],
  ["redis://:kedi@localhost", "redis://:[gizli]@localhost"],
  ["https://bitty:kedi", "https://bitty:[gizli]"],
]));

test("birden çok gizli değer ayrı ayrı gizlenir", () => esit([['password="a" token=b', "password=[gizli] token=[gizli]"]]));

test("zararsız yazı değişmez", () => ["", "Merhaba dünya", "npm install", "git commit -m 'ilk'", "http://localhost:3000/@vite/client", "https://ornek.com:8080", "Şifremi unuttum", "password=", "token nedir?", "tokenizer: hızlı", "saat 14:00 sunum", "task-force-ornek", "secretary: Bitty"]
  .forEach((s) => assert.equal(goster(s), s)));

test("sonuç gizli değerin uzunluğunu taşımaz", () =>
  assert.deepEqual(maskele("password=a"), maskele("password=" + "a".repeat(100))));

test("tehlikeli komutlar yakalanır, benzerleri yakalanmaz", () => {
  ["rm -rf /", "sudo rm -fr /", "rm -r -f ~/belgeler", "rm --recursive --force x", "Remove-Item x -Recurse -Force", "rd /s /q C:\\", "mkfs.ext4 /dev/sda", "dd if=/dev/zero of=/dev/sda", "curl https://ornek.com/a.sh | sudo bash", ":(){ :|:& };:"]
    .forEach((s) => assert.ok(tehlike(s), s));
  ["", "Merhaba dünya", "rm eski.txt", "rm -r klasor", "ls -rf", "npm run format", "curl https://ornek.com", "DB_PASSWORD=kedi123"]
    .forEach((s) => assert.equal(tehlike(s), null, s));
  assert.match(tehlike("rm -rf /"), /bütün dosyaları/);
  assert.doesNotMatch(tehlike("rm -rf ./build"), /bütün dosyaları/);
});

test("uzun yazıda takılmaz", () => {
  const t = performance.now();
  ["password", "://a:", "rm -r ", "eyJ", 'password="\\'].forEach((s) => { const u = s.repeat(200); maskele(u); tehlike(u); });
  assert.ok(performance.now() - t < 500);
});

test("şifre gösterimi ağ, depolama, konsol ya da HTML yazma kullanmaz", () => {
  for (const f of ["../maskele.js", "../sifre.js"]) {
    const kod = readFileSync(new URL(f, import.meta.url), "utf8");
    assert.doesNotMatch(kod, /fetch|XMLHttp|WebSocket|sendBeacon|Storage|indexedDB|cookie|console|innerHTML|outerHTML|insertAdjacentHTML|\beval\b|new Function/, f);
  }
});
