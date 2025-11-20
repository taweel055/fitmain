const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ingredient = sequelize.define('Ingredient', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  unit: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Unit of measurement (g, ml, kg, l, piece, etc.)'
  },
  costPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
    comment: 'Cost per unit in currency'
  },
  // Nutritional information per unit
  caloriesPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Calories per unit'
  },
  proteinPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Protein in grams per unit'
  },
  carbsPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Carbohydrates in grams per unit'
  },
  fatPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Fat in grams per unit'
  },
  fiberPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Fiber in grams per unit'
  },
  currentStock: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Current stock quantity'
  },
  minStock: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Minimum stock level for alerts'
  },
  supplier: {
    type: DataTypes.STRING,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
});

module.exports = Ingredient;
