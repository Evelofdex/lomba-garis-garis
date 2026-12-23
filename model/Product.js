const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define(
    'Product',
    {
      id: {
        type: DataTypes.STRING(50),
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      price: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tone: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      image: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      badge: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      illustration: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
    },
    {
      tableName: 'products',
      timestamps: false,
    }
  );
};
