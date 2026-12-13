export const ESTADOS = ['disponible', 'reservado', 'vendido'];

export const ETIQUETAS_ESTADO = {
  disponible: 'Disponible',
  reservado: 'Reservado',
  vendido: 'Vendido'
};

export const MUNICIPIOS = ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros'];

export const CATEGORIAS = [
  'Electrónica',
  'Hogar',
  'Vehículos',
  'Deportes',
  'Ropa y calzado',
  'Servicios',
  'Otros'
];

export const formatearPrecio = (valor) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0
  }).format(Number(valor) || 0);

export const formatearFecha = (valor) => {
  if (!valor) return '';
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(valor));
};

export const obtenerAutorId = (anuncio) => {
  if (!anuncio?.creadoPor) return null;
  return typeof anuncio.creadoPor === 'object' ? anuncio.creadoPor._id : anuncio.creadoPor;
};

export const extraerTelefono = (contacto = '') => {
  const coincidencia = contacto.match(/\+?\d[\d\s().-]{8,}\d/);
  if (!coincidencia) return null;
  const digitos = coincidencia[0].replace(/\D/g, '');
  if (digitos.length === 10) return `52${digitos}`;
  if (digitos.length === 12 && digitos.startsWith('52')) return digitos;
  if (digitos.length === 13 && digitos.startsWith('521')) return `52${digitos.slice(3)}`;
  return null;
};
