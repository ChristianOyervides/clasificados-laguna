import axios from 'axios';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' }
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const MENSAJES_POR_ESTADO = {
  400: 'Los datos enviados no son válidos.',
  401: 'Tu sesión no es válida, inicia sesión de nuevo.',
  403: 'No tienes permiso para realizar esta acción.',
  404: 'El recurso solicitado no existe.',
  500: 'Ocurrió un error en el servidor.'
};

client.interceptors.response.use(
  (response) => response,
  (err) => {
    const status = err.response?.status;
    const data = err.response?.data;
    const message =
      data?.message ||
      data?.error ||
      MENSAJES_POR_ESTADO[status] ||
      'No se pudo conectar con el servidor.';

    const esRutaAuth = err.config?.url?.startsWith('/auth');
    if (status === 401 && !esRutaAuth && localStorage.getItem('token')) {
      window.dispatchEvent(new Event('auth:expired'));
    }

    const error = new Error(message);
    error.status = status;
    return Promise.reject(error);
  }
);

const limpiarFiltros = (filtros = {}) =>
  Object.fromEntries(
    Object.entries(filtros).filter(([, valor]) => valor !== '' && valor !== null && valor !== undefined)
  );

const esperar = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const crearError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const generarId = () => Math.random().toString(16).slice(2, 14).padEnd(12, '0');

const mockUsuarios = [
  { id: 'u-admin-01', nombre: 'Administrador Laguna', email: 'admin@laguna.com', password: 'admin123', role: 'admin' },
  { id: 'u-user-01', nombre: 'Juan Pérez', email: 'user@laguna.com', password: 'user123', role: 'user' }
];

let mockAnuncios = [
  {
    _id: '65f1a0000000000000000001',
    titulo: 'Bicicleta de montaña rodada 29',
    descripcion: 'Poco uso, frenos de disco hidráulicos. Ideal para rodar en el Cañón de Fernández.',
    precio: 3500,
    categoria: 'Deportes',
    estado: 'disponible',
    municipio: 'Torreón',
    contacto: '871-123-4567 / Juan Pérez',
    creadoPor: 'u-user-01',
    createdAt: '2026-12-11T10:00:00.000Z'
  },
  {
    _id: '65f1a0000000000000000002',
    titulo: 'Refrigerador Mabe 11 pies',
    descripcion: 'Funciona perfecto, se vende por cambio de casa. Incluye charolas originales.',
    precio: 4800,
    categoria: 'Hogar',
    estado: 'reservado',
    municipio: 'Gómez Palacio',
    contacto: '871-555-0192 / María López',
    creadoPor: 'u-admin-01',
    createdAt: '2026-12-10T16:30:00.000Z'
  },
  {
    _id: '65f1a0000000000000000003',
    titulo: 'Clases de regularización de matemáticas',
    descripcion: 'Secundaria y preparatoria, a domicilio o en línea. Horario vespertino.',
    precio: 150,
    categoria: 'Servicios',
    estado: 'disponible',
    municipio: 'Lerdo',
    contacto: 'WhatsApp 871-222-3344',
    creadoPor: 'u-user-01',
    createdAt: '2026-12-09T09:15:00.000Z'
  },
  {
    _id: '65f1a0000000000000000004',
    titulo: 'Tsuru 2015 estándar',
    descripcion: 'Papeles en regla, tenencias al corriente, clima funcionando.',
    precio: 68000,
    categoria: 'Vehículos',
    estado: 'vendido',
    municipio: 'Matamoros',
    contacto: '871-777-8899 / Carlos Ramírez',
    creadoPor: 'u-admin-01',
    createdAt: '2026-12-08T12:45:00.000Z'
  }
];

const usuarioDelToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  const id = token.replace('mock-token-', '');
  return mockUsuarios.find((u) => u.id === id) || null;
};

const publico = ({ password, ...usuario }) => usuario;

