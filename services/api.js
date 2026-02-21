
const API_URL = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const api = {
  async register(name, email, password) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  async login(email, password) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  },

  async getData() {
    const res = await fetch(`${API_URL}/data`, {
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch data');
    return res.json();
  },

  async addTransaction(transaction) {
    const res = await fetch(`${API_URL}/transactions`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(transaction)
    });
    if (!res.ok) throw new Error('Failed to add transaction');
    return res.json();
  },

  async deleteTransaction(id) {
    const res = await fetch(`${API_URL}/transactions/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete transaction');
    return res.json();
  },

  async addCategory(category) {
    const res = await fetch(`${API_URL}/categories`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(category)
    });
    if (!res.ok) throw new Error('Failed to add category');
    return res.json();
  },

  async deleteCategory(id) {
    const res = await fetch(`${API_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete category');
    return res.json();
  },

  async updateBudget(amount) {
    const res = await fetch(`${API_URL}/budget`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ amount })
    });
    if (!res.ok) throw new Error('Failed to update budget');
    return res.json();
  },

  async getFinancialInsights(transactions) {
    const res = await fetch(`${API_URL}/insights`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ transactions })
    });
    if (!res.ok) throw new Error('Failed to generate insights');
    return res.json();
  },

  async chat(message, transactions) {
    const res = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ message, transactions })
    });
    if (!res.ok) throw new Error('Failed to send message');
    return res.json();
  }
};
