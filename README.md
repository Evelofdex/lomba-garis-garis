# C'Sweet - Taiwanese Dessert Web App & Backend

Struktur project:
- `index.html`: Halaman utama frontend
- `style.css`: Styling & animasi (Tailwind CSS + custom design)
- `view.js`: Logika interaktif frontend (Menu, Keranjang, Pilih Kuah, Checkout, QRIS Midtrans)
- `server.js`: Backend Node.js (Express)
- `routes/`: Endpoint API (`catalog.js`, `orders.js`)
- `model/`: Model Sequelize PostgreSQL (`Product.js`, `Kuah.js`, `index.js`)
- `package.json`: Konfigurasi dependencies Node.js

## Cara Menjalankan:
1. Install dependencies Node.js:
   ```bash
   npm install
   ```
2. Salin `.env-example` ke `.env`, lalu isi:
   - `DATABASE_URL` (dari Supabase/cloud PostgreSQL) **atau** `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` (untuk PostgreSQL lokal)
   - `MIDTRANS_SERVER_KEY` (dari Midtrans Dashboard → Settings → Access Keys)
3. Jalankan server:
   ```bash
   node --env-file=.env server.js
   ```
4. Buka `http://localhost:3000` di browser Anda.
