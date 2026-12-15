// Funciones para consumir los endpoints del backend.
// Las pantallas llaman a estas funciones en lugar de usar axios directamente.
// El token se agrega solo a cada petición (interceptor de client.js) y la sesión
// se lee con utils/session.js.
import api from './client';
import { saveSessionUser } from '../utils/session';

// Mensaje que se le muestra al usuario cuando una petición falla
export const mensajeDeError = (error, porDefecto = 'Ocurrió un error, intenta de nuevo.') => {
  if (error.response?.data?.mensaje) return error.response.data.mensaje;
  if (!error.response) {
    return 'No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.';
  }
  return porDefecto;
};

// Convierte el usuario del backend al formato que usa el dashboard (utils/session.js)
export const perfilASesion = (usuario) => ({
  nombre: usuario.nombre,
  apellido: usuario.apellido,
  cedula: usuario.cedula,
  email: usuario.email,
  rol: usuario.rol,
  estado: usuario.activo ? 'Activo' : 'Inactivo',
  fechaRegistro: usuario.createdAt
    ? new Date(usuario.createdAt).toLocaleDateString('es-EC', { dateStyle: 'long' })
    : '',
});

// ---- Autenticación ----
export const registrarUsuario = async ({ nombre, apellido, cedula, email, password }) => {
  const { data } = await api.post('/auth/registro', {
    nombre: nombre.trim(),
    apellido: apellido.trim(),
    cedula,
    email: email.trim().toLowerCase(),
    password,
  });
  return data;
};

// Guarda el token y deja el perfil en la sesión para que el dashboard lo muestre
export const iniciarSesion = async ({ email, password }) => {
  const { data } = await api.post('/auth/login', {
    email: email.trim().toLowerCase(),
    password,
  });
  localStorage.setItem('token', data.token);
  try {
    saveSessionUser(perfilASesion(await obtenerPerfil()));
  } catch {
    // El login ya fue exitoso; el perfil se puede volver a cargar después
  }
  return data;
};

export const recuperarPassword = async (email) => {
  const { data } = await api.post('/auth/recuperar', { email: email.trim().toLowerCase() });
  return data;
};

export const restablecerPassword = async (token, password) => {
  const { data } = await api.post(`/auth/restablecer/${token}`, { password });
  return data;
};

// ---- Perfil (requiere sesión iniciada) ----
export const obtenerPerfil = async () => {
  const { data } = await api.get('/auth/perfil');
  return data;
};

// Recibe { nombre, apellido, cedula, email }; devuelve { mensaje, usuario }
export const actualizarPerfil = async (datos) => {
  const { data } = await api.patch('/auth/perfil', datos);
  return data;
};