const r = require('express').Router(), auth = require('../middleware/auth'), { db, save, alerta } = require('../db');
r.use(auth('chofer'));
const NEXT = { asignada: ['llegada_almacen', 'en_almacen'], en_almacen: ['salida_almacen', 'en_ruta'], en_ruta: ['entrega', 'entregada'] };
const hoy = t => new Date(t).toDateString() === new Date().toDateString();

r.get('/entregas', (req, res) => {
  const mias = db.entregas.filter(e => e.chofer === req.user.id);
  res.json({
    pendientes: mias.filter(e => e.estado !== 'entregada'),
    entregadasHoy: mias.filter(e => e.estado === 'entregada' && hoy(e.entregadaAt)).length,
    marcas: mias.flatMap(e => e.eventos.map(v => ({ ...v, entrega: e.id }))).filter(m => hoy(m.at)).sort((a, b) => b.at - a.at)
  });
});
r.post('/entregas/:id/evento', (req, res) => {
  const e = db.entregas.find(x => x.id === req.params.id && x.chofer === req.user.id); if (!e) return res.sendStatus(404);
  const n = NEXT[e.estado]; if (!n || n[0] !== req.body.tipo) return res.status(409).json({ error: 'Ese paso no corresponde ahora' });
  e.estado = n[1]; e.eventos.push({ tipo: n[0], at: Date.now(), lat: req.body.lat, lng: req.body.lng });
  if (n[1] === 'entregada') e.entregadaAt = Date.now();
  alerta(req.user.id, 'Marca registrada', `${n[0].replace('_', ' ')} · ${e.id}`); save(); res.json(e);
});
r.get('/alertas', (req, res) => res.json(db.alerts.filter(a => a.chofer === req.user.id).slice(0, 30)));
r.post('/alertas/leidas', (req, res) => { db.alerts.forEach(a => { if (a.chofer === req.user.id) a.leida = true; }); save(); res.sendStatus(204); });
// La IP la pone el servidor (no se puede falsear desde la app)
r.post('/ubicacion', (req, res) => {
  const b = req.body || {};
  if (b.device?.id && b.device.id !== req.user.session.deviceId)
    db.seguridad.unshift({ at: Date.now(), name: req.user.name, ip: req.ip, msg: 'Los datos llegaron de un equipo distinto al que inició sesión' });
  db.locs.push({ user: req.user.id, event: b.event, lat: b.lat, lng: b.lng, acc: b.acc, spd: b.spd, gps: b.gps, device: b.device, ip: req.ip, recibido: Date.now() });
  db.locs = db.locs.slice(-5000); save(); res.sendStatus(204);
});
module.exports = r;
