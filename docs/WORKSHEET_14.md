# Worksheet 14 — Design Iteration

## Tujuan

Membandingkan hierarki informasi Rincian Pesanan saat pengguna menemukan pesanan kurang atau salah. Acuan kebutuhan tetap `README.md`, `UX_SPEC.md`, `DESIGN_SYSTEM.md`, `INTERACTION_SPEC.md`, dan `ACCEPTANCE_CRITERIA.md`.

## Before Version

Prototipe awal berada di `index.html` dan `src/`. Ringkasan pesanan muncul lebih dahulu, disusul banner waktu dan dua tombol aksi. Pada desktop, konten tetap dalam kolom maksimum 480 px. Versi ini menjadi pembanding dan dipertahankan.

![Before desktop](worksheet14-evidence/before-1280.png)

## After Version

Implementasi berada di `worksheet14/`. Panel bantuan mengelompokkan status waktu, pelaporan, chat, dan status laporan. Pada mobile panel tampil sebelum daftar item. Pada desktop panel berada di samping ringkasan pesanan. Warna utama dan komponen dasar mengikuti sistem desain yang ada.

Banner tipis menampilkan **Sisa waktu chat: MM:SS**. Saat tersisa 10 menit atau kurang, banner memakai warna peringatan dan label **Hampir habis**. Pada `00:00`, banner menampilkan **Sesi berakhir** dengan warna status kedaluwarsa.

![After desktop](worksheet14-evidence/after-1280.png)

### Perubahan dan hipotesis

| Area | Before | After | Tujuan |
| --- | --- | --- | --- |
| Aksi bantuan | Setelah daftar item | Panel bantuan terlihat lebih awal pada mobile | Mempercepat penemuan aksi |
| Desktop | Kolom terpusat | Dua kolom pada layar lebar | Memperlihatkan rincian dan bantuan berdampingan |
| Status | Banner terpisah dari status laporan | Waktu dan status laporan dalam panel bantuan | Memudahkan pemantauan |
| Interaksi | Chat, laporan, panggilan, eskalasi | Alur yang sama dengan tampilan baru | Menjaga konsistensi perilaku |

Manfaat di atas merupakan hipotesis desain. Pengujian pengguna masih diperlukan untuk menilai waktu penyelesaian dan kemudahan menemukan aksi.

## Bukti tampilan mobile

![Before mobile](worksheet14-evidence/before-375.png)

![After mobile](worksheet14-evidence/after-375.png)

## Cara menjalankan

Jalankan `npm run build`, lalu `python -m http.server 8000 --directory dist`.

* Before berada di `http://localhost:8000/`.
* After berada di `http://localhost:8000/worksheet14/`.
* Kedua versi menggunakan kunci penyimpanan lokal berbeda sehingga simulasi tidak saling mengubah data.

## Verifikasi

Build, lint, dan tiga tes domain lulus. Pemeriksaan browser Edge meliputi lebar 375, 768, 1280, dan 1440 px tanpa overflow horizontal. Pengujian After mencakup validasi laporan, unggah foto, pengiriman laporan, pemuatan ulang, pesan teks, modal panggilan, timer habis, eskalasi, dan reset. Skrip pemeriksaan berada di `scripts/verify-worksheet14.mjs` dan memerlukan sesi browser lokal dengan port debugging 9327.

| Kriteria | Status | Bukti |
| --- | --- | --- |
| AC-001, AC-002, AC-003 | Pass | Aksi dan validasi laporan diuji di browser |
| AC-004 | Pass | Tombol laporan tidak membuka formulir ketika tiket sudah ada |
| AC-005, AC-006, AC-007, AC-008, AC-009 | Pass | Chat teks, timer habis, panggilan, eskalasi diuji |
| AC-010 | Not Tested | Seluruh kontrol belum diperiksa satu per satu |
| AC-011 | Pass | Lebar 375, 768, 1280, 1440 px diperiksa |
| AC-012 | Not Tested | Pemulihan semua isian belum diuji khusus |
| AC-013, AC-014 | Pass | Tangkapan layar dan label status ditinjau |
| AC-015 | Pass | Laporan dan foto tetap ada setelah reload |
| AC-016 | Pass | Percepatan, timer habis, respons simulasi, dan reset diuji |
| AC-017 | Pass | Ruang lingkup perubahan ditinjau |

Tidak ada deployment eksternal yang dijalankan. Pengujian browser mencakup pengiriman teks dan foto chat serta perubahan status melalui simulasi.

## Publikasi

Lihat [panduan branch dan Vercel](WORKSHEET_14_PUBLISH.md).
