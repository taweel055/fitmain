# Cafe POS System (Perfect for Gyms!)

A comprehensive Point of Sale (POS) system designed for cafes, gyms, and fitness centers with integrated recipe management, ingredient tracking, and automatic cost/nutritional calculations.

**Perfect for selling:**
- Protein shakes & smoothies
- Protein yogurt bowls
- Protein cheesecakes & desserts
- Pre/post-workout drinks
- Healthy meal prep items

> 🏋️ **Running a gym?** See [GYM_SETUP_GUIDE.md](GYM_SETUP_GUIDE.md) for quick start with pre-loaded protein products!

## Features

### Core Functionality
- **Point of Sale Interface**: Intuitive POS system for taking orders, managing cart, and processing payments
- **Ingredient Management**: Track ingredients with costs, nutritional values, and stock levels
- **Recipe Management**: Create recipes with automatic cost and macro calculations
- **Menu Item Management**: Link menu items to recipes for automatic pricing and nutritional info
- **Order Management**: Complete order tracking with status updates and payment processing
- **Dashboard**: Real-time sales statistics and low stock alerts

### Automatic Calculations
The system automatically calculates:
- **Cost per serving** based on ingredient costs and quantities
- **Total recipe cost** for all servings
- **Nutritional macros** (calories, protein, carbs, fat, fiber) per serving
- **Profit margins** for menu items
- **Tax calculations** on orders

## Technology Stack

### Backend
- **Node.js** with Express.js
- **Sequelize ORM** for database management
- **SQLite** database (easily upgradeable to PostgreSQL)
- RESTful API architecture

### Frontend
- **React** for UI components
- **React Router** for navigation
- **Axios** for API calls
- Responsive CSS design

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fitmain
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Load sample data (Optional but Recommended for Gyms)**
   ```bash
   npm run seed
   ```
   This will populate your database with:
   - 20 gym-focused ingredients (protein powders, Greek yogurt, fruits, etc.)
   - 10 pre-made recipes (protein shakes, yogurt bowls, cheesecakes)
   - 10 menu items with automatic pricing and macros

   Perfect for getting started quickly!

