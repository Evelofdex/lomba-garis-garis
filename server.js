const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDatabase } = require('./model');
const createCatalogRouter = require('./routes/catalog');
const createOrdersRouter = require('./routes/orders');

const app = express();
const port = process.env.PORT || 10000;
let dbReady = false;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.use('/api', createCatalogRouter(() => dbReady));
app.use('/api', createOrdersRouter(() => dbReady));

initDatabase()
  .then(() => {
    dbReady = true;
    console.log('PostgreSQL connected & models synced (products, kuah).');
  })
  .catch((err) => {
    console.warn('PostgreSQL unavailable:', err.message);
  })
  .finally(() => {
    app.listen(port, () => {
      console.log(`C'Sweet server running on http://localhost:${port}`);
    });
  });
