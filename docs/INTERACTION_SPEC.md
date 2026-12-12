# INTERACTION SPECIFICATION (`INTERACTION_SPEC.md`)

**Project:** ShopeeFood — In-App Direct Merchant Chat & Pelaporan Pesanan Instan  
**Version:** 1.0  
**Status:** Draft  
**References:** `PRD.md v1.0`, `UX_SPEC.md v1.0`, `DESIGN-SYSTEM.md v1.0`, `ACCEPTANCE-CRITERIA.md v1.0`

---

## 1. Interaction Overview

### 1.1 Objective
Mendefinisikan seluruh perilaku interaksi pengguna pada fitur **In-App Direct Merchant Chat & Pelaporan Pesanan Instan** di ShopeeFood agar implementasi prototipe memiliki perilaku yang konsisten, dapat diprediksi, empatik terhadap kondisi panik pengguna, dan mudah diuji.

### 1.2 Interaction Principles
* **Immediate Feedback:** Setiap aksi pengguna (klik tombol, unggah foto, kirim laporan, kirim pesan, atau perubahan status) harus segera memberikan umpan balik visual yang jelas.
* **Predictability:** Perilaku komponen, navigasi, dan status jendela waktu harus konsisten di seluruh layar.
* **Error Prevention:** Sistem mencegah pengiriman formulir laporan yang belum lengkap dan mencegah pengiriman ganda (*duplicate submission*) saat proses berlangsung.
* **User Control:** Pengguna dapat membatalkan pengisian formulir, menutup modal panggilan darurat, atau melakukan reset data simulasi pengujian kapan saja.
* **State Consistency:** Perubahan status tiket laporan, pesan chat, dan sisa waktu jendela 60 menit harus tercermin secara konsisten pada halaman Rincian Pesanan maupun Ruang Chat.
* **Persistence:** Seluruh data percakapan, lampiran foto bukti, status tiket laporan, dan sisa waktu jendela resolusi harus tersimpan secara persisten (`localStorage`) agar tidak hilang saat halaman dimuat ulang.

---

## 2. Global Interaction Behavior

### 2.1 Navigation
Ketika pengguna melakukan navigasi antar tampilan atau modal:

| Action | Expected Behavior |
| :--- | :--- |
| **Buka Rincian Pesanan (Status: Selesai)** | Menampilkan detail pesanan, banner jendela aktif 60 menit, serta tombol **Chat Restoran** dan **Pesanan Kurang/Salah** |
| **Klik "Chat Restoran"** | Membuka tampilan **Ruang Chat Dua Arah Restoran** dengan *countdown timer* real-time |
| **Klik "Pesanan Kurang/Salah"** | Membuka **Formulir Pelaporan Instan** (modal atau bottom-sheet / layar form) |
| **Klik "Hubungi Restoran" (Panggilan Darurat)** | Membuka modal konfirmasi/simulasi panggilan suara langsung ke pihak restoran |
| **Klik Kembali / Tutup** | Kembali ke halaman/tampilan sebelumnya tanpa menghilangkan data yang sudah tersimpan |

**Aturan Navigasi:**
* Navigasi tidak boleh menghasilkan halaman kosong atau tombol tanpa fungsi (*dead buttons*).
* Perpindahan antar tampilan harus mempertahankan riwayat chat dan status laporan yang sudah ada.
* Tampilan harus bebas *horizontal overflow* pada layar mobile (`375px`) maupun desktop (`1280px`).

### 2.2 Global Loading
* Saat memproses pengiriman laporan atau simulasi respons restoran, tampilkan indikator *loading* yang jelas.
* Hindari mengklaim laporan atau pesan telah terkirim sebelum proses validasi/pengiriman selesai.
* Jika terjadi kegagalan simulasi atau gangguan, tampilkan pesan kesalahan yang dapat dipahami pengguna dan sediakan opsi mencoba kembali.

