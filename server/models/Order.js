const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  orderNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    comment: 'Human-readable order number'
  },
  customerName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  orderType: {
    type: DataTypes.STRING,
    defaultValue: 'dine-in',
    comment: 'dine-in, takeaway, delivery'
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending',
    comment: 'pending, preparing, ready, completed, cancelled'
  },
  subtotal: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Subtotal before tax'
  },
  taxAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Total tax amount'
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: 'Total amount including tax'
  },
  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'cash, card, mobile'
  },
  paymentStatus: {
    type: DataTypes.STRING,
    defaultValue: 'pending',
    comment: 'pending, paid, refunded'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
});

module.exports = Order;
