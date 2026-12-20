import { X, Users, Info, Building2, Monitor, Projector, Network, BookOpen, Image as ImageIcon } from 'lucide-react';
import { getLabCode, getLabName, getLabType, getLabCapacity, getLabImage, getLabStatus, getLabSchedule } from '../../utils/labUi';
import ScheduleTable from './ScheduleTable';

function statusTone(key) {
  if (key === 'available') return 'is-available';
  if (key === 'busy') return 'is-busy';
  if (key === 'offline') return 'is-offline';
  return 'is-unknown';
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="lab-detail-item">
      <span className="lab-detail-item__icon" aria-hidden="true"><Icon size={16} /></span>
      <div>
        <span className="lab-detail-item__label">{label}</span>
        <span className="lab-detail-item__value">{value || 'No registrado'}</span>
      </div>
    </div>
  );
}

function Equipment({ lab }) {
  const eq = lab?.equipamiento || {};
  const type = (getLabType(lab) || '').toLowerCase();
  const rows = [
    { icon: Monitor, label: 'Computadoras', on: !!eq.computadoras || type.includes('comput') },
    { icon: Network, label: 'Laboratorio de redes', on: !!eq.redes || type.includes('red') },
    { icon: BookOpen, label: 'Solo estudio', on: !!eq.estudio || type.includes('estudio') },
    { icon: Projector, label: 'Proyector', on: !!eq.proyector },
  ];
  return (
    <div className="lab-equip">
      {rows.map(({ icon: Icon, label, on }) => (
        <div key={label} className={`lab-equip__item ${on ? 'is-on' : ''}`}>
          <span className="lab-equip__icon" aria-hidden="true"><Icon size={16} /></span>
          <span className="lab-equip__label">{label}</span>
          <span className={`lab-equip__state ${on ? 'is-on' : ''}`}>{on ? 'Sí' : 'No'}</span>
        </div>
      ))}
    </div>
  );
}

function LaboratoryDetails({ lab, onClose }) {
  if (!lab) return null;
  const code = getLabCode(lab);
  const name = getLabName(lab);
  const type = getLabType(lab);
  const capacity = getLabCapacity(lab);
  const image = getLabImage(lab);
  const status = getLabStatus(lab);
  const schedule = getLabSchedule(lab);

  return (
    <div className="lab-modal" role="dialog" aria-modal="true" aria-label={`Detalles de ${name}`}>
      <button type="button" className="lab-modal__backdrop" aria-label="Cerrar detalles" onClick={onClose} />
      <div className="lab-modal__panel">
        <div className="lab-modal__head">
          <div>
            <p className="dash-card__eyebrow">Detalle del espacio</p>
            <h2 className="lab-modal__title">{name}</h2>
          </div>
          <button type="button" className="dash-icon-btn" onClick={onClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <div className="lab-modal__hero">
          {image ? (
            <img src={image} alt={`Imagen de ${name}`} className="lab-modal__image" />
          ) : (
            <div className="lab-modal__image lab-modal__image--placeholder" aria-hidden="true">
              <ImageIcon size={40} />
              <span>Espacio para imagen del laboratorio</span>
              <small>Se mostrará cuando el backend la proporcione</small>
            </div>
          )}
          <div className="lab-modal__hero-info">
            <span className="lab-card__code lab-card__code--lg">{code}</span>
            <span className={`lab-status ${statusTone(status.key)}`}>
              <span className="lab-status__dot" aria-hidden="true" />
              {status.label}
            </span>
            {type && <span className="lab-modal__type">{type}</span>}
            <p className="lab-modal__hero-note">Identificación por código de aula.</p>
          </div>
        </div>

        <div className="lab-detail-grid">
          <DetailItem icon={Building2} label="Código de aula" value={code} />
          <DetailItem icon={Info} label="Nombre" value={name} />
          <DetailItem icon={Users} label="Capacidad" value={capacity !== '' ? `${capacity} personas` : ''} />
          <DetailItem icon={Info} label="Estado actual" value={status.label === 'Sin información' ? '' : status.label} />
        </div>

        <div className="lab-schedule-block">
          <div className="lab-schedule-block__head">
            <div>
              <p className="dash-card__eyebrow">Equipamiento</p>
              <h3 className="lab-schedule-block__title">Características del espacio</h3>
              <p className="lab-schedule-block__desc">Tipo de laboratorio y recursos disponibles.</p>
            </div>
          </div>
          <Equipment lab={lab} />
        </div>

        <div className="lab-schedule-block">
          <div className="lab-schedule-block__head">
            <div>
              <p className="dash-card__eyebrow">Disponibilidad</p>
              <h3 className="lab-schedule-block__title">Horarios ocupados y disponibles</h3>
              <p className="lab-schedule-block__desc">Consulta por franjas horarias. Los datos reales se conectarán desde el backend.</p>
            </div>
          </div>
          <ScheduleTable schedule={schedule} />
        </div>
      </div>
    </div>
  );
}

export default LaboratoryDetails;
