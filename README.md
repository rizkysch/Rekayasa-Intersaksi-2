# PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Fitur:** In-App Direct Merchant Chat & Pelaporan Pesanan Instan

**Versi:** 1.0

**Status:** Draft

**Jenis Produk:** Fitur resolusi kendala pesanan pada layanan pesan-antar makanan (ShopeeFood)

## 1. Product Overview

### 1.1 Latar Belakang

Pengguna layanan pesan-antar makanan ShopeeFood sering menghadapi kendala ketika pesanan yang diterima kurang, tertukar, atau tidak sesuai dengan catatan pembelian. Pada sistem saat ini, fitur chat dengan restoran terkunci atau hanya beroperasi satu arah (hanya dapat diinisiasi oleh pihak restoran) setelah pesanan selesai diantar oleh driver.

Kondisi tersebut menyebabkan pengguna merasa panik, frustrasi, dan tidak berdaya karena tidak dapat mengonfirmasi kesalahan secara langsung kepada pihak restoran, sementara proses pelaporan melalui Pusat Bantuan umum terasa terlalu panjang dan memakan waktu.

Untuk mengatasi permasalahan tersebut, dirancang fitur **In-App Direct Merchant Chat & Pelaporan Pesanan Instan** yang memungkinkan pengguna mengakses ruang chat dua arah dengan restoran dalam jendela waktu aktif 60 menit setelah pesanan selesai serta mengajukan pelaporan pesanan kurang/salah secara cepat dan terstruktur.

Fitur ini dilengkapi dengan *countdown timer* sisa waktu aktif chat, formulir pelaporan instan dengan unggah bukti foto, kontak darurat restoran, serta pelacakan status resolusi/eskalasi.

### 1.2 Product Vision

Menyediakan saluran komunikasi dua arah yang cepat, transparan, dan terstruktur antara pelanggan dan restoran pasca-pengantaran agar kendala pesanan kurang atau salah dapat diselesaikan secara langsung dengan rasa tenang.

### 1.3 Target Pengguna

Pengguna aktif aplikasi ShopeeFood (usia > 18 tahun, khususnya mahasiswa dan pekerja muda) yang melakukan pemesanan makanan secara online dan membutuhkan resolusi cepat ketika terjadi kesalahan item pesanan.

## 2. User Problem

Berdasarkan hasil wawancara 4 narasumber mahasiswa dan pemetaan empati, ditemukan permasalahan utama:

* Fitur chat restoran terkunci atau hanya satu arah setelah pesanan berstatus selesai sehingga pengguna tidak dapat melakukan konfirmasi langsung.

* Pengguna enggan menyalahkan driver karena memahami driver hanya bertugas mengantar pesanan, bukan menyiapkan makanan.

* Tidak tersedia tombol kontak darurat atau akses langsung ke pihak merchant pada halaman rincian pesanan.

* Alur pelaporan melalui Pusat Bantuan umum dinilai terlalu panjang dan lambat untuk masalah kekurangan/kesalahan item makanan.

* Pengguna membutuhkan kejelasan batas waktu komunikasi dan status tindak lanjut laporan agar tidak merasa cemas atau tidak berdaya.

### Problem Statement

Pengguna ShopeeFood membutuhkan akses fitur chat restoran dua arah dan pelaporan pesanan instan karena mereka merasa frustrasi dan tidak berdaya ketika pesanan yang diterima kurang atau tidak sesuai dengan yang dipesan.

## 3. User Persona

**Nama:** Bima Prasetya  
**Usia:** 21 tahun  
**Pekerjaan:** Mahasiswa aktif / Pengguna aktif ShopeeFood

### Karakteristik

* Menggunakan layanan pesan-antar makanan untuk kebutuhan harian dan konsumsi kelompok saat mengerjakan tugas.

* Mengutamakan kepraktisan dan kecepatan layanan.

* Mengakses aplikasi melalui smartphone (dan meninjau/menguji prototipe pada layar mobile maupun desktop).

### Goals

* Menerima pesanan makanan sesuai dengan menu dan catatan yang dipesan.

* Menyelesaikan kendala kekurangan atau kesalahan menu secara langsung dan cepat dengan restoran.

* Mengetahui sisa waktu komunikasi dan status penanganan laporan secara jelas.

* Menghindari prosedur komplain yang berbelit dan tidak menyalahkan driver atas kesalahan penyiapan makanan.

### Pain Points

