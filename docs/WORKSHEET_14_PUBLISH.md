# Publikasi Worksheet 14

## Push melalui terminal sendiri

Jalankan dari folder proyek. Periksa perubahan sebelum membuat commit.

```powershell
git status
git switch -c codex/worksheet-14-design-iteration
npm run build
npm test
npm run lint
git add worksheet14 scripts/build.mjs scripts/verify-worksheet14.mjs package.json docs/WORKSHEET_14.md docs/WORKSHEET_14_PUBLISH.md docs/worksheet14-evidence vercel.json
git diff --cached --stat
git commit -m "Add Worksheet 14 design iteration"
git push -u origin codex/worksheet-14-design-iteration
```

Jika branch sudah ada, pilih nama baru atau pindah ke branch tersebut sesuai kebutuhan. Push dilakukan dari terminal Anda. Tidak ada koneksi GitHub ke ChatGPT yang diperlukan.

## Deployment Vercel

1. Di dashboard Vercel pilih **Add New → Project** dan impor repositori GitHub Anda melalui koneksi Git milik Vercel.
2. Pilih root proyek. Gunakan preset **Other** dengan Build Command `npm run build` dan Output Directory `dist`. Konfigurasi juga tersedia di `vercel.json`.
3. Deploy. Untuk branch nonproduksi, periksa deployment Preview pada branch `codex/worksheet-14-design-iteration`. Pada proyek baru, deployment pertama dapat menjadi production sesuai branch yang dipilih.
4. Buka URL deployment untuk Before dan tambahkan `/worksheet14/` untuk After.
5. Periksa alur laporan, chat, dan tampilan mobile pada URL tersebut. Setelah disetujui, gabungkan branch ke branch produksi bila diperlukan.

Vercel memerlukan akses ke repositori jika menggunakan integrasi Git. ChatGPT tidak perlu terhubung ke GitHub. Panduan resmi tersedia di [pengaturan build](https://vercel.com/docs/builds/configure-a-build) dan [deployment Git](https://vercel.com/docs/git).
