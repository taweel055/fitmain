const sequelize = require('../config/database');
const Ingredient = require('./Ingredient');
const Recipe = require('./Recipe');
const RecipeIngredient = require('./RecipeIngredient');
const MenuItem = require('./MenuItem');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// Define relationships

// Recipe <-> Ingredient (Many-to-Many through RecipeIngredient)
Recipe.belongsToMany(Ingredient, {
  through: RecipeIngredient,
  foreignKey: 'recipeId',
  as: 'ingredients'
});

Ingredient.belongsToMany(Recipe, {
  through: RecipeIngredient,
  foreignKey: 'ingredientId',
  as: 'recipes'
});

// Direct associations for easier querying
Recipe.hasMany(RecipeIngredient, { foreignKey: 'recipeId', as: 'recipeIngredients' });
RecipeIngredient.belongsTo(Recipe, { foreignKey: 'recipeId' });
RecipeIngredient.belongsTo(Ingredient, { foreignKey: 'ingredientId' });
Ingredient.hasMany(RecipeIngredient, { foreignKey: 'ingredientId' });

// MenuItem -> Recipe (One-to-One/Many-to-One)
MenuItem.belongsTo(Recipe, { foreignKey: 'recipeId', as: 'recipe' });
Recipe.hasMany(MenuItem, { foreignKey: 'recipeId', as: 'menuItems' });

// Order <-> MenuItem (Many-to-Many through OrderItem)
Order.belongsToMany(MenuItem, {
  through: OrderItem,
  foreignKey: 'orderId',
  as: 'items'
});

MenuItem.belongsToMany(Order, {
  through: OrderItem,
  foreignKey: 'menuItemId',
  as: 'orders'
});

// Direct associations for OrderItems
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'orderItems' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });
OrderItem.belongsTo(MenuItem, { foreignKey: 'menuItemId', as: 'menuItem' });
MenuItem.hasMany(OrderItem, { foreignKey: 'menuItemId' });

module.exports = {
  sequelize,
  Ingredient,
  Recipe,
  RecipeIngredient,
  MenuItem,
  Order,
  OrderItem
};
