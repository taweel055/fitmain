const { MenuItem, Recipe } = require('../models');

// Get all menu items
exports.getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.findAll({
      include: [{
        model: Recipe,
        as: 'recipe',
        attributes: ['name', 'costPerServing', 'caloriesPerServing', 'proteinPerServing', 'carbsPerServing', 'fatPerServing', 'fiberPerServing']
      }],
      order: [['category', 'ASC'], ['name', 'ASC']]
    });
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
};

// Get menu items by category
exports.getMenuItemsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const menuItems = await MenuItem.findAll({
      where: { category },
      include: [{
        model: Recipe,
        as: 'recipe'
      }],
      order: [['name', 'ASC']]
    });
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items by category:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
};

// Get single menu item
exports.getMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findByPk(req.params.id, {
      include: [{
        model: Recipe,
        as: 'recipe'
      }]
    });

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(menuItem);
  } catch (error) {
    console.error('Error fetching menu item:', error);
    res.status(500).json({ error: 'Failed to fetch menu item' });
  }
};

// Create new menu item
exports.createMenuItem = async (req, res) => {
  try {
    const menuItemData = { ...req.body };

    // If linked to a recipe, sync cost and nutritional data
    if (menuItemData.recipeId) {
      const recipe = await Recipe.findByPk(menuItemData.recipeId);
      if (recipe) {
        menuItemData.costPrice = recipe.costPerServing;
        menuItemData.calories = recipe.caloriesPerServing;
        menuItemData.protein = recipe.proteinPerServing;
        menuItemData.carbs = recipe.carbsPerServing;
        menuItemData.fat = recipe.fatPerServing;
        menuItemData.fiber = recipe.fiberPerServing;
      }
    }

    // Calculate profit margin if sale price is provided
    if (menuItemData.salePrice && menuItemData.costPrice) {
      const profit = menuItemData.salePrice - menuItemData.costPrice;
      menuItemData.profitMargin = ((profit / menuItemData.salePrice) * 100).toFixed(2);
    }

    const menuItem = await MenuItem.create(menuItemData);

    // Fetch complete menu item with recipe
    const completeMenuItem = await MenuItem.findByPk(menuItem.id, {
      include: [{
        model: Recipe,
        as: 'recipe'
      }]
    });

    res.status(201).json(completeMenuItem);
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ error: 'Failed to create menu item' });
  }
};

// Update menu item
exports.updateMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findByPk(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    const updateData = { ...req.body };

    // If recipe changed or syncing with recipe
    if (updateData.recipeId) {
      const recipe = await Recipe.findByPk(updateData.recipeId);
      if (recipe) {
        updateData.costPrice = recipe.costPerServing;
        updateData.calories = recipe.caloriesPerServing;
        updateData.protein = recipe.proteinPerServing;
        updateData.carbs = recipe.carbsPerServing;
        updateData.fat = recipe.fatPerServing;
        updateData.fiber = recipe.fiberPerServing;
      }
    }

    // Recalculate profit margin if prices changed
    const salePrice = updateData.salePrice || menuItem.salePrice;
    const costPrice = updateData.costPrice || menuItem.costPrice;
    if (salePrice && costPrice) {
      const profit = salePrice - costPrice;
      updateData.profitMargin = ((profit / salePrice) * 100).toFixed(2);
    }

    await menuItem.update(updateData);

    const updatedMenuItem = await MenuItem.findByPk(menuItem.id, {
      include: [{
        model: Recipe,
        as: 'recipe'
      }]
    });

    res.json(updatedMenuItem);
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ error: 'Failed to update menu item' });
  }
};

// Delete menu item
exports.deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findByPk(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    await menuItem.destroy();
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
};

// Sync menu item with recipe (update cost and macros from recipe)
exports.syncWithRecipe = async (req, res) => {
  try {
    const menuItem = await MenuItem.findByPk(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    if (!menuItem.recipeId) {
      return res.status(400).json({ error: 'Menu item is not linked to a recipe' });
    }

    const recipe = await Recipe.findByPk(menuItem.recipeId);
    if (!recipe) {
      return res.status(404).json({ error: 'Linked recipe not found' });
    }

    const costPrice = recipe.costPerServing;
    const profit = menuItem.salePrice - costPrice;
    const profitMargin = ((profit / menuItem.salePrice) * 100).toFixed(2);

    await menuItem.update({
      costPrice,
      profitMargin,
      calories: recipe.caloriesPerServing,
      protein: recipe.proteinPerServing,
      carbs: recipe.carbsPerServing,
      fat: recipe.fatPerServing,
      fiber: recipe.fiberPerServing
    });

    const updatedMenuItem = await MenuItem.findByPk(menuItem.id, {
      include: [{
        model: Recipe,
        as: 'recipe'
      }]
    });

    res.json(updatedMenuItem);
  } catch (error) {
    console.error('Error syncing menu item with recipe:', error);
    res.status(500).json({ error: 'Failed to sync menu item with recipe' });
  }
};
