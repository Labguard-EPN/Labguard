import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Cpu, Eye, EyeOff, IdCard,
  Lock, Mail, ShieldCheck, User, UserPlus, UsersRound,
} from 'lucide-react';
import { mensajeDeError, registrarUsuario } from '../api/auth.service';
import Logo from '../components/Logo';
import { reglas } from '../utils/validaciones';
import './Login.css';
import './Register.css';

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
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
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
  const [done, setDone] = useState(false);

  const onSubmit = async (datos) => {
    try {
      await registrarUsuario(datos);
      toast.success('Cuenta creada correctamente.');
      setDone(true);
    } catch (error) {
      toast.error(mensajeDeError(error, 'No se pudo crear la cuenta.'));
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
          Ir a iniciar sesión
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
          Completa tus datos para acceder a la gestión de laboratorios.
        </p>
      </header>

      <div className="register-grid">
        <Field
          id="reg-nombre" label="Nombre" icon={User} autoComplete="given-name" placeholder="Ana"
          error={errors.nombre?.message}
          inputProps={register('nombre', reglas.texto('nombre'))}
        />
        <Field
          id="reg-apellido" label="Apellido" icon={User} autoComplete="family-name" placeholder="Pérez"
          error={errors.apellido?.message}
          inputProps={register('apellido', reglas.texto('apellido'))}
        />
      </div>

      <Field
        id="reg-cedula" label="Cédula" icon={IdCard} inputMode="numeric" maxLength={10}
        placeholder="10 dígitos"
        error={errors.cedula?.message}
        inputProps={register('cedula', reglas.cedula)}
      />

      <Field
        id="reg-email" label="Correo electrónico" icon={Mail} type="email" autoComplete="email"
        placeholder="nombre@epn.edu.ec"
        error={errors.email?.message}
        inputProps={register('email', reglas.email)}
      />

      <div className="register-grid">
        <Field
          id="reg-password" label="Contraseña" icon={Lock} type="password"
          autoComplete="new-password" placeholder="Mínimo 8 caracteres"
          error={errors.password?.message}
          inputProps={register('password', { ...reglas.password, deps: ['confirmar'] })}
        />
        <Field
          id="reg-confirmar" label="Confirmar contraseña" icon={Lock} type="password"
          autoComplete="new-password" placeholder="Repítela"
          error={errors.confirmar?.message}
          inputProps={register('confirmar', reglas.confirmar())}
        />
      </div>

      <button type="submit" className="btn btn--primary auth-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        <UserPlus size={18} aria-hidden="true" />
      </button>

      <p className="auth-switch">
        ¿Ya tienes cuenta?{' '}
        <Link className="auth-link" to="/login">Iniciar sesión</Link>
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
            <h2>Gestión segura para los laboratorios académicos</h2>
            <p>
              Administra usuarios, laboratorios y dispositivos biométricos desde una sola
              plataforma.
            </p>
            <ul className="auth__points">
              <li><ShieldCheck size={18} aria-hidden="true" />Autenticación biométrica</li>
              <li><UsersRound size={18} aria-hidden="true" />Permisos por roles</li>
              <li><Cpu size={18} aria-hidden="true" />Dispositivos ESP32</li>
            </ul>
          </div>

          <p className="auth__brand-foot">Escuela Politécnica Nacional · Ecuador</p>
        </aside>

        <section className="auth__panel" aria-label="Formulario de registro de LabGuard">
          <RegisterForm />
        </section>
      </div>
    </main>
  );
}

export default Register;