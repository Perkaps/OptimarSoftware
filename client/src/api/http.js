import axios from 'axios';
// Único punto de conexión con la API: cambia VITE_API_URL en client/.env
const http = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 15000 });
http.interceptors.request.use(c => { const t = localStorage.getItem('opt_token'); if (t) c.headers.Authorization = 'Bearer ' + t; return c; });
http.interceptors.response.use(r => r, e => {
  if (e.response?.status === 401 && localStorage.getItem('opt_token')) { // sesión vencida o abierta en otro celular
    localStorage.setItem('opt_msg', e.response.data?.error || 'Sesión cerrada');
    window.dispatchEvent(new Event('opt:logout'));
  }
  return Promise.reject(e);
});
export default http;
