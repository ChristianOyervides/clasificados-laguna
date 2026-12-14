import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AnuncioForm from '../components/AnuncioForm';
import { useAuth } from '../context/AuthContext';
import { getAnuncioById, updateAnuncio } from '../services/api';
import { obtenerAutorId } from '../utils/catalogos';

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [anuncio, setAnuncio] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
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

  const guardar = async (datos) => {
    await updateAnuncio(id, datos);
    navigate(`/anuncios/${id}`);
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

  if (!isAdmin && obtenerAutorId(anuncio) !== user?.id) {
    return (
      <div className="estado-vista estado-error">
        <p>Solo el autor del anuncio o un administrador pueden editarlo.</p>
        <Link to={`/anuncios/${id}`} className="btn btn-secundario">Volver al anuncio</Link>
      </div>
    );
  }

  return (
    <div className="pagina-formulario">
      <h1>Editar anuncio</h1>
      <p className="texto-suave">Actualiza la información o cambia el estado del anuncio.</p>
      <AnuncioForm
        valoresIniciales={anuncio}
        textoBoton="Guardar cambios"
        onSubmit={guardar}
        onCancel={() => navigate(`/anuncios/${id}`)}
      />
    </div>
  );
}
