const API = '/api';

export async function fetchConfig() {
  const res = await fetch(`${API}/config`);
  if (!res.ok) throw new Error('Failed to load config');
  return res.json();
}

export async function fetchProperties() {
  const res = await fetch(`${API}/properties`);
  if (!res.ok) throw new Error('Failed to load properties');
  return res.json();
}

export async function fetchProperty(id) {
  const res = await fetch(`${API}/properties/${id}`);
  if (!res.ok) throw new Error('Property not found');
  return res.json();
}

export function getToken() {
  return localStorage.getItem('goel_admin_token');
}

export async function adminLogin(username, password) {
  const res = await fetch(`${API}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  localStorage.setItem('goel_admin_token', data.token);
  return data;
}

export function adminLogout() {
  localStorage.removeItem('goel_admin_token');
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

export async function adminCreateProperty(payload) {
  const res = await fetch(`${API}/admin/properties`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create');
  return data;
}

export async function adminUpdateProperty(id, payload) {
  const res = await fetch(`${API}/admin/properties/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update');
  return data;
}

export async function adminDeleteProperty(id) {
  const res = await fetch(`${API}/admin/properties/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete');
  return data;
}

export async function adminUploadFiles(fileList) {
  const form = new FormData();
  [...fileList].forEach((f) => form.append('files', f));
  const res = await fetch(`${API}/admin/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: form,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Upload failed');
  return data.files;
}
