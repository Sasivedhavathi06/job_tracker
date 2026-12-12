const BASE = '/api/applications';

async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message || 'Cannot reach the server');
  return data;
}

export const list = (status, search) => request(`${BASE}?${new URLSearchParams({ status, search })}`);
export const create = (body) => request(BASE, { method: 'POST', body: JSON.stringify(body) });
export const update = (id, body) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const remove = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