* Fitur chat tertutup/terkunci setelah pesanan diselesaikan.

* Prosedur komplain lewat pusat bantuan umum memakan waktu lama.

* Kesulitan menghubungi pihak restoran secara langsung saat ada item kurang atau tertukar.

## 4. Product Goals

Produk memiliki tujuan sebagai berikut:

* Membuka akses komunikasi dua arah antara pelanggan dan restoran dalam jendela waktu aktif 60 menit setelah pesanan selesai.

* Menyediakan mekanisme pelaporan pesanan kurang/salah secara instan yang terhubung langsung ke alur komunikasi restoran.

* Memudahkan pengguna memantau sisa waktu aktif chat dan status resolusi laporan.

* Memberikan ketenangan emosional (mengurangi kecemasan) melalui saluran komunikasi yang jelas dan opsi eskalasi saat waktu habis atau belum direspons.

### Success Metrics

| Indikator | Target Awal | 
| ----- | ----- | 
| Tingkat keberhasilan inisiasi chat ke restoran saat terjadi kendala | $\ge 90\%$ | 
| Waktu rata-rata pengguna mengajukan laporan pesanan kurang/salah | $< 45\text{ detik}$ | 
| Tingkat penyelesaian masalah langsung antara pelanggan & restoran | $\ge 75\%$ | 
| Tingkat kepuasan pengguna (CSAT) terhadap kemudahan resolusi | $\ge 4.5 / 5.0$ | 

*Catatan: Target merupakan hipotesis awal dan perlu divalidasi melalui pengujian produk.*

## 5. Functional Requirements

### FR-01: Jendela Chat Dua Arah Restoran (60 Menit)

Sistem harus menyediakan akses chat dua arah langsung dengan restoran setelah pesanan berstatus *Selesai*.

Ketentuan:

* Membuka tombol **Chat Restoran** pada halaman Rincian Pesanan secara otomatis saat pesanan berstatus *Selesai* dalam jendela aktif 60 menit.

* Menampilkan *countdown timer* sisa waktu aktif (`MM:SS`, diawali `60:00`) secara real-time.

* Memungkinkan pengguna mengirim pesan teks dan melampirkan foto bukti kondisi makanan.

* Menampilkan indikator status/mengetik serta simulasi balasan/respons dari pihak restoran.

* Mengunci input pesan baru ketika waktu mencapai `00:00` (*expired state*) dan menampilkan opsi eskalasi ke Pusat Bantuan.

### FR-02: Pelaporan Pesanan Instan ("Pesanan Kurang/Salah")

Sistem harus menyediakan formulir pelaporan instan yang dapat diakses langsung dari halaman Rincian Pesanan.

Ketentuan:

* Menyediakan tombol **Pesanan Kurang/Salah** selama jendela resolusi aktif.

* Memungkinkan pengguna memilih satu atau lebih item menu yang bermasalah dari daftar pesanan.

* Memungkinkan pengguna memilih kategori kendala (*Item Kurang*, *Menu Tertukar/Salah*, *Catatan Diabaikan*, *Kemasan Rusak*).

* Mewajibkan pengunggahan minimal 1 foto bukti kondisi pesanan beserta pratinjau gambar (*preview*).

* Menyediakan kolom catatan tambahan opsional (maksimal 300 karakter).

* Memperbarui status tiket laporan menjadi `Menunggu Respons Restoran` dan menampilkan ringkasan laporan pada ruang chat.

### FR-03: Kontak Darurat Restoran

Sistem harus menyediakan akses panggilan darurat ke restoran selama jendela komunikasi aktif.

Ketentuan:

* Menyediakan tombol **Hubungi Restoran** di header ruang chat dan/atau halaman Rincian Pesanan.

* Membuka modal panggilan darurat ke restoran dengan opsi menutup/mengakhiri panggilan.

### FR-04: Pelacakan Status Resolusi & Eskalasi

Sistem harus menampilkan status penanganan kendala secara transparan.

Ketentuan:

* Menampilkan status laporan (`Menunggu Respons Restoran`, `Sedang Diproses Restoran`, `Selesai / Teratasi`, atau `Dieskalasi ke Pusat Bantuan`).

* Menyediakan akses eskalasi ke Pusat Bantuan apabila sesi chat berakhir (`00:00`) atau restoran belum merespons.

* Mempertahankan data laporan dan bukti foto yang sudah ada saat eskalasi dilakukan.

### FR-05: Persistensi Data & Kontrol Simulasi Pengujian

