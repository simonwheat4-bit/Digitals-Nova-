/**
 * Shared API helper for Enterprise Super Admin Commercial SaaS & Platform Owner controls.
 */
export async function saasApi(action, { method = 'GET', params = null, body = null } = {}) {
  const qs = new URLSearchParams({ action });
  if (params && typeof params === 'object') {
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    }
  }
  const tok = localStorage.getItem('dn_nova_auth_token') || '';
  const saKey = localStorage.getItem('dn_nova_sa_local_key') || '';
  const headers = {};
  if (tok) headers['Authorization'] = `Bearer ${tok}`;
  if (saKey) headers['X-Nova-Sa-Key'] = saKey;
  if (method !== 'GET') headers['Content-Type'] = 'application/json';

  const res = await fetch(`/api/nova-saas.php?${qs.toString()}`, {
    method,
    headers,
    credentials: 'include',
    body: method === 'GET' ? undefined : JSON.stringify(body || {})
  });
  const data = await res.json().catch(() => ({ ok: false, error: 'Invalid server response' }));
  if (!res.ok && data.ok !== false) data.ok = false;
  return data;
}

export function copyText(txt) {
  try {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(String(txt || ''));
  } catch {}
  return Promise.resolve();
}
