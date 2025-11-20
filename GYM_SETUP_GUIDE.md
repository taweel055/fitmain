# Gym POS System Setup Guide

Welcome to your Gym POS System! This guide will help you set up and start using the system for your gym's protein bar/cafe.

## Quick Start for Gym Use

### 1. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client && npm install && cd ..
```

### 2. Load Sample Gym Products

We've created a complete set of sample data specifically for gyms, including:
- **20 ingredients** (protein powders, Greek yogurt, fruits, nut butters, etc.)
- **10 recipes** (protein shakes, protein yogurt, protein cheesecakes, etc.)
- **10 menu items** with automatic pricing and macros

Load the sample data:

```bash
npm run seed
```

This will populate your database with ready-to-use gym products!

### 3. Start the System

```bash
# Start both backend and frontend
npm run dev:all
```

Access the app at: **http://localhost:3000**

---

## What's Included in Sample Data

### Protein Shakes (5 items)
1. **Classic Protein Shake** - Simple post-workout shake with banana
2. **Berry Blast Protein Smoothie** - Antioxidant-rich with strawberries & blueberries
3. **Chocolate Peanut Butter Power Shake** - Rich and creamy
4. **Tropical Mango Protein Smoothie** - Refreshing tropical blend
5. **Almond Butter Protein Smoothie** - Creamy with almond butter and oats

### Protein Yogurt (2 items)
1. **High-Protein Yogurt Bowl** - Greek yogurt boosted with protein powder
2. **Strawberry Protein Yogurt** - Sweet strawberry protein yogurt

### Protein Desserts (2 items)
1. **Protein Cheesecake Cup** - Guilt-free protein cheesecake
2. **Chocolate Protein Cheesecake** - Decadent chocolate version

### Protein Meals (1 item)
1. **Overnight Protein Oats** - Prep-ahead protein-packed oats

---

## Key Features for Your Gym

### Automatic Nutritional Calculations
Every recipe automatically calculates:
- **Calories** per serving
- **Protein** (g) per serving
- **Carbs** (g) per serving
- **Fat** (g) per serving
- **Fiber** (g) per serving

Perfect for health-conscious gym members!

### Automatic Cost Calculations
The system automatically calculates:
- **Cost per serving** based on ingredient prices
- **Total recipe cost**
- **Profit margins** for menu items
- **Suggested pricing** with customizable markup

### Inventory Management
- Track ingredient stock levels
- Get low-stock alerts
- Monitor protein powder usage
- Track supplier information

---

## How to Use the System

### Step 1: Review Your Ingredients (Optional)
Navigate to **Ingredients** page to:
- View all pre-loaded ingredients
- Update costs if your suppliers charge different prices
- Adjust stock levels to match your inventory
- Add new ingredients as needed

### Step 2: Review Your Recipes
Navigate to **Recipes** page to:
- View all protein shake and yogurt recipes
- See automatically calculated costs and macros
- Modify recipes to match your preferences
- Create new recipes

**Example Recipe Details:**
- **Berry Blast Protein Smoothie**
  - Cost: ~$2.50 per serving
  - Protein: ~35g
  - Calories: ~280
  - Ingredients: Whey protein, strawberries, blueberries, Greek yogurt, almond milk

### Step 3: Review Your Menu Items
Navigate to **Menu** page to:
- View all menu items with pricing
- See profit margins (typically 60-66%)
- Adjust sale prices as needed
- Mark items as available/unavailable

**Example Pricing:**
- Protein Shake: $6.00-$7.50
- Protein Yogurt Bowl: $4.50-$5.50
- Protein Cheesecake: $5.50-$7.00

### Step 4: Start Taking Orders
Navigate to **POS** page to:
- Browse menu by category
- Add items to cart
- Enter customer name (optional)
- Process orders quickly

### Step 5: Track Your Sales
Navigate to **Dashboard** to:
- See today's revenue
- Track order count
- Monitor low stock items
- View recent orders

---

## Customizing for Your Gym

### Adding Your Own Products

#### Add a New Ingredient
1. Go to **Ingredients** page
2. Click "Add Ingredient"
3. Fill in details:
   - Name (e.g., "Creatine Monohydrate")
   - Unit (e.g., "g")
   - Cost per unit
   - Nutritional info per unit
   - Current stock level

#### Create a New Recipe
1. Go to **Recipes** page
2. Click "Add Recipe"
3. Fill in basic info:
   - Name (e.g., "Post-Workout Recovery Shake")
   - Category (e.g., "Protein Shake")
   - Servings (usually 1)
4. Add ingredients:
   - Select ingredient from dropdown
   - Enter quantity
   - Add notes (optional)
5. Click "Create Recipe"
6. System automatically calculates cost and macros!

#### Add to Menu
1. Go to **Menu** page
2. Click "Add Menu Item"
3. Select your recipe from dropdown
4. Cost automatically filled from recipe
5. Set your sale price
6. Profit margin calculated automatically!

---

## Sample Menu Board

You can display these items at your gym:

### 🥤 PROTEIN SHAKES
- Classic Protein Shake ........................ $6.50
  *30g protein | 350 cal*

- Berry Blast Smoothie ......................... $7.00
  *35g protein | 280 cal*

- Chocolate Peanut Butter ...................... $7.50
  *38g protein | 420 cal*

- Tropical Mango ............................... $7.00
  *32g protein | 310 cal*

### 🥣 PROTEIN YOGURT BOWLS
- High-Protein Yogurt Bowl ..................... $5.00
  *35g protein | 270 cal*

- Strawberry Protein Yogurt .................... $5.50
  *37g protein | 310 cal*

### 🍰 PROTEIN DESSERTS
- Protein Cheesecake Cup ....................... $6.00
  *25g protein | 220 cal*

- Chocolate Protein Cheesecake ................. $6.50
  *26g protein | 240 cal*

---

## Tips for Gym Operations

### Batch Preparation
- Pre-portion protein powder into containers
- Pre-cut fruits in the morning
- Prepare overnight oats in bulk

### Popular Combos
- Post-workout: Classic Protein Shake
- Meal replacement: Almond Butter Smoothie with Overnight Oats
- Dessert: Protein Cheesecake Cup

### Member Benefits
- Track regular customer orders
- Offer loyalty discounts (modify prices manually)
- Create custom shakes for athletes

### Inventory Management
- Check **Dashboard** daily for low stock alerts
- Reorder protein powder when stock drops below 1000g
- Keep fresh fruits stocked (check daily)

---

## Support & Customization

### Need Help?
- Check the main README.md for technical details
- Review API documentation for advanced features
- All recipes and menu items are fully customizable

### Want to Add More?
Common gym additions:
- Pre-workout drinks
- Post-workout recovery shakes
- Protein bars and snacks
- Meal prep containers
- Supplement sales

Just add the ingredients, create recipes, and add to your menu!

---

## Getting Started Checklist

- [ ] Run `npm run seed` to load sample gym products
- [ ] Start the system with `npm run dev:all`
- [ ] Review ingredients and update costs if needed
- [ ] Review recipes and customize as desired
- [ ] Check menu items and adjust pricing
- [ ] Test the POS system with a sample order
- [ ] Print/display your menu board
- [ ] Start serving your gym members!

**You're ready to go! 🏋️‍♂️💪**
