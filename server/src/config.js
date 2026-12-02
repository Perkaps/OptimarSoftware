require('dotenv').config();
module.exports = { SECRET: process.env.JWT_SECRET || 'cambia-este-secreto', PORT: process.env.PORT || 3000, TIMEOUT: 45 * 60 * 1000, ORIGIN: process.env.CLIENT_ORIGIN || '*' };
