/* =========================================================================
   materi-data.js — Tab 1 (Ringkasan Konsep & Rumus Inti) dan
                    Tab 2 (Contoh Soal & Pembahasan Jadi / Worked Examples)
   Semua notasi matriks memakai \begin{pmatrix}...\end{pmatrix}.
   ========================================================================= */
(function () {
  'use strict';
  const R = String.raw;
  const { M, V, Dt } = U;
  const D = (spec) => Diagrams.render(spec);

  /* =======================================================================
     TAB 1 — RINGKASAN MATERI
     ======================================================================= */
  const MATERI = [
    /* -------------------------- MATRIKS -------------------------- */
    {
      id: 'm1', bab: 'mat', icon: 'grid_view', title: 'Pengertian, Ordo & Jenis Matriks',
      html: R`
<p><b>Matriks</b> adalah susunan bilangan berbentuk persegi panjang yang diatur dalam <b>baris</b> dan <b>kolom</b>, diapit tanda kurung. Matriks diberi nama huruf kapital ($A, B, C, \dots$).</p>
<div class="def">
  <b>Ordo</b> matriks = banyak baris × banyak kolom. Elemen baris ke-$i$ kolom ke-$j$ ditulis $a_{ij}$.
  $$A = ${M([[2, -1, 0], [5, 3, 4]])} \;\Rightarrow\; \text{ordo } 2\times 3,\quad a_{12} = -1,\quad a_{23} = 4$$
</div>
<p><b>Syarat penting:</b> setiap baris harus memiliki banyak elemen yang sama. Susunan yang barisnya “bolong” atau tidak rata <b>bukan matriks</b>. Matriks $1\times 1$ seperti $(7)$ tetap sah.</p>
<div class="table-wrap"><table class="tbl">
<thead><tr><th>Jenis</th><th>Ciri</th><th>Contoh</th></tr></thead>
<tbody>
<tr><td>Matriks baris</td><td>Hanya 1 baris (ordo $1\times n$)</td><td>$${M([[3, -7, 4]])}$</td></tr>
<tr><td>Matriks kolom</td><td>Hanya 1 kolom (ordo $m\times 1$)</td><td>$${V(5, 6, 7)}$</td></tr>
<tr><td>Matriks persegi</td><td>Banyak baris = banyak kolom</td><td>$${M([[9, 8], [7, 6]])}$</td></tr>
<tr><td>Matriks nol $O$</td><td>Semua elemen 0</td><td>$${M([[0, 0], [0, 0]])}$</td></tr>
<tr><td>Segitiga atas</td><td>Persegi, elemen <i>di bawah</i> diagonal utama = 0</td><td>$${M([[6, 2, 8], [0, 6, 5], [0, 0, 9]])}$</td></tr>
<tr><td>Segitiga bawah</td><td>Persegi, elemen <i>di atas</i> diagonal utama = 0</td><td>$${M([[4, 0, 0], [1, 2, 0], [3, 5, 7]])}$</td></tr>
<tr><td>Diagonal</td><td>Selain diagonal utama semuanya 0</td><td>$${M([[7, 0, 0], [0, 8, 0], [0, 0, 9]])}$</td></tr>
<tr><td>Skalar</td><td>Diagonal dengan elemen diagonal sama</td><td>$${M([[5, 0], [0, 5]])}$</td></tr>
<tr><td>Identitas $I$</td><td>Diagonal dengan semua elemen diagonal = 1</td><td>$${M([[1, 0, 0], [0, 1, 0], [0, 0, 1]])}$</td></tr>
<tr><td>Simetris</td><td>$A = A^T$ (elemen $a_{ij} = a_{ji}$)</td><td>$${M([[3, 7], [7, 4]])}$</td></tr>
</tbody></table></div>
<p class="small muted">Hierarki: identitas ⊂ skalar ⊂ diagonal ⊂ segitiga (atas & bawah). Jika ditanya “jenis yang paling tepat”, pilih yang paling khusus.</p>`
    },
    {
      id: 'm2', bab: 'mat', icon: 'swap_horiz', title: 'Transpos & Kesamaan Dua Matriks',
      html: R`
<div class="def"><b>Transpos</b> $A^T$ (atau $A^t$, $A'$): baris ke-$i$ menjadi kolom ke-$i$. Ordo $m\times n$ berubah menjadi $n\times m$.
$$A = ${M([[1, -5, 6], [2, 8, -9]])} \;\Rightarrow\; A^T = ${M([[1, 2], [-5, 8], [6, -9]])}$$</div>
<p><b>Sifat transpos:</b> $(A^T)^T = A$, $\;(A\pm B)^T = A^T \pm B^T$, $\;(kA)^T = kA^T$, dan yang paling sering dijebak: $\;(AB)^T = B^T A^T$ (urutan terbalik!).</p>
<div class="def"><b>Kesamaan matriks</b>: $A = B$ jika ordonya sama <b>dan</b> setiap elemen yang seletak sama.
$$${M([['2a', -3], [5, 16]])} = ${M([[-10, -3], [5, '2b']])} \Rightarrow 2a = -10,\; 2b = 16 \Rightarrow a = -5,\; b = 8$$</div>
<p>Jika soal memuat transpos (misal $A = B^T$), <b>transposkan dulu</b> matriksnya, baru samakan elemen seletak.</p>`
    },
    {
      id: 'm3', bab: 'mat', icon: 'calculate', title: 'Operasi Aljabar Matriks',
      html: R`
<ul>
<li><b>Penjumlahan/pengurangan</b>: hanya untuk ordo sama; operasikan elemen seletak. $\;A - B = A + (-B)$.</li>
<li><b>Perkalian skalar</b>: setiap elemen dikali $k$. $\;k${M([['a', 'b'], ['c', 'd']])} = ${M([['ka', 'kb'], ['kc', 'kd']])}$</li>
<li><b>Perkalian dua matriks</b>: $A_{m\times n}\cdot B_{n\times p} = C_{m\times p}$ (kolom $A$ = baris $B$). Elemen $c_{ij}$ = baris ke-$i$ dari $A$ “dikali-jumlah” kolom ke-$j$ dari $B$.</li>
</ul>
$$${M([['a', 'b'], ['c', 'd']])}${M([['p', 'q'], ['r', 's']])} = ${M([['ap+br', 'aq+bs'], ['cp+dr', 'cq+ds']])}$$
<div class="def"><b>Sifat penting:</b>
<ul style="margin:.3em 0 0">
<li>Umumnya $AB \neq BA$ (tidak komutatif) — urutan perkalian tidak boleh dibalik.</li>
<li>$(AB)C = A(BC)$, $\;A(B + C) = AB + AC$, $\;AI = IA = A$.</li>
<li>$A^2 = A\cdot A$ (bukan mengkuadratkan tiap elemen). Karena tidak komutatif, $(A+B)^2 = A^2 + AB + BA + B^2$.</li>
<li>Ordo hasil: $A_{2\times 3}\, B_{3\times 4}\, (C^T)_{4\times 2} \to 2\times 2$.</li>
</ul></div>`
    },
    {
      id: 'm4', bab: 'mat', icon: 'functions', title: 'Determinan Matriks 2×2 dan 3×3',
      html: R`
<div class="def"><b>Ordo 2×2:</b> $\;\det A = |A| = ${Dt([['a', 'b'], ['c', 'd']])} = ad - bc$</div>
<p><b>Ordo 3×3 — Aturan Sarrus:</b> salin kolom 1 & 2 ke kanan, lalu (jumlah 3 diagonal turun) − (jumlah 3 diagonal naik).</p>
$$\det A = (aei + bfg + cdh) - (ceg + afh + bdi) \quad\text{untuk}\quad A = ${M([['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']])}$$
<p><b>Ekspansi kofaktor baris 1:</b> $\det A = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13}$ dengan $C_{ij} = (-1)^{i+j}M_{ij}$ dan pola tanda $${M([['+', '-', '+'], ['-', '+', '-'], ['+', '-', '+']])}$.</p>
<div class="table-wrap"><table class="tbl">
<thead><tr><th>Sifat determinan</th><th>Keterangan</th></tr></thead>
<tbody>
<tr><td>$\det(A^T) = \det A$</td><td>Transpos tidak mengubah determinan</td></tr>
<tr><td>$\det(AB) = \det A \cdot \det B$</td><td>Berlaku juga $\det(A^n) = (\det A)^n$</td></tr>
<tr><td>$\det(kA) = k^n \det A$</td><td>$n$ = ordo. Untuk 2×2: $k^2$; untuk 3×3: $k^3$</td></tr>
<tr><td>$\det(A^{-1}) = \dfrac{1}{\det A}$</td><td>Syarat $\det A \neq 0$</td></tr>
<tr><td>$\det A = 0$</td><td>Matriks <b>singular</b> → tidak punya invers</td></tr>
</tbody></table></div>`
    },
    {
      id: 'm5', bab: 'mat', icon: 'undo', title: 'Invers Matriks 2×2 dan 3×3',
      html: R`
<div class="def"><b>Ordo 2×2:</b>
$$A = ${M([['a', 'b'], ['c', 'd']])} \;\Rightarrow\; A^{-1} = \frac{1}{ad - bc}${M([['d', '-b'], ['-c', 'a']])}$$
Tukar elemen diagonal utama, ubah tanda elemen diagonal samping, lalu bagi dengan determinan.</div>
<p><b>Ordo 3×3 (metode adjoin):</b></p>
<ol>
<li>Hitung $\det A$ (harus $\neq 0$).</li>
<li>Hitung 9 kofaktor $C_{ij} = (-1)^{i+j}M_{ij}$ → susun matriks kofaktor.</li>
<li>$\operatorname{Adj}(A) = (\text{matriks kofaktor})^T$.</li>
<li>$A^{-1} = \dfrac{1}{\det A}\operatorname{Adj}(A)$.</li>
</ol>
<p><b>Sifat:</b> $AA^{-1} = A^{-1}A = I$, $\;(A^{-1})^{-1} = A$, $\;(AB)^{-1} = B^{-1}A^{-1}$, $\;(A^T)^{-1} = (A^{-1})^T$.</p>`
    },
    {
      id: 'm6', bab: 'mat', icon: 'rule', title: 'Persamaan Matriks & SPL (Invers / Cramer)',
      html: R`
<div class="def">
$$AX = B \;\Rightarrow\; X = A^{-1}B \qquad\qquad XA = B \;\Rightarrow\; X = BA^{-1}$$
Invers dikalikan dari sisi yang sama dengan letak $A$: $A$ di kiri $X$ → $A^{-1}$ di kiri $B$.</div>
<p><b>SPLDV sebagai persamaan matriks:</b> $\begin{cases} ax + by = p \\ cx + dy = q \end{cases} \Leftrightarrow ${M([['a', 'b'], ['c', 'd']])}${V('x', 'y')} = ${V('p', 'q')}$</p>
<ul>
<li><b>Metode invers:</b> $${V('x', 'y')} = \dfrac{1}{ad - bc}${M([['d', '-b'], ['-c', 'a']])}${V('p', 'q')}$</li>
<li><b>Metode Cramer:</b> $x = \dfrac{D_x}{D},\; y = \dfrac{D_y}{D}$ dengan $D = ${Dt([['a', 'b'], ['c', 'd']])},\; D_x = ${Dt([['p', 'b'], ['q', 'd']])},\; D_y = ${Dt([['a', 'p'], ['c', 'q']])}$</li>
<li><b>SPLTV:</b> sama, $D_x, D_y, D_z$ diperoleh dengan mengganti kolom ke-1, ke-2, ke-3 dengan kolom konstanta; hitung pakai Sarrus.</li>
<li>Jika $D = 0$, SPL tidak memiliki penyelesaian tunggal.</li>
</ul>`
    },

    /* ----------------------- TRANSFORMASI ----------------------- */
    {
      id: 't1', bab: 'trf', icon: 'open_with', title: 'Translasi (Pergeseran)',
      html: R`
<div class="def">$$T = ${V('a', 'b')}: \; (x, y) \mapsto (x + a,\; y + b)$$</div>
<p><b>Bayangan garis/kurva:</b> dari $x' = x + a,\; y' = y + b$ diperoleh $x = x' - a,\; y = y' - b$, lalu <b>substitusikan</b> ke persamaan asal.</p>
<p>Cara cepat untuk garis $px + qy + r = 0$ oleh $T = ${V('a', 'b')}$: bayangannya $px + qy + (r - pa - qb) = 0$ (koefisien $x, y$ tetap).</p>
<p>Dua translasi berturut-turut = satu translasi: $T_2 \circ T_1 = ${V('a_1 + a_2', 'b_1 + b_2')}$.</p>
${D({ points: [{ x: -3, y: 1, label: 'A(−3, 1)', role: 'src', pos: 'nw' }, { x: 3, y: 4, label: "A'(3, 4)", role: 'img' }], arrows: [{ from: [-3, 1], to: [3, 4] }], caption: 'Translasi T = (6, 3): setiap titik bergeser 6 ke kanan dan 3 ke atas.' })}`
    },
    {
      id: 't2', bab: 'trf', icon: 'flip', title: 'Refleksi (Pencerminan)',
      html: R`
<div class="table-wrap"><table class="tbl">
<thead><tr><th>Cermin</th><th>Bayangan $(x, y)$</th><th>Matriks</th></tr></thead>
<tbody>
<tr><td>Sumbu X</td><td>$(x, -y)$</td><td>$${M([[1, 0], [0, -1]])}$</td></tr>
<tr><td>Sumbu Y</td><td>$(-x, y)$</td><td>$${M([[-1, 0], [0, 1]])}$</td></tr>
<tr><td>Titik asal $O(0,0)$</td><td>$(-x, -y)$</td><td>$${M([[-1, 0], [0, -1]])}$</td></tr>
<tr><td>Garis $y = x$</td><td>$(y, x)$</td><td>$${M([[0, 1], [1, 0]])}$</td></tr>
<tr><td>Garis $y = -x$</td><td>$(-y, -x)$</td><td>$${M([[0, -1], [-1, 0]])}$</td></tr>
<tr><td>Garis $x = h$</td><td>$(2h - x,\; y)$</td><td>—</td></tr>
<tr><td>Garis $y = k$</td><td>$(x,\; 2k - y)$</td><td>—</td></tr>
</tbody></table></div>
<p><b>Refleksi ganda:</b> dua cermin sejajar $x = a$ lalu $x = b$ ≡ translasi $(2(b - a), 0)$; dua cermin berpotongan dengan sudut $\alpha$ ≡ rotasi sebesar $2\alpha$ terhadap titik potongnya.</p>
${D([
  { points: [{ x: 1, y: 4, label: 'P(1, 4)', role: 'src', pos: 'nw' }, { x: 4, y: 1, label: "P'(4, 1)", role: 'img', pos: 'se' }], lines: [{ a: 1, b: -1, c: 0, role: 'mirror', label: 'y = x' }], segs: [{ from: [1, 4], to: [4, 1] }], caption: 'Refleksi terhadap y = x: koordinat ditukar.' },
  { points: [{ x: -1, y: 1, label: 'A(−1, 1)', role: 'src', pos: 'sw' }, { x: -1, y: 5, label: "A'(−1, 5)", role: 'img', pos: 'nw' }], lines: [{ a: 0, b: 1, c: -3, role: 'mirror', label: 'y = 3' }], segs: [{ from: [-1, 1], to: [-1, 5] }], caption: 'Refleksi terhadap y = 3: y′ = 2·3 − y.' }
])}`
    },
    {
      id: 't3', bab: 'trf', icon: 'rotate_left', title: 'Rotasi (Perputaran)',
      html: R`
<p>Sudut $\theta$ <b>positif</b> = berlawanan arah jarum jam; <b>negatif</b> = searah jarum jam.</p>
<div class="def">Pusat $O(0,0)$: $${V("x'", "y'")} = ${M([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}${V('x', 'y')}$</div>
<div class="table-wrap"><table class="tbl">
<thead><tr><th>Rotasi pusat O</th><th>Bayangan $(x, y)$</th><th>Matriks</th></tr></thead>
<tbody>
<tr><td>$90^\circ$ (berlawanan jarum jam)</td><td>$(-y, x)$</td><td>$${M([[0, -1], [1, 0]])}$</td></tr>
<tr><td>$180^\circ$</td><td>$(-x, -y)$</td><td>$${M([[-1, 0], [0, -1]])}$</td></tr>
<tr><td>$270^\circ$ ≡ $-90^\circ$ (searah jarum jam)</td><td>$(y, -x)$</td><td>$${M([[0, 1], [-1, 0]])}$</td></tr>
</tbody></table></div>
<div class="def"><b>Pusat $P(a, b)$:</b> geser ke pusat, putar, lalu kembalikan.
$$${V("x' - a", "y' - b")} = ${M([['\\cos\\theta', '-\\sin\\theta'], ['\\sin\\theta', '\\cos\\theta']])}${V('x - a', 'y - b')}$$</div>
<p>Dua rotasi sepusat berturut-turut = satu rotasi dengan sudut dijumlahkan: $R_{\theta_2}\circ R_{\theta_1} = R_{\theta_1 + \theta_2}$.</p>
${D({ points: [{ x: 4, y: 2, label: 'P(4, 2)', role: 'src', pos: 'se' }, { x: -2, y: 4, label: "P'(−2, 4)", role: 'img', pos: 'nw' }, { x: 0, y: 0, role: 'ctr' }], segs: [{ from: [0, 0], to: [4, 2] }, { from: [0, 0], to: [-2, 4] }], arrows: [{ from: [4, 2], to: [-2, 4], curve: true }], caption: 'Rotasi 90° berlawanan arah jarum jam pusat O: (x, y) → (−y, x).' })}`
    },
    {
      id: 't4', bab: 'trf', icon: 'zoom_out_map', title: 'Dilatasi (Perkalian)',
      html: R`
<div class="def">Pusat $O$, faktor $k$: $\;(x, y)\mapsto(kx, ky)$, matriks $${M([['k', 0], [0, 'k']])}$<br>
Pusat $P(a, b)$: $\;x' = a + k(x - a),\quad y' = b + k(y - b)$</div>
<ul>
<li>$|k| > 1$ diperbesar, $0 < |k| < 1$ diperkecil, $k < 0$ bayangan berada di seberang pusat.</li>
<li>Luas bayangan = $k^2 \times$ luas semula (selalu positif).</li>
<li>Mencari pusat: dari $x' = a + k(x - a)$ diperoleh $a = \dfrac{x' - kx}{1 - k}$ (begitu pula $b$).</li>
</ul>
${D({ polys: [{ pts: [[1, 1], [3, 1], [1, 2]], role: 'src' }, { pts: [[2, 2], [6, 2], [2, 4]], role: 'img' }], points: [{ x: 3, y: 1, label: 'B(3, 1)', role: 'src', pos: 'se' }, { x: 6, y: 2, label: "B'(6, 2)", role: 'img', pos: 'se' }, { x: 0, y: 0, role: 'ctr' }], segs: [{ from: [0, 0], to: [6, 2] }], caption: 'Dilatasi [O, 2]: segitiga diperbesar 2 kali, luas menjadi 4 kali.' })}`
    },
    {
      id: 't5', bab: 'trf', icon: 'grid_on', title: 'Transformasi dengan Matriks',
      html: R`
<div class="def">$$${V("x'", "y'")} = ${M([['a', 'b'], ['c', 'd']])}${V('x', 'y')} \;\Rightarrow\; x' = ax + by,\quad y' = cx + dy$$</div>
<ul>
<li><b>Mencari matriks</b> dari dua titik: gunakan $M(1,0) = $ kolom ke-1 dan $M(0,1) = $ kolom ke-2, atau susun persamaan elemen.</li>
<li><b>Mencari titik asal</b> (prapeta): $${V('x', 'y')} = M^{-1}${V("x'", "y'")}$.</li>
<li><b>Bayangan garis/kurva:</b> nyatakan $x, y$ dalam $x', y'$ memakai $M^{-1}$, lalu substitusi.</li>
<li><b>Luas bayangan</b> = $|\det M| \times$ luas semula.</li>
</ul>`
    },
    {
      id: 't6', bab: 'trf', icon: 'account_tree', title: 'Komposisi Transformasi',
      html: R`
<div class="def">$T_2 \circ T_1$ artinya <b>$T_1$ dikerjakan lebih dulu</b>, kemudian $T_2$.<br>
Jika $T_1 \leftrightarrow M_1$ dan $T_2 \leftrightarrow M_2$, maka matriks komposisinya $\;M = M_2 \cdot M_1$ (matriks yang dikerjakan terakhir ditulis paling kiri).</div>
<ul>
<li>Pada titik: kerjakan bertahap $P \xrightarrow{T_1} P' \xrightarrow{T_2} P''$.</li>
<li>Pada garis/kurva: hitung $M = M_2M_1$, nyatakan $(x, y)$ dari $(x', y')$ dengan $M^{-1}$, lalu substitusi.</li>
<li>Translasi tidak punya matriks 2×2 — kerjakan terpisah sesuai urutan.</li>
</ul>
${D({ type: 'flow', title: 'Alur T₂ ∘ T₁ pada titik', nodes: ['P(x, y)', "P'(x', y') = T₁(P)", "P''(x'', y'') = T₂(P')"], edges: ['T₁ dikerjakan lebih dulu', 'lalu T₂'] })}`
    },
    {
      id: 'tabel', bab: 'trf', icon: 'table_chart', title: 'Tabel Rumus Cepat Transformasi',
      html: R`
<div class="table-wrap"><table class="tbl">
<thead><tr><th>Transformasi</th><th>Titik $(x, y) \to$</th><th>Matriks</th><th>Garis $px + qy + r = 0 \to$</th></tr></thead>
<tbody>
<tr><td>Translasi $${V('a', 'b')}$</td><td>$(x + a, y + b)$</td><td>—</td><td>$px + qy + (r - pa - qb) = 0$</td></tr>
<tr><td>Refleksi sumbu X</td><td>$(x, -y)$</td><td>$${M([[1, 0], [0, -1]])}$</td><td>$px - qy + r = 0$</td></tr>
<tr><td>Refleksi sumbu Y</td><td>$(-x, y)$</td><td>$${M([[-1, 0], [0, 1]])}$</td><td>$-px + qy + r = 0$</td></tr>
<tr><td>Refleksi $O$ / Rotasi $180^\circ$</td><td>$(-x, -y)$</td><td>$${M([[-1, 0], [0, -1]])}$</td><td>$-px - qy + r = 0$</td></tr>
<tr><td>Refleksi $y = x$</td><td>$(y, x)$</td><td>$${M([[0, 1], [1, 0]])}$</td><td>$qx + py + r = 0$</td></tr>
<tr><td>Refleksi $y = -x$</td><td>$(-y, -x)$</td><td>$${M([[0, -1], [-1, 0]])}$</td><td>$-qx - py + r = 0$</td></tr>
<tr><td>Rotasi $90^\circ$</td><td>$(-y, x)$</td><td>$${M([[0, -1], [1, 0]])}$</td><td>$-qx + py + r = 0$</td></tr>
<tr><td>Rotasi $-90^\circ$ / $270^\circ$</td><td>$(y, -x)$</td><td>$${M([[0, 1], [-1, 0]])}$</td><td>$qx - py + r = 0$</td></tr>
<tr><td>Dilatasi $[O, k]$</td><td>$(kx, ky)$</td><td>$${M([['k', 0], [0, 'k']])}$</td><td>$px + qy + kr = 0$</td></tr>
</tbody></table></div>
<p class="small muted">Kolom terakhir diperoleh dengan substitusi kebalikan, misal rotasi $90^\circ$: $x = y',\; y = -x'$.</p>`
    },
    {
      id: 'jebakan', bab: 'all', icon: 'warning', title: 'Jebakan Umum yang Sering Muncul di PAS', trap: true,
      html: R`
<ol>
<li><b>Urutan komposisi:</b> $T_2 \circ T_1$ → matriksnya $M_2 M_1$, bukan $M_1 M_2$. Titik dikenai $T_1$ dulu.</li>
<li><b>Perkalian matriks tidak komutatif:</b> $AB \neq BA$, sehingga $(A+B)(A-B) \neq A^2 - B^2$.</li>
<li><b>$XA = B$</b> → $X = BA^{-1}$ (bukan $A^{-1}B$). Letak invers mengikuti letak $A$.</li>
<li><b>Invers 2×2:</b> diagonal utama <i>ditukar</i>, diagonal samping <i>diganti tanda</i> — jangan terbalik.</li>
<li><b>$\det(kA) = k^n\det A$</b>, bukan $k\det A$.</li>
<li><b>Rotasi:</b> “searah jarum jam” berarti sudut negatif: $-90^\circ$ memberi $(y, -x)$.</li>
<li><b>Pusat rotasi/dilatasi $(a, b)$:</b> jangan lupa mengembalikan pusat (tambahkan $a, b$) di akhir.</li>
<li><b>Bayangan garis:</b> substitusikan $x, y$ <i>dalam</i> $x', y'$ (invers transformasi), bukan rumus maju.</li>
<li><b>Refleksi $x = h$:</b> $x' = 2h - x$, bukan $2h + x$ atau $h - x$.</li>
<li><b>Persamaan garis setara:</b> $-x + 3y - 5 = 0$ sama dengan $x - 3y + 5 = 0$ (dikali $-1$). Periksa opsi yang “terlihat beda” tetapi sebenarnya sama.</li>
</ol>`
    }
  ];

  /* =======================================================================
     TAB 2 — CONTOH SOAL & PEMBAHASAN JADI
     ======================================================================= */
  const CONTOH = [
    {
      id: 'c1', bab: 'mat', tag: 'Kesamaan Matriks', src: 'LKPD Konsep Matriks no. 2',
      title: 'Menentukan empat variabel dari kesamaan matriks',
      soal: R`Tentukan nilai $a, b, c$, dan $d$ dari kesamaan matriks
      $$${M([['3a', -8, '2d-3'], ['b', '8c', -13]])} = ${M([['a-4', -8, 15], ['-2b+15', '5c+21', -13]])}$$`,
      known: R`Kedua matriks berordo $2\times 3$. <b>Konsep:</b> dua matriks sama ⇔ elemen-elemen yang seletak sama.`,
      steps: [
        R`Baris 1 kolom 1: $3a = a - 4 \Rightarrow 2a = -4 \Rightarrow a = -2$.`,
        R`Baris 1 kolom 3: $2d - 3 = 15 \Rightarrow 2d = 18 \Rightarrow d = 9$.`,
        R`Baris 2 kolom 1: $b = -2b + 15 \Rightarrow 3b = 15 \Rightarrow b = 5$.`,
        R`Baris 2 kolom 2: $8c = 5c + 21 \Rightarrow 3c = 21 \Rightarrow c = 7$.`,
        R`Elemen $-8$ dan $-13$ sudah sama, jadi tidak memberi syarat tambahan.`
      ],
      final: R`$a = -2,\; b = 5,\; c = 7,\; d = 9$`
    },
    {
      id: 'c2', bab: 'mat', tag: 'Operasi Matriks', src: 'Latihan Ingatan 21.3 no. 5',
      title: 'Perkalian matriks tidak komutatif',
      soal: R`Jika $A = ${M([[1, 1], [-1, 1]])}$ dan $B = ${M([[0, 1], [1, 0]])}$, tentukan $(A+B)(A-B) - (A-B)(A+B)$.`,
      known: R`Perkalian matriks umumnya <b>tidak komutatif</b>, jadi $(A+B)(A-B)$ belum tentu sama dengan $(A-B)(A+B)$. Hitung masing-masing.`,
      steps: [
        R`$A + B = ${M([[1, 2], [0, 1]])}$ dan $A - B = ${M([[1, 0], [-2, 1]])}$.`,
        R`$(A+B)(A-B) = ${M([[1, 2], [0, 1]])}${M([[1, 0], [-2, 1]])} = ${M([['1-4', '0+2'], ['0-2', '0+1']])} = ${M([[-3, 2], [-2, 1]])}$`,
        R`$(A-B)(A+B) = ${M([[1, 0], [-2, 1]])}${M([[1, 2], [0, 1]])} = ${M([['1+0', '2+0'], ['-2+0', '-4+1']])} = ${M([[1, 2], [-2, -3]])}$`,
        R`Selisihnya: $${M([[-3, 2], [-2, 1]])} - ${M([[1, 2], [-2, -3]])} = ${M([[-4, 0], [0, 4]])} = 4${M([[-1, 0], [0, 1]])}$`
      ],
      final: R`$4${M([[-1, 0], [0, 1]])}$ (opsi C)`
    },
    {
      id: 'c3', bab: 'mat', tag: 'Determinan 3×3', src: 'Latihan Soal Matriks no. 9',
      title: 'Determinan 3×3 dengan aturan Sarrus',
      soal: R`Tentukan determinan matriks $A = ${M([[2, 3, 8], [4, 5, 2], [0, 6, 1]])}$.`,
      known: R`Sarrus: salin kolom 1 dan 2 di kanan matriks. $\det A$ = (jumlah hasil kali diagonal turun) − (jumlah hasil kali diagonal naik).`,
      steps: [
        R`Tulis $\left|\begin{matrix}2&3&8\\4&5&2\\0&6&1\end{matrix}\right|\begin{matrix}2&3\\4&5\\0&6\end{matrix}$`,
        R`Diagonal turun: $2\cdot5\cdot1 + 3\cdot2\cdot0 + 8\cdot4\cdot6 = 10 + 0 + 192 = 202$.`,
        R`Diagonal naik: $8\cdot5\cdot0 + 2\cdot2\cdot6 + 3\cdot4\cdot1 = 0 + 24 + 12 = 36$.`,
        R`$\det A = 202 - 36 = 166$. (Cek dengan kofaktor: $2(5-12) - 3(4-0) + 8(24-0) = -14 - 12 + 192 = 166$ ✓)`
      ],
      final: R`$\det A = 166$`
    },
    {
      id: 'c4', bab: 'mat', tag: 'Invers 3×3', src: 'LKPD Invers Matriks (contoh)',
      title: 'Invers matriks 3×3 dengan ekspansi kofaktor',
      soal: R`Tentukan invers dari $A = ${M([[1, 2, 1], [0, 3, 2], [1, 0, 1]])}$.`,
      known: R`$A^{-1} = \dfrac{1}{\det A}\operatorname{Adj}(A)$, dengan $\operatorname{Adj}(A)$ = transpos matriks kofaktor. Pola tanda kofaktor: $${M([['+', '-', '+'], ['-', '+', '-'], ['+', '-', '+']])}$.`,
      steps: [
        R`Determinan (baris 1): $\det A = 1${Dt([[3, 2], [0, 1]])} - 2${Dt([[0, 2], [1, 1]])} + 1${Dt([[0, 3], [1, 0]])} = 1(3) - 2(-2) + 1(-3) = 4$.`,
        R`Kofaktor: $C_{11} = 3,\; C_{12} = 2,\; C_{13} = -3,\; C_{21} = -2,\; C_{22} = 0,\; C_{23} = 2,\; C_{31} = 1,\; C_{32} = -2,\; C_{33} = 3$.`,
        R`Matriks kofaktor $= ${M([[3, 2, -3], [-2, 0, 2], [1, -2, 3]])}$, sehingga $\operatorname{Adj}(A) = ${M([[3, -2, 1], [2, 0, -2], [-3, 2, 3]])}$.`,
        R`$A^{-1} = \dfrac14${M([[3, -2, 1], [2, 0, -2], [-3, 2, 3]])} = ${M([['\\tfrac34', '-\\tfrac12', '\\tfrac14'], ['\\tfrac12', 0, '-\\tfrac12'], ['-\\tfrac34', '\\tfrac12', '\\tfrac34']])}$`
      ],
      final: R`$A^{-1} = \dfrac14${M([[3, -2, 1], [2, 0, -2], [-3, 2, 3]])}$`
    },
    {
      id: 'c5', bab: 'mat', tag: 'Persamaan Matriks', src: 'Latihan PAS no. 8',
      title: 'Menyelesaikan persamaan XA = B',
      soal: R`Diketahui $A = ${M([[3, 2], [4, 3]])}$ dan $B = ${M([[5, 4], [1, 2]])}$. Tentukan $X$ yang memenuhi $XA = B$.`,
      known: R`$XA = B$ → kalikan $A^{-1}$ <b>dari kanan</b>: $X = BA^{-1}$.`,
      steps: [
        R`$\det A = 3\cdot3 - 2\cdot4 = 1$, maka $A^{-1} = ${M([[3, -2], [-4, 3]])}$.`,
        R`$X = BA^{-1} = ${M([[5, 4], [1, 2]])}${M([[3, -2], [-4, 3]])} = ${M([['15-16', '-10+12'], ['3-8', '-2+6']])}$`,
        R`$X = ${M([[-1, 2], [-5, 4]])}$. Cek: $XA = ${M([['-3+8', '-2+6'], ['-15+16', '-10+12']])} = ${M([[5, 4], [1, 2]])} = B$ ✓.`
      ],
      final: R`$X = ${M([[-1, 2], [-5, 4]])}$ (opsi A)`
    },
    {
      id: 'c6', bab: 'mat', tag: 'SPLDV · Invers', src: 'LKPD Cramer — Masalah 1',
      title: 'Harga tiket pertunjukan seni',
      soal: R`Harga tiket 2 dewasa dan 3 anak-anak Rp70.000,00, sedangkan 1 dewasa dan 4 anak-anak Rp60.000,00. Tentukan harga 1 tiket dewasa dan 1 tiket anak-anak.`,
      known: R`Misal dewasa $= x$, anak $= y$: $\;2x + 3y = 70.000$ dan $x + 4y = 60.000$, atau $${M([[2, 3], [1, 4]])}${V('x', 'y')} = ${V('70.000', '60.000')}$.`,
      steps: [
        R`$D = 2\cdot4 - 3\cdot1 = 5$.`,
        R`$${V('x', 'y')} = \dfrac15${M([[4, -3], [-1, 2]])}${V('70.000', '60.000')} = \dfrac15${V('280.000 - 180.000', '-70.000 + 120.000')} = \dfrac15${V('100.000', '50.000')}$`,
        R`$x = 20.000,\; y = 10.000$. Cek: $2(20.000) + 3(10.000) = 70.000$ ✓.`
      ],
      final: R`Tiket dewasa Rp20.000,00 dan tiket anak-anak Rp10.000,00`
    },
    {
      id: 'c7', bab: 'mat', tag: 'SPLTV · Cramer', src: 'LKPD Cramer — Masalah 2',
      title: 'Stok buah toko segar (aturan Cramer 3 variabel)',
      soal: R`Hari 1: 1 apel + 1 jeruk + 1 mangga = Rp120.000; Hari 2: 2 apel + 1 jeruk + 3 mangga = Rp230.000; Hari 3: 1 apel + 3 jeruk + 2 mangga = Rp230.000. Tentukan harga per kotak.`,
      known: R`$${M([[1, 1, 1], [2, 1, 3], [1, 3, 2]])}${V('a', 'b', 'c')} = ${V('120.000', '230.000', '230.000')}$. Cramer: $a = \dfrac{D_a}{D},\; b = \dfrac{D_b}{D},\; c = \dfrac{D_c}{D}$. (Hitung dalam ribuan agar ringkas.)`,
      steps: [
        R`$D = (1\cdot1\cdot2 + 1\cdot3\cdot1 + 1\cdot2\cdot3) - (1\cdot1\cdot1 + 1\cdot3\cdot3 + 1\cdot2\cdot2) = 11 - 14 = -3$.`,
        R`$D_a = ${Dt([[120, 1, 1], [230, 1, 3], [230, 3, 2]])} = 120(2-9) - 1(460-690) + 1(690-230) = -840 + 230 + 460 = -150$ → $a = \dfrac{-150}{-3} = 50$ ribu.`,
        R`$D_b = ${Dt([[1, 120, 1], [2, 230, 3], [1, 230, 2]])} = (460-690) - 120(4-3) + (460-230) = -120$ → $b = 40$ ribu.`,
        R`$D_c = ${Dt([[1, 1, 120], [2, 1, 230], [1, 3, 230]])} = (230-690) - (460-230) + 120(6-1) = -90$ → $c = 30$ ribu.`,
        R`Cek hari 3: $50 + 3(40) + 2(30) = 230$ ✓.`
      ],
      final: R`Apel Rp50.000, jeruk Rp40.000, mangga Rp30.000 per kotak`
    },
    {
      id: 'c8', bab: 'trf', tag: 'Translasi Garis', src: 'Latihan PAS no. 2',
      title: 'Bayangan garis oleh translasi',
      soal: R`Tentukan bayangan garis $2x - 3y + 6 = 0$ oleh translasi $T = ${V(-2, 4)}$.`,
      known: R`$x' = x - 2,\; y' = y + 4 \Rightarrow x = x' + 2,\; y = y' - 4$. Substitusi ke persamaan garis.`,
      steps: [
        R`$2(x' + 2) - 3(y' - 4) + 6 = 0$`,
        R`$2x' + 4 - 3y' + 12 + 6 = 0 \Rightarrow 2x' - 3y' + 22 = 0$`,
        R`Cara cepat: $r - pa - qb = 6 - 2(-2) - (-3)(4) = 6 + 4 + 12 = 22$.`
      ],
      final: R`$2x - 3y + 22 = 0$ (opsi A)`,
      diagram: { lines: [{ a: 2, b: -3, c: 6, role: 'src', label: '2x − 3y + 6 = 0' }, { a: 2, b: -3, c: 22, role: 'img', label: '2x − 3y + 22 = 0' }], points: [{ x: 0, y: 2, label: '(0, 2)', role: 'src', pos: 'se' }, { x: -2, y: 6, label: '(−2, 6)', role: 'img', pos: 'nw' }], arrows: [{ from: [0, 2], to: [-2, 6] }], caption: 'Setiap titik garis bergeser (−2, 4); garis bayangan sejajar garis asal.' }
    },
    {
      id: 'c9', bab: 'trf', tag: 'Refleksi y = k', src: 'Latihan PAS no. 3',
      title: 'Mencari titik asal dari bayangan refleksi y = 3',
      soal: R`Titik $A(a, b)$ dicerminkan terhadap garis $y = 3$ menghasilkan $A'(-2, 5)$. Tentukan nilai $2a + b$.`,
      known: R`Refleksi terhadap $y = k$: $(x, y) \mapsto (x,\; 2k - y)$.`,
      steps: [
        R`$A'(a,\; 2\cdot3 - b) = (a,\; 6 - b) = (-2, 5)$.`,
        R`$a = -2$ dan $6 - b = 5 \Rightarrow b = 1$, jadi $A(-2, 1)$.`,
        R`$2a + b = 2(-2) + 1 = -3$.`
      ],
      final: R`$2a + b = -3$ (opsi B)`,
      diagram: { lines: [{ a: 0, b: 1, c: -3, role: 'mirror', label: 'y = 3' }], points: [{ x: -2, y: 1, label: 'A(−2, 1)', role: 'src', pos: 'se' }, { x: -2, y: 5, label: "A'(−2, 5)", role: 'img', pos: 'ne' }], segs: [{ from: [-2, 1], to: [-2, 5] }], caption: 'Jarak A ke cermin = jarak A′ ke cermin = 2 satuan.' }
    },
    {
      id: 'c10', bab: 'trf', tag: 'Rotasi pusat (a, b)', src: 'Contoh variasi',
      title: 'Rotasi 90° dengan pusat bukan O',
      soal: R`Titik $P(5, 2)$ dirotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $C(1, -1)$. Tentukan bayangannya.`,
      known: R`Rotasi pusat $(a, b)$: geser pusat ke O, putar, lalu kembalikan. Rotasi $90^\circ$: $(x, y)\mapsto(-y, x)$.`,
      steps: [
        R`Geser: $P - C = (5 - 1,\; 2 - (-1)) = (4, 3)$.`,
        R`Putar $90^\circ$: $(4, 3) \mapsto (-3, 4)$.`,
        R`Kembalikan pusat: $(-3 + 1,\; 4 + (-1)) = (-2, 3)$.`
      ],
      final: R`$P'(-2, 3)$`,
      diagram: { points: [{ x: 5, y: 2, label: 'P(5, 2)', role: 'src', pos: 'ne' }, { x: -2, y: 3, label: "P'(−2, 3)", role: 'img', pos: 'nw' }, { x: 1, y: -1, label: 'C(1, −1)', role: 'ctr', pos: 'se' }], segs: [{ from: [1, -1], to: [5, 2] }, { from: [1, -1], to: [-2, 3] }], arrows: [{ from: [5, 2], to: [-2, 3], curve: true }], caption: 'CP dan CP′ sama panjang dan saling tegak lurus.' }
    },
    {
      id: 'c11', bab: 'trf', tag: 'Dilatasi', src: 'Latihan PAS no. 5',
      title: 'Menentukan pusat dilatasi',
      soal: R`Titik $B(4, -2)$ didilatasi dengan faktor $k = 3$ terhadap pusat $P(a, b)$ sehingga $B'(8, -10)$. Tentukan $P$.`,
      known: R`$x' = a + k(x - a)$ dan $y' = b + k(y - b)$.`,
      steps: [
        R`$8 = a + 3(4 - a) = 12 - 2a \Rightarrow 2a = 4 \Rightarrow a = 2$.`,
        R`$-10 = b + 3(-2 - b) = -6 - 2b \Rightarrow 2b = 4 \Rightarrow b = 2$.`,
        R`Cek: $P + 3(B - P) = (2, 2) + 3(2, -4) = (8, -10)$ ✓.`
      ],
      final: R`$P(2, 2)$ (opsi A)`,
      diagram: { points: [{ x: 2, y: 2, label: 'P(2, 2)', role: 'ctr', pos: 'ne' }, { x: 4, y: -2, label: 'B(4, −2)', role: 'src', pos: 'ne' }, { x: 8, y: -10, label: "B'(8, −10)", role: 'img', pos: 'nw' }], segs: [{ from: [2, 2], to: [8, -10] }], caption: 'P, B, B′ segaris dan PB′ = 3 × PB.' }
    },
    {
      id: 'c12', bab: 'trf', tag: 'Matriks Transformasi', src: 'Latihan Ingatan 23.3 no. 7',
      title: 'Menentukan matriks dari dua pasang titik',
      soal: R`Suatu transformasi memetakan $A(1, 0)$ ke $A'(3, 1)$ dan $B(0, 2)$ ke $B'(4, 2)$. Tentukan bayangan $C(1, 2)$.`,
      known: R`Misal $M = ${M([['p', 'q'], ['r', 's']])}$. $M${V(1, 0)}$ = kolom pertama; $M${V(0, 2)} = 2\times$ kolom kedua.`,
      steps: [
        R`$M${V(1, 0)} = ${V('p', 'r')} = ${V(3, 1)}$ → $p = 3,\; r = 1$.`,
        R`$M${V(0, 2)} = ${V('2q', '2s')} = ${V(4, 2)}$ → $q = 2,\; s = 1$. Jadi $M = ${M([[3, 2], [1, 1]])}$.`,
        R`$M${V(1, 2)} = ${V('3 + 4', '1 + 2')} = ${V(7, 3)}$.`
      ],
      final: R`$C'(7, 3)$ (opsi A)`
    },
    {
      id: 'c13', bab: 'trf', tag: 'Komposisi', src: 'Latihan PAS no. 6',
      title: 'Komposisi rotasi lalu translasi',
      soal: R`Titik $K(5, -1)$ dirotasi $90^\circ$ searah jarum jam dengan pusat $O$, kemudian ditranslasi $T = ${V(-3, 4)}$. Tentukan bayangan akhirnya.`,
      known: R`Searah jarum jam = $-90^\circ$: $(x, y)\mapsto(y, -x)$. Kerjakan sesuai urutan: rotasi dulu, baru translasi.`,
      steps: [
        R`Rotasi $-90^\circ$: $K(5, -1) \mapsto K'(-1, -5)$.`,
        R`Translasi: $K''(-1 + (-3),\; -5 + 4) = (-4, -1)$.`,
        R`Jebakan: jika rotasinya dianggap berlawanan arah jarum jam diperoleh $(1, 5)\to(-2, 9)$ — itu opsi E yang salah.`
      ],
      final: R`$K''(-4, -1)$ (opsi A)`,
      diagram: [
        { type: 'flow', title: 'Alur komposisi', nodes: ['K(5, −1)', "K'(−1, −5)", "K''(−4, −1)"], edges: ['T₁: Rotasi −90° pusat O', 'T₂: Translasi (−3, 4)'] },
        { points: [{ x: 5, y: -1, label: 'K(5, −1)', role: 'src', pos: 'sw' }, { x: -1, y: -5, label: "K'(−1, −5)", role: 'img', pos: 'se' }, { x: -4, y: -1, label: "K''(−4, −1)", role: 'img2', pos: 'sw' }, { x: 0, y: 0, role: 'ctr' }], arrows: [{ from: [5, -1], to: [-1, -5], curve: true }, { from: [-1, -5], to: [-4, -1] }], caption: 'Rotasi lalu translasi.' }
      ]
    },
    {
      id: 'c14', bab: 'trf', tag: 'Rotasi Garis', src: 'Latihan Ingatan 23.3 no. 10',
      title: 'Bayangan garis oleh rotasi 90°',
      soal: R`Garis $L: 2x + y + 5 = 0$ diputar sejauh $[O, 90^\circ]$. Tentukan bayangannya.`,
      known: R`Rotasi $90^\circ$: $x' = -y,\; y' = x$, sehingga $x = y'$ dan $y = -x'$.`,
      steps: [
        R`Substitusi: $2(y') + (-x') + 5 = 0 \Rightarrow -x' + 2y' + 5 = 0$.`,
        R`Kalikan $-1$: $x' - 2y' - 5 = 0$.`
      ],
      final: R`$x - 2y - 5 = 0$ (opsi A)`,
      diagram: { lines: [{ a: 2, b: 1, c: 5, role: 'src', label: '2x + y + 5 = 0' }, { a: 1, b: -2, c: -5, role: 'img', label: 'x − 2y − 5 = 0' }], points: [{ x: -2, y: -1, label: '(−2, −1)', role: 'src', pos: 'nw' }, { x: 1, y: -2, label: '(1, −2)', role: 'img', pos: 'se' }, { x: 0, y: 0, role: 'ctr' }], arrows: [{ from: [-2, -1], to: [1, -2], curve: true }], caption: 'Garis bayangan tegak lurus garis asal (rotasi 90°).' }
    },
    {
      id: 'c15', bab: 'trf', tag: 'Komposisi Garis · HOTS', src: 'Contoh variasi',
      title: 'Komposisi refleksi dan dilatasi pada garis',
      soal: R`Garis $2x - y + 3 = 0$ dicerminkan terhadap sumbu X, lalu didilatasi $[O, 2]$. Tentukan persamaan bayangannya.`,
      known: R`$M_1 = ${M([[1, 0], [0, -1]])}$ (refleksi sumbu X), $M_2 = ${M([[2, 0], [0, 2]])}$. Matriks komposisi $M = M_2M_1$.`,
      steps: [
        R`$M = ${M([[2, 0], [0, 2]])}${M([[1, 0], [0, -1]])} = ${M([[2, 0], [0, -2]])}$, jadi $x' = 2x,\; y' = -2y$.`,
        R`Maka $x = \tfrac12 x'$ dan $y = -\tfrac12 y'$.`,
        R`Substitusi: $2\left(\tfrac12x'\right) - \left(-\tfrac12y'\right) + 3 = 0 \Rightarrow x' + \tfrac12y' + 3 = 0$.`,
        R`Kalikan 2: $2x' + y' + 6 = 0$. Cek titik $(0, 3)$ → $(0, -3)$ → $(0, -6)$: $0 - 6 + 6 = 0$ ✓.`
      ],
      final: R`$2x + y + 6 = 0$`,
      diagram: { type: 'flow', title: 'M = M₂ · M₁', nodes: ['2x − y + 3 = 0', '2x + y + 3 = 0', '2x + y + 6 = 0'], edges: ['T₁: Refleksi sumbu X', 'T₂: Dilatasi [O, 2]'] }
    }
  ];

  window.MATERI = MATERI;
  window.CONTOH = CONTOH;
})();
