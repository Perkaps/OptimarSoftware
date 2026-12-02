const r = require('express').Router(), jwt = require('jsonwebtoken'), crypto = require('crypto');
const { SECRET, TIMEOUT } = require('../config'), { db, save, hp } = require('../db'), auth = require('../middleware/auth');
r.post('/login', (req, res) => {
  const { usuario, password, deviceId } = req.body || {}, u = db.users.find(x => x.id === usuario);
  const ok = u && crypto.timingSafeEqual(Buffer.from(hp(String(password), u.salt)), Buffer.from(u.hash));
  if (!ok) return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  const now = Date.now(), s = u.session;
  if (u.role === 'chofer' && s && s.deviceId !== deviceId && now - s.last < TIMEOUT) { // una cuenta = un celular
    db.seguridad.unshift({ at: now, name: u.name, ip: req.ip, msg: 'Intento de entrar con una cuenta que ya está activa en otro celular' }); save();
    return res.status(409).json({ error: 'Esta cuenta ya está abierta en otro celular. Pide a tu empresa que la libere.' });
  }
  const sid = crypto.randomUUID(); u.session = { sid, deviceId, last: now }; save();
  res.json({ token: jwt.sign({ id: u.id, sid, role: u.role }, SECRET, { expiresIn: '12h' }), name: u.name, role: u.role, plate: u.plate, empresa: u.empresa });
});
r.post('/logout', auth(), (req, res) => { req.user.session = null; save(); res.sendStatus(204); });
module.exports = r;
