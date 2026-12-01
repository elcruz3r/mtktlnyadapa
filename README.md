# PAS MTK TL XI — Matriks & Transformasi Geometri

Media belajar interaktif untuk persiapan PAS Matematika Tingkat Lanjut Kelas XI.
Situs ini statis murni (HTML + CSS + JavaScript biasa), tanpa build tools atau Node.js.

## Isi
| Tab | Fitur |
|---|---|
| Beranda | Statistik progres, akurasi, export/import backup `.json`, reset progres |
| Kisi-kisi | 80 soal latihan berurutan sesuai kisi-kisi PAS no. 1–30 (2–3 soal per nomor) + pembahasan; filter Mudah/Sedang/Sukar; generator soal baru per nomor kisi; paket simulasi 30 soal · 120 menit |
| Materi | Ringkasan konsep, tabel rumus cepat, diagram SVG, daftar jebakan umum |
| Contoh | 15 contoh soal: Soal → Diketahui & Konsep → Langkah → Jawaban Akhir |
| Bank Soal | 124 soal (57 soal asli PH/kisi-kisi + 67 variasi Mudah → Sedang → HOTS), filter bab/sub-materi/tingkat/status/sumber |
| Generator | Soal acak tanpa batas (16 jenis), 4 pengecoh dari kesalahan umum, pembahasan otomatis, riwayat tersimpan utuh |
| Simulasi | Mode CBT: timer, ragu-ragu, grid navigasi, rekap per bab, review pembahasan |

## Struktur
```
index.html
css/style.css
js/util.js          helper matematika & LaTeX
js/diagrams.js      generator SVG bidang Kartesius & alur komposisi
js/materi-data.js   ringkasan materi + contoh soal
js/bank-soal.js     bank soal
js/kisi-kisi.js     latihan sesuai kisi-kisi PAS (no. 1–30)
js/kisi-gen.js      generator soal acak per nomor kisi-kisi (sesuai tingkat kesukaran)
js/generator.js     mesin soal acak
js/app.js           navigasi, kuis, simulasi, localStorage
```

## Menjalankan
- **Lokal:** buka `index.html` langsung di browser. Koneksi internet diperlukan untuk KaTeX dan Google Fonts.
- **Vercel:** upload folder ini ke repo GitHub, lalu *Import Project* di Vercel. Pilih Framework Preset **Other** dan biarkan build command kosong.

## Data
Progres disimpan di `localStorage` browser dengan key `pas_mtk_tl_xi_v1`, terpisah per perangkat.
Gunakan **Export/Import Backup** di Beranda untuk memindahkan progres ke perangkat lain.
