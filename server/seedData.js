const {
  Ingredient,
  Recipe,
  RecipeIngredient,
  MenuItem,
  sequelize
} = require('./models');

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Clear existing data
    await sequelize.sync({ force: true });
    console.log('Database cleared');

    // ========== INGREDIENTS ==========
    console.log('Creating ingredients...');

    // Protein Powders
    const wheyProtein = await Ingredient.create({
      name: 'Whey Protein Powder',
      unit: 'g',
      costPerUnit: 0.08,
      caloriesPerUnit: 4.0,
      proteinPerUnit: 0.8,
      carbsPerUnit: 0.1,
      fatPerUnit: 0.05,
      fiberPerUnit: 0,
      currentStock: 5000,
      minStock: 1000,
      supplier: 'Bulk Supplements',
      notes: 'Vanilla flavored whey protein'
    });

    const caseinProtein = await Ingredient.create({
      name: 'Casein Protein Powder',
      unit: 'g',
      costPerUnit: 0.10,
      caloriesPerUnit: 3.8,
      proteinPerUnit: 0.85,
      carbsPerUnit: 0.08,
      fatPerUnit: 0.02,
      fiberPerUnit: 0,
      currentStock: 3000,
      minStock: 800,
      supplier: 'Bulk Supplements',
      notes: 'Slow-digesting protein'
    });

    // Dairy
    const greekYogurt = await Ingredient.create({
      name: 'Greek Yogurt',
      unit: 'g',
      costPerUnit: 0.01,
      caloriesPerUnit: 0.59,
      proteinPerUnit: 0.10,
      carbsPerUnit: 0.037,
      fatPerUnit: 0.004,
      fiberPerUnit: 0,
      currentStock: 10000,
      minStock: 2000,
      supplier: 'Local Dairy',
      notes: 'Low-fat Greek yogurt'
    });

    const creamCheese = await Ingredient.create({
      name: 'Cream Cheese',
      unit: 'g',
      costPerUnit: 0.015,
      caloriesPerUnit: 3.42,
      proteinPerUnit: 0.06,
      carbsPerUnit: 0.04,
      fatPerUnit: 0.34,
      fiberPerUnit: 0,
      currentStock: 5000,
      minStock: 1000,
      supplier: 'Local Dairy',
      notes: 'Light cream cheese'
    });

    const milk = await Ingredient.create({
      name: 'Skim Milk',
      unit: 'ml',
      costPerUnit: 0.005,
      caloriesPerUnit: 0.35,
      proteinPerUnit: 0.034,
      carbsPerUnit: 0.05,
      fatPerUnit: 0.001,
      fiberPerUnit: 0,
      currentStock: 20000,
      minStock: 5000,
      supplier: 'Local Dairy',
      notes: 'Fat-free milk'
    });

    const almondMilk = await Ingredient.create({
      name: 'Almond Milk',
      unit: 'ml',
      costPerUnit: 0.008,
      caloriesPerUnit: 0.17,
      proteinPerUnit: 0.004,
      carbsPerUnit: 0.007,
      fatPerUnit: 0.011,
      fiberPerUnit: 0.003,
      currentStock: 15000,
      minStock: 3000,
      supplier: 'Local Supplier',
      notes: 'Unsweetened almond milk'
    });

    // Fruits
    const banana = await Ingredient.create({
      name: 'Banana',
      unit: 'g',
      costPerUnit: 0.003,
      caloriesPerUnit: 0.89,
      proteinPerUnit: 0.011,
      carbsPerUnit: 0.23,
      fatPerUnit: 0.003,
      fiberPerUnit: 0.026,
      currentStock: 3000,
      minStock: 500,
      supplier: 'Fresh Produce',
      notes: 'Fresh bananas'
    });

    const strawberries = await Ingredient.create({
      name: 'Strawberries',
      unit: 'g',
      costPerUnit: 0.008,
      caloriesPerUnit: 0.32,
      proteinPerUnit: 0.007,
      carbsPerUnit: 0.077,
      fatPerUnit: 0.003,
      fiberPerUnit: 0.02,
      currentStock: 2000,
      minStock: 400,
      supplier: 'Fresh Produce',
      notes: 'Fresh strawberries'
    });

    const blueberries = await Ingredient.create({
      name: 'Blueberries',
      unit: 'g',
      costPerUnit: 0.012,
      caloriesPerUnit: 0.57,
      proteinPerUnit: 0.007,
      carbsPerUnit: 0.144,
      fatPerUnit: 0.003,
      fiberPerUnit: 0.024,
      currentStock: 2000,
      minStock: 400,
      supplier: 'Fresh Produce',
      notes: 'Fresh blueberries'
    });

    const mango = await Ingredient.create({
      name: 'Mango',
      unit: 'g',
      costPerUnit: 0.006,
      caloriesPerUnit: 0.60,
      proteinPerUnit: 0.008,
      carbsPerUnit: 0.15,
      fatPerUnit: 0.004,
      fiberPerUnit: 0.016,
      currentStock: 2000,
      minStock: 400,
      supplier: 'Fresh Produce',
      notes: 'Frozen mango chunks'
    });

    // Nut Butters & Extras
    const peanutButter = await Ingredient.create({
      name: 'Peanut Butter',
      unit: 'g',
      costPerUnit: 0.01,
      caloriesPerUnit: 5.88,
      proteinPerUnit: 0.25,
      carbsPerUnit: 0.20,
      fatPerUnit: 0.50,
      fiberPerUnit: 0.06,
      currentStock: 2000,
      minStock: 500,
      supplier: 'Bulk Foods',
      notes: 'Natural peanut butter'
    });

    const almondButter = await Ingredient.create({
      name: 'Almond Butter',
      unit: 'g',
      costPerUnit: 0.015,
      caloriesPerUnit: 6.14,
      proteinPerUnit: 0.21,
      carbsPerUnit: 0.19,
      fatPerUnit: 0.56,
      fiberPerUnit: 0.10,
      currentStock: 1500,
      minStock: 400,
      supplier: 'Bulk Foods',
      notes: 'Natural almond butter'
    });

    const honey = await Ingredient.create({
      name: 'Honey',
      unit: 'g',
      costPerUnit: 0.008,
      caloriesPerUnit: 3.04,
      proteinPerUnit: 0.003,
      carbsPerUnit: 0.824,
      fatPerUnit: 0,
      fiberPerUnit: 0.002,
      currentStock: 2000,
      minStock: 500,
      supplier: 'Local Supplier',
      notes: 'Raw honey'
    });

    const oats = await Ingredient.create({
      name: 'Rolled Oats',
      unit: 'g',
      costPerUnit: 0.003,
      caloriesPerUnit: 3.89,
      proteinPerUnit: 0.17,
      carbsPerUnit: 0.66,
      fatPerUnit: 0.07,
      fiberPerUnit: 0.11,
      currentStock: 5000,
      minStock: 1000,
      supplier: 'Bulk Foods',
      notes: 'Rolled oats'
    });

    const chia = await Ingredient.create({
      name: 'Chia Seeds',
      unit: 'g',
      costPerUnit: 0.02,
      caloriesPerUnit: 4.86,
      proteinPerUnit: 0.17,
      carbsPerUnit: 0.42,
      fatPerUnit: 0.31,
      fiberPerUnit: 0.34,
      currentStock: 1000,
      minStock: 200,
      supplier: 'Bulk Foods',
      notes: 'Chia seeds'
    });

    const cocoa = await Ingredient.create({
      name: 'Cocoa Powder',
      unit: 'g',
      costPerUnit: 0.04,
      caloriesPerUnit: 2.28,
      proteinPerUnit: 0.20,
      carbsPerUnit: 0.575,
      fatPerUnit: 0.14,
      fiberPerUnit: 0.33,
      currentStock: 1000,
      minStock: 200,
      supplier: 'Bulk Foods',
      notes: 'Unsweetened cocoa powder'
    });

    const stevia = await Ingredient.create({
      name: 'Stevia',
      unit: 'g',
      costPerUnit: 0.15,
      caloriesPerUnit: 0,
      proteinPerUnit: 0,
      carbsPerUnit: 0,
      fatPerUnit: 0,
      fiberPerUnit: 0,
      currentStock: 500,
      minStock: 100,
      supplier: 'Bulk Foods',
      notes: 'Natural sweetener'
    });

    const vanilla = await Ingredient.create({
      name: 'Vanilla Extract',
      unit: 'ml',
      costPerUnit: 0.20,
      caloriesPerUnit: 2.88,
      proteinPerUnit: 0.001,
      carbsPerUnit: 0.13,
      fatPerUnit: 0,
      fiberPerUnit: 0,
      currentStock: 500,
      minStock: 100,
      supplier: 'Bulk Foods',
      notes: 'Pure vanilla extract'
    });

    const ice = await Ingredient.create({
      name: 'Ice',
      unit: 'g',
      costPerUnit: 0.0005,
      caloriesPerUnit: 0,
      proteinPerUnit: 0,
      carbsPerUnit: 0,
      fatPerUnit: 0,
      fiberPerUnit: 0,
      currentStock: 50000,
      minStock: 10000,
      supplier: 'Internal',
      notes: 'Ice cubes'
    });

    console.log('✓ Created 20 ingredients');

    // ========== RECIPES ==========
    console.log('Creating recipes...');

    // 1. Classic Protein Shake
    const proteinShake = await Recipe.create({
      name: 'Classic Protein Shake',
      description: 'Simple and effective post-workout protein shake',
      servings: 1,
      prepTime: 2,
      instructions: 'Add all ingredients to blender. Blend until smooth. Serve immediately.',
      category: 'Protein Shake'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: proteinShake.id, ingredientId: wheyProtein.id, quantity: 30, notes: '1 scoop' },
      { recipeId: proteinShake.id, ingredientId: milk.id, quantity: 300, notes: '' },
      { recipeId: proteinShake.id, ingredientId: banana.id, quantity: 100, notes: '1 medium banana' },
      { recipeId: proteinShake.id, ingredientId: ice.id, quantity: 100, notes: '' }
    ]);

    // 2. Berry Protein Smoothie
    const berrySmoothie = await Recipe.create({
      name: 'Berry Blast Protein Smoothie',
      description: 'Antioxidant-rich berry smoothie packed with protein',
      servings: 1,
      prepTime: 3,
      instructions: 'Blend all ingredients until smooth. Add more milk if needed for consistency.',
      category: 'Protein Shake'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: berrySmoothie.id, ingredientId: wheyProtein.id, quantity: 30, notes: '1 scoop' },
      { recipeId: berrySmoothie.id, ingredientId: strawberries.id, quantity: 75, notes: '' },
      { recipeId: berrySmoothie.id, ingredientId: blueberries.id, quantity: 50, notes: '' },
      { recipeId: berrySmoothie.id, ingredientId: greekYogurt.id, quantity: 100, notes: '' },
      { recipeId: berrySmoothie.id, ingredientId: almondMilk.id, quantity: 250, notes: '' },
      { recipeId: berrySmoothie.id, ingredientId: ice.id, quantity: 100, notes: '' }
    ]);

    // 3. Chocolate Peanut Butter Shake
    const chocolatePBShake = await Recipe.create({
      name: 'Chocolate Peanut Butter Power Shake',
      description: 'Rich and creamy chocolate peanut butter protein shake',
      servings: 1,
      prepTime: 3,
      instructions: 'Blend all ingredients until creamy. Top with extra cocoa if desired.',
      category: 'Protein Shake'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: chocolatePBShake.id, ingredientId: wheyProtein.id, quantity: 30, notes: '1 scoop' },
      { recipeId: chocolatePBShake.id, ingredientId: peanutButter.id, quantity: 20, notes: '1 tbsp' },
      { recipeId: chocolatePBShake.id, ingredientId: cocoa.id, quantity: 10, notes: '' },
      { recipeId: chocolatePBShake.id, ingredientId: banana.id, quantity: 100, notes: '1 medium' },
      { recipeId: chocolatePBShake.id, ingredientId: milk.id, quantity: 300, notes: '' },
      { recipeId: chocolatePBShake.id, ingredientId: ice.id, quantity: 100, notes: '' }
    ]);

    // 4. Tropical Mango Protein Smoothie
    const mangoSmoothie = await Recipe.create({
      name: 'Tropical Mango Protein Smoothie',
      description: 'Refreshing tropical smoothie with mango and protein',
      servings: 1,
      prepTime: 2,
      instructions: 'Blend all ingredients until smooth and creamy.',
      category: 'Protein Shake'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: mangoSmoothie.id, ingredientId: wheyProtein.id, quantity: 30, notes: '1 scoop' },
      { recipeId: mangoSmoothie.id, ingredientId: mango.id, quantity: 150, notes: '' },
      { recipeId: mangoSmoothie.id, ingredientId: greekYogurt.id, quantity: 100, notes: '' },
      { recipeId: mangoSmoothie.id, ingredientId: almondMilk.id, quantity: 250, notes: '' },
      { recipeId: mangoSmoothie.id, ingredientId: ice.id, quantity: 100, notes: '' }
    ]);

    // 5. Protein Yogurt Bowl
    const proteinYogurt = await Recipe.create({
      name: 'High-Protein Yogurt Bowl',
      description: 'Creamy Greek yogurt boosted with protein powder',
      servings: 1,
      prepTime: 2,
      instructions: 'Mix protein powder into yogurt until smooth. Top with berries and optional toppings.',
      category: 'Protein Yogurt'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: proteinYogurt.id, ingredientId: greekYogurt.id, quantity: 250, notes: '' },
      { recipeId: proteinYogurt.id, ingredientId: wheyProtein.id, quantity: 20, notes: '' },
      { recipeId: proteinYogurt.id, ingredientId: blueberries.id, quantity: 50, notes: 'topping' },
      { recipeId: proteinYogurt.id, ingredientId: honey.id, quantity: 10, notes: 'drizzle' }
    ]);

    // 6. Strawberry Protein Yogurt
    const strawberryYogurt = await Recipe.create({
      name: 'Strawberry Protein Yogurt',
      description: 'Sweet strawberry protein-enhanced yogurt',
      servings: 1,
      prepTime: 2,
      instructions: 'Mix protein into yogurt. Mash half the strawberries and mix in, top with remaining berries.',
      category: 'Protein Yogurt'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: strawberryYogurt.id, ingredientId: greekYogurt.id, quantity: 250, notes: '' },
      { recipeId: strawberryYogurt.id, ingredientId: wheyProtein.id, quantity: 20, notes: '' },
      { recipeId: strawberryYogurt.id, ingredientId: strawberries.id, quantity: 100, notes: '' },
      { recipeId: strawberryYogurt.id, ingredientId: stevia.id, quantity: 1, notes: 'to taste' }
    ]);

    // 7. Protein Cheesecake Cup
    const cheesecakeCup = await Recipe.create({
      name: 'Protein Cheesecake Cup',
      description: 'Guilt-free protein cheesecake dessert',
      servings: 1,
      prepTime: 5,
      instructions: 'Mix cream cheese, yogurt, and protein until smooth. Layer with berries. Chill if time allows.',
      category: 'Protein Dessert'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: cheesecakeCup.id, ingredientId: creamCheese.id, quantity: 60, notes: 'softened' },
      { recipeId: cheesecakeCup.id, ingredientId: greekYogurt.id, quantity: 100, notes: '' },
      { recipeId: cheesecakeCup.id, ingredientId: wheyProtein.id, quantity: 20, notes: '' },
      { recipeId: cheesecakeCup.id, ingredientId: vanilla.id, quantity: 2, notes: '' },
      { recipeId: cheesecakeCup.id, ingredientId: stevia.id, quantity: 1, notes: 'to taste' },
      { recipeId: cheesecakeCup.id, ingredientId: strawberries.id, quantity: 50, notes: 'topping' }
    ]);

    // 8. Chocolate Protein Cheesecake
    const chocolateCheesecake = await Recipe.create({
      name: 'Chocolate Protein Cheesecake',
      description: 'Decadent chocolate protein cheesecake',
      servings: 1,
      prepTime: 5,
      instructions: 'Blend all ingredients except toppings until smooth and creamy. Top with berries.',
      category: 'Protein Dessert'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: chocolateCheesecake.id, ingredientId: creamCheese.id, quantity: 60, notes: '' },
      { recipeId: chocolateCheesecake.id, ingredientId: greekYogurt.id, quantity: 100, notes: '' },
      { recipeId: chocolateCheesecake.id, ingredientId: wheyProtein.id, quantity: 20, notes: '' },
      { recipeId: chocolateCheesecake.id, ingredientId: cocoa.id, quantity: 10, notes: '' },
      { recipeId: chocolateCheesecake.id, ingredientId: stevia.id, quantity: 1, notes: 'to taste' },
      { recipeId: chocolateCheesecake.id, ingredientId: vanilla.id, quantity: 2, notes: '' }
    ]);

    // 9. Overnight Protein Oats
    const overnightOats = await Recipe.create({
      name: 'Overnight Protein Oats',
      description: 'Prep-ahead protein-packed overnight oats',
      servings: 1,
      prepTime: 5,
      instructions: 'Mix all ingredients in a jar. Refrigerate overnight. Serve cold or warm.',
      category: 'Protein Meal'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: overnightOats.id, ingredientId: oats.id, quantity: 50, notes: '' },
      { recipeId: overnightOats.id, ingredientId: wheyProtein.id, quantity: 30, notes: '' },
      { recipeId: overnightOats.id, ingredientId: greekYogurt.id, quantity: 100, notes: '' },
      { recipeId: overnightOats.id, ingredientId: milk.id, quantity: 150, notes: '' },
      { recipeId: overnightOats.id, ingredientId: chia.id, quantity: 10, notes: '' },
      { recipeId: overnightOats.id, ingredientId: banana.id, quantity: 100, notes: 'sliced' },
      { recipeId: overnightOats.id, ingredientId: honey.id, quantity: 10, notes: '' }
    ]);

    // 10. Green Protein Power Smoothie
    const greenSmoothie = await Recipe.create({
      name: 'Almond Butter Protein Smoothie',
      description: 'Creamy almond butter protein smoothie',
      servings: 1,
      prepTime: 3,
      instructions: 'Blend all ingredients until smooth and creamy.',
      category: 'Protein Shake'
    });

    await RecipeIngredient.bulkCreate([
      { recipeId: greenSmoothie.id, ingredientId: wheyProtein.id, quantity: 30, notes: '' },
      { recipeId: greenSmoothie.id, ingredientId: almondButter.id, quantity: 20, notes: '' },
      { recipeId: greenSmoothie.id, ingredientId: banana.id, quantity: 100, notes: '' },
      { recipeId: greenSmoothie.id, ingredientId: almondMilk.id, quantity: 300, notes: '' },
      { recipeId: greenSmoothie.id, ingredientId: oats.id, quantity: 30, notes: '' },
      { recipeId: greenSmoothie.id, ingredientId: ice.id, quantity: 100, notes: '' }
    ]);

    console.log('✓ Created 10 recipes');

    // Calculate recipe totals
    console.log('Calculating recipe costs and macros...');
    const recipes = await Recipe.findAll();
    for (const recipe of recipes) {
      const recipeIngredients = await RecipeIngredient.findAll({
        where: { recipeId: recipe.id },
        include: [Ingredient]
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

      const servings = parseFloat(recipe.servings);
      await recipe.update({
        totalCost: totalCost.toFixed(2),
        costPerServing: (totalCost / servings).toFixed(2),
        totalCalories: totalCalories.toFixed(2),
        caloriesPerServing: (totalCalories / servings).toFixed(2),
        totalProtein: totalProtein.toFixed(2),
        proteinPerServing: (totalProtein / servings).toFixed(2),
        totalCarbs: totalCarbs.toFixed(2),
        carbsPerServing: (totalCarbs / servings).toFixed(2),
        totalFat: totalFat.toFixed(2),
        fatPerServing: (totalFat / servings).toFixed(2),
        totalFiber: totalFiber.toFixed(2),
        fiberPerServing: (totalFiber / servings).toFixed(2)
      });
    }

    console.log('✓ Calculated all recipe costs and macros');

    // ========== MENU ITEMS ==========
    console.log('Creating menu items...');

    // Get updated recipes with calculations
    const recipesList = await Recipe.findAll();

    const menuItems = [];

    // Protein Shakes
    for (const recipe of recipesList) {
      if (recipe.category === 'Protein Shake') {
        const costPrice = parseFloat(recipe.costPerServing);
        const salePrice = costPrice * 2.5; // 60% profit margin
        const profitMargin = ((salePrice - costPrice) / salePrice * 100).toFixed(2);

        menuItems.push({
          name: recipe.name,
          description: recipe.description,
          category: 'Protein Shakes',
          recipeId: recipe.id,
          salePrice: salePrice.toFixed(2),
          costPrice: costPrice.toFixed(2),
          profitMargin: profitMargin,
          taxRate: 0,
          calories: recipe.caloriesPerServing,
          protein: recipe.proteinPerServing,
          carbs: recipe.carbsPerServing,
          fat: recipe.fatPerServing,
          fiber: recipe.fiberPerServing,
          isAvailable: true
        });
      }
    }

    // Protein Yogurt
    for (const recipe of recipesList) {
      if (recipe.category === 'Protein Yogurt') {
        const costPrice = parseFloat(recipe.costPerServing);
        const salePrice = costPrice * 2.8; // Higher margin
        const profitMargin = ((salePrice - costPrice) / salePrice * 100).toFixed(2);

        menuItems.push({
          name: recipe.name,
          description: recipe.description,
          category: 'Protein Yogurt',
          recipeId: recipe.id,
          salePrice: salePrice.toFixed(2),
          costPrice: costPrice.toFixed(2),
          profitMargin: profitMargin,
          taxRate: 0,
          calories: recipe.caloriesPerServing,
          protein: recipe.proteinPerServing,
          carbs: recipe.carbsPerServing,
          fat: recipe.fatPerServing,
          fiber: recipe.fiberPerServing,
          isAvailable: true
        });
      }
    }

    // Protein Desserts
    for (const recipe of recipesList) {
      if (recipe.category === 'Protein Dessert') {
        const costPrice = parseFloat(recipe.costPerServing);
        const salePrice = costPrice * 3.0; // Highest margin for desserts
        const profitMargin = ((salePrice - costPrice) / salePrice * 100).toFixed(2);

        menuItems.push({
          name: recipe.name,
          description: recipe.description,
          category: 'Protein Desserts',
          recipeId: recipe.id,
          salePrice: salePrice.toFixed(2),
          costPrice: costPrice.toFixed(2),
          profitMargin: profitMargin,
          taxRate: 0,
          calories: recipe.caloriesPerServing,
          protein: recipe.proteinPerServing,
          carbs: recipe.carbsPerServing,
          fat: recipe.fatPerServing,
          fiber: recipe.fiberPerServing,
          isAvailable: true
        });
      }
    }

    // Protein Meals
    for (const recipe of recipesList) {
      if (recipe.category === 'Protein Meal') {
        const costPrice = parseFloat(recipe.costPerServing);
        const salePrice = costPrice * 2.5;
        const profitMargin = ((salePrice - costPrice) / salePrice * 100).toFixed(2);

        menuItems.push({
          name: recipe.name,
          description: recipe.description,
          category: 'Protein Meals',
          recipeId: recipe.id,
          salePrice: salePrice.toFixed(2),
          costPrice: costPrice.toFixed(2),
          profitMargin: profitMargin,
          taxRate: 0,
          calories: recipe.caloriesPerServing,
          protein: recipe.proteinPerServing,
          carbs: recipe.carbsPerServing,
          fat: recipe.fatPerServing,
          fiber: recipe.fiberPerServing,
          isAvailable: true
        });
      }
    }

    await MenuItem.bulkCreate(menuItems);

    console.log(`✓ Created ${menuItems.length} menu items`);

    console.log('\n========================================');
    console.log('✓ DATABASE SEEDING COMPLETED!');
    console.log('========================================\n');

    // Print summary
    const ingredientCount = await Ingredient.count();
    const recipeCount = await Recipe.count();
    const menuItemCount = await MenuItem.count();

    console.log('Summary:');
    console.log(`- ${ingredientCount} ingredients`);
    console.log(`- ${recipeCount} recipes`);
    console.log(`- ${menuItemCount} menu items`);
    console.log('\nYour gym POS system is ready to use!');
    console.log('Start the server with: npm run dev\n');

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase().then(() => {
    process.exit(0);
  });
}

module.exports = seedDatabase;
