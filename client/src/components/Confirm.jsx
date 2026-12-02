import { useEffect, useRef } from 'react';
export default function Confirm({ title, text, ok, onOk, onCancel }) {
  const r = useRef();
  useEffect(() => { r.current.showModal(); }, []);
  return (
    <dialog ref={r} onCancel={onCancel}>
      <h3>{title}</h3><p>{text}</p>
      <div className="two"><button className="btn no" onClick={onCancel}>Cancelar</button><button className="btn" onClick={onOk}>{ok}</button></div>
    </dialog>
  );
}
