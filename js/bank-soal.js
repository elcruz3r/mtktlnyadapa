/* =========================================================================
   bank-soal.js — Tab 3 Bank Soal Latihan
   - Soal hasil transkripsi foto & PDF lampiran (asli: true → badge
     "Soal Asli PH/Kisi-kisi"); isian singkat/menjodohkan/drag-drop
     dikonversi menjadi pilihan ganda A–E.
   - Soal variasi baru per sub-materi (Mudah → Sedang → HOTS/Tipe PAS).
   Format: ans & kunci 'why' memakai huruf A–E (dinormalisasi di bawah).
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const { M, V, Dt } = U;

  const SUB = {
    'm-konsep': { bab: 'mat', label: 'Konsep, Jenis & Transpos' },
    'm-kesamaan': { bab: 'mat', label: 'Kesamaan Matriks' },
    'm-operasi': { bab: 'mat', label: 'Operasi Matriks' },
    'm-det': { bab: 'mat', label: 'Determinan' },
    'm-invers': { bab: 'mat', label: 'Invers Matriks' },
    'm-persamaan': { bab: 'mat', label: 'Persamaan Matriks AX=B / XA=B' },
    'm-spl': { bab: 'mat', label: 'SPL dengan Matriks (Invers & Cramer)' },
    't-translasi': { bab: 'trf', label: 'Translasi' },
    't-refleksi': { bab: 'trf', label: 'Refleksi' },
    't-rotasi': { bab: 'trf', label: 'Rotasi' },
    't-dilatasi': { bab: 'trf', label: 'Dilatasi' },
    't-matriks': { bab: 'trf', label: 'Transformasi dengan Matriks' },
    't-komposisi': { bab: 'trf', label: 'Komposisi Transformasi' }
  };

  const SRC = {
    lkpdKonsep: 'LKPD Konsep Matriks',
    li213: 'Latihan Ingatan 21.3',
    li233: 'Latihan Ingatan 23.3',
    lsm: 'Latihan Soal Matriks',
    pas: 'Latihan Soal PAS',
    cramer: 'LKPD Matriks 2 (Cramer)',
    invers: 'LKPD Invers Matriks'
  };

  const Q = [];
  const add = (o) => Q.push(o);
  const m = (rows) => '$' + M(rows) + '$';
  const p = (x, y) => '$(' + x + ', ' + y + ')$';
  const $ = (s) => '$' + s + '$';
  const TYPES5 = ['matriks baris', 'matriks kolom', 'matriks segitiga atas', 'matriks diagonal', 'matriks identitas'];

  /* =====================================================================
     BAB 1 — MATRIKS
     ===================================================================== */

  /* ---------- Konsep, jenis & transpos ---------- */
  add({
    id: 'mk-a1', sub: 'm-konsep', level: 'mudah', asli: true, src: SRC.lkpdKonsep,
    q: R`Perhatikan enam susunan bilangan berikut.
$$\text{(i) } ${M([[9, 8], [7, 6]])}\quad \text{(ii) } \begin{pmatrix}8\;\;0\;\;1\\ 2\;\;{-6}\;\;1\;\;5\\ 3\;\;{-4}\;\;7\end{pmatrix}\quad \text{(iii) } (1)$$
$$\text{(iv) } ${M([[-2, 5, 3], [1, 12, -6]])}\quad \text{(v) } \begin{pmatrix}\begin{matrix}1&2\\3&4\end{matrix}\\ -2\\ 0\end{pmatrix}\quad \text{(vi) } ${V(5, 6, 7)}$$
Susunan yang merupakan matriks adalah ...`,
    opts: ['(i), (iii), (iv), dan (vi)', '(i), (iv), dan (vi) saja', '(i), (ii), (iv), (v), dan (vi)', '(i), (ii), (iv), dan (vi)', 'semua susunan'],
    ans: 'A',
    why: {
      B: R`Susunan (iii) $(1)$ tetap matriks, yaitu matriks berordo $1\times1$. Satu elemen pun sah selama tersusun dalam baris & kolom.`,
      C: R`(ii) dan (v) bukan matriks karena banyak elemen tiap barisnya tidak sama (tidak berbentuk persegi panjang).`,
      D: R`(ii) bukan matriks: baris kedua berisi 4 elemen sedangkan baris lain 3 elemen. Selain itu (iii) terlewat.`,
      E: R`Tidak semua susunan dalam kurung adalah matriks. Syaratnya setiap baris punya banyak elemen yang sama.`
    },
    steps: [
      R`Syarat matriks: bilangan tersusun dalam baris dan kolom berbentuk persegi panjang (setiap baris sama banyak elemennya).`,
      R`(i) ordo $2\times2$ ✓, (iii) ordo $1\times1$ ✓, (iv) ordo $2\times3$ ✓, (vi) ordo $3\times1$ ✓.`,
      R`(ii) baris ke-2 berisi 4 elemen, baris lain 3 elemen → bukan matriks. (v) dua baris berisi 2 elemen, dua baris lain hanya 1 → bukan matriks.`
    ],
    tips: 'Hitung banyak elemen setiap baris. Jika ada satu baris yang berbeda jumlahnya, susunan itu langsung gugur.',
    trap: 'Matriks 1×1 seperti (1) sering dikira bukan matriks, padahal sah.'
  });

  [
    { id: 'mk-a2', mat: [[3, -7, 4]], ans: 'A', why: 'Matriks ini hanya punya 1 baris (ordo 1×3), jadi disebut matriks baris.' },
    { id: 'mk-a3', mat: [[6, 2, 8], [0, 6, 5], [0, 0, 9]], ans: 'C', why: 'Semua elemen di bawah diagonal utama bernilai 0, tetapi elemen di atas diagonal tidak nol → segitiga atas.' },
    { id: 'mk-a4', mat: [[7, 0, 0], [0, 8, 0], [0, 0, 9]], ans: 'D', why: 'Semua elemen di luar diagonal utama nol dan elemen diagonalnya tidak semuanya 1 → matriks diagonal.' },
    { id: 'mk-a5', mat: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ans: 'E', why: 'Matriks diagonal yang semua elemen diagonalnya 1 adalah matriks identitas (nama paling khusus).' }
  ].forEach((it, i) => add({
    id: it.id, sub: 'm-konsep', level: 'mudah', asli: true, src: SRC.lkpdKonsep,
    q: R`Jenis matriks yang paling tepat untuk $A = ${M(it.mat)}$ adalah ...`,
    opts: TYPES5.slice(), ans: it.ans, dropWhyKey: true,
    why: {
      A: 'Matriks baris hanya memiliki satu baris, sedangkan matriks ini memiliki lebih dari satu baris.',
      B: 'Matriks kolom hanya memiliki satu kolom.',
      C: i >= 2 ? 'Benar bahwa elemen di bawah diagonal nol, tetapi elemen di atas diagonal juga nol, sehingga ada nama yang lebih khusus.' : 'Segitiga atas harus matriks persegi dengan elemen di bawah diagonal utama nol.',
      D: i === 3 ? 'Matriks ini memang diagonal, tetapi karena semua elemen diagonalnya 1, nama yang paling tepat adalah identitas.' : 'Matriks diagonal mensyaratkan semua elemen di luar diagonal utama nol.',
      E: 'Matriks identitas: diagonal utama semuanya 1 dan elemen lain 0.'
    },
    steps: [R`Amati ordo dan posisi elemen nol pada $A = ${M(it.mat)}$.`, it.why],
    tips: 'Urutan pengecekan: baris/kolom? → persegi? → posisi nol (segitiga/diagonal)? → elemen diagonal sama (skalar)? → semuanya 1 (identitas)?',
    trap: 'Identitas juga diagonal, dan diagonal juga segitiga. Jika diminta “paling tepat”, pilih nama yang paling khusus.'
  }));

  add({
    id: 'mk-a6', sub: 'm-konsep', level: 'sedang', asli: true, src: SRC.lkpdKonsep,
    q: R`Jodohkan matriks dengan pernyataan yang sesuai.
$$P = ${V(2, 5, -7)},\quad Q = ${V(2, -7, 5)},\quad R = ${M([[2, 5, -7]])},\quad S = ${M([[3, -7], [2, 5]])}$$
(1) berordo $3\times1$ &nbsp; (2) berordo $1\times3$ &nbsp; (3) memiliki $a_{12} = -7$ &nbsp; (4) memiliki $a_{21} = -7$<br>Pasangan yang tepat adalah ...`,
    opts: ['P–1, Q–4, R–2, S–3', 'P–1, Q–3, R–2, S–4', 'P–2, Q–4, R–1, S–3', 'P–1, Q–4, R–3, S–2', 'P–4, Q–1, R–2, S–3'],
    ans: 'A',
    why: {
      B: R`$a_{12}$ berarti baris 1 kolom 2, sedangkan $a_{21}$ baris 2 kolom 1. Pada $Q$, $-7$ ada di baris 2 kolom 1 ($a_{21}$); pada $S$, $-7$ ada di baris 1 kolom 2 ($a_{12}$).`,
      C: 'Ordo ditulis (banyak baris) × (banyak kolom). P memiliki 3 baris dan 1 kolom → 3×1, bukan 1×3.',
      D: R`$R = (2\;\;5\;\;-7)$ berordo $1\times3$, dan elemen $-7$ di $R$ adalah $r_{13}$, bukan $r_{12}$.`,
      E: R`Pada $P$, elemen baris 2 kolom 1 adalah $5$, bukan $-7$ ($-7$ ada di $a_{31}$).`
    },
    steps: [
      R`$P$ dan $Q$ sama-sama $3\times1$, tetapi hanya $Q$ yang memiliki $a_{21} = -7$. Maka $Q$–4 dan $P$–1.`,
      R`$R$ hanya satu baris dengan tiga kolom → berordo $1\times3$ → $R$–2.`,
      R`$S$: baris 1 kolom 2 bernilai $-7$ → $a_{12} = -7$ → $S$–3.`
    ],
    tips: R`Baca indeks $a_{ij}$ sebagai “baris $i$, kolom $j$” — selalu baris dulu.`,
    trap: R`Tertukar membaca $a_{12}$ dan $a_{21}$.`
  });

  [
    { id: 'mk-a7', A: [[1, -5, 6], [2, 8, -9]], opts: [m([[1, 2], [-5, 8], [6, -9]]), m([[6, -9], [-5, 8], [1, 2]]), m([[1, -5, 6], [2, 8, -9]]), m([[2, 8, -9], [1, -5, 6]]), m([[1, 2], [-5, 8], [-6, 9]])], ans: 'A', lvl: 'mudah' },
    { id: 'mk-a8', A: [[5, -7], [3, -2]], opts: [m([[5, -7], [3, -2]]), m([[5, 3], [-7, -2]]), m([[-2, -7], [3, 5]]), m([[-2, 3], [-7, 5]]), m([[5, 3], [-7, 2]])], ans: 'B', lvl: 'mudah' }
  ].forEach(it => add({
    id: it.id, sub: 'm-konsep', level: it.lvl, asli: true, src: SRC.lkpdKonsep,
    q: R`Diketahui matriks $A = ${M(it.A)}$, maka transpos matriks $A$ adalah ...`,
    opts: it.opts, ans: it.ans,
    why: {},
    steps: [R`Transpos: baris ke-1 menjadi kolom ke-1, baris ke-2 menjadi kolom ke-2.`, R`$A^T = ${M(U.T(it.A))}$`],
    tips: 'Tulis baris pertama A secara vertikal sebagai kolom pertama Aᵀ, dan seterusnya. Ordo m×n menjadi n×m.',
    trap: 'Membalik urutan baris atau mengubah tanda elemen. Transpos hanya memindahkan posisi, tidak mengubah nilai.'
  }));

  add({
    id: 'mk-a9', sub: 'm-konsep', level: 'mudah', asli: true, src: SRC.lkpdKonsep,
    q: R`Diketahui matriks $A = ${M([[2, 5, 10]])}$, maka transpos matriks $A$ adalah ...`,
    opts: [$(V(2, 5, 10)), $(V(10, 5, 2)), m([[2, 5, 10]]), m([[10, 5, 2]]), 'Tidak memiliki transpos karena bukan matriks persegi'],
    ans: 'A',
    why: { B: 'Urutan elemen tidak dibalik; elemen pertama tetap di atas.', E: 'Setiap matriks punya transpos, termasuk matriks yang tidak persegi. Ordo 1×3 menjadi 3×1.' },
    steps: [R`$A$ berordo $1\times3$, maka $A^T$ berordo $3\times1$.`, R`$A^T = ${V(2, 5, 10)}$`],
    tips: 'Transpos matriks baris selalu berupa matriks kolom (dan sebaliknya).',
    trap: 'Mengira transpos hanya berlaku untuk matriks persegi.'
  });

  add({
    id: 'mk-v1', sub: 'm-konsep', level: 'mudah', asli: false,
    q: R`Diketahui $P = ${M([[2, -1, 0, 4], [5, 3, -2, 1], [7, 6, 8, -3]])}$. Ordo matriks $P$ dan elemen $p_{23}$ berturut-turut adalah ...`,
    opts: [R`$3\times4$ dan $-2$`, R`$4\times3$ dan $-2$`, R`$3\times4$ dan $6$`, R`$4\times3$ dan $6$`, R`$3\times4$ dan $0$`],
    ans: 'A',
    why: { B: 'Ordo = baris × kolom. P punya 3 baris dan 4 kolom.', C: R`$6$ adalah $p_{32}$ (baris 3, kolom 2). Indeks ditulis baris dulu.`, D: 'Ordo dan indeks sama-sama tertukar.', E: R`$0$ adalah $p_{13}$.` },
    steps: [R`Banyak baris 3, banyak kolom 4 → ordo $3\times4$.`, R`$p_{23}$ = baris ke-2, kolom ke-3 → baris ke-2 adalah $(5,\,3,\,-2,\,1)$, kolom ke-3 → $-2$.`],
    tips: 'Pakai jari: turun ke baris i, lalu geser ke kanan ke kolom j.',
    trap: 'Membaca indeks sebagai kolom dulu (p₃₂).'
  });
  add({
    id: 'mk-v2', sub: 'm-konsep', level: 'mudah', asli: false,
    q: R`Matriks berikut yang merupakan <b>matriks skalar</b> adalah ...`,
    opts: [m([[5, 0], [0, 1]]), m([[5, 0], [0, 5]]), m([[5, 5], [5, 5]]), m([[0, 5], [5, 0]]), m([[5, 0], [5, 5]])],
    ans: 'B',
    why: { A: 'Ini matriks diagonal, tetapi elemen diagonalnya tidak sama (5 dan 1).', C: 'Elemen di luar diagonal tidak nol.', D: 'Elemen diagonal utamanya justru nol.', E: 'Ini matriks segitiga bawah.' },
    steps: ['Matriks skalar = matriks diagonal yang semua elemen diagonal utamanya sama.', R`Hanya $${M([[5, 0], [0, 5]])} = 5I$ yang memenuhi.`],
    tips: 'Matriks skalar selalu bisa ditulis kI.',
    trap: 'Tertukar antara matriks diagonal biasa dan matriks skalar.'
  });
  add({
    id: 'mk-v3', sub: 'm-konsep', level: 'sedang', asli: false,
    q: R`Matriks $A = ${M([[3, '2x-1'], [7, 4]])}$ adalah matriks simetris ($A = A^T$). Nilai $x$ adalah ...`,
    opts: ['$3$', '$4$', '$7$', '$-3$', '$8$'],
    ans: 'B',
    why: { A: R`$2x - 1 = 7 \Rightarrow 2x = 8$, bukan $6$. Hati-hati memindahkan $-1$ ke ruas kanan (menjadi $+1$).`, E: R`$2x = 8$ masih harus dibagi 2.`, C: R`$7$ adalah nilai $2x - 1$, bukan $x$.` },
    steps: [R`$A^T = ${M([[3, 7], ['2x-1', 4]])}$. Simetris berarti $a_{12} = a_{21}$.`, R`$2x - 1 = 7 \Rightarrow 2x = 8 \Rightarrow x = 4$.`],
    tips: 'Matriks simetris: elemen yang “bercermin” terhadap diagonal utama nilainya sama.',
    trap: 'Lupa membagi koefisien atau salah tanda saat pindah ruas.'
  });
  add({
    id: 'mk-v4', sub: 'm-konsep', level: 'sedang', asli: false,
    q: R`Matriks $A = ${M([['2x-3', 'y+1'], [0, 'x+y']])}$ merupakan matriks identitas. Nilai $x - y$ adalah ...`,
    opts: ['$1$', '$3$', '$-3$', '$5$', '$-1$'],
    ans: 'B',
    why: { A: R`$1$ adalah nilai $x + y$, bukan $x - y$.`, C: R`Tanda terbalik: $x - y = 2 - (-1) = 3$.`, E: R`Cek $y$: $y + 1 = 0 \Rightarrow y = -1$.` },
    steps: [R`Identitas $I = ${M([[1, 0], [0, 1]])}$, maka $y + 1 = 0 \Rightarrow y = -1$.`, R`$2x - 3 = 1 \Rightarrow x = 2$. Cek: $x + y = 1$ ✓.`, R`$x - y = 2 - (-1) = 3$.`],
    tips: 'Samakan elemen satu per satu dengan matriks identitas, lalu cek elemen sisanya agar konsisten.',
    trap: 'Mengurangkan bilangan negatif: 2 − (−1) = 3.'
  });
  add({
    id: 'mk-v5', sub: 'm-konsep', level: 'hots', asli: false,
    q: R`Diketahui $A = ${M([[1, 2], [0, 3]])}$ dan $B = ${M([[2, -1], [3, 4]])}$. Matriks $(AB)^T$ adalah ...`,
    opts: [m([[8, 7], [9, 12]]), m([[2, 3], [1, 18]]), m([[8, 9], [7, 12]]), m([[2, 1], [3, 18]]), m([[8, 9], [7, -12]])],
    ans: 'C',
    why: { A: R`Itu $AB$ yang belum ditranspos.`, B: R`Itu $A^TB^T$. Sifat yang benar: $(AB)^T = B^TA^T$, bukan $A^TB^T$.`, D: R`Itu $BA$ — urutan perkalian terbalik dan belum ditranspos.`, E: R`Elemen baris 2 kolom 2 dari $AB$: $0\cdot(-1) + 3\cdot4 = 12$ (positif).` },
    steps: [R`$AB = ${M([['1\\cdot2+2\\cdot3', '1\\cdot(-1)+2\\cdot4'], ['0\\cdot2+3\\cdot3', '0\\cdot(-1)+3\\cdot4']])} = ${M([[8, 7], [9, 12]])}$`, R`$(AB)^T = ${M([[8, 9], [7, 12]])}$ (sama dengan $B^TA^T$).`],
    tips: R`Untuk $(AB)^T$, paling aman hitung $AB$ dulu lalu transposkan.`,
    trap: R`Menganggap $(AB)^T = A^TB^T$. Yang benar urutannya terbalik: $B^TA^T$.`
  });

  /* ---------- Kesamaan matriks ---------- */
  add({
    id: 'ms-a1', sub: 'm-kesamaan', level: 'mudah', asli: true, src: SRC.lkpdKonsep,
    q: R`Diketahui $${M([['2a', -3], [5, 16]])} = ${M([[-10, -3], [5, '2b']])}$. Nilai $a$ dan $b$ adalah ...`,
    opts: [R`$a = -5,\; b = 8$`, R`$a = -20,\; b = 32$`, R`$a = 5,\; b = 8$`, R`$a = -5,\; b = 32$`, R`$a = -12,\; b = 14$`],
    ans: 'A',
    why: { B: R`$2a = -10$ harus <b>dibagi</b> 2, bukan dikali 2.`, C: R`Tanda $a$ salah: $-10 : 2 = -5$.`, D: R`$2b = 16 \Rightarrow b = 8$, bukan $32$.`, E: R`Koefisien 2 tidak boleh dipindah dengan pengurangan; $2a = -10 \Rightarrow a = -10 : 2$.` },
    steps: [R`Elemen seletak sama: $2a = -10$ dan $16 = 2b$.`, R`$a = -5$ dan $b = 8$.`],
    tips: 'Cukup bandingkan elemen yang memuat variabel.',
    trap: 'Membagi vs mengalikan koefisien.'
  });
  add({
    id: 'ms-a2', sub: 'm-kesamaan', level: 'sedang', asli: true, src: SRC.lkpdKonsep,
    q: R`Tentukan nilai $a, b, c$, dan $d$ dari kesamaan $${M([['3a', -8, '2d-3'], ['b', '8c', -13]])} = ${M([['a-4', -8, 15], ['-2b+15', '5c+21', -13]])}$.`,
    opts: [R`$a = -2,\; b = 5,\; c = 7,\; d = 9$`, R`$a = 2,\; b = 5,\; c = 7,\; d = 9$`, R`$a = -2,\; b = 15,\; c = 7,\; d = 9$`, R`$a = -2,\; b = 5,\; c = \tfrac{21}{13},\; d = 9$`, R`$a = -2,\; b = 5,\; c = 7,\; d = 6$`],
    ans: 'A',
    why: { B: R`$3a - a = -4 \Rightarrow 2a = -4 \Rightarrow a = -2$ (negatif).`, C: R`$-2b$ harus dipindah ke kiri: $b + 2b = 15 \Rightarrow b = 5$.`, D: R`$8c - 5c = 21$, bukan $8c + 5c$.`, E: R`$2d - 3 = 15 \Rightarrow 2d = 18$, bukan $12$.` },
    steps: [R`$3a = a - 4 \Rightarrow a = -2$`, R`$b = -2b + 15 \Rightarrow 3b = 15 \Rightarrow b = 5$`, R`$8c = 5c + 21 \Rightarrow c = 7$`, R`$2d - 3 = 15 \Rightarrow d = 9$`],
    tips: 'Kumpulkan variabel di ruas kiri, konstanta di ruas kanan.',
    trap: 'Salah tanda saat memindahkan suku antar ruas.'
  });
  add({
    id: 'ms-a3', sub: 'm-kesamaan', level: 'sedang', asli: true, src: SRC.li213 + ' no. 6',
    q: R`Jika $${M([['x', 2], ['y', '2x-y']])} = \dfrac12${M([[6, 4], ['2y', 8]])}$, maka nilai $y$ adalah ...`,
    opts: ['$2$', '$3$', '$4$', '$6$', '$8$'], ans: 'A',
    why: { C: R`Lupa mengalikan $\tfrac12$ ke elemen $8$: seharusnya $2x - y = 4$.`, D: R`$6$ adalah elemen sebelum dikali $\tfrac12$.` },
    steps: [R`Ruas kanan: $\tfrac12${M([[6, 4], ['2y', 8]])} = ${M([[3, 2], ['y', 4]])}$.`, R`$x = 3$ dan $2x - y = 4 \Rightarrow 6 - y = 4 \Rightarrow y = 2$.`],
    tips: 'Kalikan skalar ke ruas kanan lebih dahulu, baru samakan.',
    trap: 'Lupa mengalikan skalar ½ ke semua elemen.'
  });
  add({
    id: 'ms-a4', sub: 'm-kesamaan', level: 'sedang', asli: true, src: SRC.li213 + ' no. 7',
    q: R`Dari persamaan matriks $${M([['x', -2], [-4, 'y']])} + 2${M([[-1, 3], [4, 'x']])} = ${M([['y', 4], [4, 10]])}$, nilai $x$ yang memenuhi adalah ...`,
    opts: ['$2$', '$4$', '$5$', '$6$', '$8$'], ans: 'B',
    why: { D: R`Jika lupa mengalikan 2 pada elemen $x$: $y + x = 10$ dan $x - 1 = y$ → $x = 5{,}5$. Kalikan 2 ke semua elemen.` },
    steps: [R`Ruas kiri: $${M([['x-2', 4], [4, 'y+2x']])}$.`, R`Baris 1 kolom 1: $x - 2 = y$; baris 2 kolom 2: $y + 2x = 10$.`, R`Substitusi: $x - 2 + 2x = 10 \Rightarrow 3x = 12 \Rightarrow x = 4$ (dan $y = 2$).`],
    tips: 'Gunakan elemen yang memuat variabel saja, lalu selesaikan SPLDV-nya.',
    trap: 'Skalar 2 hanya dikalikan ke sebagian elemen.'
  });
  add({
    id: 'ms-a5', sub: 'm-kesamaan', level: 'hots', asli: true, src: SRC.lsm + ' no. 1',
    q: R`Diketahui $A = ${M([['a', 4], ['2b', '3c']])}$ dan $B = ${M([['2c-3b', '2a+1'], ['a', 'b+7']])}$. Agar memenuhi $A - B^T = B^T$, maka nilai $c$ adalah ...`,
    opts: ['$1$', '$2$', '$4$', '$8$', '$16$'], ans: 'D',
    why: { C: R`Kemungkinan lupa transpos. Ingat $B^T = ${M([['2c-3b', 'a'], ['2a+1', 'b+7']])}$.` },
    steps: [R`$A - B^T = B^T \Rightarrow A = 2B^T$, dengan $2B^T = ${M([['4c-6b', '2a'], ['4a+2', '2b+14']])}$.`, R`$4 = 2a \Rightarrow a = 2$; $\;2b = 4a + 2 = 10 \Rightarrow b = 5$.`, R`$3c = 2b + 14 = 24 \Rightarrow c = 8$. Cek: $a = 4c - 6b = 32 - 30 = 2$ ✓.`],
    tips: R`Sederhanakan persamaannya dulu: $A - B^T = B^T \Leftrightarrow A = 2B^T$.`,
    trap: 'Lupa mentranspos B sebelum menyamakan elemen.'
  });
  add({
    id: 'ms-a6', sub: 'm-kesamaan', level: 'hots', asli: true, src: SRC.lsm + ' no. 2',
    q: R`Matriks $A = ${M([[1, 'a+b'], ['b', 'c']])}$, $B = ${M([['a-1', 0], ['-c', 'd']])}$, dan $C = ${M([[1, 0], [1, 1]])}$. Jika $A + B^T = C + ${M([[0, 0], [1, 0]])}$, maka nilai $d$ adalah ...`,
    opts: ['$-2$', '$-1$', '$0$', '$1$', '$2$'], ans: 'A',
    why: { E: R`Tanda: $c + d = 1$ dengan $c = 3$ memberi $d = -2$.`, D: R`Kemungkinan $B$ tidak ditranspos sehingga elemen $-c$ dan $0$ tertukar posisi.` },
    steps: [R`$B^T = ${M([['a-1', '-c'], [0, 'd']])}$, sehingga $A + B^T = ${M([['a', 'a+b-c'], ['b', 'c+d']])}$.`, R`Ruas kanan: $${M([[1, 0], [2, 1]])}$. Maka $a = 1$, $b = 2$.`, R`$a + b - c = 0 \Rightarrow c = 3$; $\;c + d = 1 \Rightarrow d = -2$.`],
    tips: 'Kerjakan elemen yang langsung memberi nilai (a dan b) dulu.',
    trap: 'Lupa transpos B.'
  });
  add({
    id: 'ms-a7', sub: 'm-kesamaan', level: 'hots', asli: true, src: SRC.lsm + ' no. 3',
    q: R`Matriks $A = ${M([[1, 'a+b'], ['b', 'c']])}$, $B = ${M([['a-1', 0], ['-c', 'd']])}$, dan $C = ${M([[1, 0], [1, 1]])}$. Jika $A + B^T = C^2$, maka nilai $d$ adalah ...`,
    opts: ['$-1$', '$-2$', '$0$', '$1$', '$2$'], ans: 'B',
    why: { D: R`$C^2 \neq C$. Hitung $C^2 = ${M([[1, 0], [2, 1]])}$.`, C: R`$C^2$ bukan dihitung dengan mengkuadratkan tiap elemen.` },
    steps: [R`$C^2 = ${M([[1, 0], [1, 1]])}${M([[1, 0], [1, 1]])} = ${M([[1, 0], [2, 1]])}$.`, R`$A + B^T = ${M([['a', 'a+b-c'], ['b', 'c+d']])} = ${M([[1, 0], [2, 1]])}$.`, R`$a = 1,\; b = 2,\; c = 3,\; d = 1 - 3 = -2$.`],
    tips: 'C² dihitung dengan perkalian matriks C·C.',
    trap: 'Mengkuadratkan elemen satu per satu.'
  });
  add({
    id: 'ms-a8', sub: 'm-kesamaan', level: 'hots', asli: true, src: SRC.lsm + ' no. 5',
    q: R`Nilai $x - y$ jika diketahui $${M([['x-5', 4], [-5, 2]])}${M([[4, -1], [2, 'y-1']])} = ${M([[0, 2], [-16, 5]])}$ adalah ...`,
    opts: ['$1$', '$2$', '$3$', '$4$', '$5$'], ans: 'B',
    why: { D: R`$4$ adalah $x + y$, bukan $x - y$.`, C: R`$3$ adalah nilai $x$ saja.` },
    steps: [R`Baris 1 × kolom 1: $4(x - 5) + 4\cdot2 = 0 \Rightarrow 4x - 12 = 0 \Rightarrow x = 3$.`, R`Baris 1 × kolom 2: $-(x - 5) + 4(y - 1) = 2 \Rightarrow 2 + 4y - 4 = 2 \Rightarrow y = 1$.`, R`$x - y = 3 - 1 = 2$. (Cek baris 2 kolom 2: $5 + 2(0) = 5$ ✓)`],
    tips: 'Tidak perlu mengalikan semua elemen; pilih elemen hasil yang memuat x atau y saja.',
    trap: 'Salah tanda pada −(x − 5).'
  });
  add({
    id: 'ms-v1', sub: 'm-kesamaan', level: 'mudah', asli: false,
    q: R`Jika $${M([['x+3', 5], [2, '2y']])} = ${M([[7, 5], [2, -6]])}$, maka nilai $x + y$ adalah ...`,
    opts: ['$-7$', '$-1$', '$1$', '$7$', '$13$'], ans: 'C',
    why: { A: R`Itu $-(x - y)$.`, B: R`$x = 7 - 3 = 4$, bukan $-4$.`, D: R`$7 = x - y$, bukan $x + y$.`, E: R`$x + 3 = 7 \Rightarrow x = 4$ (dikurangi 3, bukan ditambah).` },
    steps: [R`$x + 3 = 7 \Rightarrow x = 4$`, R`$2y = -6 \Rightarrow y = -3$`, R`$x + y = 4 + (-3) = 1$`],
    tips: 'Selesaikan satu per satu, lalu masukkan ke bentuk yang diminta.', trap: 'Salah tanda saat memindahkan konstanta.'
  });
  add({
    id: 'ms-v2', sub: 'm-kesamaan', level: 'sedang', asli: false,
    q: R`Diketahui $${M([['2x+y', 4], [6, 'x-y']])} = ${M([[8, 4], [6, 1]])}$. Nilai $xy$ adalah ...`,
    opts: ['$5$', '$6$', '$1$', '$8$', '$-6$'], ans: 'B',
    why: { A: R`$5$ adalah $x + y$.`, C: R`$1$ adalah $x - y$ (dari soal).` },
    steps: [R`$2x + y = 8$ dan $x - y = 1$.`, R`Jumlahkan: $3x = 9 \Rightarrow x = 3$, lalu $y = 2$.`, R`$xy = 6$`],
    tips: 'Eliminasi y dengan menjumlahkan kedua persamaan.', trap: 'Menjawab nilai lain (x + y atau x − y).'
  });
  add({
    id: 'ms-v3', sub: 'm-kesamaan', level: 'sedang', asli: false,
    q: R`Diketahui $A = ${M([['p+2', 5], ['3q', 4]])}$ dan $B = ${M([[7, 9], [5, 4]])}$. Jika $A^T = B$, nilai $p + q$ adalah ...`,
    opts: ['$8$', '$2$', '$15$', '$\\tfrac{20}{3}$', '$6$'], ans: 'A',
    why: { D: R`Kamu menyamakan $A$ (bukan $A^T$) dengan $B$ sehingga $3q = 5$. Transposkan dulu.`, B: R`$2 = p - q$.`, C: R`$15 = pq$.` },
    steps: [R`$A^T = ${M([['p+2', '3q'], [5, 4]])}$`, R`$p + 2 = 7 \Rightarrow p = 5$; $3q = 9 \Rightarrow q = 3$`, R`$p + q = 8$`],
    tips: 'Saat ada transpos, tulis ulang matriks yang ditranspos sebelum menyamakan.', trap: 'Lupa transpos.'
  });
  add({
    id: 'ms-v4', sub: 'm-kesamaan', level: 'sedang', asli: false,
    q: R`Jika $2${M([['a', 1], [-1, 'b']])} + ${M([[3, -4], ['c', 2]])} = ${M([[5, -2], [1, 8]])}$, maka $a + b + c = \dots$`,
    opts: ['$5$', '$6$', '$7$', '$10$', '$11$'], ans: 'C',
    why: { D: R`Skalar 2 tidak dikalikan ke matriks pertama (diperoleh $a = 2, b = 6, c = 2$).`, B: R`$c$: $-2 + c = 1 \Rightarrow c = 3$, bukan $2$.` },
    steps: [R`Ruas kiri: $${M([['2a+3', -2], ['-2+c', '2b+2']])}$`, R`$2a + 3 = 5 \Rightarrow a = 1$; $\;-2 + c = 1 \Rightarrow c = 3$; $\;2b + 2 = 8 \Rightarrow b = 3$`, R`$a + b + c = 7$`],
    tips: 'Kalikan skalar dulu, baru jumlahkan elemen seletak.', trap: 'Skalar hanya dikalikan ke sebagian elemen.'
  });
  add({
    id: 'ms-v5', sub: 'm-kesamaan', level: 'hots', asli: false,
    q: R`Jika $${M([[2, 1], ['x', 3]])}${V(1, 'y')} = ${V(5, 11)}$, nilai $2x - y$ adalah ...`,
    opts: ['$1$', '$-1$', '$7$', '$4$', '$13$'], ans: 'A',
    why: { C: R`$7 = 2x + y$.`, B: R`Tanda terbalik.` },
    steps: [R`Baris 1: $2\cdot1 + 1\cdot y = 5 \Rightarrow y = 3$`, R`Baris 2: $x\cdot1 + 3y = 11 \Rightarrow x = 2$`, R`$2x - y = 4 - 3 = 1$`],
    tips: 'Kerjakan baris yang hanya memuat satu variabel lebih dulu.', trap: 'Salah mengalikan baris × kolom.'
  });

  /* ---------- Operasi matriks ---------- */
  add({
    id: 'mo-a1', sub: 'm-operasi', level: 'mudah', asli: true, src: SRC.li213 + ' no. 1',
    q: R`Diketahui $A = ${M([[2, 1], [0, -1]])}$ dan $B = ${M([[-1, 1], [0, 2]])}$. Nilai $A - 2B = \dots$`,
    opts: [m([[4, 1], [0, 5]]), m([[4, -1], [0, -5]]), m([[0, -1], [0, -5]]), m([[0, 3], [0, 3]]), m([[0, -1], [0, 3]])], ans: 'B',
    why: { A: R`Salah tanda: $1 - 2 = -1$ dan $-1 - 4 = -5$.`, C: R`Elemen $a_{11}$: $2 - 2(-1) = 2 + 2 = 4$, bukan $0$.`, D: 'Sepertinya kamu menjumlahkan (A + 2B), bukan mengurangkan.' },
    steps: [R`$2B = ${M([[-2, 2], [0, 4]])}$`, R`$A - 2B = ${M([['2-(-2)', '1-2'], ['0-0', '-1-4']])} = ${M([[4, -1], [0, -5]])}$`],
    tips: 'A − 2B = A + (−2)B; kalikan −2 ke B lalu jumlahkan.', trap: '2 − (−2) = 4, bukan 0.'
  });
  add({
    id: 'mo-a2', sub: 'm-operasi', level: 'mudah', asli: true, src: SRC.li213 + ' no. 2',
    q: R`Jika $A = ${M([[1, 2], [3, 4]])}$, $B = ${M([[2, 3], [0, 1]])}$, dan $C = ${M([[5, 2], [-1, 0]])}$, maka bentuk paling sederhana dari $(A + C) - (A + B)$ adalah ...`,
    opts: [m([[5, 4], [5, 4]]), m([[4, 7], [2, 5]]), m([[4, 0], [-4, 4]]), m([[3, -1], [3, 3]]), m([[3, -1], [-1, -1]])], ans: 'E',
    why: { D: R`$-1 - 0 = -1$ dan $0 - 1 = -1$ (baris 2).`, B: R`Itu $A + C - \dots$ tanpa menghilangkan $A$. Sederhanakan dulu: $(A + C) - (A + B) = C - B$.` },
    steps: [R`$(A + C) - (A + B) = C - B$`, R`$C - B = ${M([['5-2', '2-3'], ['-1-0', '0-1']])} = ${M([[3, -1], [-1, -1]])}$`],
    tips: 'Sederhanakan bentuk aljabarnya dulu sebelum menghitung.', trap: 'Menghitung semua matriks satu per satu sehingga rawan salah hitung.'
  });
  add({
    id: 'mo-a3', sub: 'm-operasi', level: 'sedang', asli: true, src: SRC.li213 + ' no. 3',
    q: R`Diketahui $A = ${M([[2, 1], [3, 2]])}$, $B = ${M([[4, 3], [2, 3]])}$, dan $C = ${M([[5, 1], [4, 2]])}$. Nilai $AB - C$ adalah ...`,
    opts: [m([[-4, 5], [-7, 8]]), m([[4, 3], [-1, 0]]), m([[-5, -8], [-12, -13]]), m([[5, 8], [12, 13]]), m([[4, -5], [7, -8]])], ans: 'D',
    why: { C: R`Itu $C - AB$ (tanda terbalik).` },
    steps: [R`$AB = ${M([['8+2', '6+3'], ['12+4', '9+6']])} = ${M([[10, 9], [16, 15]])}$`, R`$AB - C = ${M([[5, 8], [12, 13]])}$`],
    tips: 'Baris × kolom: c₁₁ = baris 1 A · kolom 1 B.', trap: 'Mengalikan elemen seletak (bukan baris × kolom).'
  });
  add({
    id: 'mo-a4', sub: 'm-operasi', level: 'sedang', asli: true, src: SRC.li213 + ' no. 4',
    q: R`Diketahui $A = ${M([[3, 2], [2, 1]])}$ dan $B = ${M([[2, 2], [-1, 1]])}$. Matriks $5A - B^2$ adalah ...`,
    opts: [m([[9, 4], [7, 2]]), m([[-9, 2], [13, 16]]), m([[13, 4], [13, 6]]), m([[15, 16], [7, 2]]), m([[21, 4], [13, 8]])], ans: 'C',
    why: { A: R`$B^2$ bukan mengkuadratkan elemen. $B^2 = B\cdot B = ${M([[2, 6], [-3, -1]])}$.`, E: R`Salah tanda saat mengurangkan $B^2$.` },
    steps: [R`$B^2 = ${M([[2, 2], [-1, 1]])}${M([[2, 2], [-1, 1]])} = ${M([['4-2', '4+2'], ['-2-1', '-2+1']])} = ${M([[2, 6], [-3, -1]])}$`, R`$5A = ${M([[15, 10], [10, 5]])}$`, R`$5A - B^2 = ${M([[13, 4], [13, 6]])}$`],
    tips: 'B² = B·B, kerjakan seperti perkalian dua matriks.', trap: 'Mengkuadratkan tiap elemen.'
  });
  add({
    id: 'mo-a5', sub: 'm-operasi', level: 'hots', asli: true, src: SRC.li213 + ' no. 5',
    q: R`Jika $A = ${M([[1, 1], [-1, 1]])}$ dan $B = ${M([[0, 1], [1, 0]])}$, maka $(A + B)(A - B) - (A - B)(A + B)$ adalah matriks ...`,
    opts: [m([[0, 0], [0, 0]]), m([[-1, 0], [0, 1]]), '$4' + M([[-1, 0], [0, 1]]) + '$', '$8' + M([[-1, 0], [0, 1]]) + '$', '$16' + M([[-1, 0], [0, 1]]) + '$'], ans: 'C',
    why: { A: R`Hasilnya tidak nol karena perkalian matriks tidak komutatif: $(A+B)(A-B) \neq (A-B)(A+B)$.` },
    steps: [R`$A + B = ${M([[1, 2], [0, 1]])}$, $A - B = ${M([[1, 0], [-2, 1]])}$`, R`$(A+B)(A-B) = ${M([[-3, 2], [-2, 1]])}$; $(A-B)(A+B) = ${M([[1, 2], [-2, -3]])}$`, R`Selisih $= ${M([[-4, 0], [0, 4]])} = 4${M([[-1, 0], [0, 1]])}$`],
    tips: R`Bentuk ini sama dengan $2(BA - AB)$; cukup hitung $AB$ dan $BA$.`, trap: 'Menganggap hasilnya nol karena “bentuknya sama”.'
  });
  add({
    id: 'mo-a6', sub: 'm-operasi', level: 'sedang', asli: true, src: SRC.lsm + ' no. 4',
    q: R`Diberikan $A = ${M([[1, 2], [3, 4]])}$, $B = ${M([[3, 2], [1, 4]])}$, dan $C = ${M([[2, 5], [3, 1]])}$. Maka $AB + AC$ sama dengan ...`,
    opts: [m([[5, 10], [13, 22]]), m([[8, 7], [18, 19]]), m([[1, 12], [13, 14]]), m([[13, 17], [31, 41]]), m([[13, 7], [31, 9]])], ans: 'D',
    why: { A: R`Itu hanya $AB$.`, B: R`Itu hanya $AC$.` },
    steps: [R`Sifat distributif: $AB + AC = A(B + C)$, dengan $B + C = ${M([[5, 7], [4, 5]])}$.`, R`$A(B + C) = ${M([['5+8', '7+10'], ['15+16', '21+20']])} = ${M([[13, 17], [31, 41]])}$`],
    tips: 'Faktorkan A dari kiri: cukup satu kali perkalian.', trap: 'Memfaktorkan menjadi (B + C)A — posisi A harus tetap di kiri.'
  });
  add({
    id: 'mo-a7', sub: 'm-operasi', level: 'sedang', asli: true, src: SRC.pas + ' no. 7',
    q: R`Diketahui matriks $A = ${M([[1, -2], [3, 0]])}$ dan $B = ${M([[0, 2], [-1, 1]])}$. Hasil dari $(A + 2B)^2$ adalah ...`,
    opts: [m([[5, 4], [2, 8]]), m([[1, 4], [1, 4]]), m([[3, 6], [3, 6]]), m([[5, 2], [1, 6]]), m([[1, 6], [3, 4]])], ans: 'C',
    why: { B: R`$(A + 2B)^2$ bukan mengkuadratkan tiap elemen.` },
    steps: [R`$A + 2B = ${M([[1, -2], [3, 0]])} + ${M([[0, 4], [-2, 2]])} = ${M([[1, 2], [1, 2]])}$`, R`$(A + 2B)^2 = ${M([[1, 2], [1, 2]])}${M([[1, 2], [1, 2]])} = ${M([['1+2', '2+4'], ['1+2', '2+4']])} = ${M([[3, 6], [3, 6]])}$`],
    tips: 'Sederhanakan isi kurung menjadi satu matriks dulu.', trap: 'Menjabarkan (A + 2B)² = A² + 4AB + 4B² (salah karena AB ≠ BA).'
  });
  add({
    id: 'mo-a8', sub: 'm-operasi', level: 'mudah', asli: true, src: SRC.pas + ' no. 10',
    q: R`Diketahui matriks $A$ berordo $2\times3$, $B$ berordo $3\times4$, dan $C$ berordo $2\times4$. Jika $C^T$ transpos dari $C$, ordo hasil $A\cdot B\cdot C^T$ adalah ...`,
    opts: [R`$2\times4$`, R`$3\times2$`, R`$4\times2$`, R`$3\times4$`, R`$2\times2$`], ans: 'E',
    why: { A: R`$2\times4$ adalah ordo $AB$, belum dikali $C^T$.`, C: R`$4\times2$ adalah ordo $C^T$.` },
    steps: [R`$A_{2\times3}B_{3\times4} = (AB)_{2\times4}$`, R`$C^T$ berordo $4\times2$, sehingga $(AB)_{2\times4}(C^T)_{4\times2} = 2\times2$`],
    tips: 'Ordo hasil = baris matriks paling kiri × kolom matriks paling kanan (asal syarat terpenuhi).', trap: 'Lupa bahwa transpos membalik ordo.'
  });
  add({
    id: 'mo-v1', sub: 'm-operasi', level: 'mudah', asli: false,
    q: R`Diketahui $A = ${M([[3, -1], [2, 4]])}$ dan $B = ${M([[1, 5], [-2, 0]])}$. Matriks $2A - B$ adalah ...`,
    opts: [m([[5, -7], [6, 8]]), m([[7, 3], [2, 8]]), m([[1, -11], [6, 4]]), m([[5, -7], [2, 8]]), m([[4, -12], [8, 8]])], ans: 'A',
    why: { B: 'Itu 2A + B.', C: 'Itu A − 2B (skalar dikalikan ke matriks yang salah).', D: R`$4 - (-2) = 6$, bukan $2$.`, E: 'Itu 2(A − B).' },
    steps: [R`$2A = ${M([[6, -2], [4, 8]])}$`, R`$2A - B = ${M([['6-1', '-2-5'], ['4-(-2)', '8-0']])} = ${M([[5, -7], [6, 8]])}$`],
    tips: 'Kalikan skalar dulu, lalu kurangkan elemen seletak.', trap: '4 − (−2) = 6.'
  });
  add({
    id: 'mo-v2', sub: 'm-operasi', level: 'mudah', asli: false,
    q: R`Matriks $A$ berordo $2\times3$ dan $B$ berordo $3\times1$. Ordo matriks $AB$ adalah ...`,
    opts: [R`$2\times1$`, R`$3\times3$`, R`$1\times2$`, R`$2\times3$`, R`$AB$ tidak terdefinisi`], ans: 'A',
    why: { E: 'AB terdefinisi karena kolom A (3) sama dengan baris B (3).', B: '3 adalah ukuran yang “dicoret”, bukan ordo hasil.' },
    steps: [R`Syarat: kolom $A$ = baris $B$ = 3 ✓`, R`Ordo hasil = baris $A$ × kolom $B$ = $2\times1$`],
    tips: '(m×n)(n×p) = m×p — angka tengah harus sama lalu dicoret.', trap: 'Mengambil angka tengah sebagai ordo hasil.'
  });
  add({
    id: 'mo-v3', sub: 'm-operasi', level: 'sedang', asli: false,
    q: R`Diketahui $A = ${M([[2, -1], [3, 4]])}$ dan $B = ${M([[1, 2], [0, -3]])}$. Hasil $AB$ adalah ...`,
    opts: [m([[2, 7], [3, -6]]), m([[8, 7], [-9, -12]]), m([[2, -2], [0, -12]]), m([[2, 1], [3, -6]]), m([[2, 7], [3, 18]])], ans: 'A',
    why: { B: 'Itu BA — urutan perkalian terbalik.', C: 'Kamu mengalikan elemen yang seletak; perkalian matriks adalah baris × kolom.', D: R`$c_{12} = 2\cdot2 + (-1)(-3) = 4 + 3 = 7$, bukan $1$.`, E: R`$c_{22} = 3\cdot2 + 4\cdot(-3) = 6 - 12 = -6$.` },
    steps: [R`$c_{11} = 2\cdot1 + (-1)\cdot0 = 2$, $\;c_{12} = 2\cdot2 + (-1)(-3) = 7$`, R`$c_{21} = 3\cdot1 + 4\cdot0 = 3$, $\;c_{22} = 3\cdot2 + 4(-3) = -6$`, R`$AB = ${M([[2, 7], [3, -6]])}$`],
    tips: 'Tulis tiap elemen sebagai jumlah dua hasil kali agar tanda negatif terkontrol.', trap: 'Perkalian negatif × negatif = positif.'
  });
  add({
    id: 'mo-v4', sub: 'm-operasi', level: 'sedang', asli: false,
    q: R`Matriks $A$ berordo $3\times2$, $B$ berordo $2\times4$, dan $C$ berordo $3\times4$. Operasi yang dapat dilakukan adalah ...`,
    opts: [R`$BA$`, R`$AB + C$`, R`$AC$`, R`$A + B$`, R`$CB$`], ans: 'B',
    why: { A: R`$B_{2\times4}A_{3\times2}$: kolom $B$ (4) ≠ baris $A$ (3).`, C: R`$A_{3\times2}C_{3\times4}$: 2 ≠ 3.`, D: 'Penjumlahan butuh ordo sama.', E: R`$C_{3\times4}B_{2\times4}$: 4 ≠ 2.` },
    steps: [R`$A_{3\times2}B_{2\times4} = (AB)_{3\times4}$`, R`$(AB)_{3\times4} + C_{3\times4}$ terdefinisi karena ordonya sama.`],
    tips: 'Cek syarat perkalian (angka tengah sama) dan penjumlahan (ordo identik).', trap: 'Mengira BA juga terdefinisi karena AB terdefinisi.'
  });
  add({
    id: 'mo-v5', sub: 'm-operasi', level: 'hots', asli: false,
    q: R`Diketahui $A = ${M([[1, 2], [0, 1]])}$. Matriks $A^5$ adalah ...`,
    opts: [m([[1, 10], [0, 1]]), m([[1, 32], [0, 1]]), m([[5, 10], [0, 5]]), m([[1, 8], [0, 1]]), m([[1, 10], [0, 5]])], ans: 'A',
    why: { B: R`$A^5$ bukan memangkatkan elemen ($2^5 = 32$).`, C: R`Itu $5A$, bukan $A^5$.`, D: R`Itu $A^4$.` },
    steps: [R`$A^2 = ${M([[1, 4], [0, 1]])}$, $A^3 = ${M([[1, 6], [0, 1]])}$ → pola $A^n = ${M([[1, '2n'], [0, 1]])}$`, R`$A^5 = ${M([[1, 10], [0, 1]])}$`],
    tips: 'Hitung A², A³ lalu cari polanya.', trap: 'Memangkatkan tiap elemen.'
  });
  add({
    id: 'mo-v6', sub: 'm-operasi', level: 'hots', asli: false,
    q: R`Diketahui $A = ${M([[2, 1], [3, 3]])}$ dan $A^2 - 5A + kI = O$. Nilai $k$ adalah ...`,
    opts: ['$-3$', '$3$', '$5$', '$9$', '$15$'], ans: 'B',
    why: { A: R`$A^2 - 5A = ${M([[-3, 0], [0, -3]])}$, sehingga $k$ harus $+3$ agar hasilnya nol.`, C: R`$5$ adalah trace (jumlah diagonal) $A$, bukan $k$.`, D: R`Kemungkinan $\det A$ dihitung $6 + 3 = 9$. Yang benar $\det A = 6 - 3 = 3 = k$.` },
    steps: [R`$A^2 = ${M([[7, 5], [15, 12]])}$ dan $5A = ${M([[10, 5], [15, 15]])}$`, R`$A^2 - 5A = ${M([[-3, 0], [0, -3]])} = -3I$`, R`$-3I + kI = O \Rightarrow k = 3$`],
    tips: R`Teorema Cayley–Hamilton 2×2: $A^2 - (\text{trace})A + (\det A)I = O$. Di sini trace $= 5$, $\det A = 3$.`, trap: 'Salah tanda saat memindahkan −3I.'
  });

  /* ---------- Determinan ---------- */
  add({
    id: 'md-a1', sub: 'm-det', level: 'mudah', asli: true, src: SRC.lsm + ' no. 6',
    q: R`Determinan dari matriks $B = ${M([[4, -5], [3, 7]])}$ sama dengan ...`,
    opts: ['$50$', '$43$', '$18$', '$15$', '$13$'], ans: 'B',
    why: { E: R`$28 - (-15) = 28 + 15$; kamu mengurangkan $15$ tanpa memperhatikan tanda negatif.` },
    steps: [R`$\det B = 4\cdot7 - (-5)\cdot3 = 28 + 15 = 43$`],
    tips: 'ad − bc; tulis bc dalam kurung: (−5)(3) = −15.', trap: 'Minus dikurangi minus.'
  });
  add({
    id: 'md-a2', sub: 'm-det', level: 'sedang', asli: true, src: SRC.lsm + ' no. 7',
    q: R`Jika $M = ${M([[-2, 5], [1, -3]])}$ dan $K = ${M([[0, -1], [-2, 3]])}$, maka determinan dari matriks $KM$ adalah ...`,
    opts: ['$-4$', '$-2$', '$0$', '$2$', '$4$'], ans: 'B',
    why: { D: R`$\det K = 0\cdot3 - (-1)(-2) = -2$ (negatif).` },
    steps: [R`$\det M = 6 - 5 = 1$, $\;\det K = 0 - 2 = -2$`, R`$\det(KM) = \det K\cdot\det M = -2$`],
    tips: 'det(KM) = det K · det M — tidak perlu mengalikan matriksnya.', trap: '(−1)(−2) = +2, sehingga det K = 0 − 2.'
  });
  add({
    id: 'md-a3', sub: 'm-det', level: 'hots', asli: true, src: SRC.lsm + ' no. 8',
    q: R`Diketahui $A = ${M([['5+x', 'x'], [5, '3x']])}$ dan $B = ${M([[9, '-x'], [7, 4]])}$. Jika determinan $A$ dan $B$ sama, maka nilai $x$ yang memenuhi adalah ...`,
    opts: ['$-5$ atau $3$', '$-4$ atau $3$', '$-4$ atau $5$', '$-3$ atau $4$', '$3$ atau $4$'], ans: 'B',
    why: { D: R`Faktorkan dengan benar: $x^2 + x - 12 = (x + 4)(x - 3)$.` },
    steps: [R`$\det A = 3x(5 + x) - 5x = 3x^2 + 10x$`, R`$\det B = 36 + 7x$`, R`$3x^2 + 10x = 36 + 7x \Rightarrow 3x^2 + 3x - 36 = 0 \Rightarrow x^2 + x - 12 = 0$`, R`$(x + 4)(x - 3) = 0 \Rightarrow x = -4$ atau $x = 3$`],
    tips: 'Bagi persamaan kuadrat dengan FPB koefisiennya agar mudah difaktorkan.', trap: 'det B = 36 − (−x)(7) = 36 + 7x.'
  });
  add({
    id: 'md-a4', sub: 'm-det', level: 'sedang', asli: true, src: SRC.lsm + ' no. 9',
    q: R`Determinan dari matriks $A = ${M([[2, 3, 8], [4, 5, 2], [0, 6, 1]])}$ adalah ...`,
    opts: ['$96$', '$106$', '$146$', '$164$', '$166$'], ans: 'E',
    why: {},
    steps: [R`Diagonal turun: $2\cdot5\cdot1 + 3\cdot2\cdot0 + 8\cdot4\cdot6 = 202$`, R`Diagonal naik: $8\cdot5\cdot0 + 2\cdot2\cdot6 + 3\cdot4\cdot1 = 36$`, R`$\det A = 202 - 36 = 166$`],
    tips: 'Kolom berisi 0 membuat banyak suku Sarrus bernilai 0 — manfaatkan.', trap: 'Salah memasangkan elemen diagonal naik.'
  });
  add({
    id: 'md-a5', sub: 'm-det', level: 'hots', asli: true, src: SRC.pas + ' no. 9',
    q: R`Diketahui $A = ${M([[3, 2], [2, 2]])}$, $B = ${M([['2x', -1], [2, 2]])}$, dan $C = ${M([[5, 'y'], [1, 3]])}$. Jika $\det(AB) = \det(2C)$, maka nilai $2x + y$ adalah ...`,
    opts: ['$10$', '$12$', '$14$', '$16$', '$18$'], ans: 'C',
    why: { A: R`$\det(2C) = 2^2\det C = 4\det C$, bukan $2\det C$.` },
    steps: [R`$\det A = 6 - 4 = 2$, $\;\det B = 4x + 2$, $\;\det C = 15 - y$`, R`$\det(AB) = 2(4x + 2) = 8x + 4$; $\;\det(2C) = 4(15 - y) = 60 - 4y$`, R`$8x + 4 = 60 - 4y \Rightarrow 8x + 4y = 56 \Rightarrow 2x + y = 14$`],
    tips: 'Tidak perlu mencari x dan y terpisah — bentuk 2x + y muncul setelah dibagi 4.', trap: 'det(kA) = k²·det A untuk ordo 2.'
  });
  add({
    id: 'md-a6', sub: 'm-det', level: 'mudah', asli: true, src: SRC.cramer + ' (tantangan)',
    q: R`Jika persamaan matriksnya $${M([[2, 5], [1, 3]])}${V('x', 'y')} = ${V(11, 6)}$, determinan matriks koefisiennya adalah ...`,
    opts: ['$-1$', '$1$', '$6$', '$11$', '$0$'], ans: 'B',
    why: { D: R`$11 = 6 + 5$: kamu menjumlahkan $ad + bc$.`, A: R`Urutan pengurangan: $ad - bc$, bukan $bc - ad$.` },
    steps: [R`$D = 2\cdot3 - 5\cdot1 = 1$`, R`(Bonus: $x = \frac{11\cdot3 - 5\cdot6}{1} = 3$, $y = \frac{2\cdot6 - 11\cdot1}{1} = 1$)`],
    tips: 'Matriks koefisien = matriks yang dikalikan dengan (x, y).', trap: 'Memakai konstanta 11 dan 6 dalam determinan utama.'
  });
  add({
    id: 'md-v1', sub: 'm-det', level: 'mudah', asli: false,
    q: R`Nilai determinan $${M([[5, -3], [2, 4]])}$ adalah ...`,
    opts: ['$14$', '$26$', '$-26$', '$-14$', '$22$'], ans: 'B',
    why: { A: R`$20 - (-6) = 26$, bukan $20 - 6$.`, C: 'Urutannya ad − bc, bukan bc − ad.' },
    steps: [R`$5\cdot4 - (-3)\cdot2 = 20 + 6 = 26$`], tips: 'Kalikan diagonal utama, kurangi hasil kali diagonal samping.', trap: 'Tanda negatif pada b atau c.'
  });
  add({
    id: 'md-v2', sub: 'm-det', level: 'sedang', asli: false,
    q: R`Determinan matriks $${M([[2, 0, 1], [3, -1, 2], [1, 4, 0]])}$ adalah ...`,
    opts: ['$-27$', '$-3$', '$3$', '$12$', '$27$'], ans: 'B',
    why: { E: R`Kamu menjumlahkan kedua kelompok ($12 + 15$); seharusnya dikurangkan.`, C: 'Urutan pengurangan terbalik.', D: 'Itu hanya jumlah diagonal turun.' },
    steps: [R`Diagonal turun: $2(-1)(0) + 0\cdot2\cdot1 + 1\cdot3\cdot4 = 12$`, R`Diagonal naik: $1(-1)(1) + 2\cdot2\cdot4 + 0\cdot3\cdot0 = -1 + 16 = 15$`, R`$\det = 12 - 15 = -3$`],
    tips: 'Cek ulang dengan ekspansi kofaktor baris pertama karena ada elemen 0.', trap: 'Tanda pada hasil kali yang memuat −1.'
  });
  add({
    id: 'md-v3', sub: 'm-det', level: 'sedang', asli: false,
    q: R`Matriks $${M([['x', 4], [3, 'x+4']])}$ tidak memiliki invers (singular). Nilai $x$ yang memenuhi adalah ...`,
    opts: ['$2$ atau $-6$', '$-2$ atau $6$', '$3$ atau $-4$', '$4$ atau $-3$', '$-2$ atau $-6$'], ans: 'A',
    why: { B: R`Tanda akar terbalik: $(x - 2)(x + 6) = 0$.` },
    steps: [R`Singular ⇔ $\det = 0$: $x(x + 4) - 12 = 0$`, R`$x^2 + 4x - 12 = 0 \Rightarrow (x + 6)(x - 2) = 0$`, R`$x = 2$ atau $x = -6$`],
    tips: 'Singular = determinan nol = tidak punya invers.', trap: 'Salah tanda saat memfaktorkan.'
  });
  add({
    id: 'md-v4', sub: 'm-det', level: 'sedang', asli: false,
    q: R`Diketahui $A = ${M([[3, 1], [4, 3]])}$. Nilai $\det(2A)$ adalah ...`,
    opts: ['$10$', '$20$', '$40$', '$25$', '$100$'], ans: 'B',
    why: { A: R`$\det(2A) = 2^2\det A$, bukan $2\det A$.`, C: R`$2^3$ dipakai untuk ordo 3, bukan ordo 2.` },
    steps: [R`$\det A = 9 - 4 = 5$`, R`$\det(2A) = 2^2\cdot5 = 20$`],
    tips: 'det(kA) = kⁿ det A, n = ordo matriks.', trap: 'Mengalikan k satu kali saja.'
  });
  add({
    id: 'md-v5', sub: 'm-det', level: 'hots', asli: false,
    q: R`Matriks $A$ berordo $3\times3$ dengan $\det A = 4$. Nilai $\det(2A^{-1})$ adalah ...`,
    opts: ['$\\tfrac12$', '$2$', '$8$', '$\\tfrac18$', '$32$'], ans: 'B',
    why: { A: R`$2$ harus dipangkatkan 3 (ordo 3): $2^3\cdot\tfrac14 = 2$.`, E: R`$\det(A^{-1}) = \tfrac14$, bukan $4$.` },
    steps: [R`$\det(A^{-1}) = \dfrac{1}{4}$`, R`$\det(2A^{-1}) = 2^3\cdot\dfrac14 = 2$`],
    tips: 'Gabungkan dua sifat: det(kA) = kⁿ det A dan det(A⁻¹) = 1/det A.', trap: 'Memakai k² untuk matriks 3×3.'
  });

  /* ---------- Invers ---------- */
  add({
    id: 'mi-a1', sub: 'm-invers', level: 'mudah', asli: true, src: SRC.lsm + ' no. 10',
    q: R`Invers dari matriks $A = ${M([[3, -7], [-2, 5]])}$ adalah ...`,
    opts: [m([[5, 7], [2, 3]]), m([[5, 7], [3, 5]]), m([[5, -7], [-2, 3]]), m([[5, 7], [-2, 3]]), m([[5, 2], [7, 3]])], ans: 'A',
    why: { C: R`Elemen diagonal samping harus diganti tanda: $-(-7) = 7$ dan $-(-2) = 2$.`, E: 'Itu transpos dari invers.', D: 'Hanya satu elemen yang diganti tandanya.' },
    steps: [R`$\det A = 15 - 14 = 1$`, R`$A^{-1} = \frac11${M([[5, 7], [2, 3]])} = ${M([[5, 7], [2, 3]])}$`],
    tips: 'Tukar diagonal utama, ganti tanda diagonal samping, bagi determinan.', trap: 'Lupa mengganti tanda elemen yang negatif.'
  });
  add({
    id: 'mi-a2', sub: 'm-invers', level: 'sedang', asli: true, src: SRC.invers + ' (tugas mandiri)',
    q: R`Determinan matriks $B = ${M([[2, 1, 0], [1, 2, 1], [0, 1, 2]])}$ dengan ekspansi kofaktor baris pertama adalah ...`,
    opts: ['$2$', '$4$', '$6$', '$8$', '$12$'], ans: 'B',
    why: { D: R`Tanda kofaktor $C_{12}$ negatif: $2(3) - 1(2) + 0 = 4$, bukan $6 + 2$.`, C: R`$C_{11} = 4 - 1 = 3$, sehingga suku pertama $2\cdot3 = 6$ — masih harus dikurangi $1\cdot2$.` },
    steps: [R`$\det B = 2${Dt([[2, 1], [1, 2]])} - 1${Dt([[1, 1], [0, 2]])} + 0${Dt([[1, 2], [0, 1]])}$`, R`$= 2(3) - 1(2) + 0 = 4$`],
    tips: 'Pilih baris/kolom yang banyak nolnya untuk ekspansi.', trap: 'Lupa pola tanda + − +.'
  });
  add({
    id: 'mi-a3', sub: 'm-invers', level: 'hots', asli: true, src: SRC.invers + ' (tugas mandiri)',
    q: R`Invers dari matriks $B = ${M([[2, 1, 0], [1, 2, 1], [0, 1, 2]])}$ adalah ...`,
    opts: [
      '$\\dfrac14' + M([[3, -2, 1], [-2, 4, -2], [1, -2, 3]]) + '$',
      '$\\dfrac14' + M([[3, 2, 1], [2, 4, 2], [1, 2, 3]]) + '$',
      '$\\dfrac18' + M([[3, -2, 1], [-2, 4, -2], [1, -2, 3]]) + '$',
      '$-\\dfrac14' + M([[3, -2, 1], [-2, 4, -2], [1, -2, 3]]) + '$',
      '$4' + M([[3, -2, 1], [-2, 4, -2], [1, -2, 3]]) + '$'
    ], ans: 'A',
    why: { B: 'Tanda kofaktor (−1)^(i+j) tidak diterapkan.', C: 'det B = 4, bukan 8.', D: 'det B bernilai positif 4.', E: 'Adjoin harus dibagi determinan, bukan dikali.' },
    steps: [
      R`$\det B = 4$ (lihat soal sebelumnya).`,
      R`Kofaktor: $C_{11} = 3,\; C_{12} = -2,\; C_{13} = 1,\; C_{21} = -2,\; C_{22} = 4,\; C_{23} = -2,\; C_{31} = 1,\; C_{32} = -2,\; C_{33} = 3$.`,
      R`Matriks kofaktor simetris, sehingga $\operatorname{Adj}(B) = ${M([[3, -2, 1], [-2, 4, -2], [1, -2, 3]])}$.`,
      R`$B^{-1} = \dfrac14\operatorname{Adj}(B)$`
    ],
    tips: 'Matriks simetris memiliki invers yang juga simetris — cek cepat hasilmu.', trap: 'Lupa mentranspos matriks kofaktor (di sini kebetulan simetris).'
  });
  add({
    id: 'mi-v1', sub: 'm-invers', level: 'mudah', asli: false,
    q: R`Invers matriks $${M([[4, 3], [1, 1]])}$ adalah ...`,
    opts: [m([[1, -3], [-1, 4]]), m([[1, 3], [1, 4]]), m([[-1, 3], [1, -4]]), m([[4, -3], [-1, 1]]), m([[1, -1], [-3, 4]])], ans: 'A',
    why: { B: 'Tanda diagonal samping belum diganti.', C: 'Determinannya 1 (positif), bukan −1.', D: 'Diagonal utama belum ditukar.', E: 'Itu transpos dari invers.' },
    steps: [R`$\det = 4 - 3 = 1$`, R`$A^{-1} = ${M([[1, -3], [-1, 4]])}$`], tips: 'Cek: A·A⁻¹ harus = I.', trap: 'Lupa menukar diagonal utama.'
  });
  add({
    id: 'mi-v2', sub: 'm-invers', level: 'sedang', asli: false,
    q: R`Invers matriks $${M([[4, 2], [3, 2]])}$ adalah ...`,
    opts: [m([[1, -1], ['-\\tfrac32', 2]]), m([[2, -2], [-3, 4]]), m([[-1, 1], ['\\tfrac32', -2]]), m([[1, '-\\tfrac32'], [-1, 2]]), m([[2, -1], ['-\\tfrac32', 1]])], ans: 'A',
    why: { B: 'Belum dibagi determinan (= 2).', C: 'Determinan bernilai +2, bukan −2.', D: 'Itu transpos dari invers.', E: 'Diagonal utama belum ditukar.' },
    steps: [R`$\det = 8 - 6 = 2$`, R`$A^{-1} = \tfrac12${M([[2, -2], [-3, 4]])} = ${M([[1, -1], ['-\\tfrac32', 2]])}$`],
    tips: 'Bagi setiap elemen adjoin dengan determinan di langkah terakhir.', trap: 'Lupa faktor 1/det.'
  });
  add({
    id: 'mi-v3', sub: 'm-invers', level: 'hots', asli: false,
    q: R`Diketahui $A = ${M([[2, 1], [1, 1]])}$ dan $B = ${M([[1, 0], [3, 1]])}$. Matriks $(AB)^{-1}$ adalah ...`,
    opts: [m([[1, -1], [-4, 5]]), m([[4, -1], [-7, 2]]), m([[5, 1], [4, 1]]), m([[-1, 1], [4, -5]]), m([[5, -1], [-4, 1]])], ans: 'A',
    why: { B: R`Itu $A^{-1}B^{-1}$. Yang benar $(AB)^{-1} = B^{-1}A^{-1}$.`, C: R`Itu $AB$ sebelum diinvers.`, E: 'Diagonal utama belum ditukar.' },
    steps: [R`$AB = ${M([[5, 1], [4, 1]])}$, $\det(AB) = 5 - 4 = 1$`, R`$(AB)^{-1} = ${M([[1, -1], [-4, 5]])}$ (sama dengan $B^{-1}A^{-1}$)`],
    tips: 'Hitung AB dulu lalu invers — lebih cepat daripada dua invers.', trap: '(AB)⁻¹ ≠ A⁻¹B⁻¹.'
  });
  add({
    id: 'mi-v4', sub: 'm-invers', level: 'hots', asli: false,
    q: R`Invers matriks $A = ${M([[1, 0, 2], [0, 1, 0], [1, 0, 3]])}$ adalah ...`,
    opts: [m([[3, 0, -2], [0, 1, 0], [-1, 0, 1]]), m([[3, 0, -1], [0, 1, 0], [-2, 0, 1]]), m([[3, 0, 2], [0, 1, 0], [1, 0, 1]]), m([[-3, 0, 2], [0, -1, 0], [1, 0, -1]]), m([[1, 0, -2], [0, 1, 0], [-1, 0, 3]])], ans: 'A',
    why: { B: 'Itu matriks kofaktor yang belum ditranspos (belum menjadi adjoin).', C: 'Tanda kofaktor belum diterapkan.', D: 'det A = 1 (positif).' },
    steps: [R`$\det A = 1(3 - 0) - 0 + 2(0 - 1) = 1$`, R`Kofaktor: $C_{11} = 3, C_{13} = -1, C_{22} = 1, C_{31} = -2, C_{33} = 1$, sisanya $0$.`, R`$\operatorname{Adj}A = ${M([[3, 0, -2], [0, 1, 0], [-1, 0, 1]])}$, dan karena $\det A = 1$, $A^{-1} = \operatorname{Adj}A$.`],
    tips: 'Verifikasi: baris 1 A × kolom 1 A⁻¹ = 3 − 2 = 1 ✓.', trap: 'Lupa mentranspos matriks kofaktor.'
  });
  add({
    id: 'mi-v5', sub: 'm-invers', level: 'sedang', asli: false,
    q: R`Jika $A^{-1} = ${M([[2, 1], [5, 3]])}$, maka matriks $A$ adalah ...`,
    opts: [m([[3, -1], [-5, 2]]), m([[3, 1], [5, 2]]), m([[-3, 1], [5, -2]]), m([[2, 5], [1, 3]]), m([[3, -5], [-1, 2]])], ans: 'A',
    why: { D: 'Itu transpos, bukan invers.', E: 'Itu transpos dari jawaban yang benar.' },
    steps: [R`$A = (A^{-1})^{-1}$, $\det A^{-1} = 6 - 5 = 1$`, R`$A = ${M([[3, -1], [-5, 2]])}$`],
    tips: 'Invers dari invers adalah matriks semula.', trap: 'Mengira A = transpos dari A⁻¹.'
  });

  /* ---------- Persamaan matriks ---------- */
  add({
    id: 'mp-a1', sub: 'm-persamaan', level: 'sedang', asli: true, src: SRC.pas + ' no. 8',
    q: R`Diketahui $A = ${M([[3, 2], [4, 3]])}$ dan $B = ${M([[5, 4], [1, 2]])}$. Jika matriks $X$ memenuhi $XA = B$, maka $X$ adalah ...`,
    opts: [m([[-1, 2], [-5, 4]]), m([[-1, 2], [5, -4]]), m([[1, -2], [-5, 4]]), m([[7, -4], [-5, 4]]), m([[-1, -2], [5, 4]])], ans: 'A',
    why: { D: R`Itu $A^{-1}B$. Karena $X$ di kiri $A$, maka $X = BA^{-1}$.` },
    steps: [R`$A^{-1} = ${M([[3, -2], [-4, 3]])}$ ($\det A = 1$)`, R`$X = BA^{-1} = ${M([[5, 4], [1, 2]])}${M([[3, -2], [-4, 3]])} = ${M([[-1, 2], [-5, 4]])}$`],
    tips: 'XA = B → X = BA⁻¹ (A⁻¹ di kanan).', trap: 'Menulis X = A⁻¹B.'
  });
  add({
    id: 'mp-v1', sub: 'm-persamaan', level: 'sedang', asli: false,
    q: R`Matriks $X$ yang memenuhi $${M([[2, 1], [5, 3]])}X = ${M([[4, 1], [11, 3]])}$ adalah ...`,
    opts: [m([[1, 0], [2, 1]]), m([[7, -2], [18, -5]]), m([[1, 0], [-2, 1]]), m([[-1, 0], [-2, -1]]), m([[1, 2], [0, 1]])], ans: 'A',
    why: { B: R`Itu $BA^{-1}$. Untuk $AX = B$ gunakan $X = A^{-1}B$.`, D: 'Tanda invers salah (det = +1).', E: 'Itu transpos jawaban.' },
    steps: [R`$A^{-1} = ${M([[3, -1], [-5, 2]])}$`, R`$X = A^{-1}B = ${M([['12-11', '3-3'], ['-20+22', '-5+6']])} = ${M([[1, 0], [2, 1]])}$`],
    tips: 'AX = B → X = A⁻¹B.', trap: 'Urutan perkalian dengan invers.'
  });
  add({
    id: 'mp-v2', sub: 'm-persamaan', level: 'sedang', asli: false,
    q: R`Matriks $X$ yang memenuhi $X${M([[1, 2], [1, 3]])} = ${M([[1, 1], [3, 9]])}$ adalah ...`,
    opts: [m([[2, -1], [0, 3]]), m([[-3, -15], [2, 8]]), m([[-2, 1], [0, -3]]), m([[2, 0], [-1, 3]]), m([[2, 5], [12, 33]])], ans: 'A',
    why: { B: R`Itu $A^{-1}B$; karena $X$ di kiri $A$, gunakan $X = BA^{-1}$.`, E: R`Itu $BA$ (dikali $A$, bukan $A^{-1}$).`, D: 'Itu transpos jawaban.' },
    steps: [R`$A^{-1} = ${M([[3, -2], [-1, 1]])}$`, R`$X = BA^{-1} = ${M([['3-1', '-2+1'], ['9-9', '-6+9']])} = ${M([[2, -1], [0, 3]])}$`],
    tips: 'Cek: X·A harus kembali ke B.', trap: 'XA = B diselesaikan seperti AX = B.'
  });
  add({
    id: 'mp-v3', sub: 'm-persamaan', level: 'mudah', asli: false,
    q: R`Jika $${M([[3, 2], [1, 1]])}X = ${V(8, 3)}$, maka matriks $X$ adalah ...`,
    opts: [$(V(2, 1)), $(V(1, 2)), $(V(18, -5)), $(V(-2, -1)), $(V(30, 11))],
    ans: 'A',
    why: { C: 'Diagonal utama belum ditukar saat mencari invers.', E: 'Itu A·B, bukan A⁻¹B.', B: 'Komponen tertukar.' },
    steps: [R`$A^{-1} = ${M([[1, -2], [-1, 3]])}$`, R`$X = ${M([[1, -2], [-1, 3]])}${V(8, 3)} = ${V('8-6', '-8+9')} = ${V(2, 1)}$`],
    tips: 'Ini sama dengan SPL 3x + 2y = 8, x + y = 3.', trap: 'Salah membentuk invers.'
  });
  add({
    id: 'mp-v4', sub: 'm-persamaan', level: 'hots', asli: false,
    q: R`Matriks $X$ memenuhi $${M([[3, 1], [5, 2]])}X = ${M([[4, 5], [2, 3]])}$. Nilai $\det X$ adalah ...`,
    opts: ['$\\tfrac12$', '$2$', '$-2$', '$3$', '$7$'], ans: 'B',
    why: { A: R`$\det X = \dfrac{\det B}{\det A} = \dfrac21$, bukan sebaliknya.` },
    steps: [R`$\det(AX) = \det A\cdot\det X = \det B$`, R`$\det A = 6 - 5 = 1$, $\det B = 12 - 10 = 2$`, R`$\det X = 2$`],
    tips: 'Tidak perlu mencari X — gunakan sifat det(AX) = det A · det X.', trap: 'Membagi terbalik.'
  });

  add({
    id: 'mp-v5', sub: 'm-persamaan', level: 'mudah', asli: false,
    q: R`Jika $${M([[2, 0], [0, 3]])}X = ${M([[4, 6], [3, 9]])}$, maka matriks $X$ adalah ...`,
    opts: [m([[2, 3], [1, 3]]), m([[8, 12], [9, 27]]), m([[2, 1], [3, 3]]), m([[2, 2], ['\\tfrac32', 3]]), m([[2, 3], [3, 1]])], ans: 'A',
    why: { B: R`Itu $AB$ (dikali $A$, bukan $A^{-1}$).`, C: 'Itu transpos jawaban.', D: R`Kamu membagi per kolom. $A^{-1}$ di kiri membagi <b>baris</b> 1 dengan 2 dan baris 2 dengan 3.` },
    steps: [R`$A^{-1} = ${M([['\\tfrac12', 0], [0, '\\tfrac13']])}$`, R`$X = A^{-1}B = ${M([['4:2', '6:2'], ['3:3', '9:3']])} = ${M([[2, 3], [1, 3]])}$`],
    tips: 'Matriks diagonal di kiri hanya menskalakan baris: baris ke-i dibagi elemen diagonal ke-i.', trap: 'Membagi per kolom (itu terjadi jika A berada di kanan X).'
  });

  /* ---------- SPL dengan matriks ---------- */
  add({
    id: 'mspl-a1', sub: 'm-spl', level: 'mudah', asli: true, src: SRC.cramer + ' — Masalah 1',
    q: R`Harga tiket 2 orang dewasa dan 3 anak-anak Rp70.000,00, sedangkan 1 dewasa dan 4 anak-anak Rp60.000,00. Harga 1 tiket dewasa dan 1 tiket anak-anak berturut-turut adalah ...`,
    opts: ['Rp20.000,00 dan Rp10.000,00', 'Rp10.000,00 dan Rp20.000,00', 'Rp100.000,00 dan Rp50.000,00', 'Rp25.000,00 dan Rp5.000,00', 'Rp14.000,00 dan Rp11.500,00'], ans: 'A',
    why: { C: R`Itu $D_x$ dan $D_y$ yang belum dibagi $D = 5$.`, B: 'Nilai x dan y tertukar.' },
    steps: [R`$${M([[2, 3], [1, 4]])}${V('x', 'y')} = ${V('70.000', '60.000')}$, $D = 8 - 3 = 5$`, R`$x = \dfrac{70.000\cdot4 - 3\cdot60.000}{5} = 20.000$`, R`$y = \dfrac{2\cdot60.000 - 70.000\cdot1}{5} = 10.000$`],
    tips: 'Hitung dalam ribuan (70 dan 60) agar cepat.', trap: 'Lupa membagi dengan D.'
  });
  add({
    id: 'mspl-a2', sub: 'm-spl', level: 'sedang', asli: true, src: SRC.cramer + ' — Masalah 2',
    q: R`Pada SPLTV $a + b + c = 120.000$, $2a + b + 3c = 230.000$, $a + 3b + 2c = 230.000$, nilai determinan utama $D$ adalah ...`,
    opts: ['$-3$', '$3$', '$25$', '$-25$', '$11$'], ans: 'A',
    why: { C: 'Kedua kelompok Sarrus dijumlahkan (11 + 14); seharusnya dikurangkan.', B: 'Urutan pengurangan terbalik.', E: 'Itu baru jumlah diagonal turun.' },
    steps: [R`$D = ${Dt([[1, 1, 1], [2, 1, 3], [1, 3, 2]])}$`, R`$= (2 + 3 + 6) - (1 + 9 + 4) = 11 - 14 = -3$`],
    tips: 'Matriks koefisien disusun per kolom variabel a, b, c.', trap: 'Menjumlahkan dua kelompok Sarrus.'
  });
  add({
    id: 'mspl-a3', sub: 'm-spl', level: 'hots', asli: true, src: SRC.cramer + ' — Masalah 2',
    q: R`Kotak apel ($a$), jeruk ($b$), mangga ($c$): hari 1 → $1, 1, 1$ kotak = Rp120.000; hari 2 → $2, 1, 3$ kotak = Rp230.000; hari 3 → $1, 3, 2$ kotak = Rp230.000. Harga 1 kotak apel, jeruk, dan mangga berturut-turut adalah ...`,
    opts: ['Rp50.000, Rp40.000, Rp30.000', 'Rp40.000, Rp50.000, Rp30.000', 'Rp30.000, Rp40.000, Rp50.000', 'Rp45.000, Rp40.000, Rp35.000', 'Rp150.000, Rp120.000, Rp90.000'], ans: 'A',
    why: { E: R`Itu $|D_a|, |D_b|, |D_c|$ yang belum dibagi $D = -3$.`, D: 'Cek hari ke-2: 2(45) + 40 + 3(35) = 235 ≠ 230.' },
    steps: [R`$D = -3$, $D_a = -150.000$, $D_b = -120.000$, $D_c = -90.000$`, R`$a = 50.000$, $b = 40.000$, $c = 30.000$`, R`Cek hari 3: $50 + 120 + 60 = 230$ ribu ✓`],
    tips: 'Cek jawaban pilihan ganda dengan substitusi ke satu persamaan — sering lebih cepat.', trap: 'Tanda negatif D dan Dₐ saling menghapus.'
  });
  add({
    id: 'mspl-a4', sub: 'm-spl', level: 'sedang', asli: true, src: SRC.cramer + ' — Tugas 1',
    q: R`Rian membeli 3 buku tulis dan 1 pulpen seharga Rp17.000,00. Susi membeli 2 buku tulis dan 3 pulpen seharga Rp16.000,00. Harga 1 buku tulis dan 1 pulpen adalah ...`,
    opts: ['Rp5.000,00 dan Rp2.000,00', 'Rp2.000,00 dan Rp5.000,00', 'Rp4.000,00 dan Rp5.000,00', 'Rp35.000,00 dan Rp14.000,00', 'Rp5.000,00 dan Rp3.000,00'], ans: 'A',
    why: { D: R`Belum dibagi $D = 7$.`, B: 'Tertukar.' },
    steps: [R`$${M([[3, 1], [2, 3]])}${V('x', 'y')} = ${V('17.000', '16.000')}$, $D = 9 - 2 = 7$`, R`$x = \dfrac{17.000\cdot3 - 1\cdot16.000}{7} = \dfrac{35.000}{7} = 5.000$`, R`$y = \dfrac{3\cdot16.000 - 2\cdot17.000}{7} = \dfrac{14.000}{7} = 2.000$`],
    tips: 'Cek: 3(5.000) + 2.000 = 17.000 ✓.', trap: 'Salah menyusun Dₓ (kolom x diganti konstanta).'
  });
  add({
    id: 'mspl-a5', sub: 'm-spl', level: 'mudah', asli: true, src: SRC.cramer + ' — Tugas 2',
    q: R`Penyelesaian SPL $5x - 2y = 19$ dan $3x + 4y = 27$ dengan aturan Cramer adalah ...`,
    opts: [R`$x = 5,\; y = 3$`, R`$x = 3,\; y = 5$`, R`$x = 130,\; y = 78$`, R`$x = -5,\; y = -3$`, R`$x = 5,\; y = -3$`], ans: 'A',
    why: { C: R`$D_x = 130$ dan $D_y = 78$ masih harus dibagi $D = 26$.`, B: 'Tertukar.' },
    steps: [R`$D = 5\cdot4 - (-2)\cdot3 = 26$`, R`$D_x = 19\cdot4 - (-2)\cdot27 = 130$, $D_y = 5\cdot27 - 3\cdot19 = 78$`, R`$x = 5$, $y = 3$`],
    tips: 'Dₓ: ganti kolom x dengan konstanta; D_y: ganti kolom y.', trap: '−(−2)(3) = +6.'
  });
  add({
    id: 'mspl-a6', sub: 'm-spl', level: 'hots', asli: true, src: SRC.cramer + ' — Tugas 3',
    q: R`Keluarga A (2 dewasa, 1 anak, 1 lansia) membayar Rp140.000, keluarga B (1 dewasa, 2 anak, 1 lansia) Rp130.000, keluarga C (3 dewasa, 2 anak, 1 lansia) Rp210.000. Harga tiket dewasa, anak, dan lansia berturut-turut adalah ...`,
    opts: ['Rp40.000, Rp30.000, Rp30.000', 'Rp30.000, Rp40.000, Rp30.000', 'Rp40.000, Rp30.000, Rp20.000', 'Rp50.000, Rp20.000, Rp20.000', 'Rp45.000, Rp25.000, Rp25.000'], ans: 'A',
    why: { C: 'Cek keluarga A: 80 + 30 + 20 = 130 ≠ 140.', D: 'Cek keluarga B: 50 + 40 + 20 = 110 ≠ 130.' },
    steps: [R`$D = ${Dt([[2, 1, 1], [1, 2, 1], [3, 2, 1]])} = (4 + 3 + 2) - (6 + 4 + 1) = -2$`, R`Cara cepat: (C) − (B): $2x = 80.000 \Rightarrow x = 40.000$; (A) − (B): $x - y = 10.000 \Rightarrow y = 30.000$`, R`$z = 140.000 - 80.000 - 30.000 = 30.000$ (Cramer memberi hasil sama: $D_x = -80.000$, dst.)`],
    tips: 'Jika koefisien suatu variabel sama di semua persamaan, eliminasi cepat sangat membantu untuk mengecek.', trap: 'Salah menyusun urutan koefisien.'
  });
  add({
    id: 'mspl-v1', sub: 'm-spl', level: 'mudah', asli: false,
    q: R`SPL $x + 2y = 7$ dan $3x - y = 7$ ditulis $${M([[1, 2], [3, -1]])}${V('x', 'y')} = ${V(7, 7)}$. Nilai determinan $D$ adalah ...`,
    opts: ['$-7$', '$7$', '$5$', '$-5$', '$1$'], ans: 'A',
    why: { C: R`$-1 - 6 = -7$; tanda $-1$ terlewat.`, B: 'Urutan terbalik (bc − ad).' },
    steps: [R`$D = 1(-1) - 2(3) = -1 - 6 = -7$`], tips: 'D hanya memakai koefisien variabel.', trap: 'Tanda negatif koefisien y.'
  });
  add({
    id: 'mspl-v2', sub: 'm-spl', level: 'sedang', asli: false,
    q: R`Jika $(x, y)$ penyelesaian dari $2x + 3y = 13$ dan $x - y = -1$, maka $x + y = \dots$`,
    opts: ['$5$', '$-5$', '$1$', '$25$', '$6$'], ans: 'A',
    why: { D: R`$|D_x + D_y| = 25$ belum dibagi $D = -5$.`, C: R`$1 = y - x$.` },
    steps: [R`$D = 2(-1) - 3(1) = -5$`, R`$D_x = 13(-1) - 3(-1) = -10 \Rightarrow x = 2$; $D_y = 2(-1) - 1(13) = -15 \Rightarrow y = 3$`, R`$x + y = 5$`],
    tips: 'Cek: 2(2) + 3(3) = 13 ✓.', trap: 'Tanda D negatif.'
  });
  add({
    id: 'mspl-v3', sub: 'm-spl', level: 'sedang', asli: false,
    q: R`Harga 2 pensil dan 1 buku Rp11.000, sedangkan 1 pensil dan 3 buku Rp18.000. Harga 3 pensil dan 2 buku adalah ...`,
    opts: ['Rp19.000', 'Rp21.000', 'Rp18.000', 'Rp16.000', 'Rp24.000'], ans: 'A',
    why: { B: 'Harga pensil dan buku tertukar (3·5.000 + 2·3.000).' },
    steps: [R`$D = 2\cdot3 - 1\cdot1 = 5$`, R`Pensil $= \frac{11.000\cdot3 - 18.000}{5} = 3.000$, buku $= \frac{2\cdot18.000 - 11.000}{5} = 5.000$`, R`$3(3.000) + 2(5.000) = 19.000$`],
    tips: 'Tentukan dulu harga satuan, baru hitung yang ditanya.', trap: 'Menjawab harga satuan, bukan yang ditanya.'
  });
  add({
    id: 'mspl-v4', sub: 'm-spl', level: 'hots', asli: false,
    q: R`Pada SPLTV $x + y + z = 6$, $x - y + 2z = 5$, $2x + y - z = 1$, nilai $D$ dan $D_y$ berturut-turut adalah ...`,
    opts: [R`$7$ dan $14$`, R`$-7$ dan $-14$`, R`$7$ dan $21$`, R`$7$ dan $7$`, R`$14$ dan $7$`], ans: 'A',
    why: { C: R`$21$ adalah $D_z$.`, D: R`$7$ adalah $D_x$.`, B: 'Tanda kedua determinan salah (perbandingannya kebetulan tetap 2).' },
    steps: [R`$D = ${Dt([[1, 1, 1], [1, -1, 2], [2, 1, -1]])} = 1(1 - 2) - 1(-1 - 4) + 1(1 + 2) = 7$`, R`$D_y = ${Dt([[1, 6, 1], [1, 5, 2], [2, 1, -1]])} = (-5 - 2) - 6(-1 - 4) + (1 - 10) = 14$`, R`Jadi $y = 14/7 = 2$ (penyelesaian: $x = 1, y = 2, z = 3$).`],
    tips: 'Cek dengan substitusi solusi (1, 2, 3) ke semua persamaan.', trap: 'Mengganti kolom yang salah saat membentuk D_y.'
  });
  add({
    id: 'mspl-v5', sub: 'm-spl', level: 'hots', asli: false,
    q: R`SPL $kx + 2y = 5$ dan $3x + 6y = 1$ tidak memiliki penyelesaian tunggal. Nilai $k$ adalah ...`,
    opts: ['$-1$', '$1$', '$2$', '$3$', '$6$'], ans: 'B',
    why: { D: R`$k = 3$ memberi $D = 18 - 6 = 12 \neq 0$.` },
    steps: [R`Tidak tunggal ⇔ $D = 0$: $6k - 2\cdot3 = 0$`, R`$k = 1$`],
    tips: 'Penyelesaian tunggal ada jika dan hanya jika D ≠ 0.', trap: 'Menyamakan konstanta, bukan determinan.'
  });

  /* =====================================================================
     BAB 2 — TRANSFORMASI GEOMETRI
     ===================================================================== */

  /* ---------- Translasi ---------- */
  add({
    id: 'tt-a1', sub: 't-translasi', level: 'mudah', asli: true, src: SRC.li233 + ' no. 2',
    q: R`Jika koordinat titik $(7, 9)$ digeser sejauh $${V(2, 3)}$, maka akan diperoleh bayangan ...`,
    opts: [p(5, 6), p(-5, -6), p(-9, -12), p(9, 12), p(12, 9)], ans: 'D',
    why: { A: 'Kamu mengurangkan vektor translasi; seharusnya ditambahkan.', E: 'Koordinat tertukar.' },
    steps: [R`$(7 + 2,\; 9 + 3) = (9, 12)$`], tips: 'Translasi = tambahkan komponen vektor.', trap: 'Mengurangkan vektor.',
    diagram: { points: [{ x: 7, y: 9, label: '(7, 9)', role: 'src', pos: 'nw' }, { x: 9, y: 12, label: "(9, 12)", role: 'img' }], arrows: [{ from: [7, 9], to: [9, 12] }] }
  });
  add({
    id: 'tt-a2', sub: 't-translasi', level: 'sedang', asli: true, src: SRC.li233 + ' no. 8',
    q: R`Sebuah garis dengan persamaan $y = x - 2$ digeser sejauh $${V(2, -1)}$, maka akan diperoleh bayangan ...`,
    opts: [R`$y = x - 5$`, R`$y = x + 5$`, R`$y = -x + 5$`, R`$y = -x - 5$`, R`$y = -5x + 1$`], ans: 'A',
    why: { B: R`Arah substitusi terbalik. Gunakan $x = x' - 2$ dan $y = y' + 1$.` },
    steps: [R`$x' = x + 2,\; y' = y - 1 \Rightarrow x = x' - 2,\; y = y' + 1$`, R`$y' + 1 = (x' - 2) - 2 \Rightarrow y' = x' - 5$`],
    tips: 'Translasi tidak mengubah gradien — opsi bergradien −1 langsung gugur.', trap: 'Salah arah substitusi.'
  });
  add({
    id: 'tt-a3', sub: 't-translasi', level: 'mudah', asli: true, src: SRC.pas + ' no. 1',
    q: R`Koordinat bayangan titik $P(-4, 7)$ jika ditranslasikan oleh $T = ${V(6, -3)}$ adalah ...`,
    opts: [p(-10, 4), p(2, 10), p(2, 4), p(-2, -4), p(10, -4)], ans: 'C',
    why: { E: R`Itu $T - P$.`, A: R`Komponen $x$: $-4 + 6 = 2$, bukan $-4 - 6$.`, B: R`$7 + (-3) = 4$, bukan $10$.` },
    steps: [R`$P' = (-4 + 6,\; 7 + (-3)) = (2, 4)$`], tips: 'Jumlahkan komponen x dengan x, y dengan y.', trap: 'Tanda negatif pada komponen T.',
    diagram: { points: [{ x: -4, y: 7, label: 'P(−4, 7)', role: 'src', pos: 'nw' }, { x: 2, y: 4, label: "P'(2, 4)", role: 'img' }], arrows: [{ from: [-4, 7], to: [2, 4] }] }
  });
  add({
    id: 'tt-a4', sub: 't-translasi', level: 'sedang', asli: true, src: SRC.pas + ' no. 2',
    q: R`Persamaan bayangan garis $2x - 3y + 6 = 0$ oleh translasi $T = ${V(-2, 4)}$ adalah ...`,
    opts: [R`$2x - 3y + 22 = 0$`, R`$2x - 3y - 10 = 0$`, R`$2x - 3y + 14 = 0$`, R`$2x + 3y - 10 = 0$`, R`$2x - 3y - 2 = 0$`], ans: 'A',
    why: { B: R`Arah substitusi terbalik ($x = x' - 2$, $y = y' + 4$ adalah salah).`, C: R`Salah tanda pada salah satu suku: $-3(y - 4) = -3y + 12$.` },
    steps: [R`$x = x' + 2,\; y = y' - 4$`, R`$2(x' + 2) - 3(y' - 4) + 6 = 2x' - 3y' + 22 = 0$`],
    tips: 'Konstanta baru = r − pa − qb = 6 − 2(−2) − (−3)(4) = 22.', trap: 'Salah tanda saat menjabarkan.',
    diagram: { lines: [{ a: 2, b: -3, c: 6, role: 'src', label: '2x − 3y + 6 = 0' }, { a: 2, b: -3, c: 22, role: 'img', label: '2x − 3y + 22 = 0' }], arrows: [{ from: [0, 2], to: [-2, 6] }] }
  });
  add({
    id: 'tt-v1', sub: 't-translasi', level: 'mudah', asli: false,
    q: R`Bayangan titik $A(3, -5)$ oleh translasi $${V(-4, 2)}$ adalah ...`,
    opts: [p(-1, -3), p(7, -7), p(-1, 3), p(5, -9), p(-12, -10)], ans: 'A',
    why: { B: 'Vektor translasi dikurangkan.', D: 'Komponen vektor tertukar.', E: 'Komponen dikalikan, bukan dijumlahkan.' },
    steps: [R`$(3 - 4,\; -5 + 2) = (-1, -3)$`], tips: 'P′ = P + T.', trap: 'Mengurangkan vektor.'
  });
  add({
    id: 'tt-v2', sub: 't-translasi', level: 'sedang', asli: false,
    q: R`Titik $A(2, 1)$ ditranslasi oleh $T$ sehingga bayangannya $A'(-1, 5)$. Vektor $T$ adalah ...`,
    opts: [$(V(-3, 4)), $(V(3, -4)), $(V(1, 6)), $(V(-3, -4)), $(V(4, -3))], ans: 'A',
    why: { B: R`Itu $A - A'$; yang benar $T = A' - A$.`, C: R`Itu $A + A'$.` },
    steps: [R`$T = A' - A = (-1 - 2,\; 5 - 1) = (-3, 4)$`], tips: 'Vektor = ujung − pangkal.', trap: 'Membalik urutan pengurangan.'
  });
  add({
    id: 'tt-v3', sub: 't-translasi', level: 'sedang', asli: false,
    q: R`Bayangan parabola $y = x^2 - 2x$ oleh translasi $${V(1, 3)}$ adalah ...`,
    opts: [R`$y = x^2 - 4x + 6$`, R`$y = x^2 - 4$`, R`$y = x^2 - 4x + 3$`, R`$y = x^2 - 2x + 3$`, R`$y = x^2 - 4x$`], ans: 'A',
    why: { B: R`Arah substitusi terbalik ($x + 1$ dan $y + 3$).`, C: 'Hanya pergeseran horizontal yang dihitung.', D: 'Hanya pergeseran vertikal yang dihitung.', E: R`Salah tanda saat memindahkan $3$.` },
    steps: [R`$x = x' - 1,\; y = y' - 3$`, R`$y' - 3 = (x' - 1)^2 - 2(x' - 1) = x'^2 - 4x' + 3$`, R`$y' = x'^2 - 4x' + 6$`],
    tips: 'Puncak (1, −1) bergeser ke (2, 2); y = (x − 2)² + 2 = x² − 4x + 6 ✓.', trap: 'Arah substitusi.'
  });
  add({
    id: 'tt-v4', sub: 't-translasi', level: 'hots', asli: false,
    q: R`Titik $B$ ditranslasi oleh $T_1 = ${V(2, -1)}$ dilanjutkan $T_2 = ${V(-5, 3)}$ menghasilkan $B''(1, 4)$. Koordinat $B$ adalah ...`,
    opts: [p(4, 2), p(-2, 6), p(4, -2), p(-4, 2), p(6, 5)], ans: 'A',
    why: { B: R`Itu $B'' + T$; untuk mencari titik asal, kurangkan $T$.` },
    steps: [R`$T_2\circ T_1 = ${V(-3, 2)}$`, R`$B = B'' - T = (1 + 3,\; 4 - 2) = (4, 2)$`], tips: 'Dua translasi = jumlah vektornya.', trap: 'Menambahkan T saat mencari titik asal.'
  });
  add({
    id: 'tt-v5', sub: 't-translasi', level: 'hots', asli: false,
    q: R`Lingkaran $(x - 2)^2 + (y + 1)^2 = 9$ ditranslasi oleh $${V(-4, 5)}$. Persamaan bayangannya adalah ...`,
    opts: [R`$(x + 2)^2 + (y - 4)^2 = 9$`, R`$(x - 2)^2 + (y + 4)^2 = 9$`, R`$(x - 6)^2 + (y + 6)^2 = 9$`, R`$(x + 2)^2 + (y - 4)^2 = 3$`, R`$(x - 2)^2 + (y - 4)^2 = 9$`], ans: 'A',
    why: { B: R`Tanda pusat terbalik saat menulis persamaan: pusat $(-2, 4)$ → $(x + 2)^2 + (y - 4)^2$.`, C: 'Vektor dikurangkan dari pusat.', D: 'Translasi tidak mengubah jari-jari; r² tetap 9.' },
    steps: [R`Pusat $(2, -1) \to (2 - 4,\; -1 + 5) = (-2, 4)$, jari-jari tetap 3`, R`$(x + 2)^2 + (y - 4)^2 = 9$`],
    tips: 'Untuk lingkaran, cukup translasikan pusatnya.', trap: 'Translasi mengubah jari-jari (salah).'
  });

  /* ---------- Refleksi ---------- */
  add({
    id: 'tr-a1', sub: 't-refleksi', level: 'mudah', asli: true, src: SRC.li233 + ' no. 1',
    q: R`Diketahui titik $B(9, -4)$. Jika titik $B$ dicerminkan terhadap sumbu Y, maka bayangan titik $B$ adalah ...`,
    opts: [p(9, 4), p(-9, -4), p(-9, 4), p(-4, 9), p(-4, -9)], ans: 'B',
    why: { A: 'Itu refleksi terhadap sumbu X.', C: 'Itu refleksi terhadap titik asal O.' },
    steps: [R`Refleksi sumbu Y: $(x, y)\mapsto(-x, y)$`, R`$B'(-9, -4)$`], tips: 'Cermin sumbu Y → yang berubah tanda koordinat x.', trap: 'Tertukar antara sumbu X dan sumbu Y.',
    diagram: { lines: [{ a: 1, b: 0, c: 0, role: 'mirror', label: 'sumbu Y' }], points: [{ x: 9, y: -4, label: 'B(9, −4)', role: 'src', pos: 'sw' }, { x: -9, y: -4, label: "B'(−9, −4)", role: 'img', pos: 'se' }], segs: [{ from: [9, -4], to: [-9, -4] }] }
  });
  add({
    id: 'tr-a2', sub: 't-refleksi', level: 'mudah', asli: true, src: SRC.li233 + ' no. 5',
    q: R`Matriks yang bersesuaian dengan pencerminan terhadap garis $y = x$ adalah ...`,
    opts: [m([[1, 0], [0, 1]]), m([[-1, 0], [0, -1]]), m([[0, 1], [1, 0]]), m([[0, -1], [-1, 0]]), m([[0, -1], [1, 0]])], ans: 'C',
    why: { D: R`Itu refleksi terhadap $y = -x$.`, E: R`Itu rotasi $90^\circ$.`, B: 'Itu refleksi terhadap titik asal.' },
    steps: [R`$(x, y)\mapsto(y, x)$, sehingga $x' = 0x + 1y,\; y' = 1x + 0y$`, R`$M = ${M([[0, 1], [1, 0]])}$`],
    tips: 'Kolom 1 = bayangan (1, 0) = (0, 1); kolom 2 = bayangan (0, 1) = (1, 0).', trap: 'Tertukar dengan y = −x.'
  });
  add({
    id: 'tr-a3', sub: 't-refleksi', level: 'sedang', asli: true, src: SRC.li233 + ' no. 9',
    q: R`Jika garis $x - 2y - 2 = 0$ dicerminkan terhadap garis $y = x$, maka akan diperoleh bayangan ...`,
    opts: [R`$2x + y + 2 = 0$`, R`$2x + y - 2 = 0$`, R`$2x - y + 2 = 0$`, R`$-2x + y + 2 = 0$`, R`$-2x - y + 2 = 0$`], ans: 'C',
    why: { D: R`$-2x + y + 2 = 0 \Leftrightarrow 2x - y - 2 = 0$ — tanda konstanta salah setelah dikali $-1$.` },
    steps: [R`Refleksi $y = x$: tukar $x$ dan $y$ → $y - 2x - 2 = 0$`, R`Kalikan $-1$: $2x - y + 2 = 0$`],
    tips: 'Untuk y = x cukup tukar x ↔ y pada persamaan.', trap: 'Saat dikali −1, semua suku (termasuk konstanta) berubah tanda.',
    diagram: { lines: [{ a: 1, b: -2, c: -2, role: 'src', label: 'x − 2y − 2 = 0' }, { a: 2, b: -1, c: 2, role: 'img', label: '2x − y + 2 = 0' }, { a: 1, b: -1, c: 0, role: 'mirror', label: 'y = x' }] }
  });
  add({
    id: 'tr-a4', sub: 't-refleksi', level: 'sedang', asli: true, src: SRC.pas + ' no. 3',
    q: R`Titik $A(a, b)$ dicerminkan terhadap garis $y = 3$ menghasilkan bayangan $A'(-2, 5)$. Nilai dari $2a + b$ adalah ...`,
    opts: ['$-5$', '$-3$', '$-1$', '$1$', '$3$'], ans: 'B',
    why: { A: R`Jika $b$ dihitung $5 - 6 = -1$ (urutan pengurangan terbalik), diperoleh $2a + b = -5$. Rumus yang benar $y' = 2k - y \Rightarrow b = 6 - 5 = 1$.`, D: R`Jika $b = 5$ (mengira koordinat $y$ tidak berubah), $2a + b = 1$.` },
    steps: [R`$y = k$: $(x, y)\mapsto(x, 2k - y)$`, R`$a = -2$, $6 - b = 5 \Rightarrow b = 1$`, R`$2a + b = -4 + 1 = -3$`],
    tips: 'Titik tengah A dan A′ terletak pada cermin: (b + 5)/2 = 3.', trap: 'Memakai rumus refleksi x = h.',
    diagram: { lines: [{ a: 0, b: 1, c: -3, role: 'mirror', label: 'y = 3' }], points: [{ x: -2, y: 1, label: 'A(−2, 1)', role: 'src', pos: 'se' }, { x: -2, y: 5, label: "A'(−2, 5)", role: 'img', pos: 'ne' }], segs: [{ from: [-2, 1], to: [-2, 5] }] }
  });
  add({
    id: 'tr-v1', sub: 't-refleksi', level: 'mudah', asli: false,
    q: R`Bayangan titik $P(-3, 7)$ oleh refleksi terhadap garis $y = -x$ adalah ...`,
    opts: [p(-7, 3), p(7, -3), p(3, -7), p(-3, -7), p(3, 7)], ans: 'A',
    why: { B: R`Itu refleksi terhadap $y = x$.`, C: 'Itu refleksi terhadap titik O.', D: 'Itu refleksi terhadap sumbu X.', E: 'Itu refleksi terhadap sumbu Y.' },
    steps: [R`$y = -x$: $(x, y)\mapsto(-y, -x)$`, R`$P'(-7, 3)$`], tips: 'y = −x: tukar lalu negatifkan keduanya.', trap: 'Tertukar dengan y = x.',
    diagram: { lines: [{ a: 1, b: 1, c: 0, role: 'mirror', label: 'y = −x' }], points: [{ x: -3, y: 7, label: 'P(−3, 7)', role: 'src', pos: 'ne' }, { x: -7, y: 3, label: "P'(−7, 3)", role: 'img', pos: 'sw' }], segs: [{ from: [-3, 7], to: [-7, 3] }] }
  });
  add({
    id: 'tr-v2', sub: 't-refleksi', level: 'sedang', asli: false,
    q: R`Bayangan titik $P(4, -1)$ oleh pencerminan terhadap garis $x = 2$ adalah ...`,
    opts: [p(0, -1), p(4, 5), p(-4, -1), p(8, -1), p(0, 1)], ans: 'A',
    why: { B: R`Itu refleksi terhadap $y = 2$.`, C: 'Itu refleksi terhadap sumbu Y.', D: R`Rumusnya $2h - x$, bukan $2h + x$.` },
    steps: [R`$x = h$: $(x, y)\mapsto(2h - x, y)$`, R`$(2\cdot2 - 4,\; -1) = (0, -1)$`], tips: 'Jarak P ke cermin 2 satuan → P′ 2 satuan di sisi lain.', trap: 'Rumus 2h − x.',
    diagram: { lines: [{ a: 1, b: 0, c: -2, role: 'mirror', label: 'x = 2' }], points: [{ x: 4, y: -1, label: 'P(4, −1)', role: 'src' }, { x: 0, y: -1, label: "P'(0, −1)", role: 'img', pos: 'sw' }], segs: [{ from: [4, -1], to: [0, -1] }] }
  });
  add({
    id: 'tr-v3', sub: 't-refleksi', level: 'sedang', asli: false,
    q: R`Bayangan garis $3x - 2y + 6 = 0$ oleh pencerminan terhadap sumbu X adalah ...`,
    opts: [R`$3x + 2y + 6 = 0$`, R`$3x + 2y - 6 = 0$`, R`$3x - 2y - 6 = 0$`, R`$2x - 3y - 6 = 0$`, R`$2x - 3y + 6 = 0$`], ans: 'A',
    why: { B: 'Itu refleksi terhadap sumbu Y.', C: 'Itu refleksi terhadap titik O.', D: R`Itu refleksi terhadap $y = x$.`, E: R`Itu refleksi terhadap $y = -x$.` },
    steps: [R`Sumbu X: $x = x',\; y = -y'$`, R`$3x' - 2(-y') + 6 = 0 \Rightarrow 3x' + 2y' + 6 = 0$`], tips: 'Sumbu X → ganti y dengan −y.', trap: 'Mengganti x, bukan y.'
  });
  add({
    id: 'tr-v4', sub: 't-refleksi', level: 'hots', asli: false,
    q: R`Titik $P(-1, 3)$ dicerminkan terhadap garis $x = 1$, kemudian dicerminkan lagi terhadap garis $x = 4$. Bayangan akhirnya adalah ...`,
    opts: [p(5, 3), p(-7, 3), p(5, -3), p(11, 3), p(3, 3)], ans: 'A',
    why: { B: 'Urutan pencerminan terbalik (x = 4 dulu, lalu x = 1).', E: 'Itu hasil pencerminan pertama saja.' },
    steps: [R`Terhadap $x = 1$: $(2 - (-1), 3) = (3, 3)$`, R`Terhadap $x = 4$: $(8 - 3, 3) = (5, 3)$`, R`Cara cepat: dua cermin sejajar = translasi $2(4 - 1) = 6$ ke kanan → $(-1 + 6, 3)$.`],
    tips: 'Refleksi ganda pada dua garis sejajar = translasi sejauh 2 × jarak kedua garis.', trap: 'Urutan cermin memengaruhi arah translasi.'
  });
  add({
    id: 'tr-v5', sub: 't-refleksi', level: 'hots', asli: false,
    q: R`Bayangan lingkaran $x^2 + y^2 - 4x + 6y - 3 = 0$ oleh pencerminan terhadap garis $y = x$ adalah ...`,
    opts: [R`$x^2 + y^2 + 6x - 4y - 3 = 0$`, R`$x^2 + y^2 + 4x - 6y - 3 = 0$`, R`$x^2 + y^2 - 6x + 4y - 3 = 0$`, R`$x^2 + y^2 - 4x - 6y - 3 = 0$`, R`$x^2 + y^2 + 4x + 6y - 3 = 0$`], ans: 'A',
    why: { B: 'Itu refleksi terhadap titik O.', C: R`Itu refleksi terhadap $y = -x$.`, D: 'Itu refleksi terhadap sumbu X.', E: 'Itu refleksi terhadap sumbu Y.' },
    steps: [R`Tukar $x \leftrightarrow y$: $y^2 + x^2 - 4y + 6x - 3 = 0$`, R`$x^2 + y^2 + 6x - 4y - 3 = 0$ (pusat $(2, -3)\to(-3, 2)$)`],
    tips: 'Cek lewat pusat: (2, −3) → (−3, 2), jari-jari tetap.', trap: 'Mengganti tanda, bukan menukar.'
  });

  /* ---------- Rotasi ---------- */
  add({
    id: 'to-a1', sub: 't-rotasi', level: 'sedang', asli: true, src: SRC.li233 + ' no. 10',
    q: R`Jika persamaan garis $L: 2x + y + 5 = 0$ diputar sejauh $[O, 90^\circ]$, maka diperoleh bayangan ...`,
    opts: [R`$x - 2y - 5 = 0$`, R`$x + 2y - 5 = 0$`, R`$x - 2y + 5 = 0$`, R`$-x - 2y - 5 = 0$`, R`$-x + 2y - 5 = 0$`], ans: 'A',
    why: { C: R`Itu hasil rotasi $-90^\circ$ (searah jarum jam).`, E: R`Setara dengan $x - 2y + 5 = 0$ (rotasi $-90^\circ$).` },
    steps: [R`Rotasi $90^\circ$: $x' = -y,\; y' = x \Rightarrow x = y',\; y = -x'$`, R`$2y' - x' + 5 = 0 \Rightarrow x' - 2y' - 5 = 0$`],
    tips: 'Pakai tabel: rotasi 90°, garis px + qy + r = 0 → −qx + py + r = 0.', trap: 'Memakai rumus maju (x → −y) langsung ke persamaan.',
    diagram: { lines: [{ a: 2, b: 1, c: 5, role: 'src', label: '2x + y + 5 = 0' }, { a: 1, b: -2, c: -5, role: 'img', label: 'x − 2y − 5 = 0' }], points: [{ x: 0, y: 0, role: 'ctr' }] }
  });
  add({
    id: 'to-a2', sub: 't-rotasi', level: 'sedang', asli: true, src: SRC.pas + ' no. 4',
    q: R`Persamaan bayangan garis $3x + y - 5 = 0$ jika dirotasikan sejauh $90^\circ$ berlawanan arah jarum jam dengan pusat $O(0, 0)$ adalah ...`,
    opts: [R`$x - 3y - 5 = 0$`, R`$x + 3y + 5 = 0$`, R`$3x - y - 5 = 0$`, R`$3x - y + 5 = 0$`, R`$-x + 3y - 5 = 0$`], ans: 'E',
    why: { A: R`Itu hasil rotasi $-90^\circ$ (searah jarum jam).`, B: R`Tanda koefisien $y$ salah.` },
    steps: [R`$x = y',\; y = -x'$`, R`$3y' + (-x') - 5 = 0 \Rightarrow -x' + 3y' - 5 = 0$`],
    tips: 'Cek dengan satu titik: (0, 5) pada garis → (−5, 0); substitusi: 5 + 0 − 5 = 0 ✓.', trap: 'Opsi setara: −x + 3y − 5 = 0 sama dengan x − 3y + 5 = 0.',
    note: R`Catatan: pada naskah asli opsi C tertulis $x - 3y + 5 = 0$ yang <b>setara</b> dengan opsi E (dikali $-1$), sehingga naskah asli memiliki dua jawaban benar. Di aplikasi ini opsi C diganti agar kunci tunggal.`
  });
  add({
    id: 'to-v1', sub: 't-rotasi', level: 'mudah', asli: false,
    q: R`Bayangan titik $P(5, -2)$ oleh rotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$ adalah ...`,
    opts: [p(2, 5), p(-2, -5), p(-5, 2), p(2, -5), p(-2, 5)], ans: 'A',
    why: { B: R`Itu rotasi $90^\circ$ searah jarum jam.`, C: R`Itu rotasi $180^\circ$.` },
    steps: [R`$(x, y)\mapsto(-y, x) = (2, 5)$`], tips: 'Rotasi 90°: tukar lalu negatifkan komponen pertama.', trap: 'Arah rotasi.',
    diagram: { points: [{ x: 5, y: -2, label: 'P(5, −2)', role: 'src', pos: 'se' }, { x: 2, y: 5, label: "P'(2, 5)", role: 'img' }, { x: 0, y: 0, role: 'ctr' }], segs: [{ from: [0, 0], to: [5, -2] }, { from: [0, 0], to: [2, 5] }], arrows: [{ from: [5, -2], to: [2, 5], curve: true }] }
  });
  add({
    id: 'to-v2', sub: 't-rotasi', level: 'sedang', asli: false,
    q: R`Titik $P(4, 3)$ dirotasi $180^\circ$ dengan pusat $(1, 2)$. Bayangannya adalah ...`,
    opts: [p(-2, 1), p(-4, -3), p(-3, -1), p(6, 1), p(-2, -1)], ans: 'A',
    why: { B: 'Pusat diabaikan (dianggap O).', C: 'Lupa menambahkan kembali pusat (1, 2).' },
    steps: [R`$P - C = (3, 1)$`, R`Rotasi $180^\circ$: $(-3, -1)$`, R`Tambah pusat: $(-2, 1)$`], tips: 'Rotasi 180° pusat C = refleksi titik C: P′ = 2C − P.', trap: 'Lupa menambahkan pusat.',
    diagram: { points: [{ x: 4, y: 3, label: 'P(4, 3)', role: 'src' }, { x: -2, y: 1, label: "P'(−2, 1)", role: 'img', pos: 'nw' }, { x: 1, y: 2, label: 'C(1, 2)', role: 'ctr', pos: 'nw' }], segs: [{ from: [4, 3], to: [-2, 1] }] }
  });
  add({
    id: 'to-v3', sub: 't-rotasi', level: 'sedang', asli: false,
    q: R`Titik $P(2, 5)$ dirotasi $90^\circ$ searah jarum jam dengan pusat $(1, -1)$. Bayangannya adalah ...`,
    opts: [p(7, -2), p(-5, 0), p(6, -1), p(5, -2), p(7, 0)], ans: 'A',
    why: { B: 'Itu rotasi berlawanan arah jarum jam.', C: 'Lupa menambahkan pusat.', D: 'Pusat diabaikan.' },
    steps: [R`$P - C = (1, 6)$`, R`Rotasi $-90^\circ$: $(y, -x) = (6, -1)$`, R`Tambah pusat: $(7, -2)$`], tips: 'Searah jarum jam = −90° → (y, −x).', trap: 'Arah rotasi dan pusat.',
    diagram: { points: [{ x: 2, y: 5, label: 'P(2, 5)', role: 'src' }, { x: 7, y: -2, label: "P'(7, −2)", role: 'img', pos: 'nw' }, { x: 1, y: -1, label: 'C(1, −1)', role: 'ctr', pos: 'sw' }], segs: [{ from: [1, -1], to: [2, 5] }, { from: [1, -1], to: [7, -2] }], arrows: [{ from: [2, 5], to: [7, -2], curve: true }] }
  });
  add({
    id: 'to-v4', sub: 't-rotasi', level: 'hots', asli: false,
    q: R`Bayangan garis $y = 2x + 3$ oleh rotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$ adalah ...`,
    opts: [R`$x + 2y + 3 = 0$`, R`$x + 2y - 3 = 0$`, R`$2x - y - 3 = 0$`, R`$x - 2y + 3 = 0$`, R`$2x + y + 3 = 0$`], ans: 'A',
    why: { B: R`Itu hasil rotasi $-90^\circ$.`, C: R`Itu hasil rotasi $180^\circ$.` },
    steps: [R`$x = y',\; y = -x'$`, R`$-x' = 2y' + 3 \Rightarrow x' + 2y' + 3 = 0$`, R`Cek: $(0, 3) \mapsto (-3, 0)$: $-3 + 0 + 3 = 0$ ✓`],
    tips: 'Cek dengan satu titik pada garis.', trap: 'Substitusi arah maju.'
  });
  add({
    id: 'to-v5', sub: 't-rotasi', level: 'hots', asli: false,
    q: R`Titik $P(-3, 4)$ dirotasi $120^\circ$ lalu dirotasi lagi $150^\circ$ (keduanya berlawanan arah jarum jam, pusat $O$). Bayangan akhirnya adalah ...`,
    opts: [p(4, 3), p(-4, -3), p(3, -4), p(-3, 4), p(4, -3)], ans: 'A',
    why: { B: R`Itu rotasi $90^\circ$.`, C: R`Itu rotasi $180^\circ$.`, D: R`Titik kembali ke posisi semula hanya jika total $360^\circ$.` },
    steps: [R`Total sudut $120^\circ + 150^\circ = 270^\circ$`, R`Rotasi $270^\circ$: $(x, y)\mapsto(y, -x) = (4, 3)$`],
    tips: 'Rotasi sepusat berturut-turut → jumlahkan sudutnya.', trap: 'Menghitung 120° dengan sin/cos (tidak perlu).'
  });

  /* ---------- Dilatasi ---------- */
  add({
    id: 'td-a1', sub: 't-dilatasi', level: 'mudah', asli: true, src: SRC.li233 + ' no. 3',
    q: R`Bayangan titik $P(-5, 2)$ setelah dilatasi $[O, 5]$ adalah ...`,
    opts: [p(10, 25), p(10, -25), p(-25, 10), p(-25, -10), p(25, 10)], ans: 'C',
    why: { D: 'Tanda komponen y berubah — dilatasi dengan k positif tidak mengubah tanda.', E: 'Tanda komponen x berubah.' },
    steps: [R`$(5\cdot(-5),\; 5\cdot2) = (-25, 10)$`], tips: 'Dilatasi pusat O: kalikan kedua koordinat dengan k.', trap: 'Salah tanda.'
  });
  add({
    id: 'td-a2', sub: 't-dilatasi', level: 'hots', asli: true, src: SRC.pas + ' no. 5',
    q: R`Titik $B(4, -2)$ didilatasikan dengan faktor skala $k = 3$ terhadap titik pusat $P(a, b)$ sehingga menghasilkan $B'(8, -10)$. Koordinat titik pusat $P$ adalah ...`,
    opts: [p(2, 2), p(2, -2), p(-2, 2), p(1, 2), p(2, 1)], ans: 'A',
    why: { B: R`Periksa $b$: $-10 = b + 3(-2 - b) = -6 - 2b \Rightarrow b = 2$ (positif).` },
    steps: [R`$8 = a + 3(4 - a) \Rightarrow a = 2$`, R`$-10 = b + 3(-2 - b) \Rightarrow b = 2$`], tips: 'a = (x′ − kx)/(1 − k) = (8 − 12)/(−2) = 2.', trap: 'Salah tanda saat menjabarkan.',
    diagram: { points: [{ x: 2, y: 2, label: 'P(2, 2)', role: 'ctr' }, { x: 4, y: -2, label: 'B(4, −2)', role: 'src' }, { x: 8, y: -10, label: "B'(8, −10)", role: 'img', pos: 'nw' }], segs: [{ from: [2, 2], to: [8, -10] }] }
  });
  add({
    id: 'td-v1', sub: 't-dilatasi', level: 'mudah', asli: false,
    q: R`Bayangan titik $A(-2, 6)$ oleh dilatasi $[O, -3]$ adalah ...`,
    opts: [p(6, -18), p(-6, 18), p(-5, 3), p(6, 18), '$\\left(\\tfrac23, -2\\right)$'], ans: 'A',
    why: { B: R`Tanda $k$ diabaikan (memakai $k = 3$).`, C: 'Koordinat ditambah k, bukan dikali.', E: 'Koordinat dibagi k, bukan dikali.' },
    steps: [R`$(-3)(-2) = 6$, $(-3)(6) = -18$`], tips: 'k negatif → bayangan di seberang pusat.', trap: 'Mengabaikan tanda k.'
  });
  add({
    id: 'td-v2', sub: 't-dilatasi', level: 'sedang', asli: false,
    q: R`Bayangan titik $A(5, 1)$ oleh dilatasi dengan pusat $(2, -1)$ dan faktor skala $3$ adalah ...`,
    opts: [p(11, 5), p(15, 3), p(9, 6), p(13, 4), p(17, 2)], ans: 'A',
    why: { B: 'Pusat diabaikan.', C: 'Lupa menambahkan pusat di akhir.', D: R`Rumus salah: $kA - C$.`, E: R`Rumus salah: $kA + C$.` },
    steps: [R`$A - C = (3, 2)$`, R`$k(A - C) = (9, 6)$`, R`$A' = C + (9, 6) = (11, 5)$`], tips: "A′ = C + k(A − C).", trap: 'Lupa menambahkan pusat.',
    diagram: { points: [{ x: 2, y: -1, label: 'C(2, −1)', role: 'ctr', pos: 'se' }, { x: 5, y: 1, label: 'A(5, 1)', role: 'src', pos: 'se' }, { x: 11, y: 5, label: "A'(11, 5)", role: 'img', pos: 'nw' }], segs: [{ from: [2, -1], to: [11, 5] }] }
  });
  add({
    id: 'td-v3', sub: 't-dilatasi', level: 'sedang', asli: false,
    q: R`Titik $A(3, -2)$ didilatasi $[O, k]$ menghasilkan $A'(-6, 4)$. Nilai $k$ adalah ...`,
    opts: ['$-2$', '$2$', '$-\\tfrac12$', '$\\tfrac12$', '$-3$'], ans: 'A',
    why: { B: R`$3k = -6 \Rightarrow k = -2$ (negatif).`, C: R`Pembagian terbalik: $k = x'/x$.` },
    steps: [R`$3k = -6 \Rightarrow k = -2$; cek $-2\cdot(-2) = 4$ ✓`], tips: 'k = x′/x = y′/y.', trap: 'Membagi terbalik.'
  });
  add({
    id: 'td-v4', sub: 't-dilatasi', level: 'hots', asli: false,
    q: R`Sebuah segitiga dengan luas $6$ satuan luas didilatasi dengan faktor skala $-3$. Luas bayangannya adalah ...`,
    opts: ['$18$', '$-54$', '$54$', '$108$', '$36$'], ans: 'C',
    why: { A: R`Luas dikali $k^2$, bukan $|k|$.`, B: 'Luas tidak mungkin negatif.' },
    steps: [R`Luas bayangan $= k^2\times\text{luas} = 9\times6 = 54$`], tips: 'Panjang dikali |k|, luas dikali k².', trap: 'Mengalikan luas dengan k.'
  });
  add({
    id: 'td-v5', sub: 't-dilatasi', level: 'hots', asli: false,
    q: R`Bayangan garis $2x - y + 4 = 0$ oleh dilatasi $[O, 2]$ adalah ...`,
    opts: [R`$2x - y + 8 = 0$`, R`$2x - y + 2 = 0$`, R`$2x - y + 4 = 0$`, R`$x - 2y + 8 = 0$`, R`$4x - y + 4 = 0$`], ans: 'A',
    why: { B: R`Arah substitusi terbalik: seharusnya $x = \tfrac12x'$, bukan $x = 2x'$.`, C: 'Dilatasi pusat O mengubah jarak garis ke O (kecuali k = 1).' },
    steps: [R`$x = \tfrac12x',\; y = \tfrac12y'$`, R`$x' - \tfrac12y' + 4 = 0 \Rightarrow 2x' - y' + 8 = 0$`], tips: 'Rumus cepat: px + qy + kr = 0.', trap: 'Substitusi arah maju.'
  });

  /* ---------- Transformasi dengan matriks ---------- */
  add({
    id: 'tm-a1', sub: 't-matriks', level: 'mudah', asli: true, src: SRC.li233 + ' no. 4',
    q: R`Diketahui transformasi $x' = 2x + 3y$ dan $y' = 4x - y$. Matriks transformasi yang bersesuaian adalah ...`,
    opts: [m([[2, 4], [3, 1]]), m([[2, 3], [4, -1]]), m([[-1, 2], [3, 4]]), m([[3, 2], [-1, 4]]), m([[2, 3], [-1, 4]])], ans: 'B',
    why: { A: 'Itu transpos (koefisien disusun per kolom) dan tanda −1 hilang.' },
    steps: [R`Koefisien baris 1 dari $x'$: $(2, 3)$; baris 2 dari $y'$: $(4, -1)$`, R`$M = ${M([[2, 3], [4, -1]])}$`], tips: 'Baris ke-i matriks = koefisien persamaan ke-i.', trap: 'Menyusun koefisien per kolom.'
  });
  add({
    id: 'tm-a2', sub: 't-matriks', level: 'mudah', asli: true, src: SRC.li233 + ' no. 6',
    q: R`Bayangan titik $P(8, 13)$ oleh transformasi $${M([[-3, 2], [2, -1]])}$ adalah ...`,
    opts: [R`$P'(-2, 3)$`, R`$P'(2, 3)$`, R`$P'(2, -3)$`, R`$P'(3, -2)$`, R`$P'(3, 2)$`], ans: 'B',
    why: { E: 'Koordinat tertukar.' },
    steps: [R`$x' = -3(8) + 2(13) = 2$`, R`$y' = 2(8) - 1(13) = 3$`], tips: 'Baris × vektor kolom (x, y).', trap: 'Salah tanda.'
  });
  add({
    id: 'tm-a3', sub: 't-matriks', level: 'sedang', asli: true, src: SRC.li233 + ' no. 7',
    q: R`Pada suatu transformasi, bayangan titik $A(1, 0)$ dan $B(0, 2)$ berturut-turut adalah $A'(3, 1)$ dan $B'(4, 2)$. Bayangan titik $C(1, 2)$ oleh transformasi tersebut adalah ...`,
    opts: [p(7, 3), p(6, 3), p(3, 3), p(3, 6), p(3, 7)], ans: 'A',
    why: { B: R`$M = ${M([[3, 2], [1, 1]])}$, bukan $${M([[3, 4], [1, 2]])}$: bayangan $B(0, 2)$ adalah $2\times$ kolom kedua.`, E: 'Koordinat tertukar.' },
    steps: [R`$M${V(1, 0)} = ${V(3, 1)}$ → kolom 1 = $(3, 1)$`, R`$M${V(0, 2)} = ${V(4, 2)}$ → kolom 2 = $(2, 1)$`, R`$M${V(1, 2)} = ${V(3 + 4, 1 + 2)} = ${V(7, 3)}$`],
    tips: 'Linearitas: C = A + B, jadi C′ = A′ + B′ = (7, 3).', trap: 'Menganggap kolom 2 = B′ tanpa membagi 2.'
  });
  add({
    id: 'tm-v1', sub: 't-matriks', level: 'mudah', asli: false,
    q: R`Bayangan titik $P(2, -3)$ oleh transformasi matriks $${M([[1, 2], [-1, 3]])}$ adalah ...`,
    opts: [p(-4, -11), p(5, -5), p(-4, 11), p(-11, -4), p(8, -9)], ans: 'A',
    why: { B: R`Itu hasil perkalian dengan $M^T$ (baris dan kolom tertukar).`, C: R`$y' = -2 - 9 = -11$.`, D: 'Koordinat tertukar.' },
    steps: [R`$x' = 1(2) + 2(-3) = -4$`, R`$y' = -1(2) + 3(-3) = -11$`], tips: 'Baris 1 untuk x′, baris 2 untuk y′.', trap: 'Memakai kolom, bukan baris.'
  });
  add({
    id: 'tm-v2', sub: 't-matriks', level: 'sedang', asli: false,
    q: R`Titik $P$ oleh transformasi $${M([[2, 1], [1, 1]])}$ menghasilkan $P'(5, 3)$. Koordinat $P$ adalah ...`,
    opts: [p(2, 1), p(13, 8), p(1, 2), p(-2, 1), p(3, 1)], ans: 'A',
    why: { B: R`Itu $M\cdot P'$; untuk mencari titik asal gunakan $M^{-1}$.`, C: 'Koordinat tertukar.' },
    steps: [R`$M^{-1} = ${M([[1, -1], [-1, 2]])}$`, R`$P = M^{-1}${V(5, 3)} = ${V(2, 1)}$`], tips: 'Cek: M(2, 1) = (5, 3) ✓.', trap: 'Mengalikan M, bukan M⁻¹.'
  });
  add({
    id: 'tm-v3', sub: 't-matriks', level: 'sedang', asli: false,
    q: R`Segitiga dengan luas 5 satuan luas ditransformasi oleh matriks $${M([[3, 1], [2, 4]])}$. Luas bayangannya adalah ...`,
    opts: ['$15$', '$25$', '$50$', '$10$', '$70$'], ans: 'C',
    why: { D: R`$10$ adalah $\det M$, belum dikali luas.`, E: R`$\det M = 12 - 2 = 10$, bukan $12 + 2$.` },
    steps: [R`$\det M = 12 - 2 = 10$`, R`Luas $= |\det M|\times5 = 50$`], tips: 'Luas bayangan = |det M| × luas awal.', trap: 'Lupa mengalikan.'
  });
  add({
    id: 'tm-v4', sub: 't-matriks', level: 'hots', asli: false,
    q: R`Suatu transformasi matriks memetakan $(1, 2)$ ke $(5, 4)$ dan $(0, 1)$ ke $(1, 2)$. Matriks transformasinya adalah ...`,
    opts: [m([[3, 1], [0, 2]]), m([[3, 0], [1, 2]]), m([[5, 1], [4, 2]]), m([[1, 3], [2, 0]]), m([[3, 1], [0, -2]])], ans: 'A',
    why: { B: 'Itu transpos jawaban (kolom dan baris tertukar).', C: R`$(1, 2)$ bukan vektor satuan, jadi bayangannya tidak langsung menjadi kolom.` },
    steps: [R`$M${V(0, 1)} = $ kolom 2 $= ${V(1, 2)}$`, R`$M${V(1, 2)} = \text{kolom 1} + 2\cdot\text{kolom 2} = ${V(5, 4)} \Rightarrow$ kolom 1 $= ${V(3, 0)}$`, R`$M = ${M([[3, 1], [0, 2]])}$`],
    tips: 'Manfaatkan vektor satuan (1, 0) dan (0, 1).', trap: 'Menjadikan bayangan titik non-satuan sebagai kolom.'
  });
  add({
    id: 'tm-v5', sub: 't-matriks', level: 'hots', asli: false,
    q: R`Bayangan garis $x + y = 4$ oleh transformasi matriks $${M([[2, 0], [0, 3]])}$ adalah ...`,
    opts: [R`$3x + 2y - 24 = 0$`, R`$2x + 3y - 24 = 0$`, R`$2x + 3y - 4 = 0$`, R`$3x + 2y - 4 = 0$`, R`$x + y - 24 = 0$`], ans: 'A',
    why: { B: R`Arah substitusi terbalik: $x = \tfrac{x'}{2},\; y = \tfrac{y'}{3}$.`, C: 'Arah substitusi terbalik dan konstanta tidak berubah.' },
    steps: [R`$x' = 2x,\; y' = 3y \Rightarrow x = \tfrac{x'}{2},\; y = \tfrac{y'}{3}$`, R`$\tfrac{x'}{2} + \tfrac{y'}{3} = 4 \Rightarrow 3x' + 2y' = 24$`],
    tips: 'Cek titik (4, 0) → (8, 0): 24 + 0 − 24 = 0 ✓.', trap: 'Substitusi arah maju.'
  });

  /* ---------- Komposisi transformasi ---------- */
  add({
    id: 'tk-a1', sub: 't-komposisi', level: 'sedang', asli: true, src: SRC.pas + ' no. 6',
    q: R`Titik $K(5, -1)$ dirotasikan terhadap $O(0, 0)$ sejauh $90^\circ$ searah jarum jam, kemudian ditranslasikan oleh $T = ${V(-3, 4)}$. Koordinat bayangan akhir titik $K$ adalah ...`,
    opts: [p(-4, -1), p(-2, -1), p(2, 9), p(-4, 9), p(-2, 9)], ans: 'A',
    why: { E: R`Rotasinya dianggap berlawanan arah jarum jam: $(1, 5) + (-3, 4) = (-2, 9)$.`, B: 'Urutan terbalik: translasi dulu baru rotasi.' },
    steps: [R`Rotasi $-90^\circ$: $(y, -x) = (-1, -5)$`, R`Translasi: $(-1 - 3,\; -5 + 4) = (-4, -1)$`], tips: 'Kerjakan sesuai urutan yang disebut soal.', trap: 'Arah rotasi “searah jarum jam” = −90°.',
    diagram: [{ type: 'flow', nodes: ['K(5, −1)', "K'(−1, −5)", "K''(−4, −1)"], edges: ['Rotasi −90° pusat O', 'Translasi (−3, 4)'] }, { points: [{ x: 5, y: -1, label: 'K(5, −1)', role: 'src' }, { x: -1, y: -5, label: "K'(−1, −5)", role: 'img', pos: 'se' }, { x: -4, y: -1, label: "K''(−4, −1)", role: 'img2', pos: 'nw' }, { x: 0, y: 0, role: 'ctr' }], arrows: [{ from: [5, -1], to: [-1, -5], curve: true }, { from: [-1, -5], to: [-4, -1] }] }]
  });
  add({
    id: 'tk-v0', sub: 't-komposisi', level: 'mudah', asli: false,
    q: R`Titik $A(1, 1)$ ditranslasi oleh $T_1 = ${V(2, 3)}$, kemudian dilanjutkan translasi $T_2 = ${V(-1, 4)}$. Bayangan akhir titik $A$ adalah ...`,
    opts: [p(2, 8), p(0, -6), p(3, 4), p(0, 5), p(1, 7)], ans: 'A',
    why: { B: 'Kedua vektor dikurangkan; translasi selalu ditambahkan.', C: R`Itu hasil $T_1$ saja.`, D: R`Itu hasil $T_2$ saja.`, E: R`Itu jumlah vektor $T_1 + T_2$, belum ditambahkan ke titik $A$.` },
    steps: [R`$T_2\circ T_1 = ${V('2 + (-1)', '3 + 4')} = ${V(1, 7)}$`, R`$A'' = (1 + 1,\; 1 + 7) = (2, 8)$`],
    tips: 'Dua translasi berturut-turut = satu translasi dengan vektor dijumlahkan.', trap: 'Lupa menambahkan vektor gabungan ke titik asal.',
    diagram: { type: 'flow', nodes: ['A(1, 1)', "A'(3, 4)", "A''(2, 8)"], edges: ['T₁: Translasi (2, 3)', 'T₂: Translasi (−1, 4)'] }
  });
  add({
    id: 'tk-v1', sub: 't-komposisi', level: 'sedang', asli: false,
    q: R`Titik $P(3, 1)$ dicerminkan terhadap sumbu X, kemudian dirotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$. Bayangan akhirnya adalah ...`,
    opts: [p(1, 3), p(-1, -3), p(-1, 3), p(1, -3), p(3, -1)], ans: 'A',
    why: { B: 'Urutan transformasi terbalik (rotasi dulu).', E: 'Itu hasil refleksi saja.' },
    steps: [R`Refleksi sumbu X: $(3, -1)$`, R`Rotasi $90^\circ$: $(-y, x) = (1, 3)$`], tips: 'Kerjakan bertahap dan tulis titik antara.', trap: 'Urutan komposisi.',
    diagram: { type: 'flow', nodes: ['P(3, 1)', "P'(3, −1)", "P''(1, 3)"], edges: ['T₁: Refleksi sumbu X', 'T₂: Rotasi 90°'] }
  });
  add({
    id: 'tk-v2', sub: 't-komposisi', level: 'sedang', asli: false,
    q: R`Matriks tunggal yang mewakili refleksi terhadap sumbu Y dilanjutkan rotasi $90^\circ$ (pusat $O$) adalah ...`,
    opts: [m([[0, -1], [-1, 0]]), m([[0, 1], [1, 0]]), m([[0, 1], [-1, 0]]), m([[1, 0], [0, -1]]), m([[-1, 0], [0, -1]])], ans: 'A',
    why: { B: R`Itu $M_1M_2$ (urutan terbalik). Yang benar $M = M_2M_1$.` },
    steps: [R`$M_1 = ${M([[-1, 0], [0, 1]])}$ (refleksi sumbu Y), $M_2 = ${M([[0, -1], [1, 0]])}$ (rotasi $90^\circ$)`, R`$M = M_2M_1 = ${M([[0, -1], [1, 0]])}${M([[-1, 0], [0, 1]])} = ${M([[0, -1], [-1, 0]])}$`, R`Hasilnya sama dengan refleksi terhadap $y = -x$.`],
    tips: 'Matriks yang dikerjakan terakhir ditulis paling kiri.', trap: 'Mengalikan M₁M₂.'
  });
  add({
    id: 'tk-v3', sub: 't-komposisi', level: 'sedang', asli: false,
    q: R`Titik $A(1, -2)$ ditranslasi oleh $${V(3, 4)}$ lalu didilatasi $[O, 2]$. Bayangan akhirnya adalah ...`,
    opts: [p(8, 4), p(5, 0), p(4, 2), p(2, -4), p(8, 2)], ans: 'A',
    why: { B: 'Urutan terbalik (dilatasi dulu, lalu translasi).', C: 'Itu hasil translasi saja.', D: 'Itu hasil dilatasi saja.' },
    steps: [R`Translasi: $(4, 2)$`, R`Dilatasi $[O, 2]$: $(8, 4)$`], tips: 'Translasi dan dilatasi tidak komutatif — urutan penting.', trap: 'Urutan.'
  });
  add({
    id: 'tk-v4', sub: 't-komposisi', level: 'hots', asli: false,
    q: R`Garis $2x + y - 4 = 0$ dicerminkan terhadap garis $y = x$, kemudian ditranslasi oleh $${V(1, -2)}$. Persamaan bayangannya adalah ...`,
    opts: [R`$x + 2y - 1 = 0$`, R`$x + 2y - 4 = 0$`, R`$x + 2y - 7 = 0$`, R`$2x + y - 1 = 0$`, R`$x - 2y - 1 = 0$`], ans: 'A',
    why: { B: 'Urutan terbalik (translasi dulu).', C: R`Arah translasi terbalik: gunakan $x - 1$ dan $y + 2$.` },
    steps: [R`Refleksi $y = x$: $x + 2y - 4 = 0$`, R`Translasi: $(x - 1) + 2(y + 2) - 4 = 0 \Rightarrow x + 2y - 1 = 0$`, R`Cek titik $(2, 0) \to (0, 2) \to (1, 0)$: $1 + 0 - 1 = 0$ ✓`],
    tips: 'Lacak satu titik sampai akhir untuk mengecek jawaban.', trap: 'Arah substitusi translasi.'
  });
  add({
    id: 'tk-v5', sub: 't-komposisi', level: 'hots', asli: false,
    q: R`Diketahui $T_1$ refleksi terhadap $y = x$ dan $T_2$ refleksi terhadap sumbu X. Bayangan $P(2, 5)$ oleh $T_2\circ T_1$ adalah ...`,
    opts: [p(5, -2), p(-5, 2), p(-5, -2), p(2, -5), p(5, 2)], ans: 'A',
    why: { B: R`Itu $T_1\circ T_2$ (urutan terbalik).`, D: R`Hanya $T_2$.`, E: R`Hanya $T_1$.` },
    steps: [R`$T_1$: $(5, 2)$`, R`$T_2$: $(5, -2)$`, R`Setara rotasi $-90^\circ$ karena dua cermin berpotongan membentuk $45^\circ$.`],
    tips: '“T₂ ∘ T₁” dibaca dari kanan: T₁ dulu.', trap: 'Mengerjakan T₂ dulu.',
    diagram: { type: 'flow', title: 'T₂ ∘ T₁', nodes: ['P(2, 5)', "P'(5, 2)", "P''(5, −2)"], edges: ['T₁: Refleksi y = x', 'T₂: Refleksi sumbu X'] }
  });

  /* ----- normalisasi: huruf → indeks, isi bab ----- */
  const L = 'ABCDE';
  Q.forEach(q => {
    q.bab = SUB[q.sub].bab;
    q.ans = L.indexOf(q.ans);
    const w = {};
    Object.keys(q.why || {}).forEach(k => { if (L.indexOf(k) !== q.ans) w[L.indexOf(k)] = q.why[k]; });
    q.why = w;
    delete q.dropWhyKey;
  });

  window.BANK = Q;
  window.SUBMATERI = SUB;
})();
