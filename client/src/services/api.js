import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ingredients API
export const ingredientsApi = {
  getAll: () => api.get('/ingredients'),
  getById: (id) => api.get(`/ingredients/${id}`),
  create: (data) => api.post('/ingredients', data),
  update: (id, data) => api.put(`/ingredients/${id}`, data),
  delete: (id) => api.delete(`/ingredients/${id}`),
  getLowStock: () => api.get('/ingredients/low-stock'),
};

// Recipes API
export const recipesApi = {
  getAll: () => api.get('/recipes'),
  getById: (id) => api.get(`/recipes/${id}`),
  create: (data) => api.post('/recipes', data),
  update: (id, data) => api.put(`/recipes/${id}`, data),
  delete: (id) => api.delete(`/recipes/${id}`),
  recalculate: (id) => api.post(`/recipes/${id}/recalculate`),
};

// Menu Items API
export const menuItemsApi = {
  getAll: () => api.get('/menu-items'),
  getById: (id) => api.get(`/menu-items/${id}`),
  getByCategory: (category) => api.get(`/menu-items/category/${category}`),
  create: (data) => api.post('/menu-items', data),
  update: (id, data) => api.put(`/menu-items/${id}`, data),
  delete: (id) => api.delete(`/menu-items/${id}`),
  syncWithRecipe: (id) => api.post(`/menu-items/${id}/sync`),
};

// Orders API
export const ordersApi = {
  getAll: (params) => api.get('/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  getToday: () => api.get('/orders/today'),
  getStats: (params) => api.get('/orders/stats', { params }),
  create: (data) => api.post('/orders', data),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  updatePayment: (id, data) => api.patch(`/orders/${id}/payment`, data),
};

export default api;
