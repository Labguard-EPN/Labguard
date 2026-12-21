import api from './client';

export const obtenerMiHistorial = async () => {
  const { data } = await api.get('/historial/mio');
  return Array.isArray(data) ? data : data?.historial ?? data?.registros ?? data?.data ?? [];
};
