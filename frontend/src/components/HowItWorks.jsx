import { Building2, Fingerprint, ShieldCheck, UserPlus } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Registro de usuarios',
    description:
      'El administrador registra a los estudiantes y docentes en la plataforma.',
  },
  {
    number: '02',
    icon: Building2,
    title: 'Asignación de laboratorios y dispositivos',
    description:
      'Se organizan los laboratorios y se asocian los dispositivos biométricos correspondientes.',
  },
  {
    number: '03',
    icon: Fingerprint,
    title: 'Enrolamiento de huellas',
    description:
      'Se registran las huellas dactilares de los usuarios autorizados mediante el dispositivo biométrico.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Verificación de acceso',
    description:
      'El dispositivo verifica la huella y el sistema gestiona el acceso según la autorización correspondiente.',
  },
];

function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="section how"
      aria-labelledby="how-title"
    >
      <div className="container">
        <div className="section-head">
          <span className="eyebrow eyebrow--light">Cómo funciona</span>
          <h2 id="how-title">Un proceso sencillo y organizado</h2>
          <p>
            Desde el registro de usuarios hasta la verificación de la huella, cada paso mantiene la
            información organizada.
          </p>
        </div>

        <ol className="steps">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <li className="step" key={number}>
              <div className="step__top">
                <span className="step__icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.9} />
                </span>
                <span className="step__number" aria-hidden="true">
                  {number}
                </span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;
