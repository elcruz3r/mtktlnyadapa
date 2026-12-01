/* =========================================================================
   diagrams.js — generator SVG statis:
   1) bidang Kartesius (titik asal, bayangan, garis cermin, pusat, vektor)
   2) diagram alur Komposisi Transformasi (T1 → T2)
   Spesifikasi diagram berupa objek JSON kecil agar bisa disimpan di
   localStorage (riwayat soal acak) dan dirender ulang kapan saja.
   ========================================================================= */
(function () {
  'use strict';
  let uid = 0;
  const T = (n) => U.txt(Math.round(n * 100) / 100);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /** Potong garis ax + by + c = 0 ke dalam kotak tampilan. */
  function clipLine(a, b, c, x0, x1, y0, y1) {
    const P = [];
    const E = 1e-9;
    if (b !== 0) {
      [x0, x1].forEach(x => { const y = -(a * x + c) / b; if (y >= y0 - E && y <= y1 + E) P.push([x, y]); });
    }
    if (a !== 0) {
      [y0, y1].forEach(y => { const x = -(b * y + c) / a; if (x >= x0 - E && x <= x1 + E) P.push([x, y]); });
    }
    if (P.length < 2) return null;
    let best = [P[0], P[1]], bd = -1;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const d = (P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2;
      if (d > bd) { bd = d; best = [P[i], P[j]]; }
    }
    return best;
  }

  /**
   * spec = {
   *   points: [{x, y, label, role: 'src'|'img'|'img2'|'mid'|'ctr', pos: 'ne'|'nw'|'se'|'sw'}],
   *   lines:  [{a, b, c, role: 'mirror'|'src'|'img'|'img2', label}],     // ax+by+c=0
   *   segs:   [{from:[x,y], to:[x,y]}],                                     // garis putus-putus
   *   arrows: [{from:[x,y], to:[x,y]}],                                     // vektor/arah
   *   polys:  [{pts:[[x,y],...], role}],
   *   extra:  [[x,y], ...],   // titik tambahan agar ikut terlihat
   *   title
   * }
   */
  function plane(spec) {
    const id = 'dg' + (++uid);
    const pts = spec.points || [];
    const xs = [0], ys = [0];
    pts.forEach(p => { xs.push(p.x); ys.push(p.y); });
    (spec.extra || []).forEach(([x, y]) => { xs.push(x); ys.push(y); });
    (spec.polys || []).forEach(pl => pl.pts.forEach(([x, y]) => { xs.push(x); ys.push(y); }));
    (spec.arrows || []).concat(spec.segs || []).forEach(s => { xs.push(s.from[0], s.to[0]); ys.push(s.from[1], s.to[1]); });
    (spec.lines || []).forEach(l => {
      if (l.b === 0 && l.a !== 0) xs.push(-l.c / l.a);
      if (l.a === 0 && l.b !== 0) ys.push(-l.c / l.b);
    });
    let minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const span = Math.max(maxX - minX, maxY - minY, 6) + 3;
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    minX = cx - span / 2; maxX = cx + span / 2; minY = cy - span / 2; maxY = cy + span / 2;
    const step = span <= 16 ? 1 : span <= 34 ? 2 : span <= 80 ? 5 : 10;
    const lstep = (span / step) > 12 ? step * 2 : step;

    const S = 340, pad = 12, inner = S - 2 * pad;
    const sx = (x) => +(pad + (x - minX) / span * inner).toFixed(2);
    const sy = (y) => +(pad + (maxY - y) / span * inner).toFixed(2);

    let o = '';
    o += `<defs>
      <marker id="${id}a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-marker" d="M0,0 L10,5 L0,10 z"/></marker>
      <marker id="${id}x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="dg-axis-marker" d="M0,0 L10,5 L0,10 z"/></marker>
      <clipPath id="${id}c"><rect x="${pad}" y="${pad}" width="${inner}" height="${inner}" rx="10"/></clipPath>
    </defs>`;
    o += `<rect class="dg-bg" x="0" y="0" width="${S}" height="${S}" rx="14"/>`;

    // grid
    let g = '';
    for (let x = Math.ceil(minX / step) * step; x <= maxX; x += step) g += `<line class="dg-grid" x1="${sx(x)}" y1="${pad}" x2="${sx(x)}" y2="${S - pad}"/>`;
    for (let y = Math.ceil(minY / step) * step; y <= maxY; y += step) g += `<line class="dg-grid" x1="${pad}" y1="${sy(y)}" x2="${S - pad}" y2="${sy(y)}"/>`;
    o += `<g clip-path="url(#${id}c)">${g}</g>`;

    // sumbu
    const X0 = sy(0), Y0 = sx(0);
    o += `<line class="dg-axis" x1="${pad}" y1="${X0}" x2="${S - pad - 2}" y2="${X0}" marker-end="url(#${id}x)"/>`;
    o += `<line class="dg-axis" x1="${Y0}" y1="${S - pad}" x2="${Y0}" y2="${pad + 2}" marker-end="url(#${id}x)"/>`;
    o += `<text class="dg-axis-lb" x="${S - pad - 10}" y="${X0 - 7}">x</text>`;
    o += `<text class="dg-axis-lb" x="${Y0 + 7}" y="${pad + 12}">y</text>`;
    // label sumbu
    let t = '';
    for (let x = Math.ceil(minX / lstep) * lstep; x <= maxX - lstep * 0.6; x += lstep) {
      if (x === 0) continue;
      t += `<text class="dg-tick" x="${sx(x)}" y="${X0 + 12}" text-anchor="middle">${T(x)}</text>`;
    }
    for (let y = Math.ceil(minY / lstep) * lstep; y <= maxY - lstep * 0.6; y += lstep) {
      if (y === 0) continue;
      t += `<text class="dg-tick" x="${Y0 - 5}" y="${sy(y) + 3}" text-anchor="end">${T(y)}</text>`;
    }
    t += `<text class="dg-tick" x="${Y0 - 5}" y="${X0 + 12}" text-anchor="end">O</text>`;
    o += t;

    // poligon
    (spec.polys || []).forEach(pl => {
      o += `<polygon class="dg-poly ${pl.role || 'src'}" points="${pl.pts.map(([x, y]) => sx(x) + ',' + sy(y)).join(' ')}"/>`;
    });

    // garis
    (spec.lines || []).forEach(l => {
      const seg = clipLine(l.a, l.b, l.c, minX, maxX, minY, maxY);
      if (!seg) return;
      const role = l.role || 'src';
      o += `<line class="dg-line ${role}" x1="${sx(seg[0][0])}" y1="${sy(seg[0][1])}" x2="${sx(seg[1][0])}" y2="${sy(seg[1][1])}"/>`;
      if (l.label) {
        // label di dekat ujung yang lebih tinggi / kanan
        const e = seg[0][1] > seg[1][1] || (seg[0][1] === seg[1][1] && seg[0][0] > seg[1][0]) ? seg[0] : seg[1];
        const lx = Math.min(Math.max(sx(e[0]), pad + 30), S - pad - 30);
        const ly = Math.min(Math.max(sy(e[1]) + 14, pad + 14), S - pad - 6);
        const anchor = lx > S / 2 ? 'end' : 'start';
        o += `<text class="dg-line-lb ${role}" x="${anchor === 'end' ? lx - 4 : lx + 4}" y="${ly}" text-anchor="${anchor}">${esc(l.label)}</text>`;
      }
    });

    // segmen bantu & panah
    (spec.segs || []).forEach(s => {
      o += `<line class="dg-seg" x1="${sx(s.from[0])}" y1="${sy(s.from[1])}" x2="${sx(s.to[0])}" y2="${sy(s.to[1])}"/>`;
    });
    (spec.arrows || []).forEach(s => {
      // perpendek sedikit agar tidak menutupi titik
      const x1 = sx(s.from[0]), y1 = sy(s.from[1]), x2 = sx(s.to[0]), y2 = sy(s.to[1]);
      const d = Math.hypot(x2 - x1, y2 - y1) || 1, k = Math.min(7, d / 3);
      const ax = x1 + (x2 - x1) * k / d, ay = y1 + (y2 - y1) * k / d;
      const bx = x2 - (x2 - x1) * k / d, by = y2 - (y2 - y1) * k / d;
      if (s.curve) {
        const mx = (ax + bx) / 2 - (by - ay) * 0.25, my = (ay + by) / 2 + (bx - ax) * 0.25;
        o += `<path class="dg-arrow" d="M${ax.toFixed(1)},${ay.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}" marker-end="url(#${id}a)"/>`;
      } else {
        o += `<line class="dg-arrow" x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" marker-end="url(#${id}a)"/>`;
      }
    });

    // titik + label
    pts.forEach(p => {
      const role = p.role || 'src';
      const X = sx(p.x), Y = sy(p.y);
      o += `<circle class="dg-pt ${role}" cx="${X}" cy="${Y}" r="${role === 'ctr' ? 4.5 : 5}"/>`;
      if (p.label) {
        const pos = p.pos || 'ne';
        const dx = pos.includes('w') ? -8 : 8;
        const dy = pos.includes('s') ? 16 : -8;
        let lx = X + dx;
        const anchor = pos.includes('w') ? 'end' : 'start';
        // jaga label tetap di dalam kanvas
        const w = p.label.length * 6.2;
        if (anchor === 'start' && lx + w > S - 4) { lx = X - 8; o += `<text class="dg-lb" x="${lx}" y="${Y + dy}" text-anchor="end">${esc(p.label)}</text>`; return; }
        if (anchor === 'end' && lx - w < 4) { lx = X + 8; o += `<text class="dg-lb" x="${lx}" y="${Y + dy}" text-anchor="start">${esc(p.label)}</text>`; return; }
        o += `<text class="dg-lb" x="${lx}" y="${Y + dy}" text-anchor="${anchor}">${esc(p.label)}</text>`;
      }
    });

    const title = esc(spec.title || 'Diagram bidang Kartesius');
    return `<svg class="diagram-svg" viewBox="0 0 ${S} ${S}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${o}</svg>`;
  }

  /**
   * Diagram alur komposisi (vertikal, nyaman di HP).
   * spec = { type:'flow', nodes:['P(3, 1)', "P'(3, −1)", "P''(1, 3)"], edges:['T1: Refleksi sumbu X', 'T2: Rotasi 90°'], title }
   */
  function flow(spec) {
    const W = 340, nodeH = 42, gap = 74, nodeW = 210;
    const n = spec.nodes.length;
    const top = spec.title ? 26 : 8;
    const H = top + n * nodeH + (n - 1) * gap + 10;
    const id = 'fl' + (++uid);
    let o = `<defs><marker id="${id}a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="dg-marker" d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
    if (spec.title) o += `<text class="fl-title" x="${W / 2}" y="16" text-anchor="middle">${esc(spec.title)}</text>`;
    spec.nodes.forEach((txt, i) => {
      const y = top + i * (nodeH + gap);
      const last = i === n - 1 && n > 1;
      o += `<rect class="fl-node${last ? ' last' : ''}" x="${(W - nodeW) / 2}" y="${y}" width="${nodeW}" height="${nodeH}" rx="14"/>`;
      o += `<text class="fl-node-t" x="${W / 2}" y="${y + nodeH / 2 + 4.5}" text-anchor="middle">${esc(txt)}</text>`;
      if (i < n - 1) {
        const y1 = y + nodeH + 2, y2 = y + nodeH + gap - 3;
        o += `<line class="fl-edge" x1="${W / 2}" y1="${y1}" x2="${W / 2}" y2="${y2}" marker-end="url(#${id}a)"/>`;
        const lb = spec.edges[i] || '';
        const pw = Math.min(W - 8, lb.length * 6.6 + 24);
        const py = y + nodeH + gap / 2 - 13;
        o += `<rect class="fl-pill" x="${(W - pw) / 2}" y="${py}" width="${pw}" height="24" rx="12"/>`;
        o += `<text class="fl-pill-t" x="${W / 2}" y="${py + 16}" text-anchor="middle">${esc(lb)}</text>`;
      }
    });
    return `<svg class="diagram-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.title || 'Diagram alur komposisi transformasi')}" xmlns="http://www.w3.org/2000/svg">${o}</svg>`;
  }

  function render(spec) {
    if (!spec) return '';
    try {
      if (Array.isArray(spec)) return `<div class="diagram-row">${spec.map(s => figure(s)).join('')}</div>`;
      return figure(spec);
    } catch (e) {
      console.warn('Diagram gagal dirender', e);
      return '';
    }
  }
  function figure(spec) {
    const svg = spec.type === 'flow' ? flow(spec) : plane(spec);
    const cap = spec.caption ? `<figcaption>${esc(spec.caption)}</figcaption>` : '';
    return `<figure class="diagram"><div style="width:100%;max-width:360px">${svg}${cap}</div></figure>`;
  }

  window.Diagrams = { plane, flow, render };
})();
