import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { getSessionUser } from '../../utils/session';
import './dashboard.css';

const PAGE_META = {
  '/dashboard': {
    title: 'Inicio',
    subtitle: 'Bienvenido al panel de gestión de LabGuard.',
  },
  '/dashboard/admin': {
    title: 'Administración',
    subtitle: 'Gestión de usuarios de LabGuard.',
  },
  '/dashboard/perfil': {
    title: 'Mi perfil',
    subtitle: 'Consulta y actualiza tu información personal.',
  },
  '/dashboard/laboratorios': {
    title: 'Laboratorios',
    subtitle: 'Consulta de laboratorios asignados y disponibles.',
  },
  '/dashboard/historial': {
    title: 'Historial',
    subtitle: 'Registro de actividad y accesos recientes.',
  },
  '/dashboard/configuracion': {
    title: 'Configuración',
    subtitle: 'Preferencias de tu cuenta.',
  },
};

function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const user = getSessionUser();
  const meta = PAGE_META[location.pathname] || PAGE_META['/dashboard'];

  return (
    <div className="dash-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <button type="button" className="dash-overlay" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}

      <div className="dash-main">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          user={user}
          onMenuToggle={() => setMenuOpen((v) => !v)}
        />
        <main className="dash-content">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
