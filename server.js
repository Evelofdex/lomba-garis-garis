const express = require('express');
const cors = require('cors');
const path = require('path');
const {
  imageAssets,
  products,
  toppingOptions,
  customBowlOptions,
  orders,
} = require('./dummyData');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get all available toppings
app.get('/api/toppings', (req, res) => {
  res.json(toppingOptions);
});

// Get custom bowl options (base & QQ ball)
app.get('/api/custom-options', (req, res) => {
  res.json(customBowlOptions);
});

// Get image asset links
app.get('/api/images', (req, res) => {
  res.json(imageAssets);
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
      toppings: item.toppings ? item.toppings.join(' · ') : null,
    })),
    total,
    status: 'confirmed',
    created_at: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.json({ success: true, orderCode, message: 'Pesanan berhasil dibuat' });
});

app.listen(port, () => {
  console.log(`C'Sweet server running on http://localhost:${port}`);
});
