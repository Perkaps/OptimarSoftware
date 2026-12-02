import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const [u, setU] = useState(''), [p, setP] = useState(''), [busy, setBusy] = useState(false);
  const [err, setErr] = useState(() => { const m = localStorage.getItem('opt_msg'); localStorage.removeItem('opt_msg'); return m || ''; });
  const enviar = async e => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await login(u.trim(), p); } catch (x) { setErr(x.response?.data?.error || x.message || 'Sin conexión con el servidor'); }
    setBusy(false);
  };
  return (
    <form className="login" onSubmit={enviar}>
      <h1>Optimar Software</h1><p>Ingresa con tu usuario</p>
      <input value={u} onChange={e => setU(e.target.value)} placeholder="Usuario" inputMode="numeric" autoComplete="username" required />
      <input type="password" value={p} onChange={e => setP(e.target.value)} placeholder="Contraseña" autoComplete="current-password" required />
      {err && <div className="err" role="alert">{err}</div>}
      <button className="btn go" disabled={busy}>{busy ? 'Entrando…' : 'Ingresar'}</button>
      <small>Al ingresar aceptas que tu empresa reciba tu ubicación cada 20 minutos y datos de tu celular.</small>
    </form>
  );
}
