import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import api from '../api/client';
import Logo from '../components/Logo';
import './Login.css';

const emailRules = {
  required: 'Ingresa tu correo electrónico.',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Ingresa un correo electrónico válido.',
  },
};

function EmailField({ id, error, inputProps }) {
  const errorId = `${id}-error`;

  return (
    <div className="auth-field">
      <label htmlFor={id}>Correo electrónico</label>
      <div className={`auth-input${error ? ' has-error' : ''}`}>
        <Mail size={18} aria-hidden="true" />
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="nombre@epn.edu.ec"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
      </div>
      {error && (
        <p className="auth-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function PasswordField({ id, label, autoComplete, error, inputProps }) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className={`auth-input${error ? ' has-error' : ''}`}>
        <Lock size={18} aria-hidden="true" />
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          placeholder="••••••••"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
        <button
          type="button"
          className="auth-input__toggle"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOff size={18} aria-hidden="true" />
          ) : (
            <Eye size={18} aria-hidden="true" />
          )}
        </button>
      </div>
      {error && (
        <p className="auth-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function LoginForm({ onSwitch }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async ({ email, password }) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      toast.success(data.mensaje);
    } catch (error) {
      toast.error(
        error.response?.data?.mensaje || 'No se pudo conectar con el servidor'
      );
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <header className="auth-form__head">
        <h1 className="auth__title">Bienvenido de nuevo</h1>
        <p className="auth__subtitle">
          Ingresa con tu correo para acceder a la gestión de laboratorios.
        </p>
      </header>

      <EmailField
        id="login-email"
        error={errors.email?.message}
        inputProps={register('email', emailRules)}
      />

      <PasswordField
        id="login-password"
        label="Contraseña"
        autoComplete="current-password"
        error={errors.password?.message}
        inputProps={register('password', { required: 'Ingresa tu contraseña.' })}
      />

      <div className="auth-row">
        <label className="auth-check">
          <input type="checkbox" {...register('remember')} />
          <span>Recordarme</span>
        </label>
        <button type="button" className="auth-link" onClick={() => onSwitch('recover')}>
          ¿Olvidaste tu contraseña?
        </button>
      </div>

      <button
        type="submit"
        className="btn btn--primary auth-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Ingresando...' : 'Iniciar sesión'}
        <LogIn size={18} aria-hidden="true" />
      </button>

      <p className="auth-switch">
        <Link className="auth-link" to="/registro">
          Registrarse
        </Link>
      </p>
    </form>
  );
}

function RecoverForm({ onSwitch }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });
  const [sent, setSent] = useState(false);

  const onSubmit = async ({ email }) => {
    try {
      await api.post('/auth/recuperar', { email });
      setSent(true);
    } catch (error) {
      toast.error(
        error.response?.data?.mensaje || 'No se pudo conectar con el servidor'
      );
    }
  };

  if (sent) {
    return (
      <div className="auth-success" role="status">
        <span className="auth-success__icon" aria-hidden="true">
          <CheckCircle2 size={34} />
        </span>
        <h1 className="auth__title">Revisa tu correo</h1>
        <p className="auth__subtitle">
          Si el correo está registrado, enviaremos las instrucciones para restablecer tu
          contraseña.
        </p>
        <button
          type="button"
          className="btn btn--primary auth-submit"
          onClick={() => onSwitch('login')}
        >
          Volver a iniciar sesión
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <header className="auth-form__head">
        <h1 className="auth__title">Recupera tu contraseña</h1>
        <p className="auth__subtitle">
          Ingresa tu correo y te enviaremos las instrucciones para restablecer el acceso.
        </p>
      </header>

      <EmailField
        id="recover-email"
        error={errors.email?.message}
        inputProps={register('email', emailRules)}
      />

      <button
        type="submit"
        className="btn btn--primary auth-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Enviando...' : 'Enviar instrucciones'}
        <ArrowRight size={18} aria-hidden="true" />
      </button>

      <button type="button" className="auth-back" onClick={() => onSwitch('login')}>
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a iniciar sesión
      </button>
    </form>
  );
}

function ResetForm({ token }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async ({ password }) => {
    try {
      const { data } = await api.post(`/auth/restablecer/${token}`, { password });
      toast.success(data.mensaje);
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.mensaje || 'No se pudo conectar con el servidor'
      );
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <header className="auth-form__head">
        <h1 className="auth__title">Crea una nueva contraseña</h1>
        <p className="auth__subtitle">
          Escribe tu nueva contraseña. El enlace es válido por 30 minutos y solo se puede
          usar una vez.
        </p>
      </header>

      <PasswordField
        id="reset-password"
        label="Nueva contraseña"
        autoComplete="new-password"
        error={errors.password?.message}
        inputProps={register('password', {
          required: 'Ingresa tu nueva contraseña.',
          minLength: { value: 8, message: 'Usa al menos 8 caracteres.' },
        })}
      />

      <PasswordField
        id="reset-confirm"
        label="Confirmar contraseña"
        autoComplete="new-password"
        error={errors.confirmar?.message}
        inputProps={register('confirmar', {
          required: 'Confirma tu nueva contraseña.',
          validate: (value, values) =>
            value === values.password || 'Las contraseñas no coinciden.',
        })}
      />

      <button
        type="submit"
        className="btn btn--primary auth-submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Guardando...' : 'Guardar contraseña'}
        <KeyRound size={18} aria-hidden="true" />
      </button>

      <Link className="auth-back" to="/login">
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a iniciar sesión
      </Link>
    </form>
  );
}

function Login() {
  const { token } = useParams();
  const [mode, setMode] = useState('login');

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
            <h2>Gestión segura para los laboratorios académicos</h2>
            <p>
              Administra usuarios, laboratorios y dispositivos biométricos desde una sola
              plataforma.
            </p>
            <ul className="auth__points">
              <li>
                <ShieldCheck size={18} aria-hidden="true" />
                Autenticación biométrica
              </li>
              <li>
                <UsersRound size={18} aria-hidden="true" />
                Permisos por roles
              </li>
              <li>
                <Cpu size={18} aria-hidden="true" />
                Dispositivos ESP32
              </li>
            </ul>
          </div>

          <p className="auth__brand-foot">Escuela Politécnica Nacional · Ecuador</p>
        </aside>

        <section className="auth__panel" aria-label="Formulario de acceso a LabGuard">
          {token ? (
            <ResetForm token={token} />
          ) : (
            <>
              {mode === 'login' && <LoginForm onSwitch={setMode} />}
              {mode === 'recover' && <RecoverForm onSwitch={setMode} />}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default Login;
