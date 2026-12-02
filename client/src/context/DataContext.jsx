import { createContext, useContext, useState, useCallback } from 'react';
import * as api from '../api/driver.api.js';
import usePolling from '../hooks/usePolling.js';
import { track } from '../utils/tracking.js';

const Ctx = createContext();
export const useData = () => useContext(Ctx);

export function DataProvider({ children }) {
  const [d, setD] = useState({ pendientes: [], entregadasHoy: 0, marcas: [] });
  const [alertas, setAl] = useState([]);
  const [msg, setMsg] = useState('');
  const toast = m => { setMsg(m); setTimeout(() => setMsg(''), 2600); };
  const load = useCallback(async () => { try { setD(await api.getEntregas()); setAl(await api.getAlertas()); } catch { /* sin conexión */ } }, []);
  usePolling(load, 10000); // revisa entregas y alertas nuevas cada 10 s

  const marcar = async (id, tipo) => {
    const pos = await track(tipo); // guarda ubicación + datos del equipo
    try { await api.marcar(id, tipo, pos); await load(); navigator.vibrate?.(150); toast('✔ Registrado'); }
    catch (e) { toast(e.response?.data?.error || 'No se pudo registrar'); }
  };
  const leer = async () => { await api.leerAlertas(); setAl(a => a.map(x => ({ ...x, leida: true }))); };

  return <Ctx.Provider value={{ ...d, job: d.pendientes[0] || null, alertas, noLeidas: alertas.filter(a => !a.leida).length, marcar, leer, toast, msg }}>{children}</Ctx.Provider>;
}
