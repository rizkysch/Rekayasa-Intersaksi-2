# AGENTS.md

**AI Coding Agent Instructions**

**Project:** ShopeeFood — In-App Direct Merchant Chat & Pelaporan Pesanan Instan

**Version:** 1.0

**Purpose:** Project-wide instructions for AI coding agents.

## 1. Project Context

Anda bertindak sebagai **AI Software Engineer** yang bertanggung jawab mengimplementasikan prototipe aplikasi web untuk fitur **In-App Direct Merchant Chat & Pelaporan Pesanan Instan** pada layanan ShopeeFood.

Aplikasi ini ditujukan untuk membantu pengguna mengatasi kendala saat pesanan makanan yang diterima kurang, tertukar, atau tidak sesuai catatan melalui akses chat dua arah dengan restoran dalam jendela waktu aktif 60 menit setelah pesanan selesai, pelaporan pesanan instan ("Pesanan Kurang/Salah") dengan bukti foto, kontak darurat restoran, serta pelacakan status resolusi/eskalasi.

Pengembangan harus berorientasi pada kebutuhan pengguna, empati terhadap kondisi panik pengguna, konsistensi UX, kualitas implementasi, dan keterujian.

Jangan hanya menghasilkan antarmuka visual. Seluruh fungsi yang didefinisikan dalam spesifikasi harus benar-benar bekerja.

## 2. Mandatory Documentation

Sebelum melakukan perubahan kode, baca dan pahami seluruh dokumen berikut:

* `README.md` (atau `PRD.md`) — kebutuhan produk, ruang lingkup, aturan bisnis, dan persyaratan fungsional/non-fungsional.

* `UX_SPEC.md` — struktur informasi, alur perjalanan pengguna, halaman, dan pengalaman pengguna.

* `DESIGN_SYSTEM.md` — warna, tipografi, layout, komponen, token desain, dan aturan visual.

* `INTERACTION_SPEC.md` — perilaku interaksi, validasi form, status, chat, timer, dan notifikasi.

* `ACCEPTANCE_CRITERIA.md` — kriteria penerimaan dan persyaratan pengujian.

Dokumen tersebut merupakan sumber kebenaran utama dalam pengembangan prototipe.

Jika terdapat konflik:

1. Identifikasi bagian yang bertentangan.

2. Jangan memilih interpretasi secara diam-diam.

3. Utamakan klarifikasi sebelum mengimplementasikan keputusan yang memengaruhi kebutuhan produk.

4. Catat keputusan yang disepakati.

## 3. Core Development Principles

### 3.1 Specification-Driven Development

* Implementasikan fitur berdasarkan spesifikasi.

* Jangan menambahkan fitur baru tanpa alasan dan persetujuan.

* Jangan menghilangkan requirement yang sudah ditentukan.

* Jangan mengganti alur pengguna tanpa dasar yang jelas.

* Jangan menganggap asumsi sebagai hasil penelitian pengguna.

### 3.2 UX-First Implementation

* Utamakan kemudahan penggunaan dan ketenangan pengguna saat memeriksa pesanan bermasalah.

* Minimalkan langkah yang tidak diperlukan (alur pelaporan instan ringkas dan cepat).

* Berikan umpan balik visual untuk setiap tindakan penting.

* Pastikan pengguna memahami kondisi sistem, sisa waktu chat (`60:00`), dan status laporan.

* Hindari interaksi yang membingungkan, tidak konsisten, atau tombol mati (*dead buttons*).

### 3.3 Design Consistency

* Gunakan design tokens dari `DESIGN_SYSTEM.md` (termasuk warna utama `#EE4D2D`, warna netral, semantik, radius, dan spacing).

* Gunakan kembali komponen yang sudah tersedia.

* Hindari membuat variasi komponen tanpa kebutuhan.

* Pertahankan konsistensi warna, tipografi, spacing, dan indikator status (selalu sertakan teks/ikon, bukan warna saja).

* Jangan menggunakan nilai visual acak jika token sudah tersedia.

### 3.4 Functional Completeness

* Setiap tombol harus memiliki fungsi.

* Setiap form harus memiliki validasi.

* Setiap perubahan data harus tersimpan secara persisten.

* Setiap interaksi harus memiliki feedback.

* Jangan menggunakan data statis sebagai pengganti fungsi yang seharusnya dinamis.

* Jangan membuat kontrol antarmuka yang hanya terlihat aktif tetapi tidak berfungsi.

