import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const [abierto, setAbierto] = useState(false);
  const navigate = useNavigate();

  const cerrarMenu = () => setAbierto(false);

  const cerrarSesion = () => {
    logout();
    cerrarMenu();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="marca" onClick={cerrarMenu}>
          Clasificados Laguna
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${abierto ? 'abierto' : ''}`}>
          <NavLink to="/" end onClick={cerrarMenu}>Inicio</NavLink>
          <NavLink to="/anuncios" onClick={cerrarMenu}>Tablero</NavLink>
          {user && <NavLink to="/publicar" onClick={cerrarMenu}>Publicar</NavLink>}

          {user ? (
            <div className="sesion">
              <span className="usuario">
                {user.nombre}
                <span className={`rol rol-${user.role}`}>{isAdmin ? 'Admin' : 'Usuario'}</span>
              </span>
              <button type="button" className="btn btn-ghost" onClick={cerrarSesion}>
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="sesion">
              <NavLink to="/login" onClick={cerrarMenu}>Iniciar sesión</NavLink>
              <Link to="/registro" className="btn btn-primario" onClick={cerrarMenu}>
                Registrarse
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
