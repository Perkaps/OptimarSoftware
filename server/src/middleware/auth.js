const jwt = require('jsonwebtoken'), { SECRET } = require('../config'), { db } = require('../db');
// Token válido + sesión vigente. Si la cuenta se abrió en otro celular, el token viejo deja de servir.
module.exports = role => (req, res, next) => {
  try {
    const t = jwt.verify((req.headers.authorization || '').slice(7), SECRET), u = db.users.find(x => x.id === t.id);
    if (!u || !u.session || u.session.sid !== t.sid) return res.status(401).json({ error: 'Sesión cerrada: la cuenta se abrió en otro lugar' });
    if (role && u.role !== role) return res.sendStatus(403);
    u.session.last = Date.now(); req.user = u; next();
  } catch { res.status(401).json({ error: 'Sesión vencida' }); }
};
