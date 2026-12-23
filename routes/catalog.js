const express = require('express');
const { Product, Kuah } = require('../model');

module.exports = function createCatalogRouter(isDbReady) {
  const router = express.Router();

  router.get('/products', async (req, res) => {
    if (!isDbReady()) {
      return res.status(503).json({ error: 'Database belum siap' });
    }
    try {
      const rows = await Product.findAll();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: 'Gagal mengambil data produk' });
    }
  });

  router.get('/kuah', async (req, res) => {
    if (!isDbReady()) {
      return res.status(503).json({ error: 'Database belum siap' });
    }
    try {
      const rows = await Kuah.findAll();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: 'Gagal mengambil data kuah' });
    }
  });

  return router;
};