const mockApi = {
  async health() {
    await esperar(100);
    return { ok: true };
  },

  async login({ email, password }) {
    await esperar();
    const usuario = mockUsuarios.find((u) => u.email === email.trim().toLowerCase());
    if (!usuario || usuario.password !== password) {
      throw crearError('Correo o contraseña incorrectos.', 401);
    }
    return { token: `mock-token-${usuario.id}`, user: publico(usuario) };
  },

  async register({ nombre, email, password }) {
    await esperar();
    const correo = email.trim().toLowerCase();
    if (mockUsuarios.some((u) => u.email === correo)) {
      throw crearError('Ese correo ya está registrado.', 400);
    }
    const usuario = { id: `u-${generarId()}`, nombre: nombre.trim(), email: correo, password, role: 'user' };
    mockUsuarios.push(usuario);
    return { token: `mock-token-${usuario.id}`, user: publico(usuario) };
  },

  async getAnuncios(filtros = {}) {
    await esperar();
    const { estado, municipio, categoria, precioMax } = limpiarFiltros(filtros);
    return mockAnuncios
      .filter((a) => !estado || a.estado === estado)
      .filter((a) => !municipio || a.municipio === municipio)
      .filter((a) => !categoria || a.categoria === categoria)
      .filter((a) => !precioMax || a.precio <= Number(precioMax))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async getAnuncioById(id) {
    await esperar();
    const anuncio = mockAnuncios.find((a) => a._id === id);
    if (!anuncio) throw crearError('El anuncio no existe.', 404);
    return { ...anuncio };
  },

  async createAnuncio(datos) {
    await esperar();
    const usuario = usuarioDelToken();
    if (!usuario) throw crearError('Debes iniciar sesión para publicar.', 401);
    const nuevo = {
      ...datos,
      _id: generarId().padStart(24, '0'),
      creadoPor: usuario.id,
      createdAt: new Date().toISOString()
    };
    mockAnuncios = [nuevo, ...mockAnuncios];
    return nuevo;
  },

  async updateAnuncio(id, datos) {
    await esperar();
    const usuario = usuarioDelToken();
    if (!usuario) throw crearError('Debes iniciar sesión para editar.', 401);
    const indice = mockAnuncios.findIndex((a) => a._id === id);
    if (indice === -1) throw crearError('El anuncio no existe.', 404);
    mockAnuncios[indice] = { ...mockAnuncios[indice], ...datos };
    return { ...mockAnuncios[indice] };
  },

  async deleteAnuncio(id) {
    await esperar();
    const usuario = usuarioDelToken();
    if (!usuario) throw crearError('Debes iniciar sesión.', 401);
    if (usuario.role !== 'admin') throw crearError('Solo un administrador puede eliminar anuncios.', 403);
    const existe = mockAnuncios.some((a) => a._id === id);
    if (!existe) throw crearError('El anuncio no existe.', 404);
    mockAnuncios = mockAnuncios.filter((a) => a._id !== id);
    return { message: 'Anuncio eliminado' };
  }
};

const realApi = {
  health: () => client.get('/health').then((r) => r.data),
  login: (credenciales) => client.post('/auth/login', credenciales).then((r) => r.data),
  register: (datos) => client.post('/auth/register', datos).then((r) => r.data),
  getAnuncios: (filtros) => client.get('/anuncios', { params: limpiarFiltros(filtros) }).then((r) => r.data),
  getAnuncioById: (id) => client.get(`/anuncios/${id}`).then((r) => r.data),
  createAnuncio: (datos) => client.post('/anuncios', datos).then((r) => r.data),
  updateAnuncio: (id, datos) => client.put(`/anuncios/${id}`, datos).then((r) => r.data),
  deleteAnuncio: (id) => client.delete(`/anuncios/${id}`).then((r) => r.data)
};

const api = USE_MOCK ? mockApi : realApi;

export const isMock = USE_MOCK;
export const health = (...args) => api.health(...args);
export const login = (...args) => api.login(...args);
export const register = (...args) => api.register(...args);
export const getAnuncios = (...args) => api.getAnuncios(...args);
export const getAnuncioById = (...args) => api.getAnuncioById(...args);
export const createAnuncio = (...args) => api.createAnuncio(...args);
export const updateAnuncio = (...args) => api.updateAnuncio(...args);
export const deleteAnuncio = (...args) => api.deleteAnuncio(...args);
