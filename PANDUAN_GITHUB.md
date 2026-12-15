# Panduan Upload RaporLabs ke GitHub

Paket `raporlabs-github.zip` berisi source code bersih. Folder `node_modules`, `dist`, hasil pengujian, file workbook besar, dan konfigurasi lokal tidak disertakan.

## Opsi 1 — Melalui terminal

Prasyarat: Git sudah terpasang dan akun GitHub sudah dapat diakses dari terminal.

1. Ekstrak `raporlabs-github.zip`, lalu buka folder `raporlabs`.
2. Buat repositori kosong di GitHub dengan nama `raporlabs`. Jangan menambahkan README, `.gitignore`, atau license dari GitHub karena sudah tersedia di paket.
3. Jalankan perintah berikut:

```bash
git init -b main
git add .
git commit -m "feat: frontend awal RaporLabs"
git remote add origin https://github.com/USERNAME/raporlabs.git
git push -u origin main
```

Ganti `USERNAME` dengan username atau organisasi GitHub Anda. Jika Git meminta identitas, isi `user.name` dan `user.email` sesuai akun Anda.

## Opsi 2 — Melalui situs GitHub

1. Ekstrak ZIP terlebih dahulu. Jangan mengunggah file ZIP langsung karena GitHub akan menyimpannya sebagai arsip, bukan source code.
2. Buat repositori baru melalui menu **New repository**.
3. Buka **Add files → Upload files**.
4. Pilih seluruh isi folder hasil ekstrak, termasuk `.github`, `.gitignore`, `.gitattributes`, dan file konfigurasi lainnya.
5. Pilih **Commit changes**.

## Setelah upload

- GitHub Actions akan menjalankan unit test, build produksi, dan validasi Dockerfile melalui `.github/workflows/ci.yml`.
- Untuk menjalankan lokal, gunakan `npm install` kemudian `npm run dev`.
- Untuk deployment, ikuti bagian **Deploy ke Google Cloud Run** di `README.md`.
- Jangan mengunggah `.env`, connection string Neon, private key, atau kredensial Google Cloud.
