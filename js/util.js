/* =========================================================================
   util.js — helper matematika & LaTeX yang dipakai bersama oleh
   materi-data.js, bank-soal.js, generator.js, dan app.js
   ========================================================================= */
(function () {
  'use strict';
  const U = {};

  /* ---------- angka & acak ---------- */
  U.gcd = function (a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  };
  U.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  U.rndNZ = (a, b) => { let v; do { v = U.rnd(a, b); } while (v === 0); return v; };
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  /** bilangan negatif diberi kurung: (-3) */
  U.paren = (n) => (typeof n === 'number' && n < 0) ? '(' + n + ')' : String(n);

  /** pecahan LaTeX yang sudah disederhanakan */
  U.frac = function (n, d) {
    if (d === 0) return '\\text{tak terdefinisi}';
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  };

  /* ---------- notasi LaTeX ---------- */
  U.M = (rows) => '\\begin{pmatrix}' + rows.map(r => r.join(' & ')).join(' \\\\ ') + '\\end{pmatrix}';
  U.Dt = (rows) => '\\begin{vmatrix}' + rows.map(r => r.join(' & ')).join(' \\\\ ') + '\\end{vmatrix}';
  U.V = (...a) => U.M(a.map(x => [x]));
  U.pt = (x, y) => '(' + x + ', ' + y + ')';
  /** teks polos (untuk label SVG) dengan tanda minus tipografis */
  U.txt = (n) => String(n).replace(/-/g, '−');
  U.ptTxt = (x, y) => '(' + U.txt(x) + ', ' + U.txt(y) + ')';

  /* ---------- operasi matriks ---------- */
  U.mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
  U.add = (A, B) => A.map((r, i) => r.map((v, j) => v + B[i][j]));
  U.sub = (A, B) => A.map((r, i) => r.map((v, j) => v - B[i][j]));
  U.scale = (A, k) => A.map(r => r.map(v => v * k));
  U.T = (A) => A[0].map((_, j) => A.map(r => r[j]));
  U.det2 = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
  U.det3 = (A) =>
    A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) -
    A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) +
    A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  U.adj2 = (A) => [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]];
  U.eqM = (A, B) => JSON.stringify(A) === JSON.stringify(B);
  U.clean = (A) => A.map(r => r.map(v => (v === 0 ? 0 : v))); // buang -0

  /* ---------- bentuk aljabar ---------- */
  /** terms: [[koef, 'x'], [koef, 'y'], [konstanta, '']] -> "2x - 3y + 6" */
  U.lin = function (terms) {
    let s = '';
    terms.forEach(([c, v]) => {
      if (c === 0) return;
      const abs = Math.abs(c);
      const body = v ? (abs === 1 ? v : abs + v) : String(abs);
      if (s === '') s = (c < 0 ? '-' : '') + body;
      else s += (c < 0 ? ' - ' : ' + ') + body;
    });
    return s || '0';
  };
  /** normalisasi persamaan garis ax+by+c=0: dibagi FPB, koef. pertama positif */
  U.normLine = function (a, b, c) {
    const g = U.gcd(U.gcd(a, b), c) || 1;
    a /= g; b /= g; c /= g;
    if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
    return [a + 0, b + 0, c + 0];
  };
  U.line = function (a, b, c, norm) {
    if (norm !== false) [a, b, c] = U.normLine(a, b, c);
    return U.lin([[a, 'x'], [b, 'y'], [c, '']]) + ' = 0';
  };
  U.lineKey = (a, b, c) => 'L' + U.normLine(a, b, c).join(',');

  window.U = U;
})();
