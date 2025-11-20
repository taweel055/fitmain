import React, { useState, useEffect } from 'react';
import { ordersApi, menuItemsApi, ingredientsApi } from '../services/api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
  });
  const [todaysOrders, setTodaysOrders] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const [statsRes, ordersRes, lowStockRes] = await Promise.all([
        ordersApi.getStats({ startDate: today, endDate: today }),
        ordersApi.getToday(),
        ingredientsApi.getLowStock(),
      ]);

      setStats(statsRes.data);
      setTodaysOrders(ordersRes.data);
      setLowStockItems(lowStockRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Today's Orders</h3>
          <p className="stat-value">{stats.totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>Today's Revenue</h3>
          <p className="stat-value">${stats.totalRevenue}</p>
        </div>
        <div className="stat-card">
          <h3>Average Order Value</h3>
          <p className="stat-value">${stats.averageOrderValue}</p>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p className="stat-value">{lowStockItems.length}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <h3>Recent Orders</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {todaysOrders.slice(0, 10).map(order => (
                  <tr key={order.id}>
                    <td>{order.orderNumber}</td>
                    <td>{order.customerName || 'Guest'}</td>
                    <td>${order.totalAmount}</td>
                    <td>
                      <span className={`status-badge status-${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleTimeString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-section">
          <h3>Low Stock Alerts</h3>
          <div className="alert-list">
            {lowStockItems.length === 0 ? (
              <p>No low stock items</p>
            ) : (
              lowStockItems.map(item => (
                <div key={item.id} className="alert-item">
                  <strong>{item.name}</strong>
                  <span>Current: {item.currentStock} {item.unit}</span>
                  <span>Min: {item.minStock} {item.unit}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
