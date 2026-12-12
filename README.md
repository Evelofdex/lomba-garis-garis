# C'Sweet - Taiwanese Dessert Web App & Backend

Struktur project:
- `index.html`: Halaman utama frontend
- `style.css`: Styling & animasi (Tailwind CSS + custom design)
- `script.js`: Logika interaktif frontend (Menu, Bag, Custom Bowl, Checkout, QRIS)
- `server.js`: Backend Node.js (Express)
- `schema.sql`: Skema database PostgreSQL & seeding data
- `package.json`: Konfigurasi dependencies Node.js

## Cara Menjalankan:
1. Pastikan PostgreSQL sudah terinstall dan buat database bernama `csweet_db`.
2. Import `schema.sql` ke database Anda:
   ```bash
   psql -U postgres -d csweet_db -f schema.sql
   ```
3. Install dependencies Node.js:
   ```bash
   npm install
   ```
4. Jalankan server:
   ```bash
   npm start
   ```
5. Buka `http://localhost:3000` di browser Anda.
