import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Cpu, Eye, EyeOff, IdCard, Info,
  Lock, Mail, ShieldCheck, User, UserPlus, UsersRound,
} from 'lucide-react';
import api from '../api/client';
import Logo from '../components/Logo';
import './Login.css';
import './Register.css';

const nameRules = (campo) => ({
  required: `Ingresa tu ${campo}.`,
  validate: (value) => value.trim().length >= 2 || `Ingresa un ${campo} vǭlido.`,
});

function Field({ id, label, icon: Icon, type = 'text', error, inputProps, ...rest }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const errorId = `${id}-error`;

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className={`auth-input${error ? ' has-error' : ''}`}>
        <Icon size={18} aria-hidden="true" />
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          {...rest}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            className="auth-input__toggle"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? 'Ocultar contrase��a' : 'Mostrar contrase��a'}
            aria-pressed={visible}
          >
            {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        )}
      </div>
      {error && (
        <p className="auth-error" id={errorId} role="alert">{error}</p>
      )}
    </div>
  );
}

function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });
  const [serverError, setServerError] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = async ({ nombre, apellido, cedula, email, password }) => {
    setServerError('');
    try {
      await api.post('/auth/registro', {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        cedula,
        email: email.trim().toLowerCase(),
        password,
      });
      setDone(true);
    } catch (error) {
      setServerError(
        error.response?.data?.mensaje ||
          'No pudimos conectar con el servidor. Revisa tu conexi��n e intenta de nuevo.'
      );
    }
  };

  if (done) {
    return (
      <div className="auth-success" role="status">
        <span className="auth-success__icon" aria-hidden="true">
          <CheckCircle2 size={34} />
        </span>
        <h1 className="auth__title">Cuenta creada</h1>
        <p className="auth__subtitle">Ya quedaste registrado como estudiante en LabGuard.</p>
        <Link className="btn btn--primary auth-submit" to="/login">
          Ir a iniciar sesi��n
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <form className="auth-form register-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <header className="auth-form__head">
        <h1 className="auth__title">Crea tu cuenta</h1>
        <p className="auth__subtitle">
          Completa tus datos para acceder a la gesti��n de laboratorios.
        </p>
      </header>

      <div className="register-grid">
        <Field
          id="reg-nombre" label="Nombre" icon={User} autoComplete="given-name" placeholder="Ana"
          error={errors.nombre?.message}
          inputProps={register('nombre', nameRules('nombre'))}
        />
        <Field
          id="reg-apellido" label="Apellido" icon={User} autoComplete="family-name" placeholder="PǸrez"
          error={errors.apellido?.message}
          inputProps={register('apellido', nameRules('apellido'))}
        />
      </div>

      <Field
        id="reg-cedula" label="CǸdula" icon={IdCard} inputMode="numeric" maxLength={10}
        placeholder="10 d��gitos"
        error={errors.cedula?.message}
        inputProps={register('cedula', {
          required: 'Ingresa tu cǸdula.',
          pattern: { value: /^\d{10}$/, message: 'La cǸdula debe tener 10 d��gitos.' },
        })}
      />

      <Field
        id="reg-email" label="Correo electr��nico" icon={Mail} type="email" autoComplete="email"
        placeholder="nombre@epn.edu.ec"
        error={errors.email?.message}
        inputProps={register('email', {
          required: 'Ingresa tu correo electr��nico.',
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Ingresa un correo electr��nico vǭlido.' },
        })}
      />

      <div className="register-grid">
        <Field
          id="reg-password" label="Contrase��a" icon={Lock} type="password"
          autoComplete="new-password" placeholder="M��nimo 8 caracteres"
          error={errors.password?.message}
          inputProps={register('password', {
            required: 'Crea una contrase��a.',
            minLength: { value: 8, message: 'Usa al menos 8 caracteres.' },
            deps: ['confirmar'],
          })}
        />
        <Field
          id="reg-confirmar" label="Confirmar contrase��a" icon={Lock} type="password"
          autoComplete="new-password" placeholder="Rep��tela"
          error={errors.confirmar?.message}
          inputProps={register('confirmar', {
            required: 'Confirma tu contrase��a.',
            validate: (value, values) => value === values.password || 'Las contrase��as no coinciden.',
          })}
        />
      </div>

      {serverError && (
        <p className="auth-notice register-alert" role="alert">
          <Info size={17} aria-hidden="true" />
          <span>{serverError}</span>
        </p>
      )}

      <button type="submit" className="btn btn--primary auth-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creando cuenta�?�' : 'Crear cuenta'}
        <UserPlus size={18} aria-hidden="true" />
      </button>

      <p className="auth-switch">
        ��Ya tienes cuenta?{' '}
        <Link className="auth-link" to="/login">Iniciar sesi��n</Link>
      </p>
    </form>
  );
}

function Register() {
  return (
    <main className="auth">
      <div className="auth__shell">
        <aside className="auth__brand">
          <div className="auth__brand-top">
            <Logo variant="light" />
            <Link className="auth__back" to="/">
              <ArrowLeft size={16} aria-hidden="true" />
              Volver al inicio
            </Link>
          </div>

          <div className="auth__brand-body">
            <span className="auth__eyebrow">Acceso institucional</span>
            <h2>Gesti��n segura para los laboratorios acadǸmicos</h2>
            <p>
              Administra usuarios, laboratorios y dispositivos biomǸtricos desde una sola
              plataforma.
            </p>
            <ul className="auth__points">
              <li><ShieldCheck size={18} aria-hidden="true" />Autenticaci��n biomǸtrica</li>
              <li><UsersRound size={18} aria-hidden="true" />Permisos por roles</li>
              <li><Cpu size={18} aria-hidden="true" />Dispositivos ESP32</li>
            </ul>
          </div>

          <p className="auth__brand-foot">Escuela PolitǸcnica Nacional �� Ecuador</p>
        </aside>

        <section className="auth__panel" aria-label="Formulario de registro de LabGuard">
          <RegisterForm />
        </section>
      </div>
    </main>
  );
}

export default Register;
