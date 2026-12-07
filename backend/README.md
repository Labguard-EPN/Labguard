# Backend

API del proyecto hecha con Node.js, Express y MongoDB.

## Tecnologías

| Paquete | Para qué se usa |
|---|---|
| express | Servidor y rutas |
| mongoose | Conexión y modelos de MongoDB |
| dotenv | Leer las variables del archivo `.env` |
| cors | Permitir peticiones desde el frontend |
| bcrypt | Cifrar las contraseñas |
| jsonwebtoken | Crear y verificar los tokens de inicio de sesión (JWT) |

## Cómo ejecutarlo

1. Tener MongoDB instalado y encendido:
   ```bash
   sudo systemctl start mongod
   ```
2. Instalar las dependencias:
   ```bash
   cd backend
   npm install
   ```
3. Copiar `.env.example` como `.env` y completar los valores:
   ```bash
   cp .env.example .env
   ```
4. Arrancar el servidor:
   ```bash
   npm run dev   # se reinicia solo al guardar cambios
   npm start     # modo normal
   ```

Si todo está bien, en la consola sale:
```
Servidor en http://localhost:3000
Base de datos conectada
```

## Variables de entorno

| Variable | Ejemplo | Descripción |
|---|---|---|
| `PORT` | `3000` | Puerto del servidor |
| `MONGODB_URI` | `mongodb://localhost:27017/nombre_base` | Dirección de la base de datos |
| `JWT_SECRET` | `una-clave-larga` | Clave para firmar los tokens. Cada uno pone la suya |
| `JWT_EXPIRES_IN` | `8h` | Cuánto dura un token antes de expirar |
| `NODE_ENV` | `production` | Entorno de ejecución |
| `CORS_ORIGIN` | `https://mi-app.vercel.app` | Orígenes permitidos, separados por coma |

El archivo `.env` **no se sube a GitHub** (está en el `.gitignore`).

## Estructura

```
backend/
├── .env.example
├── package.json
└── src/
    ├── index.js                    # Servidor Express y rutas principales
    ├── config/
    │   └── db.js                   # Conexión a MongoDB
    ├── models/
    │   └── Usuario.js              # Modelo de usuario
    ├── controllers/
    │   └── auth.controller.js      # Registro, login y perfil
    ├── middlewares/
    │   └── auth.js                 # Verificación de token y de rol
    └── routes/
        └── auth.routes.js          # Rutas de /api/auth
```

## Modelo Usuario

| Campo | Tipo | Detalle |
|---|---|---|
| nombre | String | Obligatorio |
| apellido | String | Obligatorio |
| cedula | String | Obligatorio, único |
| email | String | Obligatorio, único, se guarda en minúsculas |
| password | String | Obligatorio, se guarda cifrada con bcrypt |
| rol | String | `administrador`, `docente` o `estudiante` (por defecto `estudiante`) |
| activo | Boolean | Por defecto `true`. Si es `false` no puede iniciar sesión |

También se guardan `createdAt` y `updatedAt` automáticamente.

## Rutas

### POST `/api/auth/registro`

Crea un usuario.

```json
{
  "nombre": "Ana",
  "apellido": "Pérez",
  "cedula": "0102030405",
  "email": "ana@test.com",
  "password": "12345678",
  "rol": "docente"
}
```

Respuestas:
- `201` → `{ "mensaje": "Usuario registrado", "id": "..." }`
- `400` → el email o la cédula ya están registrados

### POST `/api/auth/login`

Inicia sesión y devuelve el token.

```json
{
  "email": "ana@test.com",
  "password": "12345678"
}
```

Respuestas:
- `200` → `{ "mensaje": "Inicio de sesión correcto", "token": "eyJhbGci..." }`
- `401` → credenciales incorrectas o usuario desactivado

### GET `/api/auth/perfil`

Devuelve los datos del usuario que inició sesión (sin la contraseña). Necesita el token en el header:

```
Authorization: Bearer <token>
```

Respuestas:
- `200` → datos del usuario
- `401` → no se envió el token, o es falso o está expirado

## Proteger rutas

En `src/middlewares/auth.js` hay dos middlewares:

- `verificarToken`: deja pasar solo si la petición trae un token válido. Guarda los datos del token en `req.usuario` (`id` y `rol`).
- `verificarRol(...roles)`: deja pasar solo a los roles indicados. Va siempre después de `verificarToken`.

Ejemplo:

```js
import { verificarToken, verificarRol } from '../middlewares/auth.js'

// Cualquier usuario con sesión iniciada
router.get('/laboratorios', verificarToken, listarLaboratorios)

// Solo el administrador
router.post('/usuarios', verificarToken, verificarRol('administrador'), crearUsuario)

// Administrador o docente
router.put('/laboratorios/:id', verificarToken, verificarRol('administrador', 'docente'), actualizarLaboratorio)
```

## Pendiente

- Por ahora el registro está abierto: cualquiera puede registrarse y elegir su rol, incluso `administrador`. Según el Sprint 1, solo el administrador debe crear usuarios. Cuando ya exista el primer administrador, hay que proteger la ruta así:
  ```js
  router.post('/registro', verificarToken, verificarRol('administrador'), registrar)
  ```
- Faltan los módulos del Sprint 1: gestión de usuarios, laboratorios, dispositivos biométricos y enrolamiento de huellas.

## Commits

Los mensajes de commit siguen [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/):

| Commit | Descripción |
|---|---|
| `chore(backend): configuración inicial del proyecto` | Express, CORS, dotenv, MongoDB, bcrypt, jsonwebtoken y variables de entorno |
| `feat(backend): agregar sistema de login con JWT` | Modelo de usuario, registro, login, perfil y middlewares de token y rol |

## Despliegue en producción

| Parte | Plataforma |
|---|---|
| Base de datos | MongoDB Atlas (cluster gratuito M0) |
| Backend | Render (Web Service) |
| Frontend | Vercel |

1. **Atlas**: crear el cluster, un usuario de base de datos y permitir el acceso desde `0.0.0.0/0` en *Network Access*. Copiar la cadena `mongodb+srv://...` y agregar el nombre de la base antes del `?`.
2. **Render**: *New → Web Service* desde el repositorio, con *Root Directory* `backend`, *Build Command* `npm install` y *Start Command* `npm start`. Cargar las variables `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV=production` y `CORS_ORIGIN`. Render asigna `PORT` por su cuenta.
3. **Vercel**: importar el repositorio con *Root Directory* `frontend` (Vite se detecta solo) y la variable `VITE_API_URL=https://<servicio>.onrender.com/api`.
4. Poner la URL de Vercel en `CORS_ORIGIN` de Render y volver a desplegar.

Para comprobarlo: `https://<servicio>.onrender.com/api/health` debe responder `{"status":"ok"}`.
