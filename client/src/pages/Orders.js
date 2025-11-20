import React, { useState, useEffect } from 'react';
import { ordersApi } from '../services/api';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, [filter]);

  const loadOrders = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await ordersApi.getAll(params);
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading orders:', error);
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersApi.updateStatus(orderId, newStatus);
      loadOrders();
      if (selectedOrder && selectedOrder.id === orderId) {
        const response = await ordersApi.getById(orderId);
        setSelectedOrder(response.data);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handlePaymentStatusChange = async (orderId, paymentStatus) => {
    try {
      await ordersApi.updatePayment(orderId, { paymentStatus });
      loadOrders();
      if (selectedOrder && selectedOrder.id === orderId) {
        const response = await ordersApi.getById(orderId);
        setSelectedOrder(response.data);
      }
    } catch (error) {
      console.error('Error updating payment status:', error);
      alert('Failed to update payment status');
    }
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Orders</h2>
        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={filter === 'pending' ? 'active' : ''}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={filter === 'preparing' ? 'active' : ''}
            onClick={() => setFilter('preparing')}
          >
            Preparing
          </button>
          <button
            className={filter === 'ready' ? 'active' : ''}
            onClick={() => setFilter('ready')}
          >
            Ready
          </button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Type</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.orderNumber}</td>
                <td>{order.customerName || 'Guest'}</td>
                <td>{order.orderType}</td>
                <td>{order.orderItems?.length || 0}</td>
                <td>${parseFloat(order.totalAmount).toFixed(2)}</td>
                <td>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className={`status-select status-${order.status}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td>
                  <select
                    value={order.paymentStatus}
                    onChange={(e) => handlePaymentStatusChange(order.id, e.target.value)}
                    className={`payment-select payment-${order.paymentStatus}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
                <td>
                  <button
                    className="btn-view"
                    onClick={() => setSelectedOrder(order)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Order Details - {selectedOrder.orderNumber}</h2>
            <button className="modal-close" onClick={() => setSelectedOrder(null)}>×</button>

            <div className="order-details">
              <div className="order-info-grid">
                <div>
                  <strong>Customer:</strong> {selectedOrder.customerName || 'Guest'}
                </div>
                <div>
                  <strong>Type:</strong> {selectedOrder.orderType}
                </div>
                <div>
                  <strong>Status:</strong>
                  <span className={`status-badge status-${selectedOrder.status}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div>
                  <strong>Payment:</strong>
                  <span className={`payment-badge payment-${selectedOrder.paymentStatus}`}>
                    {selectedOrder.paymentStatus}
                  </span>
                </div>
                <div>
                  <strong>Payment Method:</strong> {selectedOrder.paymentMethod || 'Not set'}
                </div>
                <div>
                  <strong>Created:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="order-notes">
                  <strong>Notes:</strong> {selectedOrder.notes}
                </div>
              )}

              <h3>Order Items</h3>
              <table className="order-items-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.orderItems?.map((item, idx) => (
                    <tr key={idx}>
                      <td>
                        {item.menuItem?.name || 'Unknown Item'}
                        {item.specialInstructions && (
                          <div className="special-instructions">
                            {item.specialInstructions}
                          </div>
                        )}
                      </td>
                      <td>{item.quantity}</td>
                      <td>${parseFloat(item.unitPrice).toFixed(2)}</td>
                      <td>${parseFloat(item.subtotal).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="order-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${parseFloat(selectedOrder.subtotal).toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>${parseFloat(selectedOrder.taxAmount).toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${parseFloat(selectedOrder.totalAmount).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
