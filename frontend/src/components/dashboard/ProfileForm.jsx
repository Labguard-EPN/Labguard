import { useEffect, useState } from 'react';
import { Lock, Mail, Save, User, X } from 'lucide-react';

function Field({ label, name, value, onChange, icon: Icon, readOnly = false, type = 'text' }) {
  return (
    <label className={`profile-field ${readOnly ? 'is-readonly' : ''}`}>
      <span className="profile-field__label">{label}</span>
      <div className="profile-field__input">
        <Icon size={17} aria-hidden="true" />
        <input type={type} name={name} value={value} onChange={onChange} readOnly={readOnly} />
        {readOnly && <Lock size={14} className="profile-field__lock" aria-label="Solo lectura" />}
      </div>
    </label>
  );
}

function toForm(user) {
  return {
    nombre: user.nombre || '',
    apellido: user.apellido || '',
    cedula: user.cedula || '',
    email: user.email || '',
  };
}

function ProfileForm({ user, onCancel, onSave }) {
  const [form, setForm] = useState(() => toForm(user));

  useEffect(() => {
    setForm(toForm(user));
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setForm(toForm(user));
    onCancel();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <article className="dash-card profile-form-card">
      <div className="dash-card__head">
        <div>
          <p className="dash-card__eyebrow">Edición de perfil</p>
          <h2 className="dash-card__title">Actualizar datos personales</h2>
          <p className="dash-card__desc">
            Modifica tu información básica. El rol y el estado de la cuenta son administrados por el sistema.
          </p>
        </div>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="profile-form__grid">
          <Field label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} icon={User} />
          <Field label="Apellido" name="apellido" value={form.apellido} onChange={handleChange} icon={User} />
          <Field label="Cédula" name="cedula" value={form.cedula} onChange={handleChange} icon={IdCardIcon} />
          <Field label="Correo electrónico" name="email" value={form.email} onChange={handleChange} icon={Mail} type="email" />
        </div>

        <div className="profile-form__readonly">
          <div className="profile-readonly-pill">
            <span className="profile-readonly-pill__label">Rol</span>
            <strong>{user.rol || '—'}</strong>
          </div>
          <div className="profile-readonly-pill">
            <span className="profile-readonly-pill__label">Estado de cuenta</span>
            <strong>{user.estado || '—'}</strong>
          </div>
        </div>

        <p className="profile-form__hint">
          El cambio de contraseña se gestionará desde Configuración.
        </p>

        <div className="profile-form__actions">
          <button type="button" className="btn btn--ghost dash-btn" onClick={handleCancel}>
            <X size={16} aria-hidden="true" />
            Cancelar
          </button>
          <button type="submit" className="btn btn--primary dash-btn">
            <Save size={16} aria-hidden="true" />
            Guardar cambios
          </button>
        </div>
      </form>
    </article>
  );
}

function IdCardIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width={props.size || 17} height={props.size || 17} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <line x1="7" y1="9" x2="11" y2="9" />
      <line x1="7" y1="13" x2="10" y2="13" />
      <circle cx="16" cy="11" r="2" />
      <path d="M13.5 16c.5-1.2 1.5-1.8 2.5-1.8s2 .6 2.5 1.8" />
    </svg>
  );
}

export default ProfileForm;
