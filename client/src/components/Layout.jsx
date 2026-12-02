import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { startTracking, stopTracking } from '../utils/tracking.js';

const Icon = ({ d }) => <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const TABS = [
  ['/', 'Inicio', 'M3 11l9-8 9 8v10h-6v-6H9v6H3z'],
  ['/almacen', 'Almacén', 'M12 22s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 12a2 2 0 100-4 2 2 0 000 4'],
  ['/entregas', 'Entregas', 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8'],
  ['/alertas', 'Alertas', 'M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4']
];
const SIZES = [17, 20, 23];

export default function Layout() {
  const { user } = useAuth(), { pendientes, noLeidas, msg } = useData();
  const { pathname } = useLocation(), go = useNavigate(), home = pathname === '/';
  const [fi, setFi] = useState(+localStorage.getItem('opt_fs') || 0);
  useEffect(() => { startTracking(); return stopTracking; }, []);
  useEffect(() => { document.documentElement.style.setProperty('--fs', SIZES[fi] + 'px'); localStorage.setItem('opt_fs', fi); }, [fi]);
  const badge = p => (p === '/entregas' ? pendientes.length : p === '/alertas' ? noLeidas : 0);

  return (
    <div className={'app' + (home ? ' home' : '')}>
      <header>
        <div className="top"><b className="brand">Optimar Software</b>
          <div className="r"><button className="aa" aria-label="Cambiar tamaño de letra" onClick={() => setFi((fi + 1) % 3)}>Aa</button><span className="pill">{user.empresa}</span></div>
        </div>
        {home && <div className="hi"><h1>Hola, {user.name.split(' ')[0]}</h1><p>Camión {user.plate} · {user.name}</p></div>}
      </header>
      <main><Outlet /></main>
      <nav aria-label="Secciones">
        {TABS.map(([p, l, d]) => (
          <button key={p} className={pathname === p ? 'on' : ''} onClick={() => go(p)} aria-current={pathname === p ? 'page' : undefined}>
            <Icon d={d} /><span>{l}</span>{badge(p) > 0 && <i className="b">{badge(p)}</i>}
          </button>
        ))}
      </nav>
      <div className={'toast' + (msg ? ' on' : '')} role="status" aria-live="polite">{msg}</div>
    </div>
  );
}
