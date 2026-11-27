import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import {
  campoObligatorio,
  validarEmail,
  validarPassword,
  coincidenPasswords
} from '../utils/validaciones';

function Registro() {
  const { registrarUsuario, autenticado } = useAuth();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmacion, setConfirmacion] = useState('');
  const [error, setError] = useState('');

  if (autenticado) {
    return <Navigate to="/" replace />;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError('');

    if (
      !campoObligatorio(nombre) ||
      !campoObligatorio(email) ||
      !campoObligatorio(password) ||
      !campoObligatorio(confirmacion)
    ) {
      setError('CompletÃ¡ todos los campos.');
      return;
    }

    if (!validarEmail(email)) {
      setError('IngresÃ¡ un correo electrÃ³nico vÃ¡lido.');
      return;
    }

    if (!validarPassword(password)) {
      setError('La contraseÃ±a debe tener al menos 6 caracteres.');
      return;
    }

    if (!coincidenPasswords(password, confirmacion)) {
      setError('Las contraseÃ±as no coinciden.');
      return;
    }

    const resultado = await registrarUsuario(nombre, email, password);

    if (!resultado.exito) {
      setError(resultado.mensaje);
      return;
    }

    navigate('/');
  }

  return (
    <section className="pagina-auth">
      <div className="formulario-auth">
        <h1>Crear una cuenta</h1>
        <p>Registrate para descubrir tu prÃ³ximo contenido favorito.</p>

        <form onSubmit={manejarEnvio}>
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            placeholder="Tu nombre"
            required
          />

          <label htmlFor="email">Correo electrÃ³nico</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            placeholder="tu@email.com"
            required
          />

          <label htmlFor="password">ContraseÃ±a</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(evento) => setPassword(evento.target.value)}
            placeholder="MÃ­nimo 6 caracteres"
            minLength={6}
            required
          />

          <label htmlFor="confirmacion">Confirmar contraseÃ±a</label>
          <input
            id="confirmacion"
            type="password"
            value={confirmacion}
            onChange={(evento) => setConfirmacion(evento.target.value)}
            placeholder="RepetÃ­ tu contraseÃ±a"
            required
          />

          {error && <p className="mensaje-error">{error}</p>}

          <button type="submit">Crear cuenta</button>
        </form>

        <p>
          Â¿Ya tenÃ©s una cuenta?{' '}
          <Link to="/login">IniciÃ¡ sesiÃ³n</Link>
        </p>
      </div>
    </section>
  );
}

export default Registro;

