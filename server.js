const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDatabase } = require('./database');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

let dbModels = {};

async function startServer() {
  try {
    dbModels = await initDatabase();
    console.log('Database connected & synced successfully!');

    // Get all products
    app.get('/api/products', async (req, res) => {
      try {
        const products = await dbModels.Product.findAll();
        res.json(products);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
      }
    });

    // Get all available toppings
    app.get('/api/toppings', async (req, res) => {
      try {
        const toppings = await dbModels.Topping.findAll();
        res.json(toppings.map(t => t.name));
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
      }
    });

    // Create order
    app.post('/api/orders', async (req, res) => {
      const { customer_name, whatsapp, address, items, total } = req.body;
      const t = await dbModels.sequelize.transaction();

      try {
        const orderCode = 'CS' + Math.floor(1000 + Math.random() * 9000);

        const order = await dbModels.Order.create({
          order_code: orderCode,
          customer_name,
          whatsapp,
          address,
          total,
          status: 'confirmed',
        }, { transaction: t });

        for (const item of items) {
          const toppingsStr = item.toppings ? item.toppings.join(' · ') : null;
          await dbModels.OrderItem.create({
            order_id: order.id,
            product_id: item.id,
            product_name: item.name,
            price: item.price,
            toppings: toppingsStr,
          }, { transaction: t });
        }

        await t.commit();
        res.json({ success: true, orderCode, message: 'Pesanan berhasil dibuat' });
      } catch (err) {
        await t.rollback();
        console.error(err);
        res.status(500).json({ error: 'Failed to create order' });
      }
    });

    app.listen(port, () => {
      console.log(`C'Sweet server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
}

startServer();
