const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MenuItem = sequelize.define('MenuItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  recipeId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Recipes',
      key: 'id'
    },
    comment: 'Optional: Link to recipe for cost/macro calculation'
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Menu category (Coffee, Tea, Food, Dessert, etc.)'
  },
  salePrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    comment: 'Sale price to customer'
  },
  costPrice: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Cost price (from recipe or manual entry)'
  },
  profitMargin: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated profit margin percentage'
  },
  taxRate: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,
    comment: 'Tax rate percentage'
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  imageUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  // Nutritional info (from recipe or manual)
  calories: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  protein: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  carbs: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  fat: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  fiber: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  }
});

module.exports = MenuItem;
