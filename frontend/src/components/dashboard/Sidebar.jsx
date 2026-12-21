import { NavLink, useNavigate } from 'react-router-dom';
import {
  Fingerprint,
  FlaskConical,
  History,
  House,
  LogOut,
  Settings,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { clearSession, getSessionUser } from '../../utils/session';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Inicio', icon: House, end: true },
  { to: '/dashboard/perfil', label: 'Mi perfil', icon: UserRound },
  { to: '/dashboard/laboratorios', label: 'Laboratorios', icon: FlaskConical },
  { to: '/dashboard/historial', label: 'Historial', icon: History },
  { to: '/dashboard/configuracion', label: 'Configuración', icon: Settings },
];

function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  // El enlace de administración solo aparece para el rol administrador
  const items = getSessionUser().rol === 'administrador'
    ? [NAV_ITEMS[0], { to: '/dashboard/admin', label: 'Administración', icon: Users }, ...NAV_ITEMS.slice(1)]
    : NAV_ITEMS;

  const handleLogout = () => {
    clearSession();
    navigate('/login', { replace: true });
  };

  return (
    <aside className={`dash-sidebar ${open ? 'is-open' : ''}`}>
      <div className="dash-sidebar__top">
        <div className="dash-brand">
          <span className="dash-brand__mark" aria-hidden="true">
            <Fingerprint size={22} />
          </span>
          <div className="dash-brand__text">
            <span className="dash-brand__name">
              Lab<span>Guard</span>
            </span>
            <span className="dash-brand__sub">Escuela Politécnica Nacional</span>
          </div>
        </div>
        <button
          type="button"
          className="dash-icon-btn dash-sidebar__close"
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <X size={20} />
        </button>
      </div>

      <p className="dash-sidebar__label">Panel de usuario</p>
      <nav className="dash-nav" aria-label="Navegación principal">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `dash-nav__item ${isActive ? 'is-active' : ''}`}
            onClick={onClose}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="dash-sidebar__foot">
        <button type="button" className="dash-nav__item dash-nav__item--logout" onClick={handleLogout}>
          <LogOut size={19} aria-hidden="true" />
          <span>Cerrar sesión</span>
        </button>
        <p className="dash-sidebar__campus">EPN · Quito, Ecuador</p>
      </div>
    </aside>
  );
}

export default Sidebar;
