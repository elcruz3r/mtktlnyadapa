/* =========================================================================
   generator.js — Tab 4 Infinite Quiz Generator
   Setiap generator membuat soal baru, 1 kunci + 4 pengecoh realistis
   (berdasarkan kesalahan umum siswa) lengkap dengan analisis kesalahan
   per opsi dan pembahasan langkah demi langkah sesuai angka yang muncul.
   Objek soal bisa di-JSON-kan utuh → disimpan ke riwayat localStorage.
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const { M, V, Dt, pt, rnd, rndNZ, pick, shuffle, frac } = U;
  const P = U.paren;

  const GEN_EL = 'Ada salah hitung atau salah tanda pada salah satu elemen. Bandingkan langkahmu dengan pembahasan di bawah.';
  const GEN_PT = 'Ada salah hitung atau salah tanda pada salah satu koordinat. Bandingkan langkahmu dengan pembahasan di bawah.';
  const GEN_N = 'Nilai ini muncul karena salah hitung di salah satu langkah. Periksa kembali operasi dan tandanya.';

  const rmat = (lo, hi) => [[rnd(lo, hi), rnd(lo, hi)], [rnd(lo, hi), rnd(lo, hi)]];
  const z = (n) => (n === 0 ? 0 : n); // buang -0

  /* ---------- pembentuk opsi ---------- */
  const optM = (A, why) => { const C = U.clean(A); return { t: '$' + M(C) + '$', k: 'M' + JSON.stringify(C), why }; };
  const optN = (n, why) => ({ t: '$' + n + '$', k: 'N' + n, why });
  const optP = (x, y, why) => ({ t: '$' + pt(z(x), z(y)) + '$', k: 'P' + z(x) + ',' + z(y), why });
  const optL = (a, b, c, why) => ({ t: '$' + U.line(a, b, c) + '$', k: U.lineKey(a, b, c), why });
  const optV = (a, b, why) => ({ t: '$' + V(z(a), z(b)) + '$', k: 'V' + z(a) + ',' + z(b), why });

  function finalize(o) {
    const opts = [Object.assign({}, o.ans, { ok: true, why: null })];
    o.ds.forEach(d => { if (opts.length < 5 && d && !opts.some(x => x.k === d.k)) opts.push(d); });
    let guard = 0;
    while (opts.length < 5 && guard++ < 120) {
      const d = o.fill();
      if (d && !opts.some(x => x.k === d.k)) opts.push(d);
    }
    const sh = shuffle(opts);
    const why = {};
    sh.forEach((x, i) => { if (!x.ok && x.why) why[i] = x.why; });
    return {
      id: 'G' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      gen: true, kind: o.kind, bab: o.bab, subLabel: o.subLabel, level: o.level || 'sedang',
      q: o.q, opts: sh.map(x => x.t), ans: sh.findIndex(x => x.ok), why,
      steps: o.steps, tips: o.tips, trap: o.trap, diagram: o.diagram || null
    };
  }
  const fillM = (C) => () => { const W = C.map(r => r.slice()); W[rnd(0, 1)][rnd(0, 1)] += rndNZ(-3, 3); return optM(W, GEN_EL); };
  const fillP = (X, Y) => () => (Math.random() < 0.5 ? optP(X + rndNZ(-3, 3), Y, GEN_PT) : optP(X, Y + rndNZ(-3, 3), GEN_PT));
  const fillN = (v) => () => optN(v + rndNZ(-6, 6), GEN_N);
  // titik terdekat dari O pada garis ax+by+c=0 (agar garis tampil pada diagram)
  const footO = (a, b, c) => { const s = a * a + b * b; return [-a * c / s, -b * c / s]; };

  /* =====================================================================
     BAB MATRIKS
     ===================================================================== */
  function genMatAddSub() {
    const A = rmat(-6, 9), B = rmat(-5, 7);
    const k = pick([2, 3]); const plus = Math.random() < 0.5; const s = plus ? 1 : -1; const op = plus ? '+' : '-';
    const kB = U.scale(B, k);
    const C = U.add(A, U.scale(kB, s));
    const expr = A.map((r, i) => r.map((a, j) => `${a} ${op} ${P(kB[i][j])}`));
    const ds = [
      optM(U.add(A, U.scale(kB, -s)), R`Tanda operasi tertukar: kamu menghitung $A ${plus ? '-' : '+'} ${k}B$, padahal yang diminta $A ${op} ${k}B$.`),
      optM(U.add(A, U.scale(B, s)), R`Matriks $B$ belum dikalikan skalar $${k}$. Perkalian skalar dikerjakan lebih dulu: setiap elemen $B$ dikali $${k}$.`),
      optM(U.add(U.scale(A, k), U.scale(B, s)), R`Skalar $${k}$ malah dikalikan ke matriks $A$, padahal seharusnya ke $B$.`)
    ];
    const i = rnd(0, 1), j = rnd(0, 1);
    if (kB[i][j] !== 0) {
      const W = C.map(r => r.slice()); W[i][j] = A[i][j] - s * kB[i][j];
      ds.push(optM(W, R`Hampir benar! Hanya elemen baris ${i + 1} kolom ${j + 1} yang salah tanda. Seharusnya $${expr[i][j]} = ${C[i][j]}$.`));
    }
    return finalize({
      kind: 'matAddSub', bab: 'mat', subLabel: 'Operasi Matriks', level: 'mudah',
      q: R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Hasil dari $A ${op} ${k}B$ adalah ...`,
      ans: optM(C), ds, fill: fillM(C),
      steps: [
        R`Kerjakan perkalian skalar lebih dulu: $${k}B = ${k}${M(B)} = ${M(kB)}$.`,
        R`${plus ? 'Jumlahkan' : 'Kurangkan'} elemen yang seletak: $$A ${op} ${k}B = ${M(expr)}$$`,
        R`Hasil akhir: $$A ${op} ${k}B = ${M(C)}$$`
      ],
      tips: R`Ubah pengurangan menjadi penjumlahan dengan lawan: $A - kB = A + (-k)B$, lalu jumlahkan elemen seletak.`,
      trap: R`Mengurangkan bilangan negatif: $a - (-b) = a + b$. Banyak siswa lupa membalik tanda ini.`
    });
  }

  function genMatMul() {
    let A, B, tries = 0;
    do { A = rmat(-3, 5); B = rmat(-3, 5); } while ((U.eqM(U.mul(A, B), U.mul(B, A)) || U.det2(A) === 0) && ++tries < 25);
    const swap = Math.random() < 0.35;
    const L = swap ? B : A, Rm = swap ? A : B, lab = swap ? 'BA' : 'AB', rev = swap ? 'AB' : 'BA';
    const C = U.mul(L, Rm);
    const cell = (i, j) => R`${P(L[i][0])}\cdot ${P(Rm[0][j])} + ${P(L[i][1])}\cdot ${P(Rm[1][j])}`;
    const terms = [[cell(0, 0), cell(0, 1)], [cell(1, 0), cell(1, 1)]];
    const i = rnd(0, 1), j = rnd(0, 1);
    const slip = C.map(r => r.slice()); slip[i][j] = L[i][0] * Rm[0][j] - L[i][1] * Rm[1][j];
    return finalize({
      kind: 'matMul', bab: 'mat', subLabel: 'Perkalian Matriks', level: 'sedang',
      q: R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Hasil perkalian $${lab}$ adalah ...`,
      ans: optM(C),
      ds: [
        optM(U.mul(Rm, L), R`Itu hasil $${rev}$. Perkalian matriks tidak komutatif, jadi urutan $${lab}$ tidak boleh dibalik.`),
        optM(L.map((r, a) => r.map((v, b) => v * Rm[a][b])), 'Kamu mengalikan elemen yang seletak. Perkalian matriks dilakukan baris × kolom lalu dijumlahkan.'),
        optM(U.mul(L, U.T(Rm)), 'Kamu mengalikan baris dengan baris. Yang benar: baris matriks kiri dengan kolom matriks kanan.'),
        optM(slip, R`Hampir benar! Pada elemen baris ${i + 1} kolom ${j + 1}, kedua hasil kali harus dijumlahkan: $${cell(i, j)} = ${C[i][j]}$.`)
      ],
      fill: fillM(C),
      steps: [
        R`Syarat: banyak kolom matriks kiri (2) = banyak baris matriks kanan (2), hasilnya berordo $2\times2$.`,
        R`Elemen baris ke-$i$ kolom ke-$j$ = baris ke-$i$ matriks kiri × kolom ke-$j$ matriks kanan: $$${lab} = ${M(terms)}$$`,
        R`Hasilnya: $$${lab} = ${M(C)}$$`
      ],
      tips: 'Tunjuk baris matriks kiri dengan jari kiri dan kolom matriks kanan dengan jari kanan; kalikan pasangan berurutan lalu jumlahkan.',
      trap: R`$AB \neq BA$ pada umumnya, dan hati-hati dengan perkalian dua bilangan negatif (hasilnya positif).`
    });
  }

  function genMatEqual() {
    let x, y, a1, b1, a2, b2, D;
    do {
      x = rndNZ(-5, 6); y = rndNZ(-5, 6);
      a1 = pick([1, 2, 3, -1]); b1 = pick([1, 2, -1, -2, 3]); a2 = pick([1, 2, -1, 3]); b2 = pick([1, -1, 2, -2, -3]);
      D = a1 * b2 - a2 * b1;
    } while (D === 0 || x === y || Math.abs(x) === Math.abs(y));
    const r1 = a1 * x + b1 * y, r2 = a2 * x + b2 * y;
    const k1 = rndNZ(-6, 9), k2 = rndNZ(-6, 9);
    const e1 = U.lin([[a1, 'x'], [b1, 'y']]), e2 = U.lin([[a2, 'x'], [b2, 'y']]);
    const useT = Math.random() < 0.45;
    const left = [[e1, k1], [k2, e2]];
    const shown = useT ? [[r1, k2], [k1, r2]] : [[r1, k1], [k2, r2]];
    const TG = [
      { lab: 'x + y', f: (a, b) => a + b, s: (a, b) => `${a} + ${P(b)}` },
      { lab: 'x - y', f: (a, b) => a - b, s: (a, b) => `${a} - ${P(b)}` },
      { lab: 'xy', f: (a, b) => a * b, s: (a, b) => R`${P(a)}\cdot ${P(b)}` },
      { lab: '2x + y', f: (a, b) => 2 * a + b, s: (a, b) => R`2\cdot ${P(a)} + ${P(b)}` }
    ];
    const tg = pick(TG);
    const val = tg.f(x, y);
    const ds = TG.filter(t => t !== tg).map(t => optN(t.f(x, y), R`Itu nilai $${t.lab}$, bukan $${tg.lab}$ yang ditanyakan.`));
    ds.unshift(optN(tg.f(y, x), R`Nilai $x$ dan $y$ tertukar. Seharusnya $x = ${x}$ dan $y = ${y}$.`));
    ds.push(optN(-val, 'Tanda hasil akhir terbalik. Periksa tanda x dan y.'));
    const Dx = r1 * b2 - b1 * r2, Dy = a1 * r2 - r1 * a2;
    const steps = [];
    if (useT) steps.push(R`Transposkan $B$ lebih dulu: $B^T = ${M([[r1, k1], [k2, r2]])}$.`);
    steps.push(R`Samakan elemen yang seletak: $${e1} = ${r1}$ … (1) dan $${e2} = ${r2}$ … (2).`);
    steps.push(R`Selesaikan dengan determinan: $D = ${Dt([[a1, b1], [a2, b2]])} = ${D}$, $\;D_x = ${Dt([[r1, b1], [r2, b2]])} = ${Dx}$, $\;D_y = ${Dt([[a1, r1], [a2, r2]])} = ${Dy}$.`);
    steps.push(R`$x = \dfrac{D_x}{D} = \dfrac{${Dx}}{${D}} = ${x}$ dan $y = \dfrac{D_y}{D} = \dfrac{${Dy}}{${D}} = ${y}$.`);
    steps.push(R`$${tg.lab} = ${tg.s(x, y)} = ${val}$`);
    return finalize({
      kind: 'matEqual', bab: 'mat', subLabel: 'Kesamaan Matriks', level: useT ? 'sedang' : 'mudah',
      q: useT
        ? R`Diketahui $A = ${M(left)}$ dan $B = ${M(shown)}$. Jika $A = B^T$, maka nilai $${tg.lab}$ adalah ...`
        : R`Jika $${M(left)} = ${M(shown)}$, maka nilai $${tg.lab}$ adalah ...`,
      ans: optN(val), ds, fill: fillN(val), steps,
      tips: useT ? 'Saat ada transpos, tulis ulang matriks yang ditranspos sebelum menyamakan elemen.' : 'Ambil hanya elemen yang memuat variabel, lalu selesaikan SPLDV-nya (eliminasi atau Cramer).',
      trap: useT ? 'Lupa mentranspos B sehingga elemen yang dibandingkan salah pasangan.' : 'Menjawab x atau y saja, padahal yang ditanya bentuk gabungannya.'
    });
  }

  function genDet2() {
    const mode = pick(['direct', 'direct', 'solve', 'prop']);
    if (mode === 'direct') {
      let A; do { A = rmat(-6, 9); } while (!A.flat().some(v => v < 0) || U.det2(A) === 0);
      const [[a, b], [c, d]] = A; const det = a * d - b * c;
      return finalize({
        kind: 'det2', bab: 'mat', subLabel: 'Determinan 2×2', level: 'mudah',
        q: R`Determinan matriks $A = ${M(A)}$ adalah ...`,
        ans: optN(det),
        ds: [
          optN(a * d + b * c, R`Tanda di tengah rumus harus minus: $ad - bc$, bukan $ad + bc$.`),
          optN(b * c - a * d, R`Urutan pengurangan terbalik ($bc - ad$).`),
          optN(a * b - c * d, R`Kamu mengalikan elemen sebaris ($ab - cd$). Yang dikalikan adalah elemen diagonal.`),
          optN(a * c - b * d, R`Kamu mengalikan elemen sekolom ($ac - bd$). Yang dikalikan adalah elemen diagonal.`)
        ],
        fill: fillN(det),
        steps: [R`$\det A = ad - bc$`, R`$\det A = ${P(a)}\cdot ${P(d)} - ${P(b)}\cdot ${P(c)} = ${a * d} - ${P(b * c)} = ${det}$`],
        tips: 'Kalikan diagonal utama (kiri atas–kanan bawah), lalu kurangi hasil kali diagonal samping.',
        trap: R`Jika $bc$ negatif, maka $ad - bc$ menjadi penjumlahan. Tulis $bc$ dalam kurung.`
      });
    }
    if (mode === 'solve') {
      const x = rndNZ(-5, 7), b = rndNZ(-4, 6), c = rndNZ(-4, 6), d = pick([1, 2, 3, -1, -2]);
      const r = x * d - b * c;
      const ans = frac(r + b * c, d);
      const lhs = U.lin([[d, 'x'], [-b * c, '']]);
      return finalize({
        kind: 'det2', bab: 'mat', subLabel: 'Determinan 2×2', level: 'sedang',
        q: R`Diketahui $A = ${M([['x', b], [c, d]])}$ dan $\det A = ${r}$. Nilai $x$ adalah ...`,
        ans: optN(ans),
        ds: [
          optN(frac(r - b * c, d), R`Salah tanda saat memindahkan $bc$: dari $${lhs} = ${r}$ seharusnya ${-b * c < 0 ? 'ditambah' : 'dikurangi'} $${Math.abs(b * c)}$ ke ruas kanan.`),
          optN(frac(-(r + b * c), d), 'Tanda hasil akhir terbalik.'),
          optN(frac(r, d), R`Suku $bc = ${b * c}$ terlupa.`),
          optN(frac(r + b * c, -d), 'Salah tanda saat membagi dengan koefisien x.')
        ],
        fill: () => optN(frac(r + b * c + rndNZ(-4, 4) * d, d), GEN_N),
        steps: [
          R`$\det A = x\cdot ${P(d)} - ${P(b)}\cdot ${P(c)} = ${lhs}$`,
          R`$${lhs} = ${r} \Rightarrow ${U.lin([[d, 'x']])} = ${r + b * c}$`,
          R`$x = ${ans}$`
        ],
        tips: 'Tulis determinan sebagai persamaan linear dalam x, lalu selesaikan.',
        trap: 'Salah tanda saat memindahkan suku bc ke ruas kanan.'
      });
    }
    // sifat determinan
    let A, B; do { A = rmat(-3, 5); B = rmat(-3, 5); } while (U.det2(A) === 0 || U.det2(B) === 0 || U.det2(A) === U.det2(B));
    const dA = U.det2(A), dB = U.det2(B);
    const sm = pick(['AB', 'kA', 'inv']);
    if (sm === 'AB') {
      const v = dA * dB;
      return finalize({
        kind: 'det2', bab: 'mat', subLabel: 'Sifat Determinan', level: 'hots',
        q: R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Nilai $\det(AB)$ adalah ...`,
        ans: optN(v),
        ds: [
          optN(dA + dB, R`$\det(AB) = \det A\cdot\det B$, bukan dijumlahkan.`),
          optN(U.det2(U.add(A, B)), R`Itu $\det(A + B)$, bukan $\det(AB)$.`),
          optN(-v, 'Tanda salah pada salah satu determinan.'),
          optN(dA * dB * 2, 'Ada faktor 2 yang tidak perlu.')
        ],
        fill: fillN(v),
        steps: [R`$\det A = ${dA}$ dan $\det B = ${dB}$`, R`$\det(AB) = \det A\cdot\det B = ${P(dA)}\cdot ${P(dB)} = ${v}$`],
        tips: R`Tidak perlu menghitung $AB$; gunakan sifat $\det(AB) = \det A\cdot\det B$.`,
        trap: 'Menjumlahkan determinan atau menghitung det(A + B).'
      });
    }
    if (sm === 'kA') {
      const k = pick([2, 3, -2]); const v = k * k * dA;
      return finalize({
        kind: 'det2', bab: 'mat', subLabel: 'Sifat Determinan', level: 'hots',
        q: R`Diketahui $A = ${M(A)}$. Nilai $\det(${k}A)$ adalah ...`,
        ans: optN(v),
        ds: [
          optN(k * dA, R`$\det(kA) = k^2\det A$ untuk matriks $2\times2$, bukan $k\det A$.`),
          optN(k * k * k * dA, R`Pangkat 3 hanya untuk matriks $3\times3$.`),
          optN(-v, 'Tanda salah.'),
          optN(dA + k, 'k ditambahkan, bukan dikalikan.')
        ],
        fill: fillN(v),
        steps: [R`$\det A = ${dA}$`, R`$\det(${k}A) = (${k})^2\cdot\det A = ${k * k}\cdot ${P(dA)} = ${v}$`],
        tips: 'Setiap baris dikali k, sehingga determinan dikali k sebanyak ordonya.',
        trap: R`Menulis $\det(kA) = k\det A$.`
      });
    }
    const v = frac(1, dA);
    return finalize({
      kind: 'det2', bab: 'mat', subLabel: 'Sifat Determinan', level: 'hots',
      q: R`Diketahui $A = ${M(A)}$. Nilai $\det(A^{-1})$ adalah ...`,
      ans: optN(v),
      ds: [optN(dA, R`Itu $\det A$. Untuk invers: $\det(A^{-1}) = \dfrac{1}{\det A}$.`), optN(-dA, 'Tanda dan bentuk salah.'), optN(frac(-1, dA), 'Tanda salah.'), optN(frac(1, dA * dA), 'Tidak perlu dikuadratkan.')],
      fill: () => optN(frac(1, dA + rndNZ(-4, 4)) , GEN_N),
      steps: [R`$\det A = ${dA}$`, R`$\det(A^{-1}) = \dfrac{1}{\det A} = ${v}$`],
      tips: R`$\det A\cdot\det(A^{-1}) = \det I = 1$.`,
      trap: R`Mengira $\det(A^{-1}) = -\det A$.`
    });
  }

  function genDet3() {
    let A, det;
    do { A = [0, 1, 2].map(() => [rnd(-2, 4), rnd(-2, 4), rnd(-2, 4)]); det = U.det3(A); } while (det === 0);
    const [[a, b, c], [d, e, f], [g, h, i]] = A;
    const p = [a * e * i, b * f * g, c * d * h], n = [c * e * g, a * f * h, b * d * i];
    const S1 = p[0] + p[1] + p[2], S2 = n[0] + n[1] + n[2];
    const rows = A.map(r => r.join(' & ')).join(' \\\\ ');
    const rows2 = A.map(r => r[0] + ' & ' + r[1]).join(' \\\\ ');
    const prod = (x, y, w) => R`${P(x)}\cdot ${P(y)}\cdot ${P(w)}`;
    const ds = [
      optN(S1 + S2, 'Kedua kelompok dijumlahkan; seharusnya (diagonal turun) − (diagonal naik).'),
      optN(-det, 'Urutan pengurangan terbalik: (diagonal naik) − (diagonal turun).'),
      optN(S1, 'Hanya jumlah diagonal turun yang dihitung.')
    ];
    if (n[1] !== 0) ds.push(optN(det + 2 * n[1], 'Salah tanda pada salah satu hasil kali diagonal naik.'));
    if (p[2] !== 0) ds.push(optN(det - 2 * p[2], 'Salah tanda pada salah satu hasil kali diagonal turun.'));
    return finalize({
      kind: 'det3', bab: 'mat', subLabel: 'Determinan 3×3', level: 'sedang',
      q: R`Determinan matriks $A = ${M(A)}$ adalah ...`,
      ans: optN(det), ds, fill: fillN(det),
      steps: [
        R`Aturan Sarrus — salin kolom 1 dan 2 di kanan: $$\left|\begin{matrix}${rows}\end{matrix}\right|\begin{matrix}${rows2}\end{matrix}$$`,
        R`Diagonal turun: $${prod(a, e, i)} + ${prod(b, f, g)} + ${prod(c, d, h)} = ${p[0]} + ${P(p[1])} + ${P(p[2])} = ${S1}$`,
        R`Diagonal naik: $${prod(c, e, g)} + ${prod(a, f, h)} + ${prod(b, d, i)} = ${n[0]} + ${P(n[1])} + ${P(n[2])} = ${S2}$`,
        R`$\det A = ${S1} - ${P(S2)} = ${det}$`
      ],
      tips: 'Jika ada baris/kolom yang memuat banyak nol, ekspansi kofaktor sepanjang baris itu lebih cepat dan bisa dipakai untuk mengecek.',
      trap: 'Hasil kali yang memuat bilangan negatif sering salah tanda; tulis setiap faktor negatif dalam kurung.'
    });
  }

  function genInv2() {
    let A, d;
    do { A = rmat(-4, 7); d = U.det2(A); } while (![1, -1, 2, -2, 3].includes(d) || A.flat().filter(v => v === 0).length > 1);
    const [[a, b], [c, e]] = A;
    const adj = [[e, -b], [-c, a]];
    const show = (s, X) => {
      X = U.clean(X);
      if (s === 1) return M(X);
      if (s === -1) return M(U.clean(U.scale(X, -1)));
      return (s < 0 ? '-' : '') + '\\frac{1}{' + Math.abs(s) + '}' + M(X);
    };
    const opt = (s, X, why) => ({ t: '$' + show(s, X) + '$', k: 'I' + JSON.stringify(X.map(r => r.map(v => frac(v, s)))), why });
    const ds = [
      opt(d, [[a, -b], [-c, e]], 'Elemen diagonal utama belum ditukar: a dan d harus bertukar posisi.'),
      opt(d, [[e, b], [c, a]], 'Elemen diagonal samping belum diganti tandanya (b → −b, c → −c).'),
      opt(-d, adj, R`Tanda determinan salah. Seharusnya $\det A = ${d}$.`),
      opt(d, [[e, -c], [-b, a]], 'Posisi −b dan −c tertukar (itu transpos dari invers).')
    ];
    if (Math.abs(d) > 1) ds.unshift(opt(1, adj, R`Adjoin belum dibagi determinan ($\det A = ${d}$).`));
    const inv = adj.map(r => r.map(v => frac(v, d)));
    return finalize({
      kind: 'inv2', bab: 'mat', subLabel: 'Invers 2×2', level: Math.abs(d) > 1 ? 'sedang' : 'mudah',
      q: R`Invers dari matriks $A = ${M(A)}$ adalah ...`,
      ans: opt(d, adj),
      ds,
      fill: () => { const W = adj.map(r => r.slice()); W[rnd(0, 1)][rnd(0, 1)] += rndNZ(-2, 2); return opt(d, W, GEN_EL); },
      steps: [
        R`$\det A = ${P(a)}\cdot ${P(e)} - ${P(b)}\cdot ${P(c)} = ${d} \neq 0$, jadi $A$ memiliki invers.`,
        R`Adjoin: tukar elemen diagonal utama, ganti tanda elemen diagonal samping: $\operatorname{Adj}A = ${M(U.clean(adj))}$.`,
        R`$A^{-1} = \dfrac{1}{\det A}\operatorname{Adj}A = \dfrac{1}{${d}}${M(U.clean(adj))} = ${M(inv)}$`
      ],
      tips: R`Cek cepat: $A\cdot A^{-1}$ harus menghasilkan $I = ${M([[1, 0], [0, 1]])}$.`,
      trap: 'Tertukar antara “menukar” (diagonal utama) dan “mengganti tanda” (diagonal samping), atau lupa membagi determinan.'
    });
  }

  function unimod() {
    const k = pick([-2, -1, 1, 2]), m = pick([-2, -1, 1, 2]);
    let A = Math.random() < 0.5 ? [[1 + k * m, k], [m, 1]] : [[1, k], [m, 1 + k * m]];
    if (Math.random() < 0.3) A = [A[1], A[0]];
    return A;
  }
  function genMatEq() {
    let A, X, B, tries = 0;
    const left = Math.random() < 0.55;
    do {
      A = unimod(); X = rmat(-3, 4);
      B = left ? U.mul(A, X) : U.mul(X, A);
    } while ((B.flat().some(v => Math.abs(v) > 20) || U.eqM(X, U.T(X))) && ++tries < 30);
    const d = U.det2(A); const adj = U.adj2(A); const Ai = U.scale(adj, d);
    return finalize({
      kind: 'matEq', bab: 'mat', subLabel: 'Persamaan Matriks', level: 'sedang',
      q: left
        ? R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Matriks $X$ yang memenuhi $AX = B$ adalah ...`
        : R`Diketahui $A = ${M(A)}$ dan $B = ${M(B)}$. Matriks $X$ yang memenuhi $XA = B$ adalah ...`,
      ans: optM(X),
      ds: [
        optM(left ? U.mul(B, Ai) : U.mul(Ai, B), left ? R`Itu $BA^{-1}$. Karena $A$ di sebelah kiri $X$, invers dikalikan dari kiri: $X = A^{-1}B$.` : R`Itu $A^{-1}B$. Karena $A$ di sebelah kanan $X$, invers dikalikan dari kanan: $X = BA^{-1}$.`),
        optM(U.scale(X, -1), R`Tanda invers salah. Periksa $\det A = ${d}$ sebelum membagi adjoin.`),
        optM(U.T(X), 'Itu transpos dari jawaban yang benar.'),
        optM(left ? U.mul(A, B) : U.mul(B, A), R`Kamu mengalikan dengan $A$, bukan dengan $A^{-1}$.`)
      ],
      fill: fillM(X),
      steps: [
        left ? R`$AX = B \Rightarrow X = A^{-1}B$ (invers dikalikan dari kiri).` : R`$XA = B \Rightarrow X = BA^{-1}$ (invers dikalikan dari kanan).`,
        R`$\det A = ${d}$, sehingga $A^{-1} = \dfrac{1}{${d}}${M(U.clean(adj))} = ${M(U.clean(Ai))}$.`,
        left ? R`$X = A^{-1}B = ${M(U.clean(Ai))}${M(B)} = ${M(X)}$` : R`$X = BA^{-1} = ${M(B)}${M(U.clean(Ai))} = ${M(X)}$`
      ],
      tips: left ? R`Cek dengan mengalikan kembali: $AX$ harus sama dengan $B$.` : R`Cek dengan mengalikan kembali: $XA$ harus sama dengan $B$.`,
      trap: R`Posisi invers mengikuti posisi $A$: $A$ di kiri $X$ → $A^{-1}$ di kiri $B$; $A$ di kanan $X$ → $A^{-1}$ di kanan $B$.`
    });
  }

  function genSpl2() {
    let a, b, c, d, x, y, D;
    do {
      a = rndNZ(-3, 5); b = rndNZ(-3, 5); c = rndNZ(-3, 5); d = rndNZ(-3, 5);
      x = rndNZ(-4, 6); y = rndNZ(-4, 6); D = a * d - b * c;
    } while (D === 0 || x === y);
    const p = a * x + b * y, q = c * x + d * y;
    const Dx = p * d - b * q, Dy = a * q - p * c;
    const o = (X, Y, why) => ({ t: R`$x = ${X},\; y = ${Y}$`, k: 'S' + X + ',' + Y, why });
    const ds = [o(y, x, 'Nilai x dan y tertukar.'), o(-x, -y, R`Tanda $D$ salah (seharusnya $D = ${D}$).`), o(x, -y, 'Salah tanda pada nilai y.')];
    if (Math.abs(D) !== 1) ds.splice(1, 0, o(Dx, Dy, R`Itu $D_x$ dan $D_y$ yang belum dibagi $D = ${D}$.`));
    const e1 = U.lin([[a, 'x'], [b, 'y']]) + ' = ' + p, e2 = U.lin([[c, 'x'], [d, 'y']]) + ' = ' + q;
    return finalize({
      kind: 'spl2', bab: 'mat', subLabel: 'SPL – Aturan Cramer', level: 'sedang',
      q: R`Penyelesaian sistem persamaan $\begin{cases} ${e1} \\ ${e2} \end{cases}$ dengan aturan Cramer adalah ...`,
      ans: o(x, y), ds,
      fill: () => (Math.random() < 0.5 ? o(x + rndNZ(-3, 3), y, GEN_N) : o(x, y + rndNZ(-3, 3), GEN_N)),
      steps: [
        R`Bentuk matriks: $${M([[a, b], [c, d]])}${V('x', 'y')} = ${V(p, q)}$`,
        R`$D = ${Dt([[a, b], [c, d]])} = ${D}$, $\;D_x = ${Dt([[p, b], [q, d]])} = ${Dx}$, $\;D_y = ${Dt([[a, p], [c, q]])} = ${Dy}$`,
        R`$x = \dfrac{D_x}{D} = \dfrac{${Dx}}{${D}} = ${x}$, $\;y = \dfrac{D_y}{D} = \dfrac{${Dy}}{${D}} = ${y}$`
      ],
      tips: R`$D_x$: ganti kolom koefisien $x$ dengan konstanta; $D_y$: ganti kolom koefisien $y$. Cek hasil dengan substitusi ke persamaan pertama.`,
      trap: R`Lupa membagi dengan $D$, atau salah tanda ketika $D$ negatif.`
    });
  }

  /* =====================================================================
     BAB TRANSFORMASI GEOMETRI
     ===================================================================== */
  function genTransPt() {
    const x = rnd(-6, 7), y = rnd(-6, 7), a = rndNZ(-6, 6), b = rndNZ(-6, 6);
    const X = x + a, Y = y + b;
    const mode = pick(['fwd', 'fwd', 'back', 'vec']);
    const diagram = { points: [{ x, y, label: 'P' + U.ptTxt(x, y), role: 'src', pos: 'sw' }, { x: X, y: Y, label: "P'" + U.ptTxt(X, Y), role: 'img' }], arrows: [{ from: [x, y], to: [X, Y] }] };
    const base = { kind: 'transPt', bab: 'trf', subLabel: 'Translasi Titik', diagram };
    if (mode === 'fwd') {
      return finalize(Object.assign(base, {
        level: 'mudah',
        q: R`Bayangan titik $P${pt(x, y)}$ oleh translasi $T = ${V(a, b)}$ adalah ...`,
        ans: optP(X, Y),
        ds: [
          optP(x - a, y - b, 'Vektor translasi dikurangkan; seharusnya ditambahkan.'),
          optP(x + b, y + a, 'Komponen vektor tertukar: komponen atas ditambahkan ke x, komponen bawah ke y.'),
          optP(x + a, y - b, 'Salah tanda pada komponen y.'),
          optP(x - a, y + b, 'Salah tanda pada komponen x.')
        ],
        fill: fillP(X, Y),
        steps: [R`Translasi $T = ${V('a', 'b')}$: $(x, y)\mapsto(x + a,\; y + b)$`, R`$P' = (${x} + ${P(a)},\; ${y} + ${P(b)}) = ${pt(X, Y)}$`],
        tips: 'Bayangan = titik asal + vektor translasi (komponen x dengan x, y dengan y).',
        trap: 'Tanda negatif pada komponen vektor sering terlewat.'
      }));
    }
    if (mode === 'back') {
      return finalize(Object.assign(base, {
        level: 'sedang',
        q: R`Titik $P$ ditranslasi oleh $T = ${V(a, b)}$ menghasilkan bayangan $P'${pt(X, Y)}$. Koordinat titik $P$ adalah ...`,
        ans: optP(x, y),
        ds: [
          optP(X + a, Y + b, 'Vektor translasi ditambahkan; untuk mencari titik asal, kurangkan T dari bayangannya.'),
          optP(X - b, Y - a, 'Komponen vektor tertukar.'),
          optP(X - a, Y + b, 'Salah tanda pada komponen y.'),
          optP(X + a, Y - b, 'Salah tanda pada komponen x.')
        ],
        fill: fillP(x, y),
        steps: [R`$P' = P + T \Rightarrow P = P' - T$`, R`$P = (${X} - ${P(a)},\; ${Y} - ${P(b)}) = ${pt(x, y)}$`],
        tips: 'Mencari titik asal = membalik translasi (kurangkan vektornya).',
        trap: 'Menambahkan vektor lagi saat mencari titik asal.'
      }));
    }
    return finalize(Object.assign(base, {
      level: 'sedang',
      q: R`Titik $P${pt(x, y)}$ ditranslasi oleh $T$ sehingga bayangannya $P'${pt(X, Y)}$. Vektor translasi $T$ adalah ...`,
      ans: optV(a, b),
      ds: [
        optV(-a, -b, R`Itu $P - P'$. Vektor translasi $= P' - P$ (ujung − pangkal).`),
        optV(X + x, Y + y, 'Koordinat dijumlahkan; seharusnya dikurangkan.'),
        optV(b, a, 'Komponen tertukar.'),
        optV(a, -b, 'Salah tanda pada komponen kedua.')
      ],
      fill: () => optV(a + rndNZ(-2, 2), b, GEN_PT),
      steps: [R`$T = P' - P$`, R`$T = ${V(`${X} - ${P(x)}`, `${Y} - ${P(y)}`)} = ${V(a, b)}$`],
      tips: 'Vektor = koordinat ujung dikurangi koordinat pangkal.',
      trap: 'Membalik urutan pengurangan.'
    }));
  }

  function genTransLine() {
    let a, b, c;
    do { a = rnd(1, 5); b = rndNZ(-5, 5); c = rnd(-9, 9); } while (U.gcd(a, b) !== 1);
    const h = rndNZ(-5, 5), k = rndNZ(-5, 5);
    const c2 = c - a * h - b * k;
    const sgn = (n) => (n < 0 ? '-' : '+');
    const [fx, fy] = footO(a, b, c);
    return finalize({
      kind: 'transLine', bab: 'trf', subLabel: 'Translasi Garis', level: 'sedang',
      q: R`Bayangan garis $${U.line(a, b, c, false)}$ oleh translasi $T = ${V(h, k)}$ adalah ...`,
      ans: optL(a, b, c2),
      ds: [
        optL(a, b, c + a * h + b * k, R`Arah substitusi terbalik. Dari $x' = x ${sgn(h)} ${Math.abs(h)}$ diperoleh $x = x' ${sgn(-h)} ${Math.abs(h)}$, bukan sebaliknya.`),
        optL(a, b, c - a * h + b * k, 'Salah tanda pada komponen y saat substitusi.'),
        optL(a, b, c + a * h - b * k, 'Salah tanda pada komponen x saat substitusi.'),
        optL(a, b, c - a * k - b * h, 'Komponen translasi tertukar (h dipakai untuk y, k untuk x).'),
        optL(a, b, c, 'Garis dianggap tidak berubah. Translasi menggeser garis sehingga konstantanya berubah.')
      ],
      fill: () => optL(a, b, c2 + rndNZ(-4, 4), 'Konstanta salah hitung saat menjabarkan.'),
      steps: [
        R`$x' = x ${sgn(h)} ${Math.abs(h)},\; y' = y ${sgn(k)} ${Math.abs(k)} \Rightarrow x = x' ${sgn(-h)} ${Math.abs(h)},\; y = y' ${sgn(-k)} ${Math.abs(k)}$`,
        R`Substitusi: $${a}\left(x' - ${P(h)}\right) + ${P(b)}\left(y' - ${P(k)}\right) + ${P(c)} = 0$`,
        R`Jabarkan dan hilangkan tanda aksen: $${U.line(a, b, c2)}$`,
        R`Cara cepat: konstanta baru $= c - ah - bk = ${c} - ${P(a * h)} - ${P(b * k)} = ${c2}$`
      ],
      tips: 'Translasi tidak mengubah koefisien x dan y (gradien tetap) — opsi dengan koefisien berbeda langsung gugur.',
      trap: R`Mensubstitusikan $x + h$ (arah maju), padahal yang benar $x - h$.`,
      diagram: { lines: [{ a, b, c, role: 'src', label: U.txt(U.line(a, b, c, false)) }, { a, b, c: c2, role: 'img', label: U.txt(U.line(a, b, c2, false)) }], arrows: [{ from: [fx, fy], to: [fx + h, fy + k] }], extra: [[fx, fy], [fx + h, fy + k]] }
    });
  }

  const REFL = {
    X: { name: 'sumbu X', f: (x, y) => [x, -y], rule: R`(x, y)\mapsto(x, -y)`, line: { a: 0, b: 1, c: 0, label: 'sumbu X' }, tip: 'Cermin sumbu X: koordinat y berubah tanda.' },
    Y: { name: 'sumbu Y', f: (x, y) => [-x, y], rule: R`(x, y)\mapsto(-x, y)`, line: { a: 1, b: 0, c: 0, label: 'sumbu Y' }, tip: 'Cermin sumbu Y: koordinat x berubah tanda.' },
    O: { name: 'titik asal $O(0, 0)$', f: (x, y) => [-x, -y], rule: R`(x, y)\mapsto(-x, -y)`, line: null, tip: 'Refleksi titik O sama dengan rotasi 180°: kedua koordinat berubah tanda.' },
    YX: { name: 'garis $y = x$', f: (x, y) => [y, x], rule: R`(x, y)\mapsto(y, x)`, line: { a: 1, b: -1, c: 0, label: 'y = x' }, tip: 'Cermin y = x: cukup tukar koordinat.' },
    YNX: { name: 'garis $y = -x$', f: (x, y) => [-y, -x], rule: R`(x, y)\mapsto(-y, -x)`, line: { a: 1, b: 1, c: 0, label: 'y = −x' }, tip: 'Cermin y = −x: tukar koordinat lalu ubah tanda keduanya.' }
  };
  function genReflPt() {
    const type = pick(['X', 'Y', 'O', 'YX', 'YNX', 'XH', 'YK', 'XH', 'YK', 'YX', 'YNX']);
    let x, y; do { x = rndNZ(-6, 7); y = rndNZ(-6, 7); } while (Math.abs(x) === Math.abs(y));
    let X, Y, name, ds, steps, tips, trap, mirror;
    if (REFL[type]) {
      const T = REFL[type];
      [X, Y] = T.f(x, y); name = T.name; mirror = T.line;
      ds = Object.keys(REFL).filter(k => k !== type).map(k => { const [u, v] = REFL[k].f(x, y); return optP(u, v, R`Itu bayangan refleksi terhadap ${REFL[k].name}, bukan terhadap ${name}.`); });
      steps = [R`Refleksi terhadap ${name}: $${T.rule}$`, R`$A${pt(x, y)} \mapsto A'${pt(z(X), z(Y))}$`];
      tips = T.tip; trap = R`Tertukar antara cermin sumbu X dan sumbu Y, atau antara $y = x$ dan $y = -x$.`;
    } else if (type === 'XH') {
      let h; do { h = rndNZ(-3, 4); } while (h === x);
      X = 2 * h - x; Y = y; name = R`garis $x = ${h}$`; mirror = { a: 1, b: 0, c: -h, label: 'x = ' + U.txt(h) };
      ds = [
        optP(2 * h + x, y, R`Rumus refleksi terhadap $x = h$ adalah $x' = 2h - x$, bukan $2h + x$.`),
        optP(x, 2 * h - y, R`Itu refleksi terhadap garis $y = ${h}$, bukan $x = ${h}$.`),
        optP(-x, y, R`Itu refleksi terhadap sumbu Y ($x = 0$), padahal cerminnya $x = ${h}$.`),
        optP(h - x, y, R`Jarak ke cermin belum dikali 2: $x' = 2h - x$.`)
      ];
      steps = [R`Refleksi terhadap garis $x = h$: $(x, y)\mapsto(2h - x,\; y)$`, R`$x' = 2(${h}) - ${P(x)} = ${X}$, $\;y' = ${y}$ → $A'${pt(X, Y)}$`];
      tips = 'Titik tengah A dan A′ harus terletak pada cermin: (x + x′)/2 = h.'; trap = R`Memakai $2h + x$ atau mengubah koordinat $y$.`;
    } else {
      let k; do { k = rndNZ(-3, 4); } while (k === y);
      X = x; Y = 2 * k - y; name = R`garis $y = ${k}$`; mirror = { a: 0, b: 1, c: -k, label: 'y = ' + U.txt(k) };
      ds = [
        optP(x, 2 * k + y, R`Rumus refleksi terhadap $y = k$ adalah $y' = 2k - y$, bukan $2k + y$.`),
        optP(2 * k - x, y, R`Itu refleksi terhadap garis $x = ${k}$, bukan $y = ${k}$.`),
        optP(x, -y, R`Itu refleksi terhadap sumbu X ($y = 0$), padahal cerminnya $y = ${k}$.`),
        optP(x, k - y, R`Jarak ke cermin belum dikali 2: $y' = 2k - y$.`)
      ];
      steps = [R`Refleksi terhadap garis $y = k$: $(x, y)\mapsto(x,\; 2k - y)$`, R`$x' = ${x}$, $\;y' = 2(${k}) - ${P(y)} = ${Y}$ → $A'${pt(X, Y)}$`];
      tips = 'Titik tengah A dan A′ harus terletak pada cermin: (y + y′)/2 = k.'; trap = R`Memakai $2k + y$ atau mengubah koordinat $x$.`;
    }
    const diagram = {
      lines: mirror ? [Object.assign({ role: 'mirror' }, mirror)] : [],
      points: [{ x, y, label: 'A' + U.ptTxt(x, y), role: 'src' }, { x: z(X), y: z(Y), label: "A'" + U.ptTxt(z(X), z(Y)), role: 'img', pos: 'sw' }].concat(type === 'O' ? [{ x: 0, y: 0, role: 'ctr' }] : []),
      segs: [{ from: [x, y], to: [z(X), z(Y)] }]
    };
    return finalize({
      kind: 'reflPt', bab: 'trf', subLabel: 'Refleksi', level: (type === 'XH' || type === 'YK') ? 'sedang' : 'mudah',
      q: R`Bayangan titik $A${pt(x, y)}$ oleh pencerminan terhadap ${name} adalah ...`,
      ans: optP(X, Y), ds, fill: fillP(X, Y), steps, tips, trap, diagram
    });
  }

  const ROT = { 90: (x, y) => [-y, x], 180: (x, y) => [-x, -y], 270: (x, y) => [y, -x] };
  const RULE = { 90: R`(x, y)\mapsto(-y, x)`, 180: R`(x, y)\mapsto(-x, -y)`, 270: R`(x, y)\mapsto(y, -x)` };
  function genRotPt() {
    const theta = pick([90, 90, 180, 270]);
    const ccw = theta === 180 ? true : Math.random() < 0.6;
    const eff = ccw ? theta : (360 - theta) % 360;
    const withC = Math.random() < 0.45;
    const a = withC ? rndNZ(-3, 4) : 0, b = withC ? rndNZ(-3, 4) : 0;
    let x, y; do { x = rnd(-5, 6); y = rnd(-5, 6); } while ((x === a && y === b) || (x === 0 && y === 0));
    const [u, v] = ROT[eff](x - a, y - b);
    const X = u + a, Y = v + b;
    const ds = [];
    const opp = (360 - eff) % 360;
    if (opp !== eff) { const [s, t] = ROT[opp](x - a, y - b); ds.push(optP(s + a, t + b, R`Arah rotasi terbalik. ${ccw ? 'Berlawanan arah jarum jam = sudut positif.' : R`Searah jarum jam = sudut negatif, jadi $-${theta}^\circ$ setara $${eff}^\circ$.`}`)); }
    if (withC) {
      ds.push(optP(u, v, R`Pusat belum dikembalikan: setelah diputar, tambahkan lagi koordinat pusat $${pt(a, b)}$.`));
      const [s, t] = ROT[eff](x, y); ds.push(optP(s, t, R`Pusat rotasi diabaikan (dianggap $O$). Geser dulu titik terhadap pusat $${pt(a, b)}$.`));
    }
    [90, 180, 270].filter(g => g !== eff && g !== opp).forEach(g => { const [s, t] = ROT[g](x - a, y - b); ds.push(optP(s + a, t + b, R`Itu hasil rotasi $${g}^\circ$, bukan $${eff}^\circ$.`)); });
    ds.push(optP(Y, X, 'Koordinat bayangan tertukar.'));
    const dirTxt = theta === 180 ? '' : (ccw ? ' berlawanan arah jarum jam' : ' searah jarum jam');
    const steps = [];
    if (!ccw) steps.push(R`Rotasi $${theta}^\circ$ searah jarum jam = rotasi $-${theta}^\circ$, setara $${eff}^\circ$ berlawanan arah jarum jam.`);
    steps.push(R`Rotasi $${eff}^\circ$ pusat $O$: $${RULE[eff]}$`);
    if (withC) {
      steps.push(R`Geser terhadap pusat: $P - C = (${x} - ${P(a)},\; ${y} - ${P(b)}) = ${pt(x - a, y - b)}$`);
      steps.push(R`Putar: $${pt(x - a, y - b)} \mapsto ${pt(z(u), z(v))}$`);
      steps.push(R`Kembalikan pusat: $(${z(u)} + ${P(a)},\; ${z(v)} + ${P(b)}) = ${pt(z(X), z(Y))}$`);
    } else {
      steps.push(R`$P${pt(x, y)} \mapsto P'${pt(z(X), z(Y))}$`);
    }
    return finalize({
      kind: 'rotPt', bab: 'trf', subLabel: 'Rotasi', level: withC ? 'hots' : (ccw ? 'mudah' : 'sedang'),
      q: R`Titik $P${pt(x, y)}$ dirotasi sejauh $${theta}^\circ$${dirTxt} dengan pusat ${withC ? R`$C${pt(a, b)}$` : '$O(0, 0)$'}. Bayangan titik $P$ adalah ...`,
      ans: optP(X, Y), ds, fill: fillP(X, Y), steps,
      tips: withC ? 'Rotasi pusat C: geser → putar → kembalikan. Cek: jarak CP harus sama dengan CP′.' : 'Hafalkan: 90° → (−y, x), 180° → (−x, −y), 270°/−90° → (y, −x).',
      trap: withC ? 'Lupa menambahkan kembali koordinat pusat di langkah terakhir.' : 'Tertukar arah: searah jarum jam adalah sudut negatif.',
      diagram: {
        points: [{ x, y, label: 'P' + U.ptTxt(x, y), role: 'src' }, { x: z(X), y: z(Y), label: "P'" + U.ptTxt(z(X), z(Y)), role: 'img', pos: 'nw' }, { x: a, y: b, label: withC ? 'C' + U.ptTxt(a, b) : '', role: 'ctr', pos: 'se' }],
        segs: [{ from: [a, b], to: [x, y] }, { from: [a, b], to: [z(X), z(Y)] }],
        arrows: [{ from: [x, y], to: [z(X), z(Y)], curve: true }]
      }
    });
  }

  function genDilPt() {
    const kc = pick([2, 3, -2, -3, 0.5, -0.5]);
    const fr = Math.abs(kc) === 0.5;
    const kTex = fr ? (kc < 0 ? R`-\tfrac12` : R`\tfrac12`) : String(kc);
    const withC = Math.random() < 0.5;
    let a = 0, b = 0, x, y;
    if (fr) {
      if (withC) { a = 2 * rndNZ(-2, 2); b = 2 * rnd(-2, 2); }
      do { x = 2 * rnd(-4, 4); y = 2 * rnd(-4, 4); } while (x === a && y === b);
    } else {
      if (withC) { a = rndNZ(-3, 4); b = rndNZ(-3, 4); }
      do { x = rnd(-5, 6); y = rnd(-5, 6); } while (x === a && y === b);
    }
    const X = z(a + kc * (x - a)), Y = z(b + kc * (y - b));
    let ds;
    if (withC) {
      ds = [
        optP(kc * x, kc * y, R`Pusat diabaikan (dianggap $O$). Gunakan $P' = C + k(P - C)$.`),
        optP(kc * (x - a), kc * (y - b), 'Pusat belum ditambahkan kembali di langkah terakhir.'),
        optP(kc * x + a, kc * y + b, R`Rumus salah: $kP + C$. Yang benar $C + k(P - C)$.`),
        optP(a - kc * (x - a), b - kc * (y - b), 'Tanda faktor skala terbalik.')
      ];
    } else {
      ds = [
        optP(-kc * x, -kc * y, 'Tanda faktor skala diabaikan/terbalik.'),
        optP(kc * x, y, 'Hanya koordinat x yang dikali k.'),
        optP(x, kc * y, 'Hanya koordinat y yang dikali k.')
      ];
      if (!fr) ds.push(optP(x + kc, y + kc, 'Koordinat ditambah k, padahal seharusnya dikali k.'));
    }
    const ctrTex = withC ? R`$C${pt(a, b)}$` : '$O(0, 0)$';
    const steps = withC ? [
      R`Rumus dilatasi pusat $C(a, b)$: $P' = C + k(P - C)$`,
      R`$P - C = (${x} - ${P(a)},\; ${y} - ${P(b)}) = ${pt(x - a, y - b)}$`,
      R`$k(P - C) = ${kTex}${pt(x - a, y - b)} = ${pt(z(kc * (x - a)), z(kc * (y - b)))}$`,
      R`$P' = ${pt(a, b)} + ${pt(z(kc * (x - a)), z(kc * (y - b)))} = ${pt(X, Y)}$`
    ] : [
      R`Dilatasi $[O, k]$: $(x, y)\mapsto(kx, ky)$`,
      R`$P' = \left(${kTex}\cdot ${P(x)},\; ${kTex}\cdot ${P(y)}\right) = ${pt(X, Y)}$`
    ];
    return finalize({
      kind: 'dilPt', bab: 'trf', subLabel: 'Dilatasi', level: withC ? 'sedang' : 'mudah',
      q: R`Bayangan titik $P${pt(x, y)}$ oleh dilatasi dengan pusat ${ctrTex} dan faktor skala $k = ${kTex}$ adalah ...`,
      ans: optP(X, Y), ds, fill: fillP(X, Y), steps,
      tips: withC ? 'Titik C, P, dan P′ selalu segaris, dengan CP′ = |k| × CP.' : 'Pusat O: kalikan kedua koordinat dengan k (termasuk tandanya).',
      trap: withC ? 'Mengalikan k langsung ke titik P tanpa memperhitungkan pusat.' : 'Untuk k negatif, bayangan berada di seberang pusat — tanda kedua koordinat ikut berubah.',
      diagram: { points: [{ x: a, y: b, label: withC ? 'C' + U.ptTxt(a, b) : '', role: 'ctr', pos: 'se' }, { x, y, label: 'P' + U.ptTxt(x, y), role: 'src' }, { x: X, y: Y, label: "P'" + U.ptTxt(X, Y), role: 'img', pos: 'nw' }], segs: [{ from: [a, b], to: [x, y] }, { from: [a, b], to: [X, Y] }] }
    });
  }

  function genMatPt() {
    let Mx; do { Mx = rmat(-3, 4); } while (U.det2(Mx) === 0 || U.eqM(Mx, U.T(Mx)));
    const d = U.det2(Mx);
    const x = rndNZ(-5, 6), y = rndNZ(-5, 6);
    const [[p, q], [r, s]] = Mx;
    const X = p * x + q * y, Y = r * x + s * y;
    if (Math.abs(d) === 1 && Math.random() < 0.5) {
      const Mi = U.scale(U.adj2(Mx), d);
      return finalize({
        kind: 'matPt', bab: 'trf', subLabel: 'Transformasi Matriks', level: 'hots',
        q: R`Titik $P$ ditransformasikan oleh matriks $${M(Mx)}$ sehingga bayangannya $P'${pt(X, Y)}$. Koordinat titik $P$ adalah ...`,
        ans: optP(x, y),
        ds: [
          optP(p * X + q * Y, r * X + s * Y, R`Kamu mengalikan bayangan dengan $M$; untuk mencari titik asal gunakan $M^{-1}$.`),
          optP(-x, -y, R`Tanda invers salah (periksa $\det M = ${d}$).`),
          optP(y, x, 'Koordinat tertukar.'),
          optP(x, -y, 'Salah tanda pada koordinat y.')
        ],
        fill: fillP(x, y),
        steps: [
          R`$${V("x'", "y'")} = M${V('x', 'y')} \Rightarrow ${V('x', 'y')} = M^{-1}${V("x'", "y'")}$`,
          R`$\det M = ${d}$, $M^{-1} = ${M(U.clean(Mi))}$`,
          R`$${V('x', 'y')} = ${M(U.clean(Mi))}${V(X, Y)} = ${V(x, y)}$`
        ],
        tips: 'Cek dengan mengalikan M ke jawabanmu: hasilnya harus P′.',
        trap: 'Mengalikan M lagi, bukan M⁻¹.'
      });
    }
    return finalize({
      kind: 'matPt', bab: 'trf', subLabel: 'Transformasi Matriks', level: 'mudah',
      q: R`Bayangan titik $P${pt(x, y)}$ oleh transformasi matriks $${M(Mx)}$ adalah ...`,
      ans: optP(X, Y),
      ds: [
        optP(p * x + r * y, q * x + s * y, 'Baris dan kolom matriks tertukar (kamu memakai kolom sebagai baris).'),
        optP(p * y + q * x, r * y + s * x, 'Koordinat x dan y tertukar sebelum dikalikan.'),
        optP(Y, X, 'Koordinat bayangan tertukar.'),
        optP(p * x, s * y, 'Hanya elemen diagonal utama yang dipakai.')
      ],
      fill: fillP(X, Y),
      steps: [
        R`$${V("x'", "y'")} = ${M(Mx)}${V(x, y)}$`,
        R`$x' = ${P(p)}\cdot ${P(x)} + ${P(q)}\cdot ${P(y)} = ${X}$`,
        R`$y' = ${P(r)}\cdot ${P(x)} + ${P(s)}\cdot ${P(y)} = ${Y}$`,
        R`Jadi $P'${pt(X, Y)}$`
      ],
      tips: 'Baris pertama matriks menghasilkan x′, baris kedua menghasilkan y′.',
      trap: 'Mengalikan dengan kolom, bukan baris.'
    });
  }

  const LT = {
    X: { name: 'pencerminan terhadap sumbu X', xs: "x'", ys: "(-y')", sub: R`x = x',\; y = -y'`, f: (a, b, c) => [a, -b, c], mirror: { a: 0, b: 1, c: 0, label: 'sumbu X' } },
    Y: { name: 'pencerminan terhadap sumbu Y', xs: "(-x')", ys: "y'", sub: R`x = -x',\; y = y'`, f: (a, b, c) => [-a, b, c], mirror: { a: 1, b: 0, c: 0, label: 'sumbu Y' } },
    O: { name: 'pencerminan terhadap titik asal $O$', xs: "(-x')", ys: "(-y')", sub: R`x = -x',\; y = -y'`, f: (a, b, c) => [-a, -b, c] },
    YX: { name: 'pencerminan terhadap garis $y = x$', xs: "y'", ys: "x'", sub: R`x = y',\; y = x'`, f: (a, b, c) => [b, a, c], mirror: { a: 1, b: -1, c: 0, label: 'y = x' } },
    YNX: { name: 'pencerminan terhadap garis $y = -x$', xs: "(-y')", ys: "(-x')", sub: R`x = -y',\; y = -x'`, f: (a, b, c) => [-b, -a, c], mirror: { a: 1, b: 1, c: 0, label: 'y = −x' } },
    R90: { name: 'rotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O$', xs: "y'", ys: "(-x')", sub: R`x = y',\; y = -x'`, f: (a, b, c) => [-b, a, c] },
    R270: { name: 'rotasi $90^\circ$ searah jarum jam dengan pusat $O$', xs: "(-y')", ys: "x'", sub: R`x = -y',\; y = x'`, f: (a, b, c) => [b, -a, c] },
    D2: { name: 'dilatasi $[O, 2]$', xs: R`\left(\tfrac12x'\right)`, ys: R`\left(\tfrac12y'\right)`, sub: R`x = \tfrac12x',\; y = \tfrac12y'`, f: (a, b, c) => [a, b, 2 * c], k: 2 },
    D3: { name: 'dilatasi $[O, 3]$', xs: R`\left(\tfrac13x'\right)`, ys: R`\left(\tfrac13y'\right)`, sub: R`x = \tfrac13x',\; y = \tfrac13y'`, f: (a, b, c) => [a, b, 3 * c], k: 3 }
  };
  function genLineTrf() {
    let a, b, c;
    do { a = rnd(1, 5); b = rndNZ(-5, 5); c = rndNZ(-9, 9); } while (U.gcd(a, b) !== 1 || Math.abs(a) === Math.abs(b));
    const key = pick(Object.keys(LT));
    const T = LT[key];
    const [A2, B2, C2] = T.f(a, b, c);
    const others = shuffle(Object.keys(LT).filter(k => k !== key));
    // prioritaskan pengecoh yang paling "menjebak"
    const prio = { R90: ['R270', 'YX', 'Y'], R270: ['R90', 'YNX', 'X'], YX: ['YNX', 'R90'], YNX: ['YX', 'R270'], X: ['Y', 'O'], Y: ['X', 'O'], O: ['X', 'Y'], D2: ['D3'], D3: ['D2'] }[key] || [];
    others.sort((u, v) => (prio.includes(v) ? 1 : 0) - (prio.includes(u) ? 1 : 0));
    const ds = [];
    if (T.k) ds.push(optL(T.k * a, T.k * b, c, R`Arah substitusi terbalik: dari $x' = ${T.k}x$ diperoleh $x = \tfrac{x'}{${T.k}}$, bukan $x = ${T.k}x'$.`));
    others.forEach(k2 => {
      const [u, v, w] = LT[k2].f(a, b, c);
      let why = R`Itu bayangan oleh ${LT[k2].name}.`;
      if ((key === 'R90' && k2 === 'R270') || (key === 'R270' && k2 === 'R90')) why = R`Kamu mensubstitusikan rumus maju (mengganti $x, y$ dengan bayangannya), sehingga hasilnya seperti rotasi arah sebaliknya. Gunakan $x, y$ yang dinyatakan dalam $x', y'$.`;
      ds.push(optL(u, v, w, why));
    });
    const coef = (n, first) => first ? (n === 1 ? '' : n === -1 ? '-' : String(n)) : (n < 0 ? ' - ' : ' + ') + (Math.abs(n) === 1 ? '' : Math.abs(n));
    const subExpr = coef(a, true) + T.xs + coef(b, false) + T.ys + (c < 0 ? ' - ' : ' + ') + Math.abs(c) + ' = 0';
    const lines = [{ a, b, c, role: 'src', label: U.txt(U.line(a, b, c, false)) }, { a: A2, b: B2, c: C2, role: 'img', label: U.txt(U.line(A2, B2, C2)) }];
    if (T.mirror) lines.unshift(Object.assign({ role: 'mirror' }, T.mirror));
    return finalize({
      kind: 'lineTrf', bab: 'trf', subLabel: 'Transformasi Garis', level: key[0] === 'R' || key[0] === 'D' ? 'hots' : 'sedang',
      q: R`Bayangan garis $${U.line(a, b, c, false)}$ oleh ${T.name} adalah ...`,
      ans: optL(A2, B2, C2), ds,
      fill: () => optL(A2, B2, C2 + rndNZ(-4, 4), 'Konstanta salah hitung.'),
      steps: [
        R`Nyatakan $x, y$ dalam $x', y'$: $${T.sub}$`,
        R`Substitusi ke garis asal: $${subExpr}$`,
        R`Sederhanakan dan hilangkan tanda aksen: $${U.line(A2, B2, C2)}$`
      ],
      tips: 'Cek dengan satu titik: ambil titik pada garis asal, transformasikan, lalu periksa apakah memenuhi jawabanmu.',
      trap: 'Memasukkan rumus maju (bayangan) langsung ke persamaan garis — yang benar memakai invers transformasinya.',
      diagram: { lines, points: [{ x: 0, y: 0, role: 'ctr' }], extra: [footO(a, b, c), footO(A2, B2, C2)] }
    });
  }

  const PT_T = [
    { id: 'RX', name: 'refleksi terhadap sumbu X', short: 'Refleksi sumbu X', f: (x, y) => [x, -y], M: [[1, 0], [0, -1]] },
    { id: 'RY', name: 'refleksi terhadap sumbu Y', short: 'Refleksi sumbu Y', f: (x, y) => [-x, y], M: [[-1, 0], [0, 1]] },
    { id: 'RYX', name: 'refleksi terhadap garis $y = x$', short: 'Refleksi y = x', f: (x, y) => [y, x], M: [[0, 1], [1, 0]] },
    { id: 'RYNX', name: 'refleksi terhadap garis $y = -x$', short: 'Refleksi y = −x', f: (x, y) => [-y, -x], M: [[0, -1], [-1, 0]] },
    { id: 'R90', name: R`rotasi $90^\circ$ berlawanan arah jarum jam (pusat $O$)`, short: 'Rotasi 90°', f: (x, y) => [-y, x], M: [[0, -1], [1, 0]] },
    { id: 'R270', name: R`rotasi $90^\circ$ searah jarum jam (pusat $O$)`, short: 'Rotasi −90°', f: (x, y) => [y, -x], M: [[0, 1], [-1, 0]] },
    { id: 'R180', name: R`rotasi $180^\circ$ (pusat $O$)`, short: 'Rotasi 180°', f: (x, y) => [-x, -y], M: [[-1, 0], [0, -1]] }
  ];
  const mkDil = (k) => ({ id: 'D', name: R`dilatasi $[O, ${k}]$`, short: 'Dilatasi [O, ' + U.txt(k) + ']', f: (x, y) => [k * x, k * y], M: [[k, 0], [0, k]], dil: true });
  const mkTr = (a, b) => ({ id: 'T', name: R`translasi $${V(a, b)}$`, short: 'Translasi (' + U.txt(a) + ', ' + U.txt(b) + ')', f: (x, y) => [x + a, y + b], M: null, tr: true });
  const pickT = () => { const r = Math.random(); if (r < 0.7) return pick(PT_T); if (r < 0.85) return mkDil(pick([2, 3, -2])); return mkTr(rndNZ(-4, 4), rndNZ(-4, 4)); };

  function genCompPt() {
    for (let tries = 0; tries < 40; tries++) {
      const t1 = pickT(), t2 = pickT();
      if (t1.id === t2.id) continue;
      let x, y; do { x = rndNZ(-5, 5); y = rndNZ(-5, 5); } while (Math.abs(x) === Math.abs(y));
      const P1 = t1.f(x, y).map(z), P2 = t2.f(P1[0], P1[1]).map(z);
      const T2first = t2.f(x, y).map(z), Rv = t1.f(T2first[0], T2first[1]).map(z);
      if (Rv[0] === P2[0] && Rv[1] === P2[1]) continue;
      const linear = !t1.tr && !t2.tr;
      const flow = { type: 'flow', title: 'T₂ ∘ T₁ (T₁ dulu)', nodes: ['P' + U.ptTxt(x, y), "P'" + U.ptTxt(P1[0], P1[1]), "P''" + U.ptTxt(P2[0], P2[1])], edges: ['T₁: ' + t1.short, 'T₂: ' + t2.short] };
      if (linear && Math.random() < 0.3) {
        const Mc = U.mul(t2.M, t1.M), Mr = U.mul(t1.M, t2.M);
        if (U.eqM(Mc, Mr)) continue;
        return finalize({
          kind: 'compMat', bab: 'trf', subLabel: 'Komposisi Transformasi', level: 'hots',
          q: R`Matriks tunggal yang mewakili ${t1.name} dilanjutkan dengan ${t2.name} adalah ...`,
          ans: optM(Mc),
          ds: [
            optM(Mr, R`Urutan perkalian terbalik. Matriks komposisi $T_2\circ T_1$ adalah $M_2M_1$ (yang dikerjakan terakhir ditulis paling kiri).`),
            optM(t1.M, R`Itu hanya matriks $T_1$.`),
            optM(t2.M, R`Itu hanya matriks $T_2$.`),
            optM(U.add(t1.M, t2.M), 'Matriks komposisi diperoleh dengan perkalian, bukan penjumlahan.')
          ],
          fill: fillM(Mc),
          steps: [
            R`$M_1$ (${t1.short}) $= ${M(t1.M)}$ dan $M_2$ (${t2.short}) $= ${M(t2.M)}$`,
            R`Komposisi $T_2\circ T_1$: $M = M_2M_1 = ${M(t2.M)}${M(t1.M)} = ${M(U.clean(Mc))}$`
          ],
          tips: 'Baca “T₁ dilanjutkan T₂” sebagai T₂∘T₁, lalu tulis matriksnya dari kanan ke kiri: M₂·M₁.',
          trap: R`Menulis $M_1M_2$. Perkalian matriks tidak komutatif sehingga urutan sangat menentukan.`,
          diagram: flow
        });
      }
      const steps = [
        R`Transformasi pertama (${t1.short}): $P${pt(x, y)} \mapsto P'${pt(P1[0], P1[1])}$`,
        R`Transformasi kedua (${t2.short}): $P'${pt(P1[0], P1[1])} \mapsto P''${pt(P2[0], P2[1])}$`
      ];
      if (linear) { const Mc = U.clean(U.mul(t2.M, t1.M)); steps.push(R`Cek dengan matriks: $M_2M_1 = ${M(Mc)}$ dan $${M(Mc)}${V(x, y)} = ${V(P2[0], P2[1])}$ ✓`); }
      return finalize({
        kind: 'compPt', bab: 'trf', subLabel: 'Komposisi Transformasi', level: 'hots',
        q: R`Titik $P${pt(x, y)}$ ditransformasikan oleh ${t1.name}, kemudian dilanjutkan dengan ${t2.name}. Bayangan akhir titik $P$ adalah ...`,
        ans: optP(P2[0], P2[1]),
        ds: [
          optP(Rv[0], Rv[1], R`Urutan transformasi terbalik: transformasi kedua dikerjakan lebih dulu.`),
          optP(P1[0], P1[1], 'Itu baru hasil transformasi pertama.'),
          optP(T2first[0], T2first[1], 'Transformasi pertama terlewat; hanya transformasi kedua yang dikerjakan.'),
          optP(P2[1], P2[0], 'Koordinat bayangan akhir tertukar.')
        ],
        fill: fillP(P2[0], P2[1]),
        steps,
        tips: 'Kerjakan bertahap dan tulis titik antara P′ agar urutan tidak tertukar.',
        trap: R`Membaca $T_2\circ T_1$ dari kiri ($T_2$ dulu). Yang benar dari kanan: $T_1$ dulu.`,
        diagram: [flow, { points: [{ x, y, label: 'P' + U.ptTxt(x, y), role: 'src' }, { x: P1[0], y: P1[1], label: "P'", role: 'img', pos: 'se' }, { x: P2[0], y: P2[1], label: "P''" + U.ptTxt(P2[0], P2[1]), role: 'img2', pos: 'nw' }, { x: 0, y: 0, role: 'ctr' }], arrows: [{ from: [x, y], to: P1 }, { from: P1, to: P2 }] }]
      });
    }
    return genReflPt();
  }

  /* =====================================================================
     API
     ===================================================================== */
  const GENS = {
    mat: [genMatAddSub, genMatMul, genMatEqual, genDet2, genDet3, genInv2, genMatEq, genSpl2],
    trf: [genTransPt, genTransLine, genReflPt, genRotPt, genDilPt, genMatPt, genLineTrf, genCompPt]
  };
  let lastGen = null;
  function run(g) {
    for (let i = 0; i < 5; i++) {
      try { const q = g(); if (q && q.ans >= 0 && q.opts.length === 5) return q; } catch (e) { console.error('Generator error', e); }
    }
    return genTransPt();
  }
  function listFor(topic) { return topic === 'mat' ? GENS.mat : topic === 'trf' ? GENS.trf : GENS.mat.concat(GENS.trf); }
  function generate(topic) {
    const list = listFor(topic);
    let g; do { g = pick(list); } while (g === lastGen && list.length > 1);
    lastGen = g;
    return run(g);
  }
  function quiz(topic, n) {
    let bag = [];
    if (topic === 'mix') {
      const m = shuffle(GENS.mat), t = shuffle(GENS.trf);
      for (let i = 0; i < Math.max(m.length, t.length); i++) { if (m[i]) bag.push(m[i]); if (t[i]) bag.push(t[i]); }
    } else bag = shuffle(listFor(topic));
    const out = [];
    for (let i = 0; i < n; i++) out.push(run(bag[i % bag.length]));
    return out;
  }

  window.Gen = {
    generate, quiz,
    // helper dipakai ulang oleh kisi-gen.js
    H: { finalize, optM, optN, optP, optL, optV, fillM, fillP, fillN, footO, rmat, unimod, z, ROT, RULE, LT, PT_T, GEN_EL, GEN_PT, GEN_N }
  };
})();