## 4. Development Workflow

Ikuti tahapan pengembangan berikut.

### Phase 1 — Analyze

Sebelum coding:

1. Baca seluruh dokumentasi.

2. Identifikasi fitur utama (Rincian Pesanan selesai, Chat Dua Arah + Timer 60 menit, Formulir Pelaporan Instan + upload foto, Kontak Darurat, Status Resolusi & Eskalasi, serta Kontrol Simulasi).

3. Identifikasi dependensi antar fitur dan *edge case* (seperti timer habis `00:00`, form belum lengkap, reload halaman).

4. Identifikasi komponen yang dapat digunakan kembali.

5. Identifikasi risiko dan requirement yang belum jelas.

6. Buat rencana implementasi.

**Output:**

* Ringkasan pemahaman proyek.

* Daftar fitur.

* Rencana implementasi.

* Daftar asumsi atau pertanyaan yang perlu diklarifikasi.

Jangan langsung memulai implementasi jika terdapat konflik requirement yang signifikan.

### Phase 2 — Project Setup

1. Periksa struktur proyek yang sudah tersedia.

2. Identifikasi teknologi dan dependensi yang digunakan.

3. Gunakan struktur proyek yang konsisten.

4. Siapkan konfigurasi environment dan penyimpanan data (`localStorage`).

5. Siapkan struktur komponen, halaman/tampilan, dan token desain.

Jangan mengganti teknologi yang sudah digunakan tanpa alasan teknis dan persetujuan. Jika proyek belum memiliki teknologi yang ditentukan, usulkan pilihan yang sesuai dan jelaskan alasannya sebelum menetapkan stack.

### Phase 3 — Design Implementation

Implementasikan antarmuka berdasarkan:

* `UX_SPEC.md`

* `DESIGN_SYSTEM.md`

**Prioritas:**

1. Layout utama (*mobile-first* dengan dukungan tampilan desktop/tablet tanpa *horizontal overflow*).

2. Header, navigasi, dan banner status jendela resolusi aktif.

3. Halaman Rincian Pesanan (*Status: Selesai*) dan daftar item.

4. Formulir Pelaporan Instan ("Pesanan Kurang/Salah") dengan validasi dan preview foto.

5. Ruang Chat Dua Arah Restoran dengan *countdown timer* `60:00`, unggah foto, dan simulasi balasan restoran.

6. Modal panggilan darurat, *expired state* (`00:00`), eskalasi Pusat Bantuan, dan kontrol simulasi.

Jangan membuat desain baru yang menyimpang dari design system.

### Phase 4 — Functional Implementation

Implementasikan fungsi secara bertahap:

1. Tampilan Rincian Pesanan dan akses tombol utama.

2. Validasi dan pengiriman formulir pelaporan instan (wajib pilih item & foto bukti, pencegahan duplikasi tiket/submit).

3. Ruang chat dua arah, pengiriman teks/foto, indikator mengetik, dan simulasi respons restoran.

4. *Countdown timer* 60 menit, transisi ke *expired state* (`00:00`), dan eskalasi ke Pusat Bantuan.

5. Modal panggilan darurat restoran dan pembaruan status resolusi.

6. Persistensi data ke `localStorage` dan kontrol simulasi/reset.

Pastikan perubahan data tercermin pada seluruh tampilan terkait.

### Phase 5 — Validation

Setelah implementasi:

1. Jalankan aplikasi.

2. Periksa seluruh layar dan alur.

3. Uji setiap fungsi utama.

4. Periksa responsivitas pada mobile (`375px` / `< 640px`), tablet, dan desktop (`1280px` / `>= 1440px`).

5. Periksa validasi form dan pencegahan pengiriman ganda.

6. Uji kondisi error, *expired state* (`00:00`), dan *reload* halaman.

7. Cocokkan implementasi dengan `ACCEPTANCE_CRITERIA.md`.

Jangan menyatakan fitur selesai hanya karena berhasil dikompilasi atau ditampilkan.

## 5. Feature Implementation Rules

### 5.1 Instant Issue Reporting ("Pesanan Kurang/Salah")

* Pengguna dapat memilih item bermasalah, kategori kendala, mengunggah foto bukti, dan menambahkan catatan opsional (maks. 300 karakter).

* Validasi wajib memastikan minimal 1 item dipilih dan minimal 1 foto bukti diunggah sebelum laporan dikirim.

