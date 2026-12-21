import { Users, ArrowRight, Monitor, Projector, Network, BookOpen, Image as ImageIcon } from 'lucide-react';
import { getLabCode, getLabName, getLabType, getLabCapacity, getLabImage, getLabStatus } from '../../utils/labUi';

function statusTone(key) {
  if (key === 'available') return 'is-available';
  if (key === 'busy') return 'is-busy';
  if (key === 'offline') return 'is-offline';
  return 'is-unknown';
}

function EquipmentBadges({ lab }) {
  const eq = lab?.equipamiento || {};
  const type = (getLabType(lab) || '').toLowerCase();
  const items = [];
  if (eq.computadoras || type.includes('comput')) items.push({ icon: Monitor, label: 'Computadoras' });
  if (eq.redes || type.includes('red')) items.push({ icon: Network, label: 'Redes' });
  if (eq.estudio || type.includes('estudio')) items.push({ icon: BookOpen, label: 'Solo estudio' });
  if (eq.proyector) items.push({ icon: Projector, label: 'Proyector' });
  if (!items.length && type) items.push({ icon: Monitor, label: getLabType(lab) });
  return (
    <div className="lab-card__tags">
      {items.map(({ icon: Icon, label }) => (
        <span key={label} className="lab-tag">
          <Icon size={13} aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

function LaboratoryCard({ lab, onView }) {
  const code = getLabCode(lab);
  const name = getLabName(lab);
  const capacity = getLabCapacity(lab);
  const image = getLabImage(lab);
  const status = getLabStatus(lab);

  return (
    <article className="lab-card">
      <div className="lab-card__media">
        {image ? (
          <img src={image} alt={`Imagen de ${name}`} loading="lazy" />
        ) : (
          <div className="lab-card__media-placeholder" aria-hidden="true">
            <ImageIcon size={34} />
            <span>Imagen del laboratorio</span>
            <small>Se cargará desde el backend</small>
          </div>
        )}
        <div className="lab-card__media-overlay">
          <span className="lab-card__code">{code}</span>
          <span className={`lab-status ${statusTone(status.key)}`}>
            <span className="lab-status__dot" aria-hidden="true" />
            {status.label}
          </span>
        </div>
      </div>

      <div className="lab-card__body">
        <p className="lab-card__eyebrow">Espacio académico</p>
        <h3 className="lab-card__name">{name}</h3>

        <div className="lab-card__meta">
          <div className="lab-card__meta-item">
            <Users size={15} aria-hidden="true" />
            <span>{capacity !== '' ? `Capacidad: ${capacity} personas` : 'Capacidad no registrada'}</span>
          </div>
        </div>

        <EquipmentBadges lab={lab} />

        <div className="lab-card__footer">
          <span className="lab-card__footnote">Código: <strong>{code}</strong></span>
          <button type="button" className="lab-card__btn" onClick={() => onView(lab)}>
            Ver detalles
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default LaboratoryCard;
