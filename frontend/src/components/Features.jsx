import { Cpu, Fingerprint, FlaskConical, History, ScanFace, Users } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: Users,
    title: 'Gestión de usuarios',
    description:
      'Administración de estudiantes, docentes y administradores, con permisos según sus roles.',
  },
  {
    icon: FlaskConical,
    title: 'Administración de laboratorios',
    description:
      'Organización de los laboratorios, información general, capacidad y estado.',
  },
  {
    icon: Cpu,
    title: 'Dispositivos biométricos',
    description:
      'Administración y asignación de dispositivos de identificación a los laboratorios.',
  },
  {
    icon: Fingerprint,
    title: 'Control de acceso',
    description:
      'Identificación mediante huellas dactilares para gestionar el acceso de usuarios autorizados.',
  },
  {
    icon: ScanFace,
    title: 'Enrolamiento biométrico',
    description:
      'Registro y administración de las huellas dactilares asociadas a los usuarios.',
  },
  {
    icon: History,
    title: 'Historial y seguimiento',
    description:
      'Consulta de registros de actividad y accesos cuando esta funcionalidad esté implementada.',
  },
];

function Features() {
  return (
    <section
      id="funcionalidades"
      className="section section--muted"
      aria-labelledby="features-title"
    >
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Funcionalidades</span>
          <h2 id="features-title">Todo lo que necesitas para gestionar tus laboratorios</h2>
          <p>
            Herramientas pensadas para organizar la información académica y acompañar el control de
            acceso en cada laboratorio.
          </p>
        </div>

        <div className="features-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="feature-card" key={title}>
              <span className="feature-card__icon" aria-hidden="true">
                <Icon size={26} strokeWidth={1.9} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
