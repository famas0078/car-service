const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const details = payload.message && typeof payload.message === 'object' ? payload.message : payload;
    const error = new Error(details.message || payload.message || `API request failed: ${response.status}`);
    error.status = response.status;
    error.field = details.field;
    throw error;
  }

  return response.json();
}

export const api = {
  home() {
    return request('/home');
  },
  catalogServices() {
    return request('/catalog/services');
  },
  serviceDetail(slug) {
    return request(`/catalog/services/${slug}`);
  },
  login(payload) {
    return request('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
  },
  register(payload) {
    return request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
  },
  appointment(payload) {
    return request('/appointments', { method: 'POST', body: JSON.stringify(payload) });
  },
  createOrder(payload) {
    return request('/orders', { method: 'POST', body: JSON.stringify(payload) });
  },
  userOrders(userId) {
    return request(`/orders/user/${encodeURIComponent(userId)}`);
  },
};
