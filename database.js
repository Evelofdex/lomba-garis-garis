const { Sequelize, DataTypes } = require('sequelize');
const mysql = require('mysql2/promise');

async function initDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ''
  });
  
  await connection.query('CREATE DATABASE IF NOT EXISTS csweet_db;');
  await connection.end();

  const sequelize = new Sequelize('csweet_db', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
  });

  const Product = sequelize.define('Product', {
    id: { type: DataTypes.STRING, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    tone: { type: DataTypes.STRING, allowNull: false },
    image: { type: DataTypes.STRING, allowNull: false },
    badge: { type: DataTypes.STRING },
    illustration: { type: DataTypes.STRING, allowNull: false },
  }, { tableName: 'products', timestamps: false });

  const Topping = sequelize.define('Topping', {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
  }, { tableName: 'toppings', timestamps: false });

  const Order = sequelize.define('Order', {
    order_code: { type: DataTypes.STRING, allowNull: false, unique: true },
    customer_name: { type: DataTypes.STRING, allowNull: false },
    whatsapp: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.TEXT, allowNull: false },
    total: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: 'confirmed' },
  }, { tableName: 'orders', timestamps: true, createdAt: 'created_at', updatedAt: false });

  const OrderItem = sequelize.define('OrderItem', {
    product_name: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    toppings: { type: DataTypes.TEXT },
  }, { tableName: 'order_items', timestamps: false });

  Order.hasMany(OrderItem, { foreignKey: 'order_id', onDelete: 'CASCADE' });
  OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

  await sequelize.sync();

  const productCount = await Product.count();
  if (productCount === 0) {
    await Product.bulkCreate([
      {
        id: 'signature',
        name: "C'Sweet Signature C'Sweet Bowl",
        description: 'C\'Sweet ubi & taro, dua jelly, boba karamel, red bean, dan kuah susu creamy.',
        price: 38000,
        tone: 'apricot',
        image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&auto=format&fit=crop&q=60',
        badge: 'ONLINE ONLY',
        illustration: 'signature',
      },
      {
        id: 'taro',
        name: 'Taro & Velvet Milk Bowl',
        description: 'Ekstra C\'Sweet taro, jelly taro, red bean, dan velvet milk yang lembut.',
        price: 35000,
        tone: 'lilac',
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60',
        illustration: 'taro',
      },
      {
        id: 'custom',
        name: 'Build Your Own Bowl',
        description: 'Susun sendiri: pilih base susu, dua jenis C\'Sweet, dan tiga topping favoritmu.',
        price: 40000,
        tone: 'cream',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=60',
        illustration: 'custom',
      },
    ]);
  }

  const toppingCount = await Topping.count();
  if (toppingCount === 0) {
    await Topping.bulkCreate([
      { name: 'Jelly Taro' },
      { name: 'Jelly Chrysanthemum' },
      { name: 'Boba Karamel' },
      { name: 'Kacang Merah' },
      { name: 'Buah Longan' },
      { name: 'Cincau Hitam' },
    ]);
  }

  return { sequelize, Product, Topping, Order, OrderItem };
}

module.exports = { initDatabase };
