const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/+$/,'');
export async function api(path, options={}) {
  const { headers:extraHeaders, ...request } = options;
  const requestUrl=`${API_URL}${path}`;
  let res;
  try { res = await fetch(requestUrl, { ...request, credentials:request.credentials??'include', headers:{'Content-Type':'application/json', ...(extraHeaders||{})} }); }
  catch { throw new Error(`Could not reach the shop service at ${API_URL}. Check the Render API URL, FRONTEND_URL, and service status.`); }
  const responseText=await res.text();
  let data={},isJson=false;try{data=responseText?JSON.parse(responseText):{};isJson=Boolean(responseText)&&data!==null&&typeof data==='object'}catch{}
  if (!res.ok) {
    if(!data.error&&!data.message){
      if(res.status===404)throw new Error(`HTTP 404 from ${requestUrl} (${res.headers.get('content-type')||'no content type'}). This backend route should be under /api. If the URL above is missing /api before ${path}, set Vercel VITE_API_URL to https://lila-trendy-baby-shop-backend.onrender.com/api and redeploy the frontend. If it already contains /api, check that Render is running the backend commit containing POST /api/admin/login.`);
      throw new Error(`The Render API returned HTTP ${res.status} for ${path}. Check the backend deployment and Render logs.`);
    }
    throw new Error(data.error || data.message);
  }
  if(!isJson)throw new Error(`The Render API response for ${path} was not valid JSON. Check VITE_API_URL ends with /api and the Render service is running.`);
  return data;
}
export { API_URL };
