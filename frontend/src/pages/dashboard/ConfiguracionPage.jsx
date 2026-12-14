import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Eye, EyeOff, KeyRound, Lock, Save, UserRound, X } from 'lucide-react';

function PasswordField({ label, name, value, onChange }) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="profile-field">
      <span className="profile-field__label">{label}</span>
      <div className="profile-field__input">
        <Lock size={17} aria-hidden="true" />
        <input
          type={visible ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          placeholder="••••••••"
          autoComplete="off"
        />
        <button
          type="button"
          className="auth-input__toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        >
          {visible ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
        </button>
      </div>
    </label>
  );
}

const initialPassword = { actual: '', nueva: '', confirmar: '' };

function ConfiguracionPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState(initialPassword);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setForm(initialPassword);
    setShowPassword(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setForm(initialPassword);
    setShowPassword(false);
  };

  return (
    <section className="dash-card empty-page">
      <div className="dash-card__head">
        <div>
          <p className="dash-card__eyebrow">Cuenta</p>
          <h2 className="dash-card__title">Configuración</h2>
          <p className="dash-card__desc">Administra la información y la seguridad de tu cuenta.</p>
        </div>
      </div>

      <div className="config-list">
        <Link to="/dashboard/perfil" className="config-item config-item--link">
          <div className="config-item__left">
            <span className="config-item__icon" aria-hidden="true"><UserRound size={20} /></span>
            <div>
              <p className="config-item__title">Datos personales</p>
              <p className="config-item__desc">Consulta y actualiza tu nombre, apellido, cédula y correo.</p>
            </div>
          </div>
          <ChevronRight size={18} className="config-item__chevron" aria-hidden="true" />
        </Link>

        <div className={`config-item config-item--stack ${showPassword ? 'is-open' : ''}`}>
          <div className="config-item__row">
            <div className="config-item__left">
              <span className="config-item__icon is-gold" aria-hidden="true"><KeyRound size={20} /></span>
              <div>
                <p className="config-item__title">Cambio de contraseña</p>
                <p className="config-item__desc">Actualiza la contraseña de tu cuenta.</p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn--ghost dash-btn config-item__action"
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? 'Cerrar' : 'Cambiar'}
            </button>
          </div>

          {showPassword && (
            <form className="config-password-form" onSubmit={handleSave}>
              <div className="profile-form__grid">
                <PasswordField label="Contraseña actual" name="actual" value={form.actual} onChange={handleChange} />
                <PasswordField label="Nueva contraseña" name="nueva" value={form.nueva} onChange={handleChange} />
                <PasswordField label="Confirmar nueva contraseña" name="confirmar" value={form.confirmar} onChange={handleChange} />
              </div>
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
          )}
        </div>
      </div>
    </section>
  );
}

export default ConfiguracionPage;
