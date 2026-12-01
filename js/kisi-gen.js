/* =========================================================================
   kisi-gen.js — Generator soal acak PER NOMOR KISI-KISI (1–30).
   Setiap fungsi membuat soal baru dengan tipe & tingkat kesukaran yang sama
   dengan indikator kisi-kisi, lengkap dengan 4 pengecoh + pembahasan.
   Bergantung pada: util.js, generator.js (Gen.H), kisi-kisi.js (KISI).
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const { M, V, pt, rnd, rndNZ, pick, shuffle, frac } = U;
  const P = U.paren;
  const H = window.Gen.H;
  const { finalize, optM, optN, optP, optL, optV, fillM, fillP, fillN, footO, rmat, unimod, z, ROT, RULE, LT, GEN_EL, GEN_PT, GEN_N } = H;
  const KISI = window.KISI || [];
  const BYNO = {};
  KISI.forEach(k => { BYNO[k.no] = k; });

  const sg = (n) => (n < 0 ? '-' : '+');
  const ab = Math.abs;
  const cf = (n) => (n === 1 ? '' : n === -1 ? '-' : String(n)); // koefisien di depan kurung/variabel
  const txt = U.ptTxt;
  const mk = (no, o) => {
    const k = BYNO[no];
    const q = finalize(Object.assign({ kind: 'kisi' + no, bab: k.bab, level: k.level, subLabel: 'Kisi no. ' + no + ' · ' + k.short }, o));
    q.kisi = no; q.kisiGen = true;
    return q;
  };
  const optS = (t, key, why) => ({ t, k: 'S' + key, why });
  const TG = [
    { lab: 'a + b', f: (a, b) => a + b, s: (a, b) => `${a} + ${P(b)}` },
    { lab: 'a - b', f: (a, b) => a - b, s: (a, b) => `${a} - ${P(b)}` },
    { lab: '2a + b', f: (a, b) => 2 * a + b, s: (a, b) => R`2\cdot ${P(a)} + ${P(b)}` },
    { lab: 'ab', f: (a, b) => a * b, s: (a, b) => R`${P(a)}\cdot ${P(b)}` }
  ];
  const FWD = { X: (x, y) => [x, -y], Y: (x, y) => [-x, y], O: (x, y) => [-x, -y], YX: (x, y) => [y, x], YNX: (x, y) => [-y, -x], R90: (x, y) => [-y, x], R270: (x, y) => [y, -x] };
  const MIRROR = { X: { a: 0, b: 1, c: 0, label: 'sumbu X' }, Y: { a: 1, b: 0, c: 0, label: 'sumbu Y' }, YX: { a: 1, b: -1, c: 0, label: 'y = x' }, YNX: { a: 1, b: 1, c: 0, label: 'y = −x' } };
  /** titik bulat pada garis ax+by+c=0 (untuk langkah "cek") */
  function intPoint(a, b, c) {
    for (const x of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) {
      if (b !== 0 && (-c - a * x) % b === 0) return [x, z((-c - a * x) / b)];
    }
    return null;
  }
  const onLine = (l, p) => l[0] * p[0] + l[1] * p[1] + l[2] === 0;

  const G = {};

  /* ---------------- 1. Translasi titik (Mudah) ---------------- */
  G[1] = () => {
    const x = rnd(-7, 7), y = rnd(-7, 7), a = rndNZ(-6, 6), b = rndNZ(-6, 6);
    const X = x + a, Y = y + b;
    const tTex = Math.random() < 0.5 ? R`T(${a}, ${b})` : R`T = ${V(a, b)}`;
    return mk(1, {
      q: R`Bayangan titik $A${pt(x, y)}$ oleh translasi $${tTex}$ adalah ...`,
      ans: optP(X, Y),
      ds: [optP(x - a, y - b, 'Vektor translasi dikurangkan; seharusnya ditambahkan.'), optP(x + b, y + a, 'Komponen vektor tertukar: komponen pertama untuk x, kedua untuk y.'), optP(x + a, y - b, 'Salah tanda pada komponen y.'), optP(x - a, y + b, 'Salah tanda pada komponen x.')],
      fill: fillP(X, Y),
      steps: [R`Translasi: $(x, y)\mapsto(x + a,\; y + b)$`, R`$A' = (${x} + ${P(a)},\; ${y} + ${P(b)}) = ${pt(X, Y)}$`],
      tips: 'Bayangan translasi = titik asal + vektor translasi.',
      trap: 'Salah tanda saat menjumlahkan bilangan negatif, atau menukar urutan komponen.',
      diagram: { points: [{ x, y, label: 'A' + txt(x, y), role: 'src', pos: 'sw' }, { x: X, y: Y, label: "A'" + txt(X, Y), role: 'img' }], arrows: [{ from: [x, y], to: [X, Y] }] }
    });
  };

  /* ---------------- 2. Variabel translasi (Sedang) ---------------- */
  G[2] = () => {
    const x0 = rnd(-6, 6), y0 = rnd(-6, 6), a = rndNZ(-6, 6), k = rndNZ(-6, 6);
    const X = x0 + a, b = y0 + k;
    const tg = pick(TG), v = tg.f(a, b);
    return mk(2, {
      q: R`Titik $A${pt(x0, y0)}$ ditranslasikan oleh $T = ${V('a', k)}$ sehingga bayangannya $A'${pt(X, 'b')}$. Nilai $${tg.lab}$ adalah ...`,
      ans: optN(v),
      ds: [
        optN(tg.f(-a, b), R`Nilai $a$ terbalik tanda. $a$ = bayangan − asal $= ${X} - ${P(x0)} = ${a}$.`),
        optN(tg.f(a, y0 - k), R`Salah tanda saat menghitung $b$: $b = ${y0} + ${P(k)} = ${b}$.`),
        optN(tg.f(-a, y0 - k), 'Kedua komponen dihitung dengan arah terbalik.'),
        optN(-v, 'Tanda hasil akhir terbalik.')
      ],
      fill: fillN(v),
      steps: [R`Komponen $x$: $${x0} + a = ${X} \Rightarrow a = ${a}$`, R`Komponen $y$: $${y0} + ${P(k)} = b \Rightarrow b = ${b}$`, R`$${tg.lab} = ${tg.s(a, b)} = ${v}$`],
      tips: 'Tulis satu persamaan per koordinat, lalu selesaikan.',
      trap: 'Membalik urutan pengurangan saat mencari komponen translasi.'
    });
  };

  /* ---------------- 3. Vektor translasi (Mudah) ---------------- */
  G[3] = () => {
    const x = rnd(-6, 6), y = rnd(-6, 6), a = rndNZ(-6, 6), b = rndNZ(-6, 6);
    const X = x + a, Y = y + b;
    if (Math.random() < 0.6) {
      return mk(3, {
        q: R`Titik $A${pt(x, y)}$ digeser oleh translasi $T$ sehingga menjadi $A'${pt(X, Y)}$. Translasi $T$ adalah ...`,
        ans: optV(a, b),
        ds: [optV(-a, -b, R`Itu $A - A'$. Yang benar $T = A' - A$.`), optV(X + x, Y + y, 'Koordinat dijumlahkan; seharusnya dikurangkan.'), optV(b, a, 'Komponen tertukar.'), optV(a, -b, 'Salah tanda pada komponen kedua.')],
        fill: () => optV(a + rndNZ(-2, 2), b, GEN_PT),
        steps: [R`$T = A' - A = ${V(`${X} - ${P(x)}`, `${Y} - ${P(y)}`)} = ${V(a, b)}$`],
        tips: 'Vektor translasi = ujung (bayangan) − pangkal (asal).',
        trap: 'Urutan pengurangan terbalik.'
      });
    }
    const bx = rnd(-6, 6), by = rnd(-6, 6);
    return mk(3, {
      q: R`Suatu translasi memetakan $A${pt(x, y)}$ ke $A'${pt(X, Y)}$. Bayangan titik $B${pt(bx, by)}$ oleh translasi yang sama adalah ...`,
      ans: optP(bx + a, by + b),
      ds: [optP(bx - a, by - b, 'Vektor translasi dikurangkan dari B.'), optP(a, b, R`Itu vektor $T$-nya, belum ditambahkan ke $B$.`), optP(bx + b, by + a, 'Komponen vektor tertukar.'), optP(bx + X, by + Y, R`Kamu menambahkan koordinat $A'$, bukan vektor $T$.`)],
      fill: fillP(bx + a, by + b),
      steps: [R`$T = A' - A = ${V(a, b)}$`, R`$B' = (${bx} + ${P(a)},\; ${by} + ${P(b)}) = ${pt(bx + a, by + b)}$`],
      tips: 'Cari T dari pasangan titik pertama, lalu terapkan ke titik kedua.',
      trap: 'Berhenti setelah menemukan T.'
    });
  };

  /* ---------------- 4. Translasi garis (Sedang) ---------------- */
  G[4] = () => {
    const h = rndNZ(-5, 5), k = rndNZ(-5, 5);
    if (Math.random() < 0.5) {
      const m = rndNZ(-4, 4), n = rnd(-8, 8);
      const n2 = n - m * h + k;
      const yl = (mm, nn) => '$y = ' + U.lin([[mm, 'x'], [nn, '']]) + '$';
      const o = (mm, nn, why) => ({ t: yl(mm, nn), k: 'Y' + mm + ',' + nn, why });
      return mk(4, {
        q: R`Bayangan garis $y = ${U.lin([[m, 'x'], [n, '']])}$ oleh translasi $T = ${V(h, k)}$ adalah ...`,
        ans: o(m, n2),
        ds: [o(m, n + m * h - k, R`Arah substitusi terbalik: gunakan $x - h$ dan $y - k$, bukan $x + h$ dan $y + k$.`), o(m, n + k, 'Pergeseran horizontal terlupa.'), o(m, n - m * h, 'Pergeseran vertikal terlupa.'), o(-m, n2, 'Translasi tidak mengubah gradien garis.'), o(m, n - m * h - k, 'Salah tanda pada pergeseran vertikal.')],
        fill: () => o(m, n2 + rndNZ(-4, 4), GEN_N),
        steps: [
          R`$x' = x ${sg(h)} ${ab(h)},\; y' = y ${sg(k)} ${ab(k)} \Rightarrow x = x' ${sg(-h)} ${ab(h)},\; y = y' ${sg(-k)} ${ab(k)}$`,
          R`$y' ${sg(-k)} ${ab(k)} = ${cf(m)}\left(x' ${sg(-h)} ${ab(h)}\right) ${sg(n)} ${ab(n)}$`,
          R`Sederhanakan: $y = ${U.lin([[m, 'x'], [n2, '']])}$`
        ],
        tips: R`Gradien tetap. Konstanta baru $= n - m\cdot h + k = ${n} - ${P(m * h)} + ${P(k)} = ${n2}$.`,
        trap: R`Mensubstitusikan $x + h$ (arah maju), padahal yang benar $x - h$.`
      });
    }
    let a, b, c; do { a = rnd(1, 5); b = rndNZ(-5, 5); c = rnd(-9, 9); } while (U.gcd(a, b) !== 1);
    const c2 = c - a * h - b * k;
    const [fx, fy] = footO(a, b, c);
    return mk(4, {
      q: R`Persamaan bayangan garis $${U.line(a, b, c, false)}$ oleh translasi $T = ${V(h, k)}$ adalah ...`,
      ans: optL(a, b, c2),
      ds: [optL(a, b, c + a * h + b * k, 'Arah substitusi terbalik.'), optL(a, b, c - a * h + b * k, 'Salah tanda pada substitusi y.'), optL(a, b, c + a * h - b * k, 'Salah tanda pada substitusi x.'), optL(a, b, c - a * k - b * h, 'Komponen translasi tertukar.'), optL(a, b, c, 'Translasi mengubah konstanta garis.')],
      fill: () => optL(a, b, c2 + rndNZ(-4, 4), 'Konstanta salah hitung.'),
      steps: [
        R`$x = x' ${sg(-h)} ${ab(h)},\; y = y' ${sg(-k)} ${ab(k)}$`,
        R`Substitusi: $${a}\left(x' - ${P(h)}\right) + ${P(b)}\left(y' - ${P(k)}\right) + ${P(c)} = 0$`,
        R`Hasil: $${U.line(a, b, c2)}$`,
        R`Cara cepat: $c - ah - bk = ${c} - ${P(a * h)} - ${P(b * k)} = ${c2}$`
      ],
      tips: 'Rumus cepat: px + qy + r = 0 oleh T(a, b) → px + qy + (r − pa − qb) = 0.',
      trap: 'Salah tanda saat menjabarkan perkalian dengan bilangan negatif.',
      diagram: { lines: [{ a, b, c, role: 'src', label: U.txt(U.line(a, b, c, false)) }, { a, b, c: c2, role: 'img', label: U.txt(U.line(a, b, c2, false)) }], arrows: [{ from: [fx, fy], to: [fx + h, fy + k] }], extra: [[fx, fy], [fx + h, fy + k]] }
    });
  };

  /* ---------------- 5. Komposisi dua translasi garis (Sukar) ---------------- */
  G[5] = () => {
    let a, b, c; do { a = rnd(1, 4); b = rndNZ(-4, 4); c = rnd(-8, 8); } while (U.gcd(a, b) !== 1);
    let h1, k1, h2, k2, Ht, Kt;
    do { h1 = rndNZ(-4, 4); k1 = rndNZ(-4, 4); h2 = rndNZ(-4, 4); k2 = rndNZ(-4, 4); Ht = h1 + h2; Kt = k1 + k2; } while (Ht === 0 && Kt === 0);
    const cT = c - a * Ht - b * Kt;
    const pt0 = intPoint(a, b, c);
    const steps = [
      R`Gabungkan translasi: $T = T_1 + T_2 = ${V(`${h1} + ${P(h2)}`, `${k1} + ${P(k2)}`)} = ${V(Ht, Kt)}$`,
      R`$x = x' ${sg(-Ht)} ${ab(Ht)},\; y = y' ${sg(-Kt)} ${ab(Kt)}$`,
      R`Substitusi: $${a}\left(x' - ${P(Ht)}\right) + ${P(b)}\left(y' - ${P(Kt)}\right) + ${P(c)} = 0 \Rightarrow ${U.line(a, b, cT)}$`
    ];
    if (pt0) steps.push(R`Cek: titik $${pt(pt0[0], pt0[1])}$ pada garis asal → $${pt(pt0[0] + Ht, pt0[1] + Kt)}$ memenuhi garis bayangan ✓`);
    return mk(5, {
      q: R`Garis $${U.line(a, b, c, false)}$ ditranslasikan oleh $T_1 = ${V(h1, k1)}$ dilanjutkan $T_2 = ${V(h2, k2)}$. Persamaan bayangannya adalah ...`,
      ans: optL(a, b, cT),
      ds: [optL(a, b, c + a * Ht + b * Kt, 'Arah substitusi terbalik.'), optL(a, b, c - a * h1 - b * k1, R`Hanya $T_1$ yang dikerjakan.`), optL(a, b, c - a * h2 - b * k2, R`Hanya $T_2$ yang dikerjakan.`), optL(a, b, c - a * (h1 - h2) - b * (k1 - k2), 'Vektor translasi dikurangkan; seharusnya dijumlahkan.'), optL(a, b, c, 'Garis dianggap tidak berubah.')],
      fill: () => optL(a, b, cT + rndNZ(-4, 4), 'Konstanta salah hitung.'),
      steps,
      tips: 'Dua translasi berurutan = satu translasi dengan vektor dijumlahkan. Substitusi sekali saja.',
      trap: 'Hanya mengerjakan salah satu translasi.'
    });
  };

  /* ---------------- 6. Refleksi x = h (Mudah) ---------------- */
  G[6] = () => {
    let x, y, h; do { x = rnd(-6, 7); y = rndNZ(-6, 6); h = rndNZ(-4, 4); } while (x === h);
    const X = 2 * h - x;
    return mk(6, {
      q: R`Bayangan titik $A${pt(x, y)}$ oleh pencerminan terhadap garis $x = ${h}$ adalah ...`,
      ans: optP(X, y),
      ds: [optP(2 * h + x, y, R`Rumusnya $x' = 2h - x$, bukan $2h + x$.`), optP(x, 2 * h - y, R`Itu pencerminan terhadap garis $y = ${h}$.`), optP(-x, y, 'Itu pencerminan terhadap sumbu Y.'), optP(h - x, y, R`Jarak ke cermin belum dikali 2.`)],
      fill: fillP(X, y),
      steps: [R`Refleksi $x = h$: $(x, y)\mapsto(2h - x,\; y)$`, R`$x' = 2(${h}) - ${P(x)} = ${X}$, $y' = ${y}$ → $A'${pt(X, y)}$`],
      tips: 'Koordinat y tetap; titik tengah A dan A′ terletak pada cermin.',
      trap: 'Memakai 2h + x atau ikut mengubah koordinat y.',
      diagram: { lines: [{ a: 1, b: 0, c: -h, role: 'mirror', label: 'x = ' + U.txt(h) }], points: [{ x, y, label: 'A' + txt(x, y), role: 'src' }, { x: X, y, label: "A'" + txt(X, y), role: 'img', pos: 'nw' }], segs: [{ from: [x, y], to: [X, y] }] }
    });
  };

  /* ---------------- 7. Refleksi y = k (Sedang) ---------------- */
  G[7] = () => {
    let a, b, k; do { a = rndNZ(-6, 6); b = rndNZ(-6, 6); k = rndNZ(-4, 4); } while (b === k);
    const Y = 2 * k - b;
    const tg = pick(TG), v = tg.f(a, b);
    return mk(7, {
      q: R`Titik $P(a, b)$ dicerminkan terhadap garis $y = ${k}$ menghasilkan $P'${pt(a, Y)}$. Nilai $${tg.lab}$ adalah ...`,
      ans: optN(v),
      ds: [
        optN(tg.f(a, Y), R`$b$ dianggap sama dengan $${Y}$ (koordinat $y$ tidak berubah). Refleksi $y = k$ justru mengubah koordinat $y$.`),
        optN(tg.f(a, -b), R`Urutan pengurangan terbalik. $b = 2k - y' = ${2 * k} - ${P(Y)} = ${b}$.`),
        optN(tg.f(a, 2 * k + Y), R`Rumus salah: $b = 2k + y'$.`),
        optN(tg.f(-a, b), 'Koordinat x tidak berubah pada refleksi y = k.')
      ],
      fill: fillN(v),
      steps: [R`Refleksi $y = k$: $(x, y)\mapsto(x,\; 2k - y)$`, R`$a = ${a}$; $\;2(${k}) - b = ${Y} \Rightarrow b = ${b}$`, R`$${tg.lab} = ${tg.s(a, b)} = ${v}$`],
      tips: R`Titik tengah $P$ dan $P'$ ada di cermin: $\tfrac{b + (${Y})}{2} = ${k}$.`,
      trap: 'Mengubah koordinat x, padahal yang berubah hanya y.'
    });
  };

  /* ---------------- 8, 9, 11. Bayangan garis (refleksi/rotasi) ---------------- */
  const WHY_LT = { X: 'pencerminan terhadap sumbu X', Y: 'pencerminan terhadap sumbu Y', O: 'pencerminan terhadap titik O (= rotasi 180°)', YX: 'pencerminan terhadap y = x', YNX: 'pencerminan terhadap y = −x', R90: 'rotasi 90° berlawanan arah jarum jam', R270: 'rotasi 90° searah jarum jam' };
  function lineLT(no, key, others) {
    const yForm = Math.random() < 0.45;
    let a, b, c;
    if (yForm) { a = rndNZ(-4, 4); c = rndNZ(-8, 8); b = -1; }
    else { do { a = rnd(1, 5); b = rndNZ(-5, 5); c = rndNZ(-9, 9); } while (U.gcd(a, b) !== 1 || ab(a) === ab(b)); }
    const T = LT[key];
    const img = T.f(a, b, c);
    const ds = others.map(k2 => {
      const [u, v, w] = LT[k2].f(a, b, c);
      let why = R`Itu bayangan oleh ${WHY_LT[k2]}.`;
      if ((key === 'R90' && k2 === 'R270') || (key === 'R270' && k2 === 'R90')) why = R`Arah rotasi tertukar, atau kamu mensubstitusikan rumus maju. Gunakan $x, y$ yang dinyatakan dalam $x', y'$.`;
      return optL(u, v, w, why);
    });
    ds.push(optL(a, b, c, 'Garisnya berubah oleh transformasi ini.'));
    const orig = yForm ? 'y = ' + U.lin([[a, 'x'], [c, '']]) : U.line(a, b, c, false);
    const coef = (n, first) => first ? (n === 1 ? '' : n === -1 ? '-' : String(n)) : (n < 0 ? ' - ' : ' + ') + (ab(n) === 1 ? '' : ab(n));
    const subExpr = coef(a, true) + T.xs + coef(b, false) + T.ys + (c < 0 ? ' - ' : ' + ') + ab(c) + ' = 0';
    const steps = [];
    if (yForm) steps.push(R`Bentuk umum garis: $${U.line(a, b, c, false)}$`);
    steps.push(R`Nyatakan $x, y$ dalam $x', y'$: $${T.sub}$`);
    steps.push(R`Substitusi: $${subExpr}$`);
    steps.push(R`Sederhanakan (tanda aksen dihilangkan): $${U.line(img[0], img[1], img[2])}$`);
    const p0 = intPoint(a, b, c);
    if (p0) { const q0 = FWD[key](p0[0], p0[1]).map(z); if (onLine(img, q0)) steps.push(R`Cek: $${pt(p0[0], p0[1])}$ pada garis asal → $${pt(q0[0], q0[1])}$ memenuhi garis bayangan ✓`); }
    const lines = [{ a, b, c, role: 'src', label: U.txt(U.line(a, b, c, false)) }, { a: img[0], b: img[1], c: img[2], role: 'img', label: U.txt(U.line(img[0], img[1], img[2])) }];
    if (MIRROR[key]) lines.unshift(Object.assign({ role: 'mirror' }, MIRROR[key]));
    return mk(no, {
      q: R`Bayangan garis $${orig}$ oleh ${T.name} adalah ...`,
      ans: optL(img[0], img[1], img[2]), ds,
      fill: () => optL(img[0], img[1], img[2] + rndNZ(-4, 4), 'Konstanta salah hitung.'),
      steps,
      tips: 'Ambil satu titik pada garis asal, transformasikan, lalu cek ke opsi — cara cepat memastikan jawaban.',
      trap: 'Memasukkan rumus maju (bayangan titik) langsung ke persamaan garis.',
      diagram: { lines, points: [{ x: 0, y: 0, role: 'ctr' }], extra: [footO(a, b, c), footO(img[0], img[1], img[2])] }
    });
  }
  G[8] = () => lineLT(8, 'Y', ['X', 'O', 'YX']);
  G[9] = () => lineLT(9, 'YX', ['YNX', 'X', 'Y', 'O']);
  G[11] = () => (Math.random() < 0.5 ? lineLT(11, 'R90', ['R270', 'O', 'YX']) : lineLT(11, 'R270', ['R90', 'O', 'YNX']));

  /* ---------------- 10. Rotasi 180° titik (Mudah) ---------------- */
  G[10] = () => {
    let x, y; do { x = rndNZ(-8, 8); y = rndNZ(-8, 8); } while (ab(x) === ab(y));
    return mk(10, {
      q: R`Bayangan titik $A${pt(x, y)}$ oleh rotasi $180^\circ$ dengan pusat $O(0, 0)$ adalah ...`,
      ans: optP(-x, -y),
      ds: [optP(-y, x, R`Itu rotasi $90^\circ$.`), optP(y, -x, R`Itu rotasi $270^\circ$ ($-90^\circ$).`), optP(x, -y, 'Itu refleksi sumbu X.'), optP(-x, y, 'Itu refleksi sumbu Y.')],
      fill: fillP(-x, -y),
      steps: [R`Rotasi $180^\circ$: $(x, y)\mapsto(-x, -y)$`, R`$A' = ${pt(z(-x), z(-y))}$`],
      tips: 'Rotasi 180° = kedua koordinat berganti tanda (arah putar tidak berpengaruh).',
      trap: 'Menukar posisi koordinat (itu rotasi 90°).',
      diagram: { points: [{ x, y, label: 'A' + txt(x, y), role: 'src' }, { x: -x, y: -y, label: "A'" + txt(-x, -y), role: 'img', pos: 'sw' }, { x: 0, y: 0, role: 'ctr' }], segs: [{ from: [x, y], to: [-x, -y] }] }
    });
  };

  /* ---------------- 12. Dilatasi pusat O (Mudah) ---------------- */
  G[12] = () => {
    const [k, kt, d] = pick([[2, '2', 1], [3, '3', 1], [-2, '-2', 1], [-3, '-3', 1], [0.5, R`\tfrac12`, 2], [-0.5, R`-\tfrac12`, 2], [1 / 3, R`\tfrac13`, 3]]);
    const x = d * rndNZ(-5, 5), y = d * rndNZ(-5, 5);
    const X = z(Math.round(k * x)), Y = z(Math.round(k * y));
    const ds = [optP(-X, -Y, 'Tanda faktor skala diabaikan/terbalik.'), optP(X, y, 'Hanya koordinat x yang dikali k.'), optP(x, Y, 'Hanya koordinat y yang dikali k.')];
    if (d === 1) ds.push(optP(x + k, y + k, 'Koordinat ditambah k; seharusnya dikali k.'));
    else ds.push(optP(Math.round(x / k), Math.round(y / k), 'Koordinat dibagi k (memakai kebalikan faktor skala).'));
    return mk(12, {
      q: R`Bayangan titik $P${pt(x, y)}$ oleh dilatasi dengan pusat $O(0, 0)$ dan faktor skala $k = ${kt}$ adalah ...`,
      ans: optP(X, Y), ds, fill: fillP(X, Y),
      steps: [R`Dilatasi $[O, k]$: $(x, y)\mapsto(kx, ky)$`, R`$P' = \left(${kt}\cdot ${P(x)},\; ${kt}\cdot ${P(y)}\right) = ${pt(X, Y)}$`],
      tips: 'Kalikan kedua koordinat dengan k, termasuk tandanya.',
      trap: 'k negatif → bayangan di seberang pusat; jangan abaikan tandanya.'
    });
  };

  /* ---------------- 13. Pusat dilatasi (Sukar) ---------------- */
  G[13] = () => {
    let a, b, k, x, y, X, Y;
    do {
      a = rnd(-4, 4); b = rnd(-4, 4); k = pick([2, 3, -2, -1, 3]); x = rnd(-5, 5); y = rnd(-5, 5);
      X = a + k * (x - a); Y = b + k * (y - b);
    } while ((x === a && y === b) || x === a || y === b || ab(X) > 18 || ab(Y) > 18 || (a === 0 && b === 0));
    const askSum = Math.random() < 0.35;
    const steps = [
      R`Rumus: $x' = a + k(x - a)$ dan $y' = b + k(y - b)$`,
      R`$${X} = a + ${P(k)}(${x} - a) = ${U.lin([[k * x, ''], [1 - k, 'a']])} \Rightarrow a = ${a}$`,
      R`$${Y} = b + ${P(k)}(${y} - b) = ${U.lin([[k * y, ''], [1 - k, 'b']])} \Rightarrow b = ${b}$`,
      R`Cek: $${pt(a, b)} + ${P(k)}\cdot${pt(x - a, y - b)} = ${pt(X, Y)}$ ✓`
    ];
    if (askSum) steps.push(R`$a + b = ${a + b}$`);
    return mk(13, {
      q: R`Titik $B${pt(x, y)}$ didilatasi dengan faktor skala $k = ${k}$ terhadap pusat $P(a, b)$ sehingga bayangannya $B'${pt(X, Y)}$. ${askSum ? 'Nilai $a + b$ adalah ...' : 'Koordinat titik pusat $P$ adalah ...'}`,
      ans: askSum ? optN(a + b) : optP(a, b),
      ds: askSum
        ? [optN(-(a + b), 'Tanda kedua koordinat pusat terbalik.'), optN(a - b, 'Salah tanda pada b.'), optN(X - x + Y - y, R`Itu jumlah komponen $B' - B$, bukan pusat.`)]
        : [optP(-a, -b, 'Tanda kedua koordinat terbalik.'), optP(b, a, 'Koordinat tertukar.'), optP(X - x, Y - y, R`Itu $B' - B$, bukan pusat dilatasi.`), optP(a, -b, 'Salah tanda pada koordinat y.')],
      fill: askSum ? fillN(a + b) : fillP(a, b),
      steps,
      tips: R`Rumus cepat: $a = \dfrac{x' - kx}{1 - k}$ dan $b = \dfrac{y' - ky}{1 - k}$.`,
      trap: 'Salah tanda saat menjabarkan k(x − a).',
      diagram: { points: [{ x: a, y: b, label: 'P' + txt(a, b), role: 'ctr', pos: 'nw' }, { x, y, label: 'B' + txt(x, y), role: 'src' }, { x: X, y: Y, label: "B'" + txt(X, Y), role: 'img', pos: 'se' }], segs: [{ from: [a, b], to: [X, Y] }, { from: [a, b], to: [x, y] }] }
    });
  };

  /* ---------------- 14. Translasi lalu dilatasi pada garis (Sukar) ---------------- */
  G[14] = () => {
    let a, b, c, h, k, c1;
    const K = pick([2, 3, -2]);
    do { a = rnd(1, 4); b = rndNZ(-4, 4); c = rnd(-6, 6); h = rndNZ(-3, 3); k = rndNZ(-3, 3); c1 = c - a * h - b * k; } while (U.gcd(a, b) !== 1 || c1 === 0);
    const c2 = K * c1;
    const ds = [optL(a, b, K * c - a * h - b * k, 'Urutan terbalik (dilatasi dulu, baru translasi).'), optL(a, b, c1, 'Dilatasi belum dikerjakan.'), optL(a, b, K * c, 'Translasi belum dikerjakan.'), optL(a, b, -c2, 'Tanda konstanta salah.')];
    if (c1 % K === 0) ds.push(optL(a, b, c1 / K, R`Dilatasi dengan arah substitusi terbalik (konstanta dibagi $k$).`));
    return mk(14, {
      q: R`Garis $${U.line(a, b, c, false)}$ ditranslasikan oleh $T = ${V(h, k)}$, kemudian didilatasi $[O, ${K}]$. Persamaan bayangannya adalah ...`,
      ans: optL(a, b, c2), ds,
      fill: () => optL(a, b, c2 + rndNZ(-5, 5), 'Konstanta salah hitung.'),
      steps: [
        R`Translasi: $${a}\left(x - ${P(h)}\right) + ${P(b)}\left(y - ${P(k)}\right) + ${P(c)} = 0 \Rightarrow ${U.line(a, b, c1, false)}$`,
        R`Dilatasi $[O, ${K}]$: $x = \tfrac{x'}{${K}},\; y = \tfrac{y'}{${K}}$`,
        R`$${U.lin([[a, R`\tfrac{x}{${K}}`], [b, R`\tfrac{y}{${K}}`], [c1, '']])} = 0$ → kalikan $${K}$: $${U.line(a, b, c2, false)}$`
      ],
      tips: 'Dilatasi [O, k] pada garis px + qy + r = 0 → px + qy + kr = 0 (konstanta dikali k).',
      trap: 'Urutan komposisi: translasi dulu, baru dilatasi.'
    });
  };

  /* ---------------- 15. Komposisi dua matriks pada garis (Sukar) ---------------- */
  const UNI = [[[1, 0], [0, -1]], [[-1, 0], [0, 1]], [[0, 1], [1, 0]], [[0, -1], [-1, 0]], [[0, -1], [1, 0]], [[0, 1], [-1, 0]], [[1, 1], [0, 1]], [[1, 0], [1, 1]], [[2, 1], [1, 1]], [[1, 2], [0, 1]], [[1, 0], [2, 1]], [[1, -1], [0, 1]], [[3, 1], [2, 1]]];
  G[15] = () => {
    let M1, M2, Mc, Mr;
    do { M1 = pick(UNI); M2 = pick(UNI); Mc = U.mul(M2, M1); Mr = U.mul(M1, M2); } while (U.eqM(Mc, Mr) || Mc.flat().some(v => ab(v) > 6));
    let a, b, c; do { a = rnd(1, 4); b = rndNZ(-4, 4); c = rndNZ(-6, 6); } while (U.gcd(a, b) !== 1);
    const inv = (Mx) => { const d = U.det2(Mx); return U.scale(U.adj2(Mx), d); }; // det ±1
    const sub = (Mi) => [a * Mi[0][0] + b * Mi[1][0], a * Mi[0][1] + b * Mi[1][1], c];
    const Mi = U.clean(inv(Mc));
    const img = sub(Mi);
    const d = U.det2(Mc);
    const steps = [
      R`Komposisi "$M_1$ dilanjutkan $M_2$": $M = M_2M_1 = ${M(M2)}${M(M1)} = ${M(U.clean(Mc))}$, $\det M = ${d}$`,
      R`$M^{-1} = ${M(Mi)}$, sehingga $x = ${U.lin([[Mi[0][0], "x'"], [Mi[0][1], "y'"]])},\; y = ${U.lin([[Mi[1][0], "x'"], [Mi[1][1], "y'"]])}$`,
      R`Substitusi ke $${U.line(a, b, c, false)}$ dan sederhanakan: $${U.line(img[0], img[1], img[2])}$`
    ];
    const p0 = intPoint(a, b, c);
    if (p0) { const q0 = [Mc[0][0] * p0[0] + Mc[0][1] * p0[1], Mc[1][0] * p0[0] + Mc[1][1] * p0[1]]; if (onLine(img, q0)) steps.push(R`Cek: $${pt(p0[0], p0[1])} \to M${V(p0[0], p0[1])} = ${pt(q0[0], q0[1])}$ memenuhi garis bayangan ✓`); }
    const rev = sub(U.clean(inv(Mr))), fwd = sub(Mc), only1 = sub(U.clean(inv(M1)));
    return mk(15, {
      q: R`Garis $${U.line(a, b, c, false)}$ ditransformasikan oleh matriks $M_1 = ${M(M1)}$ dilanjutkan matriks $M_2 = ${M(M2)}$. Persamaan bayangannya adalah ...`,
      ans: optL(img[0], img[1], img[2]),
      ds: [optL(rev[0], rev[1], rev[2], R`Urutan perkalian terbalik ($M_1M_2$). Komposisi yang benar $M_2M_1$.`), optL(fwd[0], fwd[1], fwd[2], R`Kamu memakai $M$ untuk substitusi; untuk bayangan garis harus memakai $M^{-1}$.`), optL(only1[0], only1[1], only1[2], R`Hanya $M_1$ yang diterapkan.`), optL(a, b, c, 'Garis dianggap tidak berubah.')],
      fill: () => optL(img[0], img[1], img[2] + rndNZ(-4, 4), 'Konstanta salah hitung.'),
      steps,
      tips: 'Komposisi: M = M₂·M₁ (yang dikerjakan terakhir di kiri). Bayangan garis/kurva: nyatakan x, y dengan M⁻¹, lalu substitusi.',
      trap: 'Mengalikan M₁·M₂, atau memakai M (bukan M⁻¹) saat substitusi.'
    });
  };

  /* ---------------- 16 & 17. Rotasi 90° dan translasi ---------------- */
  function rotTrans(no, rotFirst) {
    let x, y; do { x = rndNZ(-6, 6); y = rndNZ(-6, 6); } while (ab(x) === ab(y));
    const h = rndNZ(-5, 5), k = rndNZ(-5, 5);
    const ccw = Math.random() < 0.6, eff = ccw ? 90 : 270, opp = ccw ? 270 : 90;
    const dirTxt = ccw ? 'berlawanan arah jarum jam' : 'searah jarum jam';
    let P1, P2, Rv, Op, flow;
    if (rotFirst) {
      P1 = ROT[eff](x, y).map(z); P2 = [P1[0] + h, P1[1] + k];
      const t = [x + h, y + k]; Rv = ROT[eff](t[0], t[1]).map(z);
      const o = ROT[opp](x, y); Op = [o[0] + h, o[1] + k];
      flow = { type: 'flow', nodes: ['P' + txt(x, y), "P'" + txt(P1[0], P1[1]), "P''" + txt(P2[0], P2[1])], edges: ['T₁: Rotasi ' + (ccw ? '90°' : '−90°') + ' pusat O', 'T₂: Translasi (' + U.txt(h) + ', ' + U.txt(k) + ')'] };
    } else {
      P1 = [x + h, y + k]; P2 = ROT[eff](P1[0], P1[1]).map(z);
      const r = ROT[eff](x, y); Rv = [r[0] + h, r[1] + k];
      Op = ROT[opp](P1[0], P1[1]).map(z);
      flow = { type: 'flow', nodes: ['P' + txt(x, y), "P'" + txt(P1[0], P1[1]), "P''" + txt(P2[0], P2[1])], edges: ['T₁: Translasi (' + U.txt(h) + ', ' + U.txt(k) + ')', 'T₂: Rotasi ' + (ccw ? '90°' : '−90°') + ' pusat O'] };
    }
    const rule = RULE[eff];
    const q = rotFirst
      ? R`Titik $P${pt(x, y)}$ dirotasi sejauh $90^\circ$ ${dirTxt} dengan pusat $O$, kemudian ditranslasi $T = ${V(h, k)}$. Bayangan akhirnya adalah ...`
      : R`Titik $P${pt(x, y)}$ ditranslasi oleh $T = ${V(h, k)}$, kemudian dirotasi sejauh $90^\circ$ ${dirTxt} dengan pusat $O$. Bayangan akhirnya adalah ...`;
    const steps = rotFirst
      ? [R`Rotasi ${ccw ? '$90^\\circ$' : '$-90^\\circ$'}: $${rule}$ → $P'${pt(P1[0], P1[1])}$`, R`Translasi: $(${P1[0]} + ${P(h)},\; ${P1[1]} + ${P(k)}) = ${pt(P2[0], P2[1])}$`]
      : [R`Translasi: $(${x} + ${P(h)},\; ${y} + ${P(k)}) = ${pt(P1[0], P1[1])}$`, R`Rotasi ${ccw ? '$90^\\circ$' : '$-90^\\circ$'}: $${rule}$ → $P''${pt(P2[0], P2[1])}$`];
    return mk(no, {
      q, ans: optP(P2[0], P2[1]),
      ds: [optP(Rv[0], Rv[1], 'Urutan transformasi terbalik.'), optP(Op[0], Op[1], `Arah rotasi terbalik (${ccw ? 'dipakai searah' : 'dipakai berlawanan arah'} jarum jam).`), optP(P1[0], P1[1], 'Baru transformasi pertama yang dikerjakan.'), optP(P2[1], P2[0], 'Koordinat akhir tertukar.')],
      fill: fillP(P2[0], P2[1]),
      steps,
      tips: rotFirst ? 'Rotasi dulu, catat P′, baru tambahkan vektor translasi.' : 'Translasi dulu, catat P′, baru putar.',
      trap: 'Urutan komposisi dan arah rotasi (searah jarum jam = −90° → (y, −x)).',
      diagram: flow
    });
  }
  G[16] = () => rotTrans(16, true);
  G[17] = () => rotTrans(17, false);

  /* ---------------- 18. Determinan 3×3 & invers (Sukar) ---------------- */
  const minor = (A, i, j) => { const r = A.filter((_, a) => a !== i).map(row => row.filter((_, b) => b !== j)); return U.det2(r); };
  G[18] = () => {
    if (Math.random() < 0.55) {
      let A, j, C, rest, x;
      for (let t = 0; t < 400; t++) {
        A = [0, 1, 2].map(() => [rnd(-2, 4), rnd(-2, 4), rnd(-2, 4)]);
        j = rnd(0, 2);
        const A0 = A.map(r => r.slice()); A0[0][j] = 0;
        C = (j % 2 === 0 ? 1 : -1) * minor(A, 0, j);
        rest = U.det3(A0);
        if (C !== 0 && rest % C === 0 && rest !== 0 && ab(rest / C) <= 9) { x = -rest / C; break; }
      }
      if (x == null) return G[18]();
      const show = A.map((r, i) => r.map((v, c) => (i === 0 && c === j ? 'x' : v)));
      const detTex = U.lin([[C, 'x'], [rest, '']]);
      return mk(18, {
        q: R`Matriks $${M(show)}$ <b>tidak</b> memiliki invers jika nilai $x$ = ...`,
        ans: optN(x),
        ds: [optN(-x, 'Salah tanda saat menyelesaikan persamaan det = 0.'), optS('Tidak ada nilai x (matriks selalu punya invers)', 'none', 'Determinannya linear dalam x, jadi pasti ada tepat satu nilai x yang membuat det = 0.'), optN(x + pick([1, -1]), GEN_N), optN(rest, R`Itu nilai $\det$ saat $x = 0$, bukan nilai $x$-nya.`)],
        fill: fillN(x),
        steps: [R`Tidak punya invers ⇔ $\det = 0$ (matriks singular).`, R`Ekspansi kofaktor baris 1 memberi $\det = ${detTex}$`, R`$${detTex} = 0 \Rightarrow x = ${x}$`],
        tips: 'Ekspansi sepanjang baris yang memuat x agar persamaannya langsung linear.',
        trap: 'Pola tanda kofaktor (+ − +) pada baris pertama.'
      });
    }
    const r3 = () => [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
    const nz = (v) => v.some(e => e !== 0);
    let row1; do { row1 = r3(); } while (!nz(row1));
    const kk = pick([2, -1, 3]);
    const s1 = [row1, row1.map(v => v * kk), r3()];
    let ra; do { ra = r3(); } while (!nz(ra));
    const s2 = shuffle([ra, [0, 0, 0], r3()]);
    let p1, p2; do { p1 = r3(); p2 = r3(); } while (!nz(p1) || !nz(p2));
    const s3 = [p1, p2, p1.map((v, i) => v + p2[i])];
    let c1; do { c1 = r3(); } while (!nz(c1));
    const kc = pick([2, -2, 3]);
    const s4 = U.T([c1, c1.map(v => v * kc), r3()]);
    let good; do { good = [r3(), r3(), r3()]; } while (U.det3(good) === 0);
    const dg = U.det3(good);
    return mk(18, {
      q: R`Di antara matriks berikut, yang <b>memiliki invers</b> adalah ...`,
      ans: { t: '$' + M(good) + '$', k: 'G' },
      ds: [
        { t: '$' + M(s1) + '$', k: 's1', why: `Baris 2 = ${kk} × baris 1, sehingga determinannya 0 (singular).` },
        { t: '$' + M(s2) + '$', k: 's2', why: 'Ada baris yang semua elemennya 0 → determinan 0.' },
        { t: '$' + M(s3) + '$', k: 's3', why: 'Baris 3 = baris 1 + baris 2 → determinan 0.' },
        { t: '$' + M(s4) + '$', k: 's4', why: `Kolom 2 = ${kc} × kolom 1 → determinan 0.` }
      ],
      fill: () => null,
      steps: [R`Matriks punya invers ⇔ $\det \neq 0$.`, R`Matriks pada kunci: $\det = ${dg} \neq 0$ ✓`, 'Opsi lain singular: ada baris nol, baris/kolom kelipatan, atau baris yang merupakan jumlah baris lain.'],
      tips: 'Sebelum menghitung Sarrus, cari dulu ciri singular yang terlihat langsung.',
      trap: 'Mengira matriks dengan angka besar pasti punya invers.'
    });
  };

  /* ---------------- 19. (A + 2B)² (Sedang) ---------------- */
  G[19] = () => {
    let A, B, S, S2;
    do { A = rmat(-2, 3); B = rmat(-2, 2); S = U.add(A, U.scale(B, 2)); S2 = U.mul(S, S); } while (S.flat().some(v => ab(v) > 5) || U.eqM(U.mul(A, B), U.mul(B, A)) || U.eqM(S2, S.map(r => r.map(v => v * v))));
    const A2 = U.mul(A, A), B2 = U.mul(B, B);
    return mk(19, {
      q: R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Hasil dari $(A + 2B)^2$ adalah ...`,
      ans: optM(S2),
      ds: [optM(S.map(r => r.map(v => v * v)), 'Setiap elemen dikuadratkan; seharusnya perkalian matriks (A + 2B)(A + 2B).'), optM(S, R`Itu $A + 2B$ yang belum dikuadratkan.`), optM(U.add(A2, U.scale(B2, 4)), R`Itu $A^2 + 4B^2$ — penjabaran aljabar biasa tidak berlaku untuk matriks.`), optM(U.add(U.add(A2, U.scale(U.mul(A, B), 4)), U.scale(B2, 4)), R`Itu $A^2 + 4AB + 4B^2$ — salah karena $AB \neq BA$.`)],
      fill: fillM(S2),
      steps: [R`$A + 2B = ${M(A)} + ${M(U.scale(B, 2))} = ${M(S)}$`, R`$(A + 2B)^2 = ${M(S)}${M(S)} = ${M(U.clean(S2))}$`],
      tips: 'Sederhanakan isi kurung menjadi satu matriks dulu, baru kalikan dengan dirinya sendiri.',
      trap: R`Mengkuadratkan tiap elemen, atau menjabarkan seperti $(a + 2b)^2$.`
    });
  };

  /* ---------------- 20. XA = B (Sukar) ---------------- */
  G[20] = () => {
    let A, X, B;
    do { A = unimod(); X = rmat(-3, 4); B = U.mul(X, A); } while (B.flat().some(v => ab(v) > 20) || U.eqM(X, U.T(X)));
    const d = U.det2(A), Ai = U.clean(U.scale(U.adj2(A), d));
    const wrong = U.mul(Ai, B);
    const common = [R`$XA = B \Rightarrow X = BA^{-1}$ (invers dikalikan dari kanan)`, R`$\det A = ${d}$, $A^{-1} = ${M(Ai)}$`, R`$X = BA^{-1} = ${M(B)}${M(Ai)} = ${M(X)}$`];
    const mode = pick(['full', 'full', 'elem', 'sum']);
    const q0 = R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$.`;
    if (mode === 'full') {
      return mk(20, {
        q: q0 + R` Matriks $X$ yang memenuhi $XA = B$ adalah ...`,
        ans: optM(X),
        ds: [optM(wrong, R`Itu $A^{-1}B$. Karena $X$ di kiri $A$, $X = BA^{-1}$.`), optM(U.scale(X, -1), R`Tanda invers salah (periksa $\det A = ${d}$).`), optM(U.T(X), 'Itu transpos jawaban.'), optM(U.mul(B, A), R`Dikalikan $A$, bukan $A^{-1}$.`)],
        fill: fillM(X), steps: common,
        tips: 'Cek: X·A harus kembali ke B.', trap: 'Menulis X = A⁻¹B.'
      });
    }
    if (mode === 'elem') {
      const i = rnd(0, 1), j = rnd(0, 1), nm = [['p', 'q'], ['r', 's']][i][j];
      return mk(20, {
        q: q0 + R` Jika $X = ${M([['p', 'q'], ['r', 's']])}$ memenuhi $XA = B$, nilai $${nm}$ adalah ...`,
        ans: optN(X[i][j]),
        ds: [optN(wrong[i][j], R`Itu elemen dari $A^{-1}B$ (urutan salah).`), optN(-X[i][j], 'Tanda invers salah.'), optN(X[j][i], 'Posisi elemen tertukar (transpos).'), optN(B[i][j], R`Itu elemen $B$, belum dikalikan $A^{-1}$.`)],
        fill: fillN(X[i][j]), steps: common.concat([R`Jadi $${nm} = ${X[i][j]}$`]),
        tips: 'Cukup hitung baris yang dibutuhkan dari BA⁻¹.', trap: 'Urutan perkalian invers.'
      });
    }
    const sum = X.flat().reduce((s, v) => s + v, 0), sw = wrong.flat().reduce((s, v) => s + v, 0);
    return mk(20, {
      q: q0 + R` Jumlah semua elemen matriks $X$ yang memenuhi $XA = B$ adalah ...`,
      ans: optN(sum),
      ds: [optN(sw, R`Itu jumlah elemen $A^{-1}B$ (urutan salah).`), optN(-sum, 'Tanda invers salah.'), optN(B.flat().reduce((s, v) => s + v, 0), R`Itu jumlah elemen $B$.`)],
      fill: fillN(sum), steps: common.concat([R`Jumlah elemen: $${X.flat().join(' + ').replace(/\+ -/g, '- ')} = ${sum}$`]),
      tips: 'Hitung X lengkap dulu, lalu jumlahkan.', trap: 'Urutan perkalian invers.'
    });
  };

  /* ---------------- 21. Faktor skala dilatasi via kesamaan matriks (Sedang) ---------------- */
  // [k, teks k, teks 1/k]
  const KF = [[2, '2', R`\tfrac12`], [3, '3', R`\tfrac13`], [-2, '-2', R`-\tfrac12`], [-3, '-3', R`-\tfrac13`], [0.5, R`\tfrac12`, '2'], [-0.5, R`-\tfrac12`, '-2']];
  const negTex = (t) => (t[0] === '-' ? t.slice(1) : '-' + t);
  G[21] = () => {
    const mode = pick(['k', 'k', 'ka']);
    if (mode === 'k') {
      const [k, kt, it] = pick(KF);
      const dd = ab(k) === 0.5 ? 2 : 1;
      const x = dd * rndNZ(-4, 4), y = dd * rndNZ(-4, 4);
      const X = z(k * x), Y = z(k * y);
      const ds = [optN(negTex(kt), 'Tanda faktor skala salah.'), optN(it, R`Pembagian terbalik: $k = \dfrac{x'}{x}$, bukan $\dfrac{x}{x'}$.`), optN(negTex(it), 'Pembagian dan tanda terbalik.')];
      return mk(21, {
        q: R`Dilatasi $[O, k]$ memetakan $A${pt(x, y)}$ ke $A'${pt(X, Y)}$, yaitu $${V(X, Y)} = ${M([['k', 0], [0, 'k']])}${V(x, y)}$. Nilai $k$ adalah ...`,
        ans: optN(kt),
        ds,
        fill: () => optN(pick(['1', '-1', '4', '-4', '6', '-6']), GEN_N),
        steps: [R`Kesamaan matriks: $${x}k = ${X}$ dan $${y}k = ${Y}$`, R`$k = \dfrac{${X}}{${x}} = ${kt}$ (kedua persamaan konsisten)`],
        tips: "k = x′/x = y′/y.", trap: 'Membagi terbalik atau mengabaikan tanda.'
      });
    }
    const k = pick([2, 3, -2, -3, 4]), x0 = rndNZ(-4, 4), a = rndNZ(-5, 5);
    const X = k * x0, Y = k * a;
    return mk(21, {
      q: R`Dilatasi dengan pusat $O$ dan faktor skala $k$ memetakan $P${pt(x0, 'a')}$ ke $P'${pt(X, Y)}$. Nilai $k + a$ adalah ...`,
      ans: optN(k + a),
      ds: [optN(k - a, R`Tanda $a$ salah: $a = \dfrac{${Y}}{${k}} = ${a}$.`), optN(k + Y, R`Lupa membagi: $a$ bukan $${Y}$, tetapi $\dfrac{${Y}}{k}$.`), optN(-k + a, R`Tanda $k$ salah: $k = \dfrac{${X}}{${x0}} = ${k}$.`), optN(-(k + a), 'Tanda hasil terbalik.')],
      fill: fillN(k + a),
      steps: [R`$${V(X, Y)} = ${M([['k', 0], [0, 'k']])}${V(x0, 'a')}$`, R`$${x0}k = ${X} \Rightarrow k = ${k}$`, R`$ka = ${Y} \Rightarrow a = ${a}$`, R`$k + a = ${k + a}$`],
      tips: 'Cari k dari komponen yang angkanya lengkap, baru cari variabelnya.', trap: 'Lupa membagi dengan k.'
    });
  };

  /* ---------------- 22. Refleksi x = h lalu rotasi (Sukar) ---------------- */
  G[22] = () => {
    let x, y, h; do { x = rnd(-5, 6); y = rndNZ(-5, 5); h = rndNZ(-3, 4); } while (x === h || (2 * h - x === 0 && y === 0));
    const ang = pick([90, 180, 270]);
    const angTxt = ang === 180 ? R`$180^\circ$` : ang === 90 ? R`$90^\circ$ berlawanan arah jarum jam` : pick([R`$270^\circ$ berlawanan arah jarum jam`, R`$90^\circ$ searah jarum jam`]);
    const P1 = [2 * h - x, y], P2 = ROT[ang](P1[0], P1[1]).map(z);
    const r0 = ROT[ang](x, y); const Rv = [2 * h - r0[0], r0[1]].map(z);
    const ds = [optP(Rv[0], Rv[1], 'Urutan terbalik (rotasi dulu, baru refleksi).'), optP(P1[0], P1[1], 'Baru refleksinya saja yang dikerjakan.')];
    const wrongRef = ROT[ang](2 * h + x, y).map(z); ds.push(optP(wrongRef[0], wrongRef[1], R`Rumus refleksi salah ($2h + x$).`));
    if (ang !== 180) { const o = ROT[360 - ang](P1[0], P1[1]).map(z); ds.push(optP(o[0], o[1], 'Arah/sudut rotasi tertukar.')); }
    else ds.push(optP(-P1[0], P1[1], R`Rotasi $180^\circ$ mengubah tanda <b>kedua</b> koordinat.`));
    return mk(22, {
      q: R`Titik $A${pt(x, y)}$ dicerminkan terhadap garis $x = ${h}$, kemudian dirotasi ${angTxt} dengan pusat $O$. Bayangan akhirnya adalah ...`,
      ans: optP(P2[0], P2[1]), ds, fill: fillP(P2[0], P2[1]),
      steps: [R`Refleksi $x = ${h}$: $(2(${h}) - ${P(x)},\; ${y}) = ${pt(P1[0], P1[1])}$`, R`Rotasi $${ang}^\circ$ (berlawanan arah jarum jam): $${RULE[ang]}$ → $${pt(P2[0], P2[1])}$`],
      tips: 'Ingat: 90° searah jarum jam = 270° berlawanan arah jarum jam → (y, −x).',
      trap: 'Urutan komposisi dan rumus refleksi 2h − x.',
      diagram: { type: 'flow', nodes: ['A' + txt(x, y), "A'" + txt(P1[0], P1[1]), "A''" + txt(P2[0], P2[1])], edges: ['T₁: Refleksi x = ' + U.txt(h), 'T₂: Rotasi ' + ang + '°'] }
    });
  };

  /* ---------------- 23. Dilatasi lalu rotasi 180° (Sedang) ---------------- */
  G[23] = () => {
    const k = pick([2, 3, -2, 4, -3]);
    if (Math.random() < 0.25) {
      return mk(23, {
        q: R`Dilatasi $[O, ${k}]$ dilanjutkan rotasi $180^\circ$ dengan pusat $O$ setara dengan satu transformasi, yaitu ...`,
        ans: optS(R`dilatasi $[O, ${-k}]$`, 'a'),
        ds: [optS(R`dilatasi $[O, ${k}]$`, 'b', R`Rotasi $180^\circ$ membalik tanda kedua koordinat, jadi faktor skala ikut berubah tanda.`), optS(R`rotasi $180^\circ$ pusat $O$`, 'c', 'Perbesaran terlewat.'), optS(R`dilatasi $\left[O, \tfrac{1}{${k}}\right]$`, 'd', 'Rotasi tidak membalik faktor skala menjadi kebalikannya.'), optS('refleksi terhadap sumbu Y', 'e', 'Refleksi sumbu Y hanya membalik tanda x.')],
        fill: () => null,
        steps: [R`$${M([[-1, 0], [0, -1]])}${M([[k, 0], [0, k]])} = ${M([[-k, 0], [0, -k]])}$`, R`Itu matriks dilatasi $[O, ${-k}]$`],
        tips: 'Rotasi 180° pusat O = dilatasi [O, −1].', trap: 'Mengira rotasi tidak memengaruhi faktor skala.'
      });
    }
    let x, y; do { x = rndNZ(-5, 5); y = rndNZ(-5, 5); } while (ab(x) === ab(y));
    const D = [k * x, k * y], F = [-k * x, -k * y].map(z);
    const r90 = ROT[90](D[0], D[1]).map(z);
    return mk(23, {
      q: R`Titik $P${pt(x, y)}$ didilatasi $[O, ${k}]$, kemudian dirotasi $180^\circ$ dengan pusat $O$. Bayangan akhirnya adalah ...`,
      ans: optP(F[0], F[1]),
      ds: [optP(D[0], D[1], 'Rotasi belum dikerjakan.'), optP(-x, -y, 'Dilatasi belum dikerjakan.'), optP(r90[0], r90[1], R`Itu memakai rotasi $90^\circ$, bukan $180^\circ$.`), optP(-D[0], D[1], R`Rotasi $180^\circ$ mengubah tanda kedua koordinat.`)],
      fill: fillP(F[0], F[1]),
      steps: [R`Dilatasi $[O, ${k}]$: $${pt(D[0], D[1])}$`, R`Rotasi $180^\circ$: $${pt(F[0], F[1])}$`],
      tips: `Cara cepat: kalikan langsung dengan ${-k} (dilatasi [O, ${-k}]).`, trap: 'Melewatkan salah satu transformasi.'
    });
  };

  /* ---------------- 24. Titik asal (a, b) dari matriks (Sedang) ---------------- */
  G[24] = () => {
    let Mx, d; do { Mx = rmat(-3, 4); d = U.det2(Mx); } while (![1, -1, 2, -2, 3, 5, 7].includes(d) || U.eqM(Mx, U.T(Mx)));
    const a = rndNZ(-4, 4), b = rndNZ(-4, 4);
    const X = Mx[0][0] * a + Mx[0][1] * b, Y = Mx[1][0] * a + Mx[1][1] * b;
    const adj = U.adj2(Mx);
    const ds = [optP(Mx[0][0] * X + Mx[0][1] * Y, Mx[1][0] * X + Mx[1][1] * Y, R`Itu $M\cdot P'$; untuk titik asal gunakan $M^{-1}$.`), optP(b, a, 'Koordinat tertukar.'), optP(-a, -b, R`Tanda invers salah (periksa $\det M = ${d}$).`)];
    if (ab(d) > 1) ds.unshift(optP(adj[0][0] * X + adj[0][1] * Y, adj[1][0] * X + adj[1][1] * Y, R`Belum dibagi $\det M = ${d}$.`));
    return mk(24, {
      q: R`Matriks $M = ${M(Mx)}$ memetakan titik $(a, b)$ ke titik $${pt(X, Y)}$. Koordinat $(a, b)$ adalah ...`,
      ans: optP(a, b), ds, fill: fillP(a, b),
      steps: [R`$${V('a', 'b')} = M^{-1}${V(X, Y)}$, dengan $\det M = ${d}$ dan $M^{-1} = \dfrac{1}{${d}}${M(U.clean(adj))}$`, R`$${V('a', 'b')} = \dfrac{1}{${d}}${V(adj[0][0] * X + adj[0][1] * Y, adj[1][0] * X + adj[1][1] * Y)} = ${V(a, b)}$`, R`Cek: $M${V(a, b)} = ${V(X, Y)}$ ✓`],
      tips: 'Alternatif: tulis sebagai SPL dan selesaikan dengan eliminasi.', trap: 'Mengalikan M, bukan M⁻¹.'
    });
  };

  /* ---------------- 25. Titik pada bayangan refleksi y = k (Sukar) ---------------- */
  G[25] = () => {
    let b, c, k, s, p; do { b = rndNZ(-4, 4); c = rnd(-8, 8); k = rndNZ(-3, 3); s = rnd(-4, 4); p = b * s - 2 * b * k - c; } while (ab(p) > 20);
    const cI = 2 * b * k + c;
    return mk(25, {
      q: R`Garis $${U.line(1, b, c, false)}$ dicerminkan terhadap garis $y = ${k}$. Jika titik $(p, ${s})$ terletak pada garis bayangannya, nilai $p$ adalah ...`,
      ans: optN(p),
      ds: [optN(-(b * s + c), 'Titik dimasukkan ke garis asal, bukan ke garis bayangan.'), optN(b * s - c, R`Itu hasil refleksi terhadap sumbu X — nilai $k = ${k}$ terabaikan.`), optN(b * s - b * k - c, R`Rumus refleksi salah: $y$ diganti $k - y$, seharusnya $2k - y$.`), optN(-p, 'Tanda hasil terbalik.')],
      fill: fillN(p),
      steps: [R`Refleksi $y = ${k}$: $x = x',\; y = ${2 * k} - y'$`, R`Substitusi: $${U.lin([[1, 'x'], [b, `(${2 * k} - y)`], [c, '']])} = 0 \Rightarrow ${U.line(1, -b, cI, false)}$`, R`Masukkan $(p, ${s})$: $${U.lin([[1, 'p'], [-b * s + cI, '']])} = 0 \Rightarrow p = ${p}$`],
      tips: 'Tentukan persamaan bayangan dulu, baru substitusi titiknya.', trap: 'Memakai rumus refleksi sumbu X (lupa 2k).',
      diagram: { lines: [{ a: 0, b: 1, c: -k, role: 'mirror', label: 'y = ' + U.txt(k) }, { a: 1, b, c, role: 'src', label: U.txt(U.line(1, b, c, false)) }, { a: 1, b: -b, c: cI, role: 'img', label: U.txt(U.line(1, -b, cI, false)) }], points: [{ x: p, y: s, label: U.ptTxt(p, s), role: 'img', pos: 'se' }] }
    });
  };

  /* ---------------- 26. AB = C, nilai ab (Sedang) ---------------- */
  G[26] = () => {
    const a = rndNZ(-4, 5), b = rndNZ(-4, 5);
    const ds0 = (v) => [optN(a + b, R`Itu $a + b$, bukan $ab$.`), optN(-v, 'Tanda salah.'), optN(a - b, R`Itu $a - b$.`)];
    const mode = pick(['mm', 'mv', 'id']);
    if (mode === 'mm') {
      const p = rndNZ(-3, 4), q = rndNZ(-3, 4), s = rndNZ(-3, 4), t = rndNZ(-3, 4);
      const C = [[a + p * t, a * s + p], [q + b * t, q * s + b]];
      return mk(26, {
        q: R`Jika $${M([['a', p], [q, 'b']])}${M([[1, s], [t, 1]])} = ${M(C)}$, maka nilai $ab$ adalah ...`,
        ans: optN(a * b), ds: ds0(a * b).concat([optN(C[0][0] * C[1][1], 'Kamu mengalikan elemen hasil, bukan nilai a dan b.')]), fill: fillN(a * b),
        steps: [R`Baris 1 × kolom 1: $a\cdot1 + ${P(p)}\cdot${P(t)} = ${C[0][0]} \Rightarrow a = ${a}$`, R`Baris 2 × kolom 2: $${P(q)}\cdot${P(s)} + b\cdot1 = ${C[1][1]} \Rightarrow b = ${b}$`, R`$ab = ${P(a)}\cdot${P(b)} = ${a * b}$`],
        tips: 'Pilih elemen hasil yang hanya memuat satu variabel.', trap: 'Menjawab a + b.'
      });
    }
    if (mode === 'mv') {
      const m = rndNZ(-3, 4), n = rndNZ(-3, 4), x0 = pick([1, -1, 2, 3]), y0 = pick([1, -1, 2, -2]);
      const c1 = m * x0 + a * y0, c2 = b * x0 + n * y0;
      return mk(26, {
        q: R`Diketahui $${M([[m, 'a'], ['b', n]])}${V(x0, y0)} = ${V(c1, c2)}$. Nilai $ab$ adalah ...`,
        ans: optN(a * b), ds: ds0(a * b), fill: fillN(a * b),
        steps: [R`Baris 1: $${P(m)}\cdot${P(x0)} + a\cdot${P(y0)} = ${c1} \Rightarrow a = ${a}$`, R`Baris 2: $b\cdot${P(x0)} + ${P(n)}\cdot${P(y0)} = ${c2} \Rightarrow b = ${b}$`, R`$ab = ${a * b}$`],
        tips: 'Matriks × vektor kolom: tiap baris menjadi satu persamaan.', trap: 'Salah tanda saat memindahkan suku.'
      });
    }
    return mk(26, {
      q: R`Jika $${M([[1, 'a'], [0, 1]])}${M([[1, 0], ['b', 1]])} = ${M([[1 + a * b, a], [b, 1]])}$, maka nilai $ab$ adalah ...`,
      ans: optN(a * b), ds: ds0(a * b).concat([optN(1 + a * b, R`Elemen baris 1 kolom 1 adalah $1 + ab$; nilai $ab$-nya dikurangi 1.`)]), fill: fillN(a * b),
      steps: [R`Hasil kali: $${M([['1 + ab', 'a'], ['b', 1]])}$`, R`$1 + ab = ${1 + a * b} \Rightarrow ab = ${a * b}$ (konsisten: $a = ${a},\; b = ${b}$)`],
      tips: 'Kadang ab muncul langsung sebagai satu elemen.', trap: 'Membaca 1 + ab sebagai ab.'
    });
  };

  /* ---------------- 27. det(AB) = det(2C) (Sukar) ---------------- */
  const CFG27 = [{ d: 2, r: 2, w: -1 }, { d: 1, r: 4, w: -1 }, { d: -2, r: 2, w: 1 }, { d: 2, r: -2, w: 1 }, { d: 4, r: 1, w: -1 }];
  G[27] = () => {
    let cfg, T, s, t, p, q;
    for (let i = 0; i < 500; i++) {
      cfg = pick(CFG27); T = rnd(-5, 8); s = rndNZ(-3, 4); t = rndNZ(-3, 4); p = rndNZ(-3, 4);
      const L = cfg.d * cfg.r, num = L * T + 4 * s * t, den = cfg.d * p;
      if (num % den === 0 && num / den !== 0 && ab(num / den) <= 6) { q = num / den; break; }
    }
    if (q == null) return G[27]();
    const { d, r, w } = cfg, L = d * r;
    let A; do { A = [[rnd(1, 5), rnd(-3, 4)], [rnd(-3, 4), rnd(1, 5)]]; } while (U.det2(A) !== d);
    const dB = U.lin([[r, 'x'], [-p * q, '']]), dC = U.lin([[w, 'y'], [-s * t, '']]);
    return mk(27, {
      q: R`Diketahui $A = ${M(A)}$, $B = ${M([['x', p], [q, r]])}$, dan $C = ${M([['y', s], [t, w]])}$. Jika $\det(AB) = \det(2C)$, nilai $x + y$ adalah ...`,
      ans: optN(T),
      ds: [optN(L * T, R`Itu nilai $${L}(x + y)$ — masih harus dibagi $${L}$.`), optN(-T, 'Tanda terbalik saat memindahkan ruas.'), optN(frac(L * T, L / 2), R`Kemungkinan $\det(2C)$ dihitung $2\det C$. Ingat $\det(2C) = 2^2\det C$.`)],
      fill: fillN(T),
      steps: [
        R`$\det A = ${d}$, $\;\det B = ${dB}$, $\;\det C = ${dC}$`,
        R`$\det(AB) = \det A\cdot\det B = ${P(d)}(${dB}) = ${U.lin([[d * r, 'x'], [-d * p * q, '']])}$`,
        R`$\det(2C) = 2^2\det C = 4(${dC}) = ${U.lin([[4 * w, 'y'], [-4 * s * t, '']])}$`,
        R`Samakan: $${U.lin([[L, 'x'], [L, 'y']])} = ${d * p * q - 4 * s * t} \Rightarrow x + y = ${T}$`
      ],
      tips: 'det(AB) = det A · det B dan det(kC) = k²·det C untuk ordo 2. Bentuk x + y muncul setelah dibagi koefisien yang sama.',
      trap: 'Memakai det(2C) = 2·det C.'
    });
  };

  /* ---------------- 28. det(ABᵗ) (Sukar) ---------------- */
  G[28] = () => {
    const mode = pick(['num', 'solve', 'k']);
    if (mode === 'num') {
      let A, B; do { A = rmat(-3, 5); B = rmat(-3, 5); } while (U.det2(A) === 0 || U.det2(B) === 0 || U.det2(A) === U.det2(B));
      const dA = U.det2(A), dB = U.det2(B), v = dA * dB;
      return mk(28, {
        q: R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Nilai $\det(AB^t)$ adalah ...`,
        ans: optN(v),
        ds: [optN(-v, R`$\det(B^t) = \det B$ — transpos tidak mengubah tanda determinan.`), optN(dA + dB, 'Determinan dijumlahkan; seharusnya dikalikan.'), optN(dA, R`Itu hanya $\det A$.`), optN(dA * dB * dB, R`$\det B$ terhitung dua kali.`)],
        fill: fillN(v),
        steps: [R`$\det A = ${dA}$, $\det B = ${dB}$`, R`$\det(AB^t) = \det A\cdot\det(B^t) = \det A\cdot\det B = ${P(dA)}\cdot${P(dB)} = ${v}$`],
        tips: 'Tidak perlu menghitung Bᵗ maupun ABᵗ.', trap: 'Mengira transpos mengubah determinan.'
      });
    }
    if (mode === 'solve') {
      let B; do { B = rmat(-2, 5); } while (![1, 2, -1, -2, 3].includes(U.det2(B)));
      const dB = U.det2(B), p = rndNZ(-3, 4), q = rndNZ(-3, 4), r = pick([1, 2, 3, -1]), x = rndNZ(-4, 5);
      const dA = r * x - p * q, tot = dA * dB;
      if (dA === 0) return G[28]();
      return mk(28, {
        q: R`Diketahui $A = ${M([['x', p], [q, r]])}$ dan $B = ${M(B)}$. Jika $\det(AB^t) = ${tot}$, nilai $x$ adalah ...`,
        ans: optN(x),
        ds: [optN(frac(tot + p * q, r), R`$\det B = ${dB}$ terlupa (persamaan seharusnya $\det A\cdot\det B = ${tot}$).`), optN(-x, 'Tanda salah.'), optN(frac(tot / dB - p * q, r), R`Salah tanda saat memindahkan $${-p * q}$.`)],
        fill: fillN(x),
        steps: [R`$\det A = ${U.lin([[r, 'x'], [-p * q, '']])}$, $\det B^t = \det B = ${dB}$`, R`$${P(dB)}(${U.lin([[r, 'x'], [-p * q, '']])}) = ${tot} \Rightarrow ${U.lin([[r, 'x'], [-p * q, '']])} = ${tot / dB}$`, R`$x = ${x}$`],
        tips: 'det(ABᵗ) = det A · det B.', trap: 'Lupa mengalikan det B.'
      });
    }
    const dA = rndNZ(-4, 5), dB = rndNZ(-4, 5), k = pick([2, 3, -2]);
    const v = k * k * dA * dB;
    return mk(28, {
      q: R`Matriks $A$ dan $B$ berordo $2\times2$ dengan $\det A = ${dA}$ dan $\det B = ${dB}$. Nilai $\det(${k}AB^t)$ adalah ...`,
      ans: optN(v),
      ds: [optN(k * dA * dB, R`$\det(kX) = k^2\det X$ untuk ordo 2, bukan $k\det X$.`), optN(-v, R`$\det(B^t) = \det B$ (tanda tidak berubah).`), optN(k * k * k * dA * dB, 'Pangkat 3 hanya untuk ordo 3.'), optN(dA * dB, R`Faktor $${k}$ terlupa.`)],
      fill: fillN(v),
      steps: [R`$\det(AB^t) = ${P(dA)}\cdot${P(dB)} = ${dA * dB}$`, R`$\det(${k}AB^t) = (${k})^2\cdot${P(dA * dB)} = ${v}$`],
      tips: 'Gabungkan: det(kX) = kⁿ det X dan det(Xᵗ) = det X.', trap: 'Memakai k, bukan k².'
    });
  };

  /* ---------------- 29. Ordo perkalian berantai (Mudah) ---------------- */
  G[29] = () => {
    const [m, n, p, q] = shuffle([2, 3, 4, 5]);
    const o = (a, b, why) => optS(R`$${a}\times${b}$`, a + 'x' + b, why);
    const und = optS('tidak terdefinisi', 'U', 'Semua perkalian di sini memenuhi syarat (angka tengah sama), jadi terdefinisi.');
    if (Math.random() < 0.5) {
      return mk(29, {
        q: R`Matriks $A$ berordo $${m}\times${n}$, $B$ berordo $${n}\times${p}$, dan $C$ berordo $${q}\times${p}$. Ordo dari $A\cdot B\cdot C^T$ adalah ...`,
        ans: o(m, q),
        ds: [o(m, p, R`Itu ordo $AB$, belum dikali $C^T$.`), o(q, p, R`Itu ordo $C$.`), o(p, q, R`Itu ordo $C^T$.`), o(q, m, 'Ordo terbalik.'), und],
        fill: () => null,
        steps: [R`$A_{${m}\times${n}}B_{${n}\times${p}} = (AB)_{${m}\times${p}}$`, R`$C^T$ berordo $${p}\times${q}$, jadi $(AB)_{${m}\times${p}}(C^T)_{${p}\times${q}} = ${m}\times${q}$`],
        tips: 'Ordo hasil = baris matriks pertama × kolom matriks terakhir.', trap: 'Lupa transpos membalik ordo.'
      });
    }
    return mk(29, {
      q: R`Matriks $P$ berordo $${n}\times${m}$, $Q$ berordo $${m}\times${p}$, dan $R$ berordo $${n}\times${q}$. Ordo dari $R^T\cdot P\cdot Q$ adalah ...`,
      ans: o(q, p),
      ds: [o(n, p, R`Itu ordo $PQ$.`), o(p, q, 'Ordo terbalik.'), o(q, m, R`Itu ordo $R^TP$, belum dikali $Q$.`), o(n, q, R`Itu ordo $R$ (belum ditranspos).`), und],
      fill: () => null,
      steps: [R`$R^T$ berordo $${q}\times${n}$`, R`$(R^TP)_{${q}\times${m}}$, lalu $(R^TPQ)_{${q}\times${p}}$`],
      tips: 'Tulis ordo di bawah tiap matriks dan coret angka tengah yang sama.', trap: 'Tidak mentranspos R.'
    });
  };

  /* ---------------- 30. Perkalian 2×2 · 2×3 (Sedang) ---------------- */
  G[30] = () => {
    const A = rmat(-3, 4), B = [[rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)]];
    const C = U.mul(A, B);
    const i = rnd(0, 1), j = rnd(0, 2);
    const slip = C.map(r => r.slice()); slip[i][j] = A[i][0] * B[0][j] - A[i][1] * B[1][j];
    const rowsDetail = [0, 1].map(r => '(' + [0, 1, 2].map(c => R`${P(A[r][0])}\cdot${P(B[0][c])} + ${P(A[r][1])}\cdot${P(B[1][c])}`).join(',\; ') + ')');
    return mk(30, {
      q: R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Hasil $AB$ adalah ...`,
      ans: optM(C),
      ds: [optS('tidak terdefinisi karena ordonya berbeda', 'U', R`$A_{2\times2}B_{2\times3}$ terdefinisi (kolom A = baris B = 2), hasilnya $2\times3$.`), optM(U.T(C), R`Hasil harus berordo $2\times3$, bukan $3\times2$.`), optM(slip, R`Elemen baris ${i + 1} kolom ${j + 1}: kedua hasil kali harus dijumlahkan.`), optM([C[1], C[0]], 'Baris hasil tertukar.')],
      fill: fillM(C),
      steps: [R`Ordo: $(2\times2)(2\times3) = 2\times3$`, R`Baris 1: $${rowsDetail[0]}$`, R`Baris 2: $${rowsDetail[1]}$`, R`$AB = ${M(U.clean(C))}$`],
      tips: 'Hitung 6 elemen baris demi baris: baris A × setiap kolom B.', trap: 'Perkalian bilangan negatif dan menukar ordo hasil.'
    });
  };

  /* =====================================================================
     API
     ===================================================================== */
  function gen(no) {
    for (let i = 0; i < 6; i++) {
      try {
        const q = G[no]();
        if (q && q.ans >= 0 && q.opts.length === 5 && new Set(q.opts).size === 5) return q;
      } catch (e) { console.error('KisiGen error no.' + no, e); }
    }
    return null;
  }
  const pool = (level, topic) => KISI.filter(k => G[k.no] && (!level || level === 'all' || k.level === level) && (!topic || topic === 'mix' || k.bab === topic)).map(k => k.no);
  let last = null;
  function random(level, topic) {
    const list = pool(level, topic);
    if (!list.length) return null;
    let no; do { no = pick(list); } while (no === last && list.length > 1);
    last = no;
    return gen(no);
  }
  function quiz(level, topic, n) {
    const list = pool(level, topic);
    if (!list.length) return [];
    const bag = shuffle(list), out = [];
    for (let i = 0; i < n; i++) { const q = gen(bag[i % bag.length]); if (q) out.push(q); }
    return out;
  }

  window.KisiGen = { gen, random, quiz, pool, has: (no) => !!G[no] };
})();