Sistem harus menjaga konsistensi data serta mendukung pengujian skenario pada prototipe web.

Ketentuan:

* Menyimpan riwayat chat, foto bukti, status tiket laporan, dan sisa waktu timer secara persisten menggunakan `localStorage`.

* Menyediakan kontrol simulasi untuk menguji percepatan/habisnya waktu timer, simulasi balasan restoran, dan reset simulasi.

## 6. Non-Functional Requirements

### NFR-01: Performance

* Halaman rincian pesanan dan ruang chat dapat dimuat dengan cepat.

* Pengiriman pesan, unggah foto, dan pembaruan status laporan berlangsung responsif tanpa membekukan antarmuka.

### NFR-02: Usability

* Fitur mudah dipahami dan digunakan oleh pengguna yang sedang menghadapi kendala pesanan.

* Tombol **Chat Restoran** dan **Pesanan Kurang/Salah** mudah ditemukan dari halaman Rincian Pesanan.

* Validasi form memberikan pesan kesalahan yang jelas dan mempertahankan isian pengguna.

### NFR-03: Responsive

* Sistem dapat digunakan pada ukuran layar mobile (`< 640px`, seperti `375px`), tablet (`640–1023px`), dan desktop (`>= 1024px`, seperti `1280px` dan `>= 1440px`).

* Tata letak menyesuaikan ukuran layar tanpa menyebabkan *horizontal overflow*.

### NFR-04: Reliability

* Data laporan, pesan chat, lampiran foto, dan status tersimpan secara persisten saat halaman dimuat ulang (*refresh*).

* Sistem mencegah pengiriman ganda (*duplicate submission*) dan pembuatan tiket aktif duplikat secara tidak sengaja.

### NFR-05: Security & Privacy

* Lampiran foto dan data sesi pengujian ditangani secara lokal dan aman tanpa menyisipkan kredensial atau rahasia sensitif di *source code*.

* Validasi input mencegah data kosong atau melebihi batas karakter.

## 7. Business Rules

* Fitur chat dua arah dan tombol **Pesanan Kurang/Salah** aktif setelah pesanan berstatus *Selesai* dan selama jendela waktu 60 menit belum berakhir.

* Setiap pesanan hanya memiliki satu tiket laporan instan aktif pada satu waktu.

* Validasi wajib memilih minimal 1 item bermasalah dan mengunggah minimal 1 foto bukti sebelum laporan dikirim.

* Catatan tambahan bersifat opsional dengan batas maksimal 300 karakter.

* Ketika *countdown timer* mencapai `00:00`, input pesan baru dikunci dan sistem menampilkan opsi eskalasi ke Pusat Bantuan.

* Komplain ditujukan ke pihak restoran/merchant dan tidak mengubah atau mengurangi rating driver secara otomatis.

* Perubahan data dan status harus tercermin secara konsisten pada halaman Rincian Pesanan dan Ruang Chat.

## 8. User Stories

* **US-01: Membuka Chat Dua Arah Restoran**  
  Sebagai pengguna ShopeeFood, saya ingin membuka akses chat dua arah dengan restoran setelah pesanan selesai, agar saya dapat mengonfirmasi kesalahan item secara langsung.

* **US-02: Memantau Sisa Waktu Chat**  
  Sebagai pengguna ShopeeFood, saya ingin melihat *countdown timer* sisa waktu aktif chat (60 menit), agar saya mengetahui batas waktu komunikasi langsung dengan restoran.

* **US-03: Melaporkan Pesanan Kurang/Salah Secara Instan**  
  Sebagai pengguna ShopeeFood, saya ingin menekan tombol **Pesanan Kurang/Salah** dan mengisi formulir pelaporan dengan bukti foto, agar kendala pesanan dapat dilaporkan dengan cepat tanpa melewati prosedur panjang.

* **US-04: Menghubungi Restoran Secara Darurat**  
  Sebagai pengguna ShopeeFood, saya ingin memiliki tombol **Hubungi Restoran** saat jendela aktif, agar saya dapat mencoba kontak langsung bila membutuhkan respons cepat.

* **US-05: Memantau Status & Melakukan Eskalasi**  
  Sebagai pengguna ShopeeFood, saya ingin melihat status resolusi laporan dan memiliki opsi eskalasi ke Pusat Bantuan jika waktu habis atau belum direspons, agar saya merasa tenang dan terbantu.

