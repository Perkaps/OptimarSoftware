const r = require('express').Router(), auth = require('../middleware/auth'), { db, save, alerta } = require('../db'), { TIMEOUT } = require('../config');
r.use(auth('admin'));
r.get('/', (req, res) => {
  const now = Date.now();
  res.json({
    choferes: db.users.filter(u => u.role === 'chofer').map(u => ({ id: u.id, name: u.name, plate: u.plate, activo: !!u.session && now - u.session.last < TIMEOUT, loc: [...db.locs].reverse().find(l => l.user === u.id) || null })),
    seguridad: db.seguridad.slice(0, 20), entregas: db.entregas.slice(-10).reverse()
  });
});
r.post('/liberar/:id', (req, res) => { const u = db.users.find(x => x.id === req.params.id); if (u) { u.session = null; save(); } res.sendStatus(204); });
r.post('/entregas', (req, res) => {
  const { chofer, origen, destino, contenedor, pago } = req.body || {};
  if (!db.users.find(u => u.id === chofer && u.role === 'chofer') || !origen || !destino) return res.sendStatus(400);
  const e = { id: 'DO-' + (2100 + db.entregas.length), chofer, origen, destino, contenedor: contenedor || '—', pago: pago || '', estado: 'asignada', asignadaAt: Date.now(), eventos: [] };
  db.entregas.push(e); alerta(chofer, 'Nueva entrega', `${e.id} · Recoge en ${origen} y entrega en ${destino}.`); save(); res.status(201).json(e);
});
module.exports = r;
