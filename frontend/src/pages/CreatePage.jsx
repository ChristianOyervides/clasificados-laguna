import { useNavigate } from 'react-router-dom';
import AnuncioForm from '../components/AnuncioForm';
import { createAnuncio } from '../services/api';

export default function CreatePage() {
  const navigate = useNavigate();

  const publicar = async (datos) => {
    const nuevo = await createAnuncio(datos);
    navigate(nuevo?._id ? `/anuncios/${nuevo._id}` : '/anuncios');
  };

  return (
    <div className="pagina-formulario">
      <h1>Publicar anuncio</h1>
      <p className="texto-suave">Llena los datos y tu anuncio aparecerá en el tablero.</p>
      <AnuncioForm textoBoton="Publicar" onSubmit={publicar} onCancel={() => navigate('/anuncios')} />
    </div>
  );
}
