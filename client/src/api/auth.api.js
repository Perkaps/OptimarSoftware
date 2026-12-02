import http from './http.js';
export const login = (usuario, password, deviceId) => http.post('/auth/login', { usuario, password, deviceId }).then(r => r.data);
export const logout = () => http.post('/auth/logout').catch(() => {});
