const { Recipe, RecipeIngredient, Ingredient } = require('../models');

// Helper function to calculate recipe totals from ingredients
async function calculateRecipeTotals(recipeId) {
  const recipeIngredients = await RecipeIngredient.findAll({
    where: { recipeId },
    include: [{
      model: Ingredient,
      attributes: ['costPerUnit', 'caloriesPerUnit', 'proteinPerUnit', 'carbsPerUnit', 'fatPerUnit', 'fiberPerUnit']
    }]
  });

  let totalCost = 0;
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  let totalFiber = 0;

  recipeIngredients.forEach(ri => {
    const ingredient = ri.Ingredient;
    const quantity = parseFloat(ri.quantity);

    totalCost += parseFloat(ingredient.costPerUnit) * quantity;
    totalCalories += parseFloat(ingredient.caloriesPerUnit) * quantity;
    totalProtein += parseFloat(ingredient.proteinPerUnit) * quantity;
    totalCarbs += parseFloat(ingredient.carbsPerUnit) * quantity;
    totalFat += parseFloat(ingredient.fatPerUnit) * quantity;
    totalFiber += parseFloat(ingredient.fiberPerUnit) * quantity;
  });

  return {
    totalCost: totalCost.toFixed(2),
    totalCalories: totalCalories.toFixed(2),
    totalProtein: totalProtein.toFixed(2),
    totalCarbs: totalCarbs.toFixed(2),
    totalFat: totalFat.toFixed(2),
    totalFiber: totalFiber.toFixed(2)
  };
}

// Get all recipes
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.findAll({
      include: [{
        model: RecipeIngredient,
        as: 'recipeIngredients',
        include: [{
          model: Ingredient,
          attributes: ['id', 'name', 'unit']
        }]
      }],
      order: [['name', 'ASC']]
    });
    res.json(recipes);
  } catch (error) {
    console.error('Error fetching recipes:', error);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
};

// Get single recipe
exports.getRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByPk(req.params.id, {
      include: [{
        model: RecipeIngredient,
        as: 'recipeIngredients',
        include: [{
          model: Ingredient
        }]
      }]
    });

    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    res.json(recipe);
  } catch (error) {
    console.error('Error fetching recipe:', error);
    res.status(500).json({ error: 'Failed to fetch recipe' });
  }
};

// Create new recipe
exports.createRecipe = async (req, res) => {
  try {
    const { name, description, servings, prepTime, instructions, category, ingredients } = req.body;

    // Create recipe
    const recipe = await Recipe.create({
      name,
      description,
      servings: servings || 1,
      prepTime,
      instructions,
      category
    });

    // Add ingredients if provided
    if (ingredients && ingredients.length > 0) {
      for (const ing of ingredients) {
        await RecipeIngredient.create({
          recipeId: recipe.id,
          ingredientId: ing.ingredientId,
          quantity: ing.quantity,
          notes: ing.notes
        });
      }

      // Calculate totals
      const totals = await calculateRecipeTotals(recipe.id);
      const servings = parseFloat(recipe.servings);

      // Update recipe with calculated values
      await recipe.update({
        totalCost: totals.totalCost,
        costPerServing: (totals.totalCost / servings).toFixed(2),
        totalCalories: totals.totalCalories,
        caloriesPerServing: (totals.totalCalories / servings).toFixed(2),
        totalProtein: totals.totalProtein,
        proteinPerServing: (totals.totalProtein / servings).toFixed(2),
        totalCarbs: totals.totalCarbs,
        carbsPerServing: (totals.totalCarbs / servings).toFixed(2),
        totalFat: totals.totalFat,
        fatPerServing: (totals.totalFat / servings).toFixed(2),
        totalFiber: totals.totalFiber,
        fiberPerServing: (totals.totalFiber / servings).toFixed(2)
      });
    }

    // Fetch complete recipe with ingredients
    const completeRecipe = await Recipe.findByPk(recipe.id, {
      include: [{
        model: RecipeIngredient,
        as: 'recipeIngredients',
        include: [{ model: Ingredient }]
      }]
    });

    res.status(201).json(completeRecipe);
  } catch (error) {
    console.error('Error creating recipe:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Recipe with this name already exists' });
    }
    res.status(500).json({ error: 'Failed to create recipe' });
  }
};

