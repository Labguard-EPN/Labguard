export function pick(obj, keys, fallback = '') {
  for (const k of keys) {
    const v = obj?.[k];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return fallback;
}

export function getLabId(lab) {
  return pick(lab, ['_id', 'id', 'codigo', 'code'], '');
}

export function getLabCode(lab) {
  return pick(lab, ['codigo', 'code', 'sigla', 'abreviatura', 'codigoAula', 'aula'], 'Sin código');
}

export function getLabName(lab) {
  return pick(lab, ['nombre', 'name', 'laboratorio', 'aula'], 'Laboratorio sin nombre');
}

export function getLabLocation(lab) {
  return pick(lab, ['ubicacion', 'location', 'bloque', 'edificio', 'sede'], '');
}

export function getLabType(lab) {
  return pick(lab, ['tipo', 'type', 'categoria', 'category'], '');
}

export function getLabCapacity(lab) {
  const v = pick(lab, ['capacidad', 'capacity', 'aforo', 'cupo'], '');
  return v === 0 ? 0 : v;
}

export function getLabImage(lab) {
  return pick(lab, ['imagen', 'image', 'foto', 'photo', 'imagenUrl', 'imageUrl'], '');
}

export function normalizeStatus(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return { key: 'unknown', label: 'Sin información' };
  if (['disponible', 'available', 'libre', 'activo'].includes(s)) return { key: 'available', label: 'Disponible' };
  if (['ocupado', 'busy', 'en uso', 'en_uso', 'ocupada'].includes(s)) return { key: 'busy', label: 'Ocupado' };
  if (['no disponible', 'nodisponible', 'unavailable', 'fuera de servicio', 'fuera_servicio', 'mantenimiento', 'inactivo', 'inactiva'].includes(s)) {
    return { key: 'offline', label: raw && String(raw).toLowerCase().includes('mantenimiento') ? 'Fuera de servicio' : 'No disponible' };
  }
  return { key: 'unknown', label: String(raw) };
}

export function getLabStatus(lab) {
  const raw = pick(lab, ['estado', 'status', 'disponibilidad', 'availability', 'estadoActual'], '');
  return normalizeStatus(raw);
}

export function getLabSchedule(lab) {
  const v = lab?.horarios ?? lab?.schedule ?? lab?.horario ?? lab?.disponibilidadHoraria;
  return Array.isArray(v) ? v : [];
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('es-EC', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatTime(value) {
  if (!value) return '—';
  if (typeof value === 'string' && /^\d{1,2}:\d{2}/.test(value)) return value.slice(0, 5);
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' });
}
