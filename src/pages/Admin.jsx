import { useState } from 'react';

import { usePeliculas } from '../context/PeliculasContext';

import FormularioPelicula from '../components/admin/FormularioPelicula';
import TablaPeliculas from '../components/admin/TablaPeliculas';
import FormularioCategoria from '../components/admin/FormularioCategoria';
import TablaCategorias from '../components/admin/TablaCategorias';

function Admin() {
  const {
    peliculas,
    categorias,
    agregarPelicula,
    editarPelicula,
    eliminarPelicula,
    agregarCategoria,
    editarCategoria,
    eliminarCategoria
  } = usePeliculas();

  const [seccion, setSeccion] = useState('peliculas');

  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);

  async function guardarPelicula(datos) {
    if (peliculaSeleccionada) {
      await editarPelicula(peliculaSeleccionada.id, datos);
    } else {
      await agregarPelicula(datos);
    }

    setPeliculaSeleccionada(null);
  }

  async function manejarEliminarPelicula(id) {
    const confirmar = window.confirm(
      'Â¿EstÃ¡s seguro de que querÃ©s eliminar este contenido?'
    );

    if (confirmar) {
      await eliminarPelicula(id);

      if (peliculaSeleccionada?.id === id) {
        setPeliculaSeleccionada(null);
      }
    }
  }

  async function guardarCategoria(nombre) {
    const nombreExiste = categorias.some(
      (categoria) =>
        categoria.nombre.toLowerCase() === nombre.toLowerCase() &&
        categoria.id !== categoriaSeleccionada?.id
    );

    if (nombreExiste) {
      window.alert('Ya existe una categorÃ­a con ese nombre.');
      return;
    }

    if (categoriaSeleccionada) {
      await editarCategoria(categoriaSeleccionada.id, { nombre });
    } else {
      await agregarCategoria({ nombre });
    }

    setCategoriaSeleccionada(null);
  }

  async function manejarEliminarCategoria(id) {
    const confirmar = window.confirm(
      'Â¿Eliminar esta categorÃ­a? TambiÃ©n se quitarÃ¡ de las pelÃ­culas y series asociadas.'
    );

    if (confirmar) {
      await eliminarCategoria(id);

      if (categoriaSeleccionada?.id === id) {
        setCategoriaSeleccionada(null);
      }
    }
  }

  return (
    <section className="pagina-admin">

      <div className="admin-encabezado">
        <div>
          <span className="admin-etiqueta">ADMINISTRACIÃ“N</span>
          <h1>Panel de administraciÃ³n</h1>
          <p>GestionÃ¡ el catÃ¡logo de Vivi Show.</p>
        </div>
      </div>

      <div className="admin-resumen">
        <article className="admin-resumen-card">
          <span>PelÃ­culas y series</span>
          <strong>{peliculas.length}</strong>
        </article>

        <article className="admin-resumen-card">
          <span>CategorÃ­as</span>
          <strong>{categorias.length}</strong>
        </article>

        <article className="admin-resumen-card">
          <span>PelÃ­culas</span>
          <strong>
            {peliculas.filter((item) => item.tipo === 'pelicula').length}
          </strong>
        </article>

        <article className="admin-resumen-card">
          <span>Series</span>
          <strong>
            {peliculas.filter((item) => item.tipo === 'serie').length}
          </strong>
        </article>
      </div>

      <div className="admin-pestanas">
        <button
          type="button"
          className={seccion === 'peliculas' ? 'activa' : ''}
          onClick={() => setSeccion('peliculas')}
        >
          PelÃ­culas y series
        </button>

        <button
          type="button"
          className={seccion === 'categorias' ? 'activa' : ''}
          onClick={() => setSeccion('categorias')}
        >
          CategorÃ­as
        </button>
      </div>

      {seccion === 'peliculas' ? (
        <div className="admin-seccion">
          <div className="admin-seccion-encabezado">
            <div>
              <h2>GestiÃ³n del catÃ¡logo</h2>
              <p>AgregÃ¡, modificÃ¡ o eliminÃ¡ pelÃ­culas y series.</p>
            </div>
          </div>

          <FormularioPelicula
            peliculaInicial={peliculaSeleccionada}
            categorias={categorias}
            onGuardar={guardarPelicula}
            onCancelar={() => setPeliculaSeleccionada(null)}
          />

          <h3>Contenido registrado</h3>

          <TablaPeliculas
            peliculas={peliculas}
            categorias={categorias}
            alEditar={setPeliculaSeleccionada}
            alEliminar={manejarEliminarPelicula}
          />
        </div>
      ) : (
        <div className="admin-seccion">
          <div className="admin-seccion-encabezado">
            <div>
              <h2>GestiÃ³n de categorÃ­as</h2>
              <p>OrganizÃ¡ el catÃ¡logo mediante categorÃ­as.</p>
            </div>
          </div>

          <FormularioCategoria
            categoriaInicial={categoriaSeleccionada}
            onGuardar={guardarCategoria}
            onCancelar={() => setCategoriaSeleccionada(null)}
          />

          <h3>CategorÃ­as registradas</h3>

          <TablaCategorias
            categorias={categorias}
            peliculas={peliculas}
            alEditar={setCategoriaSeleccionada}
            alEliminar={manejarEliminarCategoria}
          />
        </div>
      )}

    </section>
  );
}

export default Admin;

