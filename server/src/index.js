const express = require('express'), cors = require('cors'), path = require('path'), fs = require('fs'), { PORT, ORIGIN } = require('./config');
const app = express();
app.set('trust proxy', true); // IP real detrás de un hosting
app.use(cors({ origin: ORIGIN }), express.json({ limit: '100kb' }));
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/chofer', require('./routes/driver.routes'));
app.use('/api/panel', require('./routes/panel.routes'));
const dist = path.join(__dirname, '..', '..', 'client', 'dist'); // app del chofer compilada (npm run build)
app.use(express.static(path.join(__dirname, '..', 'public')));
if (fs.existsSync(dist)) { app.use(express.static(dist)); app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html'))); }
else app.get('/', (_, res) => res.redirect('/panel.html'));
app.listen(PORT, () => console.log(`Optimar API lista → http://localhost:${PORT}  (panel: /panel.html)`));