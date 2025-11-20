const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Recipe = sequelize.define('Recipe', {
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
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  servings: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 1,
    comment: 'Number of servings this recipe makes'
  },
  prepTime: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Preparation time in minutes'
  },
  instructions: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  // Auto-calculated fields
  totalCost: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated total cost from ingredients'
  },
  costPerServing: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated cost per serving'
  },
  totalCalories: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated total calories'
  },
  caloriesPerServing: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated calories per serving'
  },
  totalProtein: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated total protein in grams'
  },
  proteinPerServing: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated protein per serving in grams'
  },
  totalCarbs: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated total carbs in grams'
  },
  carbsPerServing: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated carbs per serving in grams'
  },
  totalFat: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated total fat in grams'
  },
  fatPerServing: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated fat per serving in grams'
  },
  totalFiber: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated total fiber in grams'
  },
  fiberPerServing: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Auto-calculated fiber per serving in grams'
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Recipe category (e.g., breakfast, lunch, beverage, dessert)'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

module.exports = Recipe;
