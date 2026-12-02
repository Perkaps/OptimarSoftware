import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext.jsx';
import { hm } from '../utils/format.js';

export default function Alertas() {
  const { alertas, noLeidas, leer } = useData();
  const [nuevos] = useState(() => new Set(alertas.filter(a => !a.leida).map(a => a.id)));
  useEffect(() => { if (noLeidas) leer(); }, [noLeidas]);
  const escuchar = a => { try { const u = new SpeechSynthesisUtterance(a.titulo + '. ' + a.texto); u.lang = 'es-PE'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* sin voz */ } };
  return (
    <>
      <h2>Alertas</h2>
      {alertas.map(a => (
        <div key={a.id} className={'card al' + (nuevos.has(a.id) ? ' nw' : '')}>
          <div className="row"><b>{a.titulo}</b><small>{hm(a.at)}</small></div><p>{a.texto}</p>
          <button className="btn alt sm" onClick={() => escuchar(a)}>🔊 Escuchar</button>
        </div>
      ))}
      {!alertas.length && <p className="mut">No tienes alertas.</p>}
    </>
  );
}