5. **Start the development servers**

   Option 1 - Run both servers concurrently:
   ```bash
   npm run dev:all
   ```

   Option 2 - Run servers separately:

   Terminal 1 (Backend):
   ```bash
   npm run dev
   ```

   Terminal 2 (Frontend):
   ```bash
   npm run client
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## Usage Guide

### 1. Ingredients Management

Navigate to the **Ingredients** page to:
- Add new ingredients with cost per unit
- Set nutritional information (calories, protein, carbs, fat, fiber)
- Track stock levels with min/max thresholds
- Update supplier information

**Example**: Add "Espresso Beans" with:
- Unit: g (grams)
- Cost per unit: $0.05
- Calories per unit: 1
- Current stock: 5000g
- Min stock: 1000g

### 2. Recipe Creation

Navigate to the **Recipes** page to:
- Create recipes with multiple ingredients
- Set serving sizes
- Add preparation instructions
- View automatically calculated costs and macros

**Example**: Create a "Cappuccino" recipe:
- Add 18g Espresso Beans
- Add 150ml Milk
- Add 5g Sugar
- Servings: 1
- The system will automatically calculate:
  - Total cost per serving
  - Calories, protein, carbs, fat per serving

### 3. Menu Items

Navigate to the **Menu** page to:
- Create menu items for sale
- Link menu items to recipes (optional)
- Set sale prices
- View profit margins
- Sync with recipe updates

**Example**: Create menu item "Cappuccino":
- Link to Cappuccino recipe
- Cost price: Auto-filled from recipe ($1.50)
- Sale price: $4.50
- Profit margin: Auto-calculated (66.7%)
- Tax rate: 10%

### 4. Point of Sale

Navigate to the **POS** page to:
- Browse menu items by category
- Add items to cart
- Adjust quantities
- Set customer name and order type
- Process orders with automatic tax calculation

### 5. Order Management

Navigate to the **Orders** page to:
- View all orders
- Filter by status (pending, preparing, ready, completed)
- Update order status
- Update payment status
- View detailed order information

### 6. Dashboard

The **Dashboard** provides:
- Today's sales statistics
- Total orders and revenue
- Average order value
- Low stock alerts
- Recent orders list

## API Endpoints

### Ingredients
- `GET /api/ingredients` - Get all ingredients
- `GET /api/ingredients/:id` - Get single ingredient
- `POST /api/ingredients` - Create ingredient
- `PUT /api/ingredients/:id` - Update ingredient
- `DELETE /api/ingredients/:id` - Delete ingredient
- `GET /api/ingredients/low-stock` - Get low stock ingredients

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `POST /api/recipes/:id/recalculate` - Recalculate recipe costs/macros

### Menu Items
- `GET /api/menu-items` - Get all menu items
- `GET /api/menu-items/:id` - Get single menu item
- `GET /api/menu-items/category/:category` - Get items by category
- `POST /api/menu-items` - Create menu item
- `PUT /api/menu-items/:id` - Update menu item
- `DELETE /api/menu-items/:id` - Delete menu item
- `POST /api/menu-items/:id/sync` - Sync with linked recipe

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/today` - Get today's orders
- `GET /api/orders/stats` - Get sales statistics
- `POST /api/orders` - Create order
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/payment` - Update payment status

## Database Schema

### Ingredient
- id, name, unit, costPerUnit
- caloriesPerUnit, proteinPerUnit, carbsPerUnit, fatPerUnit, fiberPerUnit
- currentStock, minStock, supplier, notes

### Recipe
- id, name, description, servings, prepTime, instructions, category
- totalCost, costPerServing
- totalCalories, caloriesPerServing
- totalProtein, proteinPerServing
- totalCarbs, carbsPerServing
- totalFat, fatPerServing
- totalFiber, fiberPerServing

### RecipeIngredient (Junction Table)
- id, recipeId, ingredientId, quantity, notes

### MenuItem
- id, name, description, category, recipeId
- salePrice, costPrice, profitMargin, taxRate
- calories, protein, carbs, fat, fiber
- isAvailable

### Order
- id, orderNumber, customerName, orderType, status
- subtotal, taxAmount, totalAmount
- paymentMethod, paymentStatus, notes
- completedAt

### OrderItem
- id, orderId, menuItemId, quantity
- unitPrice, subtotal, specialInstructions

## Development

### Project Structure
```
fitmain/
├── server/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── Ingredient.js
│   │   ├── Recipe.js
│   │   ├── RecipeIngredient.js
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── OrderItem.js
│   │   └── index.js
│   ├── controllers/
│   │   ├── ingredientController.js
│   │   ├── recipeController.js
│   │   ├── menuItemController.js
│   │   └── orderController.js
│   ├── routes/
│   │   ├── ingredients.js
│   │   ├── recipes.js
│   │   ├── menuItems.js
│   │   └── orders.js
│   └── index.js
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── Dashboard.js
│       │   ├── POS.js
│       │   ├── Ingredients.js
│       │   ├── Recipes.js
│       │   ├── MenuItems.js
│       │   └── Orders.js
│       ├── services/
│       │   └── api.js
│       ├── styles/
│       │   ├── index.css
│       │   └── App.css
│       ├── App.js
│       └── index.js
├── package.json
└── README.md
```

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run client` - Start React development server
- `npm run dev:all` - Start both servers concurrently
- `npm run build` - Build React app for production
- `npm run install:all` - Install all dependencies
- `npm run seed` - Load sample gym/fitness products into database

## Production Deployment

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Set environment variables**
   ```bash
   export NODE_ENV=production
   export PORT=5000
   ```

3. **Start the server**
   ```bash
   npm start
   ```

The server will serve the built React app from the `client/build` directory.

## Future Enhancements

- User authentication and role-based access
- Multi-location support
- Inventory auto-deduction on orders
- Supplier management and ordering
- Advanced reporting and analytics
- Export data to CSV/Excel
- Print receipt functionality
- Kitchen display system
- Customer loyalty program
- Integration with payment processors

## License

MIT

## Support

For issues and feature requests, please create an issue in the repository.
