import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="estado-vista not-found">
      <p className="codigo">404</p>
      <h1>Esta página no existe</h1>
      <p className="texto-suave">Puede que el enlace esté mal escrito o que el anuncio ya no esté publicado.</p>
      <div className="acciones acciones-centro">
        <Link to="/" className="btn btn-ghost">Ir al inicio</Link>
        <Link to="/anuncios" className="btn btn-primario">Ver anuncios</Link>
      </div>
    </div>
  );
}