* **US-06: Menjaga Data Tetap Tersimpan**  
  Sebagai pengguna ShopeeFood, saya ingin riwayat chat, foto bukti, dan status laporan tetap tersimpan saat halaman dimuat ulang, agar saya tidak kehilangan catatan kendala.

## 9. Scope

### In Scope

* Halaman Rincian Pesanan (*Status: Selesai*) dengan ringkasan item pesanan, banner jendela aktif 60 menit, serta tombol **Chat Restoran** dan **Pesanan Kurang/Salah**.

* Ruang Chat Dua Arah Restoran dengan *countdown timer* 60 menit, pengiriman teks & foto bukti, tombol panggilan darurat restoran, simulasi balasan restoran, dan *expired state* (`00:00`) + eskalasi ke Pusat Bantuan.

* Formulir Pelaporan Instan ("Pesanan Kurang/Salah") dengan pemilihan item bermasalah, kategori kendala, unggah foto bukti + *preview*, catatan opsional (maks. 300 karakter), dan validasi input.

* Pelacakan status resolusi laporan dan eskalasi ke Pusat Bantuan.

* Persistensi data menggunakan `localStorage` dan kontrol simulasi pengujian.

* Tampilan responsif untuk mobile, tablet, dan desktop.

### Out of Scope

* Integrasi sistem pembayaran atau *refund* perbankan/e-wallet asli (*real payment gateway*).

* Pelacakan lokasi GPS driver secara langsung (*live driver tracking*).

* Perubahan atau pengurangan rating otomatis terhadap akun driver.

* Integrasi backend produksi penuh atau sistem notifikasi push server eksternal.

## 10. Assumptions & Dependencies

### Assumptions

* Pesanan pada skenario prototipe berada pada kondisi telah selesai diantar dalam jendela resolusi aktif 60 menit.

* Pengguna mengunggah gambar bukti dari perangkat lokal saat menguji formulir atau ruang chat.

* Simulasi respons restoran dan kontrol waktu digunakan untuk mempermudah pengujian skenario pada prototipe web.

### Dependencies

* Browser modern yang mendukung penyimpanan lokal (`localStorage`) dan pratinjau berkas gambar.

* Framework/pustaka antarmuka web dan ikon yang digunakan pada proyek.

* Dokumen spesifikasi pendukung (`UX_SPEC.md`, `INTERACTION_SPEC.md`, `DESIGN_SYSTEM.md`, `ACCEPTANCE_CRITERIA.md`, dan `AGENTS.md`) untuk eksperimen PRD + UX Skill.

## 11. Expected Deliverables

Implementasi prototipe harus menghasilkan:

* Halaman Rincian Pesanan (*Status: Selesai*) dengan akses aksi utama.

* Ruang Chat Dua Arah Restoran dengan *countdown timer* 60 menit, lampiran foto, simulasi balasan, dan penanganan waktu habis (`00:00`).

* Formulir Pelaporan Instan ("Pesanan Kurang/Salah") dengan validasi item dan foto bukti.

* Modal panggilan darurat restoran dan alur eskalasi ke Pusat Bantuan.

* Kartu/indikator status resolusi laporan yang konsisten.

* Penyimpanan data persisten (`localStorage`) dan kontrol simulasi pengujian.

* Tampilan responsif pada mobile, tablet, dan desktop.

## 12. Product Acceptance Criteria

Fitur dinyatakan memenuhi kebutuhan produk apabila:

* Tombol **Chat Restoran** dan **Pesanan Kurang/Salah** tampil dan berfungsi pada Rincian Pesanan yang berstatus *Selesai*.

* Formulir pelaporan memvalidasi minimal 1 item bermasalah dan minimal 1 foto bukti serta mempertahankan isian saat terjadi kesalahan.

* Pengiriman laporan yang valid memperbarui status menjadi `Menunggu Respons Restoran` dan menampilkan ringkasan laporan di ruang chat.

* Ruang chat menampilkan *countdown timer* mundur, mendukung pengiriman teks dan foto, serta mengunci input saat mencapai `00:00` dengan opsi eskalasi ke Pusat Bantuan.

* Modal panggilan darurat restoran dapat dibuka dan ditutup dengan baik.

* Riwayat chat, foto bukti, status laporan, dan sisa waktu tetap tersimpan setelah halaman dimuat ulang.

* Tampilan responsif dan bebas *horizontal overflow* pada ukuran layar mobile (`375px`) maupun desktop (`1280px`).

End of PRD v1.0