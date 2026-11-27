import { readFile } from 'node:fs/promises';
import Pelicula from './models/Pelicula.js';
import Categoria from './models/Categoria.js';
import Usuario from './models/Usuario.js';

const datosIniciales = {
  peliculas: () => readFile(new URL('./data/peliculas.json', import.meta.url), 'utf8'),
  categorias: () => readFile(new URL('./data/categorias.json', import.meta.url), 'utf8'),
  usuarios: () => readFile(new URL('./data/usuarios.json', import.meta.url), 'utf8')
};

export async function seed() {
  for (const [Model, clave] of [
    [Pelicula, 'peliculas'],
    [Categoria, 'categorias'],
    [Usuario, 'usuarios']
  ]) {
    if (await Model.countDocuments() === 0) {
      const rows = JSON.parse(await datosIniciales[clave]());
      await Model.insertMany(rows);
      console.log(`Seed ${Model.modelName}: ${rows.length} registros`);
    }
  }
}
