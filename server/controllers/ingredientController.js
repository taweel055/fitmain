const { Ingredient, sequelize } = require('../models');

// Get all ingredients
exports.getAllIngredients = async (req, res) => {
  try {
    const ingredients = await Ingredient.findAll({
      order: [['name', 'ASC']]
    });
    res.json(ingredients);
  } catch (error) {
    console.error('Error fetching ingredients:', error);
    res.status(500).json({ error: 'Failed to fetch ingredients' });
  }
};

// Get single ingredient
exports.getIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.findByPk(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ error: 'Ingredient not found' });
    }
    res.json(ingredient);
  } catch (error) {
    console.error('Error fetching ingredient:', error);
    res.status(500).json({ error: 'Failed to fetch ingredient' });
  }
};

// Create new ingredient
exports.createIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.create(req.body);
    res.status(201).json(ingredient);
  } catch (error) {
    console.error('Error creating ingredient:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Ingredient with this name already exists' });
    }
    res.status(500).json({ error: 'Failed to create ingredient' });
  }
};

// Update ingredient
exports.updateIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.findByPk(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ error: 'Ingredient not found' });
    }
    await ingredient.update(req.body);
    res.json(ingredient);
  } catch (error) {
    console.error('Error updating ingredient:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Ingredient with this name already exists' });
    }
    res.status(500).json({ error: 'Failed to update ingredient' });
  }
};

// Delete ingredient
exports.deleteIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.findByPk(req.params.id);
    if (!ingredient) {
      return res.status(404).json({ error: 'Ingredient not found' });
    }
    await ingredient.destroy();
    res.json({ message: 'Ingredient deleted successfully' });
  } catch (error) {
    console.error('Error deleting ingredient:', error);
    res.status(500).json({ error: 'Failed to delete ingredient' });
  }
};

// Get low stock ingredients
exports.getLowStockIngredients = async (req, res) => {
  try {
    const { Op } = require('sequelize');
    const ingredients = await Ingredient.findAll({
      where: sequelize.where(
        sequelize.col('currentStock'),
        { [Op.lte]: sequelize.col('minStock') }
      ),
      order: [['currentStock', 'ASC']]
    });
    res.json(ingredients);
  } catch (error) {
    console.error('Error fetching low stock ingredients:', error);
    res.status(500).json({ error: 'Failed to fetch low stock ingredients' });
  }
};
