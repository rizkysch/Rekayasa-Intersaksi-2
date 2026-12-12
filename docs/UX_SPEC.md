# UX SPECIFICATION (`UX_SPEC.md`)
**Project:** ShopeeFood — In-App Direct Merchant Chat & Pelaporan Pesanan Instan  
**Version:** 1.0  
**Status:** Draft  
**References:** `PRD.md v1.0`, `DESIGN-SYSTEM.md v1.0`, `INTERACTION-SPEC.md v1.0`, `ACCEPTANCE-CRITERIA.md v1.0`

---

## 1. UX Overview & Objectives

### 1.1 UX Vision
Memberikan pengalaman penyelesaian kendala pesanan makanan yang **tenang, cepat, transparan, dan empatik** bagi pengguna ShopeeFood ketika terjadi pesanan kurang, tertukar, atau tidak sesuai catatan, tanpa membebani pengguna dengan prosedur pusat bantuan yang panjang maupun menyalahkan pihak driver.

### 1.2 UX Objectives
1. **Visibility of System Status:** Menampilkan status ketersediaan jendela komunikasi dua arah dengan restoran secara jelas beserta *countdown timer* `60:00` dan status tiket laporan secara real-time.
2. **Low Friction & Fast Resolution:** Memungkinkan pengguna melaporkan pesanan kurang/salah dalam alur ringkas (< 3 langkah inti) langsung dari halaman Rincian Pesanan.
3. **Empathy & Role Clarity:** Menegaskan peran masing-masing pihak (driver sebagai pengantar, restoran sebagai penyedia makanan/solusi) serta menurunkan kecemasan pengguna melalui saluran komunikasi langsung.
4. **Predictable Error & Expiration Handling:** Memberikan validasi formulir yang jelas, mempertahankan input saat gagal/tidak lengkap, dan menangani kondisi waktu habis (`00:00`) secara terarah.

---

## 2. User Scenarios & User Journey

### 2.1 Primary User Persona
* **Nama:** Bima Prasetya (21 Tahun, Mahasiswa Aktif / Pengguna Aktif ShopeeFood)
* **Goal:** Memastikan pesanan diterima sesuai menu & catatan, serta segera mendapatkan solusi langsung dari restoran jika pesanan kurang atau salah.
* **Pain Points:** Fitur chat restoran terkunci/satu arah setelah pesanan selesai; alur pelaporan lewat Pusat Bantuan umum terlalu panjang; kebingungan saluran komplain yang tepat.

### 2.2 User Journey Stages (Before, During, After)
| Stage | User Goal | User Action | Thought & Emotion | Pain Point (Before) | UX Opportunity (Proposed) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Before** | Memesan makanan sesuai kebutuhan & catatan khusus. | Memilih menu, mengisi catatan (misal: *tidak pedas*), membayar, dan menunggu pengantaran. | *"Semoga pesanan lengkap dan catatan dibaca resto."* (Optimis) | Kurangnya validasi awal atas detail item/catatan sebelum dikirim. | Menampilkan daftar item dan catatan secara rapi di Rincian Pesanan sebagai rujukan klaim. |
| **During** | Memeriksa pesanan saat diterima dan menangani jika ada kesalahan. | Menerima paket dari driver, membuka kemasan, lalu menyadari ada item kurang atau tertukar. | *"Kok menunya beda? Gimana cara chat restonya ini?"* (Panik / Kecewa) | Chat restoran terkunci setelah pesanan selesai; tidak ada tombol kontak langsung ke merchant. | Membuka akses chat dua arah otomatis selama 60 menit + tombol **Chat Restoran** & **Pesanan Kurang/Salah**. |
| **After** | Mendapatkan kepastian solusi atau eskalasi yang jelas. | Mengirim laporan + foto bukti, memantau status respons restoran, atau melakukan eskalasi jika waktu/respons habis. | *"Semoga restonya cepat balas dan masalahnya beres."* (Cemas → Tenang) | Harus melewati alur Pusat Bantuan panjang atau tidak tahu batas waktu respons. | Menampilkan *countdown timer* `60:00`, kartu status laporan real-time, panggilan darurat, dan eskalasi CS. |

### 2.3 Moment of Truth (MOT)
* **Titik MOT:** Saat pengguna baru saja menerima makanan yang berstatus *Selesai* dan menemukan item kurang/salah, lalu mendapati saluran komunikasi ke restoran tertutup.
* **Solusi UX:** Menyediakan banner status jendela aktif 60 menit serta dua CTA utama yang jelas (**Chat Restoran** dan **Pesanan Kurang/Salah**) tepat pada halaman Rincian Pesanan.

---

## 3. Information Architecture & Sitemap

```text
[RIWAYAT PESANAN]
 └── [RINCIAN PESANAN - STATUS: SELESAI]
      ├── Banner Status Jendela Resolusi Aktif (Countdown 60:00)
      ├── Ringkasan Item Pesanan & Catatan
      ├── CTA 1: [CHAT RESTORAN] (Ruang Chat Dua Arah)
      │    ├── Header: Nama Restoran, Timer (MM:SS), Tombol Panggilan Darurat
      │    ├── Thread Percakapan (Pesan Sistem, Kartu Laporan, Teks & Foto, Simulasi Balasan)
      │    └── Input Bar (Teks + Upload Foto) / Expired Banner + Eskalasi CS
      ├── CTA 2: [PESANAN KURANG / SALAH] (Modal / Form Pelaporan Instan)
      │    ├── Checklist Item Bermasalah (Wajib min. 1)
      │    ├── Kategori Kendala (Item Kurang / Salah / Catatan / Kemasan)
      │    ├── Upload Foto Bukti + Preview (Wajib min. 1)
      │    └── Catatan Tambahan (Opsional, maks. 300 karakter) & Tombol Kirim
      └── Kartu Status Resolusi Laporan (Jika sudah melapor)
```

