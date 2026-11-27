import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import {
  campoObligatorio,
  validarEmail
} from '../utils/validaciones';

function Login() {
  const { iniciarSesion, autenticado } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (autenticado) {
    return <Navigate to="/" replace />;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError('');

    if (!campoObligatorio(email) || !campoObligatorio(password)) {
      setError('CompletÃ¡ todos los campos.');
      return;
    }

    if (!validarEmail(email)) {
      setError('IngresÃ¡ un correo electrÃ³nico vÃ¡lido.');
      return;
    }

    const resultado = await iniciarSesion(email, password);

    if (!resultado.exito) {
      setError(resultado.mensaje);
      return;
    }

    navigate('/');
  }

  return (
    <section className="pagina-auth">
      <div className="formulario-auth">
        <h1>Â¡Bienvenido de nuevo!</h1>
        <p>IniciÃ¡ sesiÃ³n para continuar disfrutando de Vivi Show.</p>

        <form onSubmit={manejarEnvio}>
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
            placeholder="IngresÃ¡ tu contraseÃ±a"
            required
          />

          {error && <p className="mensaje-error">{error}</p>}

          <button type="submit">Iniciar sesiÃ³n</button>
        </form>

        <p>
          Â¿TodavÃ­a no tenÃ©s cuenta?{' '}
          <Link to="/registro">Registrate</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;

