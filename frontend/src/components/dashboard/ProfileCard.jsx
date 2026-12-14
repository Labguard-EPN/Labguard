import { BadgeCheck, CalendarDays, IdCard, Mail, Shield } from 'lucide-react';

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="profile-info-row">
      <span className="profile-info-row__icon" aria-hidden="true">
        <Icon size={16} />
      </span>
      <div className="profile-info-row__body">
        <span className="profile-info-row__label">{label}</span>
        <span className="profile-info-row__value">{value || '—'}</span>
      </div>
    </div>
  );
}

function ProfileCard({ user }) {
  const fullName = [user.nombre, user.apellido].filter(Boolean).join(' ').trim();
  const initials = `${user.nombre?.[0] || ''}${user.apellido?.[0] || ''}`.toUpperCase();

  return (
    <article className="dash-card profile-card">
      <div className="dash-card__head">
        <div>
          <p className="dash-card__eyebrow">Información personal</p>
          <h2 className="dash-card__title">Datos del usuario</h2>
        </div>
        <span className={`status-pill ${user.estado === 'Activo' ? 'is-active' : ''}`}>
          <span className="status-pill__dot" aria-hidden="true" />
          {user.estado || 'Sin estado'}
        </span>
      </div>

      <div className="profile-card__identity">
        <div className="profile-avatar" aria-label="Espacio para foto de perfil">
          <span className="profile-avatar__initials">{initials || 'U'}</span>
        </div>
        <div className="profile-card__identity-text">
          <h3 className="profile-card__name">{fullName || 'Usuario'}</h3>
          <p className="profile-card__role">{user.rol || 'Rol no definido'}</p>
        </div>
      </div>

      <div className="profile-info-list">
        <InfoRow icon={Mail} label="Correo electrónico" value={user.email} />
        <InfoRow icon={IdCard} label="Número de cédula" value={user.cedula} />
        <InfoRow icon={Shield} label="Rol" value={user.rol} />
        <InfoRow icon={CalendarDays} label="Fecha de registro" value={user.fechaRegistro} />
        <InfoRow icon={BadgeCheck} label="Estado de la cuenta" value={user.estado} />
      </div>
    </article>
  );
}

export default ProfileCard;