---

## 4. Page & Component Specifications

### 4.1 Halaman Rincian Pesanan (Order Detail)
* **Header Status:** Menunjukkan status **Pesanan Selesai** dan informasi waktu penerimaan.
* **Banner Jendela Aktif:** Menginformasikan bahwa komunikasi langsung dengan restoran tersedia selama 60 menit beserta sisa waktu (`MM:SS`).
* **Daftar Item:** Menampilkan setiap item pesanan (nama menu, jumlah, catatan) agar mudah dipilih saat pelaporan.
* **Aksi Utama:**
  * Tombol **Pesanan Kurang/Salah** sebagai aksi utama pelaporan kendala.
  * Tombol **Chat Restoran** sebagai aksi komunikasi langsung dua arah.
* **Panel Kontrol Simulasi (Mode Pengujian/Demo):** Menyediakan kontrol uji coba (percepat/habiskan waktu timer, simulasi balasan restoran, dan reset data) tanpa mencampuradukkan informasi utama pengguna.

### 4.2 Ruang Chat Dua Arah Restoran (Direct Merchant Chat)
* **Header:** Tombol kembali, nama restoran, label *Merchant Terverifikasi*, *countdown timer* real-time, dan tombol **Hubungi Restoran** (memicu modal panggilan darurat).
* **Riwayat Pesan:** Menampilkan pesan pembuka sistem, kartu ringkasan laporan instan (jika dikirim), pesan teks dan foto dari pengguna, indikator *"Restoran sedang mengetik..."*, serta balasan restoran.
* **Kondisi Aktif vs. Berakhir (`00:00`):** Selama waktu tersisa `> 00:00`, pengguna dapat mengirim pesan dan foto. Saat timer mencapai `00:00`, input dinonaktifkan dan diganti pemberitahuan sesi berakhir beserta tombol eskalasi ke Pusat Bantuan.

### 4.3 Formulir Pelaporan Instan ("Pesanan Kurang/Salah")
* **Struktur Form:**
  1. Pilih minimal 1 item menu yang bermasalah.
  2. Pilih jenis kendala (*Item Kurang*, *Menu Tertukar/Salah*, *Catatan Diabaikan*, *Kemasan Rusak*).
  3. Unggah minimal 1 foto bukti dengan *image preview*.
  4. Isi catatan tambahan (opsional, maks. 300 karakter) dengan penghitung karakter.
* **Respons Pengiriman:** Menonaktifkan tombol saat proses kirim berlangsung, menampilkan notifikasi konfirmasi, memperbarui status laporan menjadi `Menunggu Respons Restoran`, dan mengarahkan ke ruang chat.

---

## 5. UX Requirements & Guidelines

| ID | UX Requirement | Kriteria Keberhasilan |
| :--- | :--- | :--- |
| **UXR-01** | **Akses Cepat dari Rincian Pesanan** | Tombol **Chat Restoran** dan **Pesanan Kurang/Salah** terlihat jelas dan dapat diakses maksimal 2 klik dari riwayat pesanan. |
| **UXR-02** | **Kejelasan Sisa Waktu Chat** | *Countdown timer* (`MM:SS`) terlihat konsisten dan memberi penanda visual peringatan saat waktu mendekati habis. |
| **UXR-03** | **Validasi Form Ramah Pengguna** | Kesalahan input (item belum dipilih atau foto belum diunggah) dijelaskan dengan bahasa yang jelas tanpa menghapus isian lain. |
| **UXR-04** | **Transparansi Status Resolusi** | Status tiket (`Menunggu Respons Restoran`, `Sedang Diproses Restoran`, `Selesai`, `Dieskalasi ke Pusat Bantuan`) selalu tampil dengan label teks + warna/ikon. |
| **UXR-05** | **Responsivitas Mobile-First** | Tata letak nyaman di layar mobile (`< 640px`, seperti `375px`) maupun tampilan desktop (`max-width: 480px` container terpusat atau responsif) tanpa *horizontal overflow*. |

---

## 6. Empty States, Error Prevention & Edge Cases

* **Form Dikirim Tanpa Item / Foto:** Cegah pengiriman dan tampilkan pesan error yang spesifik pada bagian yang belum lengkap; pertahankan seluruh field yang sudah diisi.
* **Waktu Chat Habis (`00:00`):** Kunci input pesan baru dan tampilkan panduan eskalasi ke Pusat Bantuan agar pengguna tetap memiliki jalur bantuan.
* **Restoran Belum Merespons Laporan (> 15 menit / Simulasi Eskalasi):** Sediakan opsi eskalasi ke Pusat Bantuan dengan menyertakan data laporan dan foto bukti yang sudah ada.
* **Reload Halaman / Kembali ke Rincian Pesanan:** Seluruh pesan chat, foto bukti, *countdown timer*, dan status laporan tetap tersimpan secara konsisten (`localStorage`).