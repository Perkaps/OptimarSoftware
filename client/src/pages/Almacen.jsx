import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext.jsx';
import Confirm from '../components/Confirm.jsx';
import { hm } from '../utils/format.js';

const PASOS = { asignada: ['llegada_almacen', 'Llegué al almacén', '¿Ya llegaste al almacén?'], en_almacen: ['salida_almacen', 'Salí del almacén', '¿Ya saliste con el contenedor?'] };
const NOMBRE = { llegada_almacen: 'Llegué al almacén', salida_almacen: 'Salí del almacén', entrega: 'Entregué el contenedor' };

export default function Almacen() {
  const { job, marcas, marcar } = useData(), go = useNavigate(), [ask, setAsk] = useState(false);
  const p = job && PASOS[job.estado], i = job ? ['asignada', 'en_almacen', 'en_ruta'].indexOf(job.estado) : -1;
  return (
    <>
      {job ? (
        <div className="card">
          <small>{job.id} · Contenedor</small><h3>{job.contenedor}</h3>
          <p>📍 {job.origen}<br />➜ {job.destino}</p>
          <ol className="stp">{['Asignada', 'En almacén', 'Con carga', 'Entregada'].map((t, n) => <li key={t} className={n <= i ? 'd' : ''}>{t}</li>)}</ol>
          {p ? <button className="btn" onClick={() => setAsk(true)}>{p[1]}</button> : <button className="btn" onClick={() => go('/entregas')}>Ir a Entregas</button>}
        </div>
      ) : <div className="card"><h3>No tienes entregas asignadas</h3><p>Te avisaremos apenas llegue una.</p></div>}
      <h2>Mis marcas de hoy</h2>
      {marcas.length ? marcas.map(m => <div className="card row" key={m.at}><b>{NOMBRE[m.tipo]}</b><small>{hm(m.at)} · {m.entrega}</small></div>) : <p className="mut">Todavía no marcaste nada.</p>}
      {ask && <Confirm title={p[2]} text="Se guardará la hora y tu ubicación." ok={p[1]} onOk={() => { setAsk(false); marcar(job.id, p[0]); }} onCancel={() => setAsk(false)} />}
    </>
  );
}