### 2.3 Global Error Handling
Semua pesan kesalahan harus menggunakan bahasa yang jelas, tenang, dan mudah dipahami pengguna:
* **Item belum dipilih:** *"Pilih minimal satu item menu yang mengalami kendala sebelum mengirim laporan."*
* **Foto bukti belum diunggah:** *"Unggah minimal satu foto bukti kondisi pesanan agar restoran dapat memverifikasi kendala."*
* **Catatan melebihi batas karakter:** *"Catatan tambahan maksimal 300 karakter."*
* **Jendela chat berakhir (`00:00`):** *"Sesi chat langsung 60 menit dengan restoran telah berakhir."*

---

## 3. Instant Issue Reporting Interaction ("Pesanan Kurang/Salah")

### 3.1 Trigger
Pengguna mengeklik tombol **"Pesanan Kurang/Salah"** pada halaman Rincian Pesanan (selama status pesanan *Selesai* dan jendela 60 menit masih aktif).

### 3.2 Interaction Flow
1. Sistem membuka **Formulir Pelaporan Instan**.
2. Pengguna memilih minimal 1 item menu yang bermasalah dari daftar item pesanan.
3. Pengguna memilih kategori kendala (*Item Kurang*, *Menu Tertukar/Salah*, *Catatan Diabaikan*, *Kemasan Rusak*).
4. Pengguna mengunggah minimal 1 foto bukti kondisi pesanan.
5. Pengguna mengisi catatan tambahan opsional (maksimal 300 karakter) jika diperlukan.
6. Pengguna mengeklik tombol **Kirim Laporan**.
7. Sistem melakukan validasi input.
8. Jika tidak valid, sistem menahan pengiriman, menampilkan pesan kesalahan pada bagian yang belum memenuhi syarat, dan mempertahankan seluruh isian lain.
9. Jika valid, tombol kirim dinonaktifkan sementara selama proses pengiriman, sistem menyimpan tiket laporan dengan status `Menunggu Respons Restoran`, menambahkan kartu ringkasan laporan ke ruang chat restoran, menampilkan notifikasi sukses, dan mengarahkan/memperbarui tampilan ke Ruang Chat atau Rincian Pesanan.

### 3.3 Field Interaction
| Field | Interaction |
| :--- | :--- |
| **Pilih Item Bermasalah** | Checkbox multi-select pada daftar item pesanan |
| **Jenis Kendala** | Radio button / pill selection (*Item Kurang*, *Menu Tertukar/Salah*, *Catatan Diabaikan*, *Kemasan Rusak*) |
| **Unggah Foto Bukti** | File input (`image/*`) dengan preview gambar dan opsi hapus/ganti foto |
| **Catatan Tambahan** | Multiline text input (opsional, maksimal 300 karakter) dengan penghitung karakter (`X/300`) |

### 3.4 Validation Rules
* **Item Bermasalah:** Wajib memilih minimal 1 item.
* **Jenis Kendala:** Wajib memilih 1 kategori kendala.
* **Foto Bukti:** Wajib mengunggah minimal 1 foto bukti.
* **Catatan Tambahan:** Opsional; maksimal 300 karakter.

### 3.5 Form States
| State | Expected Behavior |
| :--- | :--- |
| **Default** | Form terbuka dengan pilihan awal kosong/default dan tombol kirim siap digunakan |
| **Focus** | Field atau opsi aktif menampilkan indikator fokus yang jelas |
| **Invalid** | Pesan kesalahan ditampilkan pada bagian yang belum valid dan isian pengguna tetap dipertahankan |
| **Submitting** | Tombol kirim menampilkan status memproses dan dinonaktifkan sementara |
| **Success** | Notifikasi berhasil muncul, status laporan diperbarui menjadi `Menunggu Respons Restoran`, dan data tersimpan |
| **Error** | Pesan kesalahan ditampilkan dan input pengguna dipertahankan |

### 3.6 Duplicate Submission Prevention
* Tombol kirim dinonaktifkan selama proses pengiriman berlangsung untuk mencegah klik ganda.
* Setiap pesanan hanya memiliki satu tiket laporan aktif pada satu waktu agar tidak terjadi klaim ganda.

---

## 4. Direct Merchant Chat Interaction (60-Minute Window)

