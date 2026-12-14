import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AnuncioCard from '../components/AnuncioCard';
import { useAuth } from '../context/AuthContext';
import { getAnuncios } from '../services/api';
import { ESTADOS, ETIQUETAS_ESTADO, MUNICIPIOS } from '../utils/catalogos';

export default function BoardPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const estado = searchParams.get('estado') || '';
  const municipio = searchParams.get('municipio') || '';

  const [anuncios, setAnuncios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [reintento, setReintento] = useState(0);

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError('');

    getAnuncios({ estado, municipio })
      .then((datos) => {
        if (activo) setAnuncios(Array.isArray(datos) ? datos : []);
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
  }, [estado, municipio, reintento]);

  const cambiarFiltro = (e) => {
    const { name, value } = e.target;
    const params = new URLSearchParams(searchParams);
    if (value) params.set(name, value);
    else params.delete(name);
    setSearchParams(params);
  };

  const limpiar = () => setSearchParams({});
  const hayFiltros = Boolean(estado || municipio);

  return (
    <div>
      <div className="encabezado-pagina">
        <div>
          <h1>Tablero de anuncios</h1>
          <p className="texto-suave">Filtra por estado y municipio para encontrar lo que buscas.</p>
        </div>
        {user && <Link to="/publicar" className="btn btn-primario">Publicar anuncio</Link>}
      </div>

      <div className="filtros">
        <div className="campo">
          <label htmlFor="filtro-estado">Estado</label>
          <select id="filtro-estado" name="estado" value={estado} onChange={cambiarFiltro}>
            <option value="">Todos</option>
            {ESTADOS.map((s) => (
              <option key={s} value={s}>{ETIQUETAS_ESTADO[s]}</option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="filtro-municipio">Municipio</label>
          <select id="filtro-municipio" name="municipio" value={municipio} onChange={cambiarFiltro}>
            <option value="">Todos</option>
            {MUNICIPIOS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        {hayFiltros && (
          <button type="button" className="btn btn-ghost" onClick={limpiar}>
            Limpiar filtros
          </button>
        )}
      </div>

      {cargando && <div className="estado-vista">Cargando...</div>}

      {!cargando && error && (
        <div className="estado-vista estado-error">
          <p>Error al cargar: {error}</p>
          <button type="button" className="btn btn-secundario" onClick={() => setReintento((n) => n + 1)}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && anuncios.length === 0 && (
        <div className="estado-vista">
          <p>No hay anuncios disponibles{hayFiltros ? ' con esos filtros' : ''}.</p>
          {hayFiltros && (
            <button type="button" className="btn btn-secundario" onClick={limpiar}>
              Ver todos
            </button>
          )}
        </div>
      )}

      {!cargando && !error && anuncios.length > 0 && (
        <>
          <p className="contador">
            {anuncios.length} {anuncios.length === 1 ? 'anuncio encontrado' : 'anuncios encontrados'}
          </p>
          <div className="grid">
            {anuncios.map((anuncio) => (
              <AnuncioCard key={anuncio._id} anuncio={anuncio} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