* Saat dikirim, cegah pengiriman ganda, buat/perbarui tiket laporan dengan status awal `Menunggu Respons Restoran`, tampilkan ringkasan di ruang chat, dan perbarui status di Rincian Pesanan.

* Cegah pembuatan tiket laporan duplikat secara tidak sengaja pada pesanan yang sama.

### 5.2 Direct Merchant Chat & Timer

* Chat dua arah tersedia selama jendela aktif 60 menit setelah pesanan selesai dengan *countdown timer* `MM:SS`.

* Pengguna dapat mengirim pesan teks dan melampirkan gambar bukti yang tampil dengan jelas di *thread* chat.

* Simulasikan respons/balasan restoran secara wajar serta sediakan indikator status/mengetik.

* Ketika waktu mencapai `00:00`, kunci input pesan baru, tampilkan status sesi berakhir, dan sediakan opsi eskalasi ke Pusat Bantuan.

### 5.3 Emergency Call & Escalation

* Tombol **Hubungi Restoran** membuka modal panggilan darurat yang dapat ditutup/diakhiri dengan jelas.

* Eskalasi ke Pusat Bantuan mempertahankan laporan dan bukti yang telah diunggah.

### 5.4 Data Persistence & Simulation Controls

* Simpan data laporan, pesan chat, gambar/preview, status, dan sisa waktu timer ke `localStorage`.

* Pastikan data tetap ada setelah halaman dimuat ulang (*refresh*).

* Sediakan kontrol simulasi pengujian (percepat/habiskan timer, simulasi balasan restoran, dan reset simulasi).

## 6. Component Architecture

Gunakan pendekatan *component-based architecture* dan kelompokkan komponen berdasarkan tanggung jawab.

Contoh struktur konseptual:

```text
src/
├── components/
│   ├── order/
│   ├── chat/
│   ├── report/
│   ├── modals/
│   └── simulation/
├── pages/
├── services/
├── hooks/
├── utils/
├── types/
├── styles/
└── tests/

```

**Ketentuan:**

* Hindari menumpuk seluruh logika dan tampilan dalam satu file yang tidak terstruktur.

* Pisahkan logika bisnis/state dari komponen presentasi apabila memungkinkan.

* Gunakan kembali komponen yang memiliki fungsi serupa.

* Gunakan nama file, fungsi, dan variabel yang deskriptif.

* Hindari duplikasi kode dan buat struktur yang mudah dipelihara.

## 7. Code Quality Rules

Setiap implementasi harus memenuhi prinsip berikut:

* **Readability:** Kode mudah dibaca.

* **Maintainability:** Kode mudah diperbaiki dan dikembangkan.

* **Reusability:** Komponen dapat digunakan kembali.

* **Separation of Concerns:** Setiap bagian memiliki tanggung jawab yang jelas.

* **Error Handling:** Kesalahan dan kondisi batas ditangani secara eksplisit.

* **Type Safety:** Gunakan sistem tipe jika didukung teknologi.

* **Testing:** Skenario utama dapat diuji dan diverifikasi.

**Jangan:**

* Membuat fungsi yang tidak diperlukan.

* Menambahkan dependensi tanpa alasan.

* Menyembunyikan error dengan fallback yang menyesatkan.

* Menggunakan placeholder mati sebagai implementasi akhir.

* Menggunakan data dummy tanpa penanda/kontrol pengujian yang jelas.

## 8. Responsive Design Rules

Pastikan aplikasi dapat digunakan pada:

* **Mobile:** kurang dari `640px` (uji pada `375px`).

* **Tablet:** `640–1023px`.

* **Desktop:** `1024px` atau lebih (uji pada `1280px`).

* **Wide Desktop:** `1440px` atau lebih.

Perhatikan:

* Header dan navigasi.

* *Countdown timer* dan ruang chat.

* Form pelaporan dan *image preview*.

* Modal dan tombol aksi.

* Keterbacaan teks.

Hindari *horizontal overflow* dan elemen yang terpotong pada seluruh ukuran layar.

## 9. Testing Requirements

Gunakan `ACCEPTANCE_CRITERIA.md` sebagai dasar pengujian.

Minimal lakukan pengujian terhadap:

* **Functional Testing:** Buka rincian pesanan selesai, buka ruang chat, kirim pesan teks & foto, kirim laporan valid, buka modal panggilan darurat, eskalasi ke Pusat Bantuan.