### 4.1 Trigger
Pengguna mengeklik tombol **"Chat Restoran"** pada halaman Rincian Pesanan yang berstatus *Selesai*.

### 4.2 Behavior
1. Sistem membuka **Ruang Chat Dua Arah Restoran**.
2. Header menampilkan tombol kembali, nama restoran, label *Merchant Terverifikasi*, **Countdown Timer** (`MM:SS` berjalan mundur dari 60 menit), dan tombol **Hubungi Restoran**.
3. Ruang chat menampilkan pesan sistem pembuka serta kartu ringkasan laporan instan (jika pengguna sudah mengirimkan laporan).
4. Pengguna dapat mengetik pesan teks dan/atau melampirkan foto pada ruang chat.
5. Setelah pengguna mengirim pesan, pesan langsung tampil pada *thread* chat; sistem dapat menampilkan indikator *"Restoran sedang mengetik..."* diikuti balasan kontekstual dari pihak restoran.

### 4.3 Expired State Rules (`00:00`)
* Ketika *countdown timer* mencapai `00:00`:
  * Kolom input teks dan tombol kirim pesan baru dinonaktifkan.
  * Sistem menampilkan pemberitahuan bahwa sesi chat langsung 1 jam telah berakhir.
  * Sistem menyediakan opsi/tombol eskalasi ke **Pusat Bantuan** agar pengguna tetap memiliki jalur penyelesaian lanjutan.

---

## 5. Emergency Call & Resolution Status Interaction

### 5.1 Emergency Call Interaction ("Hubungi Restoran")
* **Trigger:** Pengguna mengeklik ikon/tombol **Hubungi Restoran** di header ruang chat atau rincian pesanan selama jendela aktif.
* **Behavior:** Membuka modal panggilan darurat ke restoran dengan informasi kontak/status panggilan serta tombol **Tutup / Akhiri Panggilan** untuk kembali ke layar sebelumnya.

### 5.2 Resolution Status Transitions
Status tiket laporan yang dapat muncul dan diperbarui:
* `Menunggu Respons Restoran` → saat laporan baru dikirim.
* `Sedang Diproses Restoran` → saat restoran merespons atau memproses pengiriman ulang / kompensasi.
* `Selesai / Teratasi` → saat kendala dinyatakan selesai.
* `Dieskalasi ke Pusat Bantuan` → saat pengguna memilih eskalasi ke Pusat Bantuan (termasuk jika waktu chat habis atau restoran belum merespons).

---

## 6. Simulation & Demo Controls (For Testing & Evaluation)
Untuk memudahkan pengujian skenario *edge case* pada prototipe web:
* Menyediakan kontrol simulasi untuk mempercepat atau menghabiskan sisa waktu *countdown timer* (menguji *Expired State* `00:00`).
* Menyediakan kontrol simulasi balasan/pembaruan status dari pihak restoran.
* Menyediakan tombol **Reset Simulasi** untuk mengembalikan state ke kondisi awal pengujian.

---

## 7. Data Consistency & Persistence Rules
* Setiap perubahan pada tiket laporan, pesan chat, lampiran foto, atau sisa waktu timer harus tersimpan secara persisten (`localStorage`).
* Memuat ulang halaman (*refresh*) harus mempertahankan riwayat chat, foto bukti, status tiket laporan, dan sisa waktu timer.
* Perubahan status tiket laporan harus tercermin secara konsisten pada halaman Rincian Pesanan maupun Ruang Chat.

---

## 8. Interaction Completion Rules
Sebuah interaksi dinyatakan selesai apabila:
1. Aksi pengguna telah diproses sesuai aturan validasi dan status sistem.
2. Data yang relevan telah diperbarui dan disimpan secara persisten.
3. Antarmuka mencerminkan kondisi terbaru secara konsisten.
4. Pengguna mendapatkan umpan balik visual yang jelas.
5. Tidak terjadi pengiriman atau pembuatan data duplikat.
6. Kondisi error atau waktu habis dapat dipahami dan ditangani oleh pengguna.