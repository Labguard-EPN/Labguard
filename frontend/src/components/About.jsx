import { BadgeCheck } from 'lucide-react';
import './About.css';

function About() {
  return (
    <section id="nosotros" className="section" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__media">
          <img
            src="/images/about-lab.svg"
            alt="Diagrama de LabGuard conectado a administradores, laboratorios, un lector biométrico y un acceso autorizado"
            width="560"
            height="480"
            loading="lazy"
          />
        </div>

        <div className="about__content">
          <span className="eyebrow">Nosotros</span>
          <h2 id="about-title">Una nueva forma de gestionar los laboratorios académicos</h2>

          <p>
            LabGuard es una plataforma que permite centralizar la administración de usuarios,
            laboratorios y dispositivos biométricos. Su propósito es facilitar la organización de
            los espacios académicos y apoyar el control de acceso mediante tecnología de
            identificación por huella dactilar.
          </p>

          <ul className="about__list">
            <li>
              <BadgeCheck size={20} aria-hidden="true" />
              Centraliza usuarios, laboratorios y dispositivos biométricos en un solo lugar.
            </li>
            <li>
              <BadgeCheck size={20} aria-hidden="true" />
              Organiza los espacios académicos y los permisos según el rol de cada usuario.
            </li>
            <li>
              <BadgeCheck size={20} aria-hidden="true" />
              Apoya el control de acceso mediante identificación por huella dactilar.
            </li>
          </ul>

          <div className="about__stats">
            <div>
              <strong>3</strong>
              <span>roles de usuario</span>
            </div>
            <div>
              <strong>Biometría</strong>
              <span>acceso por huella</span>
            </div>
            <div>
              <strong>ESP32</strong>
              <span>dispositivos compatibles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
