import { Fingerprint } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Logo.css';

function Logo({ variant = 'dark', to = '/' }) {
  return (
    <Link to={to} className={`logo logo--${variant}`} aria-label="LabGuard, ir al inicio">
      <span className="logo__mark" aria-hidden="true">
        <Fingerprint size={22} strokeWidth={2.2} />
      </span>
      <span className="logo__text">
        Lab<span>Guard</span>
      </span>
    </Link>
  );
}

export default Logo;
