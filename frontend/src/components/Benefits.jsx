import { Activity, Cpu, Fingerprint, Layers, ShieldCheck, UserCog } from 'lucide-react';
import './Benefits.css';

const benefits = [
  {
    icon: Layers,
    title: 'Información centralizada',
    description: 'Organización centralizada de usuarios, laboratorios y dispositivos.',
  },
  {
    icon: UserCog,
    title: 'Usuarios y roles',
    description: 'Administración de permisos según el tipo de usuario.',
  },
  {
    icon: Fingerprint,
    title: 'Acceso biométrico',
    description: 'Control de acceso mediante identificación por huella dactilar.',
  },
  {
    icon: Cpu,
    title: 'Gestión de dispositivos',
    description: 'Asignación y administración de los lectores biométricos.',
  },
  {
    icon: Activity,
    title: 'Seguimiento de actividad',
    description: 'Mejor seguimiento de la actividad de los laboratorios.',
  },
  {
    icon: ShieldCheck,
    title: 'Espacios más seguros',
    description: 'Apoyo a la seguridad y organización de los espacios académicos.',
  },
];

function Benefits() {
  return (
    <section id="beneficios" className="section" aria-labelledby="benefits-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Beneficios</span>
          <h2 id="benefits-title">¿Por qué utilizar LabGuard?</h2>
          <p>
            Una plataforma pensada para simplificar la administración de los espacios académicos y
            acompañar el control de acceso.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article className="benefit" key={title}>
              <span className="benefit__icon" aria-hidden="true">
                <Icon size={24} strokeWidth={1.9} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
