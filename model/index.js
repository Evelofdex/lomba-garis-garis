const { Sequelize } = require('sequelize');
const defineProduct = require('./Product');
const defineKuah = require('./Kuah');

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    })
  : new Sequelize(
      process.env.DB_NAME || 'csweet_db',
      process.env.DB_USER || 'postgres',
      process.env.DB_PASS || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        dialect: 'postgres',
        logging: false,
      }
    );

const Product = defineProduct(sequelize);
const Kuah = defineKuah(sequelize);

async function initDatabase() {
  await sequelize.authenticate();
  await sequelize.sync();

  const productCount = await Product.count();
  if (productCount === 0) {
    await Product.bulkCreate([
      {
        id: 'signature',
        name: "C'Sweet Signature C'Sweet Bowl",
        description: "C'Sweet ubi & taro, dua jelly, boba karamel, kacang merah, dan kuah susu lembut.",
        price: 12000,
        tone: 'apricot',
        image: 'images/signature.jpeg',
        illustration: 'signature',
      },
      {
        id: 'signature_and_topping',
        name: "C'Sweet bowl & Nata de coco",
        description: "C'Sweet signature Extra dengan tambahan topping nata de coco yang kenyal dan enak.",
        price: 14000,
        tone: 'lilac',
        image: 'images/signature_and_topping.jpeg',
        illustration: 'signature_and_topping',
      },
    ]);
  }

  const kuahCount = await Kuah.count();
  if (kuahCount === 0) {
    await Kuah.bulkCreate([
      {
        id: 'dingin',
        name: 'Kuah susu dingin',
        tag: 'Segar · Dingin',
        tone: 'cold',
        icon: 'icons/product_choice_card/frozen-light-blue.svg',
      },
      {
        id: 'hangat',
        name: 'Kuah susu hangat',
        tag: 'Lembut · Hangat',
        tone: 'warm',
        icon: 'icons/product_choice_card/hot-light-red.svg',
      },
    ]);
  }

  return { sequelize, Product, Kuah };
}

module.exports = {
  sequelize,
  Product,
  Kuah,
  initDatabase,
};
