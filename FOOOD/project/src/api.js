import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (name, email, password) =>
    api.post('/auth/signup', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

export const menuAPI = {
  getCategories: () => api.get('/menu/categories'),
  getMenuItems: (categoryId) => {
    const params = categoryId ? { categoryId } : {};
    return api.get('/menu/items', { params });
  },
  getMenuItem: (id) => api.get(`/menu/items/${id}`),
};

export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (menuItemId, quantity) =>
    api.post('/cart/add', { menuItemId, quantity }),
  updateCart: (menuItemId, quantity) =>
    api.put('/cart/update', { menuItemId, quantity }),
  removeFromCart: (menuItemId) =>
    api.delete(`/cart/remove/${menuItemId}`),
  clearCart: () => api.delete('/cart/clear'),
};

export const orderAPI = {
  getOrders: () => api.get('/orders'),
  placeOrder: (customerName, customerPhone, notes) =>
    api.post('/orders/place', { customerName, customerPhone, notes }),
  getOrder: (orderId) => api.get(`/orders/${orderId}`),
};

export default api;
