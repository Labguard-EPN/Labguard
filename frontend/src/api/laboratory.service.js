import api from './client';

export const obtenerLaboratorios = async () => {
  const { data } = await api.get('/laboratorios');
  return Array.isArray(data) ? data : data?.laboratorios ?? data?.data ?? [];
};

export const obtenerLaboratorioPorId = async (id) => {
  const { data } = await api.get(`/laboratorios/${id}`);
  return data?.laboratorio ?? data?.data ?? data;
};
