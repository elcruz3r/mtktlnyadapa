/* =========================================================================
   app.js — navigasi tab, kartu soal + feedback, bank soal, generator,
   simulasi PAS (CBT), dashboard, tema, dan penyimpanan localStorage
   (key: pas_mtk_tl_xi_v1) per perangkat + export/import backup.
   ========================================================================= */
(function () {
  'use strict';

  const KEY = 'pas_mtk_tl_xi_v1';
  const L = 'ABCDE';
  const BANK = window.BANK || [];
  const SUB = window.SUBMATERI || {};
  const BANK_BY_ID = {};
  BANK.forEach((q, i) => { q.no = i + 1; BANK_BY_ID[q.id] = q; });
  const BAB_NAME = { mat: 'Matriks', trf: 'Transformasi Geometri' };
  const LEVEL_NAME = { mudah: 'Mudah', sedang: 'Sedang', hots: 'HOTS/Tipe PAS', sukar: 'Sukar' };
  const KISI = window.KISI || [];
  const KISI_BY_ID = window.KISI_BY_ID || {};
  const KISI_TOTAL = KISI.reduce((s, k) => s + k.soal.length, 0);
  const HIST_MAX = 300;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = (t) => new Date(t).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const shuffle = (a) => U.shuffle(a);

  /* ===================================================================
     STATE & PENYIMPANAN
     =================================================================== */
  function defState() {
    return {
      v: 1, theme: null, createdAt: Date.now(),
      bank: {},                                   // id → {sel, ok, attempts, wrong, ts}
      kisi: {},                                   // id soal kisi-kisi → {sel, ok, attempts, wrong, ts}
      gen: { topic: 'mix', level: 'all', session: null, history: [] },
      pas: { paket: 'std', useGen: false, history: [], active: null, last: null },
      ui: { bankFilter: { bab: 'all', sub: 'all', level: 'all', status: 'all', src: 'all' }, kisiLevel: 'all', kisiGen: null }
    };
  }
  function normalize(d) {
    const s = defState();
    if (!d || typeof d !== 'object') return s;
    s.theme = d.theme === 'dark' || d.theme === 'light' ? d.theme : null;
    s.createdAt = d.createdAt || s.createdAt;
    if (d.bank && typeof d.bank === 'object') s.bank = d.bank;
    if (d.kisi && typeof d.kisi === 'object') s.kisi = d.kisi;
    if (d.gen && typeof d.gen === 'object') {
      s.gen.topic = ['mix', 'mat', 'trf'].includes(d.gen.topic) ? d.gen.topic : 'mix';
      s.gen.session = d.gen.session && Array.isArray(d.gen.session.items) ? d.gen.session : null;
      s.gen.history = Array.isArray(d.gen.history) ? d.gen.history.filter(h => h && h.q && Array.isArray(h.q.opts)) : [];
    }
    if (d.pas && typeof d.pas === 'object') {
      s.pas.paket = d.pas.paket || 'std';
      s.pas.useGen = !!d.pas.useGen;
      s.pas.history = Array.isArray(d.pas.history) ? d.pas.history : [];
      s.pas.active = d.pas.active && Array.isArray(d.pas.active.items) ? d.pas.active : null;
      s.pas.last = d.pas.last && Array.isArray(d.pas.last.items) ? d.pas.last : null;
    }
    if (d.ui && d.ui.bankFilter) Object.assign(s.ui.bankFilter, d.ui.bankFilter);
    if (d.ui && ['all', 'mudah', 'sedang', 'sukar'].includes(d.ui.kisiLevel)) s.ui.kisiLevel = d.ui.kisiLevel;
    if (d.ui && d.ui.kisiGen && d.ui.kisiGen.q && Array.isArray(d.ui.kisiGen.q.opts)) s.ui.kisiGen = d.ui.kisiGen;
    if (d.gen && ['all', 'mudah', 'sedang', 'sukar'].includes(d.gen.level)) s.gen.level = d.gen.level;
    return s;
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); return raw ? normalize(JSON.parse(raw)) : defState(); }
    catch (e) { return defState(); }
  }
  let S = load();
  let storageOk = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; }
    catch (e) {
      // kemungkinan kuota penuh → pangkas riwayat lalu coba lagi
      if (S.gen.history.length > 60) { S.gen.history = S.gen.history.slice(0, 60); try { localStorage.setItem(KEY, JSON.stringify(S)); return; } catch (e2) { /* lanjut */ } }
      if (storageOk) toast('Progres tidak bisa disimpan: penyimpanan browser penuh atau diblokir.');
      storageOk = false;
    }
  }

  /* ---------- sanitasi data impor ---------- */
  const ALLOWED = new Set(['B', 'I', 'EM', 'STRONG', 'BR', 'SUB', 'SUP', 'SPAN', 'SMALL', 'U']);
  function sanitizeHTML(str) {
    if (typeof str !== 'string' || str.indexOf('<') === -1) return str;
    const t = document.createElement('template');
    t.innerHTML = str;
    (function walk(node) {
      Array.from(node.childNodes).forEach(ch => {
        if (ch.nodeType === 1) {
          if (!ALLOWED.has(ch.tagName)) { ch.replaceWith(document.createTextNode(ch.textContent)); return; }
          Array.from(ch.attributes).forEach(a => ch.removeAttribute(a.name));
          walk(ch);
        } else if (ch.nodeType !== 3) ch.remove();
      });
    })(t.content);
    return t.innerHTML;
  }
  function sanitizeDeep(v) {
    if (typeof v === 'string') return sanitizeHTML(v);
    if (Array.isArray(v)) return v.map(sanitizeDeep);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach(k => { o[k] = sanitizeDeep(v[k]); }); return o; }
    return v;
  }

  /* ===================================================================
     UTILITAS UI
     =================================================================== */
  const DELIMS = [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '\\(', right: '\\)', display: false },
    { left: '$', right: '$', display: false }
  ];
  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: DELIMS, throwOnError: false, strict: 'ignore',
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'svg'],
        ignoredClasses: ['katex', 'no-math']
      });
    } catch (e) { console.warn('KaTeX', e); }
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  function confirmDlg(title, html, okText, danger) {
    return new Promise(resolve => {
      const d = $('#dlg');
      $('#dlgTitle').textContent = title;
      $('#dlgMsg').innerHTML = html;
      const ok = $('#dlgOk');
      ok.textContent = okText || 'Ya';
      ok.className = 'btn ' + (danger ? 'danger' : 'filled');
      if (typeof d.showModal !== 'function') { resolve(window.confirm(title)); return; }
      d.returnValue = '';
      d.addEventListener('close', function h() { d.removeEventListener('close', h); resolve(d.returnValue === 'ok'); });
      d.showModal();
    });
  }

  /* ===================================================================
     KARTU SOAL + FEEDBACK
     =================================================================== */
  function subLabel(q) { return q.subLabel || (SUB[q.sub] && SUB[q.sub].label) || ''; }
  function badgesHTML(q, o) {
    const b = [];
    if (o.num != null) b.push(`<span class="badge num">No. ${o.num}</span>`);
    b.push(`<span class="badge ${q.bab}">${BAB_NAME[q.bab] || ''}</span>`);
    const sl = subLabel(q);
    if (sl) b.push(`<span class="badge">${esc(sl)}</span>`);
    if (q.level && !o.hideLevel) b.push(`<span class="badge ${q.level}">${LEVEL_NAME[q.level] || q.level}</span>`);
    if (q.asli) b.push(`<span class="badge asli"><span class="ms" style="font-size:15px">verified</span>Soal Asli PH/Kisi-kisi</span>`);
    if (q.gen) b.push(`<span class="badge gen"><span class="ms" style="font-size:15px">casino</span>Generator</span>`);
    if (o.status) b.push('<span class="spacer"></span>' + o.status);
    return b.join('');
  }
  function genericWhy(q) {
    return `Opsi ini tidak sesuai dengan hasil perhitungan yang benar — kemungkinan terjadi salah hitung atau salah tanda pada salah satu langkah. Perhatikan jebakannya: ${q.trap}`;
  }
  function feedbackHTML(q, sel, opt) {
    opt = opt || {};
    const ok = sel === q.ans;
    let status;
    if (sel == null) status = `<div class="fb-status fb-empty"><span class="ms">help</span>Tidak dijawab. Kunci jawaban: ${L[q.ans]}</div>`;
    else if (ok) status = `<div class="fb-status fb-ok"><span class="ms fill">check_circle</span>Jawaban benar! Pertahankan 🎉</div>`;
    else status = `<div class="fb-status fb-bad"><span class="ms fill">cancel</span>Jawabanmu (${L[sel]}) belum tepat. Kunci jawaban: ${L[q.ans]}</div>`;
    const analysis = (!ok && sel != null)
      ? `<div class="box box-analysis"><h4><span class="ms">troubleshoot</span>Analisis Kesalahan — Opsi ${L[sel]}</h4><p>${(q.why && q.why[sel]) || genericWhy(q)}</p></div>` : '';
    const steps = `<div class="box box-steps"><h4><span class="ms">format_list_numbered</span>${ok ? 'Ringkasan Langkah Penyelesaian' : 'Langkah Penyelesaian Runtut'}</h4><ol>${(q.steps || []).map(s => `<li>${s}</li>`).join('')}</ol>${q.diagram ? Diagrams.render(q.diagram) : ''}</div>`;
    const answer = `<div class="box box-answer"><span class="lbl">Jawaban akhir</span><b>${L[q.ans]}.</b><span class="mathbox">${q.opts[q.ans]}</span></div>`;
    const tips = `<div class="box box-tips"><h4><span class="ms">bolt</span>Tips Cepat / Cara Praktis</h4><p>${q.tips || ''}</p></div>`;
    const trap = `<div class="box box-trap"><h4><span class="ms">warning</span>Peringatan Jebakan Umum</h4><p>${q.trap || ''}</p></div>`;
    const note = q.note ? `<div class="box box-note"><h4><span class="ms">info</span>Catatan</h4><p>${q.note}</p></div>` : '';
    const body = analysis + steps + answer + tips + trap + note;
    if (opt.collapsed) return status + `<details class="pemb"><summary><span class="ms">expand_more</span>Lihat pembahasan lengkap</summary><div class="qfeed-inner">${body}</div></details>`;
    return status + body;
  }
  function createQCard(q, o) {
    o = o || {};
    const el = document.createElement('article');
    el.className = 'qcard';
    el.dataset.qid = q.id;
    el.innerHTML = `
      <div class="qhead">${badgesHTML(q, o)}</div>
      ${q.asli && q.src ? `<div class="small muted" style="margin:-4px 0 8px">Sumber: ${esc(q.src)}</div>` : ''}
      <div class="qtext">${q.q}</div>
      <div class="opts">${q.opts.map((t, i) => `<button type="button" class="opt" data-i="${i}" aria-label="Opsi ${L[i]}"><span class="opt-letter">${L[i]}</span><span class="opt-body">${t}</span><span class="opt-mark ms fill"></span></button>`).join('')}</div>
      <div class="qfeed" aria-live="polite"></div>
      <div class="qfoot"></div>`;
    $$('.opt', el).forEach(btn => btn.addEventListener('click', () => {
      if (btn.disabled) return;
      if (o.onPick) o.onPick(+btn.dataset.i, el);
    }));
    if (o.mode === 'exam' && o.selected != null) markSelected(el, o.selected);
    if (o.reveal) reveal(el, q, o.selected, { collapsed: o.collapsed });
    renderMath(el);
    return el;
  }
  function markSelected(el, idx) {
    $$('.opt', el).forEach((b, i) => { b.classList.toggle('selected', i === idx); b.setAttribute('aria-pressed', i === idx ? 'true' : 'false'); });
  }
  function reveal(el, q, sel, opt) {
    opt = opt || {};
    $$('.opt', el).forEach((b, i) => {
      b.disabled = true;
      b.classList.remove('selected', 'correct', 'wrong', 'dim', 'pop', 'shake');
      const mark = b.querySelector('.opt-mark');
      mark.textContent = '';
      if (i === q.ans) { b.classList.add('correct'); mark.textContent = 'check_circle'; if (opt.animate) b.classList.add('pop'); }
      else if (i === sel) { b.classList.add('wrong'); mark.textContent = 'cancel'; if (opt.animate) b.classList.add('shake'); }
      else b.classList.add('dim');
    });
    const feed = el.querySelector('.qfeed');
    feed.innerHTML = feedbackHTML(q, sel, opt);
    renderMath(feed);
  }

  /* ===================================================================
     ROUTER
     =================================================================== */
  const TABS = ['home', 'kisi', 'materi', 'contoh', 'bank', 'gen', 'pas'];
  const TITLES = { home: 'Beranda', kisi: 'Latihan Kisi-kisi', materi: 'Ringkasan Materi', contoh: 'Contoh Soal', bank: 'Bank Soal', gen: 'Generator Soal Acak', pas: 'Simulasi PAS' };
  const rendered = {};
  let current = null;
  function go(tab, force) {
    if (!TABS.includes(tab)) tab = 'home';
    const changed = tab !== current;
    current = tab;
    $$('.view').forEach(v => { v.hidden = v.dataset.view !== tab; });
    $$('.nav-item').forEach(b => { if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    if (force || !rendered[tab] || tab === 'home' || (tab === 'pas' && !S.pas.active)) { RENDER[tab](); rendered[tab] = true; }
    if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
    document.title = TITLES[tab] + ' · PAS MTK TL XI';
    if (changed) { const v = $('#view-' + tab); v.style.animation = 'none'; void v.offsetWidth; v.style.animation = ''; window.scrollTo({ top: 0, behavior: 'auto' }); }
  }

  /* ===================================================================
     BERANDA / DASHBOARD
     =================================================================== */
  function stats() {
    let attempts = 0, correct = 0, uniq = 0, everWrong = 0;
    const per = { mat: { done: 0, ok: 0, total: 0 }, trf: { done: 0, ok: 0, total: 0 } };
    BANK.forEach(q => {
      per[q.bab].total++;
      const r = S.bank[q.id];
      if (!r) return;
      uniq++; per[q.bab].done++;
      if (r.ok) per[q.bab].ok++;
      attempts += r.attempts || 0;
      correct += (r.attempts || 0) - (r.wrong || 0);
      if (r.wrong) everWrong++;
    });
    let kisiDone = 0, kisiOk = 0;
    Object.keys(S.kisi).forEach(id => {
      const r = S.kisi[id]; if (!KISI_BY_ID[id] || !r) return;
      kisiDone++; if (r.ok) kisiOk++;
      attempts += r.attempts || 0;
      correct += (r.attempts || 0) - (r.wrong || 0);
    });
    const gh = S.gen.history;
    attempts += gh.length; correct += gh.filter(h => h.ok).length;
    let best = null;
    // soal bank di simulasi sudah tercatat di S.bank; di sini hanya soal generator dari simulasi
    S.pas.history.forEach(h => {
      attempts += h.genAnswered || 0;
      correct += h.genCorrect || 0;
      if (best == null || h.score > best) best = h.score;
    });
    return { attempts, correct, acc: attempts ? Math.round(correct / attempts * 100) : 0, uniq, everWrong, per, kisiDone, kisiOk, genCount: gh.length, best, last: S.pas.history[0] };
  }
  function renderHome() {
    const st = stats();
    const v = $('#view-home');
    const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
    v.innerHTML = `
      <div class="hero">
        <div class="hero-deco" aria-hidden="true">[A]</div>
        <div class="eyebrow" style="color:#fff;opacity:.85"><span class="ms">school</span>Matematika Tingkat Lanjut · Kelas XI</div>
        <h2>Siap PAS: Matriks &amp; Transformasi Geometri</h2>
        <p>Ringkasan rumus, contoh soal bertahap, ${BANK.length} soal latihan (termasuk soal asli PH/kisi-kisi), generator soal tanpa batas, dan simulasi ujian CBT — semuanya tersimpan di perangkat ini.</p>
        <div class="btn-row" style="margin-top:14px">
          <button class="btn filled" data-go="kisi"><span class="ms">checklist</span>Latihan Sesuai Kisi-kisi</button>
          <button class="btn tonal" data-go="pas"><span class="ms">timer</span>Mulai Simulasi PAS</button>
        </div>
      </div>

      <div class="stats">
        <div class="stat"><span class="ms">task_alt</span><span class="stat-val">${st.attempts}</span><span class="stat-lb">Total soal dikerjakan</span></div>
        <div class="stat"><span class="ms">percent</span><span class="stat-val">${st.acc}%</span><span class="stat-lb">Akurasi jawaban</span></div>
        <div class="stat"><span class="ms">quiz</span><span class="stat-val">${st.uniq}/${BANK.length}</span><span class="stat-lb">Bank soal tersentuh</span></div>
        <div class="stat"><span class="ms">emoji_events</span><span class="stat-val">${st.best == null ? '–' : st.best}</span><span class="stat-lb">Nilai simulasi terbaik</span></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title"><span class="ms">bar_chart</span><h3>Progres Latihan</h3></div>
          <div class="progress-row">
            <span>Kisi-kisi PAS (30 nomor)</span><b>${st.kisiDone}/${KISI_TOTAL}</b>
            <div class="bar"><i style="width:${pct(st.kisiDone, KISI_TOTAL)}%"></i></div>
            <span class="small muted">${st.kisiOk} soal terakhir dijawab benar</span>
          </div>
          ${['mat', 'trf'].map(b => `
            <div class="progress-row">
              <span>${BAB_NAME[b]}</span><b>${st.per[b].done}/${st.per[b].total}</b>
              <div class="bar"><i style="width:${pct(st.per[b].done, st.per[b].total)}%"></i></div>
              <span class="small muted">${st.per[b].ok} soal terakhir dijawab benar</span>
            </div>`).join('')}
          <div class="btn-row">
            <button class="btn ${st.everWrong ? 'danger' : 'outline'}" id="homeWrong" ${st.everWrong ? '' : 'disabled'}><span class="ms">replay</span>Ulangi ${st.everWrong} soal yang pernah salah</button>
          </div>
        </div>
        <div class="card">
          <div class="card-title"><span class="ms">history</span><h3>Aktivitas Terakhir</h3></div>
          <p class="small muted" style="margin-bottom:8px">Soal random selesai: <b class="mono">${st.genCount}</b> · Simulasi PAS: <b class="mono">${S.pas.history.length}</b>${S.pas.active ? ' · <b style="color:var(--warning)">ada ujian yang sedang berjalan</b>' : ''}</p>
          ${S.pas.history.length ? `<div class="table-wrap" style="margin:0"><table class="recap"><thead><tr><th>Tanggal</th><th class="mono">Nilai</th><th class="mono">Benar</th></tr></thead><tbody>
            ${S.pas.history.slice(0, 4).map(h => `<tr><td class="small">${fmtDate(h.date)}</td><td class="mono"><b>${h.score}</b></td><td class="mono">${h.correct}/${h.total}</td></tr>`).join('')}
          </tbody></table></div>` : '<div class="empty" style="padding:20px"><span class="ms">insights</span>Belum ada riwayat simulasi. Coba Simulasi PAS mode Mini (10 soal).</div>'}
        </div>
      </div>

      <h3 style="margin:8px 0 12px">Mulai belajar</h3>
      <div class="quick" style="margin-bottom:16px">
        <button class="quick-item" data-go="kisi"><span class="ms">checklist</span><b>Kisi-kisi PAS</b><small>${KISI_TOTAL} soal urut no. 1–30 sesuai kisi-kisi</small></button>
        <button class="quick-item" data-go="materi"><span class="ms">menu_book</span><b>Ringkasan Materi</b><small>Konsep, tabel rumus cepat, jebakan umum</small></button>
        <button class="quick-item" data-go="contoh"><span class="ms">lightbulb</span><b>Contoh Soal</b><small>${window.CONTOH.length} pembahasan langkah demi langkah</small></button>
        <button class="quick-item" data-go="bank"><span class="ms">quiz</span><b>Bank Soal</b><small>${BANK.filter(q => q.asli).length} soal asli + ${BANK.filter(q => !q.asli).length} variasi</small></button>
        <button class="quick-item" data-go="gen"><span class="ms">casino</span><b>Generator Acak</b><small>Soal baru tanpa batas + riwayat</small></button>
        <button class="quick-item" data-go="pas"><span class="ms">timer</span><b>Simulasi PAS</b><small>Mode CBT dengan timer &amp; review</small></button>
      </div>

      <div class="card tonal">
        <div class="card-title"><span class="ms">save</span><h3>Data &amp; Backup Perangkat</h3></div>
        <p class="small">Semua progres (jawaban bank soal, riwayat soal random, nilai simulasi, dan tema) disimpan di <b>localStorage browser perangkat ini</b> — tidak dikirim ke server mana pun. Pindah HP/laptop? Ekspor backup lalu impor di perangkat lain.</p>
        <div class="btn-row">
          <button class="btn filled" id="btnExport"><span class="ms">download</span>Export Backup (.json)</button>
          <button class="btn tonal" id="btnImport"><span class="ms">upload</span>Import Backup (.json)</button>
          <button class="btn danger" id="btnReset"><span class="ms">restart_alt</span>Reset Progres Perangkat</button>
        </div>
      </div>`;
    $$('[data-go]', v).forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
    const hw = $('#homeWrong', v);
    if (hw) hw.addEventListener('click', () => {
      Object.assign(S.ui.bankFilter, { bab: 'all', sub: 'all', level: 'all', status: 'salah', src: 'all' });
      save(); go('bank', true);
    });
    $('#btnExport', v).addEventListener('click', exportBackup);
    $('#btnImport', v).addEventListener('click', () => $('#importFile').click());
    $('#btnReset', v).addEventListener('click', resetAll);
  }

  function exportBackup() {
    const d = new Date();
    const ymd = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const payload = { app: 'pas_mtk_tl_xi', key: KEY, version: 1, exportedAt: d.toISOString(), data: S };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'backup-pas-mtk-tl-xi-' + ymd + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
    toast('Backup berhasil diunduh.');
  }
  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const obj = JSON.parse(reader.result);
        const data = obj && obj.data ? obj.data : obj;
        if (!data || typeof data !== 'object' || typeof data.bank !== 'object' || !data.gen || !data.pas) throw new Error('format');
        const clean = normalize(sanitizeDeep(data));
        const nBank = Object.keys(clean.bank).length;
        const ok = await confirmDlg('Impor backup?', `<p>File berisi <b>${nBank}</b> progres bank soal, <b>${clean.gen.history.length}</b> riwayat soal random, dan <b>${clean.pas.history.length}</b> nilai simulasi.</p><p class="small muted">Progres di perangkat ini akan <b>diganti</b> dengan isi backup.</p>`, 'Impor & ganti');
        if (!ok) return;
        stopTimer();
        S = clean; save(); applyTheme();
        Object.keys(rendered).forEach(k => delete rendered[k]);
        go(current || 'home', true);
        toast('Backup berhasil diimpor.');
      } catch (e) {
        toast('File backup tidak valid.');
      }
    };
    reader.readAsText(file);
  }
  async function resetAll() {
    const ok = await confirmDlg('Reset progres perangkat?', '<p>Semua jawaban bank soal, riwayat soal random, dan nilai simulasi di perangkat ini akan dihapus permanen. Disarankan <b>Export Backup</b> dulu.</p>', 'Hapus semua', true);
    if (!ok) return;
    const theme = S.theme;
    stopTimer();
    S = defState(); S.theme = theme; save();
    Object.keys(rendered).forEach(k => delete rendered[k]);
    go('home', true);
    toast('Progres perangkat telah direset.');
  }

  /* ===================================================================
     TAB KISI-KISI — latihan berurutan sesuai kisi-kisi PAS
     =================================================================== */
  let kisiFilter = 'all';
  function kisiStatusBadge(q) {
    const r = S.kisi[q.id];
    if (!r) return '';
    return r.ok ? '<span class="badge ok">✓ Benar</span>' : '<span class="badge bad">✗ Salah</span>';
  }
  function kisiSectionDone(k) {
    const n = k.soal.length;
    const ok = k.soal.filter(q => S.kisi[q.id] && S.kisi[q.id].ok).length;
    const done = k.soal.filter(q => S.kisi[q.id]).length;
    return { n, ok, done };
  }
  function renderKisi() {
    const v = $('#view-kisi');
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">checklist</span>Kisi-kisi PAS 11 MTK TL</div><h2>Latihan Sesuai Kisi-kisi</h2>
        <p>Urutan sama persis dengan nomor soal di kisi-kisi (30 nomor, 120 menit). Setiap nomor berisi 2–3 soal latihan beserta pembahasan lengkap. Jawab dulu, atau tekan <b>Lihat pembahasan</b> jika ingin langsung belajar.</p></div>
      <div class="card elev">
        <div class="progress-row" style="margin-bottom:6px">
          <span><b>Progres kisi-kisi</b></span><b id="kisiCount"></b>
          <div class="bar"><i id="kisiBar" style="width:0%"></i></div>
        </div>
        <div class="kisi-filters">
          <div class="field"><span>Tingkat kesukaran</span>
            <div class="seg cols cols-4" id="kisiLvl" role="group" aria-label="Filter tingkat kesukaran">
              <button type="button" data-l="all">Semua</button><button type="button" data-l="mudah">Mudah</button><button type="button" data-l="sedang">Sedang</button><button type="button" data-l="sukar">Sukar</button>
            </div>
          </div>
          <div class="field"><span>Status pengerjaan</span>
            <div class="seg cols cols-3" id="kisiSeg" role="group" aria-label="Filter status">
              <button type="button" data-f="all">Semua</button><button type="button" data-f="belum">Belum<span class="hide-sm"> dikerjakan</span></button><button type="button" data-f="salah">Pernah salah</button>
            </div>
          </div>
        </div>
        <p class="small muted" id="kisiLvlInfo" style="margin:10px 0 0"></p>
      </div>

      <div class="card elev kisi-gen">
        <div class="card-title"><span class="ms">auto_awesome</span><h3>Generate Soal Baru Sesuai Kisi-kisi</h3></div>
        <p class="small muted">Buat soal baru tanpa batas dengan tipe dan tingkat kesukaran yang sama seperti kisi-kisi. Angkanya selalu berbeda, lengkap dengan pembahasan. Soal yang sudah dijawab tersimpan di <b>Riwayat Soal Random</b> (tab Generator).</p>
        <div class="kisi-gen-row">
          <label class="field"><span>Nomor kisi</span><select id="kgNo"></select></label>
          <button class="btn filled" type="button" id="kgBtn"><span class="ms">auto_awesome</span>Generate Soal</button>
          <button class="btn tonal" type="button" id="kisiSim"><span class="ms">timer</span>Simulasi 30 soal · 120 menit</button>
        </div>
        <div id="kgStage"></div>
      </div>

      <nav class="subnav" id="kisiNav" aria-label="Nomor kisi-kisi"></nav>
      <div id="kisiList"></div>`;
    $$('#kisiSeg button', v).forEach(b => b.addEventListener('click', () => { kisiFilter = b.dataset.f; drawKisi(); }));
    $$('#kisiLvl button', v).forEach(b => b.addEventListener('click', () => { S.ui.kisiLevel = b.dataset.l; save(); fillKgNo(); drawKisi(); }));
    $('#kisiSim', v).addEventListener('click', () => { S.pas.paket = 'kisi'; save(); pasView = 'setup'; go('pas', true); });
    $('#kgBtn', v).addEventListener('click', () => {
      const sel = $('#kgNo', v).value;
      const q = sel === 'acak' ? KisiGen.random(S.ui.kisiLevel, 'mix') : KisiGen.gen(+sel);
      if (!q) { toast('Gagal membuat soal, coba lagi.'); return; }
      S.ui.kisiGen = { q, sel: null }; save();
      drawKgStage(true);
    });
    fillKgNo();
    drawKgStage();
    drawKisi();
  }
  const kisiLevelOk = (k) => S.ui.kisiLevel === 'all' || k.level === S.ui.kisiLevel;
  function fillKgNo() {
    const sel = $('#kgNo');
    if (!sel) return;
    const lv = S.ui.kisiLevel;
    const list = KISI.filter(kisiLevelOk);
    sel.innerHTML = `<option value="acak">Acak${lv === 'all' ? '' : ' (' + LEVEL_NAME[lv] + ')'}</option>` + list.map(k => `<option value="${k.no}">No. ${k.no} · ${esc(k.short)} (${LEVEL_NAME[k.level]})</option>`).join('');
  }
  function pushGenHistory(q, sel, mode) {
    S.gen.history.unshift({ id: q.id, q, sel, ok: sel === q.ans, ts: Date.now(), mode, topic: q.bab });
    if (S.gen.history.length > HIST_MAX) S.gen.history.length = HIST_MAX;
  }
  function drawKgStage(scroll) {
    const box = $('#kgStage');
    if (!box) return;
    box.innerHTML = '';
    const st = S.ui.kisiGen;
    if (!st) return;
    const answered = st.sel != null;
    const card = createQCard(st.q, {
      reveal: answered, selected: st.sel, hideLevel: false,
      onPick: (i, el) => {
        st.sel = i; pushGenHistory(st.q, i, 'kisi'); save();
        reveal(el, st.q, i, { animate: true });
        kgFoot(el);
        if (rendered.gen) drawGenHist();
      }
    });
    box.appendChild(card);
    if (answered) kgFoot(card);
    if (scroll) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function kgFoot(card) {
    const foot = card.querySelector('.qfoot');
    foot.innerHTML = `<button class="btn filled" type="button"><span class="ms">auto_awesome</span>Generate soal lagi</button>`;
    foot.querySelector('button').addEventListener('click', () => $('#kgBtn').click());
  }
  function updateKisiProgress() {
    const done = Object.keys(S.kisi).filter(id => KISI_BY_ID[id]).length;
    const c = $('#kisiCount'); if (c) c.textContent = `${done}/${KISI_TOTAL} soal`;
    const b = $('#kisiBar'); if (b) b.style.width = Math.round(done / KISI_TOTAL * 100) + '%';
    const nav = $('#kisiNav');
    if (nav) $$('.chip', nav).forEach(ch => {
      const k = KISI.find(x => x.no === +ch.dataset.no);
      const s = kisiSectionDone(k);
      ch.classList.toggle('done', s.ok === s.n);
      ch.classList.toggle('part', s.done > 0 && s.ok < s.n);
    });
  }
  function drawKisi() {
    const v = $('#view-kisi');
    $$('#kisiSeg button', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === kisiFilter ? 'true' : 'false'));
    $$('#kisiLvl button', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.l === S.ui.kisiLevel ? 'true' : 'false'));
    const keep = (q) => {
      const r = S.kisi[q.id];
      if (kisiFilter === 'belum') return !r;
      if (kisiFilter === 'salah') return r && r.wrong > 0;
      return true;
    };
    const visible = KISI.filter(k => kisiLevelOk(k) && k.soal.some(keep));
    const lvlNos = KISI.filter(kisiLevelOk);
    $('#kisiLvlInfo', v).innerHTML = S.ui.kisiLevel === 'all'
      ? `Menampilkan semua ${KISI.length} nomor kisi-kisi.`
      : `Tingkat <b>${LEVEL_NAME[S.ui.kisiLevel]}</b>: nomor ${lvlNos.map(k => k.no).join(', ')} (${lvlNos.length} nomor, ${lvlNos.reduce((s, k) => s + k.soal.length, 0)} soal).`;
    $('#kisiNav', v).innerHTML = visible.map(k => `<button class="chip mono" type="button" data-no="${k.no}">${k.no}</button>`).join('');
    $$('#kisiNav .chip', v).forEach(c => c.addEventListener('click', () => {
      const t = document.getElementById('kisi-' + c.dataset.no);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    const list = $('#kisiList', v);
    list.innerHTML = '';
    if (!visible.length) list.innerHTML = `<div class="empty"><span class="ms">done_all</span>Tidak ada soal pada filter ini.</div>`;
    visible.forEach(k => {
      const sec = document.createElement('section');
      sec.className = 'card kisi-sec ' + k.bab;
      sec.id = 'kisi-' + k.no;
      sec.innerHTML = `
        <div class="kisi-head">
          <span class="kisi-no mono">${k.no}</span>
          <div class="kisi-meta">
            <div class="qhead" style="margin-bottom:4px"><span class="badge ${k.level}">${LEVEL_NAME[k.level]}</span><span class="badge ${k.bab}">${esc(k.topik)}</span><span class="badge">${k.soal.length} soal</span></div>
            <p class="kisi-ind">${esc(k.ind)}</p>
          </div>
        </div>
        <div class="qlist"></div>
        <div class="btn-row" style="margin-top:12px"><button class="btn tonal kisi-more" type="button"><span class="ms">auto_awesome</span>Generate soal baru no. ${k.no}</button></div>`;
      const ql = sec.querySelector('.qlist');
      k.soal.filter(keep).forEach(q => ql.appendChild(kisiCard(q)));
      sec.querySelector('.kisi-more').addEventListener('click', () => {
        const q = KisiGen.gen(k.no);
        if (!q) { toast('Gagal membuat soal, coba lagi.'); return; }
        const card = createQCard(q, {
          status: '<span class="badge gen">Soal baru</span>',
          onPick: (i, el) => {
            pushGenHistory(q, i, 'kisi'); save();
            reveal(el, q, i, { animate: true });
            if (rendered.gen) drawGenHist();
          }
        });
        ql.appendChild(card);
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      list.appendChild(sec);
    });
    updateKisiProgress();
  }
  function kisiCard(q, fresh) {
    const r = S.kisi[q.id];
    const el = createQCard(q, {
      num: q.kisi + '.' + q.kisiPart, status: kisiStatusBadge(q), hideLevel: true,
      reveal: !!r && !fresh, selected: r ? r.sel : null, collapsed: true,
      onPick: (i, card) => answerKisi(q, i, card)
    });
    kisiFoot(el, q, !!r && !fresh);
    return el;
  }
  function kisiFoot(card, q, answered) {
    const foot = card.querySelector('.qfoot');
    if (answered) {
      foot.innerHTML = `<button class="btn outline" type="button"><span class="ms">restart_alt</span>Kerjakan ulang</button><span class="small muted" style="align-self:center">Percobaan: <b class="mono">${S.kisi[q.id].attempts}×</b></span>`;
      foot.querySelector('button').addEventListener('click', () => card.replaceWith(kisiCard(q, true)));
    } else {
      foot.innerHTML = `<button class="btn text" type="button"><span class="ms">visibility</span>Lihat pembahasan</button>`;
      foot.querySelector('button').addEventListener('click', () => {
        reveal(card, q, null);
        foot.innerHTML = `<button class="btn outline" type="button"><span class="ms">restart_alt</span>Coba jawab</button>`;
        foot.querySelector('button').addEventListener('click', () => card.replaceWith(kisiCard(q, true)));
      });
    }
  }
  function answerKisi(q, i, card) {
    const r = S.kisi[q.id] || (S.kisi[q.id] = { attempts: 0, wrong: 0 });
    r.attempts++; r.sel = i; r.ok = i === q.ans; if (!r.ok) r.wrong++; r.ts = Date.now();
    save();
    reveal(card, q, i, { animate: true });
    card.querySelector('.qhead').innerHTML = badgesHTML(q, { num: q.kisi + '.' + q.kisiPart, status: kisiStatusBadge(q), hideLevel: true });
    kisiFoot(card, q, true);
    updateKisiProgress();
  }

  /* ===================================================================
     TAB 1 — MATERI
     =================================================================== */
  const SHORT = { m1: 'Jenis Matriks', m2: 'Transpos & Kesamaan', m3: 'Operasi', m4: 'Determinan', m5: 'Invers', m6: 'Persamaan & SPL', t1: 'Translasi', t2: 'Refleksi', t3: 'Rotasi', t4: 'Dilatasi', t5: 'Matriks Transformasi', t6: 'Komposisi', tabel: 'Tabel Rumus Cepat', jebakan: 'Jebakan Umum' };
  function renderMateri() {
    const v = $('#view-materi');
    const card = (m) => `
      <article class="card elev materi-card ${m.bab}${m.trap ? ' trap-card' : ''}" id="mt-${m.id}">
        <div class="card-title"><span class="ms">${m.icon}</span><h3>${m.title}</h3></div>
        ${m.html}
      </article>`;
    const mat = window.MATERI.filter(m => m.bab === 'mat'), trf = window.MATERI.filter(m => m.bab === 'trf'), all = window.MATERI.filter(m => m.bab === 'all');
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">menu_book</span>Tab 1</div><h2>Ringkasan Konsep &amp; Rumus Inti</h2><p>Baca berurutan atau lompat lewat chip di bawah. Bagian akhir berisi tabel rumus cepat dan daftar jebakan yang sering muncul di PAS.</p></div>
      <nav class="subnav" aria-label="Bagian materi">${window.MATERI.map(m => `<button class="chip" data-target="mt-${m.id}">${SHORT[m.id] || m.title}</button>`).join('')}</nav>
      <h3 class="eyebrow" style="font-size:.8rem"><span class="ms">grid_view</span>Bab 1 — Matriks</h3>
      ${mat.map(card).join('')}
      <h3 class="eyebrow" style="font-size:.8rem;color:var(--secondary)"><span class="ms">open_with</span>Bab 2 — Transformasi Geometri</h3>
      ${trf.map(card).join('')}
      ${all.map(card).join('')}`;
    $$('.subnav .chip', v).forEach(c => c.addEventListener('click', () => {
      const t = document.getElementById(c.dataset.target);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      $$('.subnav .chip', v).forEach(x => x.setAttribute('aria-pressed', x === c ? 'true' : 'false'));
    }));
    renderMath(v);
  }

  /* ===================================================================
     TAB 2 — CONTOH SOAL
     =================================================================== */
  let contohFilter = 'all';
  function renderContoh() {
    const v = $('#view-contoh');
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">lightbulb</span>Tab 2</div><h2>Contoh Soal &amp; Pembahasan Jadi</h2><p>Setiap contoh langsung menampilkan soal, konsep dasar, langkah penyelesaian bertahap, dan jawaban akhir — tanpa perlu menebak dulu.</p></div>
      <div class="seg" id="exSeg" style="margin-bottom:16px" role="group" aria-label="Filter bab">
        <button data-f="all">Semua</button><button data-f="mat">Matriks</button><button data-f="trf">Transformasi</button>
      </div>
      <div id="exList"></div>`;
    $$('#exSeg button', v).forEach(b => b.addEventListener('click', () => { contohFilter = b.dataset.f; drawContoh(); }));
    drawContoh();
  }
  function drawContoh() {
    const v = $('#view-contoh');
    $$('#exSeg button', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === contohFilter ? 'true' : 'false'));
    const list = window.CONTOH.filter(c => contohFilter === 'all' || c.bab === contohFilter);
    const box = $('#exList', v);
    box.innerHTML = list.map(c => {
      const idx = window.CONTOH.indexOf(c) + 1;
      return `
      <article class="card elev ex-card" id="ex-${c.id}">
        <div class="ex-head"><span class="badge num">Contoh ${idx}</span><span class="badge ${c.bab}">${BAB_NAME[c.bab]}</span><span class="badge">${esc(c.tag)}</span></div>
        <h3>${c.title}</h3>
        <p class="small muted">Sumber: ${esc(c.src)}</p>
        <div class="ex-block ex-soal"><h4><span class="ms">help</span>Soal</h4><div>${c.soal}</div></div>
        <div class="ex-block ex-known"><h4><span class="ms">fact_check</span>Diketahui &amp; Konsep Dasar</h4><div>${c.known}</div></div>
        <div class="ex-block ex-steps"><h4><span class="ms">stairs</span>Langkah Penyelesaian</h4><ol>${c.steps.map(s => `<li>${s}</li>`).join('')}</ol>${c.diagram ? Diagrams.render(c.diagram) : ''}</div>
        <div class="final"><span class="ms fill">verified</span><div><small>Jawaban Akhir</small>${c.final}</div></div>
      </article>`;
    }).join('');
    renderMath(box);
  }

  /* ===================================================================
     TAB 3 — BANK SOAL
     =================================================================== */
  let bankShown = 0;
  const PAGE = 10;
  function renderBank() {
    const v = $('#view-bank');
    const nAsli = BANK.filter(q => q.asli).length;
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">quiz</span>Tab 3</div><h2>Bank Soal Latihan</h2><p>${BANK.length} soal: <b>${nAsli}</b> soal asli dari foto/PDF lampiran (badge <i>Soal Asli PH/Kisi-kisi</i>) dan <b>${BANK.length - nAsli}</b> soal variasi bertahap. Jawaban tersimpan otomatis.</p></div>
      <div class="card">
        <div class="filters">
          <label class="field"><span>Bab</span><select id="fBab"><option value="all">Semua</option><option value="mat">Matriks</option><option value="trf">Transformasi Geometri</option></select></label>
          <label class="field"><span>Sub-materi</span><select id="fSub"></select></label>
          <label class="field"><span>Tingkat kesulitan</span><select id="fLevel"><option value="all">Semua</option><option value="mudah">Mudah</option><option value="sedang">Sedang</option><option value="hots">HOTS/Tipe PAS</option></select></label>
          <label class="field"><span>Status pengerjaan</span><select id="fStatus"><option value="all">Semua</option><option value="belum">Belum dikerjakan</option><option value="salah">Pernah salah</option><option value="benar">Terakhir benar</option></select></label>
          <label class="field"><span>Sumber</span><select id="fSrc"><option value="all">Semua</option><option value="asli">Soal Asli PH/Kisi-kisi</option><option value="var">Soal variasi</option></select></label>
        </div>
      </div>
      <div class="list-meta"><span id="bankCount" class="small muted"></span><button class="btn text" id="bankReset" type="button"><span class="ms">filter_alt_off</span>Reset filter</button></div>
      <div class="qlist" id="bankList"></div>
      <div style="text-align:center;margin-top:16px"><button class="btn tonal" id="bankMore" type="button"><span class="ms">expand_more</span>Tampilkan lebih banyak</button></div>`;
    const f = S.ui.bankFilter;
    const fill = () => {
      const subs = Object.keys(SUB).filter(k => f.bab === 'all' || SUB[k].bab === f.bab);
      if (f.sub !== 'all' && !subs.includes(f.sub)) f.sub = 'all';
      $('#fSub', v).innerHTML = `<option value="all">Semua</option>` + subs.map(k => `<option value="${k}">${esc(SUB[k].label)}</option>`).join('');
      $('#fBab', v).value = f.bab; $('#fSub', v).value = f.sub; $('#fLevel', v).value = f.level; $('#fStatus', v).value = f.status; $('#fSrc', v).value = f.src;
    };
    fill();
    [['#fBab', 'bab'], ['#fSub', 'sub'], ['#fLevel', 'level'], ['#fStatus', 'status'], ['#fSrc', 'src']].forEach(([sel, key]) => {
      $(sel, v).addEventListener('change', (e) => { f[key] = e.target.value; if (key === 'bab') fill(); save(); drawBankList(); });
    });
    $('#bankReset', v).addEventListener('click', () => { Object.assign(f, { bab: 'all', sub: 'all', level: 'all', status: 'all', src: 'all' }); fill(); save(); drawBankList(); });
    $('#bankMore', v).addEventListener('click', () => drawBankList(true));
    drawBankList();
  }
  function filteredBank() {
    const f = S.ui.bankFilter;
    return BANK.filter(q => {
      if (f.bab !== 'all' && q.bab !== f.bab) return false;
      if (f.sub !== 'all' && q.sub !== f.sub) return false;
      if (f.level !== 'all' && q.level !== f.level) return false;
      if (f.src === 'asli' && !q.asli) return false;
      if (f.src === 'var' && q.asli) return false;
      const r = S.bank[q.id];
      if (f.status === 'belum' && r) return false;
      if (f.status === 'salah' && !(r && r.wrong > 0)) return false;
      if (f.status === 'benar' && !(r && r.ok)) return false;
      return true;
    });
  }
  function drawBankList(append) {
    const list = filteredBank();
    const box = $('#bankList');
    if (!append) { box.innerHTML = ''; bankShown = 0; }
    const next = list.slice(bankShown, bankShown + PAGE);
    next.forEach(q => box.appendChild(bankCard(q)));
    bankShown += next.length;
    bankListTotal = list.length;
    updateBankCount();
    $('#bankMore').hidden = bankShown >= list.length;
    if (!list.length) box.innerHTML = `<div class="empty"><span class="ms">search_off</span>Tidak ada soal yang cocok dengan filter ini.</div>`;
  }
  let bankListTotal = 0;
  function updateBankCount() {
    const el = $('#bankCount');
    if (!el) return;
    const done = Object.keys(S.bank).filter(id => BANK_BY_ID[id]).length;
    el.textContent = `Menampilkan ${bankShown} dari ${bankListTotal} soal · ${done}/${BANK.length} soal pernah dikerjakan`;
  }
  function bankStatus(q) {
    const r = S.bank[q.id];
    if (!r) return '';
    return r.ok ? '<span class="badge ok">✓ Benar</span>' : '<span class="badge bad">✗ Salah</span>';
  }
  function bankCard(q, fresh) {
    const r = S.bank[q.id];
    const el = createQCard(q, {
      num: q.no, status: bankStatus(q),
      reveal: !!r && !fresh, selected: r ? r.sel : null, collapsed: true,
      onPick: (i, card) => answerBank(q, i, card)
    });
    if (r && !fresh) addRetry(el, q);
    return el;
  }
  function answerBank(q, i, card) {
    const r = S.bank[q.id] || (S.bank[q.id] = { attempts: 0, wrong: 0 });
    r.attempts++; r.sel = i; r.ok = i === q.ans; if (!r.ok) r.wrong++; r.ts = Date.now();
    save();
    reveal(card, q, i, { animate: true });
    card.querySelector('.qhead').innerHTML = badgesHTML(q, { num: q.no, status: bankStatus(q) });
    addRetry(card, q);
    updateBankCount();
  }
  function addRetry(card, q) {
    const foot = card.querySelector('.qfoot');
    foot.innerHTML = `<button class="btn outline" type="button"><span class="ms">restart_alt</span>Kerjakan ulang</button><span class="small muted" style="align-self:center">Percobaan: <b class="mono">${S.bank[q.id].attempts}×</b></span>`;
    foot.querySelector('button').addEventListener('click', () => { const fresh = bankCard(q, true); card.replaceWith(fresh); });
  }

  /* ===================================================================
     TAB 4 — GENERATOR SOAL ACAK
     =================================================================== */
  let histShown = 0;
  function renderGen() {
    const v = $('#view-gen');
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">casino</span>Tab 4</div><h2>Generator Soal Acak</h2><p>Mesin pembuat soal tanpa batas: angka selalu baru, 4 pengecoh disusun dari kesalahan umum siswa, dan pembahasan otomatis menyesuaikan angka yang muncul.</p></div>
      <div class="card gen-top">
        <div class="field"><span>Topik</span>
          <div class="seg" id="genTopic" role="group" aria-label="Topik generator">
            <button data-t="mix" type="button">Campuran</button><button data-t="mat" type="button">Matriks</button><button data-t="trf" type="button">Transformasi Geometri</button>
          </div>
        </div>
        <div class="field"><span>Tingkat kesukaran</span>
          <div class="seg cols cols-4" id="genLevel" role="group" style="max-width:520px" aria-label="Tingkat kesukaran generator">
            <button data-l="all" type="button">Semua</button><button data-l="mudah" type="button">Mudah</button><button data-l="sedang" type="button">Sedang</button><button data-l="sukar" type="button">Sukar</button>
          </div>
          <span class="small muted" style="font-weight:500;letter-spacing:0" id="genLevelInfo"></span>
        </div>
        <div class="btn-row">
          <button class="btn filled" id="genOne" type="button"><span class="ms">auto_awesome</span>Generate Soal Baru</button>
          <button class="btn tonal" data-quiz="5" type="button"><span class="ms">play_arrow</span>Kuis Acak 5 Soal</button>
          <button class="btn tonal" data-quiz="10" type="button">10 Soal</button>
          <button class="btn tonal" data-quiz="15" type="button">15 Soal</button>
        </div>
      </div>
      <div id="genStage"></div>
      <div class="card" id="genHistCard">
        <div class="card-title"><span class="ms">history</span><h3>Riwayat Soal Random</h3><span class="badge num" id="genHistN" style="margin-left:auto"></span></div>
        <p class="small muted">Setiap soal acak yang selesai dikerjakan disimpan <b>utuh</b> (teks soal, opsi A–E, jawabanmu, kunci, dan pembahasannya) di perangkat ini — angkanya tidak berubah walau halaman di-refresh.</p>
        <div id="genHist"></div>
        <div class="btn-row" style="margin-top:10px">
          <button class="btn text" id="genHistMore" type="button" hidden><span class="ms">expand_more</span>Tampilkan lebih banyak</button>
          <span style="flex:1"></span>
          <button class="btn danger" id="genHistClear" type="button"><span class="ms">delete</span>Hapus riwayat</button>
        </div>
      </div>`;
    const seg = () => $$('#genTopic button', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.t === S.gen.topic ? 'true' : 'false'));
    seg();
    $$('#genTopic button', v).forEach(b => b.addEventListener('click', () => { S.gen.topic = b.dataset.t; save(); seg(); lvlSeg(); }));
    const lvlSeg = () => {
      $$('#genLevel button', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.l === S.gen.level ? 'true' : 'false'));
      const info = $('#genLevelInfo', v);
      if (S.gen.level === 'all') info.textContent = 'Semua jenis soal generator (16 jenis).';
      else { const nos = KisiGen.pool(S.gen.level, S.gen.topic); info.textContent = `Soal dibuat sesuai kisi-kisi tingkat ${LEVEL_NAME[S.gen.level]}: nomor ${nos.join(', ')}.`; }
    };
    lvlSeg();
    $$('#genLevel button', v).forEach(b => b.addEventListener('click', () => { S.gen.level = b.dataset.l; save(); lvlSeg(); }));
    $('#genOne', v).addEventListener('click', () => startGen('single', 1));
    $$('[data-quiz]', v).forEach(b => b.addEventListener('click', () => startGen('quiz', +b.dataset.quiz)));
    $('#genHistMore', v).addEventListener('click', () => drawGenHist(true));
    $('#genHistClear', v).addEventListener('click', async () => {
      if (!S.gen.history.length) return;
      const ok = await confirmDlg('Hapus riwayat soal random?', `<p>${S.gen.history.length} soal di riwayat akan dihapus dari perangkat ini.</p>`, 'Hapus', true);
      if (!ok) return;
      S.gen.history = []; save(); drawGenHist();
    });
    drawGenStage(); drawGenHist();
  }
  async function startGen(mode, n) {
    const s = S.gen.session;
    if (s && s.mode === 'quiz' && !s.finished && s.answers.some(a => a != null)) {
      const ok = await confirmDlg('Tinggalkan kuis yang sedang berjalan?', '<p>Soal yang sudah dijawab tetap tersimpan di riwayat.</p>', 'Mulai baru');
      if (!ok) return;
    }
    const lv = S.gen.level || 'all';
    let items;
    if (lv !== 'all' && window.KisiGen) {
      items = mode === 'single' ? [KisiGen.random(lv, S.gen.topic)].filter(Boolean) : KisiGen.quiz(lv, S.gen.topic, n);
    }
    if (!items || !items.length) items = mode === 'single' ? [Gen.generate(S.gen.topic)] : Gen.quiz(S.gen.topic, n);
    S.gen.session = { mode, topic: S.gen.topic, level: lv, items, answers: items.map(() => null), idx: 0, finished: false, startedAt: Date.now() };
    save();
    drawGenStage(true);
  }
  function drawGenStage(scroll) {
    const box = $('#genStage');
    const s = S.gen.session;
    box.innerHTML = '';
    if (!s) {
      box.innerHTML = `<div class="empty" style="margin-bottom:16px"><span class="ms">auto_awesome</span>Pilih topik, lalu tekan <b>Generate Soal Baru</b> atau mulai <b>Kuis Acak</b>.</div>`;
      return;
    }
    if (s.mode === 'quiz' && s.finished) { drawQuizSummary(box, s); return; }
    const idx = s.idx, q = s.items[idx];
    if (s.mode === 'quiz') {
      const done = s.answers.filter(a => a != null).length;
      const correct = s.answers.filter((a, i) => a != null && a === s.items[i].ans).length;
      const bar = document.createElement('div');
      bar.className = 'quiz-bar';
      bar.innerHTML = `<span class="mono">Soal ${idx + 1}/${s.items.length}</span><div class="bar"><i style="width:${Math.round(done / s.items.length * 100)}%"></i></div><span class="mono">✓ ${correct}</span>`;
      box.appendChild(bar);
    }
    const answered = s.answers[idx] != null;
    const card = createQCard(q, {
      num: s.mode === 'quiz' ? idx + 1 : null,
      reveal: answered, selected: s.answers[idx],
      onPick: (i, el) => answerGen(i, el)
    });
    box.appendChild(card);
    if (answered) addGenNext(card);
    if (scroll) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function answerGen(i, card) {
    const s = S.gen.session;
    const q = s.items[s.idx];
    s.answers[s.idx] = i;
    S.gen.history.unshift({ id: q.id, q, sel: i, ok: i === q.ans, ts: Date.now(), mode: s.mode, topic: s.topic });
    if (S.gen.history.length > HIST_MAX) S.gen.history.length = HIST_MAX;
    save();
    reveal(card, q, i, { animate: true });
    addGenNext(card);
    drawGenHist();
    if (s.mode === 'quiz') {
      const done = s.answers.filter(a => a != null).length;
      const correct = s.answers.filter((a, k) => a != null && a === s.items[k].ans).length;
      const bar = $('#genStage .quiz-bar');
      if (bar) bar.innerHTML = `<span class="mono">Soal ${s.idx + 1}/${s.items.length}</span><div class="bar"><i style="width:${Math.round(done / s.items.length * 100)}%"></i></div><span class="mono">✓ ${correct}</span>`;
    }
  }
  function addGenNext(card) {
    const s = S.gen.session;
    const foot = card.querySelector('.qfoot');
    if (s.mode === 'single') {
      foot.innerHTML = `<button class="btn filled" type="button"><span class="ms">auto_awesome</span>Generate Soal Baru</button>`;
      foot.querySelector('button').addEventListener('click', () => startGen('single', 1));
      return;
    }
    const last = s.idx >= s.items.length - 1;
    foot.innerHTML = `<button class="btn filled" type="button">${last ? '<span class="ms">emoji_events</span>Lihat hasil kuis' : 'Soal berikutnya<span class="ms">chevron_right</span>'}</button>`;
    foot.querySelector('button').addEventListener('click', () => {
      if (last) s.finished = true; else s.idx++;
      save(); drawGenStage(true);
    });
  }
  function drawQuizSummary(box, s) {
    const total = s.items.length;
    const correct = s.answers.filter((a, i) => a === s.items[i].ans).length;
    const p = Math.round(correct / total * 100);
    const wrap = document.createElement('div');
    wrap.className = 'card elev';
    wrap.innerHTML = `
      <div class="card-title"><span class="ms">emoji_events</span><h3>Hasil Kuis Acak</h3></div>
      <div class="score-ring" style="--p:${p}"><div><div><b>${p}</b><small>nilai</small></div></div></div>
      <p style="text-align:center"><b class="mono">${correct}/${total}</b> soal benar · topik <b>${s.topic === 'mat' ? 'Matriks' : s.topic === 'trf' ? 'Transformasi Geometri' : 'Campuran'}</b>${s.level && s.level !== 'all' ? ' · tingkat <b>' + LEVEL_NAME[s.level] + '</b>' : ''}</p>
      <div class="btn-row" style="justify-content:center;margin-bottom:12px">
        <button class="btn filled" type="button" id="qzAgain"><span class="ms">refresh</span>Kuis baru (${total} soal)</button>
        <button class="btn tonal" type="button" id="qzOne"><span class="ms">auto_awesome</span>Generate satuan</button>
      </div>
      <h4>Review jawaban</h4>
      <div id="qzReview"></div>`;
    box.appendChild(wrap);
    $('#qzAgain', wrap).addEventListener('click', () => startGen('quiz', total));
    $('#qzOne', wrap).addEventListener('click', () => startGen('single', 1));
    const rv = $('#qzReview', wrap);
    s.items.forEach((q, i) => rv.appendChild(histItem({ q, sel: s.answers[i], ok: s.answers[i] === q.ans, ts: s.startedAt }, i + 1)));
    renderMath(rv);
  }
  function histItem(h, n) {
    const d = document.createElement('details');
    d.className = 'hist-item';
    const status = h.sel == null ? '<span class="badge">–</span>' : h.ok ? '<span class="badge ok">✓ Benar</span>' : '<span class="badge bad">✗ Salah</span>';
    d.innerHTML = `<summary>${status}<span class="badge num">#${n}</span><span class="hq">${esc(h.q.subLabel || subLabel(h.q))}</span><span class="mono">${fmtDate(h.ts)}</span><span class="ms">expand_more</span></summary><div class="hist-body"></div>`;
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      const body = d.querySelector('.hist-body');
      if (body.childNodes.length) return;
      body.appendChild(createQCard(h.q, { reveal: true, selected: h.sel, collapsed: false }));
    });
    return d;
  }
  function drawGenHist(append) {
    const box = $('#genHist');
    if (!box) return;
    const H = S.gen.history;
    $('#genHistN').textContent = H.length + ' soal';
    if (!append) { box.innerHTML = ''; histShown = 0; }
    if (!H.length) { box.innerHTML = `<div class="empty" style="padding:20px"><span class="ms">history</span>Belum ada soal random yang dikerjakan.</div>`; $('#genHistMore').hidden = true; return; }
    const next = H.slice(histShown, histShown + 20);
    next.forEach((h, k) => box.appendChild(histItem(h, H.length - (histShown + k))));
    histShown += next.length;
    $('#genHistMore').hidden = histShown >= H.length;
  }

  /* ===================================================================
     TAB 5 — SIMULASI PAS (CBT)
     =================================================================== */
  const PAKET = [
    { id: 'kisi', name: 'Sesuai Kisi-kisi', n: KISI.length || 30, min: 120, desc: 'Format PAS besok: 1 soal per nomor kisi, urut 1–30' },
    { id: 'mini', name: 'Mini', n: 10, min: 20, desc: 'Pemanasan cepat' },
    { id: 'std', name: 'Standar', n: 25, min: 60, desc: 'Setara satu sesi PAS' },
    { id: 'full', name: 'Lengkap', n: 40, min: 90, desc: 'Latihan daya tahan' }
  ];
  let pasView = 'setup';
  let timerId = null;
  let reviewFilter = 'all';
  const itemQ = (it) => (it.k ? KISI_BY_ID[it.k] : it.b ? BANK_BY_ID[it.b] : it.g);
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function remainingSec(A) { return Math.round((A.startedAt + A.duration * 1000 - Date.now()) / 1000); }

  function renderPas() {
    const A = S.pas.active;
    if (A) {
      if (A.items.some(it => !itemQ(it))) { S.pas.active = null; save(); }
      else if (remainingSec(A) <= 0) { finishExam(true); return; }
      else { renderExam(); return; }
    }
    stopTimer();
    if (pasView === 'result' && S.pas.last) renderResult(); else renderPasSetup();
  }
  function renderPasSetup() {
    const v = $('#view-pas');
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">timer</span>Tab 5</div><h2>Simulasi PAS — Mode Ujian CBT</h2><p>Soal diambil seimbang dari bab Matriks dan Transformasi Geometri. Ada timer mundur, tombol ragu-ragu, grid navigasi, rekap nilai per bab, dan review pembahasan lengkap.</p></div>
      <div class="card elev">
        <div class="card-title"><span class="ms">tune</span><h3>Pilih paket ujian</h3></div>
        <div class="paket" role="group" aria-label="Paket ujian">
          ${PAKET.map(p => `<button type="button" class="paket-item" data-p="${p.id}" aria-pressed="${S.pas.paket === p.id}"><b>${p.name}</b><span class="mono">${p.n} soal · ${p.min} menit</span><span class="small">${p.desc}</span></button>`).join('')}
        </div>
        <label class="check"><input type="checkbox" id="pasGen" ${S.pas.useGen ? 'checked' : ''}> Campurkan ±30% soal baru dari Generator Acak</label>
        <div class="btn-row" style="margin-top:8px">
          <button class="btn filled" id="pasStart" type="button"><span class="ms">play_arrow</span>Mulai Ujian</button>
          ${S.pas.last ? '<button class="btn tonal" id="pasLast" type="button"><span class="ms">fact_check</span>Review ujian terakhir</button>' : ''}
        </div>
        <p class="small muted" style="margin-top:10px">Tips: jawaban tersimpan otomatis. Jika halaman tertutup, ujian bisa dilanjutkan — tetapi waktu tetap berjalan.</p>
      </div>
      <div class="card">
        <div class="card-title"><span class="ms">history</span><h3>Riwayat Nilai Simulasi</h3></div>
        ${S.pas.history.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Tanggal</th><th>Paket</th><th>Nilai</th><th>Benar</th><th>Matriks</th><th>Transformasi</th><th>Waktu</th></tr></thead><tbody>
          ${S.pas.history.map(h => `<tr><td>${fmtDate(h.date)}</td><td>${esc((PAKET.find(p => p.id === h.paket) || {}).name || h.paket)}</td><td class="mono"><b>${h.score}</b></td><td class="mono">${h.correct}/${h.total}</td><td class="mono">${h.perBab.mat.c}/${h.perBab.mat.t}</td><td class="mono">${h.perBab.trf.c}/${h.perBab.trf.t}</td><td class="mono">${fmtDur(h.usedSec)}${h.auto ? ' ⏱' : ''}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="empty" style="padding:20px"><span class="ms">insights</span>Belum ada riwayat nilai.</div>'}
      </div>`;
    $$('.paket-item', v).forEach(b => b.addEventListener('click', () => { S.pas.paket = b.dataset.p; save(); $$('.paket-item', v).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); }));
    $('#pasGen', v).addEventListener('change', (e) => { S.pas.useGen = e.target.checked; save(); });
    $('#pasStart', v).addEventListener('click', startExam);
    const pl = $('#pasLast', v);
    if (pl) pl.addEventListener('click', () => { pasView = 'result'; reviewFilter = 'all'; renderPas(); });
  }
  function fmtDur(sec) {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(s).padStart(2, '0');
  }
  function startExam() {
    const pk = PAKET.find(p => p.id === S.pas.paket) || PAKET[2];
    if (pk.id === 'kisi') {
      const items = KISI.map(k => ({ k: U.pick(k.soal).id, bab: k.bab }));
      S.pas.active = { id: 'P' + Date.now().toString(36), paket: pk.id, startedAt: Date.now(), duration: pk.min * 60, items, answers: items.map(() => null), ragu: items.map(() => false), idx: 0 };
      save(); renderExam();
      toast(`Ujian dimulai: ${items.length} soal sesuai kisi-kisi, ${pk.min} menit. Semangat!`);
      return;
    }
    const nGen = S.pas.useGen ? Math.round(pk.n * 0.3) : 0;
    const nBank = pk.n - nGen;
    const half = Math.ceil(nBank / 2);
    const mats = shuffle(BANK.filter(q => q.bab === 'mat')).slice(0, half).map(q => ({ b: q.id, bab: 'mat' }));
    const trfs = shuffle(BANK.filter(q => q.bab === 'trf')).slice(0, nBank - half).map(q => ({ b: q.id, bab: 'trf' }));
    const gens = nGen ? Gen.quiz('mix', nGen).map(q => ({ g: q, bab: q.bab })) : [];
    const all = mats.concat(trfs, gens);
    const items = shuffle(all.filter(x => x.bab === 'mat')).concat(shuffle(all.filter(x => x.bab === 'trf')));
    S.pas.active = { id: 'P' + Date.now().toString(36), paket: pk.id, startedAt: Date.now(), duration: pk.min * 60, items, answers: items.map(() => null), ragu: items.map(() => false), idx: 0 };
    save();
    renderExam();
    toast(`Ujian dimulai: ${items.length} soal, ${pk.min} menit. Semangat!`);
  }
  function renderExam() {
    const A = S.pas.active;
    const v = $('#view-pas');
    v.innerHTML = `
      <div class="cbt-top">
        <span class="timer" id="timer" role="timer" aria-live="off"><span class="ms">timer</span><span id="timerTxt">--:--</span></span>
        <span class="mono small" id="cbtPos"></span>
        <span class="grow"></span>
        <button class="btn danger" id="finishBtn" type="button"><span class="ms">done_all</span>Selesai</button>
      </div>
      <div class="cbt">
        <div>
          <div id="cbtQ"></div>
          <div class="cbt-nav">
            <button class="btn outline" id="prevBtn" type="button"><span class="ms">chevron_left</span><span class="hide-sm">Sebelumnya</span></button>
            <button class="btn warn" id="raguBtn" type="button"><span class="ms">flag</span><span>Ragu-ragu</span></button>
            <button class="btn filled" id="nextBtn" type="button"><span class="hide-sm">Berikutnya</span><span class="ms">chevron_right</span></button>
          </div>
        </div>
        <aside class="card cbt-side">
          <div class="card-title"><span class="ms">grid_view</span><h3>Navigasi Soal</h3></div>
          <div class="numgrid" id="numgrid"></div>
          <div class="legend"><span><i style="background:var(--success)"></i>Dijawab</span><span><i style="background:var(--warning)"></i>Ragu-ragu</span><span><i style="background:var(--surface-3)"></i>Kosong</span></div>
          <p class="small muted" id="cbtStat" style="margin-top:10px"></p>
        </aside>
      </div>`;
    $('#prevBtn', v).addEventListener('click', () => moveExam(-1));
    $('#nextBtn', v).addEventListener('click', () => moveExam(1));
    $('#raguBtn', v).addEventListener('click', () => { A.ragu[A.idx] = !A.ragu[A.idx]; save(); updateExamUI(); });
    $('#finishBtn', v).addEventListener('click', confirmFinish);
    const grid = $('#numgrid', v);
    grid.innerHTML = A.items.map((_, i) => `<button type="button" data-i="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join('');
    grid.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; A.idx = +b.dataset.i; save(); showExamQ(); });
    showExamQ();
    startTimer();
  }
  function moveExam(d) {
    const A = S.pas.active;
    const n = A.idx + d;
    if (n < 0 || n >= A.items.length) { if (d > 0) confirmFinish(); return; }
    A.idx = n; save(); showExamQ();
  }
  function showExamQ() {
    const A = S.pas.active;
    const q = itemQ(A.items[A.idx]);
    const box = $('#cbtQ');
    box.innerHTML = '';
    box.appendChild(createQCard(q, {
      num: A.idx + 1, mode: 'exam', selected: A.answers[A.idx], hideLevel: true,
      onPick: (i, el) => { A.answers[A.idx] = i; markSelected(el, i); save(); updateExamUI(); }
    }));
    updateExamUI();
    const top = $('.cbt-top');
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
  }
  function updateExamUI() {
    const A = S.pas.active;
    if (!A) return;
    $$('#numgrid button').forEach((b, i) => {
      b.className = (A.ragu[i] ? 'ragu' : A.answers[i] != null ? 'ans' : '') + (i === A.idx ? ' cur' : '');
    });
    const done = A.answers.filter(a => a != null).length, rg = A.ragu.filter(Boolean).length;
    $('#cbtPos').innerHTML = `<span class="hide-sm">Soal </span>${A.idx + 1}/${A.items.length}`;
    $('#cbtStat').textContent = `Terjawab ${done}/${A.items.length} · ragu-ragu ${rg} · kosong ${A.items.length - done}`;
    const rb = $('#raguBtn'); rb.classList.toggle('on', !!A.ragu[A.idx]); rb.setAttribute('aria-pressed', A.ragu[A.idx] ? 'true' : 'false');
    $('#prevBtn').disabled = A.idx === 0;
    const nb = $('#nextBtn');
    nb.innerHTML = A.idx === A.items.length - 1 ? '<span class="hide-sm">Selesai</span><span class="ms">done_all</span>' : '<span class="hide-sm">Berikutnya</span><span class="ms">chevron_right</span>';
  }
  function startTimer() {
    stopTimer();
    const tick = () => {
      const A = S.pas.active;
      if (!A) { stopTimer(); return; }
      const r = remainingSec(A);
      const t = $('#timerTxt');
      if (t) { t.textContent = fmtDur(r); $('#timer').classList.toggle('low', r <= 300); }
      if (r <= 0) { stopTimer(); finishExam(true); }
    };
    tick();
    timerId = setInterval(tick, 1000);
  }
  async function confirmFinish() {
    const A = S.pas.active;
    const kosong = A.answers.filter(a => a == null).length, rg = A.ragu.filter(Boolean).length;
    const ok = await confirmDlg('Selesaikan ujian?', `<p>Masih ada <b>${kosong}</b> soal kosong dan <b>${rg}</b> soal ragu-ragu.</p><p class="small muted">Setelah selesai, jawaban tidak dapat diubah dan pembahasan akan ditampilkan.</p>`, 'Selesai & lihat nilai');
    if (ok && S.pas.active) finishExam(false);
  }
  function finishExam(auto) {
    stopTimer();
    const A = S.pas.active;
    if (!A) return;
    const per = { mat: { c: 0, t: 0 }, trf: { c: 0, t: 0 } };
    let correct = 0, answered = 0, genAnswered = 0, genCorrect = 0;
    A.items.forEach((it, i) => {
      const q = itemQ(it); if (!q) return;
      const sel = A.answers[i];
      per[q.bab].t++;
      if (sel != null) answered++;
      if (sel === q.ans) { correct++; per[q.bab].c++; }
      if (sel == null) return;
      if (it.b || it.k) {
        // jawaban soal bank/kisi ikut tercatat di progres tab masing-masing (filter "Pernah salah")
        const store = it.k ? S.kisi : S.bank, id = it.k || it.b;
        const r = store[id] || (store[id] = { attempts: 0, wrong: 0 });
        r.attempts++; r.sel = sel; r.ok = sel === q.ans; if (!r.ok) r.wrong++; r.ts = Date.now();
      } else { genAnswered++; if (sel === q.ans) genCorrect++; }
    });
    const total = A.items.length;
    const res = {
      id: A.id, date: Date.now(), paket: A.paket, total, correct, answered, genAnswered, genCorrect,
      score: Math.round(correct / total * 100), perBab: per,
      usedSec: Math.min(A.duration, (Date.now() - A.startedAt) / 1000), auto: !!auto
    };
    S.pas.history.unshift(res);
    if (S.pas.history.length > 50) S.pas.history.length = 50;
    S.pas.last = Object.assign({}, res, { items: A.items, answers: A.answers, ragu: A.ragu });
    S.pas.active = null;
    save();
    pasView = 'result'; reviewFilter = 'all';
    if (current === 'pas') { renderPas(); window.scrollTo({ top: 0 }); } else rendered.pas = false;
    toast(auto ? 'Waktu habis! Ujian dikumpulkan otomatis.' : 'Ujian selesai. Lihat nilai dan pembahasanmu.');
  }
  function renderResult() {
    const R = S.pas.last;
    const v = $('#view-pas');
    const pkt = (PAKET.find(p => p.id === R.paket) || {}).name || R.paket;
    const pct = (c, t) => (t ? Math.round(c / t * 100) : 0);
    v.innerHTML = `
      <div class="page-head"><div class="eyebrow"><span class="ms">emoji_events</span>Hasil Simulasi PAS</div><h2>Nilai kamu: <span class="mono">${R.score}</span></h2><p>${fmtDate(R.date)} · paket ${esc(pkt)} · waktu terpakai ${fmtDur(R.usedSec)}${R.auto ? ' (waktu habis)' : ''}</p></div>
      <div class="grid-2">
        <div class="card elev" style="text-align:center">
          <div class="score-ring" style="--p:${R.score}"><div><div><b>${R.score}</b><small>dari 100</small></div></div></div>
          <p><b class="mono">${R.correct}/${R.total}</b> benar · <b class="mono">${R.total - R.answered}</b> kosong</p>
          <div class="btn-row" style="justify-content:center">
            <button class="btn filled" id="resNew" type="button"><span class="ms">refresh</span>Simulasi baru</button>
            <button class="btn tonal" id="resWrong" type="button"><span class="ms">quiz</span>Ulangi soal yang salah</button>
          </div>
        </div>
        <div class="card">
          <div class="card-title"><span class="ms">table_chart</span><h3>Rekap Skor per Bab</h3></div>
          <table class="recap"><thead><tr><th>Bab</th><th class="mono">Benar</th><th class="mono">%</th></tr></thead><tbody>
            ${['mat', 'trf'].map(b => `<tr><td>${BAB_NAME[b]}<div class="bar ok" style="margin-top:6px"><i style="width:${pct(R.perBab[b].c, R.perBab[b].t)}%"></i></div></td><td class="mono">${R.perBab[b].c}/${R.perBab[b].t}</td><td class="mono"><b>${pct(R.perBab[b].c, R.perBab[b].t)}</b></td></tr>`).join('')}
          </tbody></table>
          <p class="small muted" style="margin-top:10px">${R.perBab.mat.t && R.perBab.trf.t ? (pct(R.perBab.mat.c, R.perBab.mat.t) < pct(R.perBab.trf.c, R.perBab.trf.t) ? 'Fokuskan latihan berikutnya pada bab <b>Matriks</b>.' : pct(R.perBab.mat.c, R.perBab.mat.t) > pct(R.perBab.trf.c, R.perBab.trf.t) ? 'Fokuskan latihan berikutnya pada bab <b>Transformasi Geometri</b>.' : 'Kemampuan kedua bab seimbang — pertahankan!') : ''}</p>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><span class="ms">fact_check</span><h3>Review Pembahasan</h3></div>
        <div class="seg" id="revSeg" role="group" aria-label="Filter review">
          <button data-f="all" type="button">Semua</button><button data-f="wrong" type="button">Salah</button><button data-f="empty" type="button">Kosong</button><button data-f="ragu" type="button">Ragu-ragu</button>
        </div>
      </div>
      <div class="qlist" id="revList"></div>`;
    $('#resNew', v).addEventListener('click', () => { pasView = 'setup'; renderPas(); });
    $('#resWrong', v).addEventListener('click', () => {
      if (R.paket === 'kisi') { kisiFilter = 'salah'; go('kisi', true); return; }
      Object.assign(S.ui.bankFilter, { bab: 'all', sub: 'all', level: 'all', status: 'salah', src: 'all' }); save(); go('bank', true); });
    $$('#revSeg button', v).forEach(b => b.addEventListener('click', () => { reviewFilter = b.dataset.f; drawReview(); }));
    drawReview();
  }
  function drawReview() {
    const R = S.pas.last;
    $$('#revSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === reviewFilter ? 'true' : 'false'));
    const box = $('#revList');
    box.innerHTML = '';
    let n = 0;
    R.items.forEach((it, i) => {
      const q = itemQ(it); if (!q) return;
      const sel = R.answers[i];
      if (reviewFilter === 'wrong' && !(sel != null && sel !== q.ans)) return;
      if (reviewFilter === 'empty' && sel != null) return;
      if (reviewFilter === 'ragu' && !(R.ragu && R.ragu[i])) return;
      n++;
      const st = sel == null ? '<span class="badge">Kosong</span>' : sel === q.ans ? '<span class="badge ok">✓ Benar</span>' : '<span class="badge bad">✗ Salah</span>';
      box.appendChild(createQCard(q, { num: i + 1, reveal: true, selected: sel, collapsed: true, status: st + (R.ragu && R.ragu[i] ? ' <span class="badge sedang">Ragu</span>' : '') }));
    });
    if (!n) box.innerHTML = `<div class="empty"><span class="ms">done_all</span>Tidak ada soal pada kategori ini.</div>`;
  }

  /* ===================================================================
     TEMA & INISIALISASI
     =================================================================== */
  function currentTheme() {
    return S.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function applyTheme() {
    const t = currentTheme();
    document.documentElement.setAttribute('data-theme', t);
    const icon = $('#themeBtn .ms');
    if (icon) icon.textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
    $('#themeBtn').setAttribute('aria-label', t === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#11141a' : '#f5f7fc');
  }

  const RENDER = { home: renderHome, kisi: renderKisi, materi: renderMateri, contoh: renderContoh, bank: renderBank, gen: renderGen, pas: renderPas };

  function init() {
    applyTheme();
    $('#themeBtn').addEventListener('click', () => {
      S.theme = currentTheme() === 'dark' ? 'light' : 'dark';
      save(); applyTheme();
    });
    if (window.matchMedia) {
      const mq = matchMedia('(prefers-color-scheme: dark)');
      const h = () => { if (!S.theme) applyTheme(); };
      if (mq.addEventListener) mq.addEventListener('change', h); else if (mq.addListener) mq.addListener(h);
    }
    $$('.nav-item').forEach(b => b.addEventListener('click', () => go(b.dataset.tab)));
    window.addEventListener('hashchange', () => { const t = location.hash.slice(1); if (t && t !== current) go(t); });
    $('#importFile').addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (f) importBackup(f); e.target.value = ''; });
    // sinkron antartab browser
    window.addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) { S = load(); applyTheme(); } });
    // fallback: jika font ikon gagal dimuat, sembunyikan ikon agar nama ligatur tidak tampil sebagai teks
    if (document.fonts && document.fonts.load) {
      setTimeout(() => {
        document.fonts.load('24px "Material Symbols Rounded"', 'home').then(f => { if (!f.length) document.documentElement.classList.add('no-icons'); }).catch(() => document.documentElement.classList.add('no-icons'));
      }, 2500);
    }
    go((location.hash || '#home').slice(1));
    if (S.pas.active && current !== 'pas') toast('Ada simulasi PAS yang sedang berjalan — buka tab Simulasi untuk melanjutkan.');
    if (typeof window.renderMathInElement !== 'function') toast('Rumus matematika gagal dimuat. Periksa koneksi internet lalu muat ulang.');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