// Update recipe
exports.updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByPk(req.params.id);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    const { name, description, servings, prepTime, instructions, category, ingredients } = req.body;

    // Update basic recipe info
    await recipe.update({
      name,
      description,
      servings,
      prepTime,
      instructions,
      category
    });

    // Update ingredients if provided
    if (ingredients) {
      // Delete existing ingredients
      await RecipeIngredient.destroy({ where: { recipeId: recipe.id } });

      // Add new ingredients
      for (const ing of ingredients) {
        await RecipeIngredient.create({
          recipeId: recipe.id,
          ingredientId: ing.ingredientId,
          quantity: ing.quantity,
          notes: ing.notes
        });
      }

      // Recalculate totals
      const totals = await calculateRecipeTotals(recipe.id);
      const servingsCount = parseFloat(servings) || parseFloat(recipe.servings);

      await recipe.update({
        totalCost: totals.totalCost,
        costPerServing: (totals.totalCost / servingsCount).toFixed(2),
        totalCalories: totals.totalCalories,
        caloriesPerServing: (totals.totalCalories / servingsCount).toFixed(2),
        totalProtein: totals.totalProtein,
        proteinPerServing: (totals.totalProtein / servingsCount).toFixed(2),
        totalCarbs: totals.totalCarbs,
        carbsPerServing: (totals.totalCarbs / servingsCount).toFixed(2),
        totalFat: totals.totalFat,
        fatPerServing: (totals.totalFat / servingsCount).toFixed(2),
        totalFiber: totals.totalFiber,
        fiberPerServing: (totals.totalFiber / servingsCount).toFixed(2)
      });
    }

    // Fetch updated recipe
    const updatedRecipe = await Recipe.findByPk(recipe.id, {
      include: [{
        model: RecipeIngredient,
        as: 'recipeIngredients',
        include: [{ model: Ingredient }]
      }]
    });

    res.json(updatedRecipe);
  } catch (error) {
    console.error('Error updating recipe:', error);
    res.status(500).json({ error: 'Failed to update recipe' });
  }
};

// Delete recipe
exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByPk(req.params.id);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    // Delete associated ingredients
    await RecipeIngredient.destroy({ where: { recipeId: recipe.id } });

    await recipe.destroy();
    res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    console.error('Error deleting recipe:', error);
    res.status(500).json({ error: 'Failed to delete recipe' });
  }
};

// Recalculate recipe costs and macros
exports.recalculateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByPk(req.params.id);
    if (!recipe) {
      return res.status(404).json({ error: 'Recipe not found' });
    }

    const totals = await calculateRecipeTotals(recipe.id);
    const servings = parseFloat(recipe.servings);

    await recipe.update({
      totalCost: totals.totalCost,
      costPerServing: (totals.totalCost / servings).toFixed(2),
      totalCalories: totals.totalCalories,
      caloriesPerServing: (totals.totalCalories / servings).toFixed(2),
      totalProtein: totals.totalProtein,
      proteinPerServing: (totals.totalProtein / servings).toFixed(2),
      totalCarbs: totals.totalCarbs,
      carbsPerServing: (totals.totalCarbs / servings).toFixed(2),
      totalFat: totals.totalFat,
      fatPerServing: (totals.totalFat / servings).toFixed(2),
      totalFiber: totals.totalFiber,
      fiberPerServing: (totals.totalFiber / servings).toFixed(2)
    });

    const updatedRecipe = await Recipe.findByPk(recipe.id, {
      include: [{
        model: RecipeIngredient,
        as: 'recipeIngredients',
        include: [{ model: Ingredient }]
      }]
    });

    res.json(updatedRecipe);
  } catch (error) {
    console.error('Error recalculating recipe:', error);
    res.status(500).json({ error: 'Failed to recalculate recipe' });
  }
};
