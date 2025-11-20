const express = require('express');
const router = express.Router();
const menuItemController = require('../controllers/menuItemController');

router.get('/', menuItemController.getAllMenuItems);
router.get('/category/:category', menuItemController.getMenuItemsByCategory);
router.get('/:id', menuItemController.getMenuItem);
router.post('/', menuItemController.createMenuItem);
router.put('/:id', menuItemController.updateMenuItem);
router.delete('/:id', menuItemController.deleteMenuItem);
router.post('/:id/sync', menuItemController.syncWithRecipe);

module.exports = router;
