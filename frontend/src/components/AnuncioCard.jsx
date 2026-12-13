import { Link } from 'react-router-dom';
import { ETIQUETAS_ESTADO, formatearPrecio } from '../utils/catalogos';

export default function AnuncioCard({ anuncio }) {
  return (
    <article className="card">
      <div className="card-top">
        <span className="categoria">{anuncio.categoria}</span>
        <span className={`badge badge-${anuncio.estado}`}>
          {ETIQUETAS_ESTADO[anuncio.estado] || anuncio.estado}
        </span>
      </div>
      <h3 className="card-titulo">{anuncio.titulo}</h3>
      <p className="precio">{formatearPrecio(anuncio.precio)}</p>
      <p className="municipio">{anuncio.municipio}</p>
      <Link to={`/anuncios/${anuncio._id}`} className="btn btn-secundario btn-bloque">
        Ver detalle
      </Link>
    </article>
  );
}
