# ACCEPTANCE CRITERIA (`ACCEPTANCE_CRITERIA.md`)

**Project:** ShopeeFood — In-App Direct Merchant Chat & Pelaporan Pesanan Instan  
**Version:** 1.0  
**Status:** Draft  
**References:** `PRD.md v1.0`, `UX_SPEC.md v1.0`, `INTERACTION_SPEC.md v1.0`, `DESIGN_SYSTEM.md v1.0`

---

## 1. Purpose

Dokumen ini mendefinisikan kriteria penerimaan untuk fitur **In-App Direct Merchant Chat & Pelaporan Pesanan Instan** pada aplikasi ShopeeFood.

Tujuannya adalah memastikan bahwa implementasi prototipe:
1. Memenuhi kebutuhan pengguna yang telah didefinisikan dalam `PRD.md`.
2. Mengimplementasikan alur, tata letak, dan pengalaman pengguna sesuai `UX_SPEC.md`.
3. Menggunakan komponen visual dan token desain sesuai `DESIGN_SYSTEM.md`.
4. Memiliki perilaku interaksi, validasi, dan persistensi data sesuai `INTERACTION_SPEC.md`.
5. Berfungsi secara konsisten, bebas *dead buttons*, dan dapat diuji secara menyeluruh.

---

## 2. Acceptance Criteria Convention

Setiap kriteria memiliki:
* **ID:** Identitas kriteria.
* **Requirement:** Kondisi yang harus dipenuhi.
* **Expected Result:** Hasil yang diharapkan.
* **Priority:** Tingkat kepentingan.
* **Verification:** Cara memverifikasi.

### Priority
| Priority | Description |
| :--- | :--- |
| **Must Have** | Wajib terpenuhi agar fitur utama dapat diterima |
| **Should Have** | Penting untuk kualitas UX & pengujian, tetapi tidak menghalangi fungsi dasar |
| **Could Have** | Peningkatan tambahan jika waktu dan ruang lingkup memungkinkan |

### Verification Method
* **Manual Test:** Pengujian langsung oleh pengguna atau penguji.
* **Automated Test:** Pengujian menggunakan skrip atau pengujian terotomatisasi.
* **Visual Inspection:** Pemeriksaan tampilan, responsivitas, dan konsistensi desain.
* **Integration Test:** Pemeriksaan interaksi antarkomponen, state persistence, dan simulasi alur.

---

## 3. Functional Acceptance Criteria

### 3.1 Order Detail & Active Resolution Window
* **AC-001 — Order Detail Access & Active Actions**  
  *Priority:* Must Have | *Verification:* Manual Test, Visual Inspection  
  *Given* pengguna berada pada halaman Rincian Pesanan yang berstatus *Selesai* dalam jendela 60 menit,  
  *When* halaman dimuat,  
  *Then* sistem harus menampilkan informasi pesanan, banner jendela resolusi aktif, serta tombol **Chat Restoran** dan **Pesanan Kurang/Salah** yang berfungsi.

* **AC-002 — Instant Issue Form Validation (Missing Item or Photo)**  
  *Priority:* Must Have | *Verification:* Manual Test, Automated Test  
  *Given* pengguna membuka formulir **Pesanan Kurang/Salah**,  
  *When* pengguna mencoba mengirim laporan tanpa memilih minimal 1 item bermasalah atau tanpa mengunggah minimal 1 foto bukti,  
  *Then* sistem harus menolak pengiriman, menampilkan pesan kesalahan yang jelas pada bagian yang belum lengkap, dan mempertahankan isian lain yang sudah dimasukkan.

* **AC-003 — Submit Instant Issue Report**  
  *Priority:* Must Have | *Verification:* Manual Test, Integration Test  
  *Given* pengguna telah memilih minimal 1 item bermasalah, memilih kategori kendala, dan mengunggah minimal 1 foto bukti pada formulir **Pesanan Kurang/Salah**,  
  *When* pengguna mengeklik tombol kirim,  
  *Then* sistem harus mencegah pengiriman ganda saat proses berjalan, menyimpan tiket laporan dengan status `Menunggu Respons Restoran`, menampilkan notifikasi sukses, memperbarui status di Rincian Pesanan, dan menambahkan kartu ringkasan laporan ke ruang chat.

