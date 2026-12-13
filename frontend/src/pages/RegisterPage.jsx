import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (user) return <Navigate to="/anuncios" replace />;

  const manejarSubmit = async (e) => {
    e.preventDefault();
    const nuevosErrores = {};
    if (nombre.trim().length < 3) nuevosErrores.nombre = 'Ingresa tu nombre (mínimo 3 caracteres).';
    if (!EMAIL_REGEX.test(email.trim())) nuevosErrores.email = 'Ingresa un correo válido.';
    if (password.length < 6) nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres.';
    if (confirmar !== password) nuevosErrores.confirmar = 'Las contraseñas no coinciden.';
    setErrores(nuevosErrores);
    setErrorServidor('');
    if (Object.keys(nuevosErrores).length > 0) return;

    setEnviando(true);
    try {
      await register({ nombre: nombre.trim(), email: email.trim().toLowerCase(), password });
      navigate('/anuncios', { replace: true });
    } catch (err) {
      setErrorServidor(err.message);
      setEnviando(false);
    }
  };

  const claseCampo = (campo) => `campo ${errores[campo] ? 'campo-error' : ''}`;

  return (
    <div className="pagina-auth">
      <form className="formulario auth-card" onSubmit={manejarSubmit} noValidate>
        <h1>Crear cuenta</h1>
        <p className="texto-suave">Regístrate para publicar anuncios en la Laguna.</p>

        {errorServidor && <div className="alerta alerta-error">{errorServidor}</div>}

        <div className={claseCampo('nombre')}>
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          {errores.nombre && <small>{errores.nombre}</small>}
        </div>

        <div className={claseCampo('email')}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errores.email && <small>{errores.email}</small>}
        </div>

        <div className={claseCampo('password')}>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errores.password && <small>{errores.password}</small>}
        </div>

        <div className={claseCampo('confirmar')}>
          <label htmlFor="confirmar">Confirmar contraseña</label>
          <input
            id="confirmar"
            type="password"
            autoComplete="new-password"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
          />
          {errores.confirmar && <small>{errores.confirmar}</small>}
        </div>

        <button type="submit" className="btn btn-primario btn-bloque" disabled={enviando}>
          {enviando ? 'Creando cuenta...' : 'Registrarme'}
        </button>

        <p className="auth-pie">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </div>
  );
}
