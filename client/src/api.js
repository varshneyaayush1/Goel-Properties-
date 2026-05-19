export const API_BASE_URL = import.meta.env.VITE_API_URL || '';
const API = `${API_BASE_URL}/api`;

function formatPropertyUrls(p) {
  if (!p) return p;
  return {
    ...p,
    images: (p.images || []).map((img) =>
      img.startsWith('/uploads') ? `${API_BASE_URL}${img}` : img
    ),
    video_url: p.video_url?.startsWith('/uploads') ? `${API_BASE_URL}${p.video_url}` : p.video_url,
  };
}

export async function fetchConfig() {
  const res = await fetch(`${API}/config`);
  if (!res.ok) throw new Error('Failed to load config');
  return res.json();
}

export async function fetchProperties() {
  const res = await fetch(`${API}/properties`);
  if (!res.ok) throw new Error('Failed to load properties');
  const data = await res.json();
  return (data || []).map(formatPropertyUrls);
}

export async function fetchProperty(id) {
  const res = await fetch(`${API}/properties/${id}`);
  if (!res.ok) throw new Error('Property not found');
  const data = await res.json();
  return formatPropertyUrls(data);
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
  return formatPropertyUrls(data);
}

export async function adminUpdateProperty(id, payload) {
  const res = await fetch(`${API}/admin/properties/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update');
  return formatPropertyUrls(data);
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
  return (data.files || []).map((file) => `${API_BASE_URL}${file}`);
}
