import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CallToAction.css';

function CallToAction() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__card">
          <div className="cta__content">
            <span className="eyebrow eyebrow--light">Acceso al sistema</span>
            <h2 id="cta-title">Gestiona tus laboratorios de forma inteligente</h2>
            <p>
              Conoce una nueva manera de organizar y administrar los espacios académicos mediante
              tecnología.
            </p>
          </div>

          <Link className="btn btn--gold" to="/login">
            Acceder a LabGuard
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
