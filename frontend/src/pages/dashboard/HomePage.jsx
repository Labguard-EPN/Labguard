import { Link } from 'react-router-dom';
import { ArrowRight, Fingerprint, FlaskConical, ShieldCheck, UserRound } from 'lucide-react';
import { getSessionUser } from '../../utils/session';

function HomePage() {
  const user = getSessionUser();
  const displayName = [user.nombre, user.apellido].filter(Boolean).join(' ').trim();

  return (
    <div className="home-page">
      <section className="dash-card home-welcome">
        <div className="home-welcome__body">
          <p className="home-welcome__eyebrow">Panel institucional</p>
          <h2 className="home-welcome__title">
            {displayName ? `Bienvenido, ${displayName}` : 'Bienvenido a LabGuard'}
          </h2>
          <p className="home-welcome__text">
            Desde aquí puedes consultar tu información personal y acceder a las secciones de tu cuenta en LabGuard.
            Este espacio está diseñado para la gestión segura de laboratorios de la EPN.
          </p>
          <div className="home-welcome__actions">
            <Link to="/dashboard/perfil" className="btn btn--gold dash-btn">
              Ver mi perfil
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="home-welcome__mark" aria-hidden="true">
          <Fingerprint size={46} />
        </div>
      </section>

      <div className="home-grid">
        <article className="dash-card home-summary-card">
          <div className="home-summary-card__icon">
            <UserRound size={22} aria-hidden="true" />
          </div>
          <h3>Mi perfil</h3>
          <p>Revisa tus datos personales y mantén tu información actualizada.</p>
          <Link to="/dashboard/perfil" className="home-summary-card__link">
            Ir a perfil <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>

        <article className="dash-card home-summary-card">
          <div className="home-summary-card__icon is-gold">
            <FlaskConical size={22} aria-hidden="true" />
          </div>
          <h3>Laboratorios</h3>
          <p>Consulta los espacios de laboratorio disponibles para tu cuenta.</p>
          <Link to="/dashboard/laboratorios" className="home-summary-card__link">
            Ver laboratorios <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>

        <article className="dash-card home-summary-card">
          <div className="home-summary-card__icon is-red">
            <ShieldCheck size={22} aria-hidden="true" />
          </div>
          <h3>Cuenta segura</h3>
          <p>Tu acceso está asociado a tu identidad institucional dentro de LabGuard.</p>
          <span className="home-summary-card__link" aria-hidden="true">EPN · LabGuard</span>
        </article>
      </div>
    </div>
  );
}

export default HomePage;