* **AC-004 — Duplicate Active Ticket Prevention**  
  *Priority:* Should Have | *Verification:* Manual Test, Integration Test  
  *Given* pesanan sudah memiliki laporan instan aktif,  
  *When* pengguna kembali ke halaman Rincian Pesanan,  
  *Then* sistem harus menampilkan status laporan aktif tersebut dan mencegah pembuatan tiket duplikat secara tidak sengaja.

### 3.2 Direct Merchant Chat & Countdown Timer
* **AC-005 — Open Two-Way Merchant Chat**  
  *Priority:* Must Have | *Verification:* Manual Test, Visual Inspection  
  *Given* jendela komunikasi 60 menit masih aktif,  
  *When* pengguna mengeklik tombol **Chat Restoran**,  
  *Then* sistem harus membuka ruang chat dua arah lengkap dengan header restoran, *countdown timer* (`MM:SS`), tombol panggilan darurat, pesan pembuka sistem, dan kartu laporan (jika sudah ada).

* **AC-006 — Send Text & Photo Attachment in Chat**  
  *Priority:* Must Have | *Verification:* Manual Test, Integration Test  
  *Given* pengguna berada di ruang chat aktif,  
  *When* pengguna mengirim pesan teks atau melampirkan gambar bukti,  
  *Then* sistem harus menampilkan pesan/gambar tersebut pada *thread* chat secara jelas dan memicu alur respons restoran sesuai spesifikasi.

* **AC-007 — Countdown Expiration (`00:00`)**  
  *Priority:* Must Have | *Verification:* Manual Test, Integration Test  
  *Given* *countdown timer* jendela chat mencapai `00:00` (baik secara alami maupun melalui kontrol simulasi waktu),  
  *When* waktu habis tercapai,  
  *Then* sistem harus mengunci input pesan baru, menampilkan pemberitahuan bahwa sesi chat 60 menit telah berakhir, dan menyediakan tombol eskalasi ke Pusat Bantuan.

### 3.3 Emergency Call & Escalation
* **AC-008 — Emergency Call Modal**  
  *Priority:* Should Have | *Verification:* Manual Test  
  *Given* jendela komunikasi masih aktif,  
  *When* pengguna mengeklik tombol **Hubungi Restoran**,  
  *Then* sistem harus membuka modal panggilan darurat ke restoran dan memungkinkan pengguna menutup/mengakhiri panggilan dengan aman.

* **AC-009 — Escalation to Help Center**  
  *Priority:* Should Have | *Verification:* Manual Test, Integration Test  
  *Given* sesi chat berakhir (`00:00`) atau pengguna memerlukan bantuan lanjutan/eskalasi,  
  *When* pengguna memilih opsi eskalasi ke Pusat Bantuan,  
  *Then* sistem harus memperbarui status/tampilan eskalasi dengan jelas tanpa menghilangkan data laporan dan bukti yang sudah ada.

---

## 4. User Experience Acceptance Criteria

* **AC-010 — Clear Feedback & Non-Dead Controls**  
  *Priority:* Must Have | *Verification:* Manual Test, Visual Inspection  
  *Given* pengguna berinteraksi dengan tombol, form, unggah foto, atau kontrol simulasi,  
  *When* aksi dilakukan,  
  *Then* setiap kontrol harus memiliki fungsi yang bekerja nyata dan memberikan umpan balik visual yang mudah dipahami.

* **AC-011 — Responsive Layout Without Horizontal Overflow**  
  *Priority:* Must Have | *Verification:* Visual Inspection, Manual Test  
  *Given* aplikasi dibuka pada ukuran layar mobile (`375px` / `< 640px`), tablet (`640–1023px`), dan desktop (`1280px` / `>= 1440px`),  
  *When* halaman ditampilkan,  
  *Then* tata letak harus menyesuaikan layar, mempertahankan keterbacaan teks dan tombol, serta tidak menimbulkan *horizontal overflow*.

