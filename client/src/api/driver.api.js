import http from './http.js';
export const getEntregas = () => http.get('/chofer/entregas').then(r => r.data);
export const marcar = (id, tipo, pos) => http.post(`/chofer/entregas/${id}/evento`, { tipo, ...pos }).then(r => r.data);
export const getAlertas = () => http.get('/chofer/alertas').then(r => r.data);
export const leerAlertas = () => http.post('/chofer/alertas/leidas');
export const enviarUbicacion = p => http.post('/chofer/ubicacion', p);
