import { CalendarClock } from 'lucide-react';

const DAY_NAMES = {
  lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles', miércoles: 'Miércoles',
  jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado', sábado: 'Sábado', domingo: 'Domingo',
};

function normalizeDay(value) {
  if (!value) return null;
  const k = String(value).trim().toLowerCase();
  return DAY_NAMES[k] || (value.charAt(0).toUpperCase() + value.slice(1).toLowerCase());
}

function slotLabel(slot) {
  if (typeof slot === 'string') return slot;
  const start = slot?.horaInicio || slot?.inicio || slot?.start || slot?.desde || slot?.from;
  const end = slot?.horaFin || slot?.fin || slot?.end || slot?.hasta || slot?.to;
  if (start && end) return `${start} - ${end}`;
  return slot?.hora || slot?.horario || slot?.label || slot?.name || '';
}

function slotStatus(slot) {
  const raw = (slot?.estado || slot?.status || slot?.disponibilidad || '').toString().toLowerCase();
  if (!raw) return 'unknown';
  if (['disponible', 'available', 'libre'].includes(raw)) return 'available';
  if (['ocupado', 'busy', 'en uso', 'ocupada', 'reservado'].includes(raw)) return 'busy';
  if (['no disponible', 'mantenimiento', 'fuera de servicio'].includes(raw)) return 'offline';
  return 'unknown';
}

function statusText(key) {
  if (key === 'available') return 'Disponible';
  if (key === 'busy') return 'Ocupado';
  if (key === 'offline') return 'No disponible';
  return 'Sin dato';
}

function buildMatrix(schedule) {
  const dayOrder = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const isMatrix = schedule.length && !Array.isArray(schedule[0]?.slots) && !schedule[0]?.franjas && (schedule[0]?.hora || schedule[0]?.horario || schedule[0]?.time);

  if (isMatrix) {
    const cols = dayOrder.filter((d) => schedule.some((r) => r[d] !== undefined || r[d.toLowerCase()] !== undefined));
    const rows = schedule.map((r) => {
      const time = r.hora || r.horario || r.time || slotLabel(r);
      const cells = {};
      (cols.length ? cols : dayOrder).forEach((d) => {
        const raw = r[d] ?? r[d.toLowerCase()] ?? r[d.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()];
        const key = typeof raw === 'string' ? slotStatus({ estado: raw }) : (raw ? 'unknown' : 'unknown');
        cells[d] = { key: raw ? key : 'unknown', label: raw ? (statusText(key) === 'Sin dato' ? String(raw) : statusText(key)) : '—' };
      });
      return { time, cells };
    });
    return { columns: cols.length ? cols : dayOrder.slice(0, 3), rows };
  }

  const dayMap = new Map();
  schedule.forEach((entry) => {
    const day = normalizeDay(entry.dia || entry.day || entry.diaSemana || entry.nombreDia);
    if (!day) return;
    const slots = entry.slots || entry.franjas || entry.horarios || (entry.horaInicio || entry.inicio ? [entry] : []);
    if (!dayMap.has(day)) dayMap.set(day, []);
    slots.forEach((s) => dayMap.get(day).push({ time: slotLabel(s), key: slotStatus(s) }));
  });

  const columns = dayOrder.filter((d) => dayMap.has(d));
  const finalCols = columns.length ? columns : Array.from(dayMap.keys());
  const times = [];
  finalCols.forEach((d) => (dayMap.get(d) || []).forEach((s) => { if (s.time && !times.includes(s.time)) times.push(s.time); }));

  if (!times.length) return { columns: [], rows: [] };

  const rows = times.map((time) => {
    const cells = {};
    finalCols.forEach((d) => {
      const found = (dayMap.get(d) || []).find((s) => s.time === time);
      cells[d] = { key: found?.key || 'unknown', label: found ? statusText(found.key) : '—' };
    });
    return { time, cells };
  });
  return { columns: finalCols, rows };
}

function ScheduleTable({ schedule }) {
  if (!Array.isArray(schedule) || schedule.length === 0) {
    return (
      <div className="schedule-empty">
        <div className="schedule-empty__icon" aria-hidden="true"><CalendarClock size={24} /></div>
        <p className="schedule-empty__title">Horarios no disponibles</p>
        <p className="schedule-empty__text">
          El backend no ha proporcionado horarios para este espacio. La vista queda preparada para mostrarlos cuando el endpoint de disponibilidad los entregue.
        </p>
      </div>
    );
  }

  const { columns, rows } = buildMatrix(schedule);
  if (!rows.length) {
    return (
      <div className="schedule-empty">
        <p className="schedule-empty__title">Formato de horario no reconocido</p>
        <p className="schedule-empty__text">Se recibieron datos de horario, pero no tienen un formato visualizable aún.</p>
      </div>
    );
  }

  return (
    <div className="schedule-wrap">
      <table className="schedule-table">
        <thead>
          <tr>
            <th>Horario</th>
            {columns.map((c) => <th key={c}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.time}>
              <td className="schedule-table__time">{row.time}</td>
              {columns.map((c) => {
                const cell = row.cells[c] || { key: 'unknown', label: '—' };
                return (
                  <td key={c}>
                    <span className={`schedule-pill is-${cell.key}`}>
                      <span className="schedule-pill__dot" aria-hidden="true" />
                      {cell.label}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="schedule-legend">
        <span className="schedule-pill is-available"><span className="schedule-pill__dot" aria-hidden="true" />Disponible</span>
        <span className="schedule-pill is-busy"><span className="schedule-pill__dot" aria-hidden="true" />Ocupado</span>
        <span className="schedule-pill is-offline"><span className="schedule-pill__dot" aria-hidden="true" />No disponible</span>
      </div>
    </div>
  );
}

export default ScheduleTable;
