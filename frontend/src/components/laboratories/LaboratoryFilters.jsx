import { Search, SlidersHorizontal } from 'lucide-react';

function LaboratoryFilters({ filters, onChange, types, hasData }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  return (
    <div className="labs-filters">
      <div className="labs-filters__selects labs-filters__selects--three">
        <label className="labs-field">
          <span className="labs-field__label">Buscar por código</span>
          <div className="labs-field__input">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              placeholder="Ej. LAB-SW1"
              value={filters.code}
              onChange={(e) => set({ code: e.target.value })}
            />
          </div>
        </label>

        <label className="labs-field">
          <span className="labs-field__label">Tipo de espacio</span>
          <div className="labs-field__input labs-field__input--select">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <select value={filters.type} onChange={(e) => set({ type: e.target.value })} disabled={!hasData || types.length === 0}>
              <option value="">{types.length ? 'Todos los tipos' : 'Sin categorías disponibles'}</option>
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </label>

        <label className="labs-field">
          <span className="labs-field__label">Disponibilidad</span>
          <div className="labs-field__input labs-field__input--select">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <select value={filters.status} onChange={(e) => set({ status: e.target.value })} disabled={!hasData}>
              <option value="">Todos los estados</option>
              <option value="available">Disponible</option>
              <option value="busy">Ocupado</option>
              <option value="offline">No disponible / Fuera de servicio</option>
            </select>
          </div>
        </label>
      </div>
    </div>
  );
}

export default LaboratoryFilters;
