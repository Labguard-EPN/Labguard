import { useEffect, useMemo, useState } from 'react';
import { History, WifiOff, ShieldCheck } from 'lucide-react';
import HistoryFilters from '../../components/history/HistoryFilters';
import HistoryTable from '../../components/history/HistoryTable';
import { obtenerMiHistorial } from '../../api/history.service';
import { formatDate, pick } from '../../utils/labUi';
import '../../styles/labs-history.css';

const EMPTY_FILTERS = { query: '', date: '', movement: '', status: '' };
const PAGE_SIZE = 8;

function normalizeMovement(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (['ingreso', 'entrada', 'entry', 'in'].includes(s)) return 'ingreso';
  if (['salida', 'exit', 'out'].includes(s)) return 'salida';
  return s;
}
function normalizeStatus(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (['registrado', 'ok', 'exitoso', 'completado', 'permitido', 'aprobado'].includes(s)) return 'ok';
  if (['denegado', 'rechazado', 'bloqueado', 'error'].includes(s)) return 'denegado';
  if (['anulado', 'cancelado', 'anulada'].includes(s)) return 'anulado';
  return s;
}
function recordDateValue(record) {
  const raw = pick(record, ['fecha', 'date', 'createdAt', 'timestamp', 'fechaHora'], '');
  if (!raw) return '';
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return String(raw).slice(0, 10);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function HistorialPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await obtenerMiHistorial();
        if (active) setRecords(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) {
          const status = err?.response?.status;
          if (status === 404) {
            setError('La consulta de historial aún no está disponible en el backend (endpoint /api/historial/mio no encontrado). La interfaz está lista para conectarse cuando exista.');
          } else {
            setError(err?.response?.data?.mensaje || 'No se pudo cargar tu historial de actividad.');
          }
          setRecords([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return records.filter((r) => {
      const code = String(pick(r, ['codigoAula', 'codigo', 'aulaCodigo', 'labCode', 'codigoLaboratorio'], '')).toLowerCase();
      const name = String(pick(r, ['nombreLaboratorio', 'laboratorio', 'aula', 'labName', 'nombreAula', 'nombre'], '')).toLowerCase();
      const mov = normalizeMovement(pick(r, ['tipoMovimiento', 'movimiento', 'tipo', 'action', 'accion'], ''));
      const st = normalizeStatus(pick(r, ['estado', 'status', 'estadoRegistro'], ''));
      const date = recordDateValue(r);
      if (q && !code.includes(q) && !name.includes(q)) return false;
      if (filters.date && date !== filters.date) return false;
      if (filters.movement && mov !== filters.movement) return false;
      if (filters.status && st !== filters.status) return false;
      return true;
    });
  }, [records, filters]);

  useEffect(() => { setPage(1); }, [filters, records]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="hist-page">
      <section className="dash-card labs-hero">
        <div>
          <p className="labs-hero__eyebrow">Registro personal</p>
          <h2 className="labs-hero__title">Historial de actividad</h2>
          <p className="labs-hero__text">
            Consulta tus registros de acceso y actividad en los laboratorios académicos. Solo se muestra información asociada a tu cuenta.
          </p>
        </div>
        <div className="labs-hero__stats">
          <div className="labs-stat">
            <span className="labs-stat__value">{records.length}</span>
            <span className="labs-stat__label">Registros</span>
          </div>
          <div className="labs-stat">
            <span className="labs-stat__value">{filtered.length}</span>
            <span className="labs-stat__label">Visibles</span>
          </div>
        </div>
      </section>

      <section className="dash-card labs-toolbar">
        <div className="labs-toolbar__head">
          <div>
            <h3 className="labs-toolbar__title">Filtros de consulta</h3>
            <p className="labs-toolbar__desc">Busca por laboratorio y filtra por fecha, movimiento o estado.</p>
          </div>
          <div className="hist-summary">
            <span className="hist-summary__pill"><ShieldCheck size={14} aria-hidden="true" />Solo tus registros</span>
            {filters.date && <span className="hist-summary__pill">Fecha: <strong>{formatDate(filters.date)}</strong></span>}
          </div>
        </div>
        <HistoryFilters filters={filters} onChange={setFilters} hasData={records.length > 0} />
      </section>

      {loading && (
        <div className="labs-skeleton-grid" aria-label="Cargando historial">
          <div className="labs-skeleton" /><div className="labs-skeleton" /><div className="labs-skeleton" />
        </div>
      )}

      {!loading && error && records.length === 0 && (
        <div className="labs-state">
          <div className="labs-state__icon is-error" aria-hidden="true"><WifiOff size={28} /></div>
          <h3 className="labs-state__title">No se pudo mostrar el historial</h3>
          <p className="labs-state__text">{error}</p>
          <span className="labs-state__meta">Sin datos ficticios · Conexión esperada: GET /api/historial/mio</span>
        </div>
      )}

      {!loading && !error && records.length === 0 && (
        <div className="labs-state">
          <div className="labs-state__icon" aria-hidden="true"><History size={28} /></div>
          <h3 className="labs-state__title">Aún no tienes registros</h3>
          <p className="labs-state__text">
            Cuando se registren ingresos o salidas asociados a tu cuenta, aparecerán en esta tabla.
          </p>
        </div>
      )}

      {!loading && records.length > 0 && filtered.length === 0 && (
        <div className="labs-state">
          <div className="labs-state__icon" aria-hidden="true"><History size={28} /></div>
          <h3 className="labs-state__title">Sin resultados</h3>
          <p className="labs-state__text">No hay registros que coincidan con los filtros seleccionados.</p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <section className="dash-card labs-toolbar">
          <div className="labs-toolbar__head">
            <div>
              <h3 className="labs-toolbar__title">Registros de acceso</h3>
              <p className="labs-toolbar__desc">Detalle de tus movimientos en los espacios académicos.</p>
            </div>
            <span className="labs-toolbar__count">{filtered.length} registro{filtered.length === 1 ? '' : 's'}</span>
          </div>

          <HistoryTable records={pageItems} />

          <div className="hist-pagination">
            <span className="hist-pagination__info">
              Mostrando {(safePage - 1) * PAGE_SIZE + 1}-{Math.min(safePage * PAGE_SIZE, filtered.length)} de {filtered.length}
            </span>
            <div className="hist-pagination__actions">
              <button type="button" className="hist-page-btn" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1}>Anterior</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map((n) => (
                <button key={n} type="button" className={`hist-page-btn ${n === safePage ? 'is-active' : ''}`} onClick={() => setPage(n)}>{n}</button>
              ))}
              <button type="button" className="hist-page-btn" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage === totalPages}>Siguiente</button>
            </div>
          </div>
          <p className="hist-note">Esta vista consume el historial del usuario autenticado mediante la sesión actual. No permite consultar registros de terceros.</p>
        </section>
      )}
    </div>
  );
}

export default HistorialPage;
