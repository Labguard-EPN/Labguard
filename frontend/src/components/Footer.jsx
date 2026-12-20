import { Link } from 'react-router-dom';
import { ArrowUpRight, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contacto" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo variant="light" />
            <p>
              Plataforma para la gestión y el control de laboratorios académicos mediante
              administración centralizada y autenticación biométrica.
            </p>
          </div>

          <div className="footer__col">
            <h3>Navegación</h3>
            <ul>
              <li>
                <a href="#inicio">Inicio</a>
              </li>
              <li>
                <a href="#nosotros">Nosotros</a>
              </li>
              <li>
                <a href="#funcionalidades">Funcionalidades</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>Institución</h3>
            <ul className="footer__info">
              <li>
                <GraduationCap size={18} aria-hidden="true" />
                Escuela Politécnica Nacional
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                Ecuador
              </li>
              <li>
                <ShieldCheck size={18} aria-hidden="true" />
                Proyecto académico
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>Contacto</h3>
            <p className="footer__note">
              La información de contacto del equipo se añadirá cuando sea definida.
            </p>
            <Link className="footer__login" to="/login">
              Acceso al sistema
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} LabGuard. Derechos reservados.</p>
          <p>Escuela Politécnica Nacional · Ecuador</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