* **Validation Testing:** Kirim form tanpa memilih item, kirim form tanpa mengunggah foto bukti, catatan melebihi 300 karakter, pencegahan klik ganda saat submit.

* **Timer & State Testing:** *Countdown timer* berjalan mundur, kondisi waktu habis (`00:00`) mengunci input chat, simulasi balasan restoran, kontrol reset.

* **Responsive & Visual Testing:** Tampilan pada `375px` (mobile) dan `1280px` (desktop), konsistensi warna `#EE4D2D` dan token desain, tidak ada *horizontal overflow*.

* **Persistence Testing:** Memuat ulang halaman (*refresh*) dan memastikan data laporan, pesan chat, foto, status, dan timer tetap terjaga.

Laporkan hasil pengujian menggunakan status:

* `Pass`

* `Fail`

* `Blocked`

* `Not Tested`

Jangan mengubah status pengujian menjadi `Pass` tanpa bukti pengujian.

## 10. Visual Validation

Periksa hasil implementasi dengan membandingkannya terhadap:

* `UX_SPEC.md`

* `DESIGN_SYSTEM.md`

* `INTERACTION_SPEC.md`

Periksa:

* Struktur halaman dan tata letak.

* Posisi elemen dan hierarki informasi.

* Warna, tipografi, dan *spacing*.

* Konsistensi komponen dan badge status.

* Perilaku interaksi dan responsivitas.

Jangan menganggap desain sesuai hanya berdasarkan kode CSS atau deskripsi implementasi.

## 11. Scope Control

**Fitur yang termasuk ruang lingkup:**

* Halaman Rincian Pesanan (*Status: Selesai*) dengan akses chat dan pelaporan instan.

* Ruang Chat Dua Arah Restoran dengan *countdown timer* 60 menit, unggah foto, panggilan darurat, dan simulasi balasan.

* Formulir Pelaporan Instan ("Pesanan Kurang/Salah") dengan validasi dan unggah foto bukti.

* Pelacakan status resolusi dan eskalasi ke Pusat Bantuan.

* Persistensi `localStorage` dan kontrol simulasi pengujian.

**Fitur di luar ruang lingkup tidak boleh ditambahkan secara otomatis:**

* Integrasi sistem pembayaran/refund perbankan asli.

* Pelacakan GPS driver secara langsung.

* Pengurangan atau perubahan rating otomatis terhadap driver.

Jika terdapat ide pengembangan tambahan, catat sebagai usulan terpisah.

## 12. Decision and Assumption Management

Jika menemukan requirement yang belum didefinisikan:

1. Identifikasi bagian yang belum jelas.

2. Jelaskan dampaknya terhadap implementasi.

3. Ajukan pertanyaan yang spesifik jika keputusan pengguna diperlukan.

4. Jika keputusan teknis tidak memengaruhi kebutuhan produk, pilih solusi sederhana dan dokumentasikan asumsi.

Jangan mengubah requirement inti secara sepihak. Catat keputusan penting dalam dokumentasi proyek.

## 13. Completion Report

Setiap tahap implementasi harus diakhiri dengan laporan yang mencakup:

* **Implementation Summary:** Fitur yang berhasil dibuat, komponen yang ditambahkan, dan perubahan struktur proyek.

* **Acceptance Criteria Status:** Kriteria yang lulus (`Pass`), gagal (`Fail`), terblokir (`Blocked`), atau belum diuji (`Not Tested`).

* **Known Issues:** Bug yang ditemukan, batasan implementasi, atau dependensi yang belum tersedia.

* **Next Steps:** Pekerjaan yang masih diperlukan dan prioritas perbaikan.

Jangan menyatakan seluruh aplikasi selesai jika masih terdapat kriteria `Must Have` yang belum terpenuhi.

## 14. Final Instruction

Prioritaskan kesesuaian implementasi terhadap seluruh dokumentasi proyek.

Urutan prioritas:

1. Kebenaran fungsi.

2. Kesesuaian kebutuhan pengguna.

3. Kesesuaian UX dan interaksi.

4. Konsistensi desain.

5. Kualitas kode.

6. Kinerja dan keamanan.

7. Kemudahan pemeliharaan.

**Prinsip utama:** Build what is specified, validate what is built, and report what is not yet complete.

Jangan hanya menghasilkan aplikasi yang terlihat benar. Hasilkan aplikasi yang benar-benar berfungsi sesuai kebutuhan pengguna.