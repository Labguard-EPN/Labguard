
import { Navigate, Route, Routes } from 'react-router-dom';

import PublicRoute from './components/routes/PublicRoute';
import ProtectedRoute from './components/routes/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminPage from './pages/dashboard/AdminPage';
import HomePage from './pages/dashboard/HomePage';
import ProfilePage from './pages/dashboard/ProfilePage';
import LaboratoriosPage from './pages/dashboard/LaboratoriosPage';
import HistorialPage from './pages/dashboard/HistorialPage';
import ConfiguracionPage from './pages/dashboard/ConfiguracionPage';

function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/restablecer/:token" element={<Login />} />
      </Route>

      {/* Rutas protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<HomePage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="perfil" element={<ProfilePage />} />
          <Route path="laboratorios" element={<LaboratoriosPage />} />
          <Route path="historial" element={<HistorialPage />} />
          <Route path="configuracion" element={<ConfiguracionPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>

      {/* Ruta para páginas inexistentes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
