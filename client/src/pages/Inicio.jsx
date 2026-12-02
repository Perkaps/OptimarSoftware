import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';

export default function Inicio() {
  const go = useNavigate(), { logout } = useAuth(), { job, pendientes, entregadasHoy, noLeidas, alertas } = useData();
  const paso = !job ? ['Sin entregas asignadas', 'Cuando te asignen una, te llegará una alerta.']
    : job.estado === 'asignada' ? ['Ve al almacén', 'Cuando llegues, marca tu llegada.', '/almacen', 'Ir a Almacén']
    : job.estado === 'en_almacen' ? ['Estás en el almacén', 'Cuando salgas, marca tu salida.', '/almacen', 'Ir a Almacén']
    : ['Lleva el contenedor', 'Al entregarlo, toca Entregar.', '/entregas', 'Ir a Entregas'];
  const l = alertas[0];
  return (
    <>
      <div className="kp">
        <button className="card" onClick={() => go('/entregas')}><small>Entregas pendientes</small><b>{pendientes.length}</b></button>
        <button className="card" onClick={() => go('/alertas')}><small>Alertas sin leer</small><b>{noLeidas}</b></button>
        <button className="card" onClick={() => go('/entregas')}><small>Entregas hoy</small><b>{entregadasHoy}</b></button>
        <div className="card"><small>Ubicación</small><b className="ok">Activa</b></div>
      </div>
      <h2>Tu siguiente paso</h2>
      <div className="card"><h3>{paso[0]}</h3><p>{paso[1]}</p>{paso[2] && <button className="btn" onClick={() => go(paso[2])}>{paso[3]}</button>}</div>
      {l && <><h2>Última alerta</h2><button className="card al" onClick={() => go('/alertas')}><b>{l.titulo}</b><br /><small>{l.texto}</small></button></>}
      <a className="btn alt" href="tel:+5112000000">Llamar a la central</a>
      <button className="btn no" onClick={logout}>Cerrar sesión</button>
    </>
  );
}
