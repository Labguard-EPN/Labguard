import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated } from '../../utils/session';

function PublicRoute() {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default PublicRoute;