* **AC-012 — Form Error Recovery**  
  *Priority:* Must Have | *Verification:* Manual Test  
  *Given* pengguna memasukkan data yang belum lengkap atau tidak valid pada formulir pelaporan,  
  *When* pesan kesalahan muncul,  
  *Then* pengguna dapat memperbaiki bagian yang kurang tanpa kehilangan isian lain yang telah diisi.

---

## 5. Design System Acceptance Criteria

* **AC-013 — Color & Token Consistency**  
  *Priority:* Must Have | *Verification:* Visual Inspection  
  *Given* komponen antarmuka dirender,  
  *When* diperiksa terhadap `DESIGN_SYSTEM.md`,  
  *Then* warna utama (`#EE4D2D`), warna netral, warna semantik, radius sudut, dan *spacing* harus konsisten dengan token yang ditentukan.

* **AC-014 — Typography & Status Indicator Clarity**  
  *Priority:* Should Have | *Verification:* Visual Inspection  
  *Given* status jendela chat atau status tiket laporan ditampilkan,  
  *When* pengguna melihat indikator status,  
  *Then* status harus menggunakan tipografi yang konsisten serta menyertakan label teks atau ikon (tidak hanya mengandalkan warna saja).

---

## 6. Non-Functional & Edge Case Acceptance Criteria

* **AC-015 — Data Persistence Across Reload (`localStorage`)**  
  *Priority:* Must Have | *Verification:* Integration Test, Manual Test  
  *Given* pengguna telah mengirim laporan, mengunggah foto bukti, bertukar pesan chat, atau mengubah status/timer,  
  *When* halaman di-refresh atau dimuat ulang,  
  *Then* seluruh riwayat chat, foto bukti, status laporan, dan sisa waktu harus tetap tersimpan dan konsisten.

* **AC-016 — Simulation & Reset Control**  
  *Priority:* Should Have | *Verification:* Manual Test  
  *Given* penguji menggunakan kontrol simulasi (percepatan/habiskan waktu timer, simulasi balasan restoran, atau reset simulasi),  
  *When* tombol simulasi ditekan,  
  *Then* state aplikasi dan tampilan harus berubah sesuai skenario uji yang dipilih, dan tombol reset dapat mengembalikan kondisi ke awal secara bersih.

* **AC-017 — Scope Control**  
  *Priority:* Must Have | *Verification:* Visual Inspection, Manual Test  
  *Given* prototipe dikembangkan berdasarkan spesifikasi,  
  *When* fitur diperiksa,  
  *Then* fitur tetap berada dalam ruang lingkup yang ditetapkan tanpa menambahkan fitur di luar cakupan (seperti integrasi pembayaran/refund asli atau pelacakan GPS driver real-time).

---

## 7. Release Acceptance & Test Execution Report

Prototipe pada repositori **PRD Only + UX Skill** dinyatakan siap untuk dinilai/dipresentasikan apabila:
1. Seluruh kriteria **Must Have** telah lulus pengujian (`Pass`).
2. Tidak ada tombol mati (*dead buttons*) atau *horizontal overflow* pada tampilan mobile maupun desktop.
3. Persistensi data (`localStorage`), validasi formulir pelaporan instan, *countdown timer* + *expired state* (`00:00`), dan alur chat dua arah berfungsi sebagaimana mestinya.
4. Kriteria **Should Have** atau **Could Have** yang belum selesai dicatat secara jujur pada laporan pengujian/changelog.

### Test Execution Report Template
| Criteria ID | Test Status (`Pass` / `Fail` / `Blocked` / `Not Tested`) | Test Evidence | Bug Reference | Notes |
| :--- | :--- | :--- | :--- | :--- |
| AC-001 | Not Tested | — | — | — |
| AC-002 | Not Tested | — | — | — |
| AC-003 | Not Tested | — | — | — |
| AC-005 | Not Tested | — | — | — |
| AC-006 | Not Tested | — | — | — |
| AC-007 | Not Tested | — | — | — |
| AC-011 | Not Tested | — | — | — |
| AC-013 | Not Tested | — | — | — |
| AC-015 | Not Tested | — | — | — |