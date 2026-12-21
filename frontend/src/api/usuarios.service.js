// Endpoints de gestión de usuarios (solo administrador)
import api from './client';

export const listarUsuarios = async () => (await api.get('/usuarios')).data;
export const obtenerUsuario = async (id) => (await api.get(`/usuarios/${id}`)).data;
export const crearUsuario = async (datos) => (await api.post('/usuarios', datos)).data;
export const actualizarUsuario = async (id, datos) => (await api.patch(`/usuarios/${id}`, datos)).data;
export const cambiarEstado = async (id, activo) => (await api.patch(`/usuarios/${id}/estado`, { activo })).data;
