# Panduan Deployment ke Hostinger (Node.js)

Aplikasi ini menggunakan **Next.js / Astro SSR** (Server Side Rendering), sehingga membutuhkan paket hosting yang mendukung **Node.js** (bukan hanya PHP standar). Hostinger menyediakan fitur ini di paket "Cloud Hosting" atau "VPS", dan juga di beberapa paket "Shared Hosting" melalui fitur "Node.js App".

Berikut langkah-langkah deployment:

## 1. Persiapan Lokal
Pastikan Anda sudah melakukan build aplikasi di komputer lokal untuk memverifikasi tidak ada error.

```bash
npm run build
```

Perintah ini akan menghasilkan folder `dist/` yang berisi kode server dan klien.

## 2. Struktur File yang Harus Diupload
Login ke **File Manager** Hostinger atau gunakan **FTP**, lalu upload file berikut ke folder root aplikasi Anda (biasanya `public_html`).

1.  **Folder `dist/`** (Upload seluruh folder ini beserta isinya).
2.  **File `package.json`**.
3.  **File `app.js`** (File ini baru saja kita buat sebagai titik masuk server).
4.  **Folder `src/data`** -> **PENTING**:
    *   Di server, Anda harus membuat folder bernama `data` **di dalam folder `dist`**.
    *   Jadi strukturnya harus: `/public_html/dist/data/`.
    *   Upload file `students.json`, `users.json`, dan `app-settings.json` dari komputer lokal (`src/data/*.json`) ke folder `/public_html/dist/data/` di server.
    *   **Izin Akses**: Pastikan folder `dist/data` dan file JSON di dalamnya memiliki izin **Write** (biasanya 755 atau 644 cukup, tapi pastikan aplikasi bisa menulis file).

**Struktur akhir di File Manager Hostinger:**
```text
/public_html
├── app.js
├── package.json
└── dist
    ├── client
    ├── server
    └── data  <-- Buat folder ini manual & upload file JSON ke sini
        ├── students.json
        ├── users.json
        └── app-settings.json
```

## 3. Konfigurasi Node.js di Hostinger
1.  Buka Panel Hostinger Anda.
2.  Cari menu **"Node.js"** atau **"Setup Node.js App"**.
3.  Klik **Create Application**.
    *   **Node.js Version**: Pilih versi terbaru (Minimal Node 18+ atau 20+ disarankan).
    *   **Application Mode**: `Production`.
    *   **Application Root**: `/public_html` (atau folder tempat Anda upload).
    *   **Application Startup File**: `app.js`.
4.  Klik **Create**.

## 4. Install Dependencies
Setelah aplikasi dibuat:
1.  Klik tombol **"NPM Install"** di dashboard Node.js Hostinger. Ini akan menginstall `astro` dan dependency lain yang dibutuhkan server.
    *   *Catatan: Jika tombol ini gagal, Anda mungkin perlu menjalankannya manual lewat Terminal/SSH: `npm install --omit=dev`.*

## 5. Jalankan Aplikasi
1.  Klik tombol **"Restart Application"** atau **"Start Application"**.
2.  Buka website Anda. Aplikasi seharusnya sudah berjalan.

## Troubleshooting
*   **Error "500 Internal Server Error"**: Cek log error di dashboard Node.js.
*   **Data tidak tersimpan**: Cek izin folder `dist/data`. Pastikan Node.js memiliki hak akses untuk menulis ke file JSON tersebut.
*   **Error "Module not found"**: Pastikan Anda sudah menjalankan `NPM Install`.

---

# Opsi 2: Deployment Otomatis via GitHub (Disarankan)

Saya telah menyiapkan script otomatis (GitHub Actions) agar website Anda terupdate otomatis setiap kali Anda push ke GitHub.

### 1. Persiapan Hostinger
1.  Buat akun FTP di Hostinger (atau gunakan akun FTP default). Catat:
    *   **FTP Host/IP**
    *   **FTP Username**
    *   **FTP Password**
2.  Pastikan fitur **Node.js App** sudah dibuat di Hostinger (seperti langkah 3 di atas).

### 2. Setting di GitHub
1.  Upload kode ini ke repository GitHub Anda.
2.  Buka repository di GitHub -> **Settings** -> **Secrets and variables** -> **Actions**.
3.  Klik **New repository secret** dan tambahkan 3 secret berikut:
    *   `FTP_SERVER`: (isi dengan IP/Host FTP Hostinger)
    *   `FTP_USERNAME`: (isi username FTP)
    *   `FTP_PASSWORD`: (isi password FTP)

### 3. Cara Pakai
Setiap kali Anda melakukan perubahan dan push ke branch `main`, GitHub akan otomatis:
1.  Menjalankan `npm install` & `npm run build`.
2.  Mengupload file hasil build ke Hostinger.

**PENTING**:
*   Sistem ini **TIDAK** akan menimpa database Anda (`src/data` atau `dist/data`) di server, jadi data siswa aman.
*   Pertama kali deploy, Anda tetap harus membuat folder `dist/data` manual di File Manager Hostinger dan upload file JSON awalnya.
*   Jika ada error deploy, cek tab "Actions" di GitHub.
