# Vivi Show

Aplicación web para explorar películas y series, guardar favoritos y administrar un catálogo por categorías.

## Integrantes

- Ceballos Leandro
- Mijael Ayala

## Tecnologías y arquitectura

- **Frontend:** React, Vite, React Router y CSS. La UI usa contextos y hooks para sesión, catálogo y favoritos.
- **Backend:** API REST con Node.js y Express, organizada en `backend/routes`, `backend/models` y `backend/seed.js`.
- **Base de datos:** MongoDB mediante Mongoose. Al iniciar, una base vacía recibe el catálogo de `backend/data`.
- **Comunicación:** `fetch` desde `src/services/api.js`; configura su base con `VITE_API_URL`.

## Ejecución local

Requisitos: Node.js 20 o superior, npm y una instancia de MongoDB accesible.

1. Instalar las dependencias del frontend: `npm install`.
2. Instalar las dependencias del backend: `npm --prefix backend install`.
3. Copiar `backend/.env.example` a `backend/.env` y configurar `MONGODB_URI`, `PORT` y `CORS_ORIGIN`.
4. Copiar `.env.example` a `.env` (o `.env.local`) y establecer `VITE_API_URL=http://localhost:3000/api`.
5. Iniciar la API: `npm run backend:dev`.
6. En otra terminal, iniciar React: `npm run dev`.

La API incluye `GET /api/health` para comprobar disponibilidad y conexión a MongoDB.

## Despliegue en Vercel

El repositorio está preparado para publicar frontend y backend como **dos proyectos Vercel conectados al mismo repositorio**. La base MongoDB debe estar disponible por Internet (por ejemplo, MongoDB Atlas), y el acceso de red debe permitir conexiones desde Vercel.

### API (proyecto backend)

1. En Vercel, importa el repositorio y asigna **Root Directory** a `backend`.
2. Deja que Vercel detecte Express/Node.js; usa `npm install` como instalación y no configures un comando de salida estática.
3. En **Settings → Environment Variables**, agrega:
   - `MONGODB_URI`: la URI completa de MongoDB Atlas.
   - `CORS_ORIGIN`: el origen del frontend, por ejemplo `https://vivi-show.vercel.app` (sin `/` final).
4. Despliega. La API exporta la aplicación Express como función de Vercel y abre la conexión a MongoDB bajo demanda.
5. Comprueba `https://<dominio-api>/api/health` y confirma que la respuesta indique `"database":"conectada"`.

Las instancias serverless pueden abrir varias conexiones a MongoDB; el proyecto reutiliza la conexión dentro de cada instancia caliente. En Atlas conviene configurar el Network Access para permitir conexiones de Vercel. Si la lista de IP de salida de tu plan de hosting no es fija, Atlas puede requerir permitir `0.0.0.0/0`; usa credenciales de base con permisos mínimos y una contraseña fuerte.

### Frontend (proyecto raíz)

1. Importa nuevamente el repositorio como un segundo proyecto Vercel y deja **Root Directory** en la raíz del repositorio.
2. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.
3. En **Settings → Environment Variables**, agrega `VITE_API_URL=https://<dominio-api>/api` y reemplaza el dominio por el asignado a la API.
4. Despliega. `vercel.json` ya configura el fallback a `index.html` para permitir abrir directamente las rutas de React Router.
5. Si Vercel asigna otro dominio al frontend, actualiza `CORS_ORIGIN` en el proyecto backend con ese origen y vuelve a desplegar la API.

No se deben agregar comillas a los valores de las variables de entorno. Después de cambiar una variable de Vite, es necesario crear un nuevo despliegue porque se incorpora durante la compilación del frontend.

## Endpoints principales

| Método | Ruta | Acción |
|---|---|---|
| GET, POST | `/api/peliculas` | Listar y crear películas/series |
| GET, PUT, DELETE | `/api/peliculas/:id` | Consultar, actualizar y eliminar un contenido |
| GET, POST | `/api/categorias` | Listar y crear categorías |
| GET, PUT, DELETE | `/api/categorias/:id` | Consultar, actualizar y eliminar una categoría |
| POST | `/api/usuarios/login` | Iniciar sesión |
| POST | `/api/usuarios/registro` | Registrar usuario común |
| GET | `/api/usuarios` | Listar usuarios sin contraseñas |
| PUT | `/api/usuarios/:id/favoritos` | Actualizar favoritos |
| GET | `/api/health` | Estado de API y base de datos |

## Usuarios de demostración

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@vivi.com` | `admin123` |
| Usuario | `usuario@vivi.com` | `usuario123` |

El registro público siempre crea usuarios con rol `usuario`.

## URLs de publicación

Completar después de desplegar:

- Frontend: pendiente.
- Backend: pendiente.

## Capturas

Las capturas actuales están en `public/capturas/`:

- Inicio: ![Inicio y catálogo](public/capturas/inicio.PNG)
- Login: ![Inicio de sesión](public/capturas/login.PNG)
- Favoritos: ![Favoritos](public/capturas/favoritos.PNG)
- Detalle: ![Detalle](public/capturas/detalle.PNG)
- Administración: ![Panel administrativo](public/capturas/admin.PNG)
