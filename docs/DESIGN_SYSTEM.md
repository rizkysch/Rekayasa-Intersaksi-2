# DESIGN SYSTEM (`DESIGN_SYSTEM.md`)

**Project:** ShopeeFood — In-App Direct Merchant Chat & Pelaporan Pesanan Instan  
**Version:** 1.0  
**Status:** Draft  
**References:** `PRD.md v1.0`, `UX_SPEC.md v1.0`, `INTERACTION_SPEC.md v1.0`, `ACCEPTANCE-CRITERIA.md v1.0`

---

## 1. Design Direction

### 1.1 Design Concept
Empathetic Mobile-First Food Delivery Interface.

Karakteristik desain:
* Antarmuka bersih, jelas, dan mudah dipindai saat pengguna sedang panik atau terburu-buru memeriksa pesanan.
* Hierarki visual yang tegas agar tombol aksi utama (**Pesanan Kurang/Salah** dan **Chat Restoran**) serta sisa waktu *countdown timer* langsung terlihat.
* Jarak antar-elemen (*spacing*) dan *padding* yang konsisten.
* Latar belakang netral lembut agar kartu rincian pesanan, foto bukti, dan bubble chat menonjol.
* Interaksi yang familiar, prediktabel, dan responsif di perangkat mobile maupun desktop.

### 1.2 Design Principles
* **Clarity:** Status pesanan, sisa waktu jendela chat 60 menit, dan status laporan harus mudah dipahami dalam sekali lihat.
* **Consistency:** Seluruh layar dan komponen memakai aturan warna, tipografi, jarak, dan status yang seragam.
* **Empathy & Calmness:** Hindari elemen dekoratif berlebihan atau pesan bernada menyalahkan; gunakan penanda yang menenangkan dan informatif.
* **Accessibility:** Pastikan kontras warna memadai, label form jelas, dan status tidak pernah bergantung pada warna saja.
* **Scalability & Reusability:** Gunakan kembali komponen dan *design tokens* yang telah didefinisikan.

---

## 2. Color System

### 2.1 Primary Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| Primary | `#EE4D2D` | Tombol aksi utama (*Pesanan Kurang/Salah*), badge aktif, aksen brand utama |
| Primary Hover | `#D73211` | Hover / kondisi tekan tombol utama |
| Primary Light | `#FFF2EE` | Highlight kartu bermasalah, latar banner informasi jendela resolusi |
| Primary Dark | `#B8280B` | Penekanan teks atau ikon aktif bernuansa brand |

### 2.2 Neutral Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| Background | `#F5F5F5` | Latar belakang utama aplikasi |
| Surface | `#FFFFFF` | Kartu rincian pesanan, bubble chat, modal form, panel utama |
| Surface Secondary | `#F8FAFC` | Area pendukung, ringkasan item, latar preview ringan |
| Border | `#E2E8F0` | Garis batas kartu, input field, pemisah bagian |
| Text Primary | `#1E293B` | Judul halaman, nama restoran, nama menu, teks utama |
| Text Secondary | `#64748B` | Waktu pengantaran, detail catatan, metadata, teks pendukung |
| Text Muted | `#94A3B8` | Placeholder, penghitung karakter, teks nonaktif |

### 2.3 Semantic Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| Success | `#16A34A` | Status laporan selesai/teratasi, indikator jendela aktif aman |
| Success Light | `#DCFCE7` | Latar badge atau banner sukses |
| Warning | `#D97706` | Status menunggu/sedang diproses restoran, peringatan waktu tersisa |
| Warning Light | `#FEF3C7` | Latar badge atau banner peringatan |
| Danger | `#DC2626` | Pesan validasi error form, waktu chat habis (`00:00`), eskalasi |
| Danger Light | `#FEE2E2` | Latar pesan kesalahan atau status kedaluwarsa |
| Info | `#0284C7` | Informasi sistem dan panduan bantuan |

### 2.4 Resolution & Session Status Colors
| Status / Condition | Color | Background |
| :--- | :--- | :--- |
| Jendela Aktif / Teratasi | `#16A34A` | `#DCFCE7` |
| Menunggu / Sedang Diproses Restoran | `#D97706` | `#FEF3C7` |
| Berakhir (`00:00`) / Dieskalasi | `#DC2626` | `#FEE2E2` |
| Informasi Sistem / Panduan | `#0284C7` | `#E0F2FE` |

Warna status tidak boleh menjadi satu-satunya penanda. Setiap status harus disertai label teks atau ikon yang jelas.

---

## 3. Typography System

### 3.1 Font Family
* Primary Font: `Inter`
* Fallback: `system-ui`, `sans-serif`

