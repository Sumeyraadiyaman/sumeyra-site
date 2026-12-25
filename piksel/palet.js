// Tüm sitenin renk kutusu. Her harf bir renktir; çizimler yalnızca bu harfleri kullanır.
// Buradan bir rengi değiştirince bütün çizimlerde değişir.
const RENK = {
  K: "#17343d", // koyu lacivert-yeşil: yazı ve dış çizgi
  // ördek: c gövde, y kanat, t gaga, i gaga gölgesi, p yanak, j şal, f gözlük ve şal çiçeği
  c: "#ffd35c", y: "#ffe99a", t: "#f28c38", i: "#d46a24", p: "#f7a8a0", j: "#8fb4dc", f: "#345f9f",
  // açılan çiçekler: M mavi yaprak, D lale gölgesi
  M: "#7cc0ec", D: "#9e2433",
  // Flappy Bird kuşu: q pembe, Q gölgesi
  q: "#ee8fb0", Q: "#cf5f88",
  // çatı, pencere, krem ve gri tonlar
  s: "#8ba6c1", S: "#66829f", h: "#abc2d7", T: "#2f4a63", d: "#27405a",
  b: "#fff6df", F: "#f3f7fb", W: "#ffffff", a: "#d3dde4", A: "#a3b2bd",
  // dünya
  u: "#bfe5fb", U: "#96d0f3", x: "#e6f5fe", z: "#57a9da", Z: "#7fc3ea",
  G: "#9bdb72", r: "#6cbd55", R: "#2f7a3c", Y: "#f6b93b", V: "#cf3440", v: "#a52638",
  o: "#e9d6a8", O: "#c9ab74",
};

// Küçük çizim araçları: ızgara, dikdörtgen, çizgi, damga, dış çizgi.
class Izgara {
  constructor(w, h) { this.w = w; this.h = h; this.p = new Array(w * h).fill("."); }
  al(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? "." : this.p[y * this.w + x]; }
  koy(x, y, c) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[y * this.w + x] = c; }
  kutu(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) this.koy(x, y, c); }
  // Kalın çizgi: t kenarlı bir kareyi yol boyunca basar.
  cizgi(x0, y0, x1, y1, t, c) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
      this.kutu(x, y, x + t - 1, y + t - 1, c);
    }
  }
  damga(x, y, satirlar, ayna) {
    satirlar.forEach((r, j) => [...r].forEach((c, i) => c !== "." && this.koy(ayna ? x + r.length - 1 - i : x + i, y + j, c)));
  }
  bas(x, y, g, ayna) {
    for (let j = 0; j < g.h; j++) for (let i = 0; i < g.w; i++) { const c = g.al(i, j); if (c !== ".") this.koy(ayna ? x + g.w - 1 - i : x + i, y + j, c); }
  }
  disCizgi(c) {
    const ek = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++)
      if (this.al(x, y) === "." && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => this.al(x + a, y + b) !== ".")) ek.push([x, y]);
    ek.forEach(([x, y]) => this.koy(x, y, c));
    return this;
  }
  // Izgarayı bir <canvas> öğesine 1 piksel = 1 nokta çizer; büyütmeyi CSS yapar.
  ciz(tuval) {
    tuval.width = this.w; tuval.height = this.h;
    const ctx = tuval.getContext("2d");
    this.p.forEach((c, i) => { if (c !== ".") { ctx.fillStyle = RENK[c]; ctx.fillRect(i % this.w, (i / this.w) | 0, 1, 1); } });
  }
}
