import { Search, SlidersHorizontal, CalendarDays } from 'lucide-react';

function HistoryFilters({ filters, onChange, hasData }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  return (
    <div className="hist-filters">
      <label className="labs-field hist-filters__search">
        <span className="labs-field__label">Buscar por código o laboratorio</span>
        <div className="labs-field__input">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            placeholder="Ej. LAB-101 o Informática"
            value={filters.query}
            onChange={(e) => set({ query: e.target.value })}
          />
        </div>
      </label>

      <label className="labs-field">
        <span className="labs-field__label">Fecha</span>
        <div className="labs-field__input">
          <CalendarDays size={16} aria-hidden="true" />
          <input type="date" value={filters.date} onChange={(e) => set({ date: e.target.value })} disabled={!hasData} />
        </div>
      </label>

      <label className="labs-field">
        <span className="labs-field__label">Tipo de movimiento</span>
        <div className="labs-field__input labs-field__input--select">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <select value={filters.movement} onChange={(e) => set({ movement: e.target.value })} disabled={!hasData}>
            <option value="">Todos</option>
            <option value="ingreso">Ingreso</option>
            <option value="salida">Salida</option>
          </select>
        </div>
      </label>

      <label className="labs-field">
        <span className="labs-field__label">Estado</span>
        <div className="labs-field__input labs-field__input--select">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <select value={filters.status} onChange={(e) => set({ status: e.target.value })} disabled={!hasData}>
            <option value="">Todos</option>
            <option value="ok">Registrado</option>
            <option value="denegado">Denegado</option>
            <option value="anulado">Anulado</option>
          </select>
        </div>
      </label>
    </div>
  );
}

export default HistoryFilters;
