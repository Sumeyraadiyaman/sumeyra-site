# Notlar

Sümeyra Adıyaman'ın portfolyo sitesi: ördeğin gezdiği küçük bir piksel dünya. Hedef kitle, staj ve iş için bakan kişiler.
Düz HTML, CSS ve JavaScript; paket veya kurulum yok. Görmek için `index.html` dosyasına çift tıkla.

## Ne yapıldı?

- **Ördek (adı Bitty):** yürüme, göz kırpma, kanat sallama, laptop açma. Ok tuşları, dokunma ve tıklamayla çalışır.
- **Dünya:** TermiMind atölyesi, gorev-botu postanesi, Hava tepesi, Kernel Bank ve yolun sonunda kupa. Görüntü ördeği yumuşakça izler.
- **Hava:** tepeye tıklayınca güneş, yağmur, kar. Güneş denizin arkasından doğar; tulum, rüzgârölçer ve bulutlar aynı rüzgârla hareket eder.
- **Bitty'nin menüsü:** Bitty'ye tıklayınca açılır: Projelerim, Hakkımda, GitHub, İletişim. Projeyi seçince Bitty oraya koşar, varınca pencere açılır. Aynı yazılara sayfanın üstündeki bağlantılarla da inilir.
- **Şifre gösterimi:** TermiMind penceresinde ve alttaki yazının yanında. Gizli değer 0 ve 1'lere, sonra hep 5 çiçeğe dönüşür. Yazılan hiçbir şey kaydedilmez, tarayıcıdan çıkmaz.
- **"İçeri bak" düğmesi:** ördek bir yerin önüne gelince çıkar, projenin yazısını piksel çerçeveli pencerede açar. Kupaya tıklayınca da aynı pencere açılır. Yazılar `index.html` içinde tek yerdedir, sahnenin altında da okunur.
- **Erişim:** mobil, klavye, hareket azaltma ayarı ve "Hareketi durdur" düğmesi.

## Hangi dosya ne işe yarıyor?

| Dosya | Görevi |
|---|---|
| `index.html`, `style.css` | Sayfanın yazıları ve görünümü |
| `js-yok.css` | JavaScript kapalıyken yazıları düz sayfa olarak gösterir |
| `sahne.js` | Sahne, ördeğin hareketi, görüntünün takibi, düğmeler |
| `hava.js` | Hava, güneş ve rüzgâr. Rüzgârın gücü baştaki `RUZGAR` satırında |
| `maskele.js` | Şifre gösteriminin kuralları: neyin gizleneceği, hangi komutun tehlikeli olduğu |
| `testler/maskele.test.mjs` | Kuralların testleri. Çalıştırmak için: `node --test testler/maskele.test.mjs` |
| `sifre.js` | Şifre gösteriminin görünümü ve çiçek açılışı |
| `piksel/palet.js` | Bütün çizim renkleri ve çizim araçları |
| `piksel/dunya.js` | Çiçekler, atölye, bulut, deniz, çimen |
| `piksel/yerler.js` | Postane, Hava tepesi, Kernel Bank ve kupa |
| `piksel/gok.js` | Güneş, bulut, rüzgâr tulumu, rüzgârölçer çizimleri |
| `piksel/ordek.js` | Duran ördek ve duruşları |
| `piksel/yuruyus.js` | Yürüyüşün 8 karesi. Görselden birebir, elle değiştirme |
| `piksel/acilma.js` | Çiçek açılma kareleri. Birebir; şifre gösteriminde kullanılır |
| `araclar/font-yap.mjs` | Piksel başlık fontunu üretir (`fonts/sumeyra-piksel.ttf`) |
| `araclar/gorsel-yap.mjs`, `araclar/kapak.html` | `favicon.png`, `dokunma.png` ve link paylaşılınca görünen `kapak.png` dosyalarını üretir |
| `vercel.json` | Güvenlik başlıkları. Başka siteden dosya, satır içi stil veya betik eklenirse tarayıcı engeller |
| `.vercelignore` | Yayına gitmeyecek dosyalar |
| `fonts/` | Fontlar ve lisansları |
| `eski-yildiz/` | Eski tasarımın yedeği |

## Tasarım kuralları

**Renkler** (tamamı `piksel/palet.js` içinde; yeni renk eklemeden önce oraya bak)

| Renk | Kod |
|---|---|
| Yazı ve dış çizgi | `#17343d` |
| Gökyüzü | `#bfe5fb` |
| Deniz | `#57a9da` |
| Çimen, koyu çimen | `#9bdb72`, `#2f7a3c` |
| Krem | `#fff6df` |
| Bal sarısı, lale kırmızısı (az kullanılır) | `#f6b93b`, `#cf3440` |
| Ördek, şalı | `#ffd35c`, `#8fb4dc` |

**Font:** başlıklar Sumeyra Piksel (12'nin katı boylarda net durur), uzun metinler Instrument Sans.

**Piksel boyutu**
- Sahnedeki her şey aynı büyüklükte piksellerle çizilir: 700 px'ten dar ekranda 2, 1500 px'ten dar ekranda 3, daha genişte 4 kat.
- Duran ördek 40×40, yürüyüş karesi 48×48, çiçek açılma karesi 15×22 piksel.
- Her hareket tam piksel adımlarla olur.

**Kare hızları**

| Hareket | Hız |
|---|---|
| Yürüyüş | 8 kare, kare başına 55 ms ve aynı anda tam 3 piksel (`YURU_MS`) |
| Koşu: tuş 1 saniyeden uzun basılıyken ve menüden giderken | aynı kareler, kare başına 40 ms ve 3 piksel (`KOSU_MS`) |
| Menüden uzağa gidiş | koşu, geçen bulut, son 8 adım; en fazla 3 saniye (`BULUT`) |
| Çiçek açılması | 9 kare, 80 ms, son karede durur |
| Güneş ışınları | 2 kare, 700 ms |
| Rüzgâr tulumu, 4 kare | güneşte 316, yağmurda 140, karda 412 ms |
| Rüzgârölçer, 4 kare | güneşte 311, yağmurda 80, karda 437 ms |

**Katman hızları** (çimen 1 ise): deniz 0,4; ufuk bulutları 0,15; güneş 0,03.

**Her zaman geçerli**
- Çizimler özgün; marka logosu, sahte istatistik, yetenek yüzdesi ve emoji ikon yok.
- Bulutlar ve güneş hiçbir genişlikte yazılara değmez. Kapıların önünde çiçek olmaz.
- Bütün bilgiler oyun oynamadan, normal kaydırmayla okunabilir.
- Sümeyra hakkında bilgi uydurulmaz, eksikse sorulur.
- Küçük adımlarla ilerlenir, her adımda onay beklenir.

## Kalan adımlar

Sıra öneridir.

1. Teknolojiler (tohum paketleri)
2. Vercel'de yayın. Adres belli olunca `index.html` içindeki `og:image` tam adres yapılmalı.

**Sümeyra'dan gerekenler:** gorev-botu'nun bağlantısı.
