# Optimar Software · Transportistas

```
optimar-software/
├─ server/                 API (Node + Express + JWT)
│  ├─ src/index.js         arranque
│  ├─ src/config.js        variables (.env)
│  ├─ src/db.js            datos (db.json; cambiar por PostgreSQL)
│  ├─ src/middleware/      auth.js (token + sesión única)
│  ├─ src/routes/          auth · driver (chofer) · panel (empresa)
│  └─ public/panel.html    panel de la empresa con mapa
└─ client/                 App del chofer (React + Vite + axios)
   └─ src/ api/ · context/ · hooks/ · utils/ · components/ · pages/ · styles/
```

## Ejecutar (2 terminales en VS Code)
1. `npm run install:all`
2. Terminal 1: `npm run server`  → API en http://localhost:3000
3. Terminal 2: `npm run client`  → App en http://localhost:5173
- Chofer: usuario `51987654321` · contraseña `1234`
- Panel empresa: http://localhost:3000/panel.html · `admin` / `admin123`

## Desplegar en Render
El repositorio incluye `render.yaml`. Crea un **Blueprint** en Render y selecciona este repositorio.

Render ejecutará:
- Build: `npm run install:all && npm run build`
- Inicio: `npm start`

El servicio único sirve el frontend compilado y la API. Render asigna `PORT` automáticamente.

La base de datos actual es `server/db.json`. En Render el sistema de archivos no es persistente:
los cambios se pierden al reiniciar o volver a desplegar. Para producción usa PostgreSQL u otra
base de datos externa.

## Usar tu propia API
Todo lo que toca internet está en `client/src/api/`. Pon la URL en `client/.env` (`VITE_API_URL=https://tu-api.com/api`) y ajusta las rutas en `auth.api.js` y `driver.api.js`. Nada más cambia.

| Método | Ruta | Qué hace |
|---|---|---|
| POST | /api/auth/login | {usuario,password,deviceId} → token |
| POST | /api/auth/logout | cierra la sesión |
| GET | /api/chofer/entregas | entregas pendientes, marcas de hoy |
| POST | /api/chofer/entregas/:id/evento | llegada_almacen · salida_almacen · entrega |
| GET | /api/chofer/alertas · POST /leidas | notificaciones |
| POST | /api/chofer/ubicacion | ubicación + datos del equipo (la IP la toma el servidor) |
| POST | /api/panel/entregas | la empresa asigna una entrega |