### 3.2 Typography Scale
| Token | Size | Weight | Usage |
| :--- | :--- | :--- | :--- |
| Display | `24px` | `700` | Sorotan angka *countdown timer* atau ringkasan utama |
| H1 | `20px` | `700` | Judul halaman utama |
| H2 | `18px` | `600` | Judul bagian atau modal |
| H3 | `16px` | `600` | Nama restoran, judul kartu |
| Body Large | `15px` | `400` | Isi pesan chat, deskripsi penting |
| Body | `14px` | `400` | Teks standar, nama menu, label form |
| Body Small | `13px` | `400` | Catatan item, teks bantuan, info timer |
| Caption | `12px` | `400` | Timestamp, counter karakter, badge label |

Line height:
* Heading: `1.2–1.35`
* Body: `1.5`
* Caption: `1.4`

---

## 4. Spacing System

Gunakan kelipatan `4px`.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-1` | `4px` | Jarak kecil antar-elemen inline |
| `space-2` | `8px` | Jarak kompak antar-label, badge, atau ikon |
| `space-3` | `12px` | Jarak antar-item form atau isi kartu |
| `space-4` | `16px` | Padding standar halaman mobile & antar-blok |
| `space-5` | `20px` | Jarak antar-bagian konten |
| `space-6` | `24px` | Padding modal atau jarak kartu besar |
| `space-8` | `32px` | Pemisah seksi besar |
| `space-10` | `40px` | Pemisah blok utama |
| `space-12` | `48px` | Jarak tata letak besar |

---

## 5. Layout System

### 5.1 Main Layout
* **Mobile (`< 640px`, acuan `375px`):** Tata letak satu kolom penuh, padding halaman `16px`, tombol aksi utama mudah dijangkau jempol, dan *sticky header/footer* yang tidak menutupi konten utama.
* **Tablet (`640–1023px`):** Tata letak adaptif dengan proporsi kartu yang rapi dan padding `20–24px`.
* **Desktop (`>= 1024px`, acuan `1280px`):** Menampilkan container aplikasi *mobile-first* (`max-width: 480px`) yang terpusat rapi pada latar netral atau tata letak responsif bersih agar menyerupai pengalaman aplikasi mobile sekaligus nyaman dilihat di layar lebar.
* **Wide Desktop (`>= 1440px`):** Mempertahankan batas lebar maksimum konten agar keterbacaan tetap terjaga.

### 5.2 Responsive Breakpoints
| Breakpoint | Width | Layout |
| :--- | :--- | :--- |
| Mobile | `< 640px` | Single-column mobile layout |
| Tablet | `640–1023px` | Adaptive layout |
| Desktop | `>= 1024px` | Centered mobile container / responsive layout |
| Wide Desktop | `>= 1440px` | Capped max-width layout |

---

## 6. Component Design Specifications

### 6.1 Buttons
* **Tipe:** Primary Button, Secondary/Outline Button, Danger/Escalation Button, Icon Button.
* **Spesifikasi:**
  * Tinggi standar: `40px` (aksi utama mobile dapat menggunakan `44px` agar nyaman disentuh).
  * Padding horizontal: `16px`.
  * Border radius: `8px`.
  * Ukuran font: `14px`, weight `600`.
  * Transisi: `150ms`.

### 6.2 Input Fields
* **Tipe:** Checkbox Item, Radio/Pill Kendala, File Upload (Foto Bukti), Textarea Catatan, Input Pesan Chat.
* **Spesifikasi:**
  * Tinggi standar input/field: `40px` (textarea menyesuaikan kebutuhan dengan batas `300` karakter).
  * Border: `1px solid #E2E8F0`.
  * Border radius: `8px`.
  * Padding: `12px`.
  * Ukuran font: `14px`.

### 6.3 Cards
* **Spesifikasi:**
  * Background: `#FFFFFF` (atau `#FFF2EE` untuk kartu sorotan jendela aktif).
  * Border: `1px solid #E2E8F0`.
  * Border radius: `12px`.
  * Padding: `16px–20px`.
  * Jarak antar-card: `12px–16px`.
* **Tipe:** Order Summary Card, Active Window Banner Card, Resolution Status Card, Report Summary Card in Chat, Demo Control Card.

### 6.4 Status Badge
* **Spesifikasi:**
  * Border radius: `999px`.
  * Padding: `4px 10px`.
  * Ukuran font: `12px`, weight `500`.
  * Varian: Aktif (`60:00`), Menunggu Respons, Sedang Diproses, Selesai, Berakhir (`00:00`) / Dieskalasi.

### 6.5 Navigation & Headers
* **Sticky Header:** Menyediakan tombol kembali, judul layar/nama restoran, *countdown timer*, dan tombol panggilan darurat tanpa berdesakan.
* **Bottom / Action Bar:** Tombol aksi dan input chat tetap mudah diakses serta tidak menyebabkan *horizontal overflow*.

