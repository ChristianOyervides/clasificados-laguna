import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { deleteAnuncio, getAnuncioById } from '../services/api';
import { ETIQUETAS_ESTADO, extraerTelefono, formatearFecha, formatearPrecio, obtenerAutorId } from '../utils/catalogos';

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [anuncio, setAnuncio] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [errorAccion, setErrorAccion] = useState('');
  const [confirmando, setConfirmando] = useState(false);
  const [eliminando, setEliminando] = useState(false);

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError('');

    getAnuncioById(id)
      .then((datos) => {
        if (activo) setAnuncio(datos);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  const eliminar = async () => {
    setEliminando(true);
    setErrorAccion('');
    try {
      await deleteAnuncio(id);
      navigate('/anuncios', { replace: true });
    } catch (err) {
      setErrorAccion(err.message);
      setEliminando(false);
      setConfirmando(false);
    }
  };

  if (cargando) return <div className="estado-vista">Cargando...</div>;

  if (error) {
    return (
      <div className="estado-vista estado-error">
        <p>Error al cargar: {error}</p>
        <Link to="/anuncios" className="btn btn-secundario">Volver al tablero</Link>
      </div>
    );
  }

  const puedeEditar = user && (isAdmin || obtenerAutorId(anuncio) === user.id);
  const telefono = extraerTelefono(anuncio.contacto);
  const mensajeWhatsApp = encodeURIComponent(
    `Hola, vi tu anuncio "${anuncio.titulo}" en Clasificados Laguna y me interesa. ¿Sigue disponible?`
  );

  return (
    <div className="detalle">
      <Link to="/anuncios" className="volver">Volver al tablero</Link>

      <article className="detalle-card">
        <div className="card-top">
          <span className="categoria">{anuncio.categoria}</span>
          <span className={`badge badge-${anuncio.estado}`}>
            {ETIQUETAS_ESTADO[anuncio.estado] || anuncio.estado}
          </span>
        </div>

        <h1>{anuncio.titulo}</h1>
        <p className="precio precio-grande">{formatearPrecio(anuncio.precio)}</p>

        <dl className="datos">
          <div>
            <dt>Municipio</dt>
            <dd>{anuncio.municipio}</dd>
          </div>
          <div>
            <dt>Publicado</dt>
            <dd>{formatearFecha(anuncio.createdAt)}</dd>
          </div>
        </dl>

        <h2>Descripción</h2>
        <p className="descripcion">{anuncio.descripcion}</p>

        <div className="contacto">
          <h2>Contacto</h2>
          <p>{anuncio.contacto}</p>
          {telefono && (
            <div className="contacto-acciones">
              <a
                href={`https://wa.me/${telefono}?text=${mensajeWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Enviar WhatsApp
              </a>
              <a href={`tel:+${telefono}`} className="btn btn-secundario">
                Llamar
              </a>
            </div>
          )}
        </div>

        {errorAccion && <div className="alerta alerta-error">{errorAccion}</div>}

        {(puedeEditar || isAdmin) && (
          <div className="acciones">
            {puedeEditar && (
              <Link to={`/anuncios/${anuncio._id}/editar`} className="btn btn-secundario">
                Editar
              </Link>
            )}
            {isAdmin && !confirmando && (
              <button type="button" className="btn btn-peligro" onClick={() => setConfirmando(true)}>
                Eliminar
              </button>
            )}
            {isAdmin && confirmando && (
              <div className="confirmar">
                <span>¿Eliminar este anuncio definitivamente?</span>
                <button type="button" className="btn btn-ghost" onClick={() => setConfirmando(false)} disabled={eliminando}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-peligro" onClick={eliminar} disabled={eliminando}>
                  {eliminando ? 'Eliminando...' : 'Sí, eliminar'}
                </button>
              </div>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
