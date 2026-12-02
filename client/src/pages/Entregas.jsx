import { useState } from 'react';
import { useData } from '../context/DataContext.jsx';
import Confirm from '../components/Confirm.jsx';
import useNow from '../hooks/useNow.js';
import { clock } from '../utils/format.js';

export default function Entregas() {
  const { pendientes, marcar, toast } = useData(), now = useNow(), [ask, setAsk] = useState(null);
  const entregar = e => (e.estado === 'en_ruta' ? setAsk(e) : toast('Primero marca tu salida del almacén'));
  return (
    <>
      <h2>Mis entregas</h2>
      {pendientes.length ? pendientes.map(e => (
        <div className="card rq" key={e.id}>
          <div className="row"><small>{e.id} · {e.contenedor}</small><span className="cd">⏱ {clock(now - e.asignadaAt)}</span></div>
          <p className="rt"><b>Recoger en:</b> {e.origen}<br /><b>Entregar en:</b> {e.destino}</p>
          {e.pago && <b className="pay">{e.pago}</b>}
          <button className="btn big" onClick={() => entregar(e)}>Entregar</button>
        </div>
      )) : <div className="card"><h3>No hay entregas pendientes</h3><p>Te avisaremos apenas llegue una.</p></div>}
      {ask && <Confirm title="¿Ya entregaste el contenedor?" text={`${ask.id} · ${ask.contenedor}`} ok="Sí, entregué" onOk={() => { marcar(ask.id, 'entrega'); setAsk(null); }} onCancel={() => setAsk(null)} />}
    </>
  );
}
