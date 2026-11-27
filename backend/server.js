import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import peliculasRouter from './routes/peliculas.js';
import categoriasRouter from './routes/categorias.js';
import usuariosRouter from './routes/usuarios.js';
import { seed } from './seed.js';

dotenv.config();
const app = express();
const allowedOrigins = process.env.CORS_ORIGIN?.split(',').map((origin) => origin.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins?.length ? allowedOrigins : true }));
app.use(express.json({ limit: '1mb' }));

let databaseReady;
async function connectDatabase() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGODB_URI) throw new Error('Falta configurar MONGODB_URI');
  if (!databaseReady) {
    databaseReady = mongoose.connect(process.env.MONGODB_URI)
      .then(seed)
      .catch((error) => {
        databaseReady = undefined;
        throw error;
      });
  }
  await databaseReady;
}

// Con Vercel, cada instancia serverless prepara su conexión al recibir una solicitud.
// En desarrollo local, el servidor conecta antes de empezar a escuchar.
app.use(async (_req, _res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
});
app.get('/api/health', (_req, res) => res.json({ estado: 'ok', database: mongoose.connection.readyState === 1 ? 'conectada' : 'desconectada' }));
app.use('/api/peliculas', peliculasRouter);
app.use('/api/categorias', categoriasRouter);
app.use('/api/usuarios', usuariosRouter);
app.use((req, res) => res.status(404).json({ mensaje: `Ruta no encontrada: ${req.method} ${req.path}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ mensaje: err.message || 'Error interno del servidor' });
});

export default app;

if (!process.env.VERCEL) {
  const port = process.env.PORT || 3000;
  try {
    await connectDatabase();
    app.listen(port, () => console.log(`API escuchando en ${port}`));
  } catch (error) {
    console.error('No se pudo iniciar la API:', error);
    process.exitCode = 1;
  }
}

