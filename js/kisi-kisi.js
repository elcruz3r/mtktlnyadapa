/* =========================================================================
   kisi-kisi.js — Latihan soal berurutan sesuai KISI-KISI PAS 11 MTK TL 2026
   (30 indikator, 120 menit). Tiap nomor kisi berisi 2–3 soal + pembahasan.
   Format soal sama dengan bank-soal.js (ans & why memakai huruf A–E).
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const { M, V, Dt } = U;
  const m = (rows) => '$' + M(rows) + '$';
  const p = (x, y) => '$(' + x + ', ' + y + ')$';
  const $ = (s) => '$' + s + '$';
  const TRF = 'Transformasi Geometri', MAT = 'Matriks';

  const KISI = [
    /* ------------------------------------------------------------- 1 */
    {
      no: 1, topik: TRF, bab: 'trf', level: 'mudah', short: 'Translasi titik',
      ind: 'Menentukan bayangan dari suatu titik koordinat oleh operasi translasi tunggal T(a, b).',
      soal: [
        {
          q: R`Bayangan titik $A(3, -2)$ oleh translasi $T = ${V(-5, 4)}$ adalah ...`,
          opts: [p(-2, 2), p(8, -6), p(-2, -6), p(2, 2), p(-15, -8)], ans: 'A',
          why: { B: 'Vektor translasi dikurangkan; seharusnya ditambahkan.', C: R`Komponen $y$: $-2 + 4 = 2$, bukan $-6$.`, D: R`Komponen $x$: $3 + (-5) = -2$.`, E: 'Koordinat dikalikan, bukan dijumlahkan.' },
          steps: [R`Translasi: $(x, y)\mapsto(x + a,\; y + b)$`, R`$A' = (3 + (-5),\; -2 + 4) = (-2, 2)$`],
          tips: 'Bayangan translasi = titik + vektor (x dengan komponen atas, y dengan komponen bawah).', trap: 'Menjumlahkan bilangan bertanda: 3 + (−5) = −2.',
          diagram: { points: [{ x: 3, y: -2, label: 'A(3, −2)', role: 'src' }, { x: -2, y: 2, label: "A'(−2, 2)", role: 'img', pos: 'nw' }], arrows: [{ from: [3, -2], to: [-2, 2] }] }
        },
        {
          q: R`Titik $P(-6, 1)$ ditranslasikan oleh $T = ${V(4, -7)}$. Koordinat bayangannya adalah ...`,
          opts: [p(-10, 8), p(-2, -6), p(-2, 8), p(10, -6), p(-3, -3)], ans: 'B',
          why: { A: 'Vektor translasi dikurangkan.', C: R`$1 + (-7) = -6$, bukan $8$.`, D: R`$-6 + 4 = -2$, bukan $10$.` },
          steps: [R`$P' = (-6 + 4,\; 1 + (-7)) = (-2, -6)$`],
          tips: 'Kerjakan per komponen, tulis bilangan negatif dalam kurung.', trap: 'Salah tanda saat menjumlahkan bilangan negatif.'
        },
        {
          q: R`Titik $B(0, 5)$ ditranslasikan oleh $T(-3, -8)$. Bayangan titik $B$ adalah ...`,
          opts: [p(3, 13), p(-3, 13), p(-3, -3), p(3, -3), p(-8, 2)], ans: 'C',
          why: { A: 'Vektor dikurangkan.', E: 'Komponen vektor tertukar (−8 ditambahkan ke x dan −3 ke y).', B: R`$5 + (-8) = -3$.` },
          steps: [R`$T(-3, -8)$ berarti geser 3 ke kiri dan 8 ke bawah.`, R`$B' = (0 - 3,\; 5 - 8) = (-3, -3)$`],
          tips: 'Notasi T(a, b) sama dengan vektor kolom (a, b): a untuk x, b untuk y.', trap: 'Menukar urutan komponen a dan b.'
        }
      ]
    },
    /* ------------------------------------------------------------- 2 */
    {
      no: 2, topik: TRF, bab: 'trf', level: 'sedang', short: 'Variabel translasi',
      ind: 'Menentukan nilai komponen variabel translasi jika diketahui koordinat titik asal dan titik bayangannya.',
      soal: [
        {
          q: R`Titik $A(2, -1)$ ditranslasikan oleh $T = ${V('a', 3)}$ sehingga bayangannya $A'(-4, b)$. Nilai $a + b$ adalah ...`,
          opts: ['$-10$', '$-4$', '$4$', '$8$', '$-2$'], ans: 'B',
          why: { A: R`$b = -1 + 3 = 2$, bukan $-1 - 3$.`, D: R`$a = -4 - 2 = -6$ (bayangan dikurangi asal), bukan $2 - (-4) = 6$.` },
          steps: [R`$2 + a = -4 \Rightarrow a = -6$`, R`$-1 + 3 = b \Rightarrow b = 2$`, R`$a + b = -6 + 2 = -4$`],
          tips: 'Komponen translasi = koordinat bayangan − koordinat asal.', trap: 'Membalik urutan pengurangan.'
        },
        {
          q: R`Titik $P(a, 5)$ ditranslasikan oleh $T = ${V(-2, 'b')}$ menghasilkan $P'(3, -1)$. Nilai $2a - b$ adalah ...`,
          opts: ['$4$', '$16$', '$8$', '$-16$', '$20$'], ans: 'B',
          why: { A: R`Tanda $b$ salah: $b = -1 - 5 = -6$, sehingga $-b = +6$.`, C: R`$a = 3 + 2 = 5$, bukan $3 - 2 = 1$.` },
          steps: [R`$a + (-2) = 3 \Rightarrow a = 5$`, R`$5 + b = -1 \Rightarrow b = -6$`, R`$2a - b = 10 - (-6) = 16$`],
          tips: 'Tulis persamaan per koordinat, lalu selesaikan satu per satu.', trap: '10 − (−6) = 16, bukan 4.'
        },
        {
          q: R`Translasi $T = ${V('2p', 'q - 1')}$ memetakan titik $(1, 4)$ ke titik $(7, 2)$. Nilai $p + q$ adalah ...`,
          opts: ['$2$', '$4$', '$9$', '$6$', '$-2$'], ans: 'A',
          why: { E: R`Tanda terbalik. Dengan $p = 3$ dan $q = -1$, diperoleh $p + q = 2$.`, C: R`$2p = 6$ masih harus dibagi 2: $p = 3$.`, B: R`$q - 1 = -2 \Rightarrow q = -1$, bukan $1$.` },
          steps: [R`$1 + 2p = 7 \Rightarrow 2p = 6 \Rightarrow p = 3$`, R`$4 + (q - 1) = 2 \Rightarrow q = -1$`, R`$p + q = 3 + (-1) = 2$`],
          tips: 'Hitung dulu vektor translasinya: (7 − 1, 2 − 4) = (6, −2), lalu samakan dengan (2p, q − 1).', trap: 'Lupa membagi koefisien 2p.'
        }
      ]
    },
    /* ------------------------------------------------------------- 3 */
    {
      no: 3, topik: TRF, bab: 'trf', level: 'mudah', short: 'Vektor translasi',
      ind: 'Menentukan komponen matriks translasi T dari pergeseran titik asal ke titik bayangan yang diketahui.',
      soal: [
        {
          q: R`Titik $A(-3, 5)$ digeser oleh translasi $T$ sehingga menjadi $A'(2, 1)$. Translasi $T$ adalah ...`,
          opts: [$(V(5, -4)), $(V(-5, 4)), $(V(-1, 6)), $(V(-4, 5)), $(V(5, 4))], ans: 'A',
          why: { B: R`Itu $A - A'$; yang benar $T = A' - A$.`, C: 'Koordinat dijumlahkan, bukan dikurangkan.', D: 'Komponen tertukar dan tandanya salah.', E: R`$1 - 5 = -4$.` },
          steps: [R`$T = A' - A = ${V('2 - (-3)', '1 - 5')} = ${V(5, -4)}$`],
          tips: 'Vektor = ujung (bayangan) − pangkal (asal).', trap: 'Urutan pengurangan terbalik.'
        },
        {
          q: R`Titik $P(4, 0)$ ditranslasikan menjadi $P'(-2, -3)$. Translasi yang digunakan adalah ...`,
          opts: [$(V(6, 3)), $(V(2, -3)), $(V(-6, -3)), $(V(-3, -6)), $(V(-6, 3))], ans: 'C',
          why: { A: R`Itu $P - P'$.`, B: 'Koordinat dijumlahkan.', D: 'Komponen tertukar.', E: R`$-3 - 0 = -3$.` },
          steps: [R`$T = ${V('-2 - 4', '-3 - 0')} = ${V(-6, -3)}$`],
          tips: 'Cek: P + T harus kembali ke P′.', trap: 'Urutan pengurangan.'
        },
        {
          q: R`Suatu translasi memetakan $A(1, 2)$ ke $A'(4, -1)$. Bayangan titik $B(-2, 5)$ oleh translasi yang sama adalah ...`,
          opts: [p(-5, 8), p(3, -3), p(1, 2), p(2, 1), p(1, 8)], ans: 'C',
          why: { A: 'Vektor translasi dikurangkan dari B.', B: R`Itu vektor $T$-nya, belum ditambahkan ke $B$.`, E: R`$5 + (-3) = 2$.` },
          steps: [R`$T = A' - A = (3, -3)$`, R`$B' = (-2 + 3,\; 5 - 3) = (1, 2)$`],
          tips: 'Tentukan T dari pasangan titik pertama, lalu terapkan ke titik kedua.', trap: 'Berhenti setelah menemukan T.'
        }
      ]
    },
    /* ------------------------------------------------------------- 4 */
    {
      no: 4, topik: TRF, bab: 'trf', level: 'sedang', short: 'Translasi garis',
      ind: 'Menentukan persamaan bayangan dari fungsi linear (garis) setelah digeser oleh translasi T(a, b).',
      soal: [
        {
          q: R`Bayangan garis $y = 2x - 3$ oleh translasi $T = ${V(1, 4)}$ adalah ...`,
          opts: [R`$y = 2x - 5$`, R`$y = 2x - 1$`, R`$y = 2x + 1$`, R`$y = 2x + 3$`, R`$y = -2x - 1$`], ans: 'B',
          why: { A: 'Pergeseran vertikal (+4) terlupa.', C: 'Pergeseran horizontal (+1) terlupa.', D: R`Arah substitusi $x$ terbalik: gunakan $x - 1$, bukan $x + 1$.`, E: 'Translasi tidak mengubah gradien.' },
          steps: [R`$x' = x + 1,\; y' = y + 4 \Rightarrow x = x' - 1,\; y = y' - 4$`, R`$y' - 4 = 2(x' - 1) - 3 \Rightarrow y' = 2x' - 1$`],
          tips: 'Gradien tetap 2 — opsi bergradien lain langsung gugur.', trap: 'Substitusi x + a (arah maju), padahal yang benar x − a.'
        },
        {
          q: R`Persamaan bayangan garis $x - 4y + 5 = 0$ oleh translasi $T = ${V(3, -1)}$ adalah ...`,
          opts: [R`$x - 4y + 12 = 0$`, R`$x - 4y + 6 = 0$`, R`$x - 4y - 2 = 0$`, R`$x - 4y + 4 = 0$`, R`$x - 4y + 5 = 0$`], ans: 'C',
          why: { A: 'Arah substitusi terbalik (x + 3 dan y − 1).', B: 'Salah tanda pada substitusi y.', D: 'Salah tanda pada substitusi x.', E: 'Translasi mengubah konstanta garis.' },
          steps: [R`$x = x' - 3,\; y = y' + 1$`, R`$(x' - 3) - 4(y' + 1) + 5 = 0 \Rightarrow x' - 4y' - 2 = 0$`, R`Cara cepat: $c - ah - bk = 5 - 1(3) - (-4)(-1) = 5 - 3 - 4 = -2$`],
          tips: 'Rumus cepat garis px + qy + r = 0 oleh T(a, b): px + qy + (r − pa − qb) = 0.', trap: '(−4)(−1) = +4, sehingga dikurangi 4.'
        },
        {
          q: R`Garis $3x + 2y - 6 = 0$ ditranslasikan oleh $T = ${V(-2, 3)}$. Persamaan bayangannya adalah ...`,
          opts: [R`$3x + 2y + 6 = 0$`, R`$3x + 2y - 18 = 0$`, R`$3x + 2y = 0$`, R`$2x + 3y - 6 = 0$`, R`$3x + 2y - 6 = 0$`], ans: 'E',
          why: { A: R`Salah tanda pada suku $-2\cdot3$.`, B: R`Salah tanda pada suku $-3\cdot(-2)$.`, C: 'Komponen y dari translasi terlupa.', D: 'Koefisien x dan y tertukar.' },
          steps: [R`$x = x' + 2,\; y = y' - 3$`, R`$3(x' + 2) + 2(y' - 3) - 6 = 3x' + 6 + 2y' - 6 - 6 = 3x' + 2y' - 6 = 0$`, R`Garisnya tidak berubah karena arah translasi $(-2, 3)$ sejajar garis (gradien garis $-\tfrac32$).`],
          tips: 'Jika vektor translasi searah garis, garis dipetakan ke dirinya sendiri.', trap: 'Mengira jawaban pasti berbeda dari soal.'
        }
      ]
    },
    /* ------------------------------------------------------------- 5 */
    {
      no: 5, topik: TRF, bab: 'trf', level: 'sukar', short: 'Komposisi dua translasi',
      ind: 'Menentukan persamaan bayangan fungsi linear akibat operasi komposisi dua translasi berurutan.',
      soal: [
        {
          q: R`Garis $2x - y + 3 = 0$ ditranslasikan oleh $T_1 = ${V(1, -2)}$ dilanjutkan $T_2 = ${V(3, 1)}$. Persamaan bayangannya adalah ...`,
          opts: [R`$2x - y - 6 = 0$`, R`$2x - y + 12 = 0$`, R`$2x - y - 1 = 0$`, R`$2x - y - 2 = 0$`, R`$2x - y + 4 = 0$`], ans: 'A',
          why: { B: 'Arah substitusi terbalik.', C: R`Hanya $T_1$ yang dikerjakan.`, D: R`Hanya $T_2$ yang dikerjakan.`, E: 'Kedua vektor dikurangkan, seharusnya dijumlahkan.' },
          steps: [R`$T_2\circ T_1 = ${V('1 + 3', '-2 + 1')} = ${V(4, -1)}$`, R`$x = x' - 4,\; y = y' + 1$`, R`$2(x' - 4) - (y' + 1) + 3 = 2x' - y' - 6 = 0$`, R`Cek: $(0, 3) \to (4, 2)$: $8 - 2 - 6 = 0$ ✓`],
          tips: 'Gabungkan dulu dua translasi menjadi satu vektor, baru substitusi sekali.', trap: 'Hanya mengerjakan satu translasi.'
        },
        {
          q: R`Garis $y = -3x + 2$ digeser oleh $T_1 = ${V(-1, 4)}$ kemudian oleh $T_2 = ${V(2, -3)}$. Bayangan garis tersebut adalah ...`,
          opts: [R`$y = -3x + 3$`, R`$y = -3x + 5$`, R`$y = -3x + 6$`, R`$y = -3x - 2$`, R`$y = 3x + 6$`], ans: 'C',
          why: { A: R`Hanya $T_1$.`, B: R`Hanya $T_2$.`, D: 'Arah substitusi terbalik.', E: 'Gradien tidak berubah oleh translasi.' },
          steps: [R`$T = ${V(1, 1)}$, sehingga $x = x' - 1,\; y = y' - 1$`, R`$y' - 1 = -3(x' - 1) + 2 \Rightarrow y' = -3x' + 6$`, R`Cek: $(0, 2) \to (1, 3)$: $-3 + 6 = 3$ ✓`],
          tips: 'Lacak satu titik pada garis untuk memeriksa jawaban.', trap: 'Salah tanda saat menjabarkan −3(x − 1).'
        },
        {
          q: R`Garis $x + 2y - 4 = 0$ digeser oleh $T_1 = ${V(2, 'a')}$ dilanjutkan $T_2 = ${V(-1, 3)}$ menghasilkan garis $x + 2y - 9 = 0$. Nilai $a$ adalah ...`,
          opts: ['$-1$', '$1$', '$-2$', '$2$', '$-3$'], ans: 'A',
          why: { B: 'Salah tanda saat menyelesaikan −11 − 2a = −9.' },
          steps: [R`$T = ${V(1, 'a + 3')}$`, R`Konstanta baru: $-4 - 1(1) - 2(a + 3) = -11 - 2a$`, R`$-11 - 2a = -9 \Rightarrow a = -1$`],
          tips: 'Gunakan rumus konstanta baru r − pa − qb, lalu samakan dengan konstanta bayangan.', trap: 'Lupa menjumlahkan komponen kedua translasi.'
        }
      ]
    },
    /* ------------------------------------------------------------- 6 */
    {
      no: 6, topik: TRF, bab: 'trf', level: 'mudah', short: 'Refleksi x = h',
      ind: 'Menentukan koordinat bayangan suatu titik yang dihasilkan dari refleksi (pencerminan) terhadap garis vertikal x = h.',
      soal: [
        {
          q: R`Bayangan titik $A(5, -3)$ oleh pencerminan terhadap garis $x = 2$ adalah ...`,
          opts: [p(-1, -3), p(9, -3), p(5, 7), p(-5, -3), p(-3, -3)], ans: 'A',
          why: { B: R`Rumusnya $x' = 2h - x$, bukan $2h + x$.`, C: R`Itu pencerminan terhadap $y = 2$.`, D: 'Itu pencerminan terhadap sumbu Y.', E: R`Jarak ke cermin belum dikali 2: $h - x$.` },
          steps: [R`$x = h$: $(x, y)\mapsto(2h - x,\; y)$`, R`$A' = (2\cdot2 - 5,\; -3) = (-1, -3)$`],
          tips: 'Koordinat y tetap; titik tengah A dan A′ ada di garis x = 2.', trap: 'Memakai 2h + x.',
          diagram: { lines: [{ a: 1, b: 0, c: -2, role: 'mirror', label: 'x = 2' }], points: [{ x: 5, y: -3, label: 'A(5, −3)', role: 'src' }, { x: -1, y: -3, label: "A'(−1, −3)", role: 'img', pos: 'nw' }], segs: [{ from: [5, -3], to: [-1, -3] }] }
        },
        {
          q: R`Titik $B(-4, 6)$ dicerminkan terhadap garis $x = -1$. Bayangannya adalah ...`,
          opts: [p(-6, 6), p(-4, -8), p(2, 6), p(4, 6), p(3, 6)], ans: 'C',
          why: { A: R`$2h + x = -2 - 4 = -6$ (rumus salah).`, B: R`Itu pencerminan terhadap $y = -1$.`, D: 'Itu pencerminan terhadap sumbu Y.', E: R`$h - x$ (belum dikali 2).` },
          steps: [R`$x' = 2(-1) - (-4) = -2 + 4 = 2$, $y' = 6$`],
          tips: 'Jarak B ke cermin 3 satuan → B′ 3 satuan di sisi lain: −1 + 3 = 2.', trap: '2(−1) − (−4) = 2.'
        },
        {
          q: R`Bayangan titik $C(1, 2)$ jika dicerminkan terhadap garis $x = 4$ adalah ...`,
          opts: [p(9, 2), p(1, 6), p(7, 2), p(-1, 2), p(3, 2)], ans: 'C',
          why: { A: R`$2h + x$.`, B: R`Itu pencerminan terhadap $y = 4$.`, D: 'Itu pencerminan terhadap sumbu Y.', E: R`$h - x$.` },
          steps: [R`$x' = 2(4) - 1 = 7$, $y' = 2$ → $C'(7, 2)$`],
          tips: 'Cermin vertikal hanya mengubah koordinat x.', trap: 'Ikut mengubah koordinat y.'
        }
      ]
    },
    /* ------------------------------------------------------------- 7 */
    {
      no: 7, topik: TRF, bab: 'trf', level: 'sedang', short: 'Refleksi y = k',
      ind: 'Menghitung nilai operasi aljabar koordinat asal jika diketahui koordinat bayangan hasil pencerminan terhadap garis horizontal y = k.',
      soal: [
        {
          q: R`Titik $P(a, b)$ dicerminkan terhadap garis $y = -2$ menghasilkan $P'(4, -7)$. Nilai $a - 2b$ adalah ...`,
          opts: ['$-2$', '$2$', '$-10$', '$18$', '$10$'], ans: 'A',
          why: { C: R`Tanda $b$ salah ($b = 7$). Dari $-4 - b = -7$ diperoleh $b = 3$.`, D: R`$b$ dianggap $-7$ (koordinat $y$ tidak berubah). Refleksi $y = k$ mengubah $y$.` },
          steps: [R`$y = k$: $(x, y)\mapsto(x,\; 2k - y)$`, R`$a = 4$; $\;2(-2) - b = -7 \Rightarrow -4 - b = -7 \Rightarrow b = 3$`, R`$a - 2b = 4 - 6 = -2$`],
          tips: 'Titik tengah: (b + (−7))/2 = −2 → b = 3.', trap: 'Mengubah koordinat x, padahal yang berubah y.'
        },
        {
          q: R`Titik $Q(x, y)$ dicerminkan terhadap garis $y = 1$ menghasilkan $Q'(-3, -4)$. Nilai $x + y$ adalah ...`,
          opts: ['$-7$', '$-9$', '$3$', '$1$', '$5$'], ans: 'C',
          why: { A: R`$y$ dianggap tidak berubah ($-4$).`, B: R`$y = 2 - (-4) = 6$, bukan $-6$.` },
          steps: [R`$x = -3$; $\;2(1) - y = -4 \Rightarrow y = 6$`, R`$x + y = -3 + 6 = 3$`],
          tips: 'Gunakan y = 2k − y′ (refleksi bersifat bolak-balik).', trap: '2 − (−4) = 6.'
        },
        {
          q: R`Titik $(2a - 1,\; b + 2)$ dicerminkan terhadap garis $y = 4$ menghasilkan $(5, 3)$. Nilai $ab$ adalah ...`,
          opts: ['$9$', '$3$', '$-3$', '$6$', '$1$'], ans: 'A',
          why: { B: R`$b + 2$ dianggap $3$ (y tidak berubah) sehingga $b = 1$.`, D: R`$a + b$ = 6, bukan $ab$.` },
          steps: [R`$2a - 1 = 5 \Rightarrow a = 3$`, R`$2(4) - (b + 2) = 3 \Rightarrow b + 2 = 5 \Rightarrow b = 3$`, R`$ab = 9$`],
          tips: 'Selesaikan koordinat x dulu (tidak berubah), baru koordinat y.', trap: 'Lupa mengubah koordinat y.'
        }
      ]
    },
    /* ------------------------------------------------------------- 8 */
    {
      no: 8, topik: TRF, bab: 'trf', level: 'sedang', short: 'Refleksi garis sumbu Y',
      ind: 'Menentukan persamaan garis bayangan yang dihasilkan dari refleksi terhadap sumbu Y.',
      soal: [
        {
          q: R`Bayangan garis $2x - 5y + 10 = 0$ oleh pencerminan terhadap sumbu Y adalah ...`,
          opts: [R`$2x + 5y + 10 = 0$`, R`$2x + 5y - 10 = 0$`, R`$2x - 5y - 10 = 0$`, R`$5x - 2y - 10 = 0$`, R`$2x - 5y + 10 = 0$`], ans: 'B',
          why: { A: 'Itu pencerminan terhadap sumbu X.', C: 'Itu pencerminan terhadap titik O.', D: R`Itu pencerminan terhadap $y = x$.`, E: 'Garisnya berubah.' },
          steps: [R`Sumbu Y: $x = -x',\; y = y'$`, R`$2(-x') - 5y' + 10 = 0 \Rightarrow -2x' - 5y' + 10 = 0$`, R`Kalikan $-1$: $2x + 5y - 10 = 0$`],
          tips: 'Sumbu Y → ganti x dengan −x.', trap: 'Saat dikali −1, konstanta ikut berubah tanda.'
        },
        {
          q: R`Garis $y = 3x + 4$ dicerminkan terhadap sumbu Y. Persamaan bayangannya adalah ...`,
          opts: [R`$y = -3x - 4$`, R`$y = 3x - 4$`, R`$y = -3x + 4$`, R`$y = 3x + 4$`, R`$y = \tfrac13x - \tfrac43$`], ans: 'C',
          why: { A: 'Itu pencerminan terhadap sumbu X.', B: 'Itu pencerminan terhadap titik O.', E: R`Itu pencerminan terhadap $y = x$.` },
          steps: [R`Ganti $x$ dengan $-x$: $y = 3(-x) + 4 = -3x + 4$`],
          tips: 'Titik potong sumbu Y (0, 4) tidak berubah oleh cermin sumbu Y — cek opsinya.', trap: 'Mengganti y dengan −y (itu sumbu X).'
        }
      ]
    },
    /* ------------------------------------------------------------- 9 */
    {
      no: 9, topik: TRF, bab: 'trf', level: 'sukar', short: 'Refleksi y = x',
      ind: 'Menentukan persamaan fungsi linear bayangan hasil dari refleksi terhadap garis linear y = x.',
      soal: [
        {
          q: R`Bayangan garis $y = 2x + 6$ oleh pencerminan terhadap garis $y = x$ adalah ...`,
          opts: [R`$y = \tfrac12x - 3$`, R`$y = \tfrac12x + 3$`, R`$y = -2x - 6$`, R`$y = 2x - 6$`, R`$y = -\tfrac12x + 3$`], ans: 'A',
          why: { B: R`Itu pencerminan terhadap $y = -x$.`, C: 'Itu pencerminan terhadap sumbu X.' },
          steps: [R`Tukar $x$ dan $y$: $x = 2y + 6$`, R`$2y = x - 6 \Rightarrow y = \tfrac12x - 3$`],
          tips: 'Refleksi y = x pada fungsi = fungsi invers.', trap: 'Hanya mengganti tanda, bukan menukar.'
        },
        {
          q: R`Bayangan garis $3x - 4y + 12 = 0$ oleh refleksi terhadap garis $y = x$ adalah ...`,
          opts: [R`$4x - 3y + 12 = 0$`, R`$3x + 4y + 12 = 0$`, R`$4x - 3y - 12 = 0$`, R`$4x + 3y - 12 = 0$`, R`$3x - 4y - 12 = 0$`], ans: 'C',
          why: { A: R`Itu refleksi terhadap $y = -x$.`, B: 'Itu refleksi terhadap sumbu X.', E: 'Itu refleksi terhadap titik O.' },
          steps: [R`Tukar: $3y - 4x + 12 = 0$`, R`Kalikan $-1$: $4x - 3y - 12 = 0$`],
          tips: 'Cek titik: (0, 3) pada garis asal → (3, 0): 12 − 0 − 12 = 0 ✓.', trap: 'Tanda konstanta saat mengalikan −1.'
        },
        {
          q: R`Garis $y = mx + 2$ dicerminkan terhadap garis $y = x$. Bayangannya melalui titik $(8, 2)$. Nilai $m$ adalah ...`,
          opts: ['$3$', '$-3$', '$\\tfrac13$', '$0$', '$5$'], ans: 'A',
          why: { D: R`Titik $(8, 2)$ dimasukkan ke garis asal (tanpa refleksi).`, C: R`$\tfrac13$ adalah gradien bayangan, bukan $m$.` },
          steps: [R`Bayangan: $x = my + 2$`, R`Melalui $(8, 2)$: $8 = 2m + 2 \Rightarrow m = 3$`],
          tips: 'Atau: (8, 2) pada bayangan ⇔ (2, 8) pada garis asal: 8 = 2m + 2.', trap: 'Memasukkan titik ke persamaan yang salah.'
        }
      ]
    },
    /* ------------------------------------------------------------- 10 */
    {
      no: 10, topik: TRF, bab: 'trf', level: 'mudah', short: 'Rotasi 180°',
      ind: 'Menentukan koordinat bayangan suatu titik oleh rotasi sejauh 180° dengan pusat rotasi di titik asal O(0, 0).',
      soal: [
        {
          q: R`Bayangan titik $A(4, -7)$ oleh rotasi $180^\circ$ dengan pusat $O(0, 0)$ adalah ...`,
          opts: [p(7, 4), p(-4, 7), p(-7, -4), p(4, 7), p(-4, -7)], ans: 'B',
          why: { A: R`Itu rotasi $90^\circ$.`, C: R`Itu rotasi $270^\circ$.`, D: 'Itu refleksi sumbu X.', E: 'Itu refleksi sumbu Y.' },
          steps: [R`Rotasi $180^\circ$: $(x, y)\mapsto(-x, -y)$`, R`$A' = (-4, 7)$`],
          tips: 'Rotasi 180° = refleksi titik O: kedua tanda berubah.', trap: 'Menukar koordinat (itu rotasi 90°).',
          diagram: { points: [{ x: 4, y: -7, label: 'A(4, −7)', role: 'src' }, { x: -4, y: 7, label: "A'(−4, 7)", role: 'img', pos: 'nw' }, { x: 0, y: 0, role: 'ctr' }], segs: [{ from: [4, -7], to: [-4, 7] }] }
        },
        {
          q: R`Titik $B(-3, -5)$ dirotasikan sejauh $180^\circ$ terhadap titik asal. Bayangannya adalah ...`,
          opts: [p(5, -3), p(-5, 3), p(3, 5), p(-3, 5), p(3, -5)], ans: 'C',
          why: { A: R`Itu rotasi $90^\circ$.`, B: R`Itu rotasi $270^\circ$.` },
          steps: [R`$(x, y)\mapsto(-x, -y)$: $B' = (3, 5)$`],
          tips: 'Arah putar (searah/berlawanan) tidak berpengaruh untuk 180°.', trap: 'Hanya mengubah satu tanda.'
        }
      ]
    },
    /* ------------------------------------------------------------- 11 */
    {
      no: 11, topik: TRF, bab: 'trf', level: 'sukar', short: 'Rotasi ±90° garis',
      ind: 'Menentukan persamaan garis bayangan akibat rotasi berlawanan/searah jarum jam dengan pusat O(0, 0) sebesar ±90°.',
      soal: [
        {
          q: R`Bayangan garis $2x - y + 4 = 0$ oleh rotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$ adalah ...`,
          opts: [R`$x + 2y - 4 = 0$`, R`$x + 2y + 4 = 0$`, R`$2x - y - 4 = 0$`, R`$x - 2y + 4 = 0$`, R`$2x + y + 4 = 0$`], ans: 'B',
          why: { A: R`Itu rotasi $-90^\circ$ (searah jarum jam).`, C: R`Itu rotasi $180^\circ$.` },
          steps: [R`$x' = -y,\; y' = x \Rightarrow x = y',\; y = -x'$`, R`$2y' - (-x') + 4 = 0 \Rightarrow x' + 2y' + 4 = 0$`, R`Cek: $(0, 4) \to (-4, 0)$: $-4 + 0 + 4 = 0$ ✓`],
          tips: 'Tabel cepat rotasi 90°: px + qy + r = 0 → −qx + py + r = 0.', trap: 'Memasukkan rumus maju x → −y ke persamaan.'
        },
        {
          q: R`Garis $x + 3y - 6 = 0$ dirotasikan $90^\circ$ searah jarum jam dengan pusat $O$. Persamaan bayangannya adalah ...`,
          opts: [R`$3x - y + 6 = 0$`, R`$x + 3y + 6 = 0$`, R`$3x + y - 6 = 0$`, R`$3x - y - 6 = 0$`, R`$x - 3y - 6 = 0$`], ans: 'D',
          why: { A: R`Itu rotasi $90^\circ$ berlawanan arah jarum jam.`, B: R`Itu rotasi $180^\circ$.` },
          steps: [R`Searah jarum jam ($-90^\circ$): $x' = y,\; y' = -x \Rightarrow x = -y',\; y = x'$`, R`$-y' + 3x' - 6 = 0 \Rightarrow 3x' - y' - 6 = 0$`, R`Cek: $(6, 0) \to (0, -6)$: $0 + 6 - 6 = 0$ ✓`],
          tips: 'Searah jarum jam = sudut negatif.', trap: 'Tertukar arah rotasi.'
        },
        {
          q: R`Bayangan garis $y = 4x - 2$ oleh rotasi $[O, 90^\circ]$ adalah ...`,
          opts: [R`$x + 4y + 2 = 0$`, R`$4x - y + 2 = 0$`, R`$x + 4y - 2 = 0$`, R`$4x + y - 2 = 0$`, R`$x - 4y - 2 = 0$`], ans: 'C',
          why: { A: R`Itu rotasi $-90^\circ$.`, B: R`Itu rotasi $180^\circ$.` },
          steps: [R`$x = y',\; y = -x'$`, R`$-x' = 4y' - 2 \Rightarrow x' + 4y' - 2 = 0$`, R`Cek: $(0, -2) \to (2, 0)$: $2 + 0 - 2 = 0$ ✓`],
          tips: 'Garis bayangan rotasi 90° selalu tegak lurus garis asal (gradien 4 → −¼).', trap: 'Salah arah substitusi.'
        }
      ]
    },
    /* ------------------------------------------------------------- 12 */
    {
      no: 12, topik: TRF, bab: 'trf', level: 'mudah', short: 'Dilatasi pusat O',
      ind: 'Menentukan koordinat bayangan suatu titik hasil dilatasi dengan pusat O(0, 0) dan faktor skala (perbesaran) k.',
      soal: [
        {
          q: R`Bayangan titik $P(3, -4)$ oleh dilatasi $[O, 2]$ adalah ...`,
          opts: [p(5, -2), p(6, -8), p(-6, 8), '$\\left(\\tfrac32, -2\\right)$', p(6, -4)], ans: 'B',
          why: { A: 'Koordinat ditambah 2, seharusnya dikali.', C: 'Itu dilatasi [O, −2].', D: 'Koordinat dibagi 2.', E: 'Hanya x yang dikali.' },
          steps: [R`$[O, k]$: $(x, y)\mapsto(kx, ky) = (6, -8)$`],
          tips: 'Kalikan kedua koordinat dengan k.', trap: 'Menambah, bukan mengalikan.'
        },
        {
          q: R`Titik $Q(-6, 9)$ didilatasi dengan pusat $O$ dan faktor skala $\tfrac13$. Bayangannya adalah ...`,
          opts: [p(-18, 27), p(2, -3), p(-2, 3), p(-6, 3), p(-3, 6)], ans: 'C',
          why: { A: 'Dikali 3, padahal k = ⅓.', B: 'Tanda berubah, padahal k positif.', E: 'Dikurangi 3.' },
          steps: [R`$Q' = \left(\tfrac13\cdot(-6),\; \tfrac13\cdot9\right) = (-2, 3)$`],
          tips: '0 < k < 1 → bayangan lebih dekat ke O.', trap: 'Mengalikan dengan 3.'
        },
        {
          q: R`Bayangan titik $R(2, 5)$ oleh dilatasi $[O, -3]$ adalah ...`,
          opts: [p(6, 15), p(-1, 2), p(-6, -15), p(-6, 5), p(6, -15)], ans: 'C',
          why: { A: 'Tanda k diabaikan.', B: 'Koordinat ditambah −3.', D: 'Hanya x yang dikali.' },
          steps: [R`$R' = (-3\cdot2,\; -3\cdot5) = (-6, -15)$`],
          tips: 'k negatif → bayangan di kuadran seberang O.', trap: 'Mengabaikan tanda k.'
        }
      ]
    },
    /* ------------------------------------------------------------- 13 */
    {
      no: 13, topik: TRF, bab: 'trf', level: 'sukar', short: 'Pusat dilatasi',
      ind: 'Menentukan koordinat titik pusat dilatasi jika diketahui koordinat awal, titik bayangan, dan nilai faktor skala k.',
      soal: [
        {
          q: R`Titik $A(2, 3)$ didilatasi dengan faktor skala $2$ terhadap pusat $P(a, b)$ sehingga bayangannya $A'(5, 4)$. Koordinat $P$ adalah ...`,
          opts: [p(1, -2), p(-1, 2), p(-1, -2), p(3, 1), p(2, -1)], ans: 'B',
          why: { A: 'Tanda kedua koordinat terbalik.', D: R`Itu $A' - A$, bukan pusat.` },
          steps: [R`$x' = a + k(x - a)$: $5 = a + 2(2 - a) = 4 - a \Rightarrow a = -1$`, R`$4 = b + 2(3 - b) = 6 - b \Rightarrow b = 2$`, R`Cek: $(-1, 2) + 2(3, 1) = (5, 4)$ ✓`],
          tips: 'Rumus cepat: a = (x′ − kx)/(1 − k) = (5 − 4)/(1 − 2) = −1.', trap: 'Salah tanda saat menjabarkan k(x − a).',
          diagram: { points: [{ x: -1, y: 2, label: 'P(−1, 2)', role: 'ctr', pos: 'nw' }, { x: 2, y: 3, label: 'A(2, 3)', role: 'src', pos: 'nw' }, { x: 5, y: 4, label: "A'(5, 4)", role: 'img' }], segs: [{ from: [-1, 2], to: [5, 4] }] }
        },
        {
          q: R`Titik $B(1, -1)$ didilatasi dengan faktor $k = -2$ terhadap pusat $P$ sehingga menjadi $B'(7, -4)$. Koordinat $P$ adalah ...`,
          opts: [p(-3, 2), p(3, 2), p(3, -2), p(-2, 3), p(1, -2)], ans: 'C',
          why: { A: 'Tanda kedua koordinat terbalik.', B: R`Periksa $b$: $3b + 2 = -4 \Rightarrow b = -2$.` },
          steps: [R`$7 = a - 2(1 - a) = 3a - 2 \Rightarrow a = 3$`, R`$-4 = b - 2(-1 - b) = 3b + 2 \Rightarrow b = -2$`, R`Cek: $(3, -2) + (-2)(-2, 1) = (7, -4)$ ✓`],
          tips: 'Dengan rumus cepat: a = (7 − (−2)(1))/(1 − (−2)) = 9/3 = 3.', trap: '−2·(−1 − b) = 2 + 2b.'
        },
        {
          q: R`Titik $C(4, 0)$ didilatasi dengan faktor skala $3$ terhadap pusat $P(a, b)$ menghasilkan $C'(10, -6)$. Nilai $a + b$ adalah ...`,
          opts: ['$4$', '$-2$', '$2$', '$5$', '$-4$'], ans: 'A',
          why: { B: R`Tanda $b$ terbalik ($b = 3$).` },
          steps: [R`$10 = a + 3(4 - a) = 12 - 2a \Rightarrow a = 1$`, R`$-6 = b + 3(0 - b) = -2b \Rightarrow b = 3$`, R`$a + b = 4$`],
          tips: 'Kerjakan koordinat x dan y terpisah.', trap: 'Salah tanda pada −2b = −6.'
        }
      ]
    },
    /* ------------------------------------------------------------- 14 */
    {
      no: 14, topik: TRF, bab: 'trf', level: 'sukar', short: 'Translasi lalu dilatasi (garis)',
      ind: 'Menentukan persamaan garis bayangan akibat transformasi komposisi bertahap antara translasi dilanjutkan dilatasi.',
      soal: [
        {
          q: R`Garis $2x + y - 4 = 0$ ditranslasikan oleh $T = ${V(1, 2)}$, kemudian didilatasi $[O, 2]$. Persamaan bayangannya adalah ...`,
          opts: [R`$2x + y - 12 = 0$`, R`$2x + y - 16 = 0$`, R`$2x + y - 8 = 0$`, R`$2x + y - 4 = 0$`, R`$2x + y + 16 = 0$`], ans: 'B',
          why: { A: 'Urutan terbalik (dilatasi dulu, lalu translasi).', C: 'Baru translasi saja (dilatasi belum).', D: 'Dilatasi arah substitusinya terbalik.', E: 'Tanda konstanta salah.' },
          steps: [R`Translasi: $2(x - 1) + (y - 2) - 4 = 0 \Rightarrow 2x + y - 8 = 0$`, R`Dilatasi $[O, 2]$: $x = \tfrac{x'}2,\; y = \tfrac{y'}2$: $x' + \tfrac{y'}{2} - 8 = 0 \Rightarrow 2x' + y' - 16 = 0$`, R`Cek: $(2, 0) \to (3, 2) \to (6, 4)$: $12 + 4 - 16 = 0$ ✓`],
          tips: 'Dilatasi [O, k] pada garis: konstanta dikali k.', trap: 'Urutan komposisi.'
        },
        {
          q: R`Garis $y = x + 1$ ditranslasi oleh $T = ${V(-2, 3)}$ dilanjutkan dilatasi $[O, 3]$. Bayangannya adalah ...`,
          opts: [R`$y = x + 8$`, R`$y = x + 6$`, R`$y = x + 18$`, R`$y = x + 2$`, R`$y = 3x + 18$`], ans: 'C',
          why: { A: 'Urutan terbalik.', B: 'Hanya translasi.', D: 'Konstanta dibagi 3, seharusnya dikali 3.', E: 'Dilatasi pusat O tidak mengubah gradien.' },
          steps: [R`Translasi: $y - 3 = (x + 2) + 1 \Rightarrow y = x + 6$`, R`Dilatasi: $\tfrac{y}{3} = \tfrac{x}{3} + 6 \Rightarrow y = x + 18$`, R`Cek: $(0, 1) \to (-2, 4) \to (-6, 12)$ ✓`],
          tips: 'Lacak satu titik dari awal sampai akhir.', trap: 'Membagi konstanta dengan k.'
        }
      ]
    },
    /* ------------------------------------------------------------- 15 */
    {
      no: 15, topik: TRF, bab: 'trf', level: 'sukar', short: 'Komposisi dua matriks',
      ind: 'Menentukan persamaan bayangan kurva/garis oleh transformasi geometri yang bersesuaian dengan komposisi perkalian dua matriks.',
      soal: [
        {
          q: R`Garis $x + y - 3 = 0$ ditransformasikan oleh matriks $M_1 = ${M([[2, 1], [1, 1]])}$ dilanjutkan $M_2 = ${M([[0, 1], [1, 0]])}$. Persamaan bayangannya adalah ...`,
          opts: [R`$y - 3 = 0$`, R`$x - 3 = 0$`, R`$x + y - 3 = 0$`, R`$x - y - 3 = 0$`, R`$2x + y - 3 = 0$`], ans: 'B',
          why: { A: R`Itu hasil $M_1M_2$ (urutan terbalik).`, C: 'Garisnya berubah.' },
          steps: [R`$M = M_2M_1 = ${M([[0, 1], [1, 0]])}${M([[2, 1], [1, 1]])} = ${M([[1, 1], [2, 1]])}$, $\det M = -1$`, R`$M^{-1} = ${M([[-1, 1], [2, -1]])}$, jadi $x = -x' + y',\; y = 2x' - y'$`, R`Substitusi: $(-x' + y') + (2x' - y') - 3 = 0 \Rightarrow x' - 3 = 0$`, R`Cek: $(3, 0) \to (3, 6)$ dan $(0, 3) \to (3, 3)$, keduanya di $x = 3$ ✓`],
          tips: 'Komposisi: M = M₂·M₁ (yang terakhir di kiri). Bayangan garis: pakai M⁻¹.', trap: 'Mengalikan M₁·M₂.'
        },
        {
          q: R`Kurva $y = x^2$ dicerminkan terhadap sumbu X, kemudian didilatasi $[O, 2]$. Persamaan bayangannya adalah ...`,
          opts: [R`$y = -2x^2$`, R`$y = -\tfrac12x^2$`, R`$y = \tfrac12x^2$`, R`$y = -x^2$`, R`$y = 2x^2$`], ans: 'B',
          why: { A: R`Arah substitusi terbalik ($x = 2x'$).`, C: 'Refleksi sumbu X terlewat.', D: 'Dilatasi terlewat.' },
          steps: [R`$M = ${M([[2, 0], [0, 2]])}${M([[1, 0], [0, -1]])} = ${M([[2, 0], [0, -2]])}$ → $x' = 2x,\; y' = -2y$`, R`$x = \tfrac{x'}{2},\; y = -\tfrac{y'}{2}$`, R`$-\tfrac{y'}{2} = \tfrac{x'^2}{4} \Rightarrow y' = -\tfrac12x'^2$`, R`Cek: $(2, 4) \to (2, -4) \to (4, -8)$: $-\tfrac12(16) = -8$ ✓`],
          tips: 'Untuk kurva sama saja: nyatakan x, y dalam x′, y′ lalu substitusi.', trap: 'Substitusi arah maju.'
        },
        {
          q: R`Garis $3x - y + 6 = 0$ ditransformasikan oleh $M_1 = ${M([[1, 0], [1, 1]])}$ dilanjutkan $M_2 = ${M([[1, 2], [0, 1]])}$. Bayangannya adalah ...`,
          opts: [R`$10x - 7y + 6 = 0$`, R`$4x - 9y - 6 = 0$`, R`$4x - 9y + 6 = 0$`, R`$8x + 5y + 6 = 0$`, R`$3x - y + 6 = 0$`], ans: 'C',
          why: { A: R`Itu hasil $M_1M_2$ (urutan terbalik).`, B: 'Tanda konstanta salah.', D: R`Kamu mensubstitusikan $x' = 3x + 2y$ (rumus maju), bukan $M^{-1}$.` },
          steps: [R`$M = M_2M_1 = ${M([[3, 2], [1, 1]])}$, $\det M = 1$, $M^{-1} = ${M([[1, -2], [-1, 3]])}$`, R`$x = x' - 2y',\; y = -x' + 3y'$`, R`$3(x' - 2y') - (-x' + 3y') + 6 = 4x' - 9y' + 6 = 0$`, R`Cek: $(0, 6) \to (12, 6)$: $48 - 54 + 6 = 0$ ✓`],
          tips: 'Selalu cek dengan satu titik — cepat dan anti salah.', trap: 'Urutan perkalian matriks.'
        }
      ]
    },
    /* ------------------------------------------------------------- 16 */
    {
      no: 16, topik: TRF, bab: 'trf', level: 'sedang', short: 'Rotasi 90° lalu translasi',
      ind: 'Menentukan koordinat titik akhir hasil komposisi transformasi rotasi pusat O sejauh 90° dilanjutkan translasi T.',
      soal: [
        {
          q: R`Titik $P(2, 5)$ dirotasi $90^\circ$ (berlawanan arah jarum jam) dengan pusat $O$, kemudian ditranslasi $T = ${V(3, -4)}$. Bayangan akhirnya adalah ...`,
          opts: [p(-1, 5), p(-2, -2), p(-5, 2), p(8, -6), p(-2, 2)], ans: 'B',
          why: { A: 'Urutan terbalik (translasi dulu).', C: 'Translasi belum dikerjakan.', D: R`Arah rotasi salah (dipakai $-90^\circ$).` },
          steps: [R`Rotasi $90^\circ$: $(-y, x) = (-5, 2)$`, R`Translasi: $(-5 + 3,\; 2 - 4) = (-2, -2)$`],
          tips: 'Tulis titik antara P′ agar urutan tidak tertukar.', trap: 'Urutan dan arah rotasi.',
          diagram: { type: 'flow', nodes: ['P(2, 5)', "P'(−5, 2)", "P''(−2, −2)"], edges: ['T₁: Rotasi 90° pusat O', 'T₂: Translasi (3, −4)'] }
        },
        {
          q: R`Titik $Q(-3, 1)$ dirotasikan sejauh $90^\circ$ terhadap $O$ dilanjutkan translasi $T = ${V(-2, 6)}$. Koordinat bayangan akhir $Q$ adalah ...`,
          opts: [p(-7, -5), p(-1, 9), p(-3, 3), p(-1, -3), p(3, -3)], ans: 'C',
          why: { A: 'Urutan terbalik.', B: R`Rotasi searah jarum jam ($-90^\circ$) yang dipakai.`, D: 'Translasi belum dikerjakan.' },
          steps: [R`Rotasi $90^\circ$: $(-1, -3)$`, R`Translasi: $(-1 - 2,\; -3 + 6) = (-3, 3)$`],
          tips: 'Sudut positif tanpa keterangan = berlawanan arah jarum jam.', trap: 'Salah aturan rotasi.'
        }
      ]
    },
    /* ------------------------------------------------------------- 17 */
    {
      no: 17, topik: TRF, bab: 'trf', level: 'sedang', short: 'Translasi lalu rotasi 90°',
      ind: 'Menentukan koordinat titik akhir hasil komposisi transformasi translasi T dilanjutkan rotasi pusat O sejauh 90°.',
      soal: [
        {
          q: R`Titik $A(1, -2)$ ditranslasi oleh $T = ${V(3, 4)}$, kemudian dirotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$. Bayangan akhirnya adalah ...`,
          opts: [p(-2, 4), p(5, 5), p(2, -4), p(4, 2), p(-4, 2)], ans: 'A',
          why: { B: 'Urutan terbalik (rotasi dulu).', C: R`Arah rotasi salah ($-90^\circ$).`, D: 'Rotasi belum dikerjakan.' },
          steps: [R`Translasi: $(1 + 3,\; -2 + 4) = (4, 2)$`, R`Rotasi $90^\circ$: $(-y, x) = (-2, 4)$`],
          tips: 'Translasi dulu, baru rotasi — sesuai urutan soal.', trap: 'Urutan komposisi.'
        },
        {
          q: R`Titik $B(-4, 3)$ ditranslasikan oleh $T = ${V(2, -1)}$ dilanjutkan rotasi $90^\circ$ searah jarum jam pusat $O$. Bayangan akhirnya adalah ...`,
          opts: [p(5, 3), p(-2, -2), p(2, 2), p(-2, 2), p(2, -2)], ans: 'C',
          why: { A: 'Urutan terbalik.', B: 'Rotasi berlawanan arah jarum jam yang dipakai.', D: 'Rotasi belum dikerjakan.' },
          steps: [R`Translasi: $(-2, 2)$`, R`Rotasi $-90^\circ$: $(y, -x) = (2, 2)$`],
          tips: 'Searah jarum jam: (x, y) → (y, −x).', trap: 'Arah rotasi.'
        }
      ]
    },
    /* ------------------------------------------------------------- 18 */
    {
      no: 18, topik: MAT, bab: 'mat', level: 'sukar', short: 'Determinan 3×3 & invers',
      ind: 'Menganalisis elemen dan nilai determinan untuk mengidentifikasi jenis matriks persegi 3×3 yang memiliki invers.',
      soal: [
        {
          q: R`Matriks berikut yang <b>memiliki invers</b> adalah ...`,
          opts: [m([[1, 2, 3], [2, 4, 6], [0, 1, 5]]), m([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), m([[2, 0, 1], [1, 3, 2], [1, 1, 1]]), m([[1, 0, 2], [2, 1, 0], [0, 3, 1]]), m([[3, 1, 2], [0, 0, 0], [1, 4, 5]])], ans: 'D',
          why: { A: 'Baris 2 = 2 × baris 1, sehingga determinannya 0 (singular).', B: 'Determinannya 0: (45 + 84 + 96) − (105 + 48 + 72) = 225 − 225.', C: 'Determinannya 2(3 − 2) − 0 + 1(1 − 3) = 0.', E: 'Ada baris nol → determinan 0.' },
          steps: [R`Matriks punya invers ⇔ $\det \neq 0$.`, R`Opsi D: $\det = 1(1 - 0) - 0 + 2(6 - 0) = 13 \neq 0$ ✓`, R`Opsi lain bernilai 0 (baris kelipatan, baris nol, atau hasil hitung 0).`],
          tips: 'Cari ciri cepat singular: baris/kolom nol, atau baris kelipatan baris lain.', trap: 'Mengira matriks dengan banyak angka besar pasti punya invers.'
        },
        {
          q: R`Matriks $${M([['x', 1, 2], [0, 'x', 1], [1, 0, 1]])}$ <b>tidak</b> mempunyai invers untuk $x = \dots$`,
          opts: ['$1$', '$-1$', '$2$', '$0$', '$1$ atau $-1$'], ans: 'A',
          why: { D: R`Untuk $x = 0$: $\det = 0 + 1 + 0 = 1 \neq 0$.`, E: R`$\det = (x - 1)^2$, sehingga hanya $x = 1$.` },
          steps: [R`$\det = x(x\cdot1 - 0) - 1(0 - 1) + 2(0 - x) = x^2 + 1 - 2x$`, R`$x^2 - 2x + 1 = (x - 1)^2 = 0 \Rightarrow x = 1$`],
          tips: 'Tidak punya invers = singular = determinan nol.', trap: 'Tanda kofaktor C₁₂ (−).'
        },
        {
          q: R`Agar matriks $${M([[2, 1, 'k'], [1, 0, 3], [0, 1, 2]])}$ memiliki invers, nilai $k$ <b>tidak boleh</b> sama dengan ...`,
          opts: ['$8$', '$-8$', '$4$', '$6$', '$2$'], ans: 'A',
          why: { B: R`$\det = k - 8$, jadi nilai terlarang $k = 8$ (positif).` },
          steps: [R`$\det = 2(0 - 3) - 1(2 - 0) + k(1 - 0) = -6 - 2 + k = k - 8$`, R`Punya invers ⇔ $k - 8 \neq 0 \Rightarrow k \neq 8$`],
          tips: 'Ekspansi kofaktor baris 1 karena k ada di baris 1.', trap: 'Lupa tanda minus pada suku kedua.'
        }
      ]
    },
    /* ------------------------------------------------------------- 19 */
    {
      no: 19, topik: MAT, bab: 'mat', level: 'sedang', short: '(A + 2B)²',
      ind: 'Menghitung nilai hasil operasi matriks kuadrat (A + 2B)² dari dua komponen matriks berordo 2×2.',
      soal: [
        {
          q: R`Diketahui $A = ${M([[1, 0], [2, -1]])}$ dan $B = ${M([[1, 2], [-1, 0]])}$. Hasil $(A + 2B)^2$ adalah ...`,
          opts: [m([[9, 16], [0, 1]]), m([[9, 8], [0, 1]]), m([[3, 4], [0, -1]]), m([[-3, 8], [-4, -7]]), m([[9, 8], [0, -1]])], ans: 'B',
          why: { A: 'Setiap elemen dikuadratkan; seharusnya perkalian matriks.', C: R`Itu $A + 2B$ sebelum dikuadratkan.`, D: R`Itu $A^2 + 4B^2$ — penjabaran aljabar biasa tidak berlaku.` },
          steps: [R`$A + 2B = ${M([[1, 0], [2, -1]])} + ${M([[2, 4], [-2, 0]])} = ${M([[3, 4], [0, -1]])}$`, R`$(A + 2B)^2 = ${M([[3, 4], [0, -1]])}${M([[3, 4], [0, -1]])} = ${M([['9 + 0', '12 - 4'], ['0', '0 + 1']])} = ${M([[9, 8], [0, 1]])}$`],
          tips: 'Sederhanakan isi kurung dulu, baru kalikan dengan dirinya sendiri.', trap: 'Mengkuadratkan tiap elemen.'
        },
        {
          q: R`Diketahui $A = ${M([[2, -1], [0, 1]])}$ dan $B = ${M([[-1, 1], [1, 0]])}$. Matriks $(A + 2B)^2$ adalah ...`,
          opts: [m([[0, 1], [4, 1]]), m([[0, 1], [2, 1]]), m([[2, 1], [2, 3]]), m([[2, 1], [2, 1]]), m([[3, 2], [1, 2]])], ans: 'C',
          why: { A: 'Elemen dikuadratkan satu per satu.', B: 'Belum dikuadratkan.' },
          steps: [R`$A + 2B = ${M([[0, 1], [2, 1]])}$`, R`$(A + 2B)^2 = ${M([[0, 1], [2, 1]])}${M([[0, 1], [2, 1]])} = ${M([['0 + 2', '0 + 1'], ['0 + 2', '2 + 1']])} = ${M([[2, 1], [2, 3]])}$`],
          tips: 'Baris × kolom, bukan elemen × elemen.', trap: 'Penjabaran (A + 2B)² = A² + 4AB + 4B² salah karena AB ≠ BA.'
        }
      ]
    },
    /* ------------------------------------------------------------- 20 */
    {
      no: 20, topik: MAT, bab: 'mat', level: 'sukar', short: 'Persamaan XA = B',
      ind: 'Menyelesaikan persamaan matriks XA = B untuk menentukan komponen elemen pada matriks X berordo 2×2.',
      soal: [
        {
          q: R`Diketahui $A = ${M([[2, 1], [5, 3]])}$ dan $B = ${M([[-8, -5], [15, 9]])}$. Matriks $X$ yang memenuhi $XA = B$ adalah ...`,
          opts: [m([[1, -2], [0, 3]]), m([[-39, -24], [70, 43]]), m([[-1, 2], [0, -3]]), m([[1, 0], [-2, 3]]), m([[-8, -5], [15, 9]])], ans: 'A',
          why: { B: R`Itu $A^{-1}B$. Karena $X$ di kiri $A$, $X = BA^{-1}$.`, C: 'Tanda invers salah (det A = 1).', D: 'Itu transpos jawaban.', E: R`Itu $B$ — belum dikalikan $A^{-1}$.` },
          steps: [R`$\det A = 6 - 5 = 1$, $A^{-1} = ${M([[3, -1], [-5, 2]])}$`, R`$X = BA^{-1} = ${M([[-8, -5], [15, 9]])}${M([[3, -1], [-5, 2]])} = ${M([['-24 + 25', '8 - 10'], ['45 - 45', '-15 + 18']])} = ${M([[1, -2], [0, 3]])}$`],
          tips: 'XA = B → kalikan A⁻¹ dari kanan.', trap: 'Menulis X = A⁻¹B.'
        },
        {
          q: R`Matriks $X = ${M([['p', 'q'], ['r', 's']])}$ memenuhi $X${M([[1, 2], [3, 4]])} = ${M([[5, 6], [7, 8]])}$. Nilai $r$ adalah ...`,
          opts: ['$4$', '$-2$', '$2$', '$3$', '$-1$'], ans: 'B',
          why: { A: R`Itu elemen baris 2 kolom 1 dari $A^{-1}B$ (urutan salah).`, C: 'Salah tanda.' },
          steps: [R`$\det A = 4 - 6 = -2$, $A^{-1} = -\tfrac12${M([[4, -2], [-3, 1]])} = ${M([[-2, 1], ['\\tfrac32', '-\\tfrac12']])}$`, R`$X = BA^{-1} = ${M([[5, 6], [7, 8]])}${M([[-2, 1], ['\\tfrac32', '-\\tfrac12']])} = ${M([[-1, 2], [-2, 3]])}$`, R`Jadi $r = -2$. Cek: $XA = ${M([['-1 + 6', '-2 + 8'], ['-2 + 9', '-4 + 12']])} = ${M([[5, 6], [7, 8]])}$ ✓`],
          tips: 'Alternatif: baris 2 X dikali A = baris 2 B → r + 3s = 7 dan 2r + 4s = 8 → r = −2.', trap: 'det A negatif — perhatikan tandanya.'
        },
        {
          q: R`Jika $X${M([[2, 3], [1, 2]])} = ${M([[4, 7], [1, 1]])}$, maka jumlah semua elemen matriks $X$ adalah ...`,
          opts: ['$9$', '$3$', '$-3$', '$1$', '$5$'], ans: 'B',
          why: { A: R`Itu jumlah elemen $A^{-1}B$ (urutan salah).` },
          steps: [R`$A^{-1} = ${M([[2, -3], [-1, 2]])}$ ($\det A = 1$)`, R`$X = BA^{-1} = ${M([[4, 7], [1, 1]])}${M([[2, -3], [-1, 2]])} = ${M([[1, 2], [1, -1]])}$`, R`Jumlah elemen: $1 + 2 + 1 - 1 = 3$`],
          tips: 'Cek: X·A harus kembali ke B.', trap: 'Urutan perkalian invers.'
        }
      ]
    },
    /* ------------------------------------------------------------- 21 */
    {
      no: 21, topik: MAT, bab: 'trf', level: 'sedang', short: 'Faktor skala dilatasi',
      ind: 'Menentukan faktor skala k pada transformasi dilatasi titik koordinat menggunakan operasi kesamaan matriks.',
      soal: [
        {
          q: R`Dilatasi $[O, k]$ memetakan $A(-4, 6)$ ke $A'(2, -3)$, yaitu $${V(2, -3)} = ${M([['k', 0], [0, 'k']])}${V(-4, 6)}$. Nilai $k$ adalah ...`,
          opts: ['$-\\tfrac12$', '$\\tfrac12$', '$-2$', '$2$', '$-3$'], ans: 'A',
          why: { B: 'Tanda k salah: −4k = 2 → k negatif.', C: R`Pembagian terbalik ($k = x/x'$).` },
          steps: [R`Kesamaan matriks: $-4k = 2$ dan $6k = -3$`, R`$k = -\tfrac12$ (kedua persamaan konsisten)`],
          tips: 'k = x′/x = y′/y.', trap: 'Membagi terbalik.'
        },
        {
          q: R`Dilatasi pusat $O$ dengan faktor $k$ memetakan $P(2, a)$ ke $P'(6, -9)$. Nilai $k + a$ adalah ...`,
          opts: ['$0$', '$6$', '$-6$', '$3$', '$-3$'], ans: 'A',
          why: { B: R`Tanda $a$ salah: $3a = -9 \Rightarrow a = -3$.`, C: R`Kemungkinan $a = -9$ dan $k = 3$ (lupa membagi).` },
          steps: [R`$${V(6, -9)} = ${M([['k', 0], [0, 'k']])}${V(2, 'a')}$: $2k = 6 \Rightarrow k = 3$`, R`$ka = -9 \Rightarrow a = -3$`, R`$k + a = 0$`],
          tips: 'Gunakan komponen yang lengkap angkanya untuk mencari k dulu.', trap: 'Lupa membagi −9 dengan k.'
        },
        {
          q: R`Dilatasi $[O, k]$ memetakan titik $(k, 2)$ ke titik $(9, 6)$. Nilai $k$ adalah ...`,
          opts: ['$\\pm3$', '$-3$', '$3$', '$9$', '$\\tfrac13$'], ans: 'C',
          why: { A: R`$k = -3$ tidak memenuhi $2k = 6$.`, B: R`$2(-3) = -6 \neq 6$.` },
          steps: [R`$k\cdot k = 9$ dan $2k = 6$`, R`Dari $2k = 6$: $k = 3$ (memenuhi $k^2 = 9$)`],
          tips: 'Selalu cek kedua persamaan dari kesamaan matriks.', trap: 'Menjawab ±3 dari k² = 9 saja.'
        }
      ]
    },
    /* ------------------------------------------------------------- 22 */
    {
      no: 22, topik: MAT, bab: 'trf', level: 'sukar', short: 'Refleksi x = h lalu rotasi',
      ind: 'Menentukan koordinat bayangan hasil komposisi transformasi refleksi terhadap garis x = h dilanjutkan rotasi sudut khusus.',
      soal: [
        {
          q: R`Titik $A(5, 2)$ dicerminkan terhadap garis $x = 2$, kemudian dirotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$. Bayangan akhirnya adalah ...`,
          opts: [p(6, 5), p(-2, -1), p(-1, 2), p(2, 1), p(-2, 1)], ans: 'B',
          why: { A: 'Urutan terbalik (rotasi dulu).', C: 'Baru refleksi saja.', D: R`Rotasi $-90^\circ$ yang dipakai.` },
          steps: [R`Refleksi $x = 2$: $(2\cdot2 - 5,\; 2) = (-1, 2)$`, R`Rotasi $90^\circ$: $(-y, x) = (-2, -1)$`],
          tips: 'Kerjakan bertahap dan catat titik antara.', trap: 'Urutan komposisi dan rumus 2h − x.',
          diagram: [{ type: 'flow', nodes: ['A(5, 2)', "A'(−1, 2)", "A''(−2, −1)"], edges: ['T₁: Refleksi x = 2', 'T₂: Rotasi 90°'] }, { lines: [{ a: 1, b: 0, c: -2, role: 'mirror', label: 'x = 2' }], points: [{ x: 5, y: 2, label: 'A(5, 2)', role: 'src' }, { x: -1, y: 2, label: "A'", role: 'img', pos: 'nw' }, { x: -2, y: -1, label: "A''(−2, −1)", role: 'img2', pos: 'sw' }, { x: 0, y: 0, role: 'ctr' }], arrows: [{ from: [5, 2], to: [-1, 2] }, { from: [-1, 2], to: [-2, -1], curve: true }] }]
        },
        {
          q: R`Titik $B(-1, 3)$ dicerminkan terhadap garis $x = 3$ dilanjutkan rotasi $180^\circ$ pusat $O$. Bayangan akhirnya adalah ...`,
          opts: [p(5, -3), p(7, 3), p(-7, -3), p(-7, 3), p(7, -3)], ans: 'C',
          why: { A: 'Urutan terbalik.', B: 'Baru refleksi saja.', D: 'Rotasi 180° mengubah tanda kedua koordinat.' },
          steps: [R`Refleksi $x = 3$: $(6 - (-1),\; 3) = (7, 3)$`, R`Rotasi $180^\circ$: $(-7, -3)$`],
          tips: '180°: cukup ganti tanda kedua koordinat.', trap: '6 − (−1) = 7.'
        },
        {
          q: R`Titik $C(0, -4)$ dicerminkan terhadap garis $x = -1$, kemudian dirotasi $270^\circ$ berlawanan arah jarum jam dengan pusat $O$. Bayangan akhirnya adalah ...`,
          opts: [p(-4, 2), p(2, 0), p(4, -2), p(-2, -4), p(4, 2)], ans: 'A',
          why: { B: 'Urutan terbalik.', C: R`Itu hasil rotasi $90^\circ$.`, D: 'Baru refleksi saja.' },
          steps: [R`Refleksi $x = -1$: $(-2 - 0,\; -4) = (-2, -4)$`, R`Rotasi $270^\circ$: $(y, -x) = (-4, 2)$`],
          tips: '270° berlawanan = 90° searah jarum jam: (x, y) → (y, −x).', trap: 'Tertukar dengan rotasi 90°.'
        }
      ]
    },
    /* ------------------------------------------------------------- 23 */
    {
      no: 23, topik: MAT, bab: 'trf', level: 'sedang', short: 'Dilatasi lalu rotasi 180°',
      ind: 'Menentukan titik bayangan akhir dari komposisi berurutan antara dilatasi dengan pusat O(0, 0) dilanjutkan rotasi sejauh 180°.',
      soal: [
        {
          q: R`Titik $P(3, -1)$ didilatasi $[O, 2]$, kemudian dirotasi $180^\circ$ pusat $O$. Bayangan akhirnya adalah ...`,
          opts: [p(6, -2), p(-6, 2), p(-3, 1), p(6, 2), p(2, -6)], ans: 'B',
          why: { A: 'Rotasi belum dikerjakan.', C: 'Dilatasi belum dikerjakan.' },
          steps: [R`Dilatasi: $(6, -2)$`, R`Rotasi $180^\circ$: $(-6, 2)$`],
          tips: 'Dilatasi [O, k] lalu rotasi 180° = dilatasi [O, −k].', trap: 'Melewatkan salah satu transformasi.'
        },
        {
          q: R`Bayangan titik $Q(-4, 5)$ oleh dilatasi $[O, 3]$ dilanjutkan rotasi $180^\circ$ dengan pusat $O$ adalah ...`,
          opts: [p(-12, 15), p(4, -5), p(12, -15), p(15, 12), p(-15, -12)], ans: 'C',
          why: { A: 'Rotasi belum dikerjakan.', B: 'Dilatasi belum dikerjakan.', E: R`Rotasi $90^\circ$ yang dipakai, bukan $180^\circ$.` },
          steps: [R`Dilatasi: $(-12, 15)$`, R`Rotasi $180^\circ$: $(12, -15)$`],
          tips: 'Cara cepat: kalikan langsung dengan −3.', trap: 'Memakai rumus rotasi 90°.'
        },
        {
          q: R`Dilatasi $[O, 3]$ dilanjutkan rotasi $180^\circ$ pusat $O$ setara dengan satu transformasi, yaitu ...`,
          opts: [R`dilatasi $[O, 3]$`, R`dilatasi $[O, -3]$`, R`rotasi $180^\circ$ pusat $O$`, R`dilatasi $\left[O, \tfrac13\right]$`, 'refleksi terhadap sumbu Y'], ans: 'B',
          why: { A: 'Rotasi 180° membalik tanda kedua koordinat.', C: 'Perbesaran 3 kali terlewat.' },
          steps: [R`Matriks: $${M([[-1, 0], [0, -1]])}${M([[3, 0], [0, 3]])} = ${M([[-3, 0], [0, -3]])}$`, R`Itu matriks dilatasi $[O, -3]$`],
          tips: 'Rotasi 180° pusat O = dilatasi [O, −1].', trap: 'Mengira rotasi tidak mengubah faktor skala.'
        }
      ]
    },
    /* ------------------------------------------------------------- 24 */
    {
      no: 24, topik: MAT, bab: 'trf', level: 'sedang', short: 'Titik asal (a, b)',
      ind: 'Menentukan koordinat titik asal (a, b) dari pemetaan matriks transformasi linier berordo 2×2 ke titik bayangan.',
      soal: [
        {
          q: R`Matriks $${M([[2, 1], [3, 2]])}$ memetakan titik $(a, b)$ ke titik $(7, 12)$. Koordinat $(a, b)$ adalah ...`,
          opts: [p(26, 45), p(2, 3), p(3, 2), p(-2, -3), p(2, -3)], ans: 'B',
          why: { A: R`Itu $M\cdot(7, 12)$; untuk titik asal gunakan $M^{-1}$.`, C: 'Koordinat tertukar.' },
          steps: [R`$\det M = 4 - 3 = 1$, $M^{-1} = ${M([[2, -1], [-3, 2]])}$`, R`$${V('a', 'b')} = ${M([[2, -1], [-3, 2]])}${V(7, 12)} = ${V('14 - 12', '-21 + 24')} = ${V(2, 3)}$`],
          tips: 'Cek: M·(2, 3) = (7, 12) ✓.', trap: 'Mengalikan M, bukan M⁻¹.'
        },
        {
          q: R`Transformasi $${M([[1, -2], [3, 1]])}$ memetakan titik $(a, b)$ ke $(-3, 5)$. Titik $(a, b)$ adalah ...`,
          opts: [p(-13, -4), p(2, 1), p(7, 14), p(1, 2), p(-1, -2)], ans: 'D',
          why: { A: R`Itu $M\cdot(-3, 5)$.`, B: 'Koordinat tertukar.', C: R`Belum dibagi $\det M = 7$.` },
          steps: [R`$\det M = 1 + 6 = 7$, $M^{-1} = \tfrac17${M([[1, 2], [-3, 1]])}$`, R`$${V('a', 'b')} = \tfrac17${V('-3 + 10', '9 + 5')} = ${V(1, 2)}$`],
          tips: 'Alternatif: selesaikan SPL a − 2b = −3 dan 3a + b = 5.', trap: 'Lupa faktor 1/det.'
        }
      ]
    },
    /* ------------------------------------------------------------- 25 */
    {
      no: 25, topik: MAT, bab: 'trf', level: 'sukar', short: 'Titik pada bayangan refleksi y = k',
      ind: 'Menentukan titik koordinat yang memenuhi kriteria terletak pada bayangan garis hasil pencerminan terhadap garis horizontal y = k.',
      soal: [
        {
          q: R`Garis $2x - y + 1 = 0$ dicerminkan terhadap garis $y = 2$. Titik yang terletak pada garis bayangannya adalah ...`,
          opts: [p(0, 1), p(1, 3), p(2, -1), p(0, -1), p(1, -1)], ans: 'C',
          why: { A: 'Titik ini terletak pada garis asal, bukan bayangan.', B: 'Titik ini terletak pada garis asal.', D: R`Titik ini ada pada bayangan refleksi sumbu X ($2x + y + 1 = 0$) — nilai $k = 2$ terabaikan.`, E: R`Titik ini memenuhi $2x + y - 1 = 0$ (rumus salah $y' = k - y$).` },
          steps: [R`Refleksi $y = 2$: $x = x',\; y = 4 - y'$`, R`$2x' - (4 - y') + 1 = 0 \Rightarrow 2x + y - 3 = 0$`, R`Cek $(2, -1)$: $4 - 1 - 3 = 0$ ✓`],
          tips: 'Tentukan persamaan bayangan dulu, lalu substitusi tiap opsi.', trap: 'Memakai rumus refleksi sumbu X.',
          diagram: { lines: [{ a: 0, b: 1, c: -2, role: 'mirror', label: 'y = 2' }, { a: 2, b: -1, c: 1, role: 'src', label: '2x − y + 1 = 0' }, { a: 2, b: 1, c: -3, role: 'img', label: '2x + y − 3 = 0' }], points: [{ x: 2, y: -1, label: '(2, −1)', role: 'img', pos: 'se' }] }
        },
        {
          q: R`Garis $x + 3y - 6 = 0$ dicerminkan terhadap garis $y = -1$. Jika titik $(a, -2)$ terletak pada bayangannya, nilai $a$ adalah ...`,
          opts: ['$6$', '$12$', '$0$', '$-6$', '$18$'], ans: 'A',
          why: { B: 'Titik dimasukkan ke garis asal (x + 3y − 6 = 0).', C: R`Itu hasil jika dicerminkan terhadap sumbu X ($x - 3y - 6 = 0$).` },
          steps: [R`$y = -2 - y'$: $x + 3(-2 - y) - 6 = 0 \Rightarrow x - 3y - 12 = 0$`, R`Substitusi $(a, -2)$: $a + 6 - 12 = 0 \Rightarrow a = 6$`],
          tips: 'Rumus refleksi y = k: y diganti 2k − y.', trap: 'Lupa nilai 2k.'
        }
      ]
    },
    /* ------------------------------------------------------------- 26 */
    {
      no: 26, topik: MAT, bab: 'mat', level: 'sedang', short: 'AB = C, nilai ab',
      ind: 'Menggunakan operasi perkalian dua matriks AB = C untuk menentukan nilai hasil kali elemen variabel ab.',
      soal: [
        {
          q: R`Jika $${M([['a', 2], [1, 'b']])}${M([[1, 2], [3, 1]])} = ${M([[8, 6], [10, 5]])}$, maka nilai $ab$ adalah ...`,
          opts: ['$6$', '$5$', '$-6$', '$9$', '$8$'], ans: 'A',
          why: { B: R`$5 = a + b$, bukan $ab$.` },
          steps: [R`Baris 1 × kolom 1: $a + 6 = 8 \Rightarrow a = 2$`, R`Baris 2 × kolom 2: $2 + b = 5 \Rightarrow b = 3$`, R`$ab = 6$ (cek: $2a + 2 = 6$ ✓, $1 + 3b = 10$ ✓)`],
          tips: 'Pilih elemen hasil yang hanya memuat satu variabel.', trap: 'Menjawab a + b.'
        },
        {
          q: R`Diketahui $${M([[2, 'a'], ['b', 1]])}${V(3, -1)} = ${V(4, 11)}$. Nilai $ab$ adalah ...`,
          opts: ['$8$', '$-8$', '$6$', '$12$', '$10$'], ans: 'A',
          why: { B: R`$6 - a = 4 \Rightarrow a = 2$ (positif).` },
          steps: [R`Baris 1: $6 - a = 4 \Rightarrow a = 2$`, R`Baris 2: $3b - 1 = 11 \Rightarrow b = 4$`, R`$ab = 8$`],
          tips: 'Matriks × vektor kolom: tiap baris jadi satu persamaan.', trap: 'a·(−1) = −a.'
        },
        {
          q: R`Jika $${M([[1, 'a'], [0, 1]])}${M([[1, 0], ['b', 1]])} = ${M([[5, 2], [2, 1]])}$, maka nilai $ab$ adalah ...`,
          opts: ['$4$', '$5$', '$2$', '$1$', '$8$'], ans: 'A',
          why: { B: R`Elemen $(1,1)$ adalah $1 + ab = 5$, jadi $ab = 4$, bukan $5$.` },
          steps: [R`Hasil kali: $${M([['1 + ab', 'a'], ['b', 1]])} = ${M([[5, 2], [2, 1]])}$`, R`$1 + ab = 5 \Rightarrow ab = 4$ (konsisten: $a = 2,\; b = 2$)`],
          tips: 'Kadang ab langsung muncul sebagai satu elemen — tidak perlu cari a dan b.', trap: 'Membaca 1 + ab sebagai ab.'
        }
      ]
    },
    /* ------------------------------------------------------------- 27 */
    {
      no: 27, topik: MAT, bab: 'mat', level: 'sukar', short: 'det(AB) = det(2C)',
      ind: 'Menerapkan sifat determinan matriks det(AB) = det(2C) untuk mencari nilai penjumlahan variabel elemen matriks.',
      soal: [
        {
          q: R`Diketahui $A = ${M([[4, 2], [3, 2]])}$, $B = ${M([['2x', -2], [1, 1]])}$, dan $C = ${M([[1, 'y'], [1, 6]])}$. Jika $\det(AB) = \det(2C)$, nilai $x + y$ adalah ...`,
          opts: ['$5$', '$3$', '$7$', '$20$', '$4$'], ans: 'A',
          why: { D: R`$20 = 4(x + y)$; masih harus dibagi 4.`, B: R`Kemungkinan $\det(2C)$ dihitung $2\det C$. Ingat $\det(2C) = 2^2\det C$.` },
          steps: [R`$\det A = 8 - 6 = 2$, $\det B = 2x + 2$, $\det C = 6 - y$`, R`$\det(AB) = 2(2x + 2) = 4x + 4$; $\;\det(2C) = 4(6 - y) = 24 - 4y$`, R`$4x + 4 = 24 - 4y \Rightarrow 4x + 4y = 20 \Rightarrow x + y = 5$`],
          tips: 'det(AB) = det A · det B dan det(kC) = k² det C (ordo 2).', trap: 'Memakai det(2C) = 2 det C.'
        },
        {
          q: R`Diketahui $A = ${M([[3, 1], [1, 1]])}$, $B = ${M([['x', -2], [2, 2]])}$, dan $C = ${M([['y', 1], [1, 1]])}$. Jika $\det(AB) = \det(2C)$, nilai $y - x$ adalah ...`,
          opts: ['$-3$', '$3$', '$6$', '$12$', '$2$'], ans: 'B',
          why: { A: R`Itu $x - y$.`, D: R`$12 = 4(y - x)$, belum dibagi 4.` },
          steps: [R`$\det A = 2$, $\det B = 2x + 4$, $\det C = y - 1$`, R`$2(2x + 4) = 4(y - 1) \Rightarrow 4x + 8 = 4y - 4$`, R`$4y - 4x = 12 \Rightarrow y - x = 3$`],
          tips: 'Kumpulkan variabel di satu ruas lalu bagi dengan koefisiennya.', trap: '−(−2)(2) = +4 pada det B.'
        }
      ]
    },
    /* ------------------------------------------------------------- 28 */
    {
      no: 28, topik: MAT, bab: 'mat', level: 'sukar', short: 'det(ABᵗ)',
      ind: 'Menghitung nilai operasi elemen matriks menggunakan definisi nilai determinan transpose matriks det(ABᵗ).',
      soal: [
        {
          q: R`Diketahui $A = ${M([[2, -1], [3, 4]])}$ dan $B = ${M([[1, 2], [-1, 3]])}$. Nilai $\det(AB^t)$ adalah ...`,
          opts: ['$55$', '$-55$', '$16$', '$11$', '$60$'], ans: 'A',
          why: { B: R`$\det(B^t) = \det B$ (tidak berubah tanda).`, C: 'Determinan dijumlahkan, seharusnya dikalikan.', D: R`Itu hanya $\det A$.` },
          steps: [R`$\det A = 8 + 3 = 11$, $\det B = 3 + 2 = 5$`, R`$\det(AB^t) = \det A\cdot\det(B^t) = \det A\cdot\det B = 55$`],
          tips: 'Transpos tidak mengubah determinan — tidak perlu menghitung Bᵗ.', trap: 'Mengira transpos membalik tanda determinan.'
        },
        {
          q: R`Diketahui $A = ${M([['x', 2], [1, 3]])}$ dan $B = ${M([[2, 1], [4, 3]])}$. Jika $\det(AB^t) = 20$, nilai $x$ adalah ...`,
          opts: ['$4$', '$\\tfrac{22}{3}$', '$-4$', '$6$', '$2$'], ans: 'A',
          why: { B: R`$\det B = 2$ terlupa: $3x - 2 = 20$.`, C: 'Salah tanda.' },
          steps: [R`$\det A = 3x - 2$, $\det B^t = \det B = 6 - 4 = 2$`, R`$2(3x - 2) = 20 \Rightarrow 3x - 2 = 10 \Rightarrow x = 4$`],
          tips: 'det(ABᵗ) = det A · det B.', trap: 'Lupa mengalikan det B.'
        },
        {
          q: R`Matriks $A$ dan $B$ berordo $2\times2$ dengan $\det A = 3$ dan $\det B = -2$. Nilai $\det(2AB^t)$ adalah ...`,
          opts: ['$-12$', '$-24$', '$24$', '$-6$', '$-48$'], ans: 'B',
          why: { A: R`$\det(2X) = 2^2\det X$, bukan $2\det X$.`, C: R`$\det(B^t) = \det B = -2$ (tetap negatif).`, E: R`Pangkat 3 hanya untuk ordo 3.` },
          steps: [R`$\det(AB^t) = 3\cdot(-2) = -6$`, R`$\det(2AB^t) = 2^2\cdot(-6) = -24$`],
          tips: 'Gabungkan sifat: det(kX) = kⁿ det X dan det(Xᵗ) = det X.', trap: 'Memakai k bukan k².'
        }
      ]
    },
    /* ------------------------------------------------------------- 29 */
    {
      no: 29, topik: MAT, bab: 'mat', level: 'mudah', short: 'Ordo perkalian berantai',
      ind: 'Menentukan ukuran ordo hasil perkalian berantai tiga buah matriks berbeda dimensi berordo A₂ₓ₃ · B₃ₓ₄ · Cᵀ₄ₓ₂.',
      soal: [
        {
          q: R`Matriks $A$ berordo $2\times3$, $B$ berordo $3\times4$, dan $C$ berordo $2\times4$. Ordo dari $A\cdot B\cdot C^T$ adalah ...`,
          opts: [R`$2\times4$`, R`$3\times2$`, R`$4\times2$`, R`$3\times4$`, R`$2\times2$`], ans: 'E',
          why: { A: 'Itu ordo AB, belum dikali Cᵀ.', C: 'Itu ordo Cᵀ.' },
          steps: [R`$A_{2\times3}B_{3\times4} = (AB)_{2\times4}$`, R`$C^T$ berordo $4\times2$, jadi $(AB)_{2\times4}(C^T)_{4\times2} = 2\times2$`],
          tips: 'Ordo hasil = baris matriks pertama × kolom matriks terakhir.', trap: 'Lupa transpos membalik ordo.'
        },
        {
          q: R`Matriks $P$ berordo $3\times2$, $Q$ berordo $2\times5$, dan $R$ berordo $3\times5$. Ordo dari $R^T\cdot P\cdot Q$ adalah ...`,
          opts: [R`$5\times5$`, R`$3\times5$`, R`$5\times3$`, R`$3\times3$`, 'tidak terdefinisi'], ans: 'A',
          why: { E: R`$R^T_{5\times3}P_{3\times2}$ terdefinisi (3 = 3), begitu pula hasilnya dengan $Q$.` },
          steps: [R`$R^T$ berordo $5\times3$`, R`$(R^TP)_{5\times2}$, lalu $(R^TPQ)_{5\times5}$`],
          tips: 'Coret angka tengah yang sama berurutan.', trap: 'Tidak mentranspos R.'
        },
        {
          q: R`Diketahui $A_{4\times2}$, $B_{2\times3}$, dan $C_{4\times3}$. Ordo dari $AB\,C^T$ adalah ...`,
          opts: [R`$3\times3$`, R`$4\times3$`, R`$4\times4$`, R`$3\times4$`, 'tidak terdefinisi'], ans: 'C',
          why: { B: 'Itu ordo AB saja.', E: R`$(AB)_{4\times3}$ dan $C^T_{3\times4}$ dapat dikalikan.` },
          steps: [R`$(AB)_{4\times3}$`, R`$C^T_{3\times4}$ → $(ABC^T)_{4\times4}$`],
          tips: 'Tulis ordo di bawah tiap matriks, lalu coret angka tengahnya.', trap: 'Lupa transpos.'
        }
      ]
    },
    /* ------------------------------------------------------------- 30 */
    {
      no: 30, topik: MAT, bab: 'mat', level: 'sedang', short: 'Perkalian 2×2 · 2×3',
      ind: 'Menghitung matriks hasil operasi perkalian dua matriks antara berordo 2×2 dengan matriks berordo 2×3.',
      soal: [
        {
          q: R`Diketahui $A = ${M([[1, 2], [-1, 3]])}$ dan $B = ${M([[2, 0, -1], [1, 4, 2]])}$. Hasil $AB$ adalah ...`,
          opts: [m([[4, 8, 3], [1, 12, 7]]), 'tidak terdefinisi karena ordonya berbeda', m([[4, 1], [8, 12], [3, 7]]), m([[4, 8, 3], [1, 12, 5]]), m([[2, 0, -2], [-1, 12, 6]])], ans: 'A',
          why: { B: R`$A_{2\times2}B_{2\times3}$ terdefinisi (2 = 2) dan hasilnya berordo $2\times3$.`, C: R`Hasilnya harus berordo $2\times3$, bukan $3\times2$.`, D: R`$(-1)(-1) + 3(2) = 1 + 6 = 7$.`, E: 'Itu perkalian elemen seletak.' },
          steps: [R`Baris 1: $(2 + 2,\; 0 + 8,\; -1 + 4) = (4, 8, 3)$`, R`Baris 2: $(-2 + 3,\; 0 + 12,\; 1 + 6) = (1, 12, 7)$`, R`$AB = ${M([[4, 8, 3], [1, 12, 7]])}$`],
          tips: 'Ordo hasil 2×3: hitung 6 elemen, baris demi baris.', trap: '(−1)(−1) = +1.'
        },
        {
          q: R`Diketahui $A = ${M([[2, -1], [0, 3]])}$ dan $B = ${M([[1, 3, -2], [4, 0, 1]])}$. Matriks $AB$ adalah ...`,
          opts: [m([[-2, 6, -3], [12, 0, 3]]), m([[-2, 12], [6, 0], [-5, 3]]), m([[-2, 6, -5], [12, 0, 3]]), m([[2, 6, -5], [12, 0, 3]]), 'tidak terdefinisi'], ans: 'C',
          why: { A: R`$2(-2) + (-1)(1) = -5$, bukan $-3$.`, B: 'Itu transpos (ordo 3×2).', D: R`$2(1) + (-1)(4) = -2$.`, E: 'Kolom A (2) = baris B (2), jadi terdefinisi.' },
          steps: [R`Baris 1: $(2 - 4,\; 6 - 0,\; -4 - 1) = (-2, 6, -5)$`, R`Baris 2: $(0 + 12,\; 0 + 0,\; 0 + 3) = (12, 0, 3)$`],
          tips: 'Baris A yang memuat 0 mempercepat hitungan.', trap: 'Salah tanda pada (−1)·(1).'
        }
      ]
    }
  ];

  /* ----- normalisasi ----- */
  const L = 'ABCDE';
  const BY_ID = {};
  KISI.forEach(k => {
    k.soal.forEach((q, i) => {
      q.id = 'kisi' + k.no + '-' + (i + 1);
      q.bab = k.bab;
      q.level = k.level;
      q.kisi = k.no;
      q.kisiPart = i + 1;
      q.subLabel = 'Kisi no. ' + k.no + ' · ' + k.short;
      q.ans = L.indexOf(q.ans);
      const w = {};
      Object.keys(q.why || {}).forEach(key => { if (L.indexOf(key) !== q.ans) w[L.indexOf(key)] = q.why[key]; });
      q.why = w;
      BY_ID[q.id] = q;
    });
  });

  window.KISI = KISI;
  window.KISI_BY_ID = BY_ID;
})();
