import { Bell, ChevronDown, Menu, Search } from 'lucide-react';

function Topbar({ title, subtitle, user, onMenuToggle }) {
  const initials = `${user.nombre?.[0] || ''}${user.apellido?.[0] || ''}`.toUpperCase();
  const fullName = [user.nombre, user.apellido].filter(Boolean).join(' ').trim();

  return (
    <header className="dash-topbar">
      <div className="dash-topbar__left">
        <button
          type="button"
          className="dash-icon-btn dash-topbar__menu"
          onClick={onMenuToggle}
          aria-label="Abrir menú"
        >
          <Menu size={22} />
        </button>
        <div>
          <p className="dash-topbar__eyebrow">Escuela Politécnica Nacional</p>
          <h1 className="dash-topbar__title">{title}</h1>
          {subtitle && <p className="dash-topbar__subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="dash-topbar__right">
        <label className="dash-search" aria-label="Buscar">
          <Search size={17} aria-hidden="true" />
          <input type="search" placeholder="Buscar..." />
        </label>

        <button type="button" className="dash-icon-btn dash-topbar__bell" aria-label="Notificaciones">
          <Bell size={19} />
          <span className="dash-topbar__dot" aria-hidden="true" />
        </button>

        <button type="button" className="dash-user-menu" aria-label="Menú de usuario">
          <span className="dash-user-menu__avatar">{initials || 'U'}</span>
          <span className="dash-user-menu__meta">
            <span className="dash-user-menu__name">{fullName || 'Usuario'}</span>
            <span className="dash-user-menu__role">{user.rol || 'Cuenta'}</span>
          </span>
          <ChevronDown size={16} aria-hidden="true" className="dash-user-menu__chevron" />
        </button>
      </div>
    </header>
  );
}

export default Topbar;
