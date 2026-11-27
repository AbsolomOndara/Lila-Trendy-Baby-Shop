const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/+$/,'');
export async function api(path, options={}) {
  const { headers:extraHeaders, ...request } = options;
  let res;
  try { res = await fetch(`${API_URL}${path}`, { ...request, credentials:request.credentials??'include', headers:{'Content-Type':'application/json', ...(extraHeaders||{})} }); }
  catch { throw new Error(`Could not reach the shop service at ${API_URL}. Check the Render API URL, FRONTEND_URL, and service status.`); }
  const responseText=await res.text();
  let data={},isJson=false;try{data=responseText?JSON.parse(responseText):{};isJson=Boolean(responseText)&&data!==null&&typeof data==='object'}catch{}
  if (!res.ok) {
    if(!data.error&&!data.message){
      if(res.status===404)throw new Error(`The Render API returned HTTP 404 for ${path}. Deploy the latest backend package and confirm VITE_API_URL ends with /api.`);
      throw new Error(`The Render API returned HTTP ${res.status} for ${path}. Check the backend deployment and Render logs.`);
    }
    throw new Error(data.error || data.message);
  }
  if(!isJson)throw new Error(`The Render API response for ${path} was not valid JSON. Check VITE_API_URL ends with /api and the Render service is running.`);
  return data;
}
export { API_URL };
