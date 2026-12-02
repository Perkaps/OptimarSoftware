import { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../api/auth.api.js';
import { deviceId } from '../utils/device.js';

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
const read = () => { try { return JSON.parse(localStorage.getItem('opt_user')); } catch { return null; } };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (localStorage.getItem('opt_token') ? read() : null));
  const out = () => { localStorage.removeItem('opt_token'); localStorage.removeItem('opt_user'); setUser(null); };
  useEffect(() => { window.addEventListener('opt:logout', out); return () => window.removeEventListener('opt:logout', out); }, []);
  const login = async (usuario, password) => {
    const d = await api.login(usuario, password, deviceId());
    if (d.role !== 'chofer') throw new Error('Esta app es solo para choferes');
    localStorage.setItem('opt_token', d.token); localStorage.setItem('opt_user', JSON.stringify(d)); setUser(d);
  };
  const logout = async () => { await api.logout(); out(); };
  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}
