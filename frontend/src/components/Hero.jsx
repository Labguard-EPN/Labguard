import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Fingerprint, LogIn, ShieldCheck, UsersRound } from 'lucide-react';
import './Hero.css';

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <ShieldCheck size={16} aria-hidden="true" />
            Proyecto académico · Escuela Politécnica Nacional
          </span>

          <h1 id="hero-title">
            Control inteligente para <span>laboratorios académicos</span>
          </h1>

          <p className="hero__lead">
            Gestiona y supervisa tus laboratorios académicos mediante una plataforma tecnológica
            que integra administración de usuarios y autenticación biométrica para un acceso más
            seguro y organizado.
          </p>

          <div className="hero__actions">
            <a className="btn btn--gold" href="#como-funciona">
              Conoce cómo funciona
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="btn btn--outline" to="/login">
              <LogIn size={18} aria-hidden="true" />
              Iniciar sesión
            </Link>
          </div>

          <ul className="hero__highlights" aria-label="Características destacadas">
            <li>
              <Fingerprint size={18} aria-hidden="true" />
              Autenticación biométrica
            </li>
            <li>
              <UsersRound size={18} aria-hidden="true" />
              Gestión por roles
            </li>
            <li>
              <Cpu size={18} aria-hidden="true" />
              Dispositivos ESP32
            </li>
          </ul>
        </div>

        <div className="hero__media">
          <img
            src="/images/hero-lab.svg"
            alt="Panel de control de LabGuard conectado a un lector biométrico, con una tarjeta de acceso verificado"
            width="720"
            height="560"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
