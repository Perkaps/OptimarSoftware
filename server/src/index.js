const express = require('express'), cors = require('cors'), path = require('path'), { PORT, ORIGIN } = require('./config');
const app = express();
app.set('trust proxy', true); // IP real detrás de un hosting
app.use(cors({ origin: ORIGIN }), express.json({ limit: '100kb' }));
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/chofer', require('./routes/driver.routes'));
app.use('/api/panel', require('./routes/panel.routes'));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/', (_, res) => res.redirect('/panel.html'));
app.listen(PORT, () => console.log(`Optimar API lista → http://localhost:${PORT}  (panel: /panel.html)`));
