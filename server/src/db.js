const fs = require('fs'), path = require('path'), crypto = require('crypto');
const FILE = path.join(__dirname, '..', 'db.json');
const hp = (p, s) => crypto.scryptSync(p, s, 32).toString('hex');
const user = (id, name, role, pass, plate, empresa) => { const salt = crypto.randomBytes(8).toString('hex'); return { id, name, role, plate, empresa, salt, hash: hp(pass, salt), session: null }; };
const db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE)) : {
  users: [user('51987654321', 'Carlos Quispe', 'chofer', '1234', 'ABC-123', 'Transportes Andes S.A.C.'), user('51912345678', 'Rosa Huamán', 'chofer', '1234', 'XYZ-456', 'Transportes Andes S.A.C.'), user('admin', 'Daniela', 'admin', 'admin123')],
  locs: [], seguridad: [],
  alerts: [{ id: 'a1', chofer: '51987654321', titulo: 'Nueva entrega', texto: 'DO-2041 · Recoge el contenedor MSKU 482915-3 en Almacén Callao.', at: Date.now(), leida: false }],
  entregas: [{ id: 'DO-2041', chofer: '51987654321', origen: 'Almacén Callao · Muelle 5', destino: 'Planta Lurín', contenedor: 'MSKU 482915-3', pago: 'S/ 320', estado: 'asignada', asignadaAt: Date.now(), eventos: [] }]
};
const save = () => fs.writeFileSync(FILE, JSON.stringify(db, null, 1));
const alerta = (chofer, titulo, texto) => db.alerts.unshift({ id: crypto.randomUUID(), chofer, titulo, texto, at: Date.now(), leida: false });
module.exports = { db, save, hp, alerta };