### 6.6 Modal & Bottom-Sheet
* **Spesifikasi:**
  * Background: `#FFFFFF`.
  * Border radius: `12px` (atau `16px` pada sudut atas *bottom-sheet* mobile).
  * Lebar maksimum: `480px` (atau sesuai lebar container aplikasi).
  * Padding: `20px–24px`.
  * Overlay: latar gelap transparan.
* **Penggunaan:** Formulir **Pesanan Kurang/Salah**, modal panggilan darurat restoran, dan konfirmasi eskalasi.

### 6.7 Toast & Inline Feedback
* **Tipe:** Success, Error, Warning, Information.
* **Spesifikasi:**
  * Ditampilkan secara jelas saat pengiriman laporan, validasi gagal, atau perubahan status.
  * Pesan kesalahan form dan kondisi waktu habis (`00:00`) harus tetap terlihat jelas hingga diperbaiki atau ditangani pengguna.

---

## 7. Chat & Countdown Components

### 7.1 Countdown Timer Badge
* Menampilkan sisa waktu jendela komunikasi dua arah (`MM:SS`, diawali `60:00` saat pesanan selesai).
* Memberikan indikator visual yang jelas saat sisa waktu normal, menipis, atau berakhir (`00:00`).

### 7.2 Chat Bubbles & Report Card
* Membedakan secara jelas pesan pengguna, pesan restoran, pesan sistem, dan kartu ringkasan laporan (*item bermasalah*, *jenis kendala*, *foto bukti*).
* Menampilkan indikator *"Restoran sedang mengetik..."* saat simulasi balasan berjalan.
* Menampilkan pratinjau gambar yang jelas dan aman saat foto dilampirkan.

### 7.3 Expired State Panel (`00:00`)
* Menggantikan atau mengunci input chat aktif ketika waktu habis, disertai informasi waktu berakhir dan tombol eskalasi ke Pusat Bantuan.

---

## 8. Iconography

Gunakan **Lucide Icons**.
* Keluarga ikon konsisten di seluruh aplikasi.
* Ukuran standar: `20px`; kecil: `16px`; besar: `24px`.
* Ikon yang berdiri sendiri atau menyertai aksi wajib memiliki label yang mudah dipahami.
* Rekomendasi ikon:
  * Chat Restoran: `MessageSquare`
  * Pesanan Kurang/Salah: `AlertTriangle`
  * Panggilan Darurat: `PhoneCall`
  * Unggah Foto: `Camera` / `ImagePlus`
  * Timer / Waktu: `Clock`
  * Status Selesai / Teratasi: `CheckCircle2`
  * Kembali: `ArrowLeft`
  * Kirim Pesan: `Send`

---

## 9. Design Tokens

Seluruh nilai visual utama harus dikelola sebagai token yang dapat digunakan kembali tanpa memasukkan nilai acak yang menyimpang.

```json
{
  "color": {
    "primary": "#EE4D2D",
    "primaryHover": "#D73211",
    "primaryLight": "#FFF2EE",
    "background": "#F5F5F5",
    "surface": "#FFFFFF",
    "surfaceSecondary": "#F8FAFC",
    "border": "#E2E8F0",
    "textPrimary": "#1E293B",
    "textSecondary": "#64748B",
    "success": "#16A34A",
    "warning": "#D97706",
    "danger": "#DC2626",
    "info": "#0284C7"
  },
  "radius": {
    "sm": "6px",
    "md": "8px",
    "lg": "12px",
    "full": "999px"
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px"
  }
}
```

---

## 10. Accessibility Guidelines

* Pertahankan kontras teks dan latar belakang yang memadai.
* Jangan menyampaikan status laporan atau status sesi hanya melalui warna; sertakan teks atau ikon.
* Sediakan label yang jelas untuk setiap checkbox item, pilihan kendala, input foto, dan textarea.
* Pastikan fokus keyboard terlihat dan elemen interaktif dapat dijangkau dengan baik.
* Jaga keterbacaan teks pada layar kecil agar nyaman dibaca tanpa zoom berlebih.

---

## 11. Design Consistency Rules

* Gunakan kembali komponen dan token yang sudah ada sebelum membuat variasi baru.
* Jangan memperkenalkan warna baru di luar sistem desain tanpa alasan yang jelas.
* Pertahankan konsistensi *spacing*, ukuran font, radius sudut, dan badge status antarhalaman.
* Hindari dekorasi visual berlebih yang mengganggu fokus pada alur resolusi pesanan.
* Pastikan seluruh layar responsif dan bebas *horizontal overflow* di mobile maupun desktop.