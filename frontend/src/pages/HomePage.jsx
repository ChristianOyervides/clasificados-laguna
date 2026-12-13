import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BENEFICIOS = [
  {
    titulo: 'Todo en un solo lugar',
    texto: 'Deja de buscar entre grupos de Facebook y estados de WhatsApp. Los anuncios de la Comarca Lagunera, en un tablero ordenado.'
  },
  {
    titulo: 'Filtra por tu zona',
    texto: 'Encuentra lo que buscas en Torreón, Gómez Palacio, Lerdo o Matamoros y revisa si sigue disponible.'
  },
  {
    titulo: 'Publica en minutos',
    texto: 'Crea tu cuenta, llena un formulario sencillo y tu anuncio queda visible con tus datos de contacto.'
  }
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <span className="hero-etiqueta">Comarca Lagunera</span>
        <h1>Compra, vende y ofrece servicios cerca de ti</h1>
        <p>
          Clasificados Laguna reúne los anuncios de la región en un tablero con precio, estado y
          contacto directo, para que vendedores y compradores se encuentren sin intermediarios.
        </p>
        <div className="hero-acciones">
          <Link to="/anuncios" className="btn btn-primario btn-grande">Ver anuncios</Link>
          <Link to={user ? '/publicar' : '/registro'} className="btn btn-secundario btn-grande">
            {user ? 'Publicar anuncio' : 'Crear cuenta'}
          </Link>
        </div>
      </section>

      <section className="beneficios">
        {BENEFICIOS.map((b) => (
          <article key={b.titulo} className="beneficio">
            <h3>{b.titulo}</h3>
            <p>{b.texto}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
