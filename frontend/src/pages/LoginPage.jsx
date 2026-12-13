import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isMock } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from || '/anuncios';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (user) return <Navigate to={destino} replace />;

  const manejarSubmit = async (e) => {
    e.preventDefault();
    const nuevosErrores = {};
    if (!EMAIL_REGEX.test(email.trim())) nuevosErrores.email = 'Ingresa un correo válido.';
    if (!password) nuevosErrores.password = 'Ingresa tu contraseña.';
    setErrores(nuevosErrores);
    setErrorServidor('');
    if (Object.keys(nuevosErrores).length > 0) return;

    setEnviando(true);
    try {
      await login({ email: email.trim().toLowerCase(), password });
      navigate(destino, { replace: true });
    } catch (err) {
      setErrorServidor(err.message);
      setEnviando(false);
    }
  };

  return (
    <div className="pagina-auth">
      <form className="formulario auth-card" onSubmit={manejarSubmit} noValidate>
        <h1>Iniciar sesión</h1>
        <p className="texto-suave">Entra para publicar y administrar tus anuncios.</p>

        {errorServidor && <div className="alerta alerta-error">{errorServidor}</div>}

        <div className={`campo ${errores.email ? 'campo-error' : ''}`}>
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

        <div className={`campo ${errores.password ? 'campo-error' : ''}`}>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errores.password && <small>{errores.password}</small>}
        </div>

        <button type="submit" className="btn btn-primario btn-bloque" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Iniciar sesión'}
        </button>

        <p className="auth-pie">
          ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
        </p>

        {isMock && (
          <div className="alerta alerta-info">
            Modo de prueba: admin@laguna.com / admin123 o user@laguna.com / user123
          </div>
        )}
      </form>
    </div>
  );
}
