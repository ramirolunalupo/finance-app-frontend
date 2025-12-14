// Utility functions to call the backend API

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Retrieve auth token from localStorage
function getToken() {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = options.headers || {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  headers['Content-Type'] = 'application/json';
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.detail || 'API error');
  }
  return res.json();
}

export async function login(email, password) {
  const data = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', data.access_token);
  }
  return data;
}

export async function getParties() {
  return apiFetch('/parties');
}

export async function createParty(party) {
  return apiFetch('/parties', {
    method: 'POST',
    body: JSON.stringify(party)
  });
}

export async function createFxOperation(op) {
  return apiFetch('/operations/fx', {
    method: 'POST',
    body: JSON.stringify(op)
  });
}

export async function createPayment(op) {
  return apiFetch('/operations/payment', {
    method: 'POST',
    body: JSON.stringify(op)
  });
}

export async function createReceipt(op) {
  return apiFetch('/operations/receipt', {
    method: 'POST',
    body: JSON.stringify(op)
  });
}

export async function createChequeBuy(op) {
  return apiFetch('/operations/cheque_buy', {
    method: 'POST',
    body: JSON.stringify(op)
  });
}

export async function getPosition() {
  return apiFetch('/reports/position');
}

export async function listCheques(status) {
  const params = status ? `?status=${status}` : '';
  return apiFetch(`/reports/cheques${params}`);
}