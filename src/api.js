const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export async function api(path, options={}) {
  const { headers:extraHeaders, ...request } = options;
  let res;
  try { res = await fetch(`${API_URL}${path}`, { ...request, credentials:request.credentials??'include', headers:{'Content-Type':'application/json', ...(extraHeaders||{})} }); }
  catch { throw new Error(`Could not reach the shop service at ${API_URL}. Check the Render API URL and that the service is running.`); }
  const data = await res.json().catch(()=>({}));
  if (!res.ok) throw new Error(data.error || data.message || 'Something went wrong. Please try again.');
  return data;
}
export { API_URL };
