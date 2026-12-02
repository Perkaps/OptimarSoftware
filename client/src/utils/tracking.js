import { enviarUbicacion } from '../api/driver.api.js';
import { deviceInfo, getPosition } from './device.js';
const EVERY = 20 * 60 * 1000; // cada 20 minutos
let timer;
export async function track(event) {
  const c = await getPosition();
  try { await enviarUbicacion({ event, lat: c?.latitude, lng: c?.longitude, acc: c?.accuracy, spd: c?.speed, gps: !!c, device: await deviceInfo() }); } catch { /* se reintenta en el próximo envío */ }
  return c ? { lat: c.latitude, lng: c.longitude } : {};
}
export const startTracking = () => { track('inicio_sesion'); timer = setInterval(() => track('ubicacion_20min'), EVERY); };
export const stopTracking = () => clearInterval(timer);
