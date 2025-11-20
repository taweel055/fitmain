const { Order, OrderItem, MenuItem } = require('../models');

// Generate order number
function generateOrderNumber() {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `ORD${year}${month}${day}${random}`;
}

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    const where = {};

    if (status) {
      where.status = status;
    }

    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orders = await Order.findAll({
      where,
      include: [{
        model: OrderItem,
        as: 'orderItems',
        include: [{
          model: MenuItem,
          as: 'menuItem'
        }]
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// Get single order
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [{
        model: OrderItem,
        as: 'orderItems',
        include: [{
          model: MenuItem,
          as: 'menuItem'
        }]
      }]
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
};

// Create new order
exports.createOrder = async (req, res) => {
  try {
    const { customerName, orderType, items, paymentMethod, notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    // Generate order number
    const orderNumber = generateOrderNumber();

    // Create order
    const order = await Order.create({
      orderNumber,
      customerName,
      orderType: orderType || 'dine-in',
      status: 'pending',
      paymentMethod,
      notes
    });

    // Add order items and calculate totals
    let subtotal = 0;
    let taxAmount = 0;

    for (const item of items) {
      const menuItem = await MenuItem.findByPk(item.menuItemId);
      if (!menuItem) {
        await order.destroy();
        return res.status(400).json({ error: `Menu item ${item.menuItemId} not found` });
      }

      const quantity = item.quantity || 1;
      const unitPrice = menuItem.salePrice;
      const itemSubtotal = unitPrice * quantity;
      const itemTax = (itemSubtotal * menuItem.taxRate) / 100;

      await OrderItem.create({
        orderId: order.id,
        menuItemId: item.menuItemId,
        quantity,
        unitPrice,
        subtotal: itemSubtotal,
        specialInstructions: item.specialInstructions
      });

      subtotal += parseFloat(itemSubtotal);
      taxAmount += parseFloat(itemTax);
    }

    const totalAmount = subtotal + taxAmount;

    // Update order totals
    await order.update({
      subtotal: subtotal.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      totalAmount: totalAmount.toFixed(2)
    });

    // Fetch complete order
    const completeOrder = await Order.findByPk(order.id, {
      include: [{
        model: OrderItem,
        as: 'orderItems',
        include: [{
          model: MenuItem,
          as: 'menuItem'
        }]
      }]
    });

    res.status(201).json(completeOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const updateData = { status };

    if (status === 'completed' && !order.completedAt) {
      updateData.completedAt = new Date();
      updateData.paymentStatus = 'paid';
    }

    await order.update(updateData);

    const updatedOrder = await Order.findByPk(order.id, {
      include: [{
        model: OrderItem,
        as: 'orderItems',
        include: [{
          model: MenuItem,
          as: 'menuItem'
        }]
      }]
    });

    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
};

// Update payment status
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus, paymentMethod } = req.body;
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    await order.update({
      paymentStatus,
      paymentMethod: paymentMethod || order.paymentMethod
    });

    const updatedOrder = await Order.findByPk(order.id, {
      include: [{
        model: OrderItem,
        as: 'orderItems',
        include: [{
          model: MenuItem,
          as: 'menuItem'
        }]
      }]
    });

    res.json(updatedOrder);
  } catch (error) {
    console.error('Error updating payment status:', error);
    res.status(500).json({ error: 'Failed to update payment status' });
  }
};

// Get today's orders
exports.getTodaysOrders = async (req, res) => {
  try {
    const { Op } = require('sequelize');
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const orders = await Order.findAll({
      where: {
        createdAt: {
          [Op.between]: [startOfDay, endOfDay]
        }
      },
      include: [{
        model: OrderItem,
        as: 'orderItems',
        include: [{
          model: MenuItem,
          as: 'menuItem'
        }]
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(orders);
  } catch (error) {
    console.error('Error fetching today\'s orders:', error);
    res.status(500).json({ error: 'Failed to fetch today\'s orders' });
  }
};

// Get sales statistics
exports.getSalesStats = async (req, res) => {
  try {
    const { Op } = require('sequelize');
    const { startDate, endDate } = req.query;

    const where = {
      status: 'completed',
      paymentStatus: 'paid'
    };

    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orders = await Order.findAll({ where });

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
    const totalTax = orders.reduce((sum, order) => sum + parseFloat(order.taxAmount), 0);
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    res.json({
      totalOrders,
      totalRevenue: totalRevenue.toFixed(2),
      totalTax: totalTax.toFixed(2),
      averageOrderValue: averageOrderValue.toFixed(2)
    });
  } catch (error) {
    console.error('Error fetching sales stats:', error);
    res.status(500).json({ error: 'Failed to fetch sales statistics' });
  }
};
