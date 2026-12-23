const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define(
    'Kuah',
    {
      id: {
        type: DataTypes.STRING(50),
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
      tag: {
        type: DataTypes.STRING(60),
        allowNull: false,
      },
      tone: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      icon: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      tableName: 'kuah',
      timestamps: false,
    }
  );
};
