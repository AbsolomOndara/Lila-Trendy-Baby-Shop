const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export async function api(path, options={}) {
  const res = await fetch(`${API_URL}${path}`, { credentials:'include', headers:{'Content-Type':'application/json', ...(options.headers||{})}, ...options });
  const data = await res.json().catch(()=>({}));
  if (!res.ok) throw new Error(data.error || data.message || 'Something went wrong. Please try again.');
  return data;
}
export { API_URL };
