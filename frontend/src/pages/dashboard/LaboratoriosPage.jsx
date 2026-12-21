import { useMemo, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import LaboratoryCard from '../../components/laboratories/LaboratoryCard';
import LaboratoryFilters from '../../components/laboratories/LaboratoryFilters';
import LaboratoryDetails from '../../components/laboratories/LaboratoryDetails';
import { getLabCode, getLabType, getLabStatus, getLabId } from '../../utils/labUi';
import '../../styles/labs-history.css';

const EMPTY_FILTERS = { code: '', type: '', status: '' };

/* Datos de diseño (temporal). Se reemplazarán por la respuesta del backend. */
const DEMO_LABS = [
  {
    id: 'lab-sw1',
    codigo: 'LAB-SW1',
    nombre: 'Laboratorio de Software 1',
    capacidad: 30,
    estado: 'Disponible',
    tipo: 'Computadoras',
    equipamiento: { computadoras: true, proyector: true, redes: false, estudio: false },
    horarios: [
      { dia: 'Lunes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Martes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Miércoles', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Jueves', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Viernes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
    ],
  },
  {
    id: 'lab-redes',
    codigo: 'LAB-RED',
    nombre: 'Laboratorio de Redes',
    capacidad: 25,
    estado: 'Ocupado',
    tipo: 'Redes',
    equipamiento: { computadoras: true, proyector: true, redes: true, estudio: false },
    horarios: [
      { dia: 'Lunes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Martes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Miércoles', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Jueves', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Viernes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
    ],
  },
  {
    id: 'aula-201',
    codigo: 'AUL-201',
    nombre: 'Aula de Estudio 201',
    capacidad: 40,
    estado: 'Disponible',
    tipo: 'Solo estudio',
    equipamiento: { computadoras: false, proyector: true, redes: false, estudio: true },
    horarios: [
      { dia: 'Lunes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Martes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Miércoles', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Jueves', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Viernes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
    ],
  },
  {
    id: 'lab-hw',
    codigo: 'LAB-HW1',
    nombre: 'Laboratorio de Hardware',
    capacidad: 20,
    estado: 'No disponible',
    tipo: 'Computadoras',
    equipamiento: { computadoras: true, proyector: false, redes: false, estudio: false },
    horarios: [
      { dia: 'Lunes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Martes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Miércoles', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Ocupado' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Disponible' }] },
      { dia: 'Jueves', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Ocupado' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
      { dia: 'Viernes', slots: [{ horaInicio: '07:00', horaFin: '09:00', estado: 'Disponible' }, { horaInicio: '09:00', horaFin: '11:00', estado: 'Disponible' }, { horaInicio: '11:00', horaFin: '13:00', estado: 'Ocupado' }] },
    ],
  },
];

function LaboratoriosPage() {
  const [labs] = useState(DEMO_LABS);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [selected, setSelected] = useState(null);

  const types = useMemo(() => {
    const set = new Set();
    labs.forEach((l) => { const t = getLabType(l); if (t) set.add(t); });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [labs]);

  const filtered = useMemo(() => {
    const codeQ = filters.code.trim().toLowerCase();
    return labs.filter((lab) => {
      const code = getLabCode(lab).toLowerCase();
      const type = getLabType(lab);
      const status = getLabStatus(lab).key;
      if (codeQ && !code.includes(codeQ)) return false;
      if (filters.type && type !== filters.type) return false;
      if (filters.status && status !== filters.status) return false;
      return true;
    });
  }, [labs, filters]);

  return (
    <div className="labs-page">
      <section className="dash-card labs-hero">
        <div>
          <p className="labs-hero__eyebrow">Consulta de espacios</p>
          <h2 className="labs-hero__title">Laboratorios y aulas</h2>
          <p className="labs-hero__text">
            Identifica los espacios académicos por su código, revisa su capacidad y equipamiento, y consulta su disponibilidad de horarios.
          </p>
        </div>
        <div className="labs-hero__stats">
          <div className="labs-stat">
            <span className="labs-stat__value">{labs.length}</span>
            <span className="labs-stat__label">Espacios</span>
          </div>
          <div className="labs-stat">
            <span className="labs-stat__value">{labs.filter((l) => getLabStatus(l).key === 'available').length}</span>
            <span className="labs-stat__label">Disponibles</span>
          </div>
        </div>
      </section>

      <section className="dash-card labs-toolbar">
        <div className="labs-toolbar__head">
          <div>
            <h3 className="labs-toolbar__title">Búsqueda y filtros</h3>
            <p className="labs-toolbar__desc">Busca por código de aula y filtra por tipo o disponibilidad.</p>
          </div>
          <span className="labs-toolbar__count">{filtered.length} resultado{filtered.length === 1 ? '' : 's'}</span>
        </div>
        <LaboratoryFilters filters={filters} onChange={setFilters} types={types} hasData={labs.length > 0} />
      </section>

      {filtered.length === 0 ? (
        <div className="labs-state">
          <div className="labs-state__icon" aria-hidden="true"><CalendarClock size={28} /></div>
          <h3 className="labs-state__title">Sin resultados</h3>
          <p className="labs-state__text">No hay espacios que coincidan con los filtros seleccionados.</p>
        </div>
      ) : (
        <div className="labs-grid">
          {filtered.map((lab, index) => (
            <LaboratoryCard key={getLabId(lab) || `${getLabCode(lab)}-${index}`} lab={lab} index={index} onView={setSelected} />
          ))}
        </div>
      )}

      <LaboratoryDetails lab={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default LaboratoriosPage;
