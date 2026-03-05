# Eduquest 2026 Survey App

Aplikasi web borang tinjauan dan paparan keputusan menggunakan React (Vite) dan Google Sheets sebagai database.

## 1. Setup Google Apps Script (Backend)

1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru.
2. Namakan sheet pertama (tab di bawah) sebagai **`RESPON`** (huruf besar).
3. Masukkan header di baris pertama (Row 1) tepat seperti berikut:
   `Timestamp` | `Nama Sekolah` | `Kod Sekolah` | `PPD` | `Negeri` | `Anggaran Murid` | `Nama GPK Kokurikulum` | `No Telefon GPK Koku`
4. Klik menu **Extensions > Apps Script**.
5. Padam kod sedia ada, dan paste kod dari fail `gas/Code.gs` ke dalam editor.
6. Klik butang **Deploy > New deployment**.
7. Pilih jenis **Web app**.
   - Description: `API v1`
   - Execute as: `Me`
   - Who has access: `Anyone`
8. Klik **Deploy** (Mungkin Google akan minta kebenaran/Authorize, klik Advanced -> Go to script).
9. Copy **Web app URL** yang diberikan (mula dengan `https://script.google.com/macros/s/.../exec`).

## 2. Setup Frontend & Run Local

1. Clone atau download kod ini.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Buat fail `.env` di root folder dan masukkan URL dari langkah 1:
   ```env
   VITE_GAS_URL="https://script.google.com/macros/s/XXXX/exec"
   ```
4. Run development server:
   ```bash
   npm run dev
   ```

## 3. Deploy ke Vercel

1. Push kod ini ke repository GitHub anda.
2. Login ke [Vercel](https://vercel.com) dan klik **Add New > Project**.
3. Import repository GitHub tadi.
4. Di bahagian **Environment Variables**, masukkan:
   - Key: `VITE_GAS_URL`
   - Value: `https://script.google.com/macros/s/XXXX/exec` (URL Web App anda)
5. Klik **Deploy**.
6. Siap! App anda sedia digunakan.

## Nota Tambahan
- Data disimpan terus ke Google Sheet.
- Frontend menggunakan `text/plain` untuk mengelakkan isu CORS Preflight dengan Google Apps Script.
- Tiada server backend diperlukan, sangat sesuai untuk Vercel free tier.
