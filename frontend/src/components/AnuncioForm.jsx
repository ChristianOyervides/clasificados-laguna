import { useState } from 'react';
import { CATEGORIAS, ESTADOS, ETIQUETAS_ESTADO, MUNICIPIOS } from '../utils/catalogos';

const validar = ({ titulo, descripcion, precio, categoria, estado, municipio, contacto }) => {
  const errores = {};
  if (titulo.trim().length < 3) errores.titulo = 'El título debe tener al menos 3 caracteres.';
  if (titulo.trim().length > 100) errores.titulo = 'El título no puede pasar de 100 caracteres.';
  if (descripcion.trim().length < 10) errores.descripcion = 'La descripción debe tener al menos 10 caracteres.';
  if (precio === '' || Number.isNaN(Number(precio))) errores.precio = 'Ingresa un precio válido.';
  else if (Number(precio) < 0) errores.precio = 'El precio no puede ser negativo.';
  if (!CATEGORIAS.includes(categoria)) errores.categoria = 'Selecciona una categoría.';
  if (!ESTADOS.includes(estado)) errores.estado = 'Selecciona un estado.';
  if (!MUNICIPIOS.includes(municipio)) errores.municipio = 'Selecciona un municipio.';
  if (contacto.trim().length < 7) errores.contacto = 'Agrega un teléfono, WhatsApp o nombre de contacto.';
  return errores;
};

export default function AnuncioForm({ valoresIniciales = {}, textoBoton, onSubmit, onCancel }) {
  const [titulo, setTitulo] = useState(valoresIniciales.titulo || '');
  const [descripcion, setDescripcion] = useState(valoresIniciales.descripcion || '');
  const [precio, setPrecio] = useState(valoresIniciales.precio ?? '');
  const [categoria, setCategoria] = useState(valoresIniciales.categoria || '');
  const [estado, setEstado] = useState(valoresIniciales.estado || 'disponible');
  const [municipio, setMunicipio] = useState(valoresIniciales.municipio || '');
  const [contacto, setContacto] = useState(valoresIniciales.contacto || '');
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  const manejarSubmit = async (e) => {
    e.preventDefault();
    const datos = { titulo, descripcion, precio, categoria, estado, municipio, contacto };
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    setErrorServidor('');
    if (Object.keys(nuevosErrores).length > 0) return;

    setEnviando(true);
    try {
      await onSubmit({
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        precio: Number(precio),
        categoria,
        estado,
        municipio,
        contacto: contacto.trim()
      });
    } catch (err) {
      setErrorServidor(err.message);
      setEnviando(false);
    }
  };

  const claseCampo = (campo) => `campo ${errores[campo] ? 'campo-error' : ''}`;

  return (
    <form className="formulario" onSubmit={manejarSubmit} noValidate>
      {errorServidor && <div className="alerta alerta-error">{errorServidor}</div>}

      <div className={claseCampo('titulo')}>
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ej. Bicicleta de montaña rodada 29"
          maxLength={100}
        />
        {errores.titulo && <small>{errores.titulo}</small>}
      </div>

      <div className={claseCampo('descripcion')}>
        <label htmlFor="descripcion">Descripción</label>
        <textarea
          id="descripcion"
          rows={4}
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Describe el estado, características y condiciones de entrega."
        />
        {errores.descripcion && <small>{errores.descripcion}</small>}
      </div>

      <div className="fila">
        <div className={claseCampo('precio')}>
          <label htmlFor="precio">Precio (MXN)</label>
          <input
            id="precio"
            type="number"
            min="0"
            step="1"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="0"
          />
          {errores.precio && <small>{errores.precio}</small>}
        </div>

        <div className={claseCampo('categoria')}>
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Selecciona...</option>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errores.categoria && <small>{errores.categoria}</small>}
        </div>
      </div>

      <div className="fila">
        <div className={claseCampo('municipio')}>
          <label htmlFor="municipio">Municipio</label>
          <select id="municipio" value={municipio} onChange={(e) => setMunicipio(e.target.value)}>
            <option value="">Selecciona...</option>
            {MUNICIPIOS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          {errores.municipio && <small>{errores.municipio}</small>}
        </div>

        <div className={claseCampo('estado')}>
          <label htmlFor="estado">Estado</label>
          <select id="estado" value={estado} onChange={(e) => setEstado(e.target.value)}>
            {ESTADOS.map((s) => (
              <option key={s} value={s}>{ETIQUETAS_ESTADO[s]}</option>
            ))}
          </select>
          {errores.estado && <small>{errores.estado}</small>}
        </div>
      </div>

      <div className={claseCampo('contacto')}>
        <label htmlFor="contacto">Contacto</label>
        <input
          id="contacto"
          value={contacto}
          onChange={(e) => setContacto(e.target.value)}
          placeholder="Ej. 871-123-4567 / Juan Pérez"
        />
        {errores.contacto && <small>{errores.contacto}</small>}
      </div>

      <div className="acciones">
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={enviando}>
            Cancelar
          </button>
        )}
        <button type="submit" className="btn btn-primario" disabled={enviando}>
          {enviando ? 'Guardando...' : textoBoton}
        </button>
      </div>
    </form>
  );
}
