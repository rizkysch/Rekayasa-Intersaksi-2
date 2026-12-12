# Riwayat Perubahan (`CHANGELOG.md`)

**Proyek:** ShopeeFood — In-App Direct Merchant Chat & Pelaporan Pesanan Instan  
**Format:** Mengikuti prinsip pencatatan perubahan iteratif per versi dan tanggal

Semua perubahan penting, iterasi pembuatan prototipe, perbaikan *bug*, serta pembaruan dokumentasi pada proyek ini dicatat dalam berkas ini.

---

## [1.0.1] - 2026-11-27

### Diperbaiki (Fixed)
* Memperbaiki layar rincian pesanan yang kosong ketika browser/preview tidak menjalankan skrip JavaScript berbasis modul dari file lokal.
* Mengganti pemuatan `type="module"` dan impor relatif dengan skrip klasik berurutan: `domain.js` dimuat sebelum `app.js`.
* Membungkus registrasi domain dalam lingkup tersendiri dan mengekspos API melalui `globalThis.ShopeeFoodDomain` agar tidak terjadi benturan deklarasi global.

### Diubah (Changed)
* Menyesuaikan test domain untuk menggunakan API global yang sama dengan entry point browser.

### Verifikasi
* `npm run build` — Pass.
* `npm test` — Pass (3 test).
* `npm run lint` — Pass.
* Smoke test startup terhadap hasil build memastikan rincian pesanan, nama restoran, dan tombol chat ter-render — Pass.

---

## [1.0.0] - 2026-11-27

### Ditambahkan (Added)
* Publikasi aplikasi web ke tautan *deployment* daring agar dapat diakses dan diuji secara langsung.
* Penyimpanan data persisten menggunakan `localStorage` sehingga riwayat percakapan, lampiran foto bukti, status tiket laporan, dan sisa waktu *timer* tetap terjaga saat halaman dimuat ulang (*refresh*).
* Panel kontrol simulasi pengujian untuk mempercepat atau menghabiskan waktu *countdown timer*, mensimulasikan balasan/respons restoran, serta mereset data skenario ke kondisi awal.

### Diubah (Changed)
* Penyempurnaan tampilan antarmuka agar responsif pada ukuran layar mobile (`375px` / `< 640px`), tablet, dan desktop (`1280px` / `>= 1440px`) tanpa *horizontal overflow*.
* Penyelarasan indikator status tiket laporan (`Menunggu Respons Restoran`, `Sedang Diproses Restoran`, `Selesai / Teratasi`, dan `Dieskalasi ke Pusat Bantuan`) agar selalu disertai label teks dan penanda visual yang jelas.

### Diperbaiki (Fixed)
* Penguncian otomatis kolom input pesan baru saat *countdown timer* mencapai `00:00` (*expired state*) disertai tampilan opsi eskalasi ke Pusat Bantuan.
* Validasi formulir **Pesanan Kurang/Salah** agar menolak pengiriman apabila belum memilih minimal 1 item bermasalah atau belum mengunggah minimal 1 foto bukti, sambil mempertahankan isian pengguna yang sudah ada.
* Pencegahan pengiriman ganda (*duplicate submission*) saat proses pengiriman laporan berlangsung.

---

## [0.2.0] - 2026-11-27

### Ditambahkan (Added)
* Implementasi tampilan **Ruang Chat Dua Arah Restoran** dengan *countdown timer* `60:00`, pengiriman pesan teks, lampiran foto bukti, indikator status/mengetik, serta modal panggilan darurat (**Hubungi Restoran**).
* Implementasi **Formulir Pelaporan Instan ("Pesanan Kurang/Salah")** dengan pilihan item pesanan, kategori kendala, unggah foto beserta pratinjau (*preview*), catatan tambahan opsional (maksimal 300 karakter), dan kartu status resolusi.

### Diubah (Changed)
* Penyusunan hierarki tombol aksi utama (**Chat Restoran** dan **Pesanan Kurang/Salah**) pada halaman **Rincian Pesanan** agar mudah ditemukan setelah pesanan berstatus *Selesai*.

---

## [0.1.0] - 2026-11-27

### Ditambahkan (Added)
* Inisialisasi repositori dan penyusunan dokumen spesifikasi produk (`PRD.md` / `README.md`) berdasarkan hasil analisis kebutuhan pengguna ShopeeFood.
* *(Khusus Repositori PRD Only + UX Skill)* Penambahan berkas `AGENTS.md` serta dokumen spesifikasi UX (`UX_SPEC.md`, `INTERACTION_SPEC.md`, `DESIGN_SYSTEM.md`, dan `ACCEPTANCE_CRITERIA.md`).
* Pembuatan struktur awal *source code* prototipe web untuk alur penyelesaian kendala pesanan ShopeeFood.
