const express = require('express');
const cors = require('cors');
const path = require('path');
const { Product, Kuah, initDatabase } = require('./model');

const app = express();
const port = process.env.PORT || 3000;
const orders = [];
let dbReady = false;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Get all products
app.get('/api/products', async (req, res) => {
  if (!dbReady) return res.status(503).json({ error: 'Database belum siap' });
  try {
    const rows = await Product.findAll();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data produk' });
  }
});

// Get all kuah options
app.get('/api/kuah', async (req, res) => {
  if (!dbReady) return res.status(503).json({ error: 'Database belum siap' });
  try {
    const rows = await Kuah.findAll();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data kuah' });
  }
});

// Get all orders (in-memory)
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Create order
app.post('/api/orders', (req, res) => {
  const { customer_name, whatsapp, address, items, total } = req.body;

  if (!customer_name || !whatsapp || !address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Data pesanan tidak lengkap' });
  }

  const orderCode = 'CS' + Math.floor(1000 + Math.random() * 9000);
  const newOrder = {
    id: orders.length + 1,
    order_code: orderCode,
    customer_name,
    whatsapp,
    address,
    items: items.map(item => ({
      product_id: item.id,
      product_name: item.name,
      price: item.price,
      broth: item.broth || null,
    })),
    total,
    status: 'confirmed',
    created_at: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.json({ success: true, orderCode, message: 'Pesanan berhasil dibuat' });
});

initDatabase()
  .then(() => {
    dbReady = true;
    console.log('PostgreSQL connected & models synced (products, kuah).');
  })
  .catch((err) => {
    console.warn('PostgreSQL unavailable, using fallback data:', err.message);
  })
  .finally(() => {
    app.listen(port, () => {
      console.log(`C'Sweet server running on http://localhost:${port}`);
    });
  });
