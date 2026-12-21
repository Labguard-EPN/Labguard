import { LogIn, LogOut, Clock3 } from 'lucide-react';
import { formatDate, formatTime, pick } from '../../utils/labUi';

function movementInfo(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (['ingreso', 'entrada', 'entry', 'in'].includes(s)) return { key: 'in', label: 'Ingreso', Icon: LogIn };
  if (['salida', 'exit', 'out'].includes(s)) return { key: 'out', label: 'Salida', Icon: LogOut };
  return { key: 'unknown', label: raw ? String(raw) : '—', Icon: Clock3 };
}

function statusInfo(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return { key: 'unknown', label: '—' };
  if (['registrado', 'ok', 'exitoso', 'completado', 'permitido', 'aprobado'].includes(s)) return { key: 'ok', label: 'Registrado' };
  if (['denegado', 'rechazado', 'bloqueado', 'error'].includes(s)) return { key: 'denied', label: 'Denegado' };
  if (['anulado', 'cancelado', 'anulada'].includes(s)) return { key: 'void', label: 'Anulado' };
  return { key: 'neutral', label: String(raw) };
}

function rowDate(record) {
  return pick(record, ['fecha', 'date', 'createdAt', 'timestamp', 'fechaHora'], '');
}

function rowTime(record) {
  return pick(record, ['hora', 'time'], '');
}

function HistoryTable({ records }) {
  return (
    <div className="hist-table-wrap">
      <table className="hist-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Código de aula</th>
            <th>Laboratorio</th>
            <th>Tipo de movimiento</th>
            <th>Estado del registro</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => {
            const d = rowDate(r);
            const t = rowTime(r) || (d && String(d).includes('T') ? d : '');
            const code = pick(r, ['codigoAula', 'codigo', 'aulaCodigo', 'labCode', 'codigoLaboratorio'], '—');
            const name = pick(r, ['nombreLaboratorio', 'laboratorio', 'aula', 'labName', 'nombreAula', 'nombre'], '—');
            const mov = movementInfo(pick(r, ['tipoMovimiento', 'movimiento', 'tipo', 'action', 'accion'], ''));
            const st = statusInfo(pick(r, ['estado', 'status', 'estadoRegistro'], ''));
            const MovIcon = mov.Icon;
            return (
              <tr key={r._id || r.id || `${code}-${d}-${i}`}>
                <td>{formatDate(d)}</td>
                <td className="hist-table__time">{formatTime(t)}</td>
                <td><span className="hist-code">{code}</span></td>
                <td className="hist-table__name">{name}</td>
                <td>
                  <span className={`hist-move is-${mov.key}`}>
                    <MovIcon size={14} aria-hidden="true" />
                    {mov.label}
                  </span>
                </td>
                <td>
                  <span className={`hist-badge is-${st.key}`}>
                    <span className="hist-badge__dot" aria-hidden="true" />
                    {st.label}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default HistoryTable;
